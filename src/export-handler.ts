/**
 * =============================================================================
 * Module: src/export-handler.ts
 * Description: Telegram-native secure email export controller.
 *              Enforces Fail-Closed Webhook Secret verification, strict private
 *              admin chat isolation, KV concurrency locks, and chunked delivery.
 * =============================================================================
 */

import {
  createDefaultExportFilter,
  getDistinctArchiveRoutes,
  getExportStats,
  resolveDbPartition,
} from './db';
import {
  describeExportFilters,
  streamExportFiles,
} from './exporter';
import {
  acquireExportLock,
  clearInteractiveSession,
  DEFAULT_PRESET_RULES,
  getExportFilterState,
  getInteractiveSession,
  listCustomRules,
  releaseExportLock,
  renewExportLock,
  setExportFilterState,
  setInteractiveSession,
} from './router';
import {
  getExportAllConfirmKeyboard,
  getExportAttrKeyboard,
  getExportFormatKeyboard,
  getExportIntentKeyboard,
  getExportPanelKeyboard,
  getExportRouteKeyboard,
  getExportTimeKeyboard,
  renderExportPanelHtml,
} from './card-renderer';
import { escapeHtml, formatBytes } from './sanitizer';
import type { TranslationDict } from './i18n';
import type {
  EmailIntentTag,
  Env,
  ExportCursor,
  ExportFilterOptions,
  ExportFormat,
  ExportTimePreset,
} from './types';

const EXPORT_RESUME_KEY = 'session:export_resume';
export const VALID_INTENTS: ReadonlySet<string> = new Set<EmailIntentTag>([
  '验证',
  '营销',
  '告警',
  '账单',
  '工作',
  '日常',
  '通知',
]);
export const VALID_TIME_PRESETS: ReadonlySet<string> = new Set<ExportTimePreset>([
  'all',
  'today',
  '7d',
  '30d',
  '90d',
]);
const VALID_FORMATS: ReadonlySet<string> = new Set<ExportFormat>([
  'csv',
  'json',
  'markdown',
  'all',
]);

export interface ExportTgBridge {
  sendMessage: (
    botToken: string,
    chatId: string | number,
    text: string,
    replyMarkup?: any
  ) => Promise<boolean>;
  editMessage: (
    botToken: string,
    chatId: string | number,
    messageId: number,
    text: string,
    replyMarkup?: any
  ) => Promise<boolean>;
  answerCallback: (
    botToken: string,
    callbackQueryId: string,
    text?: string
  ) => Promise<boolean>;
  sendDocument: (
    botToken: string,
    chatId: string | number,
    fileContent: string | Uint8Array,
    fileName: string,
    mimeType?: string,
    caption?: string,
    replyMarkup?: any
  ) => Promise<boolean>;
}

export interface ExportRequestContext {
  env: Env;
  ctx?: any;
  botToken: string;
  adminChatId: string;
  dict: TranslationDict;
  fromId?: string | number;
  chatId?: string | number;
  chatType?: string;
  messageId?: number;
  callbackId?: string;
  tg: ExportTgBridge;
}

export interface ExportSecurityCheck {
  allowed: boolean;
  silent: boolean;
  reason?: 'unauthorized' | 'non_private_chat' | 'missing_webhook_secret';
}

/**
 * Strict Fail-Closed security verification for all export operations.
 * 1. Rejects non-admin users or non-private chats silently.
 * 2. Requires TELEGRAM_WEBHOOK_SECRET to be configured (Fail-Closed).
 */
export function checkExportSecurity(params: {
  env: Env;
  adminChatId: string;
  fromId?: string | number;
  chatId?: string | number;
  chatType?: string;
}): ExportSecurityCheck {
  const fromStr = String(params.fromId ?? '').trim();
  const chatStr = String(params.chatId ?? '').trim();
  const adminStr = String(params.adminChatId ?? '').trim();

  if (!adminStr || fromStr !== adminStr || chatStr !== adminStr) {
    return { allowed: false, silent: true, reason: 'unauthorized' };
  }

  if (params.chatType !== 'private') {
    return { allowed: false, silent: true, reason: 'non_private_chat' };
  }

  const webhookSecret = params.env?.TELEGRAM_WEBHOOK_SECRET?.trim();
  if (!webhookSecret) {
    return { allowed: false, silent: false, reason: 'missing_webhook_secret' };
  }

  return { allowed: true, silent: false };
}

