/**
 * =============================================================================
 * Module: src/handlers/admin-commands.ts
 * Description: Dashboard menus, start/guide cards, routes/tags/keywords/forward/
 *              whitelist/language/config commands, and idle prompt handling.
 * =============================================================================
 */

import {
  sendTelegramMessage,
  answerCallbackQuery,
  editMessageText,
  deleteTelegramMessage,
} from '../telegram/api';
import { escapeHtml, formatBytes, DEFAULT_MARKETING_KEYWORDS } from '../sanitizer';
import { findProvider, getProviderDisplayName } from '../ai';
import { ALLOWED_TAGS, isValidTag, DEFAULT_PRESET_RULES } from '../config';
import {
  listCustomRules,
  addCustomRule,
  deleteCustomRule,
  getCustomRule,
  getCustomTags,
  addCustomTag,
  deleteCustomTag,
  getMarketingKeywords,
  setMarketingKeywords,
  appendMarketingKeywords,
  resetMarketingKeywords,
  ensureLanguageKeywords,
  getWhitelist,
  setWhitelist,
  appendWhitelist,
  resetWhitelist,
  getDynamicConfig,
  setDynamicConfig,
  deleteDynamicConfig,
  resolveEffectiveGmailAliasesEnabled,
  getEffectiveAiConfig,
  getEffectiveResendKey,
  getOutboundSendMode,
  setOutboundSendMode,
  OUTBOUND_REMINDER_DELAY_SEC,
  OUTBOUND_COUNTDOWN_DELAY_SEC,
  setInteractiveSession,
  clearInteractiveSession,
  maskSecret,
  isValidEmail,
} from '../router';
import {
  renderMasterDashboardHtml,
  getMasterMenuKeyboard,
  renderMoreSettingsHtml,
  getMoreSettingsKeyboard,
  renderSendModeSettingsHtml,
  getSendModeSettingsKeyboard,
  renderStartCardHtml,
  getStartKeyboard,
  renderUsageGuideHtml,
  getUsageGuideKeyboard,
  renderUsageGuideCategoryHtml,
  getUsageGuideCategoryKeyboard,
  renderUsageGuideTourHtml,
  getUsageGuideTourKeyboard,
  type GuideCategory,
  getRoutesMenuKeyboard,
  getRouteTagSelectionKeyboard,
  getTagsMenuKeyboard,
  getKeywordsMenuKeyboard,
  getForwardMenuKeyboard,
} from '../card-renderer';
import {
  getTranslation,
  normalizeLanguage,
  getLanguageKeyboard,
  getCommandsPayload,
} from '../i18n';
import {
  buildReplyKeyboardMarkup,
  buildRemoveKeyboardMarkup,
} from '../telegram/keyboards';
import type { WebhookHandlerContext } from './context';

