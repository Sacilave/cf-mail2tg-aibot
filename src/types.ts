/**
 * =============================================================================
 * cf-mail2tg-aibot Interface & Type Definitions
 * =============================================================================
 */

export interface Env {
  TELEGRAM_BOT_TOKEN: string;
  TELEGRAM_ADMIN_CHAT_ID: string;
  /** Secret token to authenticate Telegram Webhook requests (X-Telegram-Bot-Api-Secret-Token) */
  TELEGRAM_WEBHOOK_SECRET?: string;
  FORWARD_TO_EMAIL?: string;
  ENABLE_GMAIL_ALIASES?: string | boolean;
  /** Whether to block all attachments (SMTP 550 reject) */
  BLOCK_ALL_ATTACHMENTS?: string | boolean;
  /** Set to 'false' to stop pushing inbound attachments to Telegram (default: on) */
  FORWARD_ATTACHMENTS_TO_TG?: string | boolean;
  /** Set to 'false' to disable outbound attachments in /send and quick reply (default: on) */
  ALLOW_OUTBOUND_ATTACHMENTS?: string | boolean;
  /** Maximum email raw size in bytes (default 5MB = 5242880) */
  MAX_EMAIL_SIZE_BYTES?: string | number;
  /** Comma-separated dangerous file extensions to block */
  BLOCKED_ATTACHMENT_EXTENSIONS?: string;
  /** Cloudflare Workers KV namespace binding */
  MAIL_ROUTES_KV?: any;
  /** Cloudflare D1 database binding for persistent email archive & export */
  DB?: D1Database;
  /** Logical partition key inside shared D1 table (default: 'cf-mail2tg-aibot') */
  DB_PARTITION?: string;
  /** Maximum body snippet length for card display (default 1500) */
  MAX_SNIPPET_LENGTH?: string | number;
  /** Telegram marketing email policy: 'silent' (no ring/vibrate) | 'mute' (suppress TG push) */
  MARKETING_TG_POLICY?: 'silent' | 'mute';
  /** Cloudflare Workers AI binding (env.AI) */
  AI?: any;
  /** Active AI Provider: 'workers-ai' | 'deepseek' | 'groq' | 'openai' | 'gemini' | 'claude' | 'openrouter' | 'minimax' | 'custom' */
  AI_PROVIDER?: string;
  /** Universal AI API Key */
  AI_API_KEY?: string;
  /** Custom model identifier */
  AI_MODEL?: string;
  /** Custom Base URL for OpenAI-compatible or reverse proxy */
  AI_BASE_URL?: string;
  /** AI request timeout in milliseconds (default: 120000 = 120s) */
  AI_TIMEOUT_MS?: string | number;
  /** Maximum email body characters passed to AI summary/translation (default: 50000) */
  AI_MAX_CONTEXT_CHARS?: string | number;
  /** Maximum output tokens for AI summary/translation (default: 8192) */
  AI_MAX_OUTPUT_TOKENS?: string | number;
  /** Provider-specific API keys for auto-detection */
  DEEPSEEK_API_KEY?: string;
  OPENAI_API_KEY?: string;
  GROQ_API_KEY?: string;
  GEMINI_API_KEY?: string;
  ANTHROPIC_API_KEY?: string;
  OPENROUTER_API_KEY?: string;
  /** MiniMax API Key for LLM classification (backward compatibility) */
  MINIMAX_API_KEY?: string;
  /** MiniMax Group ID (optional) */
  MINIMAX_GROUP_ID?: string;
  /** MiniMax Model (optional, default: MiniMax-M3.1-Flash) */
  MINIMAX_MODEL?: string;
  /** MiniMax Custom API Endpoint (optional) */
  MINIMAX_API_URL?: string;
  /** Default display language: 'zh-CN' | 'en-US' | 'zh-TW' | 'ja-JP' | 'ko-KR' | 'pt-BR' | 'ru-RU' | 'es-ES' | 'fr-FR' | 'de-DE' */
  DEFAULT_LANGUAGE?: string;
  /** Resend API Key for sending outbound email replies */
  RESEND_API_KEY?: string;
  /** Primary outbound email domain (default: example.com) */
  EMAIL_DOMAIN?: string;
}

export interface MarketingDetectionResult {
  isMarketing: boolean;
  reason?: string;
  matchedKeyword?: string;
  matchedHeader?: string;
}

