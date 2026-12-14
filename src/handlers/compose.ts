/**
 * =============================================================================
 * Module: src/handlers/compose.ts
 * Description: Outbound email compose wizard, attachment collection/staging,
 *              confirmation builder, Resend key binding, and /send /setresend.
 * =============================================================================
 */

import {
  sendTelegramMessage,
  sendTelegramMessageWithId,
  answerCallbackQuery,
  editMessageText,
  deleteTelegramMessage,
} from '../telegram/api';
import { escapeHtml, extractCleanEmail, extractDomain } from '../sanitizer';
import { generateArchiveId } from './email';
import {
  extractMediaRef,
  validateAttachmentRef,
  downloadTelegramAttachment,
  isOutboundAttachmentsEnabled,
  MAX_TOTAL_ATTACHMENT_BYTES,
  type ResolvedAttachment,
} from '../attachments';
import {
  stageAttachment,
  listStagedAttachments,
  clearStagedAttachments,
  claimOrGetOutboundCard,
  getOutboundConfirmMessageId,
  setOutboundConfirmMessageId,
  releaseOutboundCardClaim,
  pickCaption,
  MAX_ATTACHMENTS_PER_MAIL,
} from '../outbound-attachments';
import {
  getInteractiveSession,
  setInteractiveSession,
  clearInteractiveSession,
  setDynamicConfig,
  getEffectiveResendKey,
  getAvailableSenderList,
  getSuggestedRecipients,
  recordRecentOutboundRecipient,
  maskSecret,
  isValidEmail,
  extractRoutePrefix,
  getSenderProfile,
  getOutboundPrefs,
  saveOutboundPrefs,
  sanitizeIncludePrefsForProfile,
  resolveRouteAsync,
  getOutboundSendMode,
  OUTBOUND_COUNTDOWN_DELAY_SEC,
} from '../router';
import {
  sendEmailViaResend,
  cleanHeaderValue,
  formatSenderHeader,
  buildOutboundEmailContent,
} from '../email-sender';
import { insertEmailArchive } from '../db';
import {
  getComposeSenderKeyboard,
  getComposeCancelKeyboard,
  getComposeToKeyboard,
  renderComposeSenderPromptCard,
  renderComposeCustomPrefixPromptCard,
  renderComposeToPromptCard,
  renderComposeSubjectPromptCard,
  renderComposeBodyPromptCard,
  renderComposeSuccessCard,
  renderComposeErrorCard,
  renderComposeNoApiKeyCard,
  renderOutboundConfirmCard,
  getOutboundConfirmKeyboard,
} from '../card-renderer';
import { getTranslation, type TranslationDict } from '../i18n';
import type { SenderProfile, OutboundIncludePrefs, OutboundSendMode } from '../types';
import { createEditOrSend, randomNonce, type WebhookHandlerContext } from './context';
import { scheduleOutboundConfirmationTimer } from './outbound-timer';

function getCommon(dict: TranslationDict) {
  return dict.common || getTranslation(dict.langCode).common!;
}

function getComposeDict(dict: TranslationDict) {
  return dict.composeCard || getTranslation(dict.langCode).composeCard!;
}

export async function buildConfirmView(
  kv: any,
  db: any,
  dict: TranslationDict,
  session: any,
  mode: 'compose' | 'reply'
): Promise<{
  text: string;
  keyboard: Array<Array<{ text: string; callback_data: string }>>;
  profile: SenderProfile | null;
  prefs: OutboundIncludePrefs;
}> {
  const common = getCommon(dict);
  const fromAddress = mode === 'compose' ? session.composeFrom || '' : session.fromRoute || '';
  const toAddress = mode === 'compose' ? session.composeTo || '' : session.targetSender || '';
  const subject = mode === 'compose' ? session.composeSubject || common.noSubject : session.subject || '';
  const body = mode === 'compose' ? session.composeBody || '' : session.replyBody || '';

  const prefix = extractRoutePrefix(fromAddress);
  const { profile } = await getSenderProfile(kv, prefix);
  const prefs: OutboundIncludePrefs =
    session.outboundPrefs || (await getOutboundPrefs(kv, prefix));
  const staged = db ? await listStagedAttachments(db, session.createdAt || 0) : [];
  const totalBytes = staged.reduce((s, a) => s + (a.size || 0), 0);
  const sidTag = String(session.createdAt || 0).slice(-6);
  const sendMode: OutboundSendMode = await getOutboundSendMode(kv);
  const countdownPaused = Boolean(session.autoSendPaused);

  const text = renderOutboundConfirmCard({
    mode,
    dict,
    fromAddress,
    toAddress,
    subject,
    body,
    profile,
    prefs,
    attachmentCount: staged.length,
    attachmentBytes: totalBytes,
    attachmentNames: staged.map((a) => a.name),
    sendMode,
    countdownSeconds: OUTBOUND_COUNTDOWN_DELAY_SEC,
    countdownPaused,
  });

  const keyboard = getOutboundConfirmKeyboard({
    mode,
    dict,
    profile,
    prefs,
    sidTag,
    attachmentCount: staged.length,
    sendMode,
    countdownPaused,
  });

  if (staged.length > 0) {
    keyboard.splice(keyboard.length - 1, 0, [
      { text: common.btnClearAttachments, callback_data: 'att:clear' },
    ]);
  }

  return { text, keyboard, profile, prefs };
}

