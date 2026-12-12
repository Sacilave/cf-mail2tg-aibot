/**
 * =============================================================================
 * Service: Cloudflare Email Routing to Telegram Bot & Gmail AI Gateway (cf-mail2tg-aibot)
 * Entrypoint: Thin HTTP/Telegram Webhook & Email Routing dispatcher + public
 *             barrel exports for tests.
 * =============================================================================
 */

import {
  sendTelegramMessage,
  EXPORT_TG_BRIDGE,
} from './telegram/api';
import { handleSetupRequest, timingSafeEqualStr } from './handlers/setup';
import { handleInboundEmail } from './handlers/email';
import {
  escapeHtml,
  extractCleanEmail,
  extractDomain,
  decodeQuotedPrintable,
  cleanHtmlToText,
  extractTextSnippet,
  formatBytes,
  checkAttachmentPolicy,
  DEFAULT_DANGEROUS_EXTENSIONS,
  DEFAULT_MARKETING_KEYWORDS,
  detectMarketingEmail,
} from './sanitizer';
import type { MarketingCheckResult } from './sanitizer';
import {
  classifyEmailWithMiniMax,
  sanitizeErrorMessage,
  extractVerificationCode,
  normalizeIntent,
  summarizeEmail,
  translateEmail,
  DEFAULT_AI_LIMITS,
  MAX_AI_LIMITS_PRESET,
  AI_LIMIT_BOUNDS,
} from './ai';
import type { MiniMaxClassifyResult, MiniMaxClassifyOptions } from './ai';
import {
  defaultEmailRateLimiter,
  EmailRateLimiter,
  DEFAULT_CONFIG,
} from './rate-limiter';
import {
  ALLOWED_TAGS,
  isValidTag,
  DEFAULT_PRESET_RULES,
  buildForwardEmail,
} from './config';
import type { RouteRule } from './config';
import {
  defaultEmailRouter,
  EmailRouter,
  resolveRoute,
  resolveRouteAsync,
  getCustomRule,
  addCustomRule,
  deleteCustomRule,
  listCustomRules,
  getMarketingKeywords,
  setMarketingKeywords,
  appendMarketingKeywords,
  resetMarketingKeywords,
  ensureLanguageKeywords,
  getCustomTags,
  getAllActiveTags,
  addCustomTag,
  deleteCustomTag,
  MARKETING_KEYWORDS_KV_KEY,
  getDynamicConfig,
  setDynamicConfig,
  deleteDynamicConfig,
  resolveEffectiveGmailAliasesEnabled,
  maskSecret,
  DYNAMIC_CONFIG_PREFIX,
  isValidEmail,
  getSetupSession,
  setSetupSession,
  clearSetupSession,
  SETUP_SESSION_KEY,
  getInteractiveSession,
  setInteractiveSession,
  clearInteractiveSession,
  getEffectiveAiLimits,
  resetAiLimits,
  saveEmailReplyMeta,
  getEmailReplyMeta,
  updateEmailReplyMeta,
  getEffectiveResendKey,
  getAvailableSenderList,
} from './router';
import {
  sendEmailViaResend,
  formatReplySubject,
  cleanHeaderValue,
} from './email-sender';
import type {
  Env,
  PersonaRoute,
  PersonaCategory,
  AllowedTag,
  CustomRouteRule,
  EmailRateLimitOptions,
  EmailRateLimitResult,
  RateLimiterConfig,
  ParsedEmailSummary,
  AttachmentPolicyResult,
  MarketingDetectionResult,
  EmailIntentTag,
  EmailIntentType,
  EmailReplyMeta,
} from './types';
import {
  getTranslation,
  resolveLanguage,
  normalizeLanguage,
  getLanguageKeyboard,
  getCommandsPayload,
  syncAllTelegramCommands,
  TELEGRAM_I18N_COMMAND_MAP,
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
} from './i18n';
import type { SupportedLang, TranslationDict } from './i18n';
import { resolveReplyKeyboardCommand } from './telegram/keyboards';
import {
  renderSizeAlertCard,
  renderRateLimitCard,
  renderAttachmentRejectCard,
  renderEmailCardHtml,
  renderEmailCardPlainText,
  getEmailReplyKeyboard,
  renderReplyPromptCard,
  renderReplySuccessCard,
  getComposeSenderKeyboard,
  getComposeConfirmKeyboard,
  getComposeCancelKeyboard,
  renderComposeSenderPromptCard,
  renderComposeCustomPrefixPromptCard,
  renderComposeToPromptCard,
  renderComposeSubjectPromptCard,
  renderComposeBodyPromptCard,
  renderComposeConfirmCard,
  renderComposeSuccessCard,
  renderComposeErrorCard,
  renderComposeNoApiKeyCard,
  renderEmailSummaryCard,
  renderEmailTranslationCard,
  renderEmailTranslationCards,
  renderFullEmailWebPage,
  renderGmailLocateCard,
  renderAiLimitsCard,
  getAiLimitsMenuKeyboard,
  getAiLimitPresetKeyboard,
} from './card-renderer';
import {
  handleExportCallback,
  handleExportCommand,
  handleExportInteractiveInput,
} from './export-handler';
import {
  handleInboxCallback,
  handleInboxInteractiveInput,
  handleRecentCommand,
} from './inbox-handler';
import { createEditOrSend, type WebhookHandlerContext } from './handlers/context';
import {
  handleWizardCallback,
  handleWizardCommand,
  handleWizardTextStep,
} from './handlers/wizard';
import {
  handleComposeCallback,
  handleComposeInteractiveInput,
  handleComposeCommand,
} from './handlers/compose';
import {
  handleReplyCallback,
  handleReplyInteractiveInput,
} from './handlers/reply';
import {
  handleSenderProfileCallback,
  handleSenderProfileInteractiveInput,
} from './handlers/sender-profile';
import {
  handleAiCallback,
  handleAiCommand,
  handleAiInteractiveInput,
} from './handlers/ai-settings';
import {
  handleAdminCallback,
  handleAdminInteractiveInput,
  handleAdminCommand,
} from './handlers/admin-commands';

