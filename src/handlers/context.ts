/**
 * =============================================================================
 * Module: src/handlers/context.ts
 * Description: Shared request context and helpers for Telegram webhook handlers.
 * =============================================================================
 */

import { sendTelegramMessage, editMessageText } from '../telegram/api';
import type { SupportedLang, TranslationDict } from '../i18n';
import type { Env } from '../types';

export interface WebhookHandlerContext {
  env: Env;
  ctx?: any;
  botToken: string;
  adminChatId: string;
  dict: TranslationDict;
  currentLang: SupportedLang;
  baseForwardTarget: string;
  update?: any;
  message?: any;
  callbackQuery?: any;
  callbackId?: string;
  messageId?: number;
  editOrSend: (text: string, replyMarkup?: any) => Promise<void>;
}

export function createEditOrSend(
  botToken: string,
  adminChatId: string,
  messageId?: number
): (text: string, replyMarkup?: any) => Promise<void> {
  return async (text: string, replyMarkup?: any) => {
    if (messageId) {
      const ok = await editMessageText(botToken, adminChatId, messageId, text, replyMarkup);
      if (ok) return;
    }
    await sendTelegramMessage(botToken, adminChatId, text, replyMarkup);
  };
}

export function randomNonce(bytes: number = 4): string {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
}
