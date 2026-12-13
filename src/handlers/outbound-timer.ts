/**
 * =============================================================================
 * Module: src/handlers/outbound-timer.ts
 * Description: Background confirmation timer for outbound emails (compose &
 *              reply): sends a timeout reminder in manual mode (25s) or
 *              triggers automatic dispatch in countdown mode (15s).
 * =============================================================================
 */

import { sendTelegramMessage } from '../telegram/api';
import { escapeHtml } from '../sanitizer';
import { formatReplySubject } from '../email-sender';
import {
  getInteractiveSession,
  OUTBOUND_REMINDER_DELAY_SEC,
  OUTBOUND_COUNTDOWN_DELAY_SEC,
} from '../router';
import type { Env, OutboundSendMode } from '../types';
import { getTranslation, type TranslationDict } from '../i18n';

export type OutboundTimerOutcome = 'aborted' | 'paused' | 'reminded' | 'auto_sent';

export interface OutboundConfirmationTimerOptions {
  env: Env;
  workerCtx?: any;
  botToken: string;
  adminChatId: string;
  dict: TranslationDict;
  mode: 'compose' | 'reply';
  sendMode: OutboundSendMode;
  sessionCreatedAt: number;
  confirmNonce: string;
  confirmMessageId?: number;
  toAddress: string;
  subject: string;
  delayMs?: number;
  executeAutoSend?: (currentSession: any) => Promise<void>;
}

export async function runOutboundConfirmationTimer(
  opts: OutboundConfirmationTimerOptions
): Promise<OutboundTimerOutcome> {
  const {
    env,
    botToken,
    adminChatId,
    dict,
    mode,
    sendMode,
    sessionCreatedAt,
    confirmNonce,
    toAddress,
    subject,
    executeAutoSend,
  } = opts;

  const defaultDelaySec =
    sendMode === 'auto_countdown' ? OUTBOUND_COUNTDOWN_DELAY_SEC : OUTBOUND_REMINDER_DELAY_SEC;
  const delayMs = opts.delayMs !== undefined ? opts.delayMs : defaultDelaySec * 1000;

  if (delayMs > 0) {
    await new Promise((resolve) => setTimeout(resolve, delayMs));
  }

  const kv = env?.MAIL_ROUTES_KV;
  if (!kv) return 'aborted';

  const current = await getInteractiveSession(kv);
  if (!current) return 'aborted';

  const isMatchingSession =
    mode === 'compose'
      ? current.type === 'compose_email' && current.composeStep === 'confirm'
      : current.type === 'reply_email' && current.replyStep === 'confirm';

  if (
    !isMatchingSession ||
    (current.createdAt || 0) !== sessionCreatedAt ||
    (current.confirmNonce || '') !== confirmNonce
  ) {
    return 'aborted';
  }

  if (sendMode === 'auto_countdown') {
    if (current.autoSendPaused) {
      return 'paused';
    }
    if (executeAutoSend) {
      await executeAutoSend(current);
    }
    return 'auto_sent';
  }

  // Manual mode: send unconfirmed timeout reminder notification with quick-action buttons
  const cc = dict.composeCard || getTranslation(dict.langCode).composeCard!;
  const common = dict.common || getTranslation(dict.langCode).common!;
  const displaySubject =
    mode === 'reply' ? formatReplySubject(subject) : subject || common.noSubject;
  const delaySec = Math.max(1, Math.round(delayMs / 1000));

  const reminderText = cc.unconfirmedReminderCard
    ? cc.unconfirmedReminderCard(
        escapeHtml(toAddress),
        escapeHtml(displaySubject),
        delaySec
      )
    : `⏰ <b>Pending Confirmation</b>\nTo: <code>${escapeHtml(toAddress)}</code>\nSubject: <b>${escapeHtml(displaySubject)}</b>`;

  await sendTelegramMessage(botToken, adminChatId, reminderText, {
    inline_keyboard: [
      [
        {
          text: cc.btnConfirmSend || '🚀 Send',
          callback_data: mode === 'compose' ? 'comp:send' : 'rep:ok',
        },
        {
          text: cc.btnCancel || dict.dashboard.btnCancel || '❌ Cancel',
          callback_data: 'm:cancel',
        },
      ],
    ],
  });

  return 'reminded';
}

export function scheduleOutboundConfirmationTimer(
  opts: OutboundConfirmationTimerOptions
): void {
  if (!opts.workerCtx || typeof opts.workerCtx.waitUntil !== 'function') {
    return;
  }
  opts.workerCtx.waitUntil(
    runOutboundConfirmationTimer(opts).catch((err) => {
      console.error('[OutboundTimer] Error in confirmation timer:', err);
    })
  );
}
