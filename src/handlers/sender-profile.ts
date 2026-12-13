/**
 * =============================================================================
 * Module: src/handlers/sender-profile.ts
 * Description: Sender profile management (sp:*) and outbound confirmation toggle
 *              buttons, plus interactive field & bulk template editing.
 * =============================================================================
 */

import {
  sendTelegramMessage,
  answerCallbackQuery,
  editMessageText,
} from '../telegram/api';
import { escapeHtml, extractCleanEmail } from '../sanitizer';
import {
  DEFAULT_SENDER_PROFILE_ID,
  getSenderProfile,
  getRawSenderProfile,
  setSenderProfile,
  deleteSenderProfile,
  getSenderProfilePreset,
  formatBulkProfileTemplate,
  parseBulkProfileTemplate,
  getOutboundPrefs,
  getAvailableSenderList,
  hasSignatureContent,
  getInteractiveSession,
  setInteractiveSession,
  extractRoutePrefix,
  isValidEmail,
  type SenderPresetKey,
} from '../router';
import {
  renderSenderProfileMenuCard,
  getSenderProfileMenuKeyboard,
  renderSenderProfileDetailCard,
  getSenderProfileDetailKeyboard,
  getSenderPresetKeyboard,
} from '../card-renderer';
import { getTranslation } from '../i18n';
import type { SenderProfile, SenderProfileField, OutboundIncludePrefs } from '../types';
import { buildConfirmView } from './compose';
import { randomNonce, type WebhookHandlerContext } from './context';

