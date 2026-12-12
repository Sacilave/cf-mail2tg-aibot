/**
 * =============================================================================
 * Module: src/handlers/ai-settings.ts
 * Description: AI provider/model selection, API key binding, and timeout/context/
 *              token limits settings handlers.
 * =============================================================================
 */

import {
  sendTelegramMessage,
  answerCallbackQuery,
  deleteTelegramMessage,
} from '../telegram/api';
import { escapeHtml } from '../sanitizer';
import {
  findProvider,
  SUPPORTED_PROVIDERS,
  getProviderDisplayName,
  getProviderBadge,
  MAX_AI_LIMITS_PRESET,
  AI_LIMIT_BOUNDS,
} from '../ai';
import {
  setInteractiveSession,
  clearInteractiveSession,
  setDynamicConfig,
  deleteDynamicConfig,
  getEffectiveAiConfig,
  getEffectiveAiLimits,
  resetAiLimits,
  maskSecret,
  parseBoundedPositiveInt,
} from '../router';
import {
  getAiMenuKeyboard,
  getModelsMenuKeyboard,
  renderAiLimitsCard,
  getAiLimitsMenuKeyboard,
  getAiLimitPresetKeyboard,
} from '../card-renderer';
import { getTranslation, type TranslationDict } from '../i18n';
import type { WebhookHandlerContext } from './context';

function getAiMenu(dict: TranslationDict) {
  return dict.aiMenu || getTranslation(dict.langCode).aiMenu!;
}