/**
 * Parse custom UTC date range input:
 * Supports "YYYY-MM-DD" or "YYYY-MM-DD ~ YYYY-MM-DD" (also "至" / "to" / space).
 */
export function parseCustomDateInput(
  raw: string,
  dict?: TranslationDict
): { ok: true; startMs: number; endMs: number } | { ok: false; error: string } {
  const ep = dict?.exportPanel;
  const cleaned = raw.trim();
  const matches = cleaned.match(/\d{4}-\d{2}-\d{2}/g);
  if (!matches || matches.length === 0 || matches.length > 2) {
    return {
      ok: false,
      error: ep?.errDateFormat || 'Invalid date format. Please use <code>YYYY-MM-DD</code> or <code>YYYY-MM-DD ~ YYYY-MM-DD</code>.',
    };
  }

  const parseUtcDate = (isoDate: string): number | null => {
    const [y, m, d] = isoDate.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d, 0, 0, 0, 0));
    if (
      dt.getUTCFullYear() !== y ||
      dt.getUTCMonth() !== m - 1 ||
      dt.getUTCDate() !== d
    ) {
      return null;
    }
    return dt.getTime();
  };

  const startMs = parseUtcDate(matches[0]);
  const endDayStartMs = parseUtcDate(matches[matches.length - 1]);
  if (startMs === null || endDayStartMs === null) {
    return { ok: false, error: ep?.errCalendarDate || 'Invalid calendar date. Please check month and day.' };
  }

  const endMs = endDayStartMs + 86_400_000 - 1;
  if (startMs > endMs) {
    return { ok: false, error: ep?.errDateOrder || 'Start date cannot be later than end date.' };
  }

  return { ok: true, startMs, endMs };
}

export async function loadAvailableRoutes(
  env: Env
): Promise<Array<{ prefix: string; tag: string; count?: number }>> {
  const map = new Map<string, { prefix: string; tag: string; count?: number }>();

  const dbRoutes = await getDistinctArchiveRoutes(env.DB, 20, env.DB_PARTITION);
  for (const r of dbRoutes) {
    const key = r.prefix.toLowerCase();
    if (key) map.set(key, { prefix: key, tag: r.tag, count: r.count });
  }

  const customRules = await listCustomRules(env.MAIL_ROUTES_KV);
  for (const r of customRules) {
    const key = r.prefix.toLowerCase();
    if (key && !map.has(key)) {
      map.set(key, { prefix: key, tag: r.tag });
    }
  }

  for (const preset of DEFAULT_PRESET_RULES) {
    const key = (preset.aliasTag || '').toLowerCase();
    if (key && !map.has(key)) {
      map.set(key, { prefix: key, tag: preset.tag });
    }
  }

  return Array.from(map.values());
}

/**
 * Render and send/edit the main Export Control Panel card.
 */
export async function showExportPanel(
  req: ExportRequestContext,
  mode: 'send' | 'edit' = 'send',
  overrideFilter?: ExportFilterOptions
): Promise<void> {
  const sec = checkExportSecurity(req);
  if (!sec.allowed && sec.silent) return;

  const filter =
    overrideFilter ||
    (await getExportFilterState(req.env.MAIL_ROUTES_KV, req.env.DB_PARTITION));
  const stats = req.env.DB
    ? await getExportStats(req.env.DB, filter)
    : { totalCount: 0, estimatedBytes: 0 };

  const html = renderExportPanelHtml({
    dict: req.dict,
    filter,
    stats,
    dbReady: Boolean(req.env.DB),
    securityReady: sec.allowed,
  });

  const replyMarkup = {
    inline_keyboard: getExportPanelKeyboard(filter, stats, req.dict),
  };

  if (mode === 'edit' && req.messageId) {
    const ok = await req.tg.editMessage(
      req.botToken,
      req.adminChatId,
      req.messageId,
      html,
      replyMarkup
    );
    if (ok) return;
  }

  await req.tg.sendMessage(req.botToken, req.adminChatId, html, replyMarkup);
}