export async function handleSenderProfileCallback(
  ctx: WebhookHandlerContext,
  callbackData: string
): Promise<boolean> {
  if (!callbackData.startsWith('sp:')) return false;

  const { env, botToken, adminChatId, dict, callbackId = '', messageId } = ctx;
  const common = dict.common || getTranslation(dict.langCode).common!;
  if (!env?.MAIL_ROUTES_KV) {
    await answerCallbackQuery(botToken, callbackId, common.kvNotReady);
    return true;
  }

  const spDict = dict.senderProfile || getTranslation(dict.langCode).senderProfile!;

  // Confirmation card toggle: sp:t:<part>:<sidTag>
  if (callbackData.startsWith('sp:t:')) {
    const parts = callbackData.split(':');
    const part = parts[2] || '';
    const sidTag = parts[3] || '';
    const session = await getInteractiveSession(env.MAIL_ROUTES_KV);
    const isCompose = session?.type === 'compose_email' && session.composeStep === 'confirm';
    const isReply = session?.type === 'reply_email' && session.replyStep === 'confirm';
    if (!session || (!isCompose && !isReply)) {
      await answerCallbackQuery(botToken, callbackId, spDict.alertSessionExpired);
      return true;
    }
    const currentTag = String(session.createdAt || 0).slice(-6);
    if (sidTag && sidTag !== currentTag) {
      await answerCallbackQuery(botToken, callbackId, spDict.alertSessionExpired);
      return true;
    }

    const mode: 'compose' | 'reply' = isCompose ? 'compose' : 'reply';
    const fromAddress = isCompose ? session.composeFrom || '' : session.fromRoute || '';
    const prefix = extractRoutePrefix(fromAddress);
    const { profile } = await getSenderProfile(env.MAIL_ROUTES_KV, prefix);
    const prefs: OutboundIncludePrefs = {
      ...(session.outboundPrefs || (await getOutboundPrefs(env.MAIL_ROUTES_KV, prefix))),
    };

    const alertUnset = async (label: string) => {
      await answerCallbackQuery(botToken, callbackId, spDict.alertUnconfigured(label));
    };

    if (part === 'dn') {
      if (!profile?.displayName?.trim()) {
        await alertUnset(spDict.togDisplayName);
        return true;
      }
      prefs.includeDisplayName = !prefs.includeDisplayName;
    } else if (part === 'sig') {
      if (!hasSignatureContent(profile)) {
        await alertUnset(spDict.togSignature);
        return true;
      }
      prefs.includeSignature = !prefs.includeSignature;
    } else if (part === 'ft') {
      if (!profile?.footerNote?.trim()) {
        await alertUnset(spDict.togFooter);
        return true;
      }
      prefs.includeFooter = !prefs.includeFooter;
    } else if (part === 'gr') {
      if (!profile?.greeting?.trim()) {
        await alertUnset(spDict.togGreeting);
        return true;
      }
      prefs.includeGreeting = !prefs.includeGreeting;
    } else if (part === 'rt') {
      if (!profile?.replyTo?.trim()) {
        await alertUnset(spDict.togReplyTo);
        return true;
      }
      prefs.includeReplyTo = !prefs.includeReplyTo;
    } else if (part === 'bc') {
      if (!profile?.defaultBcc?.trim()) {
        await alertUnset(spDict.togBcc);
        return true;
      }
      prefs.includeBcc = !prefs.includeBcc;
    }

    const updatedSession = {
      ...session,
      outboundPrefs: prefs,
      autoSendPaused: true,
      confirmNonce: randomNonce(),
    };
    await setInteractiveSession(env.MAIL_ROUTES_KV, updatedSession);
    await answerCallbackQuery(botToken, callbackId);

    const view = await buildConfirmView(env.MAIL_ROUTES_KV, env.DB, dict, updatedSession, mode);
    await ctx.editOrSend(view.text, { inline_keyboard: view.keyboard });
    return true;
  }

  const renderProfileList = async () => {
    const domain = env?.EMAIL_DOMAIN || 'example.com';
    const senders = await getAvailableSenderList(env.MAIL_ROUTES_KV, domain);
    const prefixes = senders.map((s) => extractRoutePrefix(s));
    const configuredMap: Record<string, boolean> = {};
    for (const p of prefixes) {
      configuredMap[p] = Boolean(await getRawSenderProfile(env.MAIL_ROUTES_KV, p));
    }
    const hasDefault = Boolean(await getRawSenderProfile(env.MAIL_ROUTES_KV, DEFAULT_SENDER_PROFILE_ID));
    const card = renderSenderProfileMenuCard(dict, prefixes, configuredMap, hasDefault);
    const keyboard = getSenderProfileMenuKeyboard(dict, prefixes, configuredMap);
    return { card, keyboard, prefixes };
  };

  const renderProfileDetail = async (prefix: string) => {
    const targetLabel =
      prefix === DEFAULT_SENDER_PROFILE_ID
        ? spDict.btnGlobalDefault
        : `${prefix}@${env?.EMAIL_DOMAIN || 'example.com'}`;
    const { profile, source } = await getSenderProfile(env.MAIL_ROUTES_KV, prefix);
    const card = renderSenderProfileDetailCard(dict, targetLabel, profile, source);
    const keyboard = getSenderProfileDetailKeyboard(dict);
    return { card, keyboard, targetLabel, profile, source };
  };

  if (callbackData === 'sp:list') {
    await answerCallbackQuery(botToken, callbackId);
    const { card, keyboard } = await renderProfileList();
    await ctx.editOrSend(card, { inline_keyboard: keyboard });
    return true;
  }

  if (callbackData === 'sp:v:def' || callbackData.startsWith('sp:vi:') || callbackData === 'sp:back') {
    let prefix = DEFAULT_SENDER_PROFILE_ID;
    if (callbackData.startsWith('sp:vi:')) {
      const idx = parseInt(callbackData.slice('sp:vi:'.length), 10);
      const domain = env?.EMAIL_DOMAIN || 'example.com';
      const senders = await getAvailableSenderList(env.MAIL_ROUTES_KV, domain);
      const chosen = senders[idx];
      if (!chosen) {
        await answerCallbackQuery(botToken, callbackId, common.routeNotFoundToast);
        return true;
      }
      prefix = extractRoutePrefix(chosen);
    } else if (callbackData === 'sp:back') {
      const cur = await getInteractiveSession(env.MAIL_ROUTES_KV);
      prefix = cur?.editingProfilePrefix || DEFAULT_SENDER_PROFILE_ID;
    }

    await setInteractiveSession(env.MAIL_ROUTES_KV, {
      type: 'edit_sender_profile',
      editingProfilePrefix: prefix,
      createdAt: Date.now(),
    });
    await answerCallbackQuery(botToken, callbackId);
    const { card, keyboard } = await renderProfileDetail(prefix);
    await ctx.editOrSend(card, { inline_keyboard: keyboard });
    return true;
  }

  if (callbackData === 'sp:pre') {
    const cur = await getInteractiveSession(env.MAIL_ROUTES_KV);
    const prefix = cur?.editingProfilePrefix || DEFAULT_SENDER_PROFILE_ID;
    const targetLabel =
      prefix === DEFAULT_SENDER_PROFILE_ID
        ? spDict.btnGlobalDefault
        : `${prefix}@${env?.EMAIL_DOMAIN || 'example.com'}`;
    await answerCallbackQuery(botToken, callbackId);
    const title = spDict.presetTitle(escapeHtml(targetLabel));
    if (messageId) {
      await editMessageText(botToken, adminChatId, messageId, title, {
        inline_keyboard: getSenderPresetKeyboard(dict),
      });
    }
    return true;
  }

  if (callbackData.startsWith('sp:pa:')) {
    const presetKey = callbackData.slice('sp:pa:'.length) as SenderPresetKey;
    const cur = await getInteractiveSession(env.MAIL_ROUTES_KV);
    const prefix = cur?.editingProfilePrefix || DEFAULT_SENDER_PROFILE_ID;
    const presetData = getSenderProfilePreset(presetKey, prefix);
    await setSenderProfile(env.MAIL_ROUTES_KV, prefix, presetData);
    const presetLabelMap: Record<string, string> = {
      personal: spDict.presetPersonal,
      support: spDict.presetSupport,
      business: spDict.presetBusiness,
      minimal: spDict.presetMinimal,
    };
    await answerCallbackQuery(
      botToken,
      callbackId,
      spDict.presetApplied(presetLabelMap[presetKey] || presetKey)
    );
    const { card, keyboard } = await renderProfileDetail(prefix);
    if (messageId) {
      await editMessageText(botToken, adminChatId, messageId, card, { inline_keyboard: keyboard });
    }
    return true;
  }

  if (callbackData === 'sp:rst') {
    const cur = await getInteractiveSession(env.MAIL_ROUTES_KV);
    const prefix = cur?.editingProfilePrefix || DEFAULT_SENDER_PROFILE_ID;
    await deleteSenderProfile(env.MAIL_ROUTES_KV, prefix);
    await answerCallbackQuery(botToken, callbackId, spDict.resetSuccess);
    const { card, keyboard } = await renderProfileDetail(prefix);
    if (messageId) {
      await editMessageText(botToken, adminChatId, messageId, card, { inline_keyboard: keyboard });
    }
    return true;
  }

  if (callbackData.startsWith('sp:f:')) {
    const code = callbackData.slice('sp:f:'.length);
    const cur = await getInteractiveSession(env.MAIL_ROUTES_KV);
    const prefix = cur?.editingProfilePrefix || DEFAULT_SENDER_PROFILE_ID;
    const { profile } = await getSenderProfile(env.MAIL_ROUTES_KV, prefix);
    const targetLabel =
      prefix === DEFAULT_SENDER_PROFILE_ID
        ? spDict.btnGlobalDefault
        : `${prefix}@${env?.EMAIL_DOMAIN || 'example.com'}`;

    if (code === 'bulk') {
      await setInteractiveSession(env.MAIL_ROUTES_KV, {
        type: 'edit_sender_profile_bulk',
        editingProfilePrefix: prefix,
        createdAt: Date.now(),
      });
      await answerCallbackQuery(botToken, callbackId);
      const tpl = formatBulkProfileTemplate(profile, dict);
      const msg = [
        spDict.bulkPromptTitle(escapeHtml(targetLabel)),
        `━━━━━━━━━━━━━━━━━━`,
        spDict.bulkPromptHint,
        ``,
        `<pre>${escapeHtml(tpl)}</pre>`,
      ].join('\n');
      await sendTelegramMessage(botToken, adminChatId, msg, {
        force_reply: true,
        selective: true,
        inline_keyboard: [[{ text: dict.dashboard.btnCancel, callback_data: 'sp:back' }]],
      });
      return true;
    }

    const fieldMap: Record<string, { field: SenderProfileField; label: string; curVal: string }> = {
      dn: { field: 'displayName', label: spDict.labelDisplayName, curVal: profile?.displayName || '' },
      sig: { field: 'signature', label: spDict.labelSignOff, curVal: '' },
      org: { field: 'titleOrOrg', label: spDict.labelTitleOrOrg, curVal: profile?.titleOrOrg || '' },
      cnt: { field: 'contactInfo', label: spDict.labelContact, curVal: profile?.contactInfo || '' },
      ft: { field: 'footerNote', label: spDict.labelFooter, curVal: profile?.footerNote || '' },
      gr: { field: 'greeting', label: spDict.labelGreeting, curVal: profile?.greeting || '' },
      hdr: { field: 'headers', label: spDict.labelReplyTo, curVal: '' },
    };
    const meta = fieldMap[code];
    if (!meta) {
      await answerCallbackQuery(botToken, callbackId);
      return true;
    }

    await setInteractiveSession(env.MAIL_ROUTES_KV, {
      type: 'edit_sender_profile',
      editingProfilePrefix: prefix,
      editingProfileField: meta.field,
      createdAt: Date.now(),
    });
    await answerCallbackQuery(botToken, callbackId);

    let promptText = '';
    if (meta.field === 'signature') {
      promptText = spDict.editSignaturePrompt(
        escapeHtml(profile?.closing || ''),
        escapeHtml(profile?.signOffName || '')
      );
    } else if (meta.field === 'headers') {
      promptText = spDict.editHeadersPrompt(
        escapeHtml(profile?.replyTo || ''),
        escapeHtml(profile?.defaultBcc || '')
      );
    } else {
      promptText = spDict.editFieldPrompt(meta.label, escapeHtml(meta.curVal));
    }

    await sendTelegramMessage(botToken, adminChatId, promptText, {
      force_reply: true,
      selective: true,
      inline_keyboard: [[{ text: dict.dashboard.btnCancel, callback_data: 'sp:back' }]],
    });
    return true;
  }

  return false;
}

