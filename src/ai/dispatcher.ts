/**
 * =============================================================================
 * Module: src/ai/dispatcher.ts
 * Description: Universal multi-provider AI dispatcher with automatic routing,
 *              latency tracking, strict output parsing, and fallback protection.
 * =============================================================================
 */

import {
  DEFAULT_AI_LIMITS,
  type AIProviderId,
  type ClassifyEmailOptions,
  type ClassifyEmailResult,
  type SummarizeEmailOptions,
  type SummarizeEmailResult,
  type TranslateEmailOptions,
  type TranslateEmailResult,
} from './types';
import { findProvider, getRecommendedModel } from './providers';
import {
  buildClassifyPrompt,
  parseLLMResponse,
  buildSummarizePrompt,
  buildTranslatePrompt,
  parseTranslationResponse,
  stripThinkingTags,
} from './prompt';
import {
  callWorkersAI,
  callOpenAICompatible,
  callClaude,
  callMiniMax,
} from './adapters';

/**
 * Universal email classification dispatcher
 */
export async function classifyEmail(
  options: ClassifyEmailOptions
): Promise<ClassifyEmailResult> {
  const startTime = Date.now();
  const {
    provider: requestedProvider,
    apiKey = '',
    model: requestedModel,
    baseUrl: customBaseUrl,
    groupId,
    subject,
    from,
    bodySnippet,
    timeoutMs = 30000,
    maxContextChars = 4000,
    maxOutputTokens = 2048,
    cfAi,
  } = options;

  // 1. Resolve Provider
  let providerId: AIProviderId = 'deepseek';
  if (requestedProvider) {
    const meta = findProvider(requestedProvider);
    if (meta) {
      providerId = meta.id;
    }
  } else if (cfAi && (!apiKey || !apiKey.trim())) {
    providerId = 'workers-ai';
  } else if (options.groupId || (options.baseUrl && options.baseUrl.includes('minimax'))) {
    providerId = 'minimax';
  }

  const providerMeta = findProvider(providerId);
  let model =
    requestedModel && requestedModel.trim()
      ? requestedModel.trim()
      : providerMeta?.defaultModel || getRecommendedModel(providerId);

  // Auto-upgrade retired / sunsetted MiniMax models
  if (providerId === 'minimax') {
    if (
      model === 'MiniMax-Text-01' ||
      model === 'abab6.5s-chat' ||
      model === 'abab6.5-chat' ||
      model === 'MiniMax-M2.7' ||
      model === 'MiniMax-M2.7-highspeed'
    ) {
      model = 'MiniMax-M3.1-Flash';
    }
  }

  const prompt = buildClassifyPrompt(from, subject, bodySnippet, maxContextChars);
  const classifyTokens = Math.max(256, Math.min(maxOutputTokens, 4096));
  const workersClassifyTokens = Math.max(256, Math.min(classifyTokens, 1024));

  // 2. Dispatch to designated provider adapter
  let callerResult: { ok: boolean; content?: string; error?: string };

  switch (providerId) {
    case 'workers-ai':
      callerResult = await callWorkersAI(cfAi, model, prompt, timeoutMs, workersClassifyTokens);
      break;

    case 'claude':
      callerResult = await callClaude(apiKey, model, prompt, timeoutMs, customBaseUrl, classifyTokens);
      break;

    case 'minimax': {
      const apiUrl =
        customBaseUrl ||
        providerMeta?.defaultBaseUrl ||
        'https://api.minimax.chat/v1/text/chatcompletion_v2';
      callerResult = await callMiniMax(apiKey, groupId, model, apiUrl, prompt, timeoutMs, classifyTokens);
      break;
    }

    case 'deepseek':
    case 'groq':
    case 'openai':
    case 'gemini':
    case 'openrouter':
    case 'custom':
    default: {
      const baseUrl =
        customBaseUrl || providerMeta?.defaultBaseUrl || 'https://api.deepseek.com';
      const extraHeaders: Record<string, string> = {};
      if (providerId === 'openrouter') {
        extraHeaders['HTTP-Referer'] = 'https://github.com/cf-mail2tg-aibot';
        extraHeaders['X-Title'] = 'cf-mail2tg-aibot';
      }
      callerResult = await callOpenAICompatible(
        baseUrl,
        apiKey,
        model,
        prompt,
        timeoutMs,
        extraHeaders,
        classifyTokens
      );
      break;
    }
  }

  const latencyMs = Date.now() - startTime;

  // 3. Handle failure
  if (!callerResult.ok || !callerResult.content) {
    return {
      success: false,
      isMarketing: false,
      intent: '日常',
      intentType: 'personal',
      error: callerResult.error || '大模型调用失败或返回为空',
      provider: providerId,
      model,
      latencyMs,
    };
  }

  // 4. Parse & validate response
  const parsed = parseLLMResponse(callerResult.content, subject, bodySnippet);

  return {
    success: true,
    isMarketing: parsed.tag === '营销',
    intent: parsed.tag,
    intentType: parsed.type,
    extractedCode: parsed.extractedCode,
    reason: parsed.reason,
    provider: providerId,
    model,
    latencyMs,
  };
}