/**
 * Execute locked, security-verified, chunked export and deliver files into Telegram private chat.
 */
export async function executeSecureExport(
  req: ExportRequestContext,
  filter: ExportFilterOptions,
  startCursor?: ExportCursor,
  resumeKeyToClear?: string
): Promise<void> {
  const ep = req.dict.exportPanel!;
  const sec = checkExportSecurity(req);
  if (!sec.allowed) {
    if (!sec.silent && sec.reason === 'missing_webhook_secret') {
      await req.tg.sendMessage(
        req.botToken,
        req.adminChatId,
        ep.errSecurityBlocked
      );
    }
    return;
  }

  if (!req.env.DB) {
    await req.tg.sendMessage(
      req.botToken,
      req.adminChatId,
      ep.errDbNotReady
    );
    return;
  }

  const lock = await acquireExportLock(req.env.MAIL_ROUTES_KV);
  if (!lock.acquired) {
    const msg =
      lock.reason === 'busy'
        ? ep.errLocked(lock.waitSeconds || 10)
        : ep.errCooldown(lock.waitSeconds || 5);
    await req.tg.sendMessage(req.botToken, req.adminChatId, msg);
    return;
  }

  if (resumeKeyToClear && req.env.MAIL_ROUTES_KV?.delete) {
    try {
      await req.env.MAIL_ROUTES_KV.delete(resumeKeyToClear);
    } catch {}
  }

  const effectiveFilter: ExportFilterOptions = {
    ...filter,
    partitionKey: resolveDbPartition(req.env.DB_PARTITION),
  };

  const startedAt = Date.now();
  try {
    const filterSummary = describeExportFilters(effectiveFilter);
    const captionSummary =
      filterSummary.length > 160 ? `${filterSummary.slice(0, 157)}...` : filterSummary;
    const auditSummary =
      filterSummary.length > 300 ? `${filterSummary.slice(0, 297)}...` : filterSummary;
    let deliveryFailures = 0;

    const result = await streamExportFiles(
      req.env.DB,
      effectiveFilter,
      async (file) => {
        const caption = [
          ep.docTitle(file.partIndex),
          ep.docMeta(file.format.toUpperCase(), file.recordCount, escapeHtml(formatBytes(file.byteLength))),
          ep.docFilter(escapeHtml(captionSummary)),
        ].join('\n');

        const sent = await req.tg.sendDocument(
          req.botToken,
          req.adminChatId,
          file.content,
          file.fileName,
          file.mimeType,
          caption
        );
        if (!sent) {
          deliveryFailures += 1;
        }
      },
      {
        startCursor,
        onChunkComplete: async () => {
          await renewExportLock(req.env.MAIL_ROUTES_KV, lock.ownerToken);
        },
      }
    );

    if (result.totalExported === 0) {
      await req.tg.sendMessage(
        req.botToken,
        req.adminChatId,
        ep.emptyMatched,
        {
          inline_keyboard: [[{ text: ep.btnReturnPanel, callback_data: 'exp:panel' }]],
        }
      );
      return;
    }

    const elapsedMs = Math.max(1, Date.now() - startedAt);
    const resumeRows: Array<Array<{ text: string; callback_data: string }>> = [];

    if (result.truncated && result.nextCursor && req.env.MAIL_ROUTES_KV) {
      try {
        await req.env.MAIL_ROUTES_KV.put(
          EXPORT_RESUME_KEY,
          JSON.stringify({ filter: effectiveFilter, cursor: result.nextCursor }),
          { expirationTtl: 1800 }
        );
        resumeRows.push([
          { text: ep.btnResumeExport, callback_data: 'exp:resume' },
        ]);
      } catch {}
    }

    resumeRows.push([{ text: ep.btnReturnPanel, callback_data: 'exp:panel' }]);

    const statusIcon = deliveryFailures > 0 ? '⚠️' : '✅';
    const auditLines = [
      ep.receiptTitle(statusIcon),
      '━━━━━━━━━━━━━━━━━━',
      ep.receiptCount(result.totalExported),
      ep.receiptFiles(result.totalFilesSent, result.totalParts),
      ep.receiptFilter(escapeHtml(auditSummary)),
      ep.receiptElapsed(elapsedMs),
      deliveryFailures > 0
        ? ep.receiptWarn(deliveryFailures)
        : ep.receiptSafe,
    ];

    if (result.truncated) {
      auditLines.push('', ep.receiptResumeTip);
    }

    await req.tg.sendMessage(req.botToken, req.adminChatId, auditLines.join('\n'), {
      inline_keyboard: resumeRows,
    });
  } finally {
    await releaseExportLock(req.env.MAIL_ROUTES_KV, lock.ownerToken);
  }
}