/** Standardized two-character intent labels */
export type EmailIntentTag = '验证' | '营销' | '告警' | '账单' | '工作' | '日常' | '通知';

export type EmailIntentType =
  | 'verification'
  | 'marketing'
  | 'security'
  | 'billing'
  | 'work'
  | 'personal'
  | 'notification';

export interface EmailIntentResult {
  intent: EmailIntentTag;
  type: EmailIntentType;
  reason?: string;
  code?: string;
  isMarketing: boolean;
  model?: string;
  error?: string;
}

export const ALLOWED_TAGS = [
  '个人',
  '客服',
  '商务',
  '付费产品',
  '免费产品',
  '通用',
] as const;

export type AllowedTag = (typeof ALLOWED_TAGS)[number];

export interface CustomRouteRule {
  prefix: string;
  tag: AllowedTag | string;
  forwardEmail: string;
  createdAt?: number;
}

export type PersonaCategory = 'personal' | 'commercial' | 'generic';

export interface PersonaRoute {
  category: PersonaCategory;
  /** Tag display string */
  tag: string;
  /** Forwarding email target */
  forwardEmail: string;
  /** Product/rule name */
  productName: string;
  /** Whether dynamically configured via KV */
  isCustom?: boolean;
  /** Product dedicated Telegram Chat ID (optional) */
  chatId?: string;
  /** Product dedicated Telegram Topic / Message Thread ID (optional) */
  messageThreadId?: number;
}

export interface EmailRateLimitOptions {
  from: string;
  to?: string;
  isSpfPass?: boolean;
  isDkimPass?: boolean;
  now?: number;
}

export interface EmailRateLimitResult {
  allowed: boolean;
  reason?: string;
  senderCount?: number;
  domainCount?: number;
  globalCount?: number;
  shouldNotifySuppression?: boolean;
}

export interface RateLimiterConfig {
  maxPerSenderPerMinute: number;
  maxPerDomainPerMinute: number;
  maxGlobalPerMinute: number;
  maxSuspiciousPerMinute: number;
  windowMs: number;
  maxMapEntries: number;
}

export interface ParsedEmailSummary {
  from: string;
  cleanReplyEmail: string;
  to: string;
  targetDomain: string;
  subject: string;
  snippet: string;
  attachmentsSummary: string;
  authBadge: string;
  isSpfPass: boolean;
  isDkimPass: boolean;
}

export interface AttachmentPolicyResult {
  allowed: boolean;
  reason?: string;
  smtpRejectCode?: number;
  detectedAttachments?: string[];
}

export interface EmailAttachmentPreview {
  filename: string;
  mimeType: string;
  size: number;
  /** Safe data:image/...;base64,... URI for standalone offline HTML preview */
  dataUri?: string;
  /** True when this attachment was already embedded inline inside bodyHtml via cid: */
  inlined?: boolean;
}

/** Short metadata stored in KV to enable 1-click email replies, AI actions, and viewing from Telegram */
export interface EmailReplyMeta {
  id: string;
  /** Original sender email (client address to reply to) */
  from: string;
  /** Routing inbox address (persona address to send from, e.g. support@example.com) */
  to: string;
  /** Original email subject */
  subject: string;
  /** Original RFC Message-ID header for In-Reply-To and References threading */
  messageId?: string;
  /** Timestamp when stored */
  createdAt: number;
  /** Plain text body for copy and AI actions */
  bodyText?: string;
  /** HTML body for full original web viewer */
  bodyHtml?: string;
  /** Attachment metadata and safe inline data URIs for offline HTML viewer */
  attachments?: EmailAttachmentPreview[];
  /** Cached AI summary */
  aiSummary?: string;
  /** Cached AI translation */
  aiTranslation?: string;
  /** Cached AI translated subject */
  aiTranslatedSubject?: string;
}

export type EmailDirection = 'inbound' | 'outbound';
export type ForwardStatus = 'forwarded' | 'failed' | 'none';