export async function handleSenderProfileInteractiveInput(
  ctx: WebhookHandlerContext,
  interactiveSession: any,
  rawText: string
): Promise<boolean> {
  const { env, botToken, adminChatId, dict } = ctx;
  const kv = env.MAIL_ROUTES_KV;
  const spDict = dict.senderProfile || getTranslation(dict.langCode).senderProfile!;

  if (
    interactiveSession.type === 'edit_sender_profile' &&
    interactiveSession.editingProfileField
  ) {
    const prefix = interactiveSession.editingProfilePrefix || DEFAULT_SENDER_PROFILE_ID;
    const field = interactiveSession.editingProfileField;
    const { profile: existing } = await getSenderProfile(kv, prefix);
    const currentRaw = await getRawSenderProfile(kv, prefix);
    const base: Partial<SenderProfile> = currentRaw ? { ...currentRaw } : existing ? { ...existing } : {};

    const input = rawText.trim();
    const isClear = ['无', '無', 'none', 'clear', '-'].includes(input.toLowerCase());

    if (field === 'signature') {
      const parsed = parseBulkProfileTemplate(input);
      if (parsed.ok && parsed.matchedKeys > 0) {
        if ('closing' in parsed.profile) base.closing = parsed.profile.closing;
        if ('signOffName' in parsed.profile) base.signOffName = parsed.profile.signOffName;
      } else {
        const lines = input.split(/\r?\n/);
        if (lines.length >= 2) {
          base.closing = ['无', '無', 'none', 'clear', '-'].includes(lines[0].trim().toLowerCase())
            ? undefined
            : lines[0].trim();
          base.signOffName = ['无', '無', 'none', 'clear', '-'].includes(lines[1].trim().toLowerCase())
            ? undefined
            : lines[1].trim();
        } else {
          base.signOffName = isClear ? undefined : input;
        }
      }
    } else if (field === 'headers') {
      const parsed = parseBulkProfileTemplate(input);
      if (!parsed.ok) {
        await sendTelegramMessage(
          botToken,
          adminChatId,
          spDict.bulkInvalidEmail(parsed.field, escapeHtml(parsed.value))
        );
        return true;
      }
      if (parsed.matchedKeys > 0) {
        if ('replyTo' in parsed.profile) base.replyTo = parsed.profile.replyTo;
        if ('defaultBcc' in parsed.profile) base.defaultBcc = parsed.profile.defaultBcc;
      } else if (isClear) {
        base.replyTo = undefined;
        base.defaultBcc = undefined;
      } else {
        const cleanEmail = extractCleanEmail(input);
        if (!isValidEmail(cleanEmail)) {
          await sendTelegramMessage(botToken, adminChatId, spDict.invalidEmailError);
          return true;
        }
        base.replyTo = cleanEmail;
      }
    } else {
      (base as Record<string, any>)[field] = isClear ? undefined : input;
    }

    await setSenderProfile(kv, prefix, base);
    await setInteractiveSession(kv, {
      type: 'edit_sender_profile',
      editingProfilePrefix: prefix,
      createdAt: Date.now(),
    });

    const targetLabel =
      prefix === DEFAULT_SENDER_PROFILE_ID
        ? spDict.btnGlobalDefault
        : `${prefix}@${env?.EMAIL_DOMAIN || 'example.com'}`;
    const { profile: updated, source } = await getSenderProfile(kv, prefix);
    const detailCard = renderSenderProfileDetailCard(dict, targetLabel, updated, source);
    await sendTelegramMessage(botToken, adminChatId, detailCard, {
      inline_keyboard: getSenderProfileDetailKeyboard(dict),
    });
    return true;
  }

  if (interactiveSession.type === 'edit_sender_profile_bulk') {
    const prefix = interactiveSession.editingProfilePrefix || DEFAULT_SENDER_PROFILE_ID;
    const parsed = parseBulkProfileTemplate(rawText);
    if (!parsed.ok) {
      await sendTelegramMessage(
        botToken,
        adminChatId,
        spDict.bulkInvalidEmail(parsed.field, escapeHtml(parsed.value))
      );
      return true;
    }
    if (parsed.matchedKeys === 0) {
      await sendTelegramMessage(botToken, adminChatId, spDict.bulkPromptHint);
      return true;
    }

    const existingRaw = await getRawSenderProfile(kv, prefix);
    const merged: Partial<SenderProfile> = { ...(existingRaw || {}), ...parsed.profile };
    await setSenderProfile(kv, prefix, merged);
    await setInteractiveSession(kv, {
      type: 'edit_sender_profile',
      editingProfilePrefix: prefix,
      createdAt: Date.now(),
    });

    const targetLabel =
      prefix === DEFAULT_SENDER_PROFILE_ID
        ? spDict.btnGlobalDefault
        : `${prefix}@${env?.EMAIL_DOMAIN || 'example.com'}`;
    const { profile: updated, source } = await getSenderProfile(kv, prefix);
    const detailCard = renderSenderProfileDetailCard(dict, targetLabel, updated, source);
    await sendTelegramMessage(botToken, adminChatId, detailCard, {
      inline_keyboard: getSenderProfileDetailKeyboard(dict),
    });
    return true;
  }

  return false;
}