export async function handleOutboundMedia(opts: {
  env: any;
  workerCtx?: any;
  botToken: string;
  adminChatId: string;
  dict: TranslationDict;
  update: any;
  session: any;
  mode: 'compose' | 'reply';
  executeAutoSend?: (currentSession: any, confirmMessageId?: number) => Promise<void>;
}): Promise<boolean> {
  const { env, workerCtx, botToken, adminChatId, dict, update, session, mode, executeAutoSend } = opts;
  const kv = env?.MAIL_ROUTES_KV;
  const msg = update.message;
  const media = extractMediaRef(msg);
  const text = String(msg?.text || '').trim();
  const caption = String(msg?.caption || '').trim();
  const inConfirm = mode === 'compose' ? session.composeStep === 'confirm' : session.replyStep === 'confirm';
  const cancelRow = { text: dict.dashboard.btnCancel, callback_data: 'm:cancel' };

  if (!kv) return false;
  if (!media && !(inConfirm && text)) return false;

  const sid = session.createdAt || 0;

  if (media) {
    if (!env?.DB) {
      await sendTelegramMessage(botToken, adminChatId, dict.attachments?.dbNotBound || '❌ D1 database is not bound.');
      return true;
    }
    const err = !isOutboundAttachmentsEnabled(env)
      ? (dict.attachments?.outboundDisabled || 'Outbound attachments disabled')
      : validateAttachmentRef(media, dict);
    if (err) {
      await sendTelegramMessage(botToken, adminChatId, `❌ ${escapeHtml(err)}\n${dict.attachments?.retryOrCancel || ''}`, {
        inline_keyboard: [[cancelRow]],
      });
      return true;
    }
    const existing = await listStagedAttachments(env.DB, sid);
    if (existing.length >= MAX_ATTACHMENTS_PER_MAIL) {
      if (!msg.media_group_id) {
        await sendTelegramMessage(
          botToken,
          adminChatId,
          dict.attachments?.tooManyAttachments(MAX_ATTACHMENTS_PER_MAIL) || `❌ Max ${MAX_ATTACHMENTS_PER_MAIL} attachments.`,
          { inline_keyboard: [[cancelRow]] }
        );
      }
      return true;
    }
    await stageAttachment(env.DB, sid, msg.message_id, media, caption);

    if (msg.media_group_id) {
      await new Promise((r) => setTimeout(r, 1500));
    }
  }

  const staged = env?.DB ? await listStagedAttachments(env.DB, sid) : [];
  if (media) {
    const newest = staged[staged.length - 1];
    if (newest && newest.messageId !== msg.message_id) return true;
  }

  const prevBody = String(mode === 'compose' ? session.composeBody || '' : session.replyBody || '');
  const body = (media ? prevBody || pickCaption(staged) : text).slice(0, 102400);

  const next: any = {
    ...session,
    confirmNonce: randomNonce(),
    ...(inConfirm ? { autoSendPaused: true } : {}),
  };
  if (mode === 'compose') {
    next.composeBody = body;
    next.composeStep = 'confirm';
  } else {
    next.replyBody = body;
    next.replyStep = 'confirm';
  }
  const fromAddress = mode === 'compose' ? session.composeFrom || '' : session.fromRoute || '';
  if (!next.outboundPrefs) {
    next.outboundPrefs = await getOutboundPrefs(kv, extractRoutePrefix(fromAddress));
  }
  await setInteractiveSession(kv, next);

  const view = await buildConfirmView(kv, env.DB, dict, next, mode);

  // When already in confirm step, always post a fresh updated confirmation card at the bottom
  // of the chat (and remove the previous stale card) so newly appended attachments/edits are
  // immediately visible without scrolling up.
  if (inConfirm) {
    const oldConfirmId = env?.DB ? await getOutboundConfirmMessageId(env.DB, sid) : null;
    const sent = await sendTelegramMessageWithId(botToken, adminChatId, view.text, {
      inline_keyboard: view.keyboard,
    });
    if (sent.ok && sent.messageId) {
      if (env?.DB) {
        await setOutboundConfirmMessageId(env.DB, sid, sent.messageId);
      }
      if (oldConfirmId && oldConfirmId !== sent.messageId) {
        await deleteTelegramMessage(botToken, adminChatId, oldConfirmId);
      }
      if (env?.DB) {
        const latestStaged = await listStagedAttachments(env.DB, sid);
        if (latestStaged.length > staged.length) {
          const latestBody = (media ? prevBody || pickCaption(latestStaged) : text).slice(0, 102400);
          const latestNext =
            mode === 'compose'
              ? { ...next, composeBody: latestBody }
              : { ...next, replyBody: latestBody };
          if (latestBody !== body) {
            await setInteractiveSession(kv, latestNext);
          }
          const latestView = await buildConfirmView(kv, env.DB, dict, latestNext, mode);
          await editMessageText(botToken, adminChatId, sent.messageId, latestView.text, {
            inline_keyboard: latestView.keyboard,
          });
        }
      }
    }
    return true;
  }

  const msgIdForClaim = Number(msg?.message_id || Date.now());
  let claim = await claimOrGetOutboundCard(env.DB, sid, msgIdForClaim);
  if (!claim.confirmMessageId && !claim.isOwner) {
    for (let i = 0; i < 6; i++) {
      await new Promise((r) => setTimeout(r, 250));
      const existingId = await getOutboundConfirmMessageId(env.DB, sid);
      if (existingId) {
        claim = { confirmMessageId: existingId, isOwner: false };
        break;
      }
    }
  }

  if (claim.confirmMessageId) {
    const edited = await editMessageText(botToken, adminChatId, claim.confirmMessageId, view.text, {
      inline_keyboard: view.keyboard,
    });
    if (edited) return true;
  }

  const sent = await sendTelegramMessageWithId(botToken, adminChatId, view.text, {
    inline_keyboard: view.keyboard,
  });
  if (sent.ok && sent.messageId) {
    await setOutboundConfirmMessageId(env.DB, sid, sent.messageId);
    const latestStaged = await listStagedAttachments(env.DB, sid);
    if (latestStaged.length > staged.length) {
      const latestBody = (media ? prevBody || pickCaption(latestStaged) : text).slice(0, 102400);
      const latestNext =
        mode === 'compose'
          ? { ...next, composeBody: latestBody }
          : { ...next, replyBody: latestBody };
      if (latestBody !== body) {
        await setInteractiveSession(kv, latestNext);
      }
      const latestView = await buildConfirmView(kv, env.DB, dict, latestNext, mode);
      await editMessageText(botToken, adminChatId, sent.messageId, latestView.text, {
        inline_keyboard: latestView.keyboard,
      });
    }
    const sendMode = await getOutboundSendMode(kv);
    const toAddr = mode === 'compose' ? next.composeTo || '' : next.targetSender || '';
    const subj = mode === 'compose' ? next.composeSubject || '' : next.subject || '';
    scheduleOutboundConfirmationTimer({
      env,
      workerCtx,
      botToken,
      adminChatId,
      dict,
      mode,
      sendMode,
      sessionCreatedAt: next.createdAt || 0,
      confirmNonce: next.confirmNonce || '',
      confirmMessageId: sent.messageId,
      toAddress: toAddr,
      subject: subj,
      executeAutoSend: executeAutoSend
        ? (currentSession) => executeAutoSend(currentSession, sent.messageId)
        : undefined,
    });
  } else {
    await releaseOutboundCardClaim(env.DB, sid, msgIdForClaim);
  }
  return true;
}