/** Persistent email archive record stored in Cloudflare D1 */
export interface EmailArchiveRecord {
  id: string;
  partitionKey?: string;
  direction: EmailDirection;
  createdAt: number;
  fromAddr: string;
  fromRaw: string;
  fromDomain: string;
  toAddr: string;
  routePrefix: string;
  routeTag: string;
  productName: string;
  intent: EmailIntentTag | string;
  isMarketing: boolean;
  spfPass: boolean;
  dkimPass: boolean;
  forwardStatus: ForwardStatus;
  forwardedTo?: string;
  subject: string;
  snippet: string;
  bodyText: string;
  aiSummary?: string | null;
  aiTranslation?: string | null;
  messageId?: string | null;
}

export type ExportFormat = 'csv' | 'json' | 'markdown' | 'all';
export type ExportScope = 'full' | 'metadata' | 'preview';
export type ExportTimePreset = 'all' | 'today' | '7d' | '30d' | '90d' | 'custom';
export type ExportMarketingFilter = 'all' | 'non_marketing' | 'marketing_only';
export type ExportAuthFilter = 'all' | 'verified' | 'unverified';
export type ExportForwardFilter = 'all' | 'forwarded' | 'failed' | 'none';
export type ExportDirectionFilter = 'all' | 'inbound' | 'outbound';

export interface InboxSessionState {
  partitionKey?: string;
  timePreset: ExportTimePreset;
  customStartMs?: number;
  customEndMs?: number;
  routes: string[];
  intents: EmailIntentTag[];
  direction: ExportDirectionFilter;
  marketing: ExportMarketingFilter;
  auth: ExportAuthFilter;
  senderOrDomain?: string;
  keyword?: string;
  pageSize: 6 | 10 | 15;
  /** Keyset cursors per page index: cursorStack[0] is null (page 0), cursorStack[1] is cursor for page 1, etc. */
  cursorStack: Array<ExportCursor | null>;
  currentPage: number;
  /** Ordered archive IDs currently displayed on currentPage so buttons can use compact `ib:o:<idx>` */
  pageIds: string[];
  /** Cached candidate sender emails for `ib:sd:<idx>` quick-pick buttons */
  senderSuggestions?: string[];
}

export interface ExportFilterOptions {
  partitionKey?: string;
  timePreset: ExportTimePreset;
  customStartMs?: number;
  customEndMs?: number;
  routes: string[];
  intents: EmailIntentTag[];
  marketing: ExportMarketingFilter;
  auth: ExportAuthFilter;
  forwardStatus: ExportForwardFilter;
  direction: ExportDirectionFilter;
  senderOrDomain?: string;
  keyword?: string;
  format: ExportFormat;
  scope: ExportScope;
}

export interface ExportCursor {
  createdAt: number;
  id: string;
}

export interface ExportStatsResult {
  totalCount: number;
  estimatedBytes: number;
}

/** Per-route or global outbound sender identity & signature preset */
export interface SenderProfile {
  /** Route prefix (e.g. 'service', 'support') or '__default__' */
  id: string;
  /** RFC 5322 Display Name (e.g. "Alice" or "Acme Support") */
  displayName?: string;
  /** Optional Reply-To email address */
  replyTo?: string;
  /** Optional default BCC email address(es), comma-separated */
  defaultBcc?: string;
  /** Optional greeting / salutation line (e.g. "您好，") */
  greeting?: string;
  /** Sign-off closing phrase (e.g. "Best regards," / "祝好，") */
  closing?: string;
  /** Sign-off person / team name (falls back to displayName if omitted) */
  signOffName?: string;
  /** Role, title, or product/team name (e.g. "Founder @ Acme") */
  titleOrOrg?: string;
  /** Contact info or website URL (e.g. "https://example.com") */
  contactInfo?: string;
  /** Optional bottom disclaimer / footer note */
  footerNote?: string;
  updatedAt?: number;
}

/** Per-message toggle state controlling which parts of SenderProfile are included */
export interface OutboundIncludePrefs {
  includeDisplayName: boolean;
  includeSignature: boolean;
  includeFooter: boolean;
  includeGreeting: boolean;
  includeReplyTo: boolean;
  includeBcc: boolean;
}

export type SenderProfileField =
  | 'displayName'
  | 'signature'
  | 'titleOrOrg'
  | 'contactInfo'
  | 'footerNote'
  | 'greeting'
  | 'headers';

/** Outbound email confirmation mode: manual (with timeout reminder) or countdown auto-send */
export type OutboundSendMode = 'manual' | 'auto_countdown';