/**
 * Handle /export slash command (and optional quick args like `/export 7d json`).
 */
export async function handleExportCommand(
  req: ExportRequestContext,
  args: string[]
): Promise<void> {
  const sec = checkExportSecurity(req);
  if (!sec.allowed) {
    if (!sec.silent && sec.reason === 'missing_webhook_secret') {
      await showExportPanel(req, 'send');
    }
    return;
  }

  if (args.length === 0) {
    await showExportPanel(req, 'send');
    return;
  }

  // Quick command shortcut: /export <all|today|7d|30d|90d> [csv|json|md|markdown|all]
  const timeArg = (args[0] || '').toLowerCase();
  const fmtArgRaw = (args[1] || 'csv').toLowerCase();
  const fmtArg = fmtArgRaw === 'md' ? 'markdown' : fmtArgRaw;

  const ep = req.dict.exportPanel!;
  if (!VALID_TIME_PRESETS.has(timeArg) || !VALID_FORMATS.has(fmtArg)) {
    await req.tg.sendMessage(
      req.botToken,
      req.adminChatId,
      ep.quickUsageHint
    );
    await showExportPanel(req, 'send');
    return;
  }

  const quickFilter: ExportFilterOptions = {
    ...createDefaultExportFilter(req.env.DB_PARTITION),
    timePreset: timeArg as ExportTimePreset,
    format: fmtArg as ExportFormat,
  };

  await req.tg.sendMessage(
    req.botToken,
    req.adminChatId,
    ep.quickStarting(escapeHtml(timeArg), escapeHtml(fmtArg))
  );

  const runTask = executeSecureExport(req, quickFilter);
  if (req.ctx?.waitUntil) {
    req.ctx.waitUntil(runTask);
  } else {
    await runTask;
  }
}

/**
 * Handle all `m:export` and `exp:*` inline keyboard callbacks.
 */
async function clearStaleExportInputSession(kv: any): Promise<void> {
  try {
    const sess = await getInteractiveSession(kv);
    if (sess && typeof sess.type === 'string' && sess.type.startsWith('export_')) {
      await clearInteractiveSession(kv);
    }
  } catch {}
}