export async function getRouteDisplayNamesMap(
  kv: any,
  senders: string[]
): Promise<Record<string, string>> {
  const map: Record<string, string> = {};
  if (!kv) return map;
  for (const s of senders) {
    const prefix = extractRoutePrefix(s);
    const { profile } = await getSenderProfile(kv, prefix);
    if (profile?.displayName?.trim()) {
      map[prefix] = profile.displayName.trim();
    }
  }
  return map;
}

export async function executeComposeSend(opts: {
  env: any;
  botToken: string;
  adminChatId: string;
  dict: TranslationDict;
  session: any;
  resendKey: string;
  messageId?: number;
  editOrSend: (text: string, replyMarkup?: any) => Promise<void>;
}): Promise<boolean> {
  const { env, botToken, adminChatId, dict, session, resendKey, messageId, editOrSend } = opts;
  const common = getCommon(dict);
  const cc = getComposeDict(dict);

  const stagedRefs = env.DB ? await listStagedAttachments(env.DB, session.createdAt || 0) : [];
  if (!session.composeBody && stagedRefs.length === 0) {
    await sendTelegramMessage(
      botToken,
      adminChatId,
      dict.attachments?.emptyBodyAndAttachments || cc.emptyBodyPrompt || ''
    );
    return false;
  }
  const resolvedAtts: ResolvedAttachment[] = [];
  let attBudget = MAX_TOTAL_ATTACHMENT_BYTES;
  for (const ref of stagedRefs) {
    const dl = await downloadTelegramAttachment(botToken, ref, attBudget, dict);
    if (!dl.ok) {
      await sendTelegramMessage(
        botToken,
        adminChatId,
        `${common.attachmentFailedTitle}\n${escapeHtml(dl.error)}`,
        {
          inline_keyboard: [
            dl.retryable
              ? [{ text: common.btnRetry, callback_data: 'comp:send' }, { text: dict.dashboard.btnCancel, callback_data: 'm:cancel' }]
              : [{ text: dict.dashboard.btnCancel, callback_data: 'm:cancel' }],
          ],
        }
      );
      return false;
    }
    attBudget -= dl.attachment.size;
    resolvedAtts.push(dl.attachment);
  }

  await clearInteractiveSession(env.MAIL_ROUTES_KV);

  const fromAddress = session.composeFrom;
  const toAddress = session.composeTo;
  const subject = session.composeSubject || common.noSubject;
  const prefix = extractRoutePrefix(fromAddress);
  const { profile } = await getSenderProfile(env.MAIL_ROUTES_KV, prefix);
  const prefs = sanitizeIncludePrefsForProfile(
    session.outboundPrefs || (await getOutboundPrefs(env.MAIL_ROUTES_KV, prefix)),
    profile
  );
  const built = buildOutboundEmailContent({
    rawBody: session.composeBody || '',
    fromEmail: fromAddress,
    toEmail: toAddress,
    profile,
    prefs,
  });
  const body = built.text || `[${resolvedAtts.map((a) => a.filename).join(', ')}]`;

  const sendResult = await sendEmailViaResend({
    apiKey: resendKey,
    from: fromAddress,
    fromName: built.fromDisplayName,
    to: toAddress,
    replyTo: built.replyTo,
    bcc: built.bcc,
    subject,
    text: built.text,
    html: built.html,
    attachments: resolvedAtts,
    idempotencyKey: `comp-${session.createdAt || 0}-${session.confirmNonce || '0'}-${toAddress}`,
    tags: [
      { name: 'type', value: 'compose' },
      { name: 'route', value: prefix || 'default' },
    ],
  });
  if (!sendResult.success) {
    await setInteractiveSession(env.MAIL_ROUTES_KV, { ...session, confirmNonce: randomNonce(), autoSendPaused: true });
  }

  if (sendResult.success) {
    if (env.DB) {
      await clearStagedAttachments(env.DB, session.createdAt || 0);
    }
    await saveOutboundPrefs(env.MAIL_ROUTES_KV, prefix, session.outboundPrefs || prefs);
    if (env.MAIL_ROUTES_KV && toAddress) {
      await recordRecentOutboundRecipient(env.MAIL_ROUTES_KV, toAddress);
    }
    const routeInfo = await resolveRouteAsync(fromAddress, '', env.MAIL_ROUTES_KV);
    await insertEmailArchive(env.DB, {
      id: sendResult.id || generateArchiveId(),
      partitionKey: env.DB_PARTITION,
      direction: 'outbound',
      createdAt: Date.now(),
      fromAddr: fromAddress.toLowerCase(),
      fromRaw: formatSenderHeader(fromAddress, built.fromDisplayName),
      fromDomain: extractDomain(fromAddress),
      toAddr: toAddress.toLowerCase(),
      routePrefix: (fromAddress.split('@')[0] || '').toLowerCase(),
      routeTag: routeInfo.tag || '发信',
      productName: profile?.titleOrOrg || profile?.displayName || routeInfo.productName || '',
      intent: '日常',
      isMarketing: false,
      spfPass: true,
      dkimPass: true,
      forwardStatus: 'none',
      subject,
      snippet: body.slice(0, 300),
      bodyText: body,
      messageId: sendResult.id || null,
    });
    const successCard = renderComposeSuccessCard({
      dict,
      fromAddress: built.fromDisplayName ? `${built.fromDisplayName} <${fromAddress}>` : fromAddress,
      toAddress,
      subject,
      body,
      messageId: sendResult.id,
    });

    await editOrSend(successCard, {
      inline_keyboard: [[{ text: dict.dashboard.btnBackMain, callback_data: 'm:main' }]],
    });
    return true;
  } else {
    const errorCard = renderComposeErrorCard({
      dict,
      fromAddress,
      toAddress,
      subject,
      error: sendResult.error,
    });

    if (messageId) {
      await editMessageText(botToken, adminChatId, messageId, errorCard, {
        inline_keyboard: [
          [
            ...(resolvedAtts.length > 0
              ? [{ text: common.btnRetrySend, callback_data: 'comp:send' }]
              : [{ text: common.btnResendCompose, callback_data: 'comp:start' }]),
            { text: dict.dashboard.btnBackMain, callback_data: 'm:main' },
          ],
        ],
      });
    } else {
      await sendTelegramMessage(botToken, adminChatId, errorCard);
    }
    return false;
  }
}

