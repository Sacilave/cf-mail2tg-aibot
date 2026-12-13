/**
 * =============================================================================
 * Module: src/handlers/reply.ts
 * Description: Inbound email reply workflow and AI / reader / copy action
 *              handlers (rep:*, ai:sum:*, ai:tr:*, act:copy/gm/view/page).
 * =============================================================================
 */

import {
  sendTelegramMessage,
  sendTelegramMessageWithId,
  answerCallbackQuery,
  editMessageText,
  sendTelegramDocument,
} from '../telegram/api';
import { escapeHtml, extractDomain } from '../sanitizer';
import { generateArchiveId } from './email';
import { summarizeEmail, translateEmail } from '../ai';
import {
  downloadTelegramAttachment,
  MAX_TOTAL_ATTACHMENT_BYTES,
  type ResolvedAttachment,
} from '../attachments';
import {
  listStagedAttachments,
  clearStagedAttachments,
  setOutboundConfirmMessageId,
} from '../outbound-attachments';
import {
  getInteractiveSession,
  setInteractiveSession,
  clearInteractiveSession,
  getEffectiveAiConfig,
  getEffectiveAiLimits,
  getEffectiveResendKey,
  getEmailReplyMeta,
  updateEmailReplyMeta,
  recordRecentOutboundRecipient,
  extractRoutePrefix,
  getSenderProfile,
  getOutboundPrefs,
  saveOutboundPrefs,
  sanitizeIncludePrefsForProfile,
  resolveRouteAsync,
  getOutboundSendMode,
} from '../router';
import {
  sendEmailViaResend,
  formatReplySubject,
  formatSenderHeader,
  buildOutboundEmailContent,
} from '../email-sender';
import { getEmailArchiveById, insertEmailArchive, updateEmailArchiveAi } from '../db';
import {
  renderReplyPromptCard,
  renderReplySuccessCard,
  renderEmailSummaryCard,
  renderEmailTranslationCards,
  renderFullEmailWebPage,
  renderGmailLocateCard,
} from '../card-renderer';
import { getTranslation, type TranslationDict } from '../i18n';
import { buildConfirmView, handleOutboundMedia } from './compose';
import { createEditOrSend, randomNonce, type WebhookHandlerContext } from './context';
import { scheduleOutboundConfirmationTimer } from './outbound-timer';

function getCommon(dict: TranslationDict) {
  return dict.common || getTranslation(dict.langCode).common!;
}

function getReplyDict(dict: TranslationDict) {
  return dict.replyCard || getTranslation(dict.langCode).replyCard!;
}

function getActionsDict(dict: TranslationDict) {
  return dict.emailActions || getTranslation(dict.langCode).emailActions!;
}

