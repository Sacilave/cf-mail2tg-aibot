/**
 * =============================================================================
 * Module: src/inbox-handler.ts
 * Description: Telegram-native Recent Mail & Archive Index Browser controller.
 *              Reuses D1 parameterized query engine, KV reply-meta hydration,
 *              shared filter sub-menus, and inbound email card renderer.
 * =============================================================================
 */

import {
  createDefaultExportFilter,
  getEmailArchiveById,
  getExportStats,
  getRecentInboundSendersFromDb,
  getTopInboundSendersFromDb,
  queryEmailsBatch,
  resolveDbPartition,
} from './db';
import {
  checkExportSecurity,
  loadAvailableRoutes,
  parseCustomDateInput,
  showExportPanel,
  VALID_INTENTS,
  VALID_TIME_PRESETS,
  type ExportRequestContext,
} from './export-handler';
import {
  clearInteractiveSession,
  createDefaultInboxSessionState,
  ensureEmailReplyMetaFromArchive,
  getInboxSessionState,
  getInteractiveSession,
  getRecentInboundSenders,
  setExportFilterState,
  setInboxSessionState,
  setInteractiveSession,
} from './router';
import {
  formatInboxTime,
  getEmailReplyKeyboard,
  getExportAttrKeyboard,
  getExportIntentKeyboard,
  getExportRouteKeyboard,
  getExportTimeKeyboard,
  getInboxFilterPanelKeyboard,
  getInboxListKeyboard,
  getInboxSenderKeyboard,
  renderEmailCardHtml,
  renderInboxFilterPanelHtml,
  renderInboxListCardHtml,
  resolveAuthBadge,
  type RenderEmailCardOptions,
  type SenderCandidateItem,
  type SharedFilterMenuOptions,
} from './card-renderer';
import { extractVerificationCode } from './ai';
import { escapeHtml, formatBytes } from './sanitizer';
import type {
  EmailArchiveRecord,
  EmailIntentTag,
  ExportFilterOptions,
  ExportTimePreset,
  InboxSessionState,
} from './types';

function buildInboxFilter(state: InboxSessionState): ExportFilterOptions {
  return {
    ...createDefaultExportFilter(state.partitionKey),
    timePreset: state.timePreset,
    customStartMs: state.customStartMs,
    customEndMs: state.customEndMs,
    routes: state.routes || [],
    intents: state.intents || [],
    direction: state.direction,
    marketing: state.marketing,
    auth: state.auth || 'all',
    senderOrDomain: state.senderOrDomain,
    keyword: state.keyword,
    scope: 'preview',
  };
}

function getInboxSubMenuOptions(req: ExportRequestContext): SharedFilterMenuOptions {
  return {
    prefix: 'ib',
    backCb: 'ib:flt',
    backLabel: req.dict.inbox?.btnBackFilter || req.dict.exportPanel?.btnBackPanel || '⬅️ Back',
    dict: req.dict,
  };
}

async function clearStaleInboxInputSession(kv: any): Promise<void> {
  try {
    const sess = await getInteractiveSession(kv);
    if (sess && typeof sess.type === 'string' && sess.type.startsWith('inbox_')) {
      await clearInteractiveSession(kv);
    }
  } catch {}
}

async function loadSenderCandidates(
  req: ExportRequestContext
): Promise<SenderCandidateItem[]> {
  const [kvRecent, dbRecent, dbTop] = await Promise.all([
    getRecentInboundSenders(req.env.MAIL_ROUTES_KV),
    getRecentInboundSendersFromDb(req.env.DB, req.env.DB_PARTITION, 4),
    getTopInboundSendersFromDb(req.env.DB, req.env.DB_PARTITION, 6),
  ]);

  const seen = new Set<string>();
  const result: SenderCandidateItem[] = [];

  for (const raw of [...kvRecent, ...dbRecent]) {
    const email = raw.trim().toLowerCase();
    if (!email || seen.has(email)) continue;
    seen.add(email);
    result.push({ email, source: 'recent' });
    if (result.length >= 4) break;
  }

  for (const item of dbTop) {
    const email = item.email.trim().toLowerCase();
    if (!email || seen.has(email)) continue;
    seen.add(email);
    result.push({ email, source: 'top', count: item.count });
    if (result.length >= 9) break;
  }

  return result;
}