export async function handleComposeCallback(
  ctx: WebhookHandlerContext,
  callbackData: string
): Promise<boolean> {
  const { env, botToken, adminChatId, dict, callbackId = '', messageId } = ctx;
  const common = getCommon(dict);
  const cc = getComposeDict(dict);

  if (callbackData.startsWith('ob:pause:')) {
    if (!env?.MAIL_ROUTES_KV) {
      await answerCallbackQuery(botToken, callbackId, common.kvNotReady);
      return true;
    }
    const sidTag = callbackData.slice('ob:pause:'.length);
    const session = await getInteractiveSession(env.MAIL_ROUTES_KV);
    const isCompose = session?.type === 'compose_email' && session.composeStep === 'confirm';
    const isReply = session?.type === 'reply_email' && session.replyStep === 'confirm';
    if (!session || (!isCompose && !isReply)) {
      await answerCallbackQuery(botToken, callbackId, cc.sessionExpiredToast || common.sessionExpired);
      return true;
    }
    const currentTag = String(session.createdAt || 0).slice(-6);
    if (sidTag && sidTag !== currentTag) {
      await answerCallbackQuery(botToken, callbackId, cc.sessionExpiredToast || common.sessionExpired);
      return true;
    }
    const mode: 'compose' | 'reply' = isCompose ? 'compose' : 'reply';
    const updatedSession = {
      ...session,
      autoSendPaused: true,
      confirmNonce: randomNonce(),
    };
    await setInteractiveSession(env.MAIL_ROUTES_KV, updatedSession);
    await answerCallbackQuery(botToken, callbackId, cc.toastAutoSendPaused || '');

    const view = await buildConfirmView(env.MAIL_ROUTES_KV, env.DB, dict, updatedSession, mode);
    await ctx.editOrSend(view.text, { inline_keyboard: view.keyboard });
    return true;
  }

  if (callbackData === 'att:clear') {
    if (!env?.MAIL_ROUTES_KV) {
      await answerCallbackQuery(botToken, callbackId, common.kvNotReady);
      return true;
    }
    const session = await getInteractiveSession(env.MAIL_ROUTES_KV);
    if (session && (session.type === 'compose_email' || session.type === 'reply_email')) {
      if (env.DB) {
        await clearStagedAttachments(env.DB, session.createdAt || 0);
      }
      const mode: 'compose' | 'reply' = session.type === 'compose_email' ? 'compose' : 'reply';
      const hasBody = Boolean(
        mode === 'compose' ? session.composeBody?.trim() : session.replyBody?.trim()
      );
      if (hasBody) {
        const updated = {
          ...session,
          confirmNonce: randomNonce(),
          autoSendPaused: true,
        };
        await setInteractiveSession(env.MAIL_ROUTES_KV, updated);
        await answerCallbackQuery(botToken, callbackId, common.toastAttachmentsCleared);
        const view = await buildConfirmView(env.MAIL_ROUTES_KV, env.DB, dict, updated, mode);
        await ctx.editOrSend(view.text, { inline_keyboard: view.keyboard });
        if (env.DB && messageId) {
          await setOutboundConfirmMessageId(env.DB, updated.createdAt || 0, messageId);
        }
      } else {
        const reset: any = { ...session };
        if (session.type === 'compose_email') {
          reset.composeStep = 'input_body';
          delete reset.composeBody;
        } else {
          delete reset.replyStep;
          delete reset.replyBody;
        }
        await setInteractiveSession(env.MAIL_ROUTES_KV, reset);
        await answerCallbackQuery(botToken, callbackId, common.toastAttachmentsCleared);
        await sendTelegramMessage(
          botToken,
          adminChatId,
          dict.attachments?.clearedPrompt || common.toastAttachmentsCleared,
          { inline_keyboard: [[{ text: dict.dashboard.btnCancel, callback_data: 'm:cancel' }]] }
        );
      }
    } else {
      await answerCallbackQuery(botToken, callbackId, common.sessionExpired);
    }
    return true;
  }

  if (callbackData === 'comp:start') {
    const resendKey = await getEffectiveResendKey(env, env?.MAIL_ROUTES_KV);
    if (!resendKey) {
      await answerCallbackQuery(botToken, callbackId, common.resendNotSet);
      const noKeyCard = renderComposeNoApiKeyCard({ dict });
      await ctx.editOrSend(noKeyCard, {
        inline_keyboard: [
          [
            { text: common.btnBindResendKey, callback_data: 'resend:setkey' },
            { text: dict.dashboard.btnBackMain, callback_data: 'm:main' },
          ],
        ],
      });
      return true;
    }

    const domain = env?.EMAIL_DOMAIN || 'example.com';
    const senders = await getAvailableSenderList(env?.MAIL_ROUTES_KV, domain);
    const displayNames = await getRouteDisplayNamesMap(env?.MAIL_ROUTES_KV, senders);
    const promptCard = renderComposeSenderPromptCard(dict);
    const keyboard = getComposeSenderKeyboard(senders, dict, displayNames);

    await answerCallbackQuery(botToken, callbackId);
    await ctx.editOrSend(promptCard, { inline_keyboard: keyboard });
    return true;
  }

  if (callbackData.startsWith('comp:from:')) {
    const chosenSender = callbackData.slice('comp:from:'.length).trim();
    if (!env?.MAIL_ROUTES_KV) {
      await answerCallbackQuery(botToken, callbackId, common.kvNotReady);
      return true;
    }

    const suggested = await getSuggestedRecipients(env.MAIL_ROUTES_KV, env.FORWARD_TO_EMAIL, env.DB, env.DB_PARTITION);
    const suggestedAddresses = suggested.map((s) => s.address);

    await setInteractiveSession(env.MAIL_ROUTES_KV, {
      type: 'compose_email',
      composeStep: 'input_to',
      composeFrom: chosenSender,
      suggestedRecipients: suggestedAddresses,
      createdAt: Date.now(),
    });

    await answerCallbackQuery(
      botToken,
      callbackId,
      cc.senderPickedToast ? cc.senderPickedToast(chosenSender) : chosenSender
    );

    const promptCard = renderComposeToPromptCard({
      dict,
      fromAddress: chosenSender,
      hasSuggestions: suggested.length > 0,
    });

    await sendTelegramMessage(botToken, adminChatId, promptCard, {
      inline_keyboard: getComposeToKeyboard(dict, suggested),
    });
    return true;
  }

  if (callbackData.startsWith('comp:to_pick:')) {
    const pickIdx = parseInt(callbackData.slice('comp:to_pick:'.length), 10);
    if (!env?.MAIL_ROUTES_KV) {
      await answerCallbackQuery(botToken, callbackId, common.kvNotReady);
      return true;
    }
    const session = await getInteractiveSession(env.MAIL_ROUTES_KV);
    if (!session || session.type !== 'compose_email' || session.composeStep !== 'input_to') {
      await answerCallbackQuery(botToken, callbackId, cc.sessionExpiredToast || common.sessionExpired);
      return true;
    }
    const picked = session.suggestedRecipients && session.suggestedRecipients[pickIdx];
    if (!picked || !isValidEmail(picked)) {
      await answerCallbackQuery(botToken, callbackId, cc.invalidRecipientToast || cc.invalidEmailAlert);
      return true;
    }
    if (session.composeFrom && session.composeFrom.toLowerCase() === picked.toLowerCase()) {
      await answerCallbackQuery(botToken, callbackId, cc.sameAddressToast || cc.invalidEmailAlert);
      return true;
    }

    await setInteractiveSession(env.MAIL_ROUTES_KV, {
      ...session,
      composeStep: 'input_subject',
      composeTo: picked,
      createdAt: Date.now(),
    });

    await answerCallbackQuery(
      botToken,
      callbackId,
      cc.recipientPickedToast ? cc.recipientPickedToast(picked) : picked
    );

    const promptCard = renderComposeSubjectPromptCard({
      dict,
      fromAddress: session.composeFrom || '',
      toAddress: picked,
    });

    await sendTelegramMessage(botToken, adminChatId, promptCard, {
      inline_keyboard: getComposeCancelKeyboard(dict),
    });
    return true;
  }

  if (callbackData === 'comp:custom') {
    if (!env?.MAIL_ROUTES_KV) {
      await answerCallbackQuery(botToken, callbackId, common.kvNotReady);
      return true;
    }

    await setInteractiveSession(env.MAIL_ROUTES_KV, {
      type: 'compose_custom_prefix',
      createdAt: Date.now(),
    });

    await answerCallbackQuery(botToken, callbackId);

    const domain = env?.EMAIL_DOMAIN || 'example.com';
    const promptCard = renderComposeCustomPrefixPromptCard({ dict, domain });

    await sendTelegramMessage(botToken, adminChatId, promptCard, {
      inline_keyboard: getComposeCancelKeyboard(dict),
    });
    return true;
  }

  if (callbackData === 'comp:send') {
    if (!env?.MAIL_ROUTES_KV) {
      await answerCallbackQuery(botToken, callbackId, common.kvNotReady);
      return true;
    }

    const session = await getInteractiveSession(env.MAIL_ROUTES_KV);
    if (
      !session ||
      session.type !== 'compose_email' ||
      session.composeStep !== 'confirm' ||
      !session.composeFrom ||
      !session.composeTo
    ) {
      await answerCallbackQuery(botToken, callbackId, cc.sessionExpiredToast || common.sessionExpired);
      return true;
    }

    const resendKey = await getEffectiveResendKey(env, env.MAIL_ROUTES_KV);
    if (!resendKey) {
      await answerCallbackQuery(botToken, callbackId, common.resendNotSet);
      return true;
    }

    await answerCallbackQuery(botToken, callbackId, common.sendingEmail);

    await executeComposeSend({
      env,
      botToken,
      adminChatId,
      dict,
      session,
      resendKey,
      messageId,
      editOrSend: ctx.editOrSend,
    });

    return true;
  }

  if (callbackData === 'resend:setkey') {
    if (!env?.MAIL_ROUTES_KV) {
      await answerCallbackQuery(botToken, callbackId, common.kvNotReady);
      return true;
    }

    await setInteractiveSession(env.MAIL_ROUTES_KV, {
      type: 'set_resend_key',
      createdAt: Date.now(),
    });

    await answerCallbackQuery(botToken, callbackId);
    await sendTelegramMessage(
      botToken,
      adminChatId,
      cc.resendSetKeyPrompt || '',
      {
        inline_keyboard: [[{ text: dict.dashboard.btnCancel, callback_data: 'm:cancel' }]],
      }
    );
    return true;
  }

  return false;
}