// Export core functions and types for external test suites
export {
  renderSizeAlertCard,
  renderRateLimitCard,
  renderAttachmentRejectCard,
  renderEmailCardHtml,
  renderEmailCardPlainText,
  getEmailReplyKeyboard,
  renderReplyPromptCard,
  renderReplySuccessCard,
  getComposeSenderKeyboard,
  getComposeConfirmKeyboard,
  getComposeCancelKeyboard,
  renderComposeSenderPromptCard,
  renderComposeCustomPrefixPromptCard,
  renderComposeToPromptCard,
  renderComposeSubjectPromptCard,
  renderComposeBodyPromptCard,
  renderComposeConfirmCard,
  renderComposeSuccessCard,
  renderComposeErrorCard,
  renderComposeNoApiKeyCard,
  getAvailableSenderList,
  cleanHeaderValue,
  sendEmailViaResend,
  formatReplySubject,
  saveEmailReplyMeta,
  getEmailReplyMeta,
  updateEmailReplyMeta,
  summarizeEmail,
  translateEmail,
  renderEmailSummaryCard,
  renderEmailTranslationCard,
  renderEmailTranslationCards,
  renderFullEmailWebPage,
  renderGmailLocateCard,
  renderAiLimitsCard,
  getAiLimitsMenuKeyboard,
  getAiLimitPresetKeyboard,
  getEffectiveAiLimits,
  resetAiLimits,
  DEFAULT_AI_LIMITS,
  MAX_AI_LIMITS_PRESET,
  AI_LIMIT_BOUNDS,
  getEffectiveResendKey,
  escapeHtml,
  extractCleanEmail,
  extractDomain,
  decodeQuotedPrintable,
  cleanHtmlToText,
  extractTextSnippet,
  formatBytes,
  checkAttachmentPolicy,
  DEFAULT_DANGEROUS_EXTENSIONS,
  DEFAULT_MARKETING_KEYWORDS,
  detectMarketingEmail,
  defaultEmailRateLimiter,
  EmailRateLimiter,
  DEFAULT_CONFIG,
  defaultEmailRouter,
  EmailRouter,
  resolveRoute,
  resolveRouteAsync,
  buildForwardEmail,
  isValidTag,
  ALLOWED_TAGS,
  DEFAULT_PRESET_RULES,
  getCustomRule,
  addCustomRule,
  deleteCustomRule,
  listCustomRules,
  getMarketingKeywords,
  setMarketingKeywords,
  appendMarketingKeywords,
  resetMarketingKeywords,
  ensureLanguageKeywords,
  getCustomTags,
  getAllActiveTags,
  addCustomTag,
  deleteCustomTag,
  MARKETING_KEYWORDS_KV_KEY,
  getDynamicConfig,
  setDynamicConfig,
  deleteDynamicConfig,
  resolveEffectiveGmailAliasesEnabled,
  maskSecret,
  DYNAMIC_CONFIG_PREFIX,
  isValidEmail,
  getSetupSession,
  setSetupSession,
  clearSetupSession,
  SETUP_SESSION_KEY,
  getInteractiveSession,
  setInteractiveSession,
  clearInteractiveSession,
  classifyEmailWithMiniMax,
  sanitizeErrorMessage,
  extractVerificationCode,
  normalizeIntent,
  getTranslation,
  resolveLanguage,
  normalizeLanguage,
  getLanguageKeyboard,
  getCommandsPayload,
  syncAllTelegramCommands,
  TELEGRAM_I18N_COMMAND_MAP,
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
};