async function renderSenderSubMenu(
  req: ExportRequestContext,
  state: InboxSessionState
): Promise<void> {
  const candidates = await loadSenderCandidates(req);
  state.senderSuggestions = candidates.map((c) => c.email);
  await setInboxSessionState(req.env.MAIL_ROUTES_KV, state);

  const ib = req.dict.inbox;
  const prompt = ib?.subMenuSenderPrompt || '';
  const emptyNote =
    candidates.length === 0 && ib?.noSenderSuggestions
      ? `\n\n<i>${ib.noSenderSuggestions}</i>`
      : '';

  if (req.messageId) {
    await req.tg.editMessage(
      req.botToken,
      req.adminChatId,
      req.messageId,
      `${prompt}${emptyNote}`,
      {
        inline_keyboard: getInboxSenderKeyboard(
          req.dict,
          state.senderOrDomain,
          candidates
        ),
      }
    );
  }
}

function resetPagination(state: InboxSessionState): void {
  state.currentPage = 0;
  state.cursorStack = [null];
}

async function renderAndDeliverInbox(
  req: ExportRequestContext,
  state: InboxSessionState,
  mode: 'send' | 'edit'
): Promise<void> {
  const dbReady = Boolean(req.env.DB);
  let rows: EmailArchiveRecord[] = [];
  let hasMore = false;
  let totalCount = 0;

  if (dbReady) {
    const filter = buildInboxFilter(state);
    const cursor = state.cursorStack[state.currentPage] ?? undefined;
    const [batch, stats] = await Promise.all([
      queryEmailsBatch(req.env.DB, filter, { cursor, limit: state.pageSize }),
      getExportStats(req.env.DB, filter),
    ]);
    rows = batch.rows;
    hasMore = batch.hasMore;
    totalCount = stats.totalCount;

    const nextStack = state.cursorStack.slice(0, state.currentPage + 1);
    if (hasMore && batch.nextCursor) {
      nextStack.push(batch.nextCursor);
    }
    state.cursorStack = nextStack;
    state.pageIds = rows.map((r) => r.id);
  } else {
    state.pageIds = [];
  }

  await setInboxSessionState(req.env.MAIL_ROUTES_KV, state);

  const html = renderInboxListCardHtml({
    dict: req.dict,
    state,
    rows,
    totalCount,
    dbReady,
  });

  const replyMarkup = {
    inline_keyboard: getInboxListKeyboard({
      dict: req.dict,
      state,
      rows,
      hasMore,
    }),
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

async function showInboxFilterPanel(
  req: ExportRequestContext,
  state: InboxSessionState,
  mode: 'send' | 'edit'
): Promise<void> {
  const totalCount = req.env.DB
    ? (await getExportStats(req.env.DB, buildInboxFilter(state))).totalCount
    : 0;

  const html = renderInboxFilterPanelHtml({
    dict: req.dict,
    state,
    totalCount,
  });
  const replyMarkup = {
    inline_keyboard: getInboxFilterPanelKeyboard(req.dict, state, totalCount),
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
 * Build RenderEmailCardOptions from a D1 EmailArchiveRecord so historical replay
 * renders the exact same card layout as real-time inbound notifications.
 */
export function buildCardOptionsFromArchive(options: {
  record: EmailArchiveRecord;
  dict: ExportRequestContext['dict'];
  env: ExportRequestContext['env'];
  attachmentsSummary?: string;
}): RenderEmailCardOptions {
  const { record, dict, env, attachmentsSummary } = options;
  const normalizedIntent = record.intent === '业务' ? '工作' : record.intent;
  const intentTag: EmailIntentTag = VALID_INTENTS.has(normalizedIntent)
    ? (normalizedIntent as EmailIntentTag)
    : '日常';

  const toAddr = record.toAddr || '';
  const targetName = record.routePrefix || toAddr.split('@')[0] || 'mail';
  const targetDomain = toAddr.split('@')[1] || env.EMAIL_DOMAIN || 'example.com';
  const maxSnippetLen = Number(env.MAX_SNIPPET_LENGTH) || 1500;
  const snippet = record.snippet || record.bodyText.slice(0, maxSnippetLen);
  const extractedCode = extractVerificationCode(`${record.subject}\n${snippet}`);
  const timeStr = formatInboxTime(record.createdAt);

  const aiBadge = dict.inbox?.replayArchiveBadge
    ? dict.inbox.replayArchiveBadge(escapeHtml(timeStr))
    : `🕰️ <b>${escapeHtml(dict.attachments?.archiveTag || 'Archive')}:</b> <code>${escapeHtml(timeStr)}</code>`;

  const forwardSuccess = record.forwardStatus === 'forwarded';
  const actualForwardedTo = record.forwardedTo || '';
  const baseForwardTarget = actualForwardedTo || env.FORWARD_TO_EMAIL || '';

  return {
    dict,
    intentTag,
    targetName,
    extractedCode,
    routeTag: record.routeTag || '通用',
    targetDomain,
    to: toAddr,
    from: record.fromRaw || record.fromAddr,
    cleanReplyEmail: record.fromAddr,
    authBadge: resolveAuthBadge(dict, record.spfPass, record.dkimPass),
    aiBadge,
    subject: record.subject,
    attachmentsSummary,
    snippet,
    forwardSuccess,
    baseForwardTarget,
    actualForwardedTo,
    forwardError: record.forwardStatus === 'failed' ? (dict.common?.unknownError || 'Forward failed') : null,
  };
}

/**
 * Fetch an archived email by ID, hydrate KV context if expired, and send its full notification card.
 */
export async function replayArchivedEmailCard(
  req: ExportRequestContext,
  archiveId: string
): Promise<boolean> {
  const sec = checkExportSecurity(req);
  if (!sec.allowed) return false;

  const record = await getEmailArchiveById(req.env.DB, archiveId, req.env.DB_PARTITION);
  if (!record) {
    if (req.callbackId) {
      await req.tg.answerCallback(
        req.botToken,
        req.callbackId,
        req.dict.inbox?.toastNotFound || req.dict.common?.contextExpired || 'Not found'
      );
    }
    return false;
  }

  const meta = await ensureEmailReplyMetaFromArchive(req.env.MAIL_ROUTES_KV, record);
  let attachmentsSummary: string | undefined;
  if (meta.attachments && meta.attachments.length > 0) {
    const names = meta.attachments
      .slice(0, 3)
      .map((a) => `${a.filename} (${formatBytes(a.size)})`);
    const extra =
      meta.attachments.length > 3
        ? req.dict.emailCard.attachmentsUnit(meta.attachments.length)
        : '';
    attachmentsSummary = names.join('、') + extra;
  }

  const cardOptions = buildCardOptionsFromArchive({
    record,
    dict: req.dict,
    env: req.env,
    attachmentsSummary,
  });
  const cardHtml = renderEmailCardHtml(cardOptions);
  const replyMarkup = {
    inline_keyboard: getEmailReplyKeyboard(req.dict, record.id),
  };

  if (req.callbackId) {
    await req.tg.answerCallback(
      req.botToken,
      req.callbackId,
      req.dict.inbox?.toastSentCard || '📨'
    );
  }

  await req.tg.sendMessage(req.botToken, req.adminChatId, cardHtml, replyMarkup);
  return true;
}

/**
 * Handle /recent command (supports quick filter args like `/recent 10 to:support from:@github.com kw:code`).
 */
export async function handleRecentCommand(
  req: ExportRequestContext,
  args: string[] = []
): Promise<void> {
  const sec = checkExportSecurity(req);
  if (!sec.allowed) return;

  const state = createDefaultInboxSessionState(req.env.DB_PARTITION);
  for (const rawArg of args) {
    const trimmed = rawArg.trim();
    const arg = trimmed.toLowerCase();
    if (arg === '15') state.pageSize = 15;
    else if (arg === '10') state.pageSize = 10;
    else if (arg === '6' || arg === '5') state.pageSize = 6;
    else if (arg === 'today' || arg === '7d' || arg === '30d' || arg === '90d') state.timePreset = arg;
    else if (arg === 'all') state.direction = 'all';
    else if (arg === 'inbound') state.direction = 'inbound';
    else if (arg === 'outbound') state.direction = 'outbound';
    else if (arg === 'nomkt' || arg === 'clean') state.marketing = 'non_marketing';
    else if (arg === 'mkt' || arg === 'promo') state.marketing = 'marketing_only';
    else if (arg === 'verified') state.auth = 'verified';
    else if (arg.startsWith('to:') && arg.length > 3) {
      state.routes = arg
        .slice(3)
        .split(/[,;]+/)
        .map((r) => r.trim())
        .filter((r) => r.length > 0 && r.length <= 120)
        .slice(0, 30);
    } else if (arg.startsWith('from:') && trimmed.length > 5) {
      state.senderOrDomain = trimmed.slice(5).slice(0, 300);
    } else if (arg.startsWith('kw:') && trimmed.length > 3) {
      state.keyword = trimmed.slice(3).slice(0, 100);
    } else if (arg.startsWith('tag:') && trimmed.length > 4) {
      const tag = trimmed.slice(4).trim();
      if (VALID_INTENTS.has(tag)) {
        state.intents = [tag as EmailIntentTag];
      }
    }
  }

  await renderAndDeliverInbox(req, state, 'send');
}

/**
 * Handle `m:inbox` and all `ib:*` inline keyboard callbacks.
 */
export async function handleInboxCallback(
  req: ExportRequestContext,
  callbackData: string
): Promise<boolean> {
  if (callbackData !== 'm:inbox' && !callbackData.startsWith('ib:')) {
    return false;
  }

  const sec = checkExportSecurity(req);
  if (!sec.allowed) return true;

  const cbId = req.callbackId || '';
  const kv = req.env.MAIL_ROUTES_KV;
  const ib = req.dict.inbox;

  if (callbackData === 'm:inbox') {
    await clearStaleInboxInputSession(kv);
    await req.tg.answerCallback(req.botToken, cbId);
    const fresh = createDefaultInboxSessionState(req.env.DB_PARTITION);
    await renderAndDeliverInbox(req, fresh, req.messageId ? 'edit' : 'send');
    return true;
  }

  const state = await getInboxSessionState(kv, req.env.DB_PARTITION);

  if (callbackData.startsWith('ib:o:')) {
    const idx = parseInt(callbackData.slice('ib:o:'.length), 10);
    const targetId = Number.isInteger(idx) && idx >= 0 ? state.pageIds[idx] : undefined;
    if (!targetId) {
      await req.tg.answerCallback(
        req.botToken,
        cbId,
        ib?.toastSessionExpired || req.dict.common?.sessionExpired || 'Session expired'
      );
      const fresh = createDefaultInboxSessionState(req.env.DB_PARTITION);
      await renderAndDeliverInbox(req, fresh, req.messageId ? 'edit' : 'send');
      return true;
    }
    await replayArchivedEmailCard(req, targetId);
    return true;
  }

  // --- Filter Panel & View ---
  if (callbackData === 'ib:flt' || callbackData === 'ib:panel') {
    await clearStaleInboxInputSession(kv);
    await req.tg.answerCallback(req.botToken, cbId);
    await showInboxFilterPanel(req, state, req.messageId ? 'edit' : 'send');
    return true;
  }

  if (callbackData === 'ib:view') {
    await clearStaleInboxInputSession(kv);
    await req.tg.answerCallback(req.botToken, cbId);
    await renderAndDeliverInbox(req, state, req.messageId ? 'edit' : 'send');
    return true;
  }

  if (callbackData === 'ib:clr') {
    await clearStaleInboxInputSession(kv);
    const clean = createDefaultInboxSessionState(req.env.DB_PARTITION);
    clean.pageSize = state.pageSize;
    await req.tg.answerCallback(
      req.botToken,
      cbId,
      ib?.toastFiltersCleared || req.dict.dashboard.toastUpdated
    );
    await renderAndDeliverInbox(req, clean, 'edit');
    return true;
  }

  // --- Sub-menu: Time Range ---
  if (callbackData === 'ib:m:time') {
    await req.tg.answerCallback(req.botToken, cbId);
    if (req.messageId) {
      await req.tg.editMessage(
        req.botToken,
        req.adminChatId,
        req.messageId,
        ib?.subMenuTimePrompt || req.dict.exportPanel?.subMenuTimePrompt || '',
        { inline_keyboard: getExportTimeKeyboard(state.timePreset, getInboxSubMenuOptions(req)) }
      );
    }
    return true;
  }

  if (callbackData.startsWith('ib:time:')) {
    const preset = callbackData.slice('ib:time:'.length);
    if (!VALID_TIME_PRESETS.has(preset)) {
      await req.tg.answerCallback(req.botToken, cbId);
      return true;
    }
    state.timePreset = preset as ExportTimePreset;
    state.customStartMs = undefined;
    state.customEndMs = undefined;
    resetPagination(state);
    await setInboxSessionState(kv, state);
    await req.tg.answerCallback(req.botToken, cbId);
    await showInboxFilterPanel(req, state, 'edit');
    return true;
  }

  // --- Sub-menu: Routes ---
  if (callbackData === 'ib:m:route') {
    const routes = await loadAvailableRoutes(req.env);
    await req.tg.answerCallback(req.botToken, cbId);
    if (req.messageId) {
      await req.tg.editMessage(
        req.botToken,
        req.adminChatId,
        req.messageId,
        ib?.subMenuRoutePrompt || req.dict.exportPanel?.subMenuRoutePrompt || '',
        { inline_keyboard: getExportRouteKeyboard(state.routes, routes, getInboxSubMenuOptions(req)) }
      );
    }
    return true;
  }

  if (callbackData.startsWith('ib:rt:')) {
    const prefix = callbackData.slice('ib:rt:'.length).trim().toLowerCase();
    const idx = state.routes.findIndex((r) => r.toLowerCase() === prefix);
    if (idx >= 0) {
      state.routes.splice(idx, 1);
    } else if (prefix && state.routes.length < 30) {
      state.routes.push(prefix);
    }
    resetPagination(state);
    await setInboxSessionState(kv, state);
    const routes = await loadAvailableRoutes(req.env);
    await req.tg.answerCallback(req.botToken, cbId);
    if (req.messageId) {
      await req.tg.editMessage(
        req.botToken,
        req.adminChatId,
        req.messageId,
        ib?.subMenuRoutePrompt || req.dict.exportPanel?.subMenuRoutePrompt || '',
        { inline_keyboard: getExportRouteKeyboard(state.routes, routes, getInboxSubMenuOptions(req)) }
      );
    }
    return true;
  }

  if (callbackData === 'ib:rt_clear') {
    state.routes = [];
    resetPagination(state);
    await setInboxSessionState(kv, state);
    const routes = await loadAvailableRoutes(req.env);
    await req.tg.answerCallback(req.botToken, cbId);
    if (req.messageId) {
      await req.tg.editMessage(
        req.botToken,
        req.adminChatId,
        req.messageId,
        ib?.subMenuRoutePrompt || req.dict.exportPanel?.subMenuRoutePrompt || '',
        { inline_keyboard: getExportRouteKeyboard(state.routes, routes, getInboxSubMenuOptions(req)) }
      );
    }
    return true;
  }

  // --- Sub-menu: Sender Picker (Recent + Top Frequent + Manual Input) ---
  if (callbackData === 'ib:m:sender') {
    await req.tg.answerCallback(req.botToken, cbId);
    await renderSenderSubMenu(req, state);
    return true;
  }

  if (callbackData.startsWith('ib:sd:')) {
    const idx = parseInt(callbackData.slice('ib:sd:'.length), 10);
    const chosen =
      Number.isInteger(idx) && idx >= 0 ? state.senderSuggestions?.[idx] : undefined;
    if (!chosen) {
      await req.tg.answerCallback(req.botToken, cbId);
      await renderSenderSubMenu(req, state);
      return true;
    }

    const currentTokens = (state.senderOrDomain || '')
      .split(/[\s,;，；]+/)
      .map((t) => t.trim())
      .filter(Boolean);
    const existIdx = currentTokens.findIndex((t) => t.toLowerCase() === chosen.toLowerCase());
    if (existIdx >= 0) {
      currentTokens.splice(existIdx, 1);
    } else if (currentTokens.length < 10) {
      currentTokens.push(chosen);
    }
    state.senderOrDomain = currentTokens.length > 0 ? currentTokens.join(', ') : undefined;
    resetPagination(state);
    await req.tg.answerCallback(req.botToken, cbId);
    await renderSenderSubMenu(req, state);
    return true;
  }

  if (callbackData === 'ib:sd_clear') {
    state.senderOrDomain = undefined;
    resetPagination(state);
    await req.tg.answerCallback(req.botToken, cbId);
    await renderSenderSubMenu(req, state);
    return true;
  }

  // --- Sub-menu: Mail Category (Intent) ---
  if (callbackData === 'ib:m:intent') {
    await req.tg.answerCallback(req.botToken, cbId);
    if (req.messageId) {
      await req.tg.editMessage(
        req.botToken,
        req.adminChatId,
        req.messageId,
        ib?.subMenuIntentPrompt || req.dict.exportPanel?.subMenuIntentPrompt || '',
        { inline_keyboard: getExportIntentKeyboard(state.intents, getInboxSubMenuOptions(req)) }
      );
    }
    return true;
  }

  if (callbackData.startsWith('ib:it:')) {
    const tag = callbackData.slice('ib:it:'.length).trim();
    if (!VALID_INTENTS.has(tag)) {
      await req.tg.answerCallback(req.botToken, cbId);
      return true;
    }
    const idx = state.intents.indexOf(tag as EmailIntentTag);
    if (idx >= 0) {
      state.intents.splice(idx, 1);
    } else {
      state.intents.push(tag as EmailIntentTag);
    }
    resetPagination(state);
    await setInboxSessionState(kv, state);
    await req.tg.answerCallback(req.botToken, cbId);
    if (req.messageId) {
      await req.tg.editMessage(
        req.botToken,
        req.adminChatId,
        req.messageId,
        ib?.subMenuIntentPrompt || req.dict.exportPanel?.subMenuIntentPrompt || '',
        { inline_keyboard: getExportIntentKeyboard(state.intents, getInboxSubMenuOptions(req)) }
      );
    }
    return true;
  }

  if (callbackData === 'ib:it_clear') {
    state.intents = [];
    resetPagination(state);
    await setInboxSessionState(kv, state);
    await req.tg.answerCallback(req.botToken, cbId);
    if (req.messageId) {
      await req.tg.editMessage(
        req.botToken,
        req.adminChatId,
        req.messageId,
        ib?.subMenuIntentPrompt || req.dict.exportPanel?.subMenuIntentPrompt || '',
        { inline_keyboard: getExportIntentKeyboard(state.intents, getInboxSubMenuOptions(req)) }
      );
    }
    return true;
  }

  // --- Sub-menu: Attributes (Marketing / Auth / Direction) ---
  if (callbackData === 'ib:m:attr' || callbackData.startsWith('ib:cy:')) {
    if (callbackData === 'ib:cy:mkt') {
      const order: InboxSessionState['marketing'][] = ['all', 'non_marketing', 'marketing_only'];
      state.marketing = order[(order.indexOf(state.marketing) + 1) % order.length];
      resetPagination(state);
      await setInboxSessionState(kv, state);
    } else if (callbackData === 'ib:cy:auth') {
      const order: InboxSessionState['auth'][] = ['all', 'verified', 'unverified'];
      state.auth = order[(order.indexOf(state.auth) + 1) % order.length];
      resetPagination(state);
      await setInboxSessionState(kv, state);
    } else if (callbackData === 'ib:cy:dir') {
      const order: InboxSessionState['direction'][] = ['inbound', 'all', 'outbound'];
      state.direction = order[(order.indexOf(state.direction) + 1) % order.length];
      resetPagination(state);
      await setInboxSessionState(kv, state);
    }

    await req.tg.answerCallback(req.botToken, cbId);
    if (req.messageId) {
      await req.tg.editMessage(
        req.botToken,
        req.adminChatId,
        req.messageId,
        ib?.subMenuAttrPrompt || req.dict.exportPanel?.subMenuAttrPrompt || '',
        {
          inline_keyboard: getExportAttrKeyboard(
            {
              marketing: state.marketing,
              auth: state.auth,
              forwardStatus: 'all',
              direction: state.direction,
            },
            { ...getInboxSubMenuOptions(req), includeForward: false }
          ),
        }
      );
    }
    return true;
  }

  // --- Text Input Prompts (Custom Date / Sender / Keyword / Route) ---
  if (
    callbackData === 'ib:in:date' ||
    callbackData === 'ib:in:sender' ||
    callbackData === 'ib:in:kw' ||
    callbackData === 'ib:in:route'
  ) {
    if (!kv) {
      await req.tg.answerCallback(req.botToken, cbId, req.dict.common?.kvNotReady || '⚠️ KV required');
      return true;
    }

    const typeMap = {
      'ib:in:date': 'inbox_custom_date',
      'ib:in:sender': 'inbox_sender_input',
      'ib:in:kw': 'inbox_keyword_input',
      'ib:in:route': 'inbox_route_input',
    } as const;

    const ep = req.dict.exportPanel;
    const promptMap = {
      'ib:in:date': ib?.inputPromptDate || ep?.inputPromptDate || '',
      'ib:in:sender': ib?.inputPromptSender || ep?.inputPromptSender || '',
      'ib:in:kw': ib?.inputPromptKeyword || ep?.inputPromptKeyword || '',
      'ib:in:route': ib?.inputPromptRoute || ep?.inputPromptRoute || '',
    } as const;

    await setInteractiveSession(kv, {
      type: typeMap[callbackData],
      createdAt: Date.now(),
    });
    await req.tg.answerCallback(req.botToken, cbId);
    await req.tg.sendMessage(req.botToken, req.adminChatId, promptMap[callbackData], {
      force_reply: true,
      selective: true,
      inline_keyboard: [[{ text: ib?.btnCancelInput || ep?.btnCancelInput || '❌ Cancel', callback_data: 'ib:flt' }]],
    });
    return true;
  }

  // --- Quick inline toggles directly on list view ---
  if (callbackData === 'ib:t') {
    const order: InboxSessionState['timePreset'][] = ['all', 'today', '7d', '30d'];
    state.timePreset = order[(order.indexOf(state.timePreset) + 1) % order.length];
    state.customStartMs = undefined;
    state.customEndMs = undefined;
    resetPagination(state);
    await req.tg.answerCallback(req.botToken, cbId);
    await renderAndDeliverInbox(req, state, 'edit');
    return true;
  }

  if (callbackData === 'ib:mkt') {
    state.marketing = state.marketing === 'non_marketing' ? 'all' : 'non_marketing';
    resetPagination(state);
    await req.tg.answerCallback(req.botToken, cbId);
    await renderAndDeliverInbox(req, state, 'edit');
    return true;
  }

  if (callbackData === 'ib:dir') {
    state.direction = state.direction === 'inbound' ? 'all' : 'inbound';
    resetPagination(state);
    await req.tg.answerCallback(req.botToken, cbId);
    await renderAndDeliverInbox(req, state, 'edit');
    return true;
  }

  if (callbackData === 'ib:sz') {
    const order: InboxSessionState['pageSize'][] = [6, 10, 15];
    state.pageSize = order[(order.indexOf(state.pageSize) + 1) % order.length];
    resetPagination(state);
    await req.tg.answerCallback(req.botToken, cbId);
    await renderAndDeliverInbox(req, state, 'edit');
    return true;
  }

  if (callbackData === 'ib:prev') {
    if (state.currentPage > 0) {
      state.currentPage -= 1;
    }
    await req.tg.answerCallback(req.botToken, cbId);
    await renderAndDeliverInbox(req, state, 'edit');
    return true;
  }

  if (callbackData === 'ib:next') {
    if (state.cursorStack[state.currentPage + 1]) {
      state.currentPage += 1;
    }
    await req.tg.answerCallback(req.botToken, cbId);
    await renderAndDeliverInbox(req, state, 'edit');
    return true;
  }

  if (callbackData === 'ib:ref') {
    resetPagination(state);
    await req.tg.answerCallback(
      req.botToken,
      cbId,
      ib?.toastRefreshed || req.dict.dashboard.toastUpdated
    );
    await renderAndDeliverInbox(req, state, 'edit');
    return true;
  }

  if (callbackData === 'ib:exp') {
    const exportFilter: ExportFilterOptions = {
      ...createDefaultExportFilter(resolveDbPartition(req.env.DB_PARTITION)),
      timePreset: state.timePreset,
      customStartMs: state.customStartMs,
      customEndMs: state.customEndMs,
      routes: state.routes || [],
      intents: state.intents || [],
      direction: state.direction,
      marketing: state.marketing,
      auth: state.auth || 'all',
      senderOrDomain: state.senderOrDomain,
      keyword: state.keyword,
    };
    await setExportFilterState(kv, exportFilter);
    await req.tg.answerCallback(req.botToken, cbId);
    await showExportPanel(req, req.messageId ? 'edit' : 'send', exportFilter);
    return true;
  }

  return false;
}

/**
 * Handle interactive text inputs for inbox filter fields (date / sender / keyword / route).
 */
export async function handleInboxInteractiveInput(
  req: ExportRequestContext,
  sessionType: string,
  rawText: string
): Promise<boolean> {
  if (
    sessionType !== 'inbox_custom_date' &&
    sessionType !== 'inbox_sender_input' &&
    sessionType !== 'inbox_keyword_input' &&
    sessionType !== 'inbox_route_input'
  ) {
    return false;
  }

  const sec = checkExportSecurity(req);
  if (!sec.allowed) return true;

  const kv = req.env.MAIL_ROUTES_KV;
  const trimmed = rawText.trim();
  const isClear = trimmed.toLowerCase() === 'clear' || trimmed === '清空';
  const state = await getInboxSessionState(kv, req.env.DB_PARTITION);

  if (sessionType === 'inbox_custom_date') {
    if (isClear) {
      state.timePreset = 'all';
      state.customStartMs = undefined;
      state.customEndMs = undefined;
    } else {
      const parsed = parseCustomDateInput(trimmed, req.dict);
      if (!parsed.ok) {
        await req.tg.sendMessage(req.botToken, req.adminChatId, `❌ ${parsed.error}`);
        return true;
      }
      state.timePreset = 'custom';
      state.customStartMs = parsed.startMs;
      state.customEndMs = parsed.endMs;
    }
  } else if (sessionType === 'inbox_sender_input') {
    state.senderOrDomain = isClear ? undefined : trimmed.slice(0, 300);
  } else if (sessionType === 'inbox_keyword_input') {
    state.keyword = isClear ? undefined : trimmed.slice(0, 100);
  } else if (sessionType === 'inbox_route_input') {
    if (isClear) {
      state.routes = [];
    } else {
      state.routes = trimmed
        .split(/[\s,;，；]+/)
        .map((r) => r.trim().toLowerCase())
        .filter((r) => r.length > 0 && r.length <= 120)
        .slice(0, 30);
    }
  }

  resetPagination(state);
  await clearInteractiveSession(kv);
  await setInboxSessionState(kv, state);
  await showInboxFilterPanel(req, state, 'send');
  return true;
}