export async function handleAdminCallback(
  ctx: WebhookHandlerContext,
  callbackData: string
): Promise<boolean> {
  const { env, botToken, adminChatId, dict, currentLang, callbackId = '', messageId } = ctx;
  const common = dict.common || getTranslation(dict.langCode).common!;
  const dash = dict.dashboard;

  if (callbackData === 'm:start') {
    const effectiveAi = await getEffectiveAiConfig(env, env.MAIL_ROUTES_KV);
    const fwd = (await getDynamicConfig(env.MAIL_ROUTES_KV, 'forward_to_email')) || env.FORWARD_TO_EMAIL || '';
    const aliasesEnabled =
      String((await getDynamicConfig(env.MAIL_ROUTES_KV, 'enable_gmail_aliases')) ?? env.ENABLE_GMAIL_ALIASES ?? 'true').toLowerCase() === 'true';

    const startCard = renderStartCardHtml({
      dict,
      provider: effectiveAi.provider,
      model: effectiveAi.model,
      forwardEmail: fwd,
      gmailAliasesEnabled: aliasesEnabled,
    });

    await answerCallbackQuery(botToken, callbackId);
    await ctx.editOrSend(startCard, { inline_keyboard: getStartKeyboard(dict) });
    return true;
  }

  if (callbackData.startsWith('m:guide:cat:')) {
    const cat = callbackData.slice('m:guide:cat:'.length) as GuideCategory;
    const validCats: GuideCategory[] = ['read', 'send', 'routes', 'spam', 'ai', 'all'];
    const safeCat: GuideCategory = validCats.includes(cat) ? cat : 'all';
    await answerCallbackQuery(botToken, callbackId);
    await ctx.editOrSend(renderUsageGuideCategoryHtml(dict, safeCat), {
      inline_keyboard: getUsageGuideCategoryKeyboard(dict, safeCat),
    });
    return true;
  }

  if (callbackData.startsWith('m:guide:tour:')) {
    const rawStep = parseInt(callbackData.slice('m:guide:tour:'.length), 10);
    const step = Number.isFinite(rawStep) ? Math.min(4, Math.max(1, rawStep)) : 1;
    await answerCallbackQuery(botToken, callbackId);
    await ctx.editOrSend(renderUsageGuideTourHtml(dict, step), {
      inline_keyboard: getUsageGuideTourKeyboard(dict, step),
    });
    return true;
  }

  if (callbackData === 'm:guide') {
    await answerCallbackQuery(botToken, callbackId);
    await ctx.editOrSend(renderUsageGuideHtml(dict), {
      inline_keyboard: getUsageGuideKeyboard(dict),
    });
    return true;
  }

  if (callbackData === 'm:main' || callbackData === 'm:refresh') {
    const effectiveAi = await getEffectiveAiConfig(env, env.MAIL_ROUTES_KV);
    const fwd = (await getDynamicConfig(env.MAIL_ROUTES_KV, 'forward_to_email')) || env.FORWARD_TO_EMAIL || '';
    const aliasesEnabled =
      String((await getDynamicConfig(env.MAIL_ROUTES_KV, 'enable_gmail_aliases')) ?? env.ENABLE_GMAIL_ALIASES ?? 'true').toLowerCase() === 'true';
    const rules = await listCustomRules(env.MAIL_ROUTES_KV);
    const kws = await getMarketingKeywords(env.MAIL_ROUTES_KV);

    const card = renderMasterDashboardHtml({
      dict,
      provider: effectiveAi.provider,
      model: effectiveAi.model,
      keyConfigured: Boolean(effectiveAi.apiKey || effectiveAi.provider === 'workers-ai'),
      forwardEmail: fwd,
      gmailAliasesEnabled: aliasesEnabled,
      customRulesCount: rules.length,
      keywordsCount: kws.length,
      langName: dict.langName,
    });

    await answerCallbackQuery(
      botToken,
      callbackId,
      callbackData === 'm:refresh' ? dash.toastUpdated : undefined
    );
    await ctx.editOrSend(card, { inline_keyboard: getMasterMenuKeyboard(dict) });
    return true;
  }

  if (callbackData === 'm:more') {
    const kbPref = env?.MAIL_ROUTES_KV ? await getDynamicConfig(env.MAIL_ROUTES_KV, 'tg_reply_keyboard') : null;
    const kbEnabled = kbPref !== 'off';
    await answerCallbackQuery(botToken, callbackId);
    await ctx.editOrSend(renderMoreSettingsHtml(dict), {
      inline_keyboard: getMoreSettingsKeyboard(dict, kbEnabled),
    });
    return true;
  }

  if (callbackData === 'm:kb_toggle') {
    const currentPref = env?.MAIL_ROUTES_KV ? await getDynamicConfig(env.MAIL_ROUTES_KV, 'tg_reply_keyboard') : null;
    const nextEnabled = currentPref === 'off';
    if (env?.MAIL_ROUTES_KV) {
      await setDynamicConfig(env.MAIL_ROUTES_KV, 'tg_reply_keyboard', nextEnabled ? 'on' : 'off');
    }
    const toastMsg = nextEnabled ? dash.toastKeyboardShown : dash.toastKeyboardHidden;
    await answerCallbackQuery(botToken, callbackId, toastMsg);
    await ctx.editOrSend(renderMoreSettingsHtml(dict), {
      inline_keyboard: getMoreSettingsKeyboard(dict, nextEnabled),
    });
    await sendTelegramMessage(
      botToken,
      adminChatId,
      toastMsg,
      nextEnabled ? buildReplyKeyboardMarkup(dict) : buildRemoveKeyboardMarkup(),
      true
    );
    return true;
  }

  if (callbackData === 'm:sendmode') {
    const currentMode = env?.MAIL_ROUTES_KV ? await getOutboundSendMode(env.MAIL_ROUTES_KV) : 'manual';
    await answerCallbackQuery(botToken, callbackId);
    await ctx.editOrSend(
      renderSendModeSettingsHtml(dict, currentMode, OUTBOUND_REMINDER_DELAY_SEC, OUTBOUND_COUNTDOWN_DELAY_SEC),
      { inline_keyboard: getSendModeSettingsKeyboard(dict, currentMode, OUTBOUND_COUNTDOWN_DELAY_SEC) }
    );
    return true;
  }

  if (callbackData === 'sm:set:manual' || callbackData === 'sm:set:auto_countdown') {
    const nextMode = callbackData === 'sm:set:auto_countdown' ? 'auto_countdown' : 'manual';
    if (env?.MAIL_ROUTES_KV) {
      await setOutboundSendMode(env.MAIL_ROUTES_KV, nextMode);
    }
    const toastMsg =
      nextMode === 'auto_countdown'
        ? dash.toastSendModeAuto(OUTBOUND_COUNTDOWN_DELAY_SEC)
        : dash.toastSendModeManual(OUTBOUND_REMINDER_DELAY_SEC);
    await answerCallbackQuery(botToken, callbackId, toastMsg);
    await ctx.editOrSend(
      renderSendModeSettingsHtml(dict, nextMode, OUTBOUND_REMINDER_DELAY_SEC, OUTBOUND_COUNTDOWN_DELAY_SEC),
      { inline_keyboard: getSendModeSettingsKeyboard(dict, nextMode, OUTBOUND_COUNTDOWN_DELAY_SEC) }
    );
    return true;
  }

  if (callbackData === 'm:routes') {
    const rules = await listCustomRules(env.MAIL_ROUTES_KV);
    const defaultTarget = dash.routesDefaultTarget || common.defaultForwardTarget;
    const customLines =
      rules.length > 0
        ? rules
            .map(
              (r) =>
                `• <code>${escapeHtml(r.prefix)}</code> ➜ <b>${escapeHtml(dict.emailCard.personaTags[r.tag] || r.tag)}</b> <i>(${escapeHtml(r.forwardEmail || defaultTarget)})</i>`
            )
            .join('\n')
        : `<i>${dict.routesCommand.noCustomRules}</i>`;

    const card = [
      dash.routesTitle,
      `━━━━━━━━━━━━━━━━━━`,
      dash.routesCustomHeader || dict.routesCommand.customRulesTitle,
      customLines,
      ``,
      dash.routesBaselineHeader || dict.routesCommand.presetBaselineTitle,
      ...(dash.routesBaselineLines || [dict.routesCommand.fallbackGeneric]),
      `━━━━━━━━━━━━━━━━━━`,
      dash.routesTip || '',
    ]
      .filter((line, idx, arr) => line !== '' || (idx > 0 && idx < arr.length - 1))
      .join('\n');

    await answerCallbackQuery(botToken, callbackId);
    await ctx.editOrSend(card, { inline_keyboard: getRoutesMenuKeyboard(dict, rules) });
    return true;
  }

  if (callbackData === 'm:tags') {
    const customTags = await getCustomTags(env.MAIL_ROUTES_KV);
    const card = [
      dash.tagsTitle || '🏷️',
      `━━━━━━━━━━━━━━━━━━`,
      dash.tagsPrompt || '',
      ``,
      dash.tagsDefaultBaseline || '',
      `• ${customTags.length > 0 ? customTags.map((t) => `<code>${escapeHtml(t)}</code>`).join(' · ') : `<i>${dash.tagsEmpty || ''}</i>`}`,
      ``,
      dash.tagsTip || '',
    ]
      .filter((line, idx, arr) => line !== '' || (idx > 0 && idx < arr.length - 1))
      .join('\n');

    await answerCallbackQuery(botToken, callbackId);
    await ctx.editOrSend(card, { inline_keyboard: getTagsMenuKeyboard(dict, customTags) });
    return true;
  }

  if (callbackData === 'ta:start') {
    if (env.MAIL_ROUTES_KV) {
      await setInteractiveSession(env.MAIL_ROUTES_KV, { type: 'add_custom_tag' });
    }
    await answerCallbackQuery(botToken, callbackId);
    await ctx.editOrSend(dash.tagsAddPrompt || '', {
      inline_keyboard: [[{ text: dash.btnCancel, callback_data: 'm:tags' }]],
    });
    return true;
  }

  if (callbackData.startsWith('td:')) {
    const tag = callbackData.slice('td:'.length);
    await deleteCustomTag(env.MAIL_ROUTES_KV, tag);
    await answerCallbackQuery(
      botToken,
      callbackId,
      dash.tagsDeleteToast ? dash.tagsDeleteToast(tag) : tag
    );
    const customTags = await getCustomTags(env.MAIL_ROUTES_KV);
    const card = [
      dash.tagsTitle || '🏷️',
      `━━━━━━━━━━━━━━━━━━`,
      dash.tagsDeleteSuccess ? dash.tagsDeleteSuccess(escapeHtml(tag)) : `✅ ${escapeHtml(tag)}`,
      ``,
      dash.tagsDefaultBaseline || '',
      `• ${customTags.length > 0 ? customTags.map((t) => `<code>${escapeHtml(t)}</code>`).join(' · ') : `<i>${dash.tagsEmpty || ''}</i>`}`,
    ]
      .filter(Boolean)
      .join('\n');

    await ctx.editOrSend(card, { inline_keyboard: getTagsMenuKeyboard(dict, customTags) });
    return true;
  }

  if (callbackData === 'ra:start') {
    const customTags = await getCustomTags(env.MAIL_ROUTES_KV);
    const card = [
      dash.routesAddStep1Title || dash.routesTitle,
      `━━━━━━━━━━━━━━━━━━`,
      dash.routesSelectTagPrompt,
    ].join('\n');

    await answerCallbackQuery(botToken, callbackId);
    await ctx.editOrSend(card, {
      inline_keyboard: getRouteTagSelectionKeyboard(dict, customTags),
    });
    return true;
  }

  if (callbackData.startsWith('ra:tag:')) {
    const tag = callbackData.slice('ra:tag:'.length);
    if (env.MAIL_ROUTES_KV) {
      await setInteractiveSession(env.MAIL_ROUTES_KV, {
        type: 'add_route_prefix',
        tag,
      });
    }
    const localizedTag = dict.emailCard.personaTags[tag] || tag;
    const card = [
      dash.routesAddStep2Title || dash.routesTitle,
      `━━━━━━━━━━━━━━━━━━`,
      dash.routesInputPrefixPrompt(localizedTag),
    ].join('\n');

    await answerCallbackQuery(
      botToken,
      callbackId,
      dash.routesTagSelectedToast ? dash.routesTagSelectedToast(localizedTag) : localizedTag
    );
    await ctx.editOrSend(card, {
      inline_keyboard: [[{ text: dash.btnCancel, callback_data: 'm:routes' }]],
    });
    return true;
  }

  if (callbackData.startsWith('rd:')) {
    const prefix = callbackData.slice('rd:'.length);
    const deleted = await deleteCustomRule(env.MAIL_ROUTES_KV, prefix);
    await answerCallbackQuery(
      botToken,
      callbackId,
      deleted ? dict.routesCommand.delAlertDeleted : dict.routesCommand.delAlertNotFound
    );
    const rules = await listCustomRules(env.MAIL_ROUTES_KV);
    const defaultTarget = dash.routesDefaultTarget || common.defaultForwardTarget;

    const customLines =
      rules.length > 0
        ? rules
            .map(
              (r) =>
                `• <code>${escapeHtml(r.prefix)}</code> ➜ <b>${escapeHtml(dict.emailCard.personaTags[r.tag] || r.tag)}</b> <i>(${escapeHtml(r.forwardEmail || defaultTarget)})</i>`
            )
            .join('\n')
        : `<i>${dict.routesCommand.noCustomRules}</i>`;

    const card = [
      dash.routesTitle,
      `━━━━━━━━━━━━━━━━━━`,
      dash.routesDeletedSuccess(escapeHtml(prefix)),
      ``,
      dash.routesCustomHeader || dict.routesCommand.customRulesTitle,
      customLines,
    ].join('\n');

    await ctx.editOrSend(card, { inline_keyboard: getRoutesMenuKeyboard(dict, rules) });
    return true;
  }

  if (callbackData === 'm:kw') {
    const kws = await getMarketingKeywords(env.MAIL_ROUTES_KV);
    const card = [
      dash.kwTitle,
      `━━━━━━━━━━━━━━━━━━`,
      dict.keywordsCommand.countDesc(kws.length),
      ``,
      dash.kwPreviewHeader || '',
      `<code>${escapeHtml(kws.slice(0, 15).join(', '))}${kws.length > 15 ? ' ...' : ''}</code>`,
      ``,
      dash.kwAddTip || '',
    ]
      .filter((line, idx, arr) => line !== '' || (idx > 0 && idx < arr.length - 1))
      .join('\n');

    await answerCallbackQuery(botToken, callbackId);
    await ctx.editOrSend(card, { inline_keyboard: getKeywordsMenuKeyboard(dict) });
    return true;
  }

  if (callbackData === 'kw:view') {
    const kws = await getMarketingKeywords(env.MAIL_ROUTES_KV);
    const card = [
      dash.kwFullViewTitle ? dash.kwFullViewTitle(kws.length) : `${dash.kwTitle} (${kws.length})`,
      `━━━━━━━━━━━━━━━━━━`,
      `<code>${escapeHtml(kws.join(', '))}</code>`,
    ].join('\n');

    await answerCallbackQuery(botToken, callbackId);
    await ctx.editOrSend(card, {
      inline_keyboard: [[{ text: dash.btnBackMain, callback_data: 'm:kw' }]],
    });
    return true;
  }

  if (callbackData === 'kw:reset_confirm') {
    await resetMarketingKeywords(env.MAIL_ROUTES_KV);
    const kws = await getMarketingKeywords(env.MAIL_ROUTES_KV);
    await answerCallbackQuery(botToken, callbackId, dash.kwResetToast || dash.toastUpdated);

    const card = [
      dash.kwTitle,
      `━━━━━━━━━━━━━━━━━━`,
      dash.kwResetSuccess || dash.toastUpdated,
      dict.keywordsCommand.countDesc(kws.length),
      ``,
      dash.kwPreviewHeader || '',
      `<code>${escapeHtml(kws.slice(0, 15).join(', '))}${kws.length > 15 ? ' ...' : ''}</code>`,
    ]
      .filter((line, idx, arr) => line !== '' || (idx > 0 && idx < arr.length - 1))
      .join('\n');

    await ctx.editOrSend(card, { inline_keyboard: getKeywordsMenuKeyboard(dict) });
    return true;
  }

  if (callbackData === 'kw:add_start') {
    if (!env?.MAIL_ROUTES_KV) {
      await answerCallbackQuery(botToken, callbackId, dict.keywordsCommand.kvError);
      return true;
    }
    await setInteractiveSession(env.MAIL_ROUTES_KV, {
      type: 'add_keywords',
      step: 1,
      createdAt: Date.now(),
    });
    await answerCallbackQuery(botToken, callbackId);
    await sendTelegramMessage(
      botToken,
      adminChatId,
      dash.kwAddPrompt || '',
      { inline_keyboard: [[{ text: dash.btnCancel, callback_data: 'm:cancel' }]] }
    );
    return true;
  }

  const buildForwardCardLines = (fwd: string, aliasesActive: boolean, extraNotice?: string) => {
    const lines = [
      dash.fwdTitle,
      `━━━━━━━━━━━━━━━━━━`,
      `• ${dash.fwdTargetLabel || ''} ${fwd ? `<code>${escapeHtml(fwd)}</code>` : (dash.fwdPureTg || dash.statusForwardNone || '')}`,
      `• ${dash.fwdAliasLabel || ''} ${aliasesActive ? (dash.fwdAliasOn || dash.statusAliasOn || '') : (dash.fwdAliasOff || dash.statusAliasOff || '')}`,
      ``,
      extraNotice || dash.fwdTip || '',
    ];
    return lines.filter(Boolean).join('\n');
  };

  if (callbackData === 'm:fwd') {
    const fwd = (await getDynamicConfig(env.MAIL_ROUTES_KV, 'forward_to_email')) || env.FORWARD_TO_EMAIL || '';
    const aliasesActive =
      String((await getDynamicConfig(env.MAIL_ROUTES_KV, 'enable_gmail_aliases')) ?? env.ENABLE_GMAIL_ALIASES ?? 'true').toLowerCase() === 'true';

    await answerCallbackQuery(botToken, callbackId);
    await ctx.editOrSend(buildForwardCardLines(fwd, aliasesActive), {
      inline_keyboard: getForwardMenuKeyboard(dict, aliasesActive),
    });
    return true;
  }

  if (callbackData === 'fwd:toggle_alias') {
    const cur =
      String((await getDynamicConfig(env.MAIL_ROUTES_KV, 'enable_gmail_aliases')) ?? env.ENABLE_GMAIL_ALIASES ?? 'true').toLowerCase() === 'true';
    const next = !cur;
    if (env.MAIL_ROUTES_KV) {
      await setDynamicConfig(env.MAIL_ROUTES_KV, 'enable_gmail_aliases', String(next));
    }
    await answerCallbackQuery(
      botToken,
      callbackId,
      next ? (dash.fwdAliasOnToast || dash.toastUpdated) : (dash.fwdAliasOffToast || dash.toastUpdated)
    );

    const fwd = (await getDynamicConfig(env.MAIL_ROUTES_KV, 'forward_to_email')) || env.FORWARD_TO_EMAIL || '';
    await ctx.editOrSend(buildForwardCardLines(fwd, next), {
      inline_keyboard: getForwardMenuKeyboard(dict, next),
    });
    return true;
  }

  if (callbackData === 'fwd:set_start') {
    if (!env?.MAIL_ROUTES_KV) {
      await answerCallbackQuery(botToken, callbackId, dict.setkeyCommand.kvError);
      return true;
    }
    await setInteractiveSession(env.MAIL_ROUTES_KV, {
      type: 'set_forward_email',
      step: 1,
      createdAt: Date.now(),
    });
    await answerCallbackQuery(botToken, callbackId);
    await sendTelegramMessage(
      botToken,
      adminChatId,
      dash.fwdSetPrompt || '',
      { inline_keyboard: [[{ text: dash.btnCancel, callback_data: 'm:cancel' }]] }
    );
    return true;
  }

  if (callbackData === 'fwd:reset_confirm') {
    if (!env?.MAIL_ROUTES_KV) {
      await answerCallbackQuery(botToken, callbackId, dict.setkeyCommand.kvError);
      return true;
    }
    await deleteDynamicConfig(env.MAIL_ROUTES_KV, 'forward_to_email');
    await answerCallbackQuery(botToken, callbackId, dash.fwdResetToast || dash.toastUpdated);
    const fwd = (await getDynamicConfig(env.MAIL_ROUTES_KV, 'forward_to_email')) || env.FORWARD_TO_EMAIL || '';
    const aliasesActive =
      String((await getDynamicConfig(env.MAIL_ROUTES_KV, 'enable_gmail_aliases')) ?? env.ENABLE_GMAIL_ALIASES ?? 'true').toLowerCase() === 'true';
    await ctx.editOrSend(buildForwardCardLines(fwd, aliasesActive, dash.fwdResetDone), {
      inline_keyboard: getForwardMenuKeyboard(dict, aliasesActive),
    });
    return true;
  }

  if (callbackData === 'm:lang') {
    await answerCallbackQuery(botToken, callbackId);
    await ctx.editOrSend(
      `${dict.langCommand.selectPrompt}${dict.langCommand.currentLang(dict.langName)}`,
      { inline_keyboard: getLanguageKeyboard(currentLang, true, dash.btnBackMain) }
    );
    return true;
  }

  if (callbackData.startsWith('lang:')) {
    const targetLang = callbackData.slice('lang:'.length);
    const normalized = normalizeLanguage(targetLang);
    if (normalized) {
      if (env.MAIL_ROUTES_KV) {
        await setDynamicConfig(env.MAIL_ROUTES_KV, 'system_language', normalized);
        await ensureLanguageKeywords(env.MAIL_ROUTES_KV, normalized);
      }
      const newDict = getTranslation(normalized);
      await answerCallbackQuery(botToken, callbackId, newDict.langCommand.successAlert(newDict.langName));
      if (messageId) {
        await editMessageText(
          botToken,
          adminChatId,
          messageId,
          newDict.langCommand.successCard(newDict.langName),
          { inline_keyboard: [[{ text: newDict.dashboard.btnBackMain, callback_data: 'm:main' }]] }
        );
      }
      try {
        await fetch(`https://api.telegram.org/bot${botToken}/setMyCommands`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(getCommandsPayload(normalized)),
        });
      } catch {}
    }
    return true;
  }

  if (callbackData.startsWith('del_confirm:')) {
    const prefix = callbackData.slice('del_confirm:'.length);
    const deleted = await deleteCustomRule(env.MAIL_ROUTES_KV, prefix);
    await answerCallbackQuery(
      botToken,
      callbackId,
      deleted ? dict.routesCommand.delAlertDeleted : dict.routesCommand.delAlertNotFound
    );
    if (messageId) {
      await editMessageText(
        botToken,
        adminChatId,
        messageId,
        deleted
          ? dict.routesCommand.delSuccessText(escapeHtml(prefix))
          : dict.routesCommand.delNotFoundText(escapeHtml(prefix))
      );
    }
    return true;
  }

  if (callbackData.startsWith('del_cancel:')) {
    const prefix = callbackData.slice('del_cancel:'.length);
    await answerCallbackQuery(botToken, callbackId, dict.routesCommand.delAlertCancelled);
    if (messageId) {
      await editMessageText(
        botToken,
        adminChatId,
        messageId,
        dict.routesCommand.delCancelledText(escapeHtml(prefix))
      );
    }
    return true;
  }

  return false;
}

