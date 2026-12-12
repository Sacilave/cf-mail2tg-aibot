/**
 * =============================================================================
 * Module: src/ai/adapters.ts
 * Description: Low-level API caller adapters for all supported AI providers.
 *              Guarantees strict compliance with the latest REST API standards.
 * =============================================================================
 */

import { sanitizeErrorMessage } from './sanitizer';

export interface CallerResult {
  ok: boolean;
  content?: string;
  error?: string;
}

/**
 * 1. Cloudflare Workers AI Native Adapter (Edge Native, Free, No API Key)
 */
export async function callWorkersAI(
  cfAi: any,
  model: string,
  prompt: string,
  _timeoutMs: number = 30000,
  maxTokens: number = 512
): Promise<CallerResult> {
  if (!cfAi || typeof cfAi.run !== 'function') {
    return {
      ok: false,
      error: 'Workers AI binding (env.AI) 未在 wrangler.jsonc 中绑定或当前环境不可用',
    };
  }

  try {
    const result: any = await cfAi.run(model, {
      messages: [{ role: 'user', content: prompt }],
      max_tokens: maxTokens,
      temperature: 0.1,
    });

    const reply = typeof result === 'string' ? result : result?.response || '';
    if (!reply) {
      return { ok: false, error: 'Workers AI 返回内容为空' };
    }
    return { ok: true, content: reply };
  } catch (err: any) {
    const rawMsg = err?.message || String(err);
    return { ok: false, error: `Workers AI 调用失败: ${rawMsg.slice(0, 100)}` };
  }
}

/**
 * 2. OpenAI-Compatible Standard Adapter
 * Supports: DeepSeek, Groq, OpenAI, Google Gemini (OpenAI endpoint), OpenRouter, Custom
 */