/**
 * Universal email summarization dispatcher (Humanizer-zh Style)
 */
export async function summarizeEmail(
  options: SummarizeEmailOptions
): Promise<SummarizeEmailResult> {
  const startTime = Date.now();
  const {
    provider: requestedProvider,
    apiKey = "",
    model: requestedModel,
    baseUrl: customBaseUrl,
    groupId,
    subject,
    from,
    bodyText,
    targetLangName = "简体中文",
    timeoutMs = DEFAULT_AI_LIMITS.timeoutMs,
    maxContextChars = DEFAULT_AI_LIMITS.maxContextChars,
    maxOutputTokens = DEFAULT_AI_LIMITS.maxOutputTokens,
    cfAi,
  } = options;

  let providerId: AIProviderId = "deepseek";
  if (requestedProvider) {
    const meta = findProvider(requestedProvider);
    if (meta) providerId = meta.id;
  } else if (cfAi && (!apiKey || !apiKey.trim())) {
    providerId = "workers-ai";
  } else if (options.groupId || (options.baseUrl && options.baseUrl.includes("minimax"))) {
    providerId = "minimax";
  }

  const providerMeta = findProvider(providerId);
  let model =
    requestedModel && requestedModel.trim()
      ? requestedModel.trim()
      : providerMeta?.defaultModel || getRecommendedModel(providerId);

  // Auto-upgrade retired / sunsetted MiniMax models
  if (providerId === 'minimax') {
    if (
      model === 'MiniMax-Text-01' ||
      model === 'abab6.5s-chat' ||
      model === 'abab6.5-chat' ||
      model === 'MiniMax-M2.7' ||
      model === 'MiniMax-M2.7-highspeed'
    ) {
      model = 'MiniMax-M3.1-Flash';
    }
  }

  const prompt = buildSummarizePrompt(from, subject, bodyText, targetLangName, maxContextChars);
  const workersMaxTokens = Math.min(maxOutputTokens, 4096);

  let callerResult: { ok: boolean; content?: string; error?: string };

  switch (providerId) {
    case "workers-ai":
      callerResult = await callWorkersAI(cfAi, model, prompt, timeoutMs, workersMaxTokens);
      break;

    case "claude":
      callerResult = await callClaude(apiKey, model, prompt, timeoutMs, customBaseUrl, maxOutputTokens);
      break;

    case "minimax": {
      const apiUrl =
        customBaseUrl ||
        providerMeta?.defaultBaseUrl ||
        "https://api.minimax.chat/v1/text/chatcompletion_v2";
      callerResult = await callMiniMax(apiKey, groupId, model, apiUrl, prompt, timeoutMs, maxOutputTokens);
      break;
    }

    case "deepseek":
    case "groq":
    case "openai":
    case "gemini":
    case "openrouter":
    case "custom":
    default: {
      const baseUrl =
        customBaseUrl || providerMeta?.defaultBaseUrl || "https://api.deepseek.com";
      const extraHeaders: Record<string, string> = {};
      if (providerId === "openrouter") {
        extraHeaders["HTTP-Referer"] = "https://github.com/cf-mail2tg-aibot";
        extraHeaders["X-Title"] = "cf-mail2tg-aibot";
      }
      callerResult = await callOpenAICompatible(
        baseUrl,
        apiKey,
        model,
        prompt,
        timeoutMs,
        extraHeaders,
        maxOutputTokens,
        false
      );
      break;
    }
  }

  const latencyMs = Date.now() - startTime;

  // Robust Fallback: If external API fails or times out, fallback to Workers AI if available
  if ((!callerResult.ok || !callerResult.content) && cfAi && providerId !== 'workers-ai') {
    const fallbackModel = '@cf/meta/llama-3.1-8b-instruct';
    const fbRes = await callWorkersAI(cfAi, fallbackModel, prompt, timeoutMs, workersMaxTokens);
    if (fbRes.ok && fbRes.content) {
      return {
        success: true,
        summary: stripThinkingTags(fbRes.content),
        provider: `${providerId} (自动降级 Workers AI)`,
        latencyMs: Date.now() - startTime,
      };
    }
  }

  if (!callerResult.ok || !callerResult.content) {
    return {
      success: false,
      error: callerResult.error || "AI 总结生成失败",
      provider: providerId,
      latencyMs,
    };
  }

  const cleanSummary = stripThinkingTags(callerResult.content);

  return {
    success: true,
    summary: cleanSummary,
    provider: providerId,
    latencyMs,
  };
}

