/**
 * =============================================================================
 * Module: src/handlers/wizard.ts
 * Description: Multi-provider interactive /setup wizard and /cancel handler.
 *              Step 1: Backup Forward Email (or skip)
 *              Step 2: AI Provider selection (supports free Workers AI instant
 *                      completion, any paid provider -> Step 3, or skip)
 *              Step 3: API Key entry (ai_api_key) or skip
 * =============================================================================
 */

import {
  sendTelegramMessage,
  answerCallbackQuery,
  deleteTelegramMessage,
} from '../telegram/api';
import { escapeHtml } from '../sanitizer';
import { findProvider, getProviderDisplayName } from '../ai';
import {
  getSetupSession,
  setSetupSession,
  clearSetupSession,
  clearInteractiveSession,
  getEffectiveAiConfig,
  getDynamicConfig,
  setDynamicConfig,
  maskSecret,
  isValidEmail,
} from '../router';
import { getTranslation, type TranslationDict } from '../i18n';
import type { WebhookHandlerContext } from './context';

export function getSetupProviderKeyboard(
  dict: TranslationDict
): Array<Array<{ text: string; callback_data: string }>> {
  const sc = dict.setupCommand;
  const customMeta = findProvider('custom');
  const customLabel = customMeta
    ? getProviderDisplayName(customMeta, dict.langCode)
    : 'Custom Endpoint';

  return [
    [
      {
        text: sc.btnWorkersAiFree || '🆓 Cloudflare Workers AI',
        callback_data: 'setup:p:workers-ai',
      },
    ],
    [
      { text: '🐳 DeepSeek', callback_data: 'setup:p:deepseek' },
      { text: '⚡ Groq', callback_data: 'setup:p:groq' },
      { text: '🟢 OpenAI', callback_data: 'setup:p:openai' },
    ],
    [
      { text: '✨ Gemini', callback_data: 'setup:p:gemini' },
      { text: '🧠 Claude', callback_data: 'setup:p:claude' },
      { text: '🌐 OpenRouter', callback_data: 'setup:p:openrouter' },
    ],
    [
      { text: '🚀 MiniMax', callback_data: 'setup:p:minimax' },
      { text: `🔧 ${customLabel}`, callback_data: 'setup:p:custom' },
    ],
    [
      { text: sc.btnSkipStep || '⏭️ Skip', callback_data: 'setup:skip' },
      { text: dict.dashboard.btnCancel, callback_data: 'm:cancel' },
    ],
  ];
}

function getSetupDoneKeyboard(dict: TranslationDict) {
  return {
    inline_keyboard: [
      [
        { text: dict.startCommand.btnOpenMenu, callback_data: 'm:main' },
        { text: dict.startCommand.btnGuide, callback_data: 'm:guide' },
      ],
      [
        {
          text: dict.usageGuide?.btnTour || dict.startCommand.btnGuide,
          callback_data: 'm:guide:tour:1',
        },
      ],
    ],
  };
}

async function resolveForwardDisplayText(ctx: WebhookHandlerContext): Promise<string> {
  const kv = ctx.env.MAIL_ROUTES_KV;
  const curFwd =
    (kv ? await getDynamicConfig(kv, 'forward_to_email') : null) ||
    ctx.env.FORWARD_TO_EMAIL?.trim() ||
    '';
  return curFwd ? `<code>${escapeHtml(curFwd)}</code>` : ctx.dict.setupCommand.notConfiguredPureTg;
}

async function completeSetupSkipped(
  ctx: WebhookHandlerContext,
  asNewMessage: boolean
): Promise<void> {
  const { env, botToken, adminChatId, dict } = ctx;
  if (env.MAIL_ROUTES_KV) {
    await clearSetupSession(env.MAIL_ROUTES_KV);
  }
  const fwdText = await resolveForwardDisplayText(ctx);
  const effectiveAi = await getEffectiveAiConfig(env, env.MAIL_ROUTES_KV);
  const meta = findProvider(effectiveAi.provider);
  const providerName = meta ? getProviderDisplayName(meta, dict.langCode) : effectiveAi.provider;

  let aiStatusText = dict.setupCommand.notConfiguredRegexFallback;
  if (effectiveAi.provider === 'workers-ai') {
    aiStatusText = dict.setupCommand.freeNoKeyStatus || `${escapeHtml(providerName)}`;
  } else if (effectiveAi.apiKey) {
    aiStatusText = dict.setupCommand.readyWithMask(escapeHtml(maskSecret(effectiveAi.apiKey)));
  }

  const text = dict.setupCommand.skipStep2Text(fwdText, aiStatusText);
  const markup = getSetupDoneKeyboard(dict);

  if (asNewMessage) {
    await sendTelegramMessage(botToken, adminChatId, text, markup);
  } else {
    await ctx.editOrSend(text, markup);
  }
}