export async function executeReplySend(opts: {
  env: any;
  botToken: string;
  adminChatId: string;
  dict: TranslationDict;
  session: any;
  resendKey: string;
  editOrSend?: (text: string, replyMarkup?: any) => Promise<void>;
}): Promise<boolean> {
  const { env, botToken, adminChatId, dict, session, resendKey, editOrSend } = opts;
  const common = getCommon(dict);
  const rc = getReplyDict(dict);

  const stagedRefs = env.DB ? await listStagedAttachments(env.DB, session.createdAt || 0) : [];
  if (!session.replyBody && stagedRefs.length === 0) {
    await sendTelegramMessage(
      botToken,
      adminChatId,
      dict.attachments?.emptyBodyAndAttachments || rc.emptyBodyError || ''
    );
    return false;
  }
  const resolved: ResolvedAttachment[] = [];
  let budget = MAX_TOTAL_ATTACHMENT_BYTES;
  for (const ref of stagedRefs) {
    const dl = await downloadTelegramAttachment(botToken, ref, budget, dict);
    if (!dl.ok) {
      await sendTelegramMessage(
        botToken,
        adminChatId,
        `${common.attachmentFailedTitle}\n${escapeHtml(dl.error)}`,
        {
          inline_keyboard: [
            dl.retryable
              ? [{ text: common.btnRetry, callback_data: 'rep:ok' }, { text: dict.dashboard.btnCancel, callback_data: 'm:cancel' }]
              : [{ text: dict.dashboard.btnCancel, callback_data: 'm:cancel' }],
          ],
        }
      );
      return false;
    }
    budget -= dl.attachment.size;
    resolved.push(dl.attachment);
  }

  await clearInteractiveSession(env.MAIL_ROUTES_KV);

  const fromRoute = session.fromRoute;
  const targetSender = session.targetSender;
  const origSubject = session.subject || '';
  const replyBody = session.replyBody || '';
  const msgIdRef = session.messageId || undefined;
  const prefix = extractRoutePrefix(fromRoute);
  const { profile } = await getSenderProfile(env.MAIL_ROUTES_KV, prefix);
  const prefs = sanitizeIncludePrefsForProfile(
    session.outboundPrefs || (await getOutboundPrefs(env.MAIL_ROUTES_KV, prefix)),
    profile
  );
  const built = buildOutboundEmailContent({
    rawBody: replyBody,
    fromEmail: fromRoute,
    toEmail: targetSender,
    profile,
    prefs,
  });
  const archiveBody = built.text || `[${resolved.map((a) => a.filename).join(', ')}]`;

  const sendResult = await sendEmailViaResend({
    apiKey: resendKey,
    from: fromRoute,
    fromName: built.fromDisplayName,
    to: targetSender,
    replyTo: built.replyTo,
    bcc: built.bcc,
    subject: origSubject,
    text: built.text,
    html: built.html,
    inReplyTo: msgIdRef,
    references: msgIdRef,
    attachments: resolved,
    idempotencyKey: `rep-${session.replyId || ''}-${session.createdAt || 0}-${session.confirmNonce || '0'}`,
    tags: [
      { name: 'type', value: 'reply' },
      { name: 'route', value: prefix || 'default' },
    ],
  });

  if (sendResult.success) {
    if (env.DB) {
      await clearStagedAttachments(env.DB, session.createdAt || 0);
    }
    await saveOutboundPrefs(env.MAIL_ROUTES_KV, prefix, session.outboundPrefs || prefs);
    await recordRecentOutboundRecipient(env.MAIL_ROUTES_KV, targetSender);
    const routeInfo = await resolveRouteAsync(fromRoute, '', env.MAIL_ROUTES_KV);
    await insertEmailArchive(env.DB, {
      id: sendResult.id || generateArchiveId(),
      partitionKey: env.DB_PARTITION,
      direction: 'outbound',
      createdAt: Date.now(),
      fromAddr: fromRoute.toLowerCase(),
      fromRaw: formatSenderHeader(fromRoute, built.fromDisplayName),
      fromDomain: extractDomain(fromRoute),
      toAddr: targetSender.toLowerCase(),
      routePrefix: (fromRoute.split('@')[0] || '').toLowerCase(),
      routeTag: routeInfo.tag || '回复',
      productName: profile?.titleOrOrg || profile?.displayName || routeInfo.productName || '',
      intent: '日常',
      isMarketing: false,
      spfPass: true,
      dkimPass: true,
      forwardStatus: 'none',
      subject: formatReplySubject(origSubject),
      snippet: archiveBody.slice(0, 300),
      bodyText: archiveBody,
      messageId: sendResult.id || null,
    });
    const successCard = renderReplySuccessCard({
      dict,
      fromRoute: built.fromDisplayName ? `${built.fromDisplayName} <${fromRoute}>` : fromRoute,
      targetSender,
      subject: origSubject,
      text: archiveBody,
      messageId: sendResult.id,
    });
    if (editOrSend) {
      await editOrSend(successCard);
    } else {
      await sendTelegramMessage(botToken, adminChatId, successCard);
    }
    return true;
  } else {
    await setInteractiveSession(env.MAIL_ROUTES_KV, { ...session, confirmNonce: randomNonce(), autoSendPaused: true });
    const errText = escapeHtml(sendResult.error || common.unknownError);
    const failCard = rc.replyFailedCard ? rc.replyFailedCard(errText) : errText;
    await sendTelegramMessage(botToken, adminChatId, failCard, {
      inline_keyboard: [
        [
          { text: common.btnRetrySend, callback_data: 'rep:ok' },
          { text: dict.dashboard.btnCancel, callback_data: 'm:cancel' },
        ],
      ],
    });
    return false;
  }
}

export async function handleReplyCallback(
  ctx: WebhookHandlerContext,
  callbackData: string
): Promise<boolean> {
  const { env, ctx: workerCtx, botToken, adminChatId, dict, callbackId = '', messageId } = ctx;
  const common = getCommon(dict);
  const rc = getReplyDict(dict);
  const ea = getActionsDict(dict);

  if (callbackData === 'rep:ok') {
    if (!env?.MAIL_ROUTES_KV) {
      await answerCallbackQuery(botToken, callbackId, common.kvNotReady);
      return true;
    }
    const session = await getInteractiveSession(env.MAIL_ROUTES_KV);
    if (
      !session ||
      session.type !== 'reply_email' ||
      session.replyStep !== 'confirm' ||
      !session.fromRoute ||
      !session.targetSender
    ) {
      await answerCallbackQuery(botToken, callbackId, rc.sessionExpiredToast || common.sessionExpired);
      return true;
    }
    const resendKey = await getEffectiveResendKey(env, env.MAIL_ROUTES_KV);
    if (!resendKey) {
      await answerCallbackQuery(botToken, callbackId, common.resendNotSet);
      return true;
    }
    await answerCallbackQuery(botToken, callbackId, common.sendingEmail);

    await executeReplySend({
      env,
      botToken,
      adminChatId,
      dict,
      session,
      resendKey,
    });
    return true;
  }

  if (callbackData.startsWith('rep:')) {
    const replyId = callbackData.slice('rep:'.length);
    if (!env?.MAIL_ROUTES_KV) {
      await answerCallbackQuery(botToken, callbackId, common.kvNotReady);
      return true;
    }

    const meta = await getEmailReplyMeta(env.MAIL_ROUTES_KV, replyId);
    if (!meta) {
      await answerCallbackQuery(botToken, callbackId, common.contextExpired);
      return true;
    }

    const resendKey = await getEffectiveResendKey(env, env.MAIL_ROUTES_KV);
    if (!resendKey) {
      await answerCallbackQuery(botToken, callbackId, common.resendNotSet);
      await sendTelegramMessage(
        botToken,
        adminChatId,
        rc.noKeyCard || common.resendNotSet,
        {
          inline_keyboard: [
            [
              { text: common.btnBindResendKey, callback_data: 'resend:setkey' },
              { text: dict.startCommand.btnOpenMenu, callback_data: 'm:main' },
            ],
          ],
        }
      );
      return true;
    }

    await setInteractiveSession(env.MAIL_ROUTES_KV, {
      type: 'reply_email',
      replyId,
      fromRoute: meta.to,
      targetSender: meta.from,
      subject: meta.subject,
      messageId: meta.messageId,
      createdAt: Date.now(),
    });

    await answerCallbackQuery(botToken, callbackId, rc.toastActivated || '');

    const promptCard = renderReplyPromptCard({
      dict,
      fromRoute: meta.to,
      targetSender: meta.from,
      subject: meta.subject,
    });

    await sendTelegramMessage(botToken, adminChatId, promptCard, {
      force_reply: true,
      selective: true,
      inline_keyboard: [[{ text: dict.dashboard.btnCancel, callback_data: 'm:cancel' }]],
    });
    return true;
  }

  if (callbackData.startsWith('ai:sum:')) {
    const replyId = callbackData.slice('ai:sum:'.length);
    if (!env?.MAIL_ROUTES_KV) {
      await answerCallbackQuery(botToken, callbackId, common.kvNotReady);
      return true;
    }

    const meta = await getEmailReplyMeta(env.MAIL_ROUTES_KV, replyId);
    if (!meta) {
      await answerCallbackQuery(botToken, callbackId, common.contextExpired);
      return true;
    }

    if (meta.aiSummary) {
      await answerCallbackQuery(botToken, callbackId, ea.toastCachedSummary);
      const summaryCard = renderEmailSummaryCard({
        dict,
        subject: meta.subject,
        from: meta.from,
        summary: meta.aiSummary,
        provider: ea.cacheSummaryProvider,
      });
      await sendTelegramMessage(botToken, adminChatId, summaryCard);
      return true;
    }

    const effectiveAi = await getEffectiveAiConfig(env, env.MAIL_ROUTES_KV);
    if (!effectiveAi.isConfigured && !env.AI) {
      await answerCallbackQuery(botToken, callbackId, common.aiNotConfigured);
      await sendTelegramMessage(
        botToken,
        adminChatId,
        ea.aiNotConfiguredSummaryCard,
        { inline_keyboard: [[{ text: dict.startCommand.btnOpenMenu, callback_data: 'm:ai' }]] }
      );
      return true;
    }

    await answerCallbackQuery(botToken, callbackId, ea.toastSummarizing);

    const aiLimits = await getEffectiveAiLimits(env, env.MAIL_ROUTES_KV);
    const targetLangName = dict.langName || 'English';
    const bodyContent = meta.bodyText || meta.subject || '';

    const runSummarize = async () => {
      const sumRes = await summarizeEmail({
        provider: effectiveAi.provider as any,
        apiKey: effectiveAi.apiKey,
        model: effectiveAi.model,
        baseUrl: effectiveAi.baseUrl,
        groupId: env.MINIMAX_GROUP_ID,
        subject: meta.subject,
        from: meta.from,
        bodyText: bodyContent,
        targetLangName,
        timeoutMs: aiLimits.timeoutMs,
        maxContextChars: aiLimits.maxContextChars,
        maxOutputTokens: aiLimits.maxOutputTokens,
        cfAi: env.AI,
      });

      if (!sumRes.success || !sumRes.summary) {
        await sendTelegramMessage(
          botToken,
          adminChatId,
          ea.summaryFailedCard(
            escapeHtml(sumRes.error || common.unknownError),
            Math.round(aiLimits.timeoutMs / 1000),
            aiLimits.maxContextChars.toLocaleString('en-US'),
            aiLimits.maxOutputTokens
          ),
          { inline_keyboard: [[{ text: dict.dashboard.btnAiLimits || '⚙️ AI Limits', callback_data: 'm:ailimits' }]] }
        );
        return;
      }

      await updateEmailReplyMeta(env.MAIL_ROUTES_KV, replyId, { aiSummary: sumRes.summary });
      await updateEmailArchiveAi(env.DB, replyId, { aiSummary: sumRes.summary }, env.DB_PARTITION);

      const summaryCard = renderEmailSummaryCard({
        dict,
        subject: meta.subject,
        from: meta.from,
        summary: sumRes.summary,
        provider: sumRes.provider,
      });

      await sendTelegramMessage(botToken, adminChatId, summaryCard);
    };

    if (workerCtx?.waitUntil) {
      workerCtx.waitUntil(runSummarize());
    } else {
      await runSummarize();
    }
    return true;
  }

  if (callbackData.startsWith('ai:tr:')) {
    const replyId = callbackData.slice('ai:tr:'.length);
    if (!env?.MAIL_ROUTES_KV) {
      await answerCallbackQuery(botToken, callbackId, common.kvNotReady);
      return true;
    }

    const meta = await getEmailReplyMeta(env.MAIL_ROUTES_KV, replyId);
    if (!meta) {
      await answerCallbackQuery(botToken, callbackId, common.contextExpired);
      return true;
    }

    if (meta.aiTranslation) {
      await answerCallbackQuery(botToken, callbackId, ea.toastCachedTranslation);
      const trCards = renderEmailTranslationCards({
        dict,
        subject: meta.subject,
        translatedSubject: meta.aiTranslatedSubject || meta.subject,
        translatedText: meta.aiTranslation,
        provider: ea.cacheTranslationProvider,
      });
      for (const trCard of trCards) {
        await sendTelegramMessage(botToken, adminChatId, trCard);
      }
      return true;
    }

    const effectiveAi = await getEffectiveAiConfig(env, env.MAIL_ROUTES_KV);
    if (!effectiveAi.isConfigured && !env.AI) {
      await answerCallbackQuery(botToken, callbackId, common.aiNotConfigured);
      await sendTelegramMessage(
        botToken,
        adminChatId,
        ea.aiNotConfiguredTranslateCard,
        { inline_keyboard: [[{ text: dict.startCommand.btnOpenMenu, callback_data: 'm:ai' }]] }
      );
      return true;
    }

    await answerCallbackQuery(botToken, callbackId, ea.toastTranslating);

    const aiLimits = await getEffectiveAiLimits(env, env.MAIL_ROUTES_KV);
    const targetLangName = dict.langName || 'English';
    const bodyContent = meta.bodyText || meta.subject || '';

    const runTranslate = async () => {
      const trRes = await translateEmail({
        provider: effectiveAi.provider as any,
        apiKey: effectiveAi.apiKey,
        model: effectiveAi.model,
        baseUrl: effectiveAi.baseUrl,
        groupId: env.MINIMAX_GROUP_ID,
        subject: meta.subject,
        bodyText: bodyContent,
        targetLangName,
        timeoutMs: aiLimits.timeoutMs,
        maxContextChars: aiLimits.maxContextChars,
        maxOutputTokens: aiLimits.maxOutputTokens,
        cfAi: env.AI,
      });

      if (!trRes.success || !trRes.translatedText) {
        await sendTelegramMessage(
          botToken,
          adminChatId,
          ea.translateFailedCard(
            escapeHtml(trRes.error || common.unknownError),
            Math.round(aiLimits.timeoutMs / 1000),
            aiLimits.maxContextChars.toLocaleString('en-US'),
            aiLimits.maxOutputTokens
          ),
          { inline_keyboard: [[{ text: dict.dashboard.btnAiLimits || '⚙️ AI Limits', callback_data: 'm:ailimits' }]] }
        );
        return;
      }

      await updateEmailReplyMeta(env.MAIL_ROUTES_KV, replyId, {
        aiTranslation: trRes.translatedText,
        aiTranslatedSubject: trRes.translatedSubject,
      });
      await updateEmailArchiveAi(
        env.DB,
        replyId,
        { aiTranslation: trRes.translatedText },
        env.DB_PARTITION
      );

      const trCards = renderEmailTranslationCards({
        dict,
        subject: meta.subject,
        translatedSubject: trRes.translatedSubject || meta.subject,
        translatedText: trRes.translatedText,
        provider: trRes.provider,
      });

      for (const trCard of trCards) {
        await sendTelegramMessage(botToken, adminChatId, trCard);
      }
    };

    if (workerCtx?.waitUntil) {
      workerCtx.waitUntil(runTranslate());
    } else {
      await runTranslate();
    }
    return true;
  }

  if (callbackData.startsWith('act:copy:')) {
    const replyId = callbackData.slice('act:copy:'.length);
    if (!env?.MAIL_ROUTES_KV) {
      await answerCallbackQuery(botToken, callbackId, common.kvNotReady);
      return true;
    }

    const meta = await getEmailReplyMeta(env.MAIL_ROUTES_KV, replyId);
    if (!meta) {
      await answerCallbackQuery(botToken, callbackId, common.contextExpired);
      return true;
    }

    await answerCallbackQuery(botToken, callbackId, ea.toastCopyReady);

    const rawContent = meta.bodyText || ea.emptyBodyText;
    const displayContent = rawContent.length > 3800
      ? rawContent.slice(0, 3800) + ea.copyTruncatedNote
      : rawContent;

    const copyCard = [
      ea.copyTitle,
      '━━━━━━━━━━━━━━━━━━',
      ea.copyHint,
      '',
      `<pre><code>${escapeHtml(displayContent)}</code></pre>`,
    ].join('\n');

    await sendTelegramMessage(botToken, adminChatId, copyCard);
    return true;
  }

  if (callbackData.startsWith('act:gm:')) {
    const replyId = callbackData.slice('act:gm:'.length);
    let locateMeta: { from: string; subject: string; messageId?: string | null } | null = null;

    if (env?.MAIL_ROUTES_KV) {
      const kvMeta = await getEmailReplyMeta(env.MAIL_ROUTES_KV, replyId);
      if (kvMeta) {
        locateMeta = { from: kvMeta.from, subject: kvMeta.subject, messageId: kvMeta.messageId };
      }
    }
    if (!locateMeta && env?.DB) {
      const dbRec = await getEmailArchiveById(env.DB, replyId, env.DB_PARTITION);
      if (dbRec) {
        locateMeta = {
          from: dbRec.fromAddr || dbRec.fromRaw,
          subject: dbRec.subject,
          messageId: dbRec.messageId,
        };
      }
    }

    if (!locateMeta) {
      await answerCallbackQuery(botToken, callbackId, common.contextExpired);
      return true;
    }

    await answerCallbackQuery(botToken, callbackId);
    const { html, gmailUrl } = renderGmailLocateCard(locateMeta, dict);
    await sendTelegramMessage(botToken, adminChatId, html, {
      inline_keyboard: [
        [{ text: dict.emailCard?.btnOpenGmailSearch || '🌐 Gmail', url: gmailUrl }],
      ],
    });
    return true;
  }

  if (callbackData.startsWith('act:view:')) {
    const replyId = callbackData.slice('act:view:'.length);
    if (!env?.MAIL_ROUTES_KV) {
      await answerCallbackQuery(botToken, callbackId, common.kvNotReady);
      return true;
    }

    const meta = await getEmailReplyMeta(env.MAIL_ROUTES_KV, replyId);
    if (!meta) {
      await answerCallbackQuery(botToken, callbackId, common.contextExpired);
      return true;
    }

    await answerCallbackQuery(botToken, callbackId, ea.toastDeliveringDoc);

    const safeSubject = (meta.subject || common.noSubject).slice(0, 50);
    const safeFromShort = (meta.from || '').slice(0, 80);
    const safeToShort = (meta.to || '').slice(0, 80);
    const safeSlug =
      (meta.subject || 'email')
        .replace(/[\x00-\x1f\x7f/\\:*?"<>|]+/g, '_')
        .slice(0, 30) || 'email';
    const fileName = `email_${safeSlug}_${replyId}.html`;
    const offlineHtml = renderFullEmailWebPage({ ...meta, dict });
    const charCount = (meta.bodyText || '').length;

    const docCaption = [
      ea.docCaptionTitle,
      '━━━━━━━━━━━━━━━━━━',
      `📌 <b>${dict.emailCard.subjectLabel}:</b> <b>${escapeHtml(safeSubject)}</b>`,
      `👤 <b>${dict.emailCard.senderFrom}:</b> <code>${escapeHtml(safeFromShort)}</code>`,
      `📬 <b>${ea.webPageToLabel}:</b> <code>${escapeHtml(safeToShort)}</code>`,
      ea.docCharCount(charCount),
      '━━━━━━━━━━━━━━━━━━',
      ea.docSecurityNote,
    ].join('\n');

    const docKeyboard = {
      inline_keyboard: [
        [
          { text: ea.btnInChatRead, callback_data: `act:page:${replyId}:0` },
          { text: ea.btnExtractPlain, callback_data: `act:copy:${replyId}` },
        ],
      ],
    };

    const docSent = await sendTelegramDocument(
      botToken,
      adminChatId,
      offlineHtml,
      fileName,
      'text/html; charset=utf-8',
      docCaption,
      docKeyboard
    );

    if (!docSent) {
      const fallbackCard = [
        ea.fallbackReaderTitle,
        '━━━━━━━━━━━━━━━━━━',
        `📌 <b>${dict.emailCard.subjectLabel}:</b> <b>${escapeHtml(safeSubject)}</b>`,
        `👤 <b>${dict.emailCard.senderFrom}:</b> <code>${escapeHtml(meta.from)}</code>`,
        `📬 <b>${ea.webPageToLabel}:</b> <code>${escapeHtml(meta.to)}</code>`,
        ea.docCharCount(charCount),
        '━━━━━━━━━━━━━━━━━━',
        ea.fallbackReaderNote,
      ].join('\n');

      await sendTelegramMessage(botToken, adminChatId, fallbackCard, {
        inline_keyboard: [
          [{ text: ea.btnInChatReadPage1, callback_data: `act:page:${replyId}:0` }],
          [{ text: ea.btnExtractPlain, callback_data: `act:copy:${replyId}` }],
        ],
      });
    }

    return true;
  }

  if (callbackData.startsWith('act:page:')) {
    const parts = callbackData.split(':');
    const replyId = parts[2];
    const pageIndex = parseInt(parts[3] || '0', 10) || 0;

    if (!env?.MAIL_ROUTES_KV) {
      await answerCallbackQuery(botToken, callbackId, common.kvNotReady);
      return true;
    }

    const meta = await getEmailReplyMeta(env.MAIL_ROUTES_KV, replyId);
    if (!meta) {
      await answerCallbackQuery(botToken, callbackId, common.contextExpired);
      return true;
    }

    const fullText = meta.bodyText || ea.emptyBodyText;
    const pageSize = 3000;
    const totalPages = Math.max(1, Math.ceil(fullText.length / pageSize));
    const safePage = Math.min(Math.max(0, pageIndex), totalPages - 1);
    const pageText = fullText.slice(safePage * pageSize, (safePage + 1) * pageSize);

    await answerCallbackQuery(botToken, callbackId, ea.toastLoadingPage(safePage + 1, totalPages));

    const pageCard = [
      ea.pageReaderTitle(safePage + 1, totalPages),
      '━━━━━━━━━━━━━━━━━━',
      `📌 <b>${dict.emailCard.subjectLabel}:</b> <b>${escapeHtml(meta.subject || common.noSubject)}</b>`,
      `👤 <b>${dict.emailCard.senderFrom}:</b> <code>${escapeHtml(meta.from)}</code>`,
      '━━━━━━━━━━━━━━━━━━',
      `<pre><code>${escapeHtml(pageText)}</code></pre>`,
      '━━━━━━━━━━━━━━━━━━',
      ea.pageReaderStats(
        safePage * pageSize + 1,
        Math.min((safePage + 1) * pageSize, fullText.length),
        fullText.length
      ),
    ].join('\n');

    const navRow: Array<{ text: string; callback_data: string }> = [];
    if (safePage > 0) {
      navRow.push({ text: ea.btnPrevPage, callback_data: `act:page:${replyId}:${safePage - 1}` });
    }
    navRow.push({ text: `📄 ${safePage + 1} / ${totalPages}`, callback_data: `act:page:${replyId}:${safePage}` });
    if (safePage < totalPages - 1) {
      navRow.push({ text: ea.btnNextPage, callback_data: `act:page:${replyId}:${safePage + 1}` });
    }

    const pageKeyboard = [
      navRow,
      [
        { text: ea.btnSendFullHtml, callback_data: `act:view:${replyId}` },
        { text: ea.btnExtractPlain, callback_data: `act:copy:${replyId}` },
      ],
    ];

    if (messageId) {
      await editMessageText(botToken, adminChatId, messageId, pageCard, { inline_keyboard: pageKeyboard });
    } else {
      await sendTelegramMessage(botToken, adminChatId, pageCard, { inline_keyboard: pageKeyboard });
    }
    return true;
  }

  return false;
}

export async function handleReplyInteractiveInput(
  ctx: WebhookHandlerContext,
  interactiveSession: any,
  rawText: string
): Promise<boolean> {
  if (interactiveSession.type !== 'reply_email') return false;

  const { env, botToken, adminChatId, dict, update } = ctx;
  const rc = getReplyDict(dict);

  const runReplyAutoSend = async (currentSession: any, confirmMessageId?: number) => {
    const key = await getEffectiveResendKey(env, env.MAIL_ROUTES_KV);
    if (!key) return;
    await executeReplySend({
      env,
      botToken,
      adminChatId,
      dict,
      session: currentSession,
      resendKey: key,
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
      mode: 'reply',
      executeAutoSend: runReplyAutoSend,
    })
  ) {
    return true;
  }

  const replyBody = rawText.trim().slice(0, 102400);
  if (!replyBody) {
    await sendTelegramMessage(botToken, adminChatId, rc.emptyBodyError || '');
    return true;
  }

  const resendKey = await getEffectiveResendKey(env, env.MAIL_ROUTES_KV);
  if (!resendKey) {
    await clearInteractiveSession(env.MAIL_ROUTES_KV);
    await sendTelegramMessage(botToken, adminChatId, rc.noKeySessionTerminated || '');
    return true;
  }

  const fromRoute = interactiveSession.fromRoute || '';
  const prefix = extractRoutePrefix(fromRoute);
  const outboundPrefs =
    interactiveSession.outboundPrefs || (await getOutboundPrefs(env.MAIL_ROUTES_KV, prefix));

  const nextSession = {
    ...interactiveSession,
    replyBody,
    replyStep: 'confirm' as const,
    outboundPrefs,
    confirmNonce: randomNonce(),
  };
  await setInteractiveSession(env.MAIL_ROUTES_KV, nextSession);

  const view = await buildConfirmView(env.MAIL_ROUTES_KV, env.DB, dict, nextSession, 'reply');
  const sent = await sendTelegramMessageWithId(botToken, adminChatId, view.text, {
    inline_keyboard: view.keyboard,
  });
  if (env.DB && sent.ok && sent.messageId) {
    await setOutboundConfirmMessageId(env.DB, nextSession.createdAt || 0, sent.messageId);
  }
  const sendMode = await getOutboundSendMode(env.MAIL_ROUTES_KV);
  scheduleOutboundConfirmationTimer({
    env,
    workerCtx: ctx.ctx,
    botToken,
    adminChatId,
    dict,
    mode: 'reply',
    sendMode,
    sessionCreatedAt: nextSession.createdAt || 0,
    confirmNonce: nextSession.confirmNonce || '',
    confirmMessageId: sent.messageId,
    toAddress: nextSession.targetSender || '',
    subject: nextSession.subject || '',
    executeAutoSend: (currentSession) => runReplyAutoSend(currentSession, sent.messageId),
  });
  return true;
}