export async function handleAiCallback(
  ctx: WebhookHandlerContext,
  callbackData: string
): Promise<boolean> {
  const { env, botToken, adminChatId, dict, callbackId = '' } = ctx;
  const am = getAiMenu(dict);

  if (callbackData === 'm:ai') {
    const effectiveAi = await getEffectiveAiConfig(env, env.MAIL_ROUTES_KV);
    const aiLimits = await getEffectiveAiLimits(env, env.MAIL_ROUTES_KV);
    const meta = findProvider(effectiveAi.provider);
    const providerDisplay = meta ? getProviderDisplayName(meta, dict.langCode) : effectiveAi.provider;
    const keyStatusText = effectiveAi.apiKey
      ? am.keyReady
      : effectiveAi.provider === 'workers-ai'
        ? am.keyFree
        : am.keyUnbound;
    const limitsText = am.limitsSummary(
      Math.round(aiLimits.timeoutMs / 1000),
      aiLimits.maxContextChars.toLocaleString('en-US'),
      aiLimits.maxOutputTokens.toLocaleString('en-US')
    );

    const card = [
      am.title,
      `━━━━━━━━━━━━━━━━━━`,
      `• <b>${am.labelProvider}:</b> <b>${escapeHtml(providerDisplay)}</b>`,
      `• <b>${am.labelModel}:</b> <code>${escapeHtml(effectiveAi.model)}</code>`,
      `• <b>${am.labelKeyStatus}:</b> ${keyStatusText}`,
      `• <b>${am.labelLimits}:</b> <code>${escapeHtml(limitsText)}</code>`,
      ``,
      am.menuTip,
    ].join('\n');

    await answerCallbackQuery(botToken, callbackId);
    await ctx.editOrSend(card, {
      inline_keyboard: getAiMenuKeyboard(dict, effectiveAi.provider, effectiveAi.model),
    });
    return true;
  }

  if (callbackData === 'm:ailimits') {
    const aiLimits = await getEffectiveAiLimits(env, env.MAIL_ROUTES_KV);
    const card = renderAiLimitsCard(aiLimits, aiLimits.sources, undefined, dict);

    await answerCallbackQuery(botToken, callbackId);
    await ctx.editOrSend(card, {
      inline_keyboard: getAiLimitsMenuKeyboard(dict),
    });
    return true;
  }

  if (
    callbackData === 'ailim:timeout' ||
    callbackData === 'ailim:context' ||
    callbackData === 'ailim:tokens'
  ) {
    const field = callbackData.slice('ailim:'.length) as 'timeout' | 'context' | 'tokens';
    const aiLimits = await getEffectiveAiLimits(env, env.MAIL_ROUTES_KV);
    const currentValue =
      field === 'timeout'
        ? aiLimits.timeoutMs
        : field === 'context'
          ? aiLimits.maxContextChars
          : aiLimits.maxOutputTokens;
    const fieldTitle =
      field === 'timeout'
        ? am.timeoutSubTitle
        : field === 'context'
          ? am.contextSubTitle
          : am.tokensSubTitle;
    const currentDisplay =
      field === 'timeout'
        ? am.limitsSecUnit(Math.round(currentValue / 1000))
        : field === 'context'
          ? am.limitsCharUnit(currentValue.toLocaleString('en-US'))
          : `${currentValue.toLocaleString('en-US')} tokens`;
    const card = [
      fieldTitle,
      `━━━━━━━━━━━━━━━━━━`,
      `• <b>${am.currentValLabel}:</b> <code>${currentDisplay}</code>`,
      ``,
      am.presetOrCustomTip,
    ].join('\n');

    await answerCallbackQuery(botToken, callbackId);
    await ctx.editOrSend(card, {
      inline_keyboard: getAiLimitPresetKeyboard(dict, field, currentValue),
    });
    return true;
  }

  if (callbackData.startsWith('ailim:set:')) {
    if (!env?.MAIL_ROUTES_KV) {
      await answerCallbackQuery(botToken, callbackId, dict.providerCommand.kvError);
      return true;
    }
    const parts = callbackData.split(':');
    const field = parts[2] as 'timeout' | 'context' | 'tokens';
    const rawVal = parts[3];
    if (field === 'timeout') {
      const val = parseBoundedPositiveInt(rawVal, AI_LIMIT_BOUNDS.timeoutMs.min, AI_LIMIT_BOUNDS.timeoutMs.max);
      if (val !== null) {
        await setDynamicConfig(env.MAIL_ROUTES_KV, 'ai_timeout_ms', String(val));
        await answerCallbackQuery(botToken, callbackId, am.toastSetTimeout(Math.round(val / 1000)));
      }
    } else if (field === 'context') {
      const val = parseBoundedPositiveInt(rawVal, AI_LIMIT_BOUNDS.maxContextChars.min, AI_LIMIT_BOUNDS.maxContextChars.max);
      if (val !== null) {
        await setDynamicConfig(env.MAIL_ROUTES_KV, 'ai_max_context_chars', String(val));
        await answerCallbackQuery(botToken, callbackId, am.toastSetContext(val.toLocaleString('en-US')));
      }
    } else if (field === 'tokens') {
      const val = parseBoundedPositiveInt(rawVal, AI_LIMIT_BOUNDS.maxOutputTokens.min, AI_LIMIT_BOUNDS.maxOutputTokens.max);
      if (val !== null) {
        await setDynamicConfig(env.MAIL_ROUTES_KV, 'ai_max_output_tokens', String(val));
        await answerCallbackQuery(botToken, callbackId, am.toastSetTokens(val.toLocaleString('en-US')));
      }
    }

    const updatedLimits = await getEffectiveAiLimits(env, env.MAIL_ROUTES_KV);
    const card = renderAiLimitsCard(updatedLimits, updatedLimits.sources, am.noticeLimitsUpdated, dict);
    await ctx.editOrSend(card, {
      inline_keyboard: getAiLimitsMenuKeyboard(dict),
    });
    return true;
  }

  if (callbackData === 'ailim:max') {
    if (!env?.MAIL_ROUTES_KV) {
      await answerCallbackQuery(botToken, callbackId, dict.providerCommand.kvError);
      return true;
    }
    await Promise.all([
      setDynamicConfig(env.MAIL_ROUTES_KV, 'ai_timeout_ms', String(MAX_AI_LIMITS_PRESET.timeoutMs)),
      setDynamicConfig(env.MAIL_ROUTES_KV, 'ai_max_context_chars', String(MAX_AI_LIMITS_PRESET.maxContextChars)),
      setDynamicConfig(env.MAIL_ROUTES_KV, 'ai_max_output_tokens', String(MAX_AI_LIMITS_PRESET.maxOutputTokens)),
    ]);
    await answerCallbackQuery(botToken, callbackId, am.toastMaxMode);
    const updatedLimits = await getEffectiveAiLimits(env, env.MAIL_ROUTES_KV);
    const card = renderAiLimitsCard(updatedLimits, updatedLimits.sources, am.noticeMaxMode, dict);
    await ctx.editOrSend(card, {
      inline_keyboard: getAiLimitsMenuKeyboard(dict),
    });
    return true;
  }

  if (callbackData === 'ailim:reset') {
    if (!env?.MAIL_ROUTES_KV) {
      await answerCallbackQuery(botToken, callbackId, dict.providerCommand.kvError);
      return true;
    }
    await resetAiLimits(env.MAIL_ROUTES_KV);
    await answerCallbackQuery(botToken, callbackId, am.toastResetDefaults);
    const updatedLimits = await getEffectiveAiLimits(env, env.MAIL_ROUTES_KV);
    const card = renderAiLimitsCard(updatedLimits, updatedLimits.sources, am.noticeResetDefaults, dict);
    await ctx.editOrSend(card, {
      inline_keyboard: getAiLimitsMenuKeyboard(dict),
    });
    return true;
  }

  if (callbackData.startsWith('ailim:custom:')) {
    if (!env?.MAIL_ROUTES_KV) {
      await answerCallbackQuery(botToken, callbackId, dict.providerCommand.kvError);
      return true;
    }
    const field = callbackData.slice('ailim:custom:'.length) as 'timeout' | 'context' | 'tokens';
    await setInteractiveSession(env.MAIL_ROUTES_KV, {
      type: 'set_ai_limit',
      limitField: field,
      createdAt: Date.now(),
    });
    await answerCallbackQuery(botToken, callbackId);
    const promptText =
      field === 'timeout'
        ? am.customTimeoutPrompt
        : field === 'context'
          ? am.customContextPrompt
          : am.customTokensPrompt;
    await sendTelegramMessage(botToken, adminChatId, promptText, {
      inline_keyboard: [[{ text: dict.dashboard.btnCancel, callback_data: 'm:cancel' }]],
    });
    return true;
  }

  if (callbackData.startsWith('p:')) {
    const providerId = callbackData.slice('p:'.length);
    const providerMeta = findProvider(providerId);
    if (providerMeta && env.MAIL_ROUTES_KV) {
      await setDynamicConfig(env.MAIL_ROUTES_KV, 'ai_provider', providerMeta.id);
      await setDynamicConfig(env.MAIL_ROUTES_KV, 'ai_model', providerMeta.defaultModel);
      const displayName = getProviderDisplayName(providerMeta, dict.langCode);
      const displayBadge = getProviderBadge(providerMeta, dict.langCode);
      await answerCallbackQuery(botToken, callbackId, am.toastSwitchedProvider(displayName));

      const card = [
        am.title,
        `━━━━━━━━━━━━━━━━━━`,
        `• <b>${am.labelProvider}:</b> <b>${escapeHtml(displayName)}</b>`,
        `• <b>${am.labelModel}:</b> <code>${escapeHtml(providerMeta.defaultModel)}</code>`,
        `• <b>${am.labelFeatures}:</b> <i>${escapeHtml(displayBadge)}</i>`,
        ``,
        am.providerSwitchedSuccess,
      ].join('\n');

      await ctx.editOrSend(card, {
        inline_keyboard: getAiMenuKeyboard(dict, providerMeta.id, providerMeta.defaultModel),
      });
    }
    return true;
  }

  if (callbackData === 'm:models') {
    const effectiveAi = await getEffectiveAiConfig(env, env.MAIL_ROUTES_KV);
    const card = [
      dict.modelCommand.title(effectiveAi.provider),
      `━━━━━━━━━━━━━━━━━━`,
      dict.modelCommand.current(effectiveAi.model),
      ``,
      am.modelMenuTip,
    ].join('\n');

    await answerCallbackQuery(botToken, callbackId);
    await ctx.editOrSend(card, {
      inline_keyboard: getModelsMenuKeyboard(dict, effectiveAi.provider, effectiveAi.model),
    });
    return true;
  }

  if (callbackData.startsWith('mod:')) {
    const chosenModel = callbackData.slice('mod:'.length);
    if (env.MAIL_ROUTES_KV) {
      await setDynamicConfig(env.MAIL_ROUTES_KV, 'ai_model', chosenModel);
    }
    const effectiveAi = await getEffectiveAiConfig(env, env.MAIL_ROUTES_KV);
    await answerCallbackQuery(botToken, callbackId, am.toastSwitchedModel(chosenModel));

    const card = [
      dict.modelCommand.title(effectiveAi.provider),
      `━━━━━━━━━━━━━━━━━━`,
      am.modelUpdated(escapeHtml(chosenModel)),
      ``,
      am.modelMenuMoreTip,
    ].join('\n');

    await ctx.editOrSend(card, {
      inline_keyboard: getModelsMenuKeyboard(dict, effectiveAi.provider, chosenModel),
    });
    return true;
  }

  if (callbackData === 'ai:setkey') {
    if (!env?.MAIL_ROUTES_KV) {
      await answerCallbackQuery(botToken, callbackId, dict.providerCommand.kvError);
      return true;
    }
    const effectiveAi = await getEffectiveAiConfig(env, env.MAIL_ROUTES_KV);
    const meta = findProvider(effectiveAi.provider);
    const providerDisplay = meta ? getProviderDisplayName(meta, dict.langCode) : effectiveAi.provider;
    await setInteractiveSession(env.MAIL_ROUTES_KV, {
      type: 'set_ai_key',
      step: 1,
      provider: effectiveAi.provider,
      createdAt: Date.now(),
    });
    await answerCallbackQuery(botToken, callbackId);
    await sendTelegramMessage(
      botToken,
      adminChatId,
      am.setAiKeyPrompt(escapeHtml(providerDisplay)),
      { inline_keyboard: [[{ text: dict.dashboard.btnCancel, callback_data: 'm:cancel' }]] }
    );
    return true;
  }

  if (callbackData === 'ai:resetkey') {
    if (!env?.MAIL_ROUTES_KV) {
      await answerCallbackQuery(botToken, callbackId, dict.providerCommand.kvError);
      return true;
    }
    await deleteDynamicConfig(env.MAIL_ROUTES_KV, 'ai_api_key');
    await answerCallbackQuery(botToken, callbackId, am.toastKeyCleared);
    const effectiveAi = await getEffectiveAiConfig(env, env.MAIL_ROUTES_KV);
    const meta = findProvider(effectiveAi.provider);
    const providerDisplay = meta ? getProviderDisplayName(meta, dict.langCode) : effectiveAi.provider;
    const keyStatusText = effectiveAi.apiKey
      ? am.keyReady
      : effectiveAi.provider === 'workers-ai'
        ? am.keyFree
        : am.keyUnbound;
    const card = [
      am.title,
      `━━━━━━━━━━━━━━━━━━`,
      `• <b>${am.labelProvider}:</b> <b>${escapeHtml(providerDisplay)}</b>`,
      `• <b>${am.labelModel}:</b> <code>${escapeHtml(effectiveAi.model)}</code>`,
      `• <b>${am.labelKeyStatus}:</b> ${keyStatusText}`,
      ``,
      am.keyClearedNote,
    ].join('\n');
    await ctx.editOrSend(card, {
      inline_keyboard: getAiMenuKeyboard(dict, effectiveAi.provider, effectiveAi.model),
    });
    return true;
  }

  return false;
}