export async function handleComposeInteractiveInput(
  ctx: WebhookHandlerContext,
  interactiveSession: any,
  rawText: string
): Promise<boolean> {
  const { env, botToken, adminChatId, dict, update } = ctx;
  const kv = env.MAIL_ROUTES_KV;
  const common = getCommon(dict);
  const cc = getComposeDict(dict);

  if (interactiveSession.type === 'set_resend_key') {
    const cleanKey = rawText.trim().replace(/^['"]|['"]$/g, '');
    if (!cleanKey) {
      await sendTelegramMessage(botToken, adminChatId, cc.resendKeyEmptyError || '');
      return true;
    }
    if (update.message?.message_id) {
      await deleteTelegramMessage(botToken, adminChatId, update.message.message_id);
    }
    await setDynamicConfig(kv, 'resend_api_key', cleanKey);
    await clearInteractiveSession(kv);
    await sendTelegramMessage(
      botToken,
      adminChatId,
      cc.resendKeyBound ? cc.resendKeyBound(escapeHtml(maskSecret(cleanKey))) : maskSecret(cleanKey),
      {
        inline_keyboard: [
          [
            { text: common.btnNewEmail, callback_data: 'comp:start' },
            { text: dict.dashboard.btnBackMain, callback_data: 'm:main' },
          ],
        ],
      }
    );
    return true;
  }

  if (interactiveSession.type === 'compose_custom_prefix') {
    const prefix = rawText.trim().toLowerCase().replace(/^@+/, '');
    if (!prefix || !/^[a-zA-Z0-9._-]+$/.test(prefix) || prefix.length > 64) {
      await sendTelegramMessage(
        botToken,
        adminChatId,
        cc.invalidPrefixAlert || '',
        {
          inline_keyboard: getComposeCancelKeyboard(dict),
        }
      );
      return true;
    }

    const domain = env?.EMAIL_DOMAIN || 'example.com';
    const fullSender = `${prefix}@${domain}`;

    const suggested = await getSuggestedRecipients(kv, env.FORWARD_TO_EMAIL);
    const suggestedAddresses = suggested.map((s) => s.address);

    await setInteractiveSession(kv, {
      type: 'compose_email',
      composeStep: 'input_to',
      composeFrom: fullSender,
      suggestedRecipients: suggestedAddresses,
      createdAt: Date.now(),
    });

    const promptCard = renderComposeToPromptCard({
      dict,
      fromAddress: fullSender,
      hasSuggestions: suggested.length > 0,
    });

    await sendTelegramMessage(botToken, adminChatId, promptCard, {
      inline_keyboard: getComposeToKeyboard(dict, suggested),
    });
    return true;
  }

  if (interactiveSession.type === 'compose_email') {
    const step = interactiveSession.composeStep || 'input_to';

    if (step === 'input_to') {
      const toAddress = extractCleanEmail(rawText.trim()) || rawText.trim();
      if (!isValidEmail(toAddress)) {
        await sendTelegramMessage(
          botToken,
          adminChatId,
          cc.invalidEmailAlert || '',
          {
            inline_keyboard: getComposeCancelKeyboard(dict),
          }
        );
        return true;
      }

      await setInteractiveSession(kv, {
        ...interactiveSession,
        composeStep: 'input_subject',
        composeTo: toAddress,
        createdAt: Date.now(),
      });

      const promptCard = renderComposeSubjectPromptCard({
        dict,
        fromAddress: interactiveSession.composeFrom || '',
        toAddress,
      });

      await sendTelegramMessage(botToken, adminChatId, promptCard, {
        force_reply: true,
        selective: true,
        inline_keyboard: getComposeCancelKeyboard(dict),
      });
      return true;
    }

    if (step === 'input_subject') {
      let subject = cleanHeaderValue(rawText.trim());
      if (!subject || subject.toLowerCase() === 'skip') {
        subject = common.noSubject;
      }

      await setInteractiveSession(kv, {
        ...interactiveSession,
        composeStep: 'input_body',
        composeSubject: subject,
        createdAt: interactiveSession.createdAt || Date.now(),
      });

      const promptCard = renderComposeBodyPromptCard({
        dict,
        fromAddress: interactiveSession.composeFrom || '',
        toAddress: interactiveSession.composeTo || '',
        subject,
      });

      await sendTelegramMessage(botToken, adminChatId, promptCard, {
        force_reply: true,
        selective: true,
        inline_keyboard: getComposeCancelKeyboard(dict),
      });
      return true;
    }

    if (step === 'input_body' || step === 'confirm') {
      const runComposeAutoSend = async (currentSession: any, confirmMessageId?: number) => {
        const key = await getEffectiveResendKey(env, kv);
        if (!key) return;
        await executeComposeSend({
          env,
          botToken,
          adminChatId,
          dict,
          session: currentSession,
          resendKey: key,
          messageId: confirmMessageId,
          editOrSend: createEditOrSend(botToken, adminChatId, confirmMessageId),
        });
      };

      if (
        await handleOutboundMedia({
          env,
          workerCtx: ctx.ctx,
          botToken,
          adminChatId,
          dict,
          update,
          session: interactiveSession,
          mode: 'compose',
          executeAutoSend: runComposeAutoSend,
        })
      ) {
        return true;
      }
      const body = rawText.trim();
      if (!body) {
        await sendTelegramMessage(
          botToken,
          adminChatId,
          cc.emptyBodyPrompt || '',
          {
            inline_keyboard: getComposeCancelKeyboard(dict),
          }
        );
        return true;
      }

      const resendKey = await getEffectiveResendKey(env, kv);
      if (!resendKey) {
        await clearInteractiveSession(kv);
        const noKeyCard = renderComposeNoApiKeyCard({ dict });
        await sendTelegramMessage(botToken, adminChatId, noKeyCard, {
          inline_keyboard: [
            [
              { text: common.btnBindResendKey, callback_data: 'resend:setkey' },
              { text: dict.dashboard.btnBackMain, callback_data: 'm:main' },
            ],
          ],
        });
        return true;
      }

      const cappedBody = body.slice(0, 102400);
      const fromAddress = interactiveSession.composeFrom || '';
      const prefix = extractRoutePrefix(fromAddress);
      const outboundPrefs =
        interactiveSession.outboundPrefs || (await getOutboundPrefs(kv, prefix));

      const nextSession = {
        ...interactiveSession,
        composeStep: 'confirm' as const,
        composeBody: cappedBody,
        outboundPrefs,
        confirmNonce: randomNonce(),
      };
      await setInteractiveSession(kv, nextSession);

      const view = await buildConfirmView(kv, env.DB, dict, nextSession, 'compose');
      const sent = await sendTelegramMessageWithId(botToken, adminChatId, view.text, {
        inline_keyboard: view.keyboard,
      });
      if (env.DB && sent.ok && sent.messageId) {
        await setOutboundConfirmMessageId(env.DB, nextSession.createdAt || 0, sent.messageId);
      }
      const sendMode = await getOutboundSendMode(kv);
      scheduleOutboundConfirmationTimer({
        env,
        workerCtx: ctx.ctx,
        botToken,
        adminChatId,
        dict,
        mode: 'compose',
        sendMode,
        sessionCreatedAt: nextSession.createdAt || 0,
        confirmNonce: nextSession.confirmNonce || '',
        confirmMessageId: sent.messageId,
        toAddress: nextSession.composeTo || '',
        subject: nextSession.composeSubject || common.noSubject,
        executeAutoSend: (currentSession) => runComposeAutoSend(currentSession, sent.messageId),
      });
      return true;
    }
  }

  return false;
}

export async function handleComposeCommand(
  ctx: WebhookHandlerContext,
  command: string,
  rawText: string
): Promise<boolean> {
  const { env, botToken, adminChatId, dict, update } = ctx;
  const common = getCommon(dict);
  const cc = getComposeDict(dict);

  if (command === 'send' || command === 'compose') {
    const resendKey = await getEffectiveResendKey(env, env?.MAIL_ROUTES_KV);
    if (!resendKey) {
      const noKeyCard = renderComposeNoApiKeyCard({ dict });
      await sendTelegramMessage(botToken, adminChatId, noKeyCard, {
        inline_keyboard: [
          [
            { text: common.btnBindResendKey, callback_data: 'resend:setkey' },
            { text: dict.dashboard.btnBackMain, callback_data: 'm:main' },
          ],
        ],
      });
      return true;
    }

    const domain = env?.EMAIL_DOMAIN || 'example.com';
    const senders = await getAvailableSenderList(env?.MAIL_ROUTES_KV, domain);
    const displayNames = await getRouteDisplayNamesMap(env?.MAIL_ROUTES_KV, senders);
    const promptCard = renderComposeSenderPromptCard(dict);
    const keyboard = getComposeSenderKeyboard(senders, dict, displayNames);

    await sendTelegramMessage(botToken, adminChatId, promptCard, {
      inline_keyboard: keyboard,
    });
    return true;
  }

  if (command === 'setresend') {
    const keyVal = rawText.replace(/^\/?setresend\s*/i, '').trim().replace(/^['"]|['"]$/g, '');
    if (!keyVal) {
      await sendTelegramMessage(
        botToken,
        adminChatId,
        cc.resendSetCmdHelp || ''
      );
      return true;
    }
    if (!env?.MAIL_ROUTES_KV) {
      await sendTelegramMessage(botToken, adminChatId, dict.setkeyCommand.kvError);
      return true;
    }
    if (update.message?.message_id) {
      await deleteTelegramMessage(botToken, adminChatId, update.message.message_id);
    }
    await setDynamicConfig(env.MAIL_ROUTES_KV, 'resend_api_key', keyVal);
    await sendTelegramMessage(
      botToken,
      adminChatId,
      cc.resendSetCmdSuccess ? cc.resendSetCmdSuccess(escapeHtml(maskSecret(keyVal))) : maskSecret(keyVal),
      {
        inline_keyboard: [
          [
            { text: common.btnNewEmail, callback_data: 'comp:start' },
            { text: dict.dashboard.btnBackMain, callback_data: 'm:main' },
          ],
        ],
      }
    );
    return true;
  }

  return false;
}