export async function handleExportCallback(
  req: ExportRequestContext,
  callbackData: string
): Promise<boolean> {
  if (callbackData !== 'm:export' && !callbackData.startsWith('exp:')) {
    return false;
  }

  const ep = req.dict.exportPanel!;
  const sec = checkExportSecurity(req);
  if (!sec.allowed) {
    if (!sec.silent && sec.reason === 'missing_webhook_secret') {
      if (req.callbackId) {
        await req.tg.answerCallback(req.botToken, req.callbackId, ep.toastSecurityLocked);
      }
      await showExportPanel(req, req.messageId ? 'edit' : 'send');
    }
    return true;
  }

  const cbId = req.callbackId || '';
  const kv = req.env.MAIL_ROUTES_KV;

  if (callbackData === 'm:export' || callbackData === 'exp:panel') {
    await clearStaleExportInputSession(kv);
    await req.tg.answerCallback(req.botToken, cbId);
    await showExportPanel(req, req.messageId ? 'edit' : 'send');
    return true;
  }

  if (callbackData === 'exp:reset') {
    await clearStaleExportInputSession(kv);
    const clean = createDefaultExportFilter(req.env.DB_PARTITION);
    await setExportFilterState(kv, clean);
    await req.tg.answerCallback(req.botToken, cbId, ep.toastReset);
    await showExportPanel(req, 'edit', clean);
    return true;
  }

  if (callbackData === 'exp:toggle:scope') {
    const filter = await getExportFilterState(kv, req.env.DB_PARTITION);
    filter.scope = filter.scope === 'full' ? 'metadata' : 'full';
    await setExportFilterState(kv, filter);
    await req.tg.answerCallback(
      req.botToken,
      cbId,
      filter.scope === 'metadata' ? ep.toastScopeMetadata : ep.toastScopeFull
    );
    await showExportPanel(req, 'edit', filter);
    return true;
  }

  // --- Sub-menu: Time Range ---
  if (callbackData === 'exp:menu:time') {
    const filter = await getExportFilterState(kv, req.env.DB_PARTITION);
    await req.tg.answerCallback(req.botToken, cbId);
    if (req.messageId) {
      await req.tg.editMessage(
        req.botToken,
        req.adminChatId,
        req.messageId,
        ep.subMenuTimePrompt,
        { inline_keyboard: getExportTimeKeyboard(filter.timePreset, { dict: req.dict }) }
      );
    }
    return true;
  }

  if (callbackData.startsWith('exp:time:')) {
    const preset = callbackData.slice('exp:time:'.length);
    if (!VALID_TIME_PRESETS.has(preset)) {
      await req.tg.answerCallback(req.botToken, cbId, ep.toastInvalidTime);
      return true;
    }
    const filter = await getExportFilterState(kv, req.env.DB_PARTITION);
    filter.timePreset = preset as ExportTimePreset;
    filter.customStartMs = undefined;
    filter.customEndMs = undefined;
    await setExportFilterState(kv, filter);
    await req.tg.answerCallback(req.botToken, cbId, ep.toastTimeUpdated);
    await showExportPanel(req, 'edit', filter);
    return true;
  }

  // --- Sub-menu: Routes ---
  if (callbackData === 'exp:menu:route') {
    const filter = await getExportFilterState(kv, req.env.DB_PARTITION);
    const routes = await loadAvailableRoutes(req.env);
    await req.tg.answerCallback(req.botToken, cbId);
    if (req.messageId) {
      await req.tg.editMessage(
        req.botToken,
        req.adminChatId,
        req.messageId,
        ep.subMenuRoutePrompt,
        { inline_keyboard: getExportRouteKeyboard(filter.routes, routes, { dict: req.dict }) }
      );
    }
    return true;
  }

  if (callbackData.startsWith('exp:rt:')) {
    const prefix = callbackData.slice('exp:rt:'.length).trim().toLowerCase();
    const filter = await getExportFilterState(kv, req.env.DB_PARTITION);
    const idx = filter.routes.findIndex((r) => r.toLowerCase() === prefix);
    if (idx >= 0) {
      filter.routes.splice(idx, 1);
    } else if (prefix && filter.routes.length < 30) {
      filter.routes.push(prefix);
    }
    await setExportFilterState(kv, filter);
    const routes = await loadAvailableRoutes(req.env);
    await req.tg.answerCallback(req.botToken, cbId);
    if (req.messageId) {
      await req.tg.editMessage(
        req.botToken,
        req.adminChatId,
        req.messageId,
        ep.subMenuRoutePrompt,
        { inline_keyboard: getExportRouteKeyboard(filter.routes, routes, { dict: req.dict }) }
      );
    }
    return true;
  }

  if (callbackData === 'exp:rt_clear') {
    const filter = await getExportFilterState(kv, req.env.DB_PARTITION);
    filter.routes = [];
    await setExportFilterState(kv, filter);
    const routes = await loadAvailableRoutes(req.env);
    await req.tg.answerCallback(req.botToken, cbId, ep.toastRouteCleared);
    if (req.messageId) {
      await req.tg.editMessage(
        req.botToken,
        req.adminChatId,
        req.messageId,
        ep.subMenuRoutePrompt,
        { inline_keyboard: getExportRouteKeyboard(filter.routes, routes, { dict: req.dict }) }
      );
    }
    return true;
  }

  // --- Sub-menu: AI Intents ---
  if (callbackData === 'exp:menu:intent') {
    const filter = await getExportFilterState(kv, req.env.DB_PARTITION);
    await req.tg.answerCallback(req.botToken, cbId);
    if (req.messageId) {
      await req.tg.editMessage(
        req.botToken,
        req.adminChatId,
        req.messageId,
        ep.subMenuIntentPrompt,
        { inline_keyboard: getExportIntentKeyboard(filter.intents, { dict: req.dict }) }
      );
    }
    return true;
  }

  if (callbackData.startsWith('exp:it:')) {
    const tag = callbackData.slice('exp:it:'.length).trim();
    if (!VALID_INTENTS.has(tag)) {
      await req.tg.answerCallback(req.botToken, cbId, ep.toastInvalidIntent);
      return true;
    }
    const filter = await getExportFilterState(kv, req.env.DB_PARTITION);
    const idx = filter.intents.indexOf(tag as EmailIntentTag);
    if (idx >= 0) {
      filter.intents.splice(idx, 1);
    } else {
      filter.intents.push(tag as EmailIntentTag);
    }
    await setExportFilterState(kv, filter);
    await req.tg.answerCallback(req.botToken, cbId);
    if (req.messageId) {
      await req.tg.editMessage(
        req.botToken,
        req.adminChatId,
        req.messageId,
        ep.subMenuIntentPrompt,
        { inline_keyboard: getExportIntentKeyboard(filter.intents, { dict: req.dict }) }
      );
    }
    return true;
  }

  if (callbackData === 'exp:it_clear') {
    const filter = await getExportFilterState(kv, req.env.DB_PARTITION);
    filter.intents = [];
    await setExportFilterState(kv, filter);
    await req.tg.answerCallback(req.botToken, cbId, ep.toastIntentCleared);
    if (req.messageId) {
      await req.tg.editMessage(
        req.botToken,
        req.adminChatId,
        req.messageId,
        ep.subMenuIntentPrompt,
        { inline_keyboard: getExportIntentKeyboard(filter.intents, { dict: req.dict }) }
      );
    }
    return true;
  }

  // --- Sub-menu: Attributes (Marketing / Auth / Forward / Direction) ---
  if (callbackData === 'exp:menu:attr' || callbackData.startsWith('exp:cy:')) {
    const filter = await getExportFilterState(kv, req.env.DB_PARTITION);
    if (callbackData === 'exp:cy:mkt') {
      const order: ExportFilterOptions['marketing'][] = ['all', 'non_marketing', 'marketing_only'];
      filter.marketing = order[(order.indexOf(filter.marketing) + 1) % order.length];
      await setExportFilterState(kv, filter);
    } else if (callbackData === 'exp:cy:auth') {
      const order: ExportFilterOptions['auth'][] = ['all', 'verified', 'unverified'];
      filter.auth = order[(order.indexOf(filter.auth) + 1) % order.length];
      await setExportFilterState(kv, filter);
    } else if (callbackData === 'exp:cy:fwd') {
      const order: ExportFilterOptions['forwardStatus'][] = ['all', 'forwarded', 'failed', 'none'];
      filter.forwardStatus = order[(order.indexOf(filter.forwardStatus) + 1) % order.length];
      await setExportFilterState(kv, filter);
    } else if (callbackData === 'exp:cy:dir') {
      const order: ExportFilterOptions['direction'][] = ['all', 'inbound', 'outbound'];
      filter.direction = order[(order.indexOf(filter.direction) + 1) % order.length];
      await setExportFilterState(kv, filter);
    }

    await req.tg.answerCallback(req.botToken, cbId);
    if (req.messageId) {
      await req.tg.editMessage(
        req.botToken,
        req.adminChatId,
        req.messageId,
        ep.subMenuAttrPrompt,
        { inline_keyboard: getExportAttrKeyboard(filter, { dict: req.dict }) }
      );
    }
    return true;
  }

  // --- Sub-menu: Format ---
  if (callbackData === 'exp:menu:fmt') {
    const filter = await getExportFilterState(kv, req.env.DB_PARTITION);
    await req.tg.answerCallback(req.botToken, cbId);
    if (req.messageId) {
      await req.tg.editMessage(
        req.botToken,
        req.adminChatId,
        req.messageId,
        ep.subMenuFmtPrompt,
        { inline_keyboard: getExportFormatKeyboard(filter.format, req.dict) }
      );
    }
    return true;
  }

  if (callbackData.startsWith('exp:fmt:')) {
    const fmt = callbackData.slice('exp:fmt:'.length);
    if (!VALID_FORMATS.has(fmt)) {
      await req.tg.answerCallback(req.botToken, cbId, ep.toastInvalidFmt);
      return true;
    }
    const filter = await getExportFilterState(kv, req.env.DB_PARTITION);
    filter.format = fmt as ExportFormat;
    await setExportFilterState(kv, filter);
    await req.tg.answerCallback(req.botToken, cbId, ep.toastFmtSelected(fmt.toUpperCase()));
    await showExportPanel(req, 'edit', filter);
    return true;
  }

  // --- Text Input Prompts (Custom Date / Sender / Keyword / Route) ---
  if (
    callbackData === 'exp:in:date' ||
    callbackData === 'exp:in:sender' ||
    callbackData === 'exp:in:kw' ||
    callbackData === 'exp:in:route'
  ) {
    if (!kv) {
      await req.tg.answerCallback(req.botToken, cbId, ep.toastKvSessionNeeded);
      return true;
    }

    const typeMap = {
      'exp:in:date': 'export_custom_date',
      'exp:in:sender': 'export_sender_input',
      'exp:in:kw': 'export_keyword_input',
      'exp:in:route': 'export_route_input',
    } as const;

    const promptMap = {
      'exp:in:date': ep.inputPromptDate,
      'exp:in:sender': ep.inputPromptSender,
      'exp:in:kw': ep.inputPromptKeyword,
      'exp:in:route': ep.inputPromptRoute,
    } as const;

    await setInteractiveSession(kv, {
      type: typeMap[callbackData],
      createdAt: Date.now(),
    });
    await req.tg.answerCallback(req.botToken, cbId);
    await req.tg.sendMessage(req.botToken, req.adminChatId, promptMap[callbackData], {
      force_reply: true,
      selective: true,
      inline_keyboard: [[{ text: ep.btnCancelInput, callback_data: 'exp:panel' }]],
    });
    return true;
  }

  // --- Full Export Confirmation & Execution ---
  if (callbackData === 'exp:all_confirm') {
    const stats = req.env.DB
      ? await getExportStats(req.env.DB, createDefaultExportFilter(req.env.DB_PARTITION))
      : { totalCount: 0, estimatedBytes: 0 };
    await req.tg.answerCallback(req.botToken, cbId);
    if (req.messageId) {
      await req.tg.editMessage(
        req.botToken,
        req.adminChatId,
        req.messageId,
        ep.allConfirmPrompt(stats.totalCount.toLocaleString('en-US'), escapeHtml(formatBytes(stats.estimatedBytes))),
        { inline_keyboard: getExportAllConfirmKeyboard(req.dict) }
      );
    }
    return true;
  }

  if (callbackData.startsWith('exp:all:')) {
    const fmt = callbackData.slice('exp:all:'.length);
    if (!VALID_FORMATS.has(fmt)) {
      await req.tg.answerCallback(req.botToken, cbId, ep.toastInvalidFmt);
      return true;
    }
    await req.tg.answerCallback(req.botToken, cbId, ep.toastStartingAll);
    const fullFilter: ExportFilterOptions = {
      ...createDefaultExportFilter(req.env.DB_PARTITION),
      format: fmt as ExportFormat,
    };
    const runTask = executeSecureExport(req, fullFilter);
    if (req.ctx?.waitUntil) {
      req.ctx.waitUntil(runTask);
    } else {
      await runTask;
    }
    return true;
  }

  if (callbackData === 'exp:run') {
    const filter = await getExportFilterState(kv, req.env.DB_PARTITION);
    await req.tg.answerCallback(req.botToken, cbId, ep.toastStartingRun);
    const runTask = executeSecureExport(req, filter);
    if (req.ctx?.waitUntil) {
      req.ctx.waitUntil(runTask);
    } else {
      await runTask;
    }
    return true;
  }

  if (callbackData === 'exp:resume') {
    if (!kv) {
      await req.tg.answerCallback(req.botToken, cbId, ep.toastKvUnavailable);
      return true;
    }
    try {
      const raw = await kv.get(EXPORT_RESUME_KEY);
      if (!raw) {
        await req.tg.answerCallback(req.botToken, cbId, ep.toastResumeExpired);
        return true;
      }
      const parsed = JSON.parse(raw) as { filter: ExportFilterOptions; cursor: ExportCursor };
      await req.tg.answerCallback(req.botToken, cbId, ep.toastResuming);
      const runTask = executeSecureExport(req, parsed.filter, parsed.cursor, EXPORT_RESUME_KEY);
      if (req.ctx?.waitUntil) {
        req.ctx.waitUntil(runTask);
      } else {
        await runTask;
      }
    } catch {
      await req.tg.answerCallback(req.botToken, cbId, ep.toastResumeReadError);
    }
    return true;
  }

  return false;
}