export async function handleAiCommand(
  ctx: WebhookHandlerContext,
  command: string,
  parts: string[]
): Promise<boolean> {
  const { env, botToken, adminChatId, dict } = ctx;
  const am = getAiMenu(dict);

  if (command === 'provider' || command === 'ai') {
    if (!env?.MAIL_ROUTES_KV) {
      await sendTelegramMessage(botToken, adminChatId, dict.providerCommand.kvError);
      return true;
    }

    const effectiveAi = await getEffectiveAiConfig(env, env.MAIL_ROUTES_KV);
    const currentMeta = findProvider(effectiveAi.provider);
    const currentProviderName = currentMeta
      ? getProviderDisplayName(currentMeta, dict.langCode)
      : effectiveAi.provider;
    const currentModelName = effectiveAi.model || currentMeta?.defaultModel || 'default';

    const directArg = parts.slice(1).join(' ').trim();
    if (directArg) {
      const matched = findProvider(directArg);
      if (!matched) {
        await sendTelegramMessage(botToken, adminChatId, dict.providerCommand.invalidOption);
        return true;
      }

      await setDynamicConfig(env.MAIL_ROUTES_KV, 'ai_provider', matched.id);
      await setDynamicConfig(env.MAIL_ROUTES_KV, 'ai_model', matched.defaultModel);
      await clearInteractiveSession(env.MAIL_ROUTES_KV);

      const note = matched.isFreeOrNoKey ? am.providerFreeReady : dict.providerCommand.tipSetKey;

      await sendTelegramMessage(
        botToken,
        adminChatId,
        dict.providerCommand.success(
          getProviderDisplayName(matched, dict.langCode),
          matched.defaultModel,
          note
        )
      );
      return true;
    }

    const numberEmojis = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣'];
    const listLines = SUPPORTED_PROVIDERS.map((p, idx) => {
      const emoji = numberEmojis[idx] || `[${p.index}]`;
      const activeMark = p.id === effectiveAi.provider ? am.providerActiveMark : '';
      return `${emoji} <b>${escapeHtml(getProviderDisplayName(p, dict.langCode))}</b> ${getProviderBadge(p, dict.langCode)}${activeMark}`;
    }).join('\n');

    const card = [
      dict.providerCommand.title,
      dict.providerCommand.current(escapeHtml(currentProviderName), escapeHtml(currentModelName)),
      `━━━━━━━━━━━━━━━━━━`,
      dict.providerCommand.prompt,
      ``,
      listLines,
      ``,
      am.providerReplyTip,
    ]
      .filter(Boolean)
      .join('\n');

    await setInteractiveSession(env.MAIL_ROUTES_KV, { type: 'select_provider' });
    await sendTelegramMessage(botToken, adminChatId, card);
    return true;
  }

  if (command === 'model' || command === 'setmodel') {
    if (!env?.MAIL_ROUTES_KV) {
      await sendTelegramMessage(botToken, adminChatId, dict.modelCommand.kvError);
      return true;
    }

    const effectiveAi = await getEffectiveAiConfig(env, env.MAIL_ROUTES_KV);
    const currentMeta = findProvider(effectiveAi.provider);
    const currentProviderName = currentMeta
      ? getProviderDisplayName(currentMeta, dict.langCode)
      : effectiveAi.provider;
    const currentModelName = effectiveAi.model || currentMeta?.defaultModel || 'default';

    const directArg = parts.slice(1).join(' ').trim();
    if (directArg) {
      let chosenModel = directArg;
      const num = parseInt(directArg, 10);
      if (!isNaN(num) && currentMeta && num >= 1 && num <= currentMeta.models.length) {
        chosenModel = currentMeta.models[num - 1].id;
      }

      await setDynamicConfig(env.MAIL_ROUTES_KV, 'ai_model', chosenModel);
      await clearInteractiveSession(env.MAIL_ROUTES_KV);

      await sendTelegramMessage(
        botToken,
        adminChatId,
        dict.modelCommand.success(escapeHtml(chosenModel))
      );
      return true;
    }

    const numberEmojis = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣'];
    const isZh = dict.langCode.startsWith('zh');
    const modelsList = (currentMeta?.models || [])
      .map((m, idx) => {
        const emoji = numberEmojis[idx] || `[${idx + 1}]`;
        const star = m.isRecommended ? am.modelRecommendedMark : '';
        const active = m.id === currentModelName ? am.providerActiveMark : '';
        const desc = isZh ? m.descriptionZh : m.descriptionEn;
        return `${emoji} <code>${escapeHtml(m.id)}</code>${star}${active}\n   • <i>${escapeHtml(desc)}</i>`;
      })
      .join('\n\n');

    const card = [
      dict.modelCommand.title(escapeHtml(currentProviderName)),
      dict.modelCommand.current(escapeHtml(currentModelName)),
      `━━━━━━━━━━━━━━━━━━`,
      dict.modelCommand.prompt,
      ``,
      modelsList || am.modelEmptyList,
      ``,
      am.modelReplyTip(currentMeta?.models.length || 1),
    ]
      .filter(Boolean)
      .join('\n');

    await setInteractiveSession(env.MAIL_ROUTES_KV, {
      type: 'select_model',
      provider: effectiveAi.provider,
    });
    await sendTelegramMessage(botToken, adminChatId, card);
    return true;
  }

  return false;
}