/**
 * Universal email full-text translation dispatcher
 */
export async function translateEmail(
  options: TranslateEmailOptions
): Promise<TranslateEmailResult> {
  const startTime = Date.now();
  const {
    provider: requestedProvider,
    apiKey = "",
    model: requestedModel,
    baseUrl: customBaseUrl,
    groupId,
    subject,
    bodyText,
    targetLangName = "简体中文",
    timeoutMs = DEFAULT_AI_LIMITS.timeoutMs,
    maxContextChars = DEFAULT_AI_LIMITS.maxContextChars,
    maxOutputTokens = DEFAULT_AI_LIMITS.maxOutputTokens,
    cfAi,
  } = options;

  let providerId: AIProviderId = "deepseek";
  if (requestedProvider) {
    const meta = findProvider(requestedProvider);
    if (meta) providerId = meta.id;
  } else if (cfAi && (!apiKey || !apiKey.trim())) {
    providerId = "workers-ai";
  } else if (options.groupId || (options.baseUrl && options.baseUrl.includes("minimax"))) {
    providerId = "minimax";
  }

  const providerMeta = findProvider(providerId);
  let model =
    requestedModel && requestedModel.trim()
      ? requestedModel.trim()
      : providerMeta?.defaultModel || getRecommendedModel(providerId);

  // Auto-upgrade retired / sunsetted MiniMax models
  if (providerId === 'minimax') {
    if (
      model === 'MiniMax-Text-01' ||
      model === 'abab6.5s-chat' ||
      model === 'abab6.5-chat' ||
      model === 'MiniMax-M2.7' ||
      model === 'MiniMax-M2.7-highspeed'
    ) {
      model = 'MiniMax-M3.1-Flash';
    }
  }

  const prompt = buildTranslatePrompt(subject, bodyText, targetLangName, maxContextChars);
  const workersMaxTokens = Math.min(maxOutputTokens, 4096);

  let callerResult: { ok: boolean; content?: string; error?: string };

  switch (providerId) {
    case "workers-ai":
      callerResult = await callWorkersAI(cfAi, model, prompt, timeoutMs, workersMaxTokens);
      break;

    case "claude":
      callerResult = await callClaude(apiKey, model, prompt, timeoutMs, customBaseUrl, maxOutputTokens);
      break;

    case "minimax": {
      const apiUrl =
        customBaseUrl ||
        providerMeta?.defaultBaseUrl ||
        "https://api.minimax.chat/v1/text/chatcompletion_v2";
      callerResult = await callMiniMax(apiKey, groupId, model, apiUrl, prompt, timeoutMs, maxOutputTokens);
      break;
    }

    case "deepseek":
    case "groq":
    case "openai":
    case "gemini":
    case "openrouter":
    case "custom":
    default: {
      const baseUrl =
        customBaseUrl || providerMeta?.defaultBaseUrl || "https://api.deepseek.com";
      const extraHeaders: Record<string, string> = {};
      if (providerId === "openrouter") {
        extraHeaders["HTTP-Referer"] = "https://github.com/cf-mail2tg-aibot";
        extraHeaders["X-Title"] = "cf-mail2tg-aibot";
      }
      callerResult = await callOpenAICompatible(
        baseUrl,
        apiKey,
        model,
        prompt,
        timeoutMs,
        extraHeaders,
        maxOutputTokens,
        true
      );
      break;
    }
  }

  const latencyMs = Date.now() - startTime;

  // Robust Fallback: If external API fails or times out, fallback to Workers AI if available
  if ((!callerResult.ok || !callerResult.content) && cfAi && providerId !== 'workers-ai') {
    const fallbackModel = '@cf/meta/llama-3.1-8b-instruct';
    const fbRes = await callWorkersAI(cfAi, fallbackModel, prompt, timeoutMs, workersMaxTokens);
    if (fbRes.ok && fbRes.content) {
      const parsed = parseTranslationResponse(fbRes.content, subject, bodyText);
      return {
        success: true,
        translatedSubject: parsed.translatedSubject,
        translatedText: parsed.translatedText,
        provider: `${providerId} (自动降级 Workers AI)`,
        latencyMs: Date.now() - startTime,
      };
    }
  }

  if (!callerResult.ok || !callerResult.content) {
    return {
      success: false,
      error: callerResult.error || "AI 翻译生成失败",
      provider: providerId,
      latencyMs,
    };
  }

  const parsed = parseTranslationResponse(callerResult.content, subject, bodyText);

  return {
    success: true,
    translatedSubject: parsed.translatedSubject,
    translatedText: parsed.translatedText,
    provider: providerId,
    latencyMs,
  };
}