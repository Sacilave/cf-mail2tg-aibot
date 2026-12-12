/**
 * =============================================================================
 * Module: src/handlers/email.ts
 * Description: Cloudflare Email Routing inbound handler (Zero-Drop dual-track
 *              forwarding, attachment armor, rate limiting, AI intent triage,
 *              D1 archiving, and Telegram notification push).
 * =============================================================================
 */

import PostalMime from 'postal-mime';
import { classifyEmail, extractVerificationCode } from '../ai';
import { insertEmailArchive } from '../db';
import {
  getEmailReplyKeyboard,
  renderAttachmentRejectCard,
  renderEmailCardHtml,
  renderEmailCardPlainText,
  renderRateLimitCard,
  renderSizeAlertCard,
  resolveAuthBadge,
} from '../card-renderer';
import { getTranslation, resolveLanguage } from '../i18n';
import {
  isForwardToTelegramEnabled,
  prepareHtmlAndAttachmentsForArchive,
  pushAttachmentsToTelegram,
  selectForwardableAttachments,
} from '../inbound-media';
import { defaultEmailRateLimiter } from '../rate-limiter';
import {
  buildForwardEmail,
  getDynamicConfig,
  getEffectiveAiConfig,
  getEffectiveAiLimits,
  getMarketingKeywords,
  getWhitelist,
  isSenderWhitelisted,
  recordRecentInboundSender,
  resolveEffectiveGmailAliasesEnabled,
  resolveRouteAsync,
  saveEmailReplyMeta,
} from '../router';
import {
  checkAttachmentPolicy,
  cleanHtmlToText,
  detectMarketingEmail,
  escapeHtml,
  extractCleanEmail,
  extractDomain,
  extractTextSnippet,
  formatBytes,
} from '../sanitizer';
import { isTelegramCircuitBreakerOpen, triggerTelegramCircuitBreaker } from '../telegram/api';
import type { EmailIntentTag, Env } from '../types';

export function generateArchiveId(): string {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export function parseEdgeAuthResults(authHeader: string): { isSpfPass: boolean; isDkimPass: boolean } {
  if (!authHeader) return { isSpfPass: false, isDkimPass: false };
  const segments = authHeader.split(',').map((s) => s.trim()).filter(Boolean);
  const cfSegments = segments.filter((s) => /\bmx\.cloudflare\.net\b|\bcloudflare\b/i.test(s));
  const target = cfSegments.length > 0 ? cfSegments.join('; ') : authHeader;
  const isSpfPass =
    /\bspf=pass\b/i.test(target) &&
    !/\bspf=(?:fail|softfail|temperror|permerror)\b/i.test(target);
  const isDkimPass =
    /\bdkim=pass\b/i.test(target) &&
    !/\bdkim=(?:fail|temperror|permerror)\b/i.test(target);
  return { isSpfPass, isDkimPass };
}

export async function handleInboundEmail(message: any, env: Env, ctx: any): Promise<void> {
  const runInBackground = async (task: Promise<void>): Promise<void> => {
    if (ctx && typeof ctx.waitUntil === 'function') {
      ctx.waitUntil(task);
    } else {
      await task;
    }
  };

  const botToken = env.TELEGRAM_BOT_TOKEN?.trim();
  const adminChatId = env.TELEGRAM_ADMIN_CHAT_ID?.trim();
  const dynamicForward = await getDynamicConfig(env?.MAIL_ROUTES_KV, 'forward_to_email');
  const baseForwardTarget = dynamicForward || env.FORWARD_TO_EMAIL?.trim() || '';

  const currentLang = await resolveLanguage(env?.MAIL_ROUTES_KV, env?.DEFAULT_LANGUAGE);
  const dict = getTranslation(currentLang);

  const to = message.to || '';
  const targetDomain = extractDomain(to);
  const targetName = (to.split('@')[0] || to || 'inbox').trim();

  // Resolve product persona route (KV custom rule -> default preset rule)
  const route = await resolveRouteAsync(to, baseForwardTarget, env.MAIL_ROUTES_KV);
  const targetChatId = route.chatId || adminChatId;

  const useAliases = await resolveEffectiveGmailAliasesEnabled(env?.MAIL_ROUTES_KV, env);

  let preferredTarget = route.isCustom
    ? route.forwardEmail || baseForwardTarget
    : useAliases && route.forwardEmail
      ? route.forwardEmail
      : baseForwardTarget;

  const envelopeFrom = String(message.from || '');
  let from = envelopeFrom || dict.emailCard.unknownSender;
  let subject = message.headers?.get?.('subject') || dict.emailCard.noSubject;
  const authHeader = message.headers?.get?.('authentication-results') || '';
  const { isSpfPass, isDkimPass } = parseEdgeAuthResults(authHeader);
  const cleanReplyEmail = extractCleanEmail(from);

  let forwardSuccess = false;
  let actualForwardedTo = preferredTarget;
  let forwardError: string | null = null;

  // Native forward helper (Zero-Drop primary delivery)
  const executeNativeForward = async () => {
    if (!preferredTarget) return; // Single-track mode: no backup email configured

    if (typeof message.forward === 'function' && !forwardSuccess) {
      try {
        await message.forward(preferredTarget);
        forwardSuccess = true;
        actualForwardedTo = preferredTarget;
      } catch (aliasErr: any) {
        if (baseForwardTarget && preferredTarget !== baseForwardTarget) {
          console.warn(
            `[EmailWorker] Forward to alias ${preferredTarget} failed, falling back to ${baseForwardTarget}:`,
            aliasErr
          );
          try {
            await message.forward(baseForwardTarget);
            forwardSuccess = true;
            actualForwardedTo = baseForwardTarget;
          } catch (baseErr: any) {
            forwardError = baseErr?.message || String(baseErr);
            console.error(
              `[EmailWorker] Native message.forward fallback to ${baseForwardTarget} failed:`,
              baseErr
            );
          }
        } else {
          forwardError = aliasErr?.message || String(aliasErr);
          console.error(
            `[EmailWorker] Native message.forward to ${preferredTarget} failed:`,
            aliasErr
          );
        }
      }
    }
  };

  // Telegram notification helper
  const sendToTelegramDetailed = async (
    text: string,
    parseMode?: string,
    disableNotification?: boolean,
    replyMarkup?: any
  ): Promise<{ ok: boolean; messageId?: number }> => {
    if (!botToken || !adminChatId) return { ok: false };

    if (isTelegramCircuitBreakerOpen()) {
      console.warn('[EmailWorker] Telegram circuit breaker active, skipping card push.');
      return { ok: false };
    }

    const tgPayload: Record<string, unknown> = {
      chat_id: targetChatId,
      text,
      disable_web_page_preview: true,
    };
    if (parseMode) {
      tgPayload.parse_mode = parseMode;
    }
    if (route.messageThreadId) {
      tgPayload.message_thread_id = route.messageThreadId;
    }
    if (disableNotification) {
      tgPayload.disable_notification = true;
    }
    if (replyMarkup) {
      tgPayload.reply_markup = replyMarkup;
    }

    try {
      const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tgPayload),
        signal: AbortSignal.timeout(10000),
      });

      if (!response.ok) {
        if (response.status === 429) {
          triggerTelegramCircuitBreaker(30000);
          console.error('[EmailWorker] Telegram API returned HTTP 429. Activated 30s circuit breaker.');
        }
        const errBody = await response.text().catch(() => '');
        console.error(`[EmailWorker] Telegram API returned HTTP ${response.status}:`, errBody);
        return { ok: false };
      }
      let messageId: number | undefined;
      try {
        const data = (await response.json()) as any;
        if (typeof data?.result?.message_id === 'number') {
          messageId = data.result.message_id;
        }
      } catch {}
      return { ok: true, messageId };
    } catch (fetchErr) {
      console.error('[EmailWorker] Failed to send Telegram message:', fetchErr);
      return { ok: false };
    }
  };

  const sendToTelegram = async (
    text: string,
    parseMode?: string,
    disableNotification?: boolean,
    replyMarkup?: any
  ): Promise<boolean> => {
    const res = await sendToTelegramDetailed(text, parseMode, disableNotification, replyMarkup);
    return res.ok;
  };

  // =========================================================================
  // Defense 1: Email Size Cap (SMTP 552 rejection - synchronous before return)
  // =========================================================================
  const maxSizeBytes = Number(env.MAX_EMAIL_SIZE_BYTES) || 5 * 1024 * 1024;
  const rawSize = Number(message.rawSize) || 0;

  if (rawSize > maxSizeBytes) {
    console.warn(
      `[EmailWorker] Email size (${formatBytes(rawSize)}) exceeds cap of ${formatBytes(maxSizeBytes)}. Rejecting.`
    );
    if (typeof message.setReject === 'function') {
      message.setReject(
        `552 Message size exceeds administrative limit (${formatBytes(maxSizeBytes)}). Please use cloud storage links.`
      );
    }

    const sizeAlertCard = renderSizeAlertCard({
      dict,
      routeTag: route.tag,
      targetDomain,
      from,
      to,
      rawSize,
      maxSizeBytes,
    });

    await runInBackground(sendToTelegram(sizeAlertCard, 'HTML').then(() => undefined));
    return;
  }

  // =========================================================================
  // Defense 2: Pre-Parse Rate Limit Check (0.2ms fast exit)
  // =========================================================================
  const rateLimitResult = defaultEmailRateLimiter.check({
    from: cleanReplyEmail || from,
    to,
    isSpfPass,
    isDkimPass,
  });

  if (!rateLimitResult.allowed) {
    console.warn(`[EmailWorker] Pre-parse rate limit triggered: ${rateLimitResult.reason}`);

    await executeNativeForward();

    if (rateLimitResult.shouldNotifySuppression) {
      const warningCard = renderRateLimitCard({
        dict,
        routeTag: route.tag,
        targetDomain,
        from,
        cleanReplyEmail,
        to,
        reason: rateLimitResult.reason,
        forwardSuccess,
        baseForwardTarget,
        actualForwardedTo,
        forwardError,
      });

      await runInBackground(sendToTelegram(warningCard, 'HTML').then(() => undefined));
    }
    return;
  }

  // =========================================================================
  // Defense 3: MIME Decoding & Attachment Armor (synchronous for setReject)
  // =========================================================================
  let snippet = '';
  let attachmentsSummary = '';
  let rawArrayBuffer: ArrayBuffer | null = null;
  let parsedEmail: any = null;

  try {
    if (message.raw) {
      rawArrayBuffer = await new Response(message.raw).arrayBuffer();
      parsedEmail = await PostalMime.parse(rawArrayBuffer);

      if (parsedEmail.subject) {
        subject = parsedEmail.subject;
      }
      if (parsedEmail.from?.address) {
        from = parsedEmail.from.name
          ? `${parsedEmail.from.name} <${parsedEmail.from.address}>`
          : parsedEmail.from.address;
      }
      if (parsedEmail.text?.trim()) {
        snippet = parsedEmail.text.trim();
      } else if (parsedEmail.html?.trim()) {
        snippet = cleanHtmlToText(parsedEmail.html);
      }

      const maxSnippetLength = Number(env.MAX_SNIPPET_LENGTH) || 1500;
      if (snippet.length > maxSnippetLength) {
        snippet = `${snippet.slice(0, maxSnippetLength)}${dict.emailCard.snippetFolded(maxSnippetLength)}`;
      }

      const blockAll =
        env.BLOCK_ALL_ATTACHMENTS === true ||
        String(env.BLOCK_ALL_ATTACHMENTS || '').toLowerCase() === 'true';
      const customBlockedExts = env.BLOCKED_ATTACHMENT_EXTENSIONS
        ? env.BLOCKED_ATTACHMENT_EXTENSIONS.split(',').map((s) => s.trim())
        : undefined;

      const attachmentPolicy = checkAttachmentPolicy(parsedEmail.attachments || [], {
        blockAll,
        blockedExtensions: customBlockedExts,
      });

      if (!attachmentPolicy.allowed) {
        console.warn(`[EmailWorker] Attachment policy violation: ${attachmentPolicy.reason}`);
        if (typeof message.setReject === 'function') {
          message.setReject(attachmentPolicy.reason || '550 Attachments not permitted by policy.');
        }

        const rejectCard = renderAttachmentRejectCard({
          dict,
          routeTag: route.tag,
          targetDomain,
          from,
          to,
          reason: attachmentPolicy.reason,
          detectedAttachments: attachmentPolicy.detectedAttachments,
        });

        await runInBackground(sendToTelegram(rejectCard, 'HTML').then(() => undefined));
        return;
      }

      if (parsedEmail.attachments && parsedEmail.attachments.length > 0) {
        const attachList = parsedEmail.attachments.slice(0, 3).map((att: any) => {
          const name = att.filename || dict.emailCard.unnamedAttachment;
          let byteLength = 0;
          if (typeof att.content === 'string') {
            byteLength = att.content.length;
          } else if (att.content && 'byteLength' in att.content) {
            byteLength = att.content.byteLength;
          }
          const size = byteLength > 0 ? formatBytes(byteLength) : '';
          return size ? `${name} (${size})` : name;
        });
        const extraCount = parsedEmail.attachments.length - attachList.length;
        attachmentsSummary =
          attachList.join('、') + (extraCount > 0 ? dict.emailCard.attachmentsUnit(parsedEmail.attachments.length) : '');
      }
    }
  } catch (mimeErr) {
    console.warn('[EmailWorker] PostalMime parse failed, falling back to regex parser:', mimeErr);
  }

  // Regex fallback if PostalMime didn't extract text snippet
  const maxSnippetLength = Number(env.MAX_SNIPPET_LENGTH) || 1500;
  if (!snippet) {
    let rawText = '';
    try {
      if (rawArrayBuffer) {
        rawText = new TextDecoder().decode(rawArrayBuffer);
      } else if (message.raw) {
        rawText = await new Response(message.raw).text();
      }
    } catch (textErr) {
      console.warn('[EmailWorker] Failed to read rawText:', textErr);
    }
    snippet = extractTextSnippet(rawText, maxSnippetLength);
  }
  // Release raw email buffer early to minimize Worker 128MB memory pressure
  rawArrayBuffer = null;

  // =========================================================================
  // Defense 4: Multi-tier Intent Triage & Zero-Drop Guaranteed Forward
  // =========================================================================
  const defaultHumanIntent: EmailIntentTag = route.category === 'commercial' ? '工作' : '日常';
  let intentTag: EmailIntentTag = defaultHumanIntent;
  let extractedCode: string | undefined;
  let isMarketing = false;
  let aiBadge = '';
  let disableNotification = false;

  const appendAiReason = (baseBadge: string, reason?: string): string => {
    const clean = (reason || '').trim();
    if (!clean || clean === 'AI 智能分类' || clean === 'AI Fallback') {
      return baseBadge;
    }
    if (baseBadge.endsWith('</code>')) {
      return `${baseBadge.slice(0, -7)} · ${escapeHtml(clean)}</code>`;
    }
    return `${baseBadge} (<code>${escapeHtml(clean)}</code>)`;
  };

  try {
    const effectiveAi = await getEffectiveAiConfig(env, env.MAIL_ROUTES_KV);
    const hasAI = effectiveAi.isConfigured;

    const getHeader = (name: string): string => {
      if (!message.headers) return '';
      if (typeof message.headers.get === 'function') {
        return message.headers.get(name) || '';
      }
      return message.headers[name.toLowerCase()] || message.headers[name] || '';
    };

    // Level 0: Whitelist check (Prevent unauthenticated MIME From spoofing)
    const whitelist = await getWhitelist(env.MAIL_ROUTES_KV, env.FORWARD_TO_EMAIL);
    const cleanEnvFrom = extractCleanEmail(envelopeFrom).toLowerCase();
    const cleanMimeFrom = extractCleanEmail(from).toLowerCase();
    const senderIdentityTrusted =
      (isSpfPass && isDkimPass) ||
      (!authHeader && cleanEnvFrom && cleanEnvFrom === cleanMimeFrom);
    const isWhitelisted =
      senderIdentityTrusted && isSenderWhitelisted(envelopeFrom || from, whitelist);

    if (isWhitelisted) {
      isMarketing = false;
      intentTag = defaultHumanIntent;
      aiBadge = dict.emailCard.aiWhitelistShortCircuit || dict.emailCard.intentTags[intentTag];
      disableNotification = false;
    } else {
      const rfcUnsub = getHeader('list-unsubscribe');
      const rfcPrecedence = getHeader('precedence').toLowerCase();
      const isRfcBulk = Boolean(
        rfcUnsub || rfcPrecedence === 'bulk' || rfcPrecedence === 'list' || rfcPrecedence === 'junk'
      );

      if (isRfcBulk) {
        isMarketing = true;
        intentTag = '营销';
        aiBadge = dict.emailCard.aiRfcUnsubShortCircuit;
        disableNotification = true;
      } else {
        // 2. Level 2: Local & KV Keywords short-circuit
        const marketingKeywords = await getMarketingKeywords(env.MAIL_ROUTES_KV);
        const localResult = detectMarketingEmail(message.headers, subject, snippet, marketingKeywords);

        if (localResult.isMarketing) {
          isMarketing = true;
          intentTag = '营销';
          aiBadge = dict.emailCard.aiKeywordShortCircuit(escapeHtml(
            localResult.matchedKeyword || dict.emailCard.intentTags['营销'] || 'Marketing'
          ));
          disableNotification = true;
        } else if (hasAI) {
          // 3. Level 3: Multi-Provider LLM Intent Classification
          const aiLimits = await getEffectiveAiLimits(env, env.MAIL_ROUTES_KV);
          const classifyContextCap = Math.min(aiLimits.maxContextChars, 4000);
          const aiResult = await classifyEmail({
            provider: effectiveAi.provider,
            apiKey: effectiveAi.apiKey,
            model: effectiveAi.model,
            baseUrl: effectiveAi.baseUrl,
            groupId: env.MINIMAX_GROUP_ID,
            subject,
            from,
            bodySnippet: snippet.slice(0, classifyContextCap),
            timeoutMs: Math.min(aiLimits.timeoutMs, 30000),
            maxContextChars: classifyContextCap,
            maxOutputTokens: Math.min(aiLimits.maxOutputTokens, 2048),
            cfAi: env.AI,
          });

          if (aiResult.success) {
            intentTag = aiResult.intent || defaultHumanIntent;
            isMarketing = aiResult.isMarketing;
            extractedCode = aiResult.extractedCode;

            let baseBadge = dict.emailCard.aiDaily || dict.emailCard.aiImportant;
            if (intentTag === '营销') {
              baseBadge = dict.emailCard.aiMarketing;
              disableNotification = true;
            } else if (intentTag === '验证') {
              baseBadge = dict.emailCard.aiVerification;
              disableNotification = false;
            } else if (intentTag === '告警') {
              baseBadge = dict.emailCard.aiSecurity;
              disableNotification = false;
            } else if (intentTag === '账单') {
              baseBadge = dict.emailCard.aiBilling;
              disableNotification = false;
            } else if (intentTag === '通知') {
              baseBadge = dict.emailCard.aiNotification;
              disableNotification = true;
            } else if (intentTag === '工作') {
              baseBadge = dict.emailCard.aiWork || dict.emailCard.aiImportant;
              disableNotification = false;
            } else {
              baseBadge = dict.emailCard.aiDaily || dict.emailCard.aiImportant;
              disableNotification = false;
            }
            aiBadge = appendAiReason(baseBadge, aiResult.reason);
          } else {
            intentTag = defaultHumanIntent;
            isMarketing = false;
            const errDetail = aiResult.error || dict.common?.unknownError || 'Error';
            aiBadge = dict.emailCard.aiErrorFallback(escapeHtml(errDetail));
            disableNotification = false;
          }
        } else {
          extractedCode = extractVerificationCode(`${subject}\n${snippet}`);
          if (extractedCode) {
            intentTag = '验证';
            aiBadge = dict.emailCard.aiRegexVerification;
            disableNotification = false;
          }
        }
      }
    }

    if (intentTag === '验证' && !extractedCode) {
      extractedCode = extractVerificationCode(`${subject}\n${snippet}`);
    }

    if (isMarketing && !route.isCustom && useAliases && baseForwardTarget) {
      preferredTarget = buildForwardEmail(baseForwardTarget, 'marketing');
    }
  } catch (triageErr) {
    console.error('[EmailWorker] Triage pipeline error, falling back to Zero-Drop forward:', triageErr);
    if (baseForwardTarget) preferredTarget = baseForwardTarget;
  }

  // Execute primary native forward track synchronously before email() returns (Zero-Drop guarantee)
  await executeNativeForward();

  // Post-forward persistence & Telegram notification (non-blocking via ctx.waitUntil)
  const runPostForwardTasks = async (): Promise<void> => {
    const authBadge = resolveAuthBadge(dict, isSpfPass, isDkimPass);

    const postReplyEmail = extractCleanEmail(from) || cleanReplyEmail;
    const cardOptions = {
      dict,
      intentTag,
      targetName,
      extractedCode,
      routeTag: route.tag,
      targetDomain,
      to,
      from,
      cleanReplyEmail: postReplyEmail,
      authBadge,
      aiBadge,
      subject,
      attachmentsSummary,
      snippet,
      forwardSuccess,
      baseForwardTarget,
      actualForwardedTo,
      forwardError,
    };

    const cardHtml = renderEmailCardHtml(cardOptions);
    const fullBodyText = (parsedEmail?.text || snippet || '').slice(0, 200000);
    const forwardStatusValue = forwardSuccess
      ? 'forwarded'
      : forwardError
        ? 'failed'
        : 'none';
    const buildInboundArchive = (archiveId: string) => ({
      id: archiveId,
      partitionKey: env.DB_PARTITION,
      direction: 'inbound' as const,
      createdAt: Date.now(),
      fromAddr: (postReplyEmail || from).toLowerCase(),
      fromRaw: from,
      fromDomain: extractDomain(postReplyEmail || from),
      toAddr: to.toLowerCase(),
      routePrefix: targetName.toLowerCase(),
      routeTag: route.tag,
      productName: route.productName || '',
      intent: intentTag,
      isMarketing,
      spfPass: isSpfPass,
      dkimPass: isDkimPass,
      forwardStatus: forwardStatusValue as 'forwarded' | 'failed' | 'none',
      forwardedTo: actualForwardedTo || '',
      subject,
      snippet,
      bodyText: fullBodyText,
      messageId: parsedEmail?.messageId || null,
    });

    // Quota Protection: If marketing email is suppressed by policy, archive to D1 then exit early BEFORE KV writes
    const marketingPolicy = env.MARKETING_TG_POLICY || 'silent';
    if (isMarketing && marketingPolicy === 'mute') {
      await insertEmailArchive(env.DB, buildInboundArchive(generateArchiveId()));
      console.log(`[EmailWorker] Marketing email suppressed from Telegram by policy (${marketingPolicy}): ${subject}`);
      return;
    }

    // Record recent inbound sender in KV only when D1 is unavailable (avoids burning KV write quota on every email)
    if (!isMarketing && !env.DB && env.MAIL_ROUTES_KV && from) {
      await recordRecentInboundSender(env.MAIL_ROUTES_KV, from);
    }

    // Generate short reply token & store metadata in KV (7-day TTL) for 1-click TG reply
    let replyMarkup: any = undefined;
    let storedReplyId: string | null = null;
    const targetReplyTo = postReplyEmail || from;
    if (targetReplyTo && to && env.MAIL_ROUTES_KV) {
      try {
        const archivedMedia = prepareHtmlAndAttachmentsForArchive(
          parsedEmail?.html || '',
          parsedEmail?.attachments || []
        );
        storedReplyId = await saveEmailReplyMeta(env.MAIL_ROUTES_KV, {
          from: targetReplyTo,
          to,
          subject,
          messageId: parsedEmail?.messageId || undefined,
          bodyText: fullBodyText,
          bodyHtml: archivedMedia.bodyHtml,
          attachments: archivedMedia.attachments.length > 0 ? archivedMedia.attachments : undefined,
        });
        replyMarkup = {
          inline_keyboard: getEmailReplyKeyboard(dict, storedReplyId),
        };
      } catch (metaErr) {
        console.warn('[EmailWorker] Failed to save reply metadata:', metaErr);
      }
    }

    // Persist structured archive to Cloudflare D1 (Zero-Drop non-blocking failure tolerance)
    await insertEmailArchive(env.DB, buildInboundArchive(storedReplyId || generateArchiveId()));

    let cardResult = await sendToTelegramDetailed(cardHtml, 'HTML', disableNotification, replyMarkup);

    if (!cardResult.ok) {
      console.warn('[EmailWorker] HTML sendMessage failed. Retrying with safe plain text fallback...');
      const plainTextFallback = renderEmailCardPlainText(cardOptions);
      cardResult = await sendToTelegramDetailed(plainTextFallback, undefined, disableNotification, replyMarkup);
    }

    // Deliver attachments to Telegram right after the card (best-effort, never blocks mail flow).
    // Marketing mail is skipped to avoid flooding the chat with promo images.
    if (
      !isMarketing &&
      botToken &&
      parsedEmail?.attachments?.length > 0 &&
      isForwardToTelegramEnabled(env)
    ) {
      try {
        const { items, skipped } = selectForwardableAttachments(parsedEmail.attachments);
        if (items.length > 0) {
          const delivered = await pushAttachmentsToTelegram(
            {
              botToken,
              chatId: targetChatId,
              threadId: route.messageThreadId,
              silent: true,
              replyToMessageId: cardResult.messageId,
              subject,
              dict,
            },
            items
          );
          if ((delivered < items.length || skipped > 0) && dict.attachments?.inboundPushReport) {
            await sendToTelegram(
              dict.attachments.inboundPushReport(delivered, items.length, skipped),
              undefined,
              true
            );
          }
        }
      } catch (mediaErr) {
        console.warn('[EmailWorker] Attachment push to Telegram failed:', mediaErr);
      }
    }
  };

  await runInBackground(runPostForwardTasks());
}