async function handleProviderChosen(
  ctx: WebhookHandlerContext,
  providerInput: string,
  fromCallback: boolean
): Promise<boolean> {
  const matched = findProvider(providerInput);
  if (!matched) {
    return false;
  }

  const kv = ctx.env.MAIL_ROUTES_KV;
  const { botToken, adminChatId, dict } = ctx;
  const providerName = getProviderDisplayName(matched, dict.langCode);

  if (kv) {
    await setDynamicConfig(kv, 'ai_provider', matched.id);
    await setDynamicConfig(kv, 'ai_model', matched.defaultModel);
  }

  if (matched.isFreeOrNoKey) {
    if (kv) await clearSetupSession(kv);
    const fwdText = await resolveForwardDisplayText(ctx);
    const msg = dict.setupCommand.step2FreeCompleteText
      ? dict.setupCommand.step2FreeCompleteText(
          escapeHtml(providerName),
          escapeHtml(matched.defaultModel),
          fwdText
        )
      : dict.setupCommand.skipStep2Text(fwdText, escapeHtml(providerName));

    const markup = getSetupDoneKeyboard(dict);
    if (fromCallback) {
      await ctx.editOrSend(msg, markup);
    } else {
      await sendTelegramMessage(botToken, adminChatId, msg, markup);
    }
    return true;
  }

  if (kv) await setSetupSession(kv, 3);
  const prompt = dict.setupCommand.step3KeyPrompt
    ? dict.setupCommand.step3KeyPrompt(escapeHtml(providerName), escapeHtml(matched.defaultModel))
    : dict.setupCommand.step2Card;

  const markup = {
    inline_keyboard: [
      [
        { text: dict.setupCommand.btnSkipStep || '⏭️ Skip', callback_data: 'setup:skip' },
        { text: dict.dashboard.btnCancel, callback_data: 'm:cancel' },
      ],
    ],
  };

  if (fromCallback) {
    await ctx.editOrSend(prompt, markup);
  } else {
    await sendTelegramMessage(botToken, adminChatId, prompt, markup);
  }
  return true;
}

export async function handleWizardCallback(
  ctx: WebhookHandlerContext,
  callbackData: string
): Promise<boolean> {
  const { env, botToken, adminChatId, dict, callbackId = '' } = ctx;
  const kv = env.MAIL_ROUTES_KV;

  if (callbackData === 'm:setup') {
    if (!kv) {
      await answerCallbackQuery(botToken, callbackId, dict.setupCommand.kvRequiredError);
      return true;
    }
    await setSetupSession(kv, 1);
    await answerCallbackQuery(botToken, callbackId);
    await sendTelegramMessage(botToken, adminChatId, dict.setupCommand.startWizardText, {
      inline_keyboard: [[{ text: dict.dashboard.btnCancel, callback_data: 'm:cancel' }]],
    });
    return true;
  }

  if (callbackData === 'm:cancel') {
    if (kv) {
      await clearSetupSession(kv);
      await clearInteractiveSession(kv);
    }
    await answerCallbackQuery(botToken, callbackId, dict.setupCommand.cancelSuccess);
    await sendTelegramMessage(botToken, adminChatId, dict.setupCommand.cancelSuccess, {
      inline_keyboard: [[{ text: dict.startCommand.btnOpenMenu, callback_data: 'm:main' }]],
    });
    return true;
  }

  if (callbackData === 'setup:skip') {
    await answerCallbackQuery(botToken, callbackId);
    await completeSetupSkipped(ctx, false);
    return true;
  }

  if (callbackData.startsWith('setup:p:')) {
    const providerId = callbackData.slice('setup:p:'.length).trim();
    const matched = findProvider(providerId);
    if (!matched) {
      await answerCallbackQuery(
        botToken,
        callbackId,
        dict.setupCommand.step2InvalidProvider || dict.providerCommand.invalidOption
      );
      return true;
    }
    const providerName = getProviderDisplayName(matched, dict.langCode);
    await answerCallbackQuery(botToken, callbackId, providerName);
    await handleProviderChosen(ctx, matched.id, true);
    return true;
  }

  return false;
}