export async function callOpenAICompatible(
  baseUrl: string,
  apiKey: string,
  model: string,
  prompt: string,
  timeoutMs: number = 30000,
  extraHeaders?: Record<string, string>,
  maxTokens: number = 2048,
  jsonMode: boolean = true
): Promise<CallerResult> {
  if (!apiKey || !apiKey.trim()) {
    return { ok: false, error: '未配置 API Key' };
  }

  let cleanBase = baseUrl.trim().replace(/\/+$/, '');
  if (cleanBase === 'https://api.openai.com') {
    cleanBase = 'https://api.openai.com/v1';
  }
  const endpoint = cleanBase.endsWith('/chat/completions')
    ? cleanBase
    : `${cleanBase}/chat/completions`;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${apiKey.trim()}`,
    ...extraHeaders,
  };

  const payload: any = {
    model,
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.1,
    max_tokens: maxTokens,
  };
  if (jsonMode) {
    payload.response_format = { type: 'json_object' };
  }

  try {
    let res = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');

      // Resilient fallback: If custom/older endpoint rejects `response_format` or `max_tokens` cap, retry cleanly
      const rejectResponseFormat = res.status === 400 && /response_format|json_object|unrecognized/i.test(errText);
      const rejectMaxTokens = res.status === 400 && /max_tokens|max_completion_tokens|token.*limit|range|exceed/i.test(errText);
      if (rejectResponseFormat || rejectMaxTokens) {
        if (rejectResponseFormat) delete payload.response_format;
        if (rejectMaxTokens) delete payload.max_tokens;
        const retryRes = await fetch(endpoint, {
          method: 'POST',
          headers,
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(timeoutMs),
        });
        if (retryRes.ok) {
          const retryData: any = await retryRes.json();
          const reply = retryData?.choices?.[0]?.message?.content || '';
          return { ok: true, content: reply };
        }
      }

      const sanitized = sanitizeErrorMessage(errText, apiKey).slice(0, 100);
      return { ok: false, error: `HTTP ${res.status}: ${sanitized}` };
    }

    const data: any = await res.json();
    const reply = data?.choices?.[0]?.message?.content || '';
    return { ok: true, content: reply };
  } catch (err: any) {
    const rawMsg = err?.message || String(err);
    const isTimeout = /timeout|timed out|abort/i.test(rawMsg);
    const cleanMsg = sanitizeErrorMessage(rawMsg, apiKey);
    return {
      ok: false,
      error: isTimeout ? `请求超时 (${cleanMsg})` : cleanMsg,
    };
  }
}

/**
 * 3. Anthropic Claude Adapter (Messages API)
 */
export async function callClaude(
  apiKey: string,
  model: string,
  prompt: string,
  timeoutMs: number = 30000,
  baseUrl?: string,
  maxTokens: number = 2048
): Promise<CallerResult> {
  if (!apiKey || !apiKey.trim()) {
    return { ok: false, error: '未配置 ANTHROPIC_API_KEY' };
  }

  const cleanBase = (baseUrl || 'https://api.anthropic.com').trim().replace(/\/+$/, '');
  const endpoint = cleanBase.endsWith('/messages')
    ? cleanBase
    : cleanBase.endsWith('/v1')
      ? `${cleanBase}/messages`
      : `${cleanBase}/v1/messages`;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'x-api-key': apiKey.trim(),
    'anthropic-version': '2023-06-01',
  };

  const payload = {
    model,
    max_tokens: maxTokens,
    temperature: 0.1,
    messages: [{ role: 'user', content: prompt }],
  };

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      // Resilient fallback: If model enforces a lower max_tokens cap, retry with safe 4096 cap
      if (res.status === 400 && /max_tokens/i.test(errText) && payload.max_tokens > 4096) {
        const retryRes = await fetch(endpoint, {
          method: 'POST',
          headers,
          body: JSON.stringify({ ...payload, max_tokens: 4096 }),
          signal: AbortSignal.timeout(timeoutMs),
        });
        if (retryRes.ok) {
          const retryData: any = await retryRes.json();
          const reply = retryData?.content?.[0]?.text || '';
          return { ok: true, content: reply };
        }
      }
      const sanitized = sanitizeErrorMessage(errText, apiKey).slice(0, 100);
      return { ok: false, error: `HTTP ${res.status}: ${sanitized}` };
    }

    const data: any = await res.json();
    const reply = data?.content?.[0]?.text || '';
    return { ok: true, content: reply };
  } catch (err: any) {
    const rawMsg = err?.message || String(err);
    const isTimeout = /timeout|timed out|abort/i.test(rawMsg);
    const cleanMsg = sanitizeErrorMessage(rawMsg, apiKey);
    return {
      ok: false,
      error: isTimeout ? `请求超时 (${cleanMsg})` : cleanMsg,
    };
  }
}

/**
 * 4. MiniMax Legacy Adapter
 */
export async function callMiniMax(
  apiKey: string,
  groupId: string | undefined,
  model: string,
  apiUrl: string,
  prompt: string,
  timeoutMs: number = 120000,
  maxTokens: number = 8192
): Promise<CallerResult> {
  if (!apiKey || !apiKey.trim()) {
    return { ok: false, error: '未配置 MINIMAX_API_KEY' };
  }

  const cleanKey = apiKey.trim();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${cleanKey}`,
  };
  if (groupId) {
    headers['Group-Id'] = groupId.trim();
  }

  // Auto-upgrade retired / sunsetted MiniMax models
  let effectiveModel = model;
  if (
    !effectiveModel ||
    effectiveModel === 'MiniMax-Text-01' ||
    effectiveModel === 'abab6.5s-chat' ||
    effectiveModel === 'abab6.5-chat' ||
    effectiveModel === 'MiniMax-M2.7' ||
    effectiveModel === 'MiniMax-M2.7-highspeed'
  ) {
    effectiveModel = 'MiniMax-M3.1-Flash';
  }

  const payload = {
    model: effectiveModel,
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.1,
    max_tokens: maxTokens,
  };

  try {
    const res = await fetch(apiUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      // Resilient fallback: If endpoint rejects high max_tokens, retry without explicit cap
      if (res.status === 400 && /max_tokens|token.*limit|range|exceed/i.test(errText)) {
        const { max_tokens: _omit, ...fallbackPayload } = payload;
        const retryRes = await fetch(apiUrl, {
          method: 'POST',
          headers,
          body: JSON.stringify(fallbackPayload),
          signal: AbortSignal.timeout(timeoutMs),
        });
        if (retryRes.ok) {
          const retryData: any = await retryRes.json();
          const reply =
            retryData?.choices?.[0]?.message?.content ||
            retryData?.choices?.[0]?.text ||
            retryData?.reply ||
            '';
          if (reply) return { ok: true, content: reply };
        }
      }
      const sanitized = sanitizeErrorMessage(errText, cleanKey).slice(0, 150);
      return { ok: false, error: `HTTP ${res.status}: ${sanitized}` };
    }

    const data: any = await res.json();

    // Check MiniMax explicit base_resp status code
    if (data?.base_resp && data.base_resp.status_code !== 0) {
      const msg = data.base_resp.status_msg || '未知错误';
      return {
        ok: false,
        error: `MiniMax (${data.base_resp.status_code}): ${msg}`,
      };
    }

    const reply =
      data?.choices?.[0]?.message?.content ||
      data?.choices?.[0]?.text ||
      data?.reply ||
      '';
    if (!reply) {
      if (data?.base_resp?.status_msg) {
        return { ok: false, error: `MiniMax 错误: ${data.base_resp.status_msg}` };
      }
      return { ok: false, error: 'MiniMax 返回内容为空' };
    }
    return { ok: true, content: reply };
  } catch (err: any) {
    const rawMsg = err?.message || String(err);
    const isTimeout = /timeout|timed out|abort/i.test(rawMsg);
    const cleanMsg = sanitizeErrorMessage(rawMsg, cleanKey);
    return {
      ok: false,
      error: isTimeout ? `请求超时 (${cleanMsg})` : cleanMsg,
    };
  }
}
