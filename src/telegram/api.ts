/**
 * =============================================================================
 * Module: src/telegram/api.ts
 * Description: Telegram Bot API client helpers with 429 circuit-breaker and
 *              HTTP 400 HTML fallback protection.
 * =============================================================================
 */

import type { ExportTgBridge } from '../export-handler';

let telegramCircuitBreakerUntil = 0;

export function isTelegramCircuitBreakerOpen(now: number = Date.now()): boolean {
  return now < telegramCircuitBreakerUntil;
}

export function triggerTelegramCircuitBreaker(durationMs: number = 30000): void {
  telegramCircuitBreakerUntil = Date.now() + durationMs;
}

export async function sendTelegramMessageWithId(
  botToken: string,
  chatId: string | number,
  text: string,
  replyMarkup?: any,
  disableNotification?: boolean
): Promise<{ ok: boolean; messageId?: number }> {
  if (isTelegramCircuitBreakerOpen()) {
    console.warn('[Telegram] Circuit breaker active, skipping sendMessage.');
    return { ok: false };
  }

  const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
  const body: any = {
    chat_id: chatId,
    text,
    parse_mode: 'HTML',
  };
  if (replyMarkup) {
    body.reply_markup = replyMarkup;
  }
  if (disableNotification) {
    body.disable_notification = true;
  }
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15000),
    });
    if (res.ok) {
      const data: any = await res.json().catch(() => null);
      const messageId = typeof data?.result?.message_id === 'number' ? data.result.message_id : undefined;
      return { ok: true, messageId };
    }

    if (res.status === 429) {
      triggerTelegramCircuitBreaker(30000);
      console.error('[Telegram] sendMessage returned HTTP 429. Activated 30s circuit breaker.');
      return { ok: false };
    }

    if (res.status !== 400) {
      return { ok: false };
    }

    // Robust Auto-Fallback: Only on HTTP 400 HTML entity parse errors, strip HTML tags and retry once
    const plainText = text
      .replace(/<[^>]+>/g, '')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&');
    const fallbackBody: any = {
      chat_id: chatId,
      text: plainText,
    };
    if (replyMarkup) fallbackBody.reply_markup = replyMarkup;
    if (disableNotification) fallbackBody.disable_notification = true;

    const retryRes = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fallbackBody),
      signal: AbortSignal.timeout(15000),
    });
    if (!retryRes.ok) return { ok: false };
    const retryData: any = await retryRes.json().catch(() => null);
    const messageId = typeof retryData?.result?.message_id === 'number' ? retryData.result.message_id : undefined;
    return { ok: true, messageId };
  } catch (err) {
    console.error('[Telegram] sendTelegramMessage failed:', err);
    return { ok: false };
  }
}

export async function sendTelegramMessage(
  botToken: string,
  chatId: string | number,
  text: string,
  replyMarkup?: any,
  disableNotification?: boolean
): Promise<boolean> {
  const res = await sendTelegramMessageWithId(botToken, chatId, text, replyMarkup, disableNotification);
  return res.ok;
}

export async function answerCallbackQuery(
  botToken: string,
  callbackQueryId: string,
  text?: string
): Promise<boolean> {
  const url = `https://api.telegram.org/bot${botToken}/answerCallbackQuery`;
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ callback_query_id: callbackQueryId, text }),
      signal: AbortSignal.timeout(10000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function editMessageText(
  botToken: string,
  chatId: string | number,
  messageId: number,
  text: string,
  replyMarkup?: any
): Promise<boolean> {
  if (isTelegramCircuitBreakerOpen()) {
    console.warn('[Telegram] Circuit breaker active, skipping editMessageText.');
    return false;
  }

  const url = `https://api.telegram.org/bot${botToken}/editMessageText`;
  try {
    const payload: any = {
      chat_id: chatId,
      message_id: messageId,
      text,
      parse_mode: 'HTML',
    };
    if (replyMarkup) {
      payload.reply_markup = replyMarkup;
    }
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000),
    });
    if (res.ok) return true;

    if (res.status === 429) {
      triggerTelegramCircuitBreaker(30000);
      console.error('[Telegram] editMessageText returned HTTP 429. Activated 30s circuit breaker.');
      return false;
    }

    if (res.status !== 400) {
      return false;
    }

    const errText = await res.text().catch(() => '');
    if (errText.includes('message is not modified')) {
      return true;
    }

    const plainText = text
      .replace(/<[^>]+>/g, '')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&');
    const fallbackPayload: any = {
      chat_id: chatId,
      message_id: messageId,
      text: plainText,
    };
    if (replyMarkup) fallbackPayload.reply_markup = replyMarkup;

    const retryRes = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fallbackPayload),
      signal: AbortSignal.timeout(15000),
    });
    return retryRes.ok;
  } catch {
    return false;
  }
}

export async function sendTelegramDocument(
  botToken: string,
  chatId: string | number,
  fileContent: string | Uint8Array,
  fileName: string,
  mimeType: string = 'text/html; charset=utf-8',
  caption?: string,
  replyMarkup?: any
): Promise<boolean> {
  if (isTelegramCircuitBreakerOpen()) {
    console.warn('[Telegram] Circuit breaker active, skipping sendDocument.');
    return false;
  }

  const url = `https://api.telegram.org/bot${botToken}/sendDocument`;
  try {
    const formData = new FormData();
    formData.append('chat_id', String(chatId));
    const blob = new Blob([fileContent], { type: mimeType });
    formData.append('document', blob, fileName);
    if (caption) {
      formData.append('caption', caption);
      formData.append('parse_mode', 'HTML');
    }
    if (replyMarkup) {
      formData.append(
        'reply_markup',
        typeof replyMarkup === 'string' ? replyMarkup : JSON.stringify(replyMarkup)
      );
    }
    const res = await fetch(url, {
      method: 'POST',
      body: formData,
      signal: AbortSignal.timeout(30000),
    });
    if (!res.ok) {
      if (res.status === 429) {
        triggerTelegramCircuitBreaker(30000);
        console.error('[Telegram] sendDocument returned HTTP 429. Activated 30s circuit breaker.');
      }
      return false;
    }
    return true;
  } catch (err) {
    console.error('[Telegram] sendTelegramDocument failed:', err);
    return false;
  }
}

export async function deleteTelegramMessage(
  botToken: string,
  chatId: string | number,
  messageId: number
): Promise<boolean> {
  const url = `https://api.telegram.org/bot${botToken}/deleteMessage`;
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, message_id: messageId }),
      signal: AbortSignal.timeout(10000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export const EXPORT_TG_BRIDGE: ExportTgBridge = {
  sendMessage: sendTelegramMessage,
  editMessage: editMessageText,
  answerCallback: answerCallbackQuery,
  sendDocument: sendTelegramDocument,
};