export async function handleWizardCommand(
  ctx: WebhookHandlerContext,
  command: string
): Promise<boolean> {
  const { env, botToken, adminChatId, dict } = ctx;
  const kv = env.MAIL_ROUTES_KV;

  if (command === 'setup') {
    if (!kv) {
      await sendTelegramMessage(botToken, adminChatId, dict.setupCommand.kvRequiredError);
      return true;
    }
    await setSetupSession(kv, 1);
    await sendTelegramMessage(botToken, adminChatId, dict.setupCommand.startWizardText, {
      inline_keyboard: [[{ text: dict.dashboard.btnCancel, callback_data: 'm:cancel' }]],
    });
    return true;
  }

  if (command === 'cancel') {
    if (kv) {
      await clearSetupSession(kv);
      await clearInteractiveSession(kv);
    }
    await sendTelegramMessage(botToken, adminChatId, dict.setupCommand.cancelSuccess);
    return true;
  }

  return false;
}

export async function handleWizardTextStep(
  ctx: WebhookHandlerContext,
  rawText: string
): Promise<boolean> {
  const { env, botToken, adminChatId, dict, message } = ctx;
  const kv = env.MAIL_ROUTES_KV;
  if (!kv) return false;

  const setupStep = await getSetupSession(kv);
  if (!setupStep) return false;

  // Step 1: Backup Forward Email
  if (setupStep === 1) {
    if (rawText.toLowerCase() === 'skip') {
      await setSetupSession(kv, 2);
      await sendTelegramMessage(botToken, adminChatId, dict.setupCommand.skipStep1Text, {
        inline_keyboard: getSetupProviderKeyboard(dict),
      });
      return true;
    }

    if (!isValidEmail(rawText)) {
      await sendTelegramMessage(
        botToken,
        adminChatId,
        dict.setupCommand.formatErrorStep1(escapeHtml(rawText))
      );
      return true;
    }

    const emailToSave = rawText.trim();
    await setDynamicConfig(kv, 'forward_to_email', emailToSave);
    await setSetupSession(kv, 2);
    await sendTelegramMessage(
      botToken,
      adminChatId,
      dict.setupCommand.successStep1Text(escapeHtml(emailToSave)),
      { inline_keyboard: getSetupProviderKeyboard(dict) }
    );
    return true;
  }

  // Step 2: Select AI Provider (text fallback or skip)
  if (setupStep === 2) {
    if (rawText.toLowerCase() === 'skip') {
      await completeSetupSkipped(ctx, true);
      return true;
    }

    const ok = await handleProviderChosen(ctx, rawText.trim(), false);
    if (!ok) {
      await sendTelegramMessage(
        botToken,
        adminChatId,
        dict.setupCommand.step2InvalidProvider || dict.providerCommand.invalidOption,
        { inline_keyboard: getSetupProviderKeyboard(dict) }
      );
    }
    return true;
  }

  // Step 3: Enter AI API Key for the chosen paid provider (or skip)
  if (setupStep === 3) {
    if (rawText.toLowerCase() === 'skip') {
      await completeSetupSkipped(ctx, true);
      return true;
    }

    const cleanKey = rawText.trim().replace(/^['"]|['"]$/g, '');
    if (cleanKey.length === 0) {
      await sendTelegramMessage(botToken, adminChatId, dict.setupCommand.keyEmptyError);
      return true;
    }

    if (message?.message_id) {
      await deleteTelegramMessage(botToken, adminChatId, message.message_id).catch(() => {});
    }

    await setDynamicConfig(kv, 'ai_api_key', cleanKey);
    const effectiveAi = await getEffectiveAiConfig(env, kv);
    if (effectiveAi.provider === 'minimax') {
      await setDynamicConfig(kv, 'minimax_api_key', cleanKey);
    }
    await clearSetupSession(kv);

    const meta = findProvider(effectiveAi.provider);
    const providerName = meta ? getProviderDisplayName(meta, dict.langCode) : effectiveAi.provider;
    const fwdText = await resolveForwardDisplayText(ctx);
    const masked = escapeHtml(maskSecret(cleanKey));

    const msg = dict.setupCommand.successStep3Text
      ? dict.setupCommand.successStep3Text(
          escapeHtml(providerName),
          escapeHtml(effectiveAi.model),
          masked,
          fwdText
        )
      : dict.setupCommand.successStep2Text(masked, fwdText);

    await sendTelegramMessage(botToken, adminChatId, msg, getSetupDoneKeyboard(dict));
    return true;
  }

  return false;
}