export type {
  SupportedLang,
  TranslationDict,
  Env,
  PersonaRoute,
  PersonaCategory,
  AllowedTag,
  CustomRouteRule,
  RouteRule,
  EmailRateLimitOptions,
  EmailRateLimitResult,
  RateLimiterConfig,
  ParsedEmailSummary,
  AttachmentPolicyResult,
  MarketingCheckResult,
  MarketingDetectionResult,
  MiniMaxClassifyResult,
  MiniMaxClassifyOptions,
  EmailIntentTag,
  EmailIntentType,
  EmailReplyMeta,
};

const MAX_WEBHOOK_BODY_BYTES = 262144; // 256 KB

export default {
  /**
   * HTTP Entrypoint: Telegram Webhook interactive management
   */
  async fetch(request: Request, env?: Env, ctx?: any): Promise<Response> {
    const url = new URL(request.url);
    const botToken = env?.TELEGRAM_BOT_TOKEN?.trim();
    const adminChatId = env?.TELEGRAM_ADMIN_CHAT_ID?.trim();
    const webhookSecret = env?.TELEGRAM_WEBHOOK_SECRET?.trim();
    const baseForwardTarget = env?.FORWARD_TO_EMAIL?.trim() || '';

    // Endpoint helper: One-click setup for Webhook & official Menu button commands (Fail-Closed)
    if ((url.pathname === '/setup-webhook' || url.pathname === '/setup-commands') && botToken) {
      return handleSetupRequest(request, url, env, botToken, webhookSecret);
    }

    // Permanently Decommissioned & Blocked: Public email viewing is rejected (Zero Public Exposure)
    if (url.pathname.startsWith('/view/')) {
      return new Response(
        '403 Forbidden: Public email viewing is permanently decommissioned for security. View emails securely inside Telegram.',
        {
          status: 403,
          headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'X-Content-Type-Options': 'nosniff',
          },
        }
      );
    }

    // Restrict direct HTTP requests (protect Workers quota from arbitrary crawlers)
    if (request.method !== 'POST') {
      return new Response('403 Forbidden: Direct HTTP access is restricted on cf-mail2tg-aibot gateway.', {
        status: 403,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }

    // Fail-Closed Webhook Secret authentication
    if (!webhookSecret) {
      return new Response('503 Service Unavailable: TELEGRAM_WEBHOOK_SECRET must be configured.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }

    const incomingSecret = request.headers.get('x-telegram-bot-api-secret-token');
    if (!incomingSecret || !(await timingSafeEqualStr(incomingSecret, webhookSecret))) {
      return new Response('401 Unauthorized: Invalid Telegram Webhook Secret Token', {
        status: 401,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }

    const contentLengthHeader = Number(request.headers.get('content-length') || 0);
    if (Number.isFinite(contentLengthHeader) && contentLengthHeader > MAX_WEBHOOK_BODY_BYTES) {
      return new Response('413 Payload Too Large', { status: 413 });
    }

    let update: any = null;
    try {
      const rawBody = await request.text();
      if (new TextEncoder().encode(rawBody).byteLength > MAX_WEBHOOK_BODY_BYTES) {
        return new Response('413 Payload Too Large', { status: 413 });
      }
      update = JSON.parse(rawBody);
    } catch {
      return new Response('Bad Request', { status: 400 });
    }

    if (!update || (!update.message && !update.callback_query)) {
      return new Response('403 Forbidden: Invalid Webhook Payload', { status: 403 });
    }

    if (!env || !botToken || !adminChatId) {
      return new Response('Worker environment unconfigured', { status: 500 });
    }

    // 1. Process inline button callbacks (private chat isolation)
    if (update.callback_query) {
      if (
        update.callback_query.inline_message_id ||
        update.callback_query.from?.is_bot === true ||
        (update.callback_query.message?.chat?.type &&
          update.callback_query.message.chat.type !== 'private') ||
        (update.callback_query.message?.chat?.id !== undefined &&
          String(update.callback_query.message.chat.id) !== adminChatId)
      ) {
        return new Response('OK', { status: 200 });
      }
      if (String(update.callback_query.from?.id) !== adminChatId) {
        return new Response('OK', { status: 200 });
      }

      const callbackId = update.callback_query.id;
      const callbackData = update.callback_query.data || '';
      const messageId = update.callback_query.message?.message_id;
      const cbLang = await resolveLanguage(
        env.MAIL_ROUTES_KV,
        env.DEFAULT_LANGUAGE,
        update.callback_query.from?.language_code
      );
      const cbDict = getTranslation(cbLang);

      const handlerCtx: WebhookHandlerContext = {
        env,
        ctx,
        botToken,
        adminChatId,
        dict: cbDict,
        currentLang: cbLang,
        baseForwardTarget,
        update,
        callbackQuery: update.callback_query,
        callbackId,
        messageId,
        editOrSend: createEditOrSend(botToken, adminChatId, messageId),
      };

      const exportReq = {
        env,
        ctx,
        botToken,
        adminChatId,
        dict: cbDict,
        fromId: update.callback_query.from?.id,
        chatId: update.callback_query.message?.chat?.id,
        chatType: update.callback_query.message?.chat?.type,
        messageId,
        callbackId,
        tg: EXPORT_TG_BRIDGE,
      };

      if (await handleComposeCallback(handlerCtx, callbackData)) return new Response('OK', { status: 200 });
      if (await handleReplyCallback(handlerCtx, callbackData)) return new Response('OK', { status: 200 });
      if (await handleSenderProfileCallback(handlerCtx, callbackData)) return new Response('OK', { status: 200 });
      if (await handleInboxCallback(exportReq, callbackData)) return new Response('OK', { status: 200 });
      if (await handleExportCallback(exportReq, callbackData)) return new Response('OK', { status: 200 });
      if (await handleAiCallback(handlerCtx, callbackData)) return new Response('OK', { status: 200 });
      if (await handleWizardCallback(handlerCtx, callbackData)) return new Response('OK', { status: 200 });
      if (await handleAdminCallback(handlerCtx, callbackData)) return new Response('OK', { status: 200 });

      return new Response('OK', { status: 200 });
    }

    // 2. Process text & media messages (Enforce strict private chat isolation)
    if (update.message) {
      if (
        update.message.from?.is_bot === true ||
        Boolean(update.message.sender_chat) ||
        (update.message.chat?.type && update.message.chat.type !== 'private') ||
        (update.message.chat?.id !== undefined && String(update.message.chat.id) !== adminChatId)
      ) {
        return new Response('OK', { status: 200 });
      }

      if (String(update.message.from?.id) !== adminChatId) {
        return new Response('OK', { status: 200 });
      }

      const rawText = (update.message.text || '').trim();
      const isReply = Boolean(update.message.reply_to_message);
      const replyText = update.message.reply_to_message?.text || '';

      const quickCommand = !rawText.startsWith('/') ? resolveReplyKeyboardCommand(rawText) : null;
      const isCommand = rawText.startsWith('/') || Boolean(quickCommand);
      const text = quickCommand ? quickCommand : rawText.startsWith('/') ? rawText.slice(1).trim() : rawText;
      const parts = text.split(/\s+/).filter(Boolean);
      const command = (parts[0] || '').toLowerCase();

      if (quickCommand && env?.MAIL_ROUTES_KV) {
        await clearSetupSession(env.MAIL_ROUTES_KV);
        await clearInteractiveSession(env.MAIL_ROUTES_KV);
      }

      const userTgLang = update.message.from?.language_code;
      const currentLang = await resolveLanguage(env?.MAIL_ROUTES_KV, env?.DEFAULT_LANGUAGE, userTgLang);
      const dict = getTranslation(currentLang);

      const stripHtml = (s: string) => s.replace(/<[^>]+>/g, '').trim();
      const wlTitlePlain = stripHtml(dict.whitelistCommand?.title || '');
      const kwTitlePlain = stripHtml(dict.keywordsCommand.title);

      const isWhitelistReply =
        isReply &&
        ((wlTitlePlain && replyText.includes(wlTitlePlain)) ||
          replyText.includes('白名单') ||
          replyText.includes('Whitelist'));

      const isKeywordReply =
        isReply &&
        ((kwTitlePlain && replyText.includes(kwTitlePlain)) ||
          replyText.includes('垃圾拦截') ||
          replyText.includes('营销推广拦截关键词') ||
          replyText.includes('营销关键词') ||
          replyText.includes('Marketing') ||
          replyText.includes('Spam') ||
          replyText.includes('キーワード') ||
          replyText.includes('стоп-слов') ||
          replyText.includes('Schlüsselwörter'));

      const handlerCtx: WebhookHandlerContext = {
        env,
        ctx,
        botToken,
        adminChatId,
        dict,
        currentLang,
        baseForwardTarget,
        update,
        message: update.message,
        editOrSend: createEditOrSend(botToken, adminChatId),
      };

      // Early session-lifecycle commands
      if (command === 'lang' || command === 'language') {
        await handleAdminCommand(handlerCtx, { command, parts, rawText, isWhitelistReply, isKeywordReply });
        return new Response('OK', { status: 200 });
      }
      if (await handleWizardCommand(handlerCtx, command)) {
        return new Response('OK', { status: 200 });
      }
      if (await handleAiCommand(handlerCtx, command, parts)) {
        return new Response('OK', { status: 200 });
      }

      // Exit active setup wizard or interactive session gracefully when entering another slash command
      if (isCommand && env?.MAIL_ROUTES_KV) {
        const activeStep = await getSetupSession(env.MAIL_ROUTES_KV);
        if (activeStep !== null) {
          await clearSetupSession(env.MAIL_ROUTES_KV);
        }
        const activeSession = await getInteractiveSession(env.MAIL_ROUTES_KV);
        if (activeSession !== null) {
          await clearInteractiveSession(env.MAIL_ROUTES_KV);
        }
      }

      // Interactive sessions & setup wizard text steps
      if (!isCommand && !isKeywordReply && env?.MAIL_ROUTES_KV) {
        const interactiveSession = await getInteractiveSession(env.MAIL_ROUTES_KV);
        if (interactiveSession) {
          const exportReq = {
            env,
            ctx,
            botToken,
            adminChatId,
            dict,
            fromId: update.message.from?.id,
            chatId: update.message.chat?.id,
            chatType: update.message.chat?.type,
            tg: EXPORT_TG_BRIDGE,
          };

          if (await handleAiInteractiveInput(handlerCtx, interactiveSession, rawText)) return new Response('OK', { status: 200 });
          if (await handleAdminInteractiveInput(handlerCtx, interactiveSession, rawText)) return new Response('OK', { status: 200 });
          if (await handleSenderProfileInteractiveInput(handlerCtx, interactiveSession, rawText)) return new Response('OK', { status: 200 });
          if (await handleReplyInteractiveInput(handlerCtx, interactiveSession, rawText)) return new Response('OK', { status: 200 });
          if (await handleComposeInteractiveInput(handlerCtx, interactiveSession, rawText)) return new Response('OK', { status: 200 });
          if (await handleExportInteractiveInput(exportReq, interactiveSession.type, rawText)) return new Response('OK', { status: 200 });
          if (await handleInboxInteractiveInput(exportReq, interactiveSession.type, rawText)) return new Response('OK', { status: 200 });
        }

        if (await handleWizardTextStep(handlerCtx, rawText)) {
          return new Response('OK', { status: 200 });
        }
      }

      const exportReq = {
        env,
        ctx,
        botToken,
        adminChatId,
        dict,
        fromId: update.message.from?.id,
        chatId: update.message.chat?.id,
        chatType: update.message.chat?.type,
        tg: EXPORT_TG_BRIDGE,
      };

      if (command === 'recent' || command === 'inbox') {
        await handleRecentCommand(exportReq, parts.slice(1));
        return new Response('OK', { status: 200 });
      }
      if (command === 'export') {
        await handleExportCommand(exportReq, parts.slice(1));
        return new Response('OK', { status: 200 });
      }
      if (await handleComposeCommand(handlerCtx, command, rawText)) {
        return new Response('OK', { status: 200 });
      }
      if (await handleAdminCommand(handlerCtx, { command, parts, rawText, isWhitelistReply, isKeywordReply })) {
        return new Response('OK', { status: 200 });
      }

      if (rawText && !isCommand) {
        const common = dict.common || getTranslation(currentLang).common!;
        await sendTelegramMessage(
          botToken,
          adminChatId,
          common.idleTextPrompt,
          {
            inline_keyboard: [
              [
                { text: common.btnNewEmail, callback_data: 'comp:start' },
                { text: dict.startCommand.btnOpenMenu, callback_data: 'm:main' },
              ],
            ],
          }
        );
      }

      return new Response('OK', { status: 200 });
    }

    return new Response('OK', { status: 200 });
  },

  /**
   * Cloudflare Email Routing Entrypoint
   */
  async email(message: any, env: Env, ctx: any): Promise<void> {
    return handleInboundEmail(message, env, ctx);
  },
};