export async function handleAiInteractiveInput(
  ctx: WebhookHandlerContext,
  interactiveSession: any,
  rawText: string
): Promise<boolean> {
  const { env, botToken, adminChatId, dict, update } = ctx;
  const kv = env.MAIL_ROUTES_KV;
  const am = getAiMenu(dict);

  if (interactiveSession.type === 'select_provider') {
    const rawChoice = rawText.trim();
    const matchedProvider = findProvider(rawChoice);
    if (!matchedProvider) {
      await sendTelegramMessage(botToken, adminChatId, dict.providerCommand.invalidOption);
      return true;
    }

    await setDynamicConfig(kv, 'ai_provider', matchedProvider.id);
    await setDynamicConfig(kv, 'ai_model', matchedProvider.defaultModel);
    await clearInteractiveSession(kv);

    const note = matchedProvider.isFreeOrNoKey ? am.providerFreeReady : dict.providerCommand.tipSetKey;

    await sendTelegramMessage(
      botToken,
      adminChatId,
      dict.providerCommand.success(
        getProviderDisplayName(matchedProvider, dict.langCode),
        matchedProvider.defaultModel,
        note
      )
    );
    return true;
  }

  if (interactiveSession.type === 'select_model') {
    const rawChoice = rawText.trim();
    const providerMeta = findProvider(interactiveSession.provider || 'deepseek');
    let chosenModel = rawChoice;

    const num = parseInt(rawChoice, 10);
    if (!isNaN(num) && providerMeta && num >= 1 && num <= providerMeta.models.length) {
      chosenModel = providerMeta.models[num - 1].id;
    }

    if (!chosenModel) {
      await sendTelegramMessage(botToken, adminChatId, dict.modelCommand.invalidOption);
      return true;
    }

    await setDynamicConfig(kv, 'ai_model', chosenModel);
    await clearInteractiveSession(kv);

    await sendTelegramMessage(botToken, adminChatId, dict.modelCommand.success(escapeHtml(chosenModel)));
    return true;
  }

  if (interactiveSession.type === 'set_ai_limit' && interactiveSession.limitField) {
    const field = interactiveSession.limitField;
    const num = Number(rawText.trim().replace(/[,，\s]/g, ''));

    if (field === 'timeout') {
      const minSec = Math.round(AI_LIMIT_BOUNDS.timeoutMs.min / 1000);
      const maxSec = Math.round(AI_LIMIT_BOUNDS.timeoutMs.max / 1000);
      if (!Number.isFinite(num) || num < minSec || num > maxSec) {
        await sendTelegramMessage(botToken, adminChatId, am.customTimeoutError(minSec, maxSec));
        return true;
      }
      await setDynamicConfig(kv, 'ai_timeout_ms', String(Math.round(num) * 1000));
    } else if (field === 'context') {
      const { min, max } = AI_LIMIT_BOUNDS.maxContextChars;
      if (!Number.isFinite(num) || num < min || num > max) {
        await sendTelegramMessage(botToken, adminChatId, am.customContextError(min, max));
        return true;
      }
      await setDynamicConfig(kv, 'ai_max_context_chars', String(Math.round(num)));
    } else {
      const { min, max } = AI_LIMIT_BOUNDS.maxOutputTokens;
      if (!Number.isFinite(num) || num < min || num > max) {
        await sendTelegramMessage(botToken, adminChatId, am.customTokensError(min, max));
        return true;
      }
      await setDynamicConfig(kv, 'ai_max_output_tokens', String(Math.round(num)));
    }

    await clearInteractiveSession(kv);
    const updatedLimits = await getEffectiveAiLimits(env, kv);
    const card = renderAiLimitsCard(updatedLimits, updatedLimits.sources, am.noticeCustomSaved, dict);
    await sendTelegramMessage(botToken, adminChatId, card, {
      inline_keyboard: getAiLimitsMenuKeyboard(dict),
    });
    return true;
  }

  if (interactiveSession.type === 'set_ai_key') {
    const cleanKey = rawText.trim().replace(/^['"]|['"]$/g, '');
    if (!cleanKey) {
      await sendTelegramMessage(botToken, adminChatId, am.keyEmptyError);
      return true;
    }
    if (update.message?.message_id) {
      await deleteTelegramMessage(botToken, adminChatId, update.message.message_id);
    }
    await setDynamicConfig(kv, 'ai_api_key', cleanKey);
    await clearInteractiveSession(kv);
    await sendTelegramMessage(
      botToken,
      adminChatId,
      am.keySavedSuccess(escapeHtml(maskSecret(cleanKey))),
      {
        inline_keyboard: [
          [
            { text: dict.dashboard.btnAi, callback_data: 'm:ai' },
            { text: dict.dashboard.btnBackMain, callback_data: 'm:main' },
          ],
        ],
      }
    );
    return true;
  }

  return false;
}