export async function handleAdminInteractiveInput(
  ctx: WebhookHandlerContext,
  interactiveSession: any,
  rawText: string
): Promise<boolean> {
  const { env, botToken, adminChatId, dict } = ctx;
  const kv = env.MAIL_ROUTES_KV;
  const common = dict.common || getTranslation(dict.langCode).common!;
  const dash = dict.dashboard;

  if (interactiveSession.type === 'add_route_prefix') {
    const chosenTag = interactiveSession.tag || '通用';
    const inputParts = rawText.trim().split(/\s+/).filter(Boolean);
    const prefix = (inputParts[0] || '').toLowerCase().replace(/^@+/, '');
    const forwardEmail = inputParts[1] || '';

    if (!prefix || !/^[a-zA-Z0-9._-]+$/.test(prefix)) {
      await sendTelegramMessage(
        botToken,
        adminChatId,
        dict.routesCommand.addInvalidPrefix(escapeHtml(rawText))
      );
      return true;
    }

    await addCustomRule(kv, {
      prefix,
      tag: chosenTag,
      forwardEmail,
    });
    await clearInteractiveSession(kv);

    const localizedTag = dict.emailCard.personaTags[chosenTag] || chosenTag;
    await sendTelegramMessage(
      botToken,
      adminChatId,
      dash.routesAddSuccess(
        escapeHtml(prefix),
        escapeHtml(localizedTag),
        escapeHtml(forwardEmail || common.defaultForwardTarget)
      ),
      { inline_keyboard: [[{ text: dash.btnRoutes, callback_data: 'm:routes' }]] }
    );
    return true;
  }

  if (interactiveSession.type === 'add_custom_tag') {
    const tagInput = rawText.trim().replace(/[#\s]/g, '');
    if (!tagInput || tagInput.length > 10) {
      await sendTelegramMessage(botToken, adminChatId, dash.tagsInvalid || '');
      return true;
    }

    await addCustomTag(kv, tagInput);
    await clearInteractiveSession(kv);

    const successMsg = dash.tagsAddSuccess
      ? dash.tagsAddSuccess(escapeHtml(tagInput))
      : `✅ ${escapeHtml(tagInput)}`;

    await sendTelegramMessage(botToken, adminChatId, successMsg, {
      inline_keyboard: [
        [
          { text: dash.btnTags || '🏷️ Tags', callback_data: 'm:tags' },
          { text: dash.btnAddRoute, callback_data: 'ra:start' },
        ],
      ],
    });
    return true;
  }

  if (interactiveSession.type === 'add_keywords') {
    const lines = rawText
      .split(/\r?\n|[\s,，]+/)
      .map((s: string) => s.trim())
      .filter((s: string) => s.length > 0 && !s.startsWith('#'));

    if (lines.length === 0) {
      await sendTelegramMessage(botToken, adminChatId, dict.keywordsCommand.emptyError);
      return true;
    }

    const appendResult = await appendMarketingKeywords(kv, lines);
    await clearInteractiveSession(kv);

    await sendTelegramMessage(
      botToken,
      adminChatId,
      dict.keywordsCommand.successAppend(
        appendResult.addedCount,
        appendResult.totalCount,
        escapeHtml(lines.join('\n'))
      ),
      {
        inline_keyboard: [
          [
            { text: dash.btnKeywords, callback_data: 'm:kw' },
            { text: dash.btnBackMain, callback_data: 'm:main' },
          ],
        ],
      }
    );
    return true;
  }

  if (interactiveSession.type === 'set_forward_email') {
    const targetEmail = rawText.trim();
    if (!isValidEmail(targetEmail)) {
      await sendTelegramMessage(
        botToken,
        adminChatId,
        dict.setupCommand.formatErrorStep1(escapeHtml(targetEmail))
      );
      return true;
    }

    await setDynamicConfig(kv, 'forward_to_email', targetEmail);
    await clearInteractiveSession(kv);

    await sendTelegramMessage(
      botToken,
      adminChatId,
      dash.fwdSetSuccess
        ? dash.fwdSetSuccess(escapeHtml(targetEmail))
        : `✅ <code>${escapeHtml(targetEmail)}</code>`,
      {
        inline_keyboard: [
          [
            { text: dash.btnForward, callback_data: 'm:fwd' },
            { text: dash.btnBackMain, callback_data: 'm:main' },
          ],
        ],
      }
    );
    return true;
  }

  return false;
}

export async function handleAdminCommand(
  ctx: WebhookHandlerContext,
  opts: {
    command: string;
    parts: string[];
    rawText: string;
    isWhitelistReply: boolean;
    isKeywordReply: boolean;
  }
): Promise<boolean> {
  const { env, botToken, adminChatId, dict, currentLang, baseForwardTarget, update } = ctx;
  const { command, parts, rawText, isWhitelistReply, isKeywordReply } = opts;
  const common = dict.common || getTranslation(dict.langCode).common!;

  if (command === 'lang' || command === 'language') {
    const arg = parts[1];
    if (!arg) {
      await sendTelegramMessage(
        botToken,
        adminChatId,
        `${dict.langCommand.selectPrompt}${dict.langCommand.currentLang(dict.langName)}`,
        { inline_keyboard: getLanguageKeyboard(currentLang) }
      );
      return true;
    }

    const normalized = normalizeLanguage(arg);
    if (!normalized) {
      await sendTelegramMessage(botToken, adminChatId, dict.langCommand.invalidArg);
      return true;
    }

    if (env?.MAIL_ROUTES_KV) {
      await setDynamicConfig(env.MAIL_ROUTES_KV, 'system_language', normalized);
      await ensureLanguageKeywords(env.MAIL_ROUTES_KV, normalized);
    }
    const newDict = getTranslation(normalized);
    try {
      await fetch(`https://api.telegram.org/bot${botToken}/setMyCommands`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(getCommandsPayload(normalized)),
      });
    } catch {}

    const kbPref = env?.MAIL_ROUTES_KV ? await getDynamicConfig(env.MAIL_ROUTES_KV, 'tg_reply_keyboard') : null;
    await sendTelegramMessage(
      botToken,
      adminChatId,
      newDict.langCommand.successCard(newDict.langName),
      kbPref !== 'off' ? buildReplyKeyboardMarkup(newDict) : undefined
    );
    return true;
  }

  if (command === 'status' || command === 'config' || command === 'keys') {
    const effectiveAi = await getEffectiveAiConfig(env, env?.MAIL_ROUTES_KV);
    const meta = findProvider(effectiveAi.provider);
    const providerName = meta ? getProviderDisplayName(meta, dict.langCode) : effectiveAi.provider;
    const modelName = effectiveAi.model || meta?.defaultModel || 'gpt-4o-mini';

    const aiSourceText =
      effectiveAi.source === 'kv'
        ? dict.sources.kvOverride
        : effectiveAi.source === 'env'
          ? dict.sources.envDefault
          : '';

    let llmStatusText = dict.configCommand.llmNotConfigured;
    if (effectiveAi.isFreeOrNoKey) {
      llmStatusText =
        dict.configCommand.llmFreeReady ||
        dict.configCommand.llmReady(escapeHtml(providerName));
    } else if (effectiveAi.isConfigured) {
      llmStatusText = dict.configCommand.llmReady(escapeHtml(aiSourceText));
    }

    const dynamicForward = await getDynamicConfig(env?.MAIL_ROUTES_KV, 'forward_to_email');
    const effectiveForward = dynamicForward || env?.FORWARD_TO_EMAIL?.trim() || '';
    const forwardSource = dynamicForward
      ? dict.sources.kvOverride
      : env?.FORWARD_TO_EMAIL
        ? dict.sources.envDefault
        : '';

    const dynamicLang = await getDynamicConfig(env?.MAIL_ROUTES_KV, 'system_language');
    const langSource = dynamicLang
      ? dict.sources.kvOverride
      : env?.DEFAULT_LANGUAGE
        ? dict.sources.envDefault
        : '';

    const effectiveResend = await getEffectiveResendKey(env, env?.MAIL_ROUTES_KV);
    const dynamicResend = await getDynamicConfig(env?.MAIL_ROUTES_KV, 'resend_api_key');
    const resendSource = dynamicResend
      ? dict.sources.kvOverride
      : env?.RESEND_API_KEY
        ? dict.sources.envDefault
        : '';

    const keywords = await getMarketingKeywords(env?.MAIL_ROUTES_KV);
    const customRules = await listCustomRules(env?.MAIL_ROUTES_KV);
    const hasKv = Boolean(env?.MAIL_ROUTES_KV);
    const blockAll =
      env?.BLOCK_ALL_ATTACHMENTS === true ||
      String(env?.BLOCK_ALL_ATTACHMENTS || '').toLowerCase() === 'true';
    const maxSizeBytes = Number(env?.MAX_EMAIL_SIZE_BYTES) || 5 * 1024 * 1024;
    const marketingPolicy = env?.MARKETING_TG_POLICY || 'silent';
    const aliasesActive = await resolveEffectiveGmailAliasesEnabled(env?.MAIL_ROUTES_KV, env);

    const cfg = dict.configCommand;
    const configCard = [
      cfg.title,
      `━━━━━━━━━━━━━━━━━━`,
      cfg.llmTitle,
      cfg.llmProvider ? cfg.llmProvider(escapeHtml(providerName)) : `  • ${escapeHtml(providerName)}`,
      llmStatusText,
      effectiveAi.apiKey ? cfg.llmMaskedKey(escapeHtml(maskSecret(effectiveAi.apiKey))) : '',
      cfg.llmModel(escapeHtml(modelName)),
      ``,
      cfg.forwardTitle,
      effectiveForward
        ? cfg.forwardTarget(escapeHtml(effectiveForward), escapeHtml(forwardSource))
        : cfg.forwardNotConfigured,
      aliasesActive ? cfg.forwardAliasesActive : cfg.forwardAliasesDisabled,
      ``,
      cfg.resendTitle || '',
      effectiveResend && cfg.resendReady
        ? cfg.resendReady(escapeHtml(maskSecret(effectiveResend)), escapeHtml(resendSource))
        : cfg.resendNotBound || '',
      ``,
      cfg.kvTitle,
      hasKv ? cfg.kvConnected : cfg.kvNotConnected,
      cfg.kvKeywordsCount(keywords.length),
      cfg.kvCustomRulesCount(customRules.length),
      ``,
      cfg.securityTitle,
      blockAll ? cfg.securityBlockAll : cfg.securityHighRiskOnly,
      cfg.securityMaxCap(formatBytes(maxSizeBytes)),
      cfg.securityMarketingPolicy(marketingPolicy === 'mute' ? 'mute' : 'silent'),
      ``,
      cfg.systemLangTitle,
      cfg.systemLangDesc(dict.langName, escapeHtml(langSource)),
      `━━━━━━━━━━━━━━━━━━`,
      cfg.shortcutsTitle,
      cfg.shortcutProvider || '',
      cfg.shortcutModel || '',
      cfg.shortcutSetkeyAi || '',
      cfg.shortcutSetkeyMinimax,
      cfg.shortcutSetkeyForward,
      cfg.shortcutSetkeyResend || '',
      cfg.shortcutResetkeyResend || '',
      cfg.shortcutResetkeyMinimax,
      cfg.shortcutResetkeyForward,
      cfg.shortcutLang,
    ]
      .filter(Boolean)
      .join('\n');

    await sendTelegramMessage(botToken, adminChatId, configCard);
    return true;
  }

  if (command === 'setkey') {
    const subType = (parts[1] || '').toLowerCase();
    const subVal = parts.slice(2).join(' ').trim();
    const sk = dict.setkeyCommand;

    if (!subType || !subVal) {
      await sendTelegramMessage(
        botToken,
        adminChatId,
        [
          sk.helpTitle,
          `━━━━━━━━━━━━━━━━━━`,
          sk.helpUsage,
          ``,
          sk.helpAi || '',
          sk.helpResend || '',
          sk.helpMinimax,
          sk.helpForward,
          ``,
          sk.helpTip,
        ]
          .filter(Boolean)
          .join('\n')
      );
      return true;
    }

    if (!env?.MAIL_ROUTES_KV) {
      await sendTelegramMessage(botToken, adminChatId, sk.kvError);
      return true;
    }
    if (update?.message?.message_id) {
      await deleteTelegramMessage(botToken, adminChatId, update.message.message_id);
    }

    if (subType === 'ai') {
      await setDynamicConfig(env.MAIL_ROUTES_KV, 'ai_api_key', subVal);
      const successMsg = sk.successAi
        ? sk.successAi(escapeHtml(maskSecret(subVal)))
        : sk.successMinimax(escapeHtml(maskSecret(subVal)));
      await sendTelegramMessage(botToken, adminChatId, successMsg);
      return true;
    }

    if (subType === 'minimax') {
      await setDynamicConfig(env.MAIL_ROUTES_KV, 'minimax_api_key', subVal);
      await sendTelegramMessage(
        botToken,
        adminChatId,
        sk.successMinimax(escapeHtml(maskSecret(subVal)))
      );
      return true;
    }

    if (subType === 'resend') {
      const cleanKey = subVal.trim().replace(/^['"]|['"]$/g, '');
      if (!cleanKey) {
        await sendTelegramMessage(botToken, adminChatId, sk.resendKeyEmpty || common.resendNotSet);
        return true;
      }
      await setDynamicConfig(env.MAIL_ROUTES_KV, 'resend_api_key', cleanKey);
      await sendTelegramMessage(
        botToken,
        adminChatId,
        sk.successResend ? sk.successResend(escapeHtml(maskSecret(cleanKey))) : maskSecret(cleanKey)
      );
      return true;
    }

    if (subType === 'forward') {
      if (!isValidEmail(subVal)) {
        await sendTelegramMessage(
          botToken,
          adminChatId,
          sk.invalidForwardEmail
            ? sk.invalidForwardEmail(escapeHtml(subVal))
            : dict.setupCommand.formatErrorStep1(escapeHtml(subVal))
        );
        return true;
      }
      await setDynamicConfig(env.MAIL_ROUTES_KV, 'forward_to_email', subVal);
      await sendTelegramMessage(botToken, adminChatId, sk.successForward(escapeHtml(subVal)));
      return true;
    }

    await sendTelegramMessage(botToken, adminChatId, sk.unsupportedType(escapeHtml(subType)));
    return true;
  }

  if (command === 'resetkey') {
    const subType = (parts[1] || '').toLowerCase();
    const validTypes = ['minimax', 'forward', 'ai', 'provider', 'model', 'resend'];
    if (!subType || !validTypes.includes(subType)) {
      await sendTelegramMessage(
        botToken,
        adminChatId,
        `${dict.resetkeyCommand.helpTitle}\n` +
          `━━━━━━━━━━━━━━━━━━\n` +
          `${dict.resetkeyCommand.helpUsage}\n\n` +
          `${dict.resetkeyCommand.helpDesc}`
      );
      return true;
    }

    if (!env?.MAIL_ROUTES_KV) {
      await sendTelegramMessage(botToken, adminChatId, dict.resetkeyCommand.kvError);
      return true;
    }

    if (subType === 'ai') {
      await deleteDynamicConfig(env.MAIL_ROUTES_KV, 'ai_api_key');
    } else if (subType === 'provider') {
      await deleteDynamicConfig(env.MAIL_ROUTES_KV, 'ai_provider');
      await deleteDynamicConfig(env.MAIL_ROUTES_KV, 'ai_model');
    } else if (subType === 'model') {
      await deleteDynamicConfig(env.MAIL_ROUTES_KV, 'ai_model');
    } else if (subType === 'minimax') {
      await deleteDynamicConfig(env.MAIL_ROUTES_KV, 'minimax_api_key');
    } else if (subType === 'forward') {
      await deleteDynamicConfig(env.MAIL_ROUTES_KV, 'forward_to_email');
    } else if (subType === 'resend') {
      await deleteDynamicConfig(env.MAIL_ROUTES_KV, 'resend_api_key');
    }

    await sendTelegramMessage(botToken, adminChatId, dict.resetkeyCommand.successReset(subType));
    return true;
  }

  const wlDict = dict.whitelistCommand || getTranslation(dict.langCode).whitelistCommand!;

  if (command === 'whitelist' || command === 'wl') {
    const whitelist = await getWhitelist(env?.MAIL_ROUTES_KV, env?.FORWARD_TO_EMAIL);
    await sendTelegramMessage(
      botToken,
      adminChatId,
      `${wlDict.title}\n` +
        `━━━━━━━━━━━━━━━━━━\n` +
        `${wlDict.countDesc(whitelist.length)}\n\n` +
        `${wlDict.instructions}\n\n` +
        `<pre><code>${escapeHtml(whitelist.join('\n'))}</code></pre>`,
      { force_reply: true, selective: true }
    );
    return true;
  }

  if (command === 'setwhitelist' || command === 'setwl' || isWhitelistReply) {
    let contentToParse = rawText;
    if (command === 'setwhitelist' || command === 'setwl') {
      contentToParse = rawText.replace(/^\/?(setwhitelist|setwl)\s*/i, '');
    }

    const lines = contentToParse
      .split(/\r?\n/)
      .map((s: string) => s.trim().toLowerCase())
      .filter((s: string) => s.length > 0 && !s.startsWith('#'));

    if (lines.length === 0) {
      await sendTelegramMessage(botToken, adminChatId, wlDict.emptyError);
      return true;
    }

    if (!env?.MAIL_ROUTES_KV) {
      await sendTelegramMessage(botToken, adminChatId, wlDict.kvError);
      return true;
    }

    const success = await setWhitelist(env.MAIL_ROUTES_KV, lines);
    if (success) {
      const previewList = lines.slice(0, 15).join(', ');
      const moreCount =
        lines.length > 15
          ? (wlDict.moreItemsCount ? wlDict.moreItemsCount(lines.length) : ` (+${lines.length})`)
          : '';
      await sendTelegramMessage(
        botToken,
        adminChatId,
        wlDict.successUpdate(lines.length, escapeHtml(previewList), moreCount)
      );
    } else {
      await sendTelegramMessage(botToken, adminChatId, wlDict.updateError);
    }
    return true;
  }

  if (command === 'addwhitelist' || command === 'addwl') {
    const contentToParse = rawText.replace(/^\/?(addwhitelist|addwl)\s*/i, '');
    const lines = contentToParse
      .split(/\r?\n/)
      .map((s: string) => s.trim().toLowerCase())
      .filter((s: string) => s.length > 0 && !s.startsWith('#'));

    if (lines.length === 0) {
      await sendTelegramMessage(
        botToken,
        adminChatId,
        `${wlDict.addHelpTitle}\n━━━━━━━━━━━━━━━━━━\n${wlDict.addHelpUsage}\n\n${wlDict.addHelpDesc}`
      );
      return true;
    }

    if (!env?.MAIL_ROUTES_KV) {
      await sendTelegramMessage(botToken, adminChatId, wlDict.kvError);
      return true;
    }

    const appendResult = await appendWhitelist(env.MAIL_ROUTES_KV, lines, env.FORWARD_TO_EMAIL);
    if (appendResult.success) {
      await sendTelegramMessage(
        botToken,
        adminChatId,
        wlDict.successAppend(appendResult.addedCount, appendResult.totalCount, escapeHtml(lines.join('\n')))
      );
    } else {
      await sendTelegramMessage(botToken, adminChatId, wlDict.appendError);
    }
    return true;
  }

  if (command === 'resetwhitelist') {
    if (!env?.MAIL_ROUTES_KV) {
      await sendTelegramMessage(botToken, adminChatId, wlDict.kvError);
      return true;
    }
    await resetWhitelist(env.MAIL_ROUTES_KV);
    await sendTelegramMessage(botToken, adminChatId, wlDict.resetSuccess(1));
    return true;
  }

  if (command === 'keywords' || command === 'kw') {
    const keywords = await getMarketingKeywords(env?.MAIL_ROUTES_KV);
    await sendTelegramMessage(
      botToken,
      adminChatId,
      `${dict.keywordsCommand.title}\n` +
        `━━━━━━━━━━━━━━━━━━\n` +
        `${dict.keywordsCommand.countDesc(keywords.length)}\n\n` +
        `${dict.keywordsCommand.instructions}\n\n` +
        `<pre><code>${escapeHtml(keywords.join('\n'))}</code></pre>`,
      { force_reply: true, selective: true }
    );
    return true;
  }

  if (command === 'setkeywords' || command === 'setkw' || isKeywordReply) {
    let contentToParse = rawText;
    if (command === 'setkeywords' || command === 'setkw') {
      contentToParse = rawText.replace(/^\/?(setkeywords|setkw)\s*/i, '');
    }

    const lines = contentToParse
      .split(/\r?\n/)
      .map((s: string) => s.trim())
      .filter((s: string) => s.length > 0 && !s.startsWith('#'));

    if (lines.length === 0) {
      await sendTelegramMessage(botToken, adminChatId, dict.keywordsCommand.emptyError);
      return true;
    }

    if (!env?.MAIL_ROUTES_KV) {
      await sendTelegramMessage(botToken, adminChatId, dict.keywordsCommand.kvError);
      return true;
    }

    const success = await setMarketingKeywords(env.MAIL_ROUTES_KV, lines);
    if (success) {
      const previewList = lines.slice(0, 15).join(', ');
      const moreCount =
        lines.length > 15
          ? (dict.keywordsCommand.moreItemsCount
              ? dict.keywordsCommand.moreItemsCount(lines.length)
              : ` (+${lines.length})`)
          : '';
      await sendTelegramMessage(
        botToken,
        adminChatId,
        dict.keywordsCommand.successUpdate(lines.length, escapeHtml(previewList), moreCount)
      );
    } else {
      await sendTelegramMessage(botToken, adminChatId, dict.keywordsCommand.updateError);
    }
    return true;
  }

  if (command === 'addkeywords' || command === 'addkw') {
    const contentToParse = rawText.replace(/^\/?(addkeywords|addkw)\s*/i, '');
    const lines = contentToParse
      .split(/\r?\n/)
      .map((s: string) => s.trim())
      .filter((s: string) => s.length > 0 && !s.startsWith('#'));

    if (lines.length === 0) {
      await sendTelegramMessage(
        botToken,
        adminChatId,
        `${dict.keywordsCommand.addHelpTitle}\n` +
          `━━━━━━━━━━━━━━━━━━\n` +
          `${dict.keywordsCommand.addHelpUsage}\n\n` +
          `${dict.keywordsCommand.addHelpDesc}`
      );
      return true;
    }

    if (!env?.MAIL_ROUTES_KV) {
      await sendTelegramMessage(botToken, adminChatId, dict.keywordsCommand.kvError);
      return true;
    }

    const appendResult = await appendMarketingKeywords(env.MAIL_ROUTES_KV, lines);
    if (appendResult.success) {
      await sendTelegramMessage(
        botToken,
        adminChatId,
        dict.keywordsCommand.successAppend(
          appendResult.addedCount,
          appendResult.totalCount,
          escapeHtml(lines.join('\n'))
        )
      );
    } else {
      await sendTelegramMessage(botToken, adminChatId, dict.keywordsCommand.appendError);
    }
    return true;
  }

  if (command === 'resetkeywords') {
    if (!env?.MAIL_ROUTES_KV) {
      await sendTelegramMessage(botToken, adminChatId, dict.keywordsCommand.kvError);
      return true;
    }
    await resetMarketingKeywords(env.MAIL_ROUTES_KV);
    await sendTelegramMessage(
      botToken,
      adminChatId,
      dict.keywordsCommand.resetSuccess(DEFAULT_MARKETING_KEYWORDS.length)
    );
    return true;
  }

  if (command === 'add') {
    if (parts.length === 1) {
      await sendTelegramMessage(
        botToken,
        adminChatId,
        `${dict.routesCommand.addHelpTitle}\n` +
          `━━━━━━━━━━━━━━━━━━\n` +
          `${dict.routesCommand.addHelpUsage}`
      );
      return true;
    }

    const tagInput = parts[1];
    const prefixInput = parts[2];
    const forwardInput = parts[3];

    if (!prefixInput) {
      await sendTelegramMessage(botToken, adminChatId, dict.routesCommand.addMissingPrefix);
      return true;
    }

    if (!isValidTag(tagInput)) {
      await sendTelegramMessage(
        botToken,
        adminChatId,
        dict.routesCommand.addInvalidTag(ALLOWED_TAGS.join(' / '), escapeHtml(tagInput))
      );
      return true;
    }

    const cleanPrefix = prefixInput.toLowerCase().replace(/@.*$/, '').trim();
    if (!cleanPrefix || !/^[a-z0-9._-]+$/i.test(cleanPrefix)) {
      await sendTelegramMessage(
        botToken,
        adminChatId,
        dict.routesCommand.addInvalidPrefix(escapeHtml(prefixInput))
      );
      return true;
    }

    const targetForward = forwardInput?.trim() || baseForwardTarget;

    if (!env.MAIL_ROUTES_KV) {
      await sendTelegramMessage(botToken, adminChatId, dict.keywordsCommand.kvError);
      return true;
    }

    await addCustomRule(env.MAIL_ROUTES_KV, {
      prefix: cleanPrefix,
      tag: tagInput,
      forwardEmail: targetForward,
      createdAt: Date.now(),
    });

    await sendTelegramMessage(
      botToken,
      adminChatId,
      dict.routesCommand.addSuccess(cleanPrefix, tagInput, targetForward)
    );
    return true;
  }

  if (command === 'del') {
    if (parts.length === 1) {
      await sendTelegramMessage(
        botToken,
        adminChatId,
        `${dict.routesCommand.delHelpTitle}\n` +
          `━━━━━━━━━━━━━━━━━━\n` +
          `${dict.routesCommand.delHelpUsage}`
      );
      return true;
    }

    const targetPrefix = parts[1].toLowerCase().replace(/@.*$/, '').trim();
    const existing = await getCustomRule(env.MAIL_ROUTES_KV, targetPrefix);

    if (!existing) {
      await sendTelegramMessage(
        botToken,
        adminChatId,
        dict.routesCommand.delNotFound(escapeHtml(targetPrefix))
      );
      return true;
    }

    await sendTelegramMessage(
      botToken,
      adminChatId,
      dict.routesCommand.delConfirmPrompt(existing.prefix, existing.tag, existing.forwardEmail || ''),
      {
        inline_keyboard: [
          [
            { text: dict.routesCommand.delBtnConfirm, callback_data: `del_confirm:${existing.prefix}` },
            { text: dict.routesCommand.delBtnCancel, callback_data: `del_cancel:${existing.prefix}` },
          ],
        ],
      }
    );
    return true;
  }

  if (command === 'routes' || command === 'list') {
    const customRules = await listCustomRules(env.MAIL_ROUTES_KV);
    const defaultTarget = dict.dashboard.routesDefaultTarget || common.defaultForwardTarget;
    let customText = '';
    if (customRules.length === 0) {
      customText = dict.routesCommand.noCustomRules;
    } else {
      customText = customRules
        .map(
          (r, i) =>
            `${i + 1}. <code>${escapeHtml(r.prefix)}@*</code> ➔ 🏷️ <b>${escapeHtml(dict.emailCard.personaTags[r.tag] || r.tag)}</b> ➔ <code>${escapeHtml(r.forwardEmail || defaultTarget)}</code>`
        )
        .join('\n');
    }

    const presetText = DEFAULT_PRESET_RULES.map(
      (r) => `• <b>${escapeHtml(r.name)}</b> ➔ 🏷️ <b>${escapeHtml(dict.emailCard.personaTags[r.tag] || r.tag)}</b>`
    ).join('\n');

    await sendTelegramMessage(
      botToken,
      adminChatId,
      `${dict.routesCommand.title}\n` +
        `━━━━━━━━━━━━━━━━━━\n` +
        `${dict.routesCommand.presetBaselineTitle}\n` +
        `${presetText}\n` +
        `${dict.routesCommand.fallbackGeneric}\n\n` +
        `${dict.routesCommand.customRulesTitle}\n` +
        `${customText}`,
      { inline_keyboard: getRoutesMenuKeyboard(dict, customRules) }
    );
    return true;
  }

  if (command === 'guide') {
    await sendTelegramMessage(botToken, adminChatId, renderUsageGuideHtml(dict), {
      inline_keyboard: getUsageGuideKeyboard(dict),
    });
    return true;
  }

  if (command === 'start') {
    try {
      await fetch(`https://api.telegram.org/bot${botToken}/setMyCommands`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(getCommandsPayload(currentLang)),
      });
    } catch {}

    const effectiveAi = await getEffectiveAiConfig(env, env?.MAIL_ROUTES_KV);
    const fwd = (await getDynamicConfig(env?.MAIL_ROUTES_KV, 'forward_to_email')) || env.FORWARD_TO_EMAIL || '';
    const aliasesEnabled =
      String((await getDynamicConfig(env?.MAIL_ROUTES_KV, 'enable_gmail_aliases')) ?? env.ENABLE_GMAIL_ALIASES ?? 'true').toLowerCase() === 'true';

    const startCard = renderStartCardHtml({
      dict,
      provider: effectiveAi.provider,
      model: effectiveAi.model,
      forwardEmail: fwd,
      gmailAliasesEnabled: aliasesEnabled,
    });

    await sendTelegramMessage(botToken, adminChatId, startCard, {
      inline_keyboard: getStartKeyboard(dict),
    });
    const kbPref = env?.MAIL_ROUTES_KV ? await getDynamicConfig(env.MAIL_ROUTES_KV, 'tg_reply_keyboard') : null;
    if (kbPref !== 'off') {
      await sendTelegramMessage(
        botToken,
        adminChatId,
        dict.dashboard.tipTapButtons || '⌨️',
        buildReplyKeyboardMarkup(dict),
        true
      );
    }
    return true;
  }

  if (command === 'settings') {
    const kbPref = env?.MAIL_ROUTES_KV ? await getDynamicConfig(env.MAIL_ROUTES_KV, 'tg_reply_keyboard') : null;
    const kbEnabled = kbPref !== 'off';
    await sendTelegramMessage(botToken, adminChatId, renderMoreSettingsHtml(dict), {
      inline_keyboard: getMoreSettingsKeyboard(dict, kbEnabled),
    });
    return true;
  }

  if (command === 'menu' || command === 'dashboard') {
    try {
      await fetch(`https://api.telegram.org/bot${botToken}/setMyCommands`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(getCommandsPayload(currentLang)),
      });
    } catch {}

    const effectiveAi = await getEffectiveAiConfig(env, env?.MAIL_ROUTES_KV);
    const fwd = (await getDynamicConfig(env?.MAIL_ROUTES_KV, 'forward_to_email')) || env.FORWARD_TO_EMAIL || '';
    const aliasesEnabled =
      String((await getDynamicConfig(env?.MAIL_ROUTES_KV, 'enable_gmail_aliases')) ?? env.ENABLE_GMAIL_ALIASES ?? 'true').toLowerCase() === 'true';
    const rules = await listCustomRules(env?.MAIL_ROUTES_KV);
    const kws = await getMarketingKeywords(env?.MAIL_ROUTES_KV);

    const card = renderMasterDashboardHtml({
      dict,
      provider: effectiveAi.provider,
      model: effectiveAi.model,
      keyConfigured: Boolean(effectiveAi.apiKey || effectiveAi.provider === 'workers-ai'),
      forwardEmail: fwd,
      gmailAliasesEnabled: aliasesEnabled,
      customRulesCount: rules.length,
      keywordsCount: kws.length,
      langName: dict.langName,
    });

    await sendTelegramMessage(botToken, adminChatId, card, {
      inline_keyboard: getMasterMenuKeyboard(dict),
    });
    return true;
  }

  if (command === 'help') {
    try {
      await fetch(`https://api.telegram.org/bot${botToken}/setMyCommands`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(getCommandsPayload(currentLang)),
      });
    } catch {}

    await sendTelegramMessage(
      botToken,
      adminChatId,
      `${dict.helpCommand.title}\n` +
        `━━━━━━━━━━━━━━━━━━\n` +
        `${dict.helpCommand.menuHint}\n\n` +
        `• <code>/start</code> — ${dict.commandDesc.start}\n` +
        `• <code>/menu</code> — ${dict.commandDesc.menu}\n` +
        `• <code>/send</code> — ${dict.commandDesc.send}\n` +
        `• <code>/recent</code> — ${dict.commandDesc.recent || dict.inbox?.btnViewInbox || 'Recent'}\n` +
        `• <code>/status</code> — ${dict.commandDesc.status}\n` +
        `• <code>/routes</code> — ${dict.commandDesc.routes}\n` +
        `• <code>/keywords</code> — ${dict.commandDesc.keywords}\n` +
        `• <code>/export</code> — ${dict.commandDesc.export}\n` +
        `• <code>/setup</code> — ${dict.commandDesc.setup}\n` +
        `• <code>/lang</code> — ${dict.commandDesc.lang}\n` +
        `• <code>/guide</code> — ${dict.commandDesc.guide}\n` +
        `• <code>/cancel</code> — ${dict.commandDesc.cancel}\n\n` +
        `${dict.helpCommand.keysSectionTitle}\n` +
        (dict.helpCommand.providerDesc ? `${dict.helpCommand.providerDesc}\n` : '') +
        (dict.helpCommand.modelDesc ? `${dict.helpCommand.modelDesc}\n` : '') +
        (dict.helpCommand.setkeyAiDesc ? `${dict.helpCommand.setkeyAiDesc}\n` : '') +
        `${dict.helpCommand.setkeyMinimaxDesc}\n` +
        `${dict.helpCommand.setkeyForwardDesc}\n` +
        `${dict.helpCommand.resetkeyDesc}\n\n` +
        `${dict.helpCommand.keywordsSectionTitle}\n` +
        `${dict.helpCommand.addkeywordsDesc}\n` +
        `${dict.helpCommand.resetkeywordsDesc}\n\n` +
        `${dict.helpCommand.routesSectionTitle}\n` +
        `${dict.helpCommand.addDesc}\n` +
        `${dict.helpCommand.delDesc}\n\n` +
        `${dict.helpCommand.footerTip}`,
      { inline_keyboard: getMasterMenuKeyboard(dict) }
    );
    return true;
  }

  return false;
}