/**
 * Handle interactive text inputs for export wizard filter fields.
 */
export async function handleExportInteractiveInput(
  req: ExportRequestContext,
  sessionType: string,
  rawText: string
): Promise<boolean> {
  if (
    sessionType !== 'export_custom_date' &&
    sessionType !== 'export_sender_input' &&
    sessionType !== 'export_keyword_input' &&
    sessionType !== 'export_route_input'
  ) {
    return false;
  }

  const sec = checkExportSecurity(req);
  if (!sec.allowed) return true;

  const kv = req.env.MAIL_ROUTES_KV;
  const trimmed = rawText.trim();
  const isClear = trimmed.toLowerCase() === 'clear' || trimmed === '清空';
  const filter = await getExportFilterState(kv, req.env.DB_PARTITION);

  if (sessionType === 'export_custom_date') {
    if (isClear) {
      filter.timePreset = 'all';
      filter.customStartMs = undefined;
      filter.customEndMs = undefined;
    } else {
      const parsed = parseCustomDateInput(trimmed, req.dict);
      if (!parsed.ok) {
        await req.tg.sendMessage(req.botToken, req.adminChatId, `❌ ${parsed.error}`);
        return true;
      }
      filter.timePreset = 'custom';
      filter.customStartMs = parsed.startMs;
      filter.customEndMs = parsed.endMs;
    }
  } else if (sessionType === 'export_sender_input') {
    filter.senderOrDomain = isClear ? undefined : trimmed.slice(0, 300);
  } else if (sessionType === 'export_keyword_input') {
    filter.keyword = isClear ? undefined : trimmed.slice(0, 100);
  } else if (sessionType === 'export_route_input') {
    if (isClear) {
      filter.routes = [];
    } else {
      filter.routes = trimmed
        .split(/[\s,;，；]+/)
        .map((r) => r.trim().toLowerCase())
        .filter((r) => r.length > 0 && r.length <= 120)
        .slice(0, 30);
    }
  }

  await clearInteractiveSession(kv);
  await setExportFilterState(kv, filter);
  await showExportPanel(req, 'send', filter);
  return true;
}
