/**
 * =============================================================================
 * Module: src/cards/archive.ts
 * Description: Data export panel & recent mail archive / inbox index browser
 *              cards and filter keyboards.
 * =============================================================================
 */

import { escapeHtml, formatBytes } from '../sanitizer';
import { ARCHIVE_TABLE, DEFAULT_DB_PARTITION } from '../db';
import type {
  EmailArchiveRecord,
  EmailIntentTag,
  ExportFilterOptions,
  ExportFormat,
  ExportStatsResult,
  ExportTimePreset,
  InboxSessionState,
} from '../types';
import { getTranslation, type TranslationDict } from '../i18n';
import { INTENT_ICON_MAP } from './inbound';

// ======================== Data Export Wizard Cards & Keyboards ========================

function resolveExportDict(dict?: TranslationDict) {
  const d = dict || getTranslation('zh-CN');
  return { d, ep: d.exportPanel || getTranslation(d.langCode).exportPanel! };
}

function formatShortTimeLabel(filter: ExportFilterOptions, dict?: TranslationDict): string {
  const { ep } = resolveExportDict(dict);
  switch (filter.timePreset) {
    case 'today':
      return ep.timeToday;
    case '7d':
      return ep.time7d;
    case '30d':
      return ep.time30d;
    case '90d':
      return ep.time90d;
    case 'custom': {
      const s = filter.customStartMs ? new Date(filter.customStartMs).toISOString().slice(5, 10) : '?';
      const e = filter.customEndMs ? new Date(filter.customEndMs).toISOString().slice(5, 10) : '?';
      return `${s}~${e}`;
    }
    case 'all':
    default:
      return ep.timeAll;
  }
}

function formatFormatLabel(fmt: ExportFormat, dict?: TranslationDict): string {
  const { ep } = resolveExportDict(dict);
  switch (fmt) {
    case 'csv':
      return 'CSV';
    case 'json':
      return 'JSON';
    case 'markdown':
      return 'Markdown';
    case 'all':
      return ep.formatAllLabel;
  }
}

export function renderExportPanelHtml(options: {
  dict: TranslationDict;
  filter: ExportFilterOptions;
  stats: ExportStatsResult;
  dbReady: boolean;
  securityReady: boolean;
}): string {
  const { dict, filter, stats, dbReady, securityReady } = options;
  const { ep } = resolveExportDict(dict);

  const timeDesc =
    filter.timePreset === 'custom'
      ? `${filter.customStartMs ? new Date(filter.customStartMs).toISOString().slice(0, 10) : '...'} ~ ${filter.customEndMs ? new Date(filter.customEndMs).toISOString().slice(0, 10) : '...'} (UTC)`
      : formatShortTimeLabel(filter, dict);

  const dirDesc =
    filter.direction === 'inbound'
      ? ep.dirInbound
      : filter.direction === 'outbound'
        ? ep.dirOutbound
        : ep.dirAll;

  const routeDesc =
    filter.routes.length > 0 ? filter.routes.map((r) => `<code>${escapeHtml(r)}</code>`).join(', ') : ep.allRoutes;

  const intentDesc =
    filter.intents.length > 0
      ? filter.intents.map((i) => `<b>${escapeHtml(dict.emailCard.intentTags[i] || i)}</b>`).join(', ')
      : ep.allIntents;

  const mktDesc =
    filter.marketing === 'non_marketing'
      ? ep.mktExclude
      : filter.marketing === 'marketing_only'
        ? ep.mktOnly
        : ep.mktAll;

  const authDesc =
    filter.auth === 'verified'
      ? ep.authVerified
      : filter.auth === 'unverified'
        ? ep.authUnverified
        : ep.authAll;

  const fwdDesc =
    filter.forwardStatus === 'forwarded'
      ? ep.fwdForwarded
      : filter.forwardStatus === 'failed'
        ? ep.fwdFailed
        : filter.forwardStatus === 'none'
          ? ep.fwdNone
          : ep.fwdAll;

  const senderDesc = filter.senderOrDomain ? `<code>${escapeHtml(filter.senderOrDomain)}</code>` : ep.unlimited;
  const kwDesc = filter.keyword ? `<code>${escapeHtml(filter.keyword)}</code>` : ep.none;
  const scopeDesc = filter.scope === 'metadata' ? ep.scopeMetadata : ep.scopeFull;

  const lines: string[] = [
    ep.title,
    '━━━━━━━━━━━━━━━━━━',
  ];

  if (!securityReady) {
    lines.push(ep.securityNotReadyBanner, '━━━━━━━━━━━━━━━━━━');
  } else if (!dbReady) {
    lines.push(ep.dbNotReadyBanner, ep.dbMigrateHint, '━━━━━━━━━━━━━━━━━━');
  }

  lines.push(
    `🗄️ <b>${escapeHtml(ep.labelPartition)}:</b> <code>${ARCHIVE_TABLE}</code> [<code>${escapeHtml(filter.partitionKey || DEFAULT_DB_PARTITION)}</code>]`,
    `📅 <b>${escapeHtml(ep.labelTime)}:</b> ${escapeHtml(timeDesc)}`,
    `📨 <b>${escapeHtml(ep.labelDirection)}:</b> ${escapeHtml(dirDesc)}`,
    `🔀 <b>${escapeHtml(ep.labelRoutes)}:</b> ${routeDesc}`,
    `🏷️ <b>${escapeHtml(ep.labelIntents)}:</b> ${intentDesc}`,
    `🛡️ <b>${escapeHtml(ep.labelAttributes)}:</b> ${escapeHtml(mktDesc)} · ${escapeHtml(authDesc)} · ${escapeHtml(fwdDesc)}`,
    `👤 <b>${escapeHtml(ep.labelSender)}:</b> ${senderDesc}`,
    `🔍 <b>${escapeHtml(ep.labelKeyword)}:</b> ${kwDesc}`,
    `📄 <b>${escapeHtml(ep.labelFormat)}:</b> <b>${escapeHtml(formatFormatLabel(filter.format, dict))}</b>`,
    `📐 <b>${escapeHtml(ep.labelScope)}:</b> ${escapeHtml(scopeDesc)}`,
    '━━━━━━━━━━━━━━━━━━',
    ep.matchedSummary(stats.totalCount.toLocaleString('en-US'), escapeHtml(formatBytes(stats.estimatedBytes))),
    ep.securityFooter
  );

  return lines.join('\n');
}

export function getExportPanelKeyboard(
  filter: ExportFilterOptions,
  stats: ExportStatsResult,
  dict: TranslationDict
): Array<Array<{ text: string; callback_data: string }>> {
  const { ep } = resolveExportDict(dict);
  const routeBadge = filter.routes.length > 0 ? ep.badgeItems(filter.routes.length) : ep.badgeAll;
  const intentBadge = filter.intents.length > 0 ? ep.badgeItems(filter.intents.length) : ep.badgeAll;
  const senderBadge = filter.senderOrDomain ? ep.badgeSet : ep.unlimited;
  const kwBadge = filter.keyword ? ep.badgeSet : ep.none;
  const scopeBadge = filter.scope === 'metadata' ? ep.badgeMetadata : ep.badgeFull;

  return [
    [
      { text: ep.btnTime(formatShortTimeLabel(filter, dict)), callback_data: 'exp:menu:time' },
      { text: ep.btnRoute(routeBadge), callback_data: 'exp:menu:route' },
    ],
    [
      { text: ep.btnIntent(intentBadge), callback_data: 'exp:menu:intent' },
      { text: ep.btnAttr, callback_data: 'exp:menu:attr' },
    ],
    [
      { text: ep.btnSender(senderBadge), callback_data: 'exp:in:sender' },
      { text: ep.btnKeyword(kwBadge), callback_data: 'exp:in:kw' },
    ],
    [
      { text: ep.btnFormat(formatFormatLabel(filter.format, dict)), callback_data: 'exp:menu:fmt' },
      { text: ep.btnScope(scopeBadge), callback_data: 'exp:toggle:scope' },
    ],
    [
      { text: ep.btnRunFiltered(stats.totalCount), callback_data: 'exp:run' },
      { text: ep.btnAllConfirm, callback_data: 'exp:all_confirm' },
    ],
    [
      { text: ep.btnReset, callback_data: 'exp:reset' },
      { text: dict.dashboard.btnBackMain, callback_data: 'm:main' },
    ],
  ];
}

export interface SharedFilterMenuOptions {
  prefix?: string;
  backCb?: string;
  backLabel?: string;
  dict?: TranslationDict;
}

export function getExportTimeKeyboard(
  current: ExportTimePreset,
  opts: SharedFilterMenuOptions = {}
): Array<Array<{ text: string; callback_data: string }>> {
  const { ep } = resolveExportDict(opts.dict);
  const prefix = opts.prefix || 'exp';
  const backCb = opts.backCb || `${prefix}:panel`;
  const backLabel = opts.backLabel || ep.btnBackPanel;
  const mark = (preset: ExportTimePreset, label: string) =>
    `${current === preset ? '✓ ' : ''}${label}`;

  return [
    [
      { text: mark('all', ep.btnTimeAll), callback_data: `${prefix}:time:all` },
      { text: mark('today', ep.btnTimeToday), callback_data: `${prefix}:time:today` },
    ],
    [
      { text: mark('7d', ep.btnTime7d), callback_data: `${prefix}:time:7d` },
      { text: mark('30d', ep.btnTime30d), callback_data: `${prefix}:time:30d` },
    ],
    [
      { text: mark('90d', ep.btnTime90d), callback_data: `${prefix}:time:90d` },
      { text: mark('custom', ep.btnTimeCustom), callback_data: `${prefix}:in:date` },
    ],
    [{ text: backLabel, callback_data: backCb }],
  ];
}

export function getExportRouteKeyboard(
  selectedRoutes: string[],
  availableRoutes: Array<{ prefix: string; tag: string; count?: number }>,
  opts: SharedFilterMenuOptions = {}
): Array<Array<{ text: string; callback_data: string }>> {
  const { ep } = resolveExportDict(opts.dict);
  const prefix = opts.prefix || 'exp';
  const backCb = opts.backCb || `${prefix}:panel`;
  const backLabel = opts.backLabel || ep.btnBackPanel;
  const selectedSet = new Set(selectedRoutes.map((r) => r.toLowerCase()));
  const rows: Array<Array<{ text: string; callback_data: string }>> = [];

  const encoder = new TextEncoder();
  const capped = availableRoutes
    .filter((r) => {
      if (!r.prefix) return false;
      const cb = `${prefix}:rt:${r.prefix.toLowerCase()}`;
      return encoder.encode(cb).byteLength <= 64;
    })
    .slice(0, 12);
  for (let i = 0; i < capped.length; i += 2) {
    const row: Array<{ text: string; callback_data: string }> = [];
    for (const item of [capped[i], capped[i + 1]]) {
      if (!item) continue;
      const checked = selectedSet.has(item.prefix.toLowerCase()) ? '✓ ' : '';
      const cntStr = typeof item.count === 'number' && item.count > 0 ? ` (${item.count})` : '';
      row.push({
        text: `${checked}${item.prefix}${cntStr}`,
        callback_data: `${prefix}:rt:${item.prefix.toLowerCase()}`,
      });
    }
    rows.push(row);
  }

  rows.push([
    { text: ep.btnManualRoute, callback_data: `${prefix}:in:route` },
    { text: ep.btnClearRoute, callback_data: `${prefix}:rt_clear` },
  ]);
  rows.push([{ text: backLabel, callback_data: backCb }]);
  return rows;
}

export function getExportIntentKeyboard(
  selectedIntents: EmailIntentTag[],
  opts: SharedFilterMenuOptions = {}
): Array<Array<{ text: string; callback_data: string }>> {
  const { d, ep } = resolveExportDict(opts.dict);
  const prefix = opts.prefix || 'exp';
  const backCb = opts.backCb || `${prefix}:panel`;
  const backLabel = opts.backLabel || ep.btnBackPanel;
  const selected = new Set(selectedIntents);
  const intentEmoji: Record<EmailIntentTag, string> = {
    验证: '🔑',
    告警: '🚨',
    账单: '💳',
    工作: '💼',
    日常: '💬',
    通知: '🔔',
    营销: '📢',
  };
  const order: EmailIntentTag[] = ['验证', '告警', '账单', '工作', '日常', '通知', '营销'];
  const items = order.map((tag) => ({
    tag,
    label: `${intentEmoji[tag]} ${d.emailCard.intentTags[tag] || tag}`,
  }));

  const rows: Array<Array<{ text: string; callback_data: string }>> = [];
  for (let i = 0; i < items.length; i += 2) {
    const a = items[i];
    const b = items[i + 1];
    const row = [
      {
        text: `${selected.has(a.tag) ? '✓ ' : ''}${a.label}`,
        callback_data: `${prefix}:it:${a.tag}`,
      },
    ];
    if (b) {
      row.push({
        text: `${selected.has(b.tag) ? '✓ ' : ''}${b.label}`,
        callback_data: `${prefix}:it:${b.tag}`,
      });
    }
    rows.push(row);
  }

  rows.push([
    { text: ep.btnClearIntent, callback_data: `${prefix}:it_clear` },
    { text: backLabel, callback_data: backCb },
  ]);
  return rows;
}

export function getExportAttrKeyboard(
  filter: Pick<ExportFilterOptions, 'marketing' | 'auth' | 'forwardStatus' | 'direction'>,
  opts: SharedFilterMenuOptions & { includeForward?: boolean } = {}
): Array<Array<{ text: string; callback_data: string }>> {
  const { ep } = resolveExportDict(opts.dict);
  const prefix = opts.prefix || 'exp';
  const backCb = opts.backCb || `${prefix}:panel`;
  const backLabel = opts.backLabel || ep.btnBackPanel;
  const includeForward = opts.includeForward !== false;

  const mktLabel =
    filter.marketing === 'non_marketing'
      ? ep.attrMktExclude
      : filter.marketing === 'marketing_only'
        ? ep.attrMktOnly
        : ep.attrMktAll;

  const authLabel =
    filter.auth === 'verified'
      ? ep.attrAuthVerified
      : filter.auth === 'unverified'
        ? ep.attrAuthUnverified
        : ep.attrAuthAll;

  const fwdLabel =
    filter.forwardStatus === 'forwarded'
      ? ep.attrFwdForwarded
      : filter.forwardStatus === 'failed'
        ? ep.attrFwdFailed
        : filter.forwardStatus === 'none'
          ? ep.attrFwdNone
          : ep.attrFwdAll;

  const dirLabel =
    filter.direction === 'inbound'
      ? ep.attrDirInbound
      : filter.direction === 'outbound'
        ? ep.attrDirOutbound
        : ep.attrDirAll;

  const rows: Array<Array<{ text: string; callback_data: string }>> = [
    [{ text: mktLabel, callback_data: `${prefix}:cy:mkt` }],
    [{ text: authLabel, callback_data: `${prefix}:cy:auth` }],
  ];
  if (includeForward) {
    rows.push([{ text: fwdLabel, callback_data: `${prefix}:cy:fwd` }]);
  }
  rows.push([{ text: dirLabel, callback_data: `${prefix}:cy:dir` }]);
  rows.push([{ text: backLabel, callback_data: backCb }]);
  return rows;
}

export function getExportFormatKeyboard(
  current: ExportFormat,
  dict?: TranslationDict
): Array<Array<{ text: string; callback_data: string }>> {
  const { ep } = resolveExportDict(dict);
  const mark = (fmt: ExportFormat, label: string) => `${current === fmt ? '✓ ' : ''}${label}`;
  return [
    [
      { text: mark('csv', '📊 CSV (.csv)'), callback_data: 'exp:fmt:csv' },
      { text: mark('json', '🧬 JSON (.json)'), callback_data: 'exp:fmt:json' },
    ],
    [
      { text: mark('markdown', '📝 Markdown (.md)'), callback_data: 'exp:fmt:markdown' },
      { text: mark('all', ep.btnFmtAll), callback_data: 'exp:fmt:all' },
    ],
    [{ text: ep.btnBackPanel, callback_data: 'exp:panel' }],
  ];
}

export function getExportAllConfirmKeyboard(
  dict?: TranslationDict
): Array<Array<{ text: string; callback_data: string }>> {
  const { ep } = resolveExportDict(dict);
  return [
    [
      { text: ep.btnAllCsv, callback_data: 'exp:all:csv' },
      { text: ep.btnAllJson, callback_data: 'exp:all:json' },
    ],
    [
      { text: ep.btnAllMd, callback_data: 'exp:all:markdown' },
      { text: ep.btnAllThree, callback_data: 'exp:all:all' },
    ],
    [{ text: ep.btnCancelBack, callback_data: 'exp:panel' }],
  ];
}

// ======================== Recent Mail & Archive Index Browser ========================

const NUMBER_BADGES = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];

/**
 * Resolve localized SPF/DKIM authentication badge string.
 */
export function resolveAuthBadge(
  dict: TranslationDict,
  spfPass: boolean,
  dkimPass: boolean
): string {
  if (spfPass && dkimPass) return dict.emailCard.authSPFDKIMPass;
  if (spfPass) return dict.emailCard.authSPFOnly;
  if (dkimPass) return dict.emailCard.authDKIMOnly;
  return dict.emailCard.authFailed;
}

/**
 * Format epoch timestamp in Asia/Shanghai (MM-DD HH:mm) for compact index display.
 */
export function formatInboxTime(ms: number): string {
  try {
    const d = new Date(ms);
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Shanghai',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(d);
    const get = (t: string) => parts.find((p) => p.type === t)?.value || '00';
    return `${get('month')}-${get('day')} ${get('hour')}:${get('minute')}`;
  } catch {
    return new Date(ms).toISOString().slice(5, 16).replace('T', ' ');
  }
}

/**
 * Collapse whitespace/newlines and truncate text cleanly for single-line index preview.
 */
export function compactInboxPreview(raw: string, maxLen: number): string {
  const collapsed = (raw || '').replace(/\s+/g, ' ').trim();
  if (!collapsed) return '';
  if (collapsed.length <= maxLen) return collapsed;
  return `${collapsed.slice(0, maxLen)}...`;
}

function getItemBadge(idx: number): string {
  return NUMBER_BADGES[idx] || `${idx + 1}.`;
}

export function countActiveInboxFilters(state: InboxSessionState): number {
  let count = 0;
  if (state.timePreset !== 'all') count += 1;
  if (state.routes.length > 0) count += 1;
  if (state.intents.length > 0) count += 1;
  if (state.marketing !== 'all') count += 1;
  if (state.auth !== 'all') count += 1;
  if (state.direction !== 'inbound') count += 1;
  if (state.senderOrDomain) count += 1;
  if (state.keyword) count += 1;
  return count;
}

function getInboxFilterLabels(dict: TranslationDict, state: InboxSessionState): {
  dirLabel: string;
  timeLabel: string;
  mktLabel: string;
  authLabel: string;
} {
  const ib = dict.inbox || getTranslation(dict.langCode).inbox!;
  const dirLabel =
    state.direction === 'all'
      ? ib.dirAll
      : state.direction === 'outbound'
        ? ib.dirOutbound
        : ib.dirInbound;

  let timeLabel = ib.timeAll;
  if (state.timePreset === 'today') timeLabel = ib.timeToday;
  else if (state.timePreset === '7d') timeLabel = ib.time7d;
  else if (state.timePreset === '30d') timeLabel = ib.time30d;
  else if (state.timePreset === '90d') timeLabel = ib.time90d || ib.time30d;
  else if (state.timePreset === 'custom') {
    const s = state.customStartMs ? new Date(state.customStartMs).toISOString().slice(5, 10) : '?';
    const e = state.customEndMs ? new Date(state.customEndMs).toISOString().slice(5, 10) : '?';
    timeLabel = `${s}~${e}`;
  }

  const mktLabel =
    state.marketing === 'non_marketing'
      ? ib.mktNonMkt
      : state.marketing === 'marketing_only'
        ? ib.mktOnly
        : ib.mktAll;

  const authLabel =
    state.auth === 'verified'
      ? ib.authVerified || 'SPF+DKIM'
      : state.auth === 'unverified'
        ? ib.authUnverified || 'Unverified'
        : ib.authAll || 'All';

  return { dirLabel, timeLabel, mktLabel, authLabel };
}

export function renderInboxListCardHtml(options: {
  dict: TranslationDict;
  state: InboxSessionState;
  rows: EmailArchiveRecord[];
  totalCount: number;
  dbReady: boolean;
}): string {
  const { dict, state, rows, totalCount, dbReady } = options;
  const ib = dict.inbox || getTranslation(dict.langCode).inbox!;
  const pageNum = state.currentPage + 1;
  const { dirLabel, timeLabel, mktLabel } = getInboxFilterLabels(dict, state);

  const lines: string[] = [
    ib.title(pageNum),
    '━━━━━━━━━━━━━━━━━━',
  ];

  if (!dbReady) {
    lines.push(ib.dbNotReady);
    return lines.join('\n');
  }

  lines.push(
    ib.filterSummary(escapeHtml(dirLabel), escapeHtml(timeLabel), escapeHtml(mktLabel), totalCount)
  );

  const advBadges: string[] = [];
  if (state.routes.length > 0) {
    advBadges.push(`🔀 ${state.routes.map((r) => `<code>${escapeHtml(r)}</code>`).join(',')}`);
  }
  if (state.senderOrDomain) {
    advBadges.push(`👤 <code>${escapeHtml(compactInboxPreview(state.senderOrDomain, 32))}</code>`);
  }
  if (state.intents.length > 0) {
    advBadges.push(`🏷️ ${state.intents.map((t) => escapeHtml(dict.emailCard.intentTags[t] || t)).join(',')}`);
  }
  if (state.keyword) {
    advBadges.push(`🔍 <code>${escapeHtml(compactInboxPreview(state.keyword, 24))}</code>`);
  }
  if (state.auth !== 'all') {
    advBadges.push(`🛡️ ${escapeHtml(getInboxFilterLabels(dict, state).authLabel)}`);
  }
  if (advBadges.length > 0) {
    lines.push(`🎯 ${advBadges.join(' · ')}`);
  }
  lines.push('');

  if (rows.length === 0) {
    lines.push(ib.emptyList);
  } else {
    const isDense15 = state.pageSize >= 15;
    const isMedium10 = state.pageSize >= 10 && state.pageSize < 15;
    const subjLimit = isDense15 ? 40 : isMedium10 ? 48 : 56;
    const prevLimit = isDense15 ? 36 : isMedium10 ? 48 : 64;

    rows.forEach((rec, idx) => {
      const numBadge = getItemBadge(idx);
      const intentKey = (rec.intent === '业务' ? '工作' : rec.intent) as EmailIntentTag;
      const icon = rec.direction === 'outbound' ? '📤' : INTENT_ICON_MAP[intentKey] || '📧';
      const timeStr = formatInboxTime(rec.createdAt);
      const routeDisplay = rec.routePrefix || rec.toAddr.split('@')[0] || '-';
      const party = rec.direction === 'outbound' ? `➔ ${rec.toAddr}` : rec.fromAddr || rec.fromRaw;
      const subj = compactInboxPreview(rec.subject || dict.emailCard.noSubject, subjLimit);
      const rawPreview = rec.snippet || rec.bodyText || '';
      const preview = compactInboxPreview(rawPreview, prevLimit) || ib.emptyPreview;

      if (isDense15 || isMedium10) {
        lines.push(
          `${numBadge} ${icon} <code>${escapeHtml(timeStr)}</code> · <code>${escapeHtml(routeDisplay)}</code> · <code>${escapeHtml(compactInboxPreview(party, 28))}</code>`,
          `📌 <b>${escapeHtml(subj)}</b>`,
          `💬 <i>${escapeHtml(preview)}</i>`,
          ''
        );
      } else {
        lines.push(
          `${numBadge} ${icon} <code>${escapeHtml(timeStr)}</code> · <code>${escapeHtml(routeDisplay)}</code>`,
          `👤 <code>${escapeHtml(compactInboxPreview(party, 48))}</code>`,
          `📌 <b>${escapeHtml(subj)}</b>`,
          `💬 <i>${escapeHtml(preview)}</i>`,
          ''
        );
      }
    });
  }

  lines.push(
    '━━━━━━━━━━━━━━━━━━',
    `<i>💡 ${ib.footerTip}</i>`
  );

  return lines.join('\n');
}

export function getInboxListKeyboard(options: {
  dict: TranslationDict;
  state: InboxSessionState;
  rows: EmailArchiveRecord[];
  hasMore: boolean;
}): Array<Array<{ text: string; callback_data: string }>> {
  const { dict, state, rows, hasMore } = options;
  const ib = dict.inbox || getTranslation(dict.langCode).inbox!;
  const keyboard: Array<Array<{ text: string; callback_data: string }>> = [];

  const useTwoCols = rows.length > 6;
  if (useTwoCols) {
    for (let i = 0; i < rows.length; i += 2) {
      const row: Array<{ text: string; callback_data: string }> = [];
      for (const offset of [0, 1]) {
        const idx = i + offset;
        const rec = rows[idx];
        if (!rec) continue;
        const numBadge = getItemBadge(idx);
        const intentKey = (rec.intent === '业务' ? '工作' : rec.intent) as EmailIntentTag;
        const icon = rec.direction === 'outbound' ? '📤' : INTENT_ICON_MAP[intentKey] || '📧';
        const subj = compactInboxPreview(rec.subject || rec.fromAddr || dict.emailCard.noSubject, 14);
        row.push({
          text: `${numBadge} ${icon} ${subj}`,
          callback_data: `ib:o:${idx}`,
        });
      }
      keyboard.push(row);
    }
  } else {
    rows.forEach((rec, idx) => {
      const numBadge = getItemBadge(idx);
      const intentKey = (rec.intent === '业务' ? '工作' : rec.intent) as EmailIntentTag;
      const icon = rec.direction === 'outbound' ? '📤' : INTENT_ICON_MAP[intentKey] || '📧';
      const subj = compactInboxPreview(rec.subject || rec.fromAddr || dict.emailCard.noSubject, 28);
      keyboard.push([
        {
          text: `${numBadge} ${icon} ${subj}`,
          callback_data: `ib:o:${idx}`,
        },
      ]);
    });
  }

  const { dirLabel } = getInboxFilterLabels(dict, state);
  const activeCount = countActiveInboxFilters(state);
  const filterBtnBase = ib.btnFilterPanel || '🔍 Filter';
  const filterBtnText = activeCount > 0 ? `${filterBtnBase} (${activeCount})` : filterBtnBase;
  const mktBtnText =
    state.marketing === 'non_marketing' ? ib.btnShowMkt : ib.btnHideMkt;

  keyboard.push([
    { text: filterBtnText, callback_data: 'ib:flt' },
    { text: mktBtnText, callback_data: 'ib:mkt' },
    { text: `📨 ${dirLabel}`, callback_data: 'ib:dir' },
  ]);

  const navRow: Array<{ text: string; callback_data: string }> = [];
  if (state.currentPage > 0) {
    navRow.push({ text: ib.btnPrev, callback_data: 'ib:prev' });
  }
  navRow.push({ text: ib.btnRefresh, callback_data: 'ib:ref' });
  navRow.push({
    text: ib.btnPageSize(state.pageSize),
    callback_data: 'ib:sz',
  });
  if (hasMore) {
    navRow.push({ text: ib.btnNext, callback_data: 'ib:next' });
  }
  keyboard.push(navRow);

  const bottomRow: Array<{ text: string; callback_data: string }> = [
    { text: ib.btnExportFiltered, callback_data: 'ib:exp' },
  ];
  if (activeCount > 0) {
    bottomRow.push({ text: ib.btnClearFilters || '🧹 Clear', callback_data: 'ib:clr' });
  }
  bottomRow.push({ text: dict.dashboard.btnBackMain, callback_data: 'm:main' });
  keyboard.push(bottomRow);

  return keyboard;
}

export function renderInboxFilterPanelHtml(options: {
  dict: TranslationDict;
  state: InboxSessionState;
  totalCount: number;
}): string {
  const { dict, state, totalCount } = options;
  const ib = dict.inbox || getTranslation(dict.langCode).inbox!;
  const { dirLabel, timeLabel, mktLabel, authLabel } = getInboxFilterLabels(dict, state);

  const routeDesc =
    state.routes.length > 0
      ? state.routes.map((r) => `<code>${escapeHtml(r)}</code>`).join(', ')
      : ib.filterAllRoutes || 'All';
  const intentDesc =
    state.intents.length > 0
      ? state.intents.map((i) => `<b>${escapeHtml(dict.emailCard.intentTags[i] || i)}</b>`).join(', ')
      : ib.filterAllIntents || 'All';
  const senderDesc = state.senderOrDomain
    ? `<code>${escapeHtml(state.senderOrDomain)}</code>`
    : ib.filterUnlimited || 'All';
  const kwDesc = state.keyword
    ? `<code>${escapeHtml(state.keyword)}</code>`
    : ib.filterNone || 'None';

  return [
    ib.filterPanelTitle || '🔍 <b>Filter</b>',
    '━━━━━━━━━━━━━━━━━━',
    `📅 <b>${ib.labelTime || 'Time'}:</b> ${escapeHtml(timeLabel)}`,
    `📨 <b>${ib.labelDirection || 'Direction'}:</b> ${escapeHtml(dirLabel)}`,
    `🔀 <b>${ib.labelRoutes || 'Routes'}:</b> ${routeDesc}`,
    `👤 <b>${ib.labelSender || 'Sender'}:</b> ${senderDesc}`,
    `🏷️ <b>${ib.labelIntents || 'Intents'}:</b> ${intentDesc}`,
    `🛡️ <b>${ib.labelAttributes || 'Attributes'}:</b> ${escapeHtml(mktLabel)} · ${escapeHtml(authLabel)}`,
    `🔍 <b>${ib.labelKeyword || 'Keyword'}:</b> ${kwDesc}`,
    '━━━━━━━━━━━━━━━━━━',
    ib.filterMatchedCount
      ? ib.filterMatchedCount(totalCount)
      : `<b>${totalCount.toLocaleString('en-US')}</b>`,
  ].join('\n');
}

export function getInboxFilterPanelKeyboard(
  dict: TranslationDict,
  state: InboxSessionState,
  totalCount: number
): Array<Array<{ text: string; callback_data: string }>> {
  const ib = dict.inbox || getTranslation(dict.langCode).inbox!;
  const { timeLabel } = getInboxFilterLabels(dict, state);
  const routeBadge = state.routes.length > 0 ? `${state.routes.length}` : ib.badgeAll || 'All';
  const intentBadge = state.intents.length > 0 ? `${state.intents.length}` : ib.badgeAll || 'All';
  const senderBadge = state.senderOrDomain ? ib.badgeSet || 'Set' : ib.badgeUnlimited || 'All';
  const kwBadge = state.keyword ? ib.badgeSet || 'Set' : ib.badgeNone || 'None';

  return [
    [
      { text: `📅 ${ib.btnFilterTime || 'Time'}: ${timeLabel}`, callback_data: 'ib:m:time' },
      { text: `🔀 ${ib.btnFilterRoute || 'Routes'}: ${routeBadge}`, callback_data: 'ib:m:route' },
    ],
    [
      { text: `🏷️ ${ib.btnFilterIntent || 'Intents'}: ${intentBadge}`, callback_data: 'ib:m:intent' },
      { text: `🛡️ ${ib.btnFilterAttr || 'Attr'}`, callback_data: 'ib:m:attr' },
    ],
    [
      { text: `👤 ${ib.btnFilterSender || 'Sender'}: ${senderBadge}`, callback_data: 'ib:m:sender' },
      { text: `🔍 ${ib.btnFilterKeyword || 'Keyword'}: ${kwBadge}`, callback_data: 'ib:in:kw' },
    ],
    [
      {
        text: ib.btnApplyFilters ? ib.btnApplyFilters(totalCount) : `✅ (${totalCount})`,
        callback_data: 'ib:view',
      },
    ],
    [
      { text: ib.btnClearFilters || '🧹 Clear', callback_data: 'ib:clr' },
      { text: ib.btnExportFiltered, callback_data: 'ib:exp' },
    ],
  ];
}

export interface SenderCandidateItem {
  email: string;
  source: 'recent' | 'top';
  count?: number;
}

export function getInboxSenderKeyboard(
  dict: TranslationDict,
  selectedRaw: string | undefined,
  candidates: SenderCandidateItem[]
): Array<Array<{ text: string; callback_data: string }>> {
  const ib = dict.inbox || getTranslation(dict.langCode).inbox!;
  const selectedTokens = new Set(
    (selectedRaw || '')
      .split(/[\s,;，；]+/)
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean)
  );

  const rows: Array<Array<{ text: string; callback_data: string }>> = [];
  candidates.forEach((item, idx) => {
    const isChecked = selectedTokens.has(item.email.toLowerCase());
    const prefix = isChecked ? '✓ ' : '';
    const icon = item.source === 'top' ? '🔥' : '🕒';
    const countSuffix = item.source === 'top' && typeof item.count === 'number' && item.count > 0 ? ` (${item.count})` : '';
    const displayEmail = compactInboxPreview(item.email, 34);
    rows.push([
      {
        text: `${prefix}${icon} ${displayEmail}${countSuffix}`,
        callback_data: `ib:sd:${idx}`,
      },
    ]);
  });

  rows.push([
    { text: ib.btnManualSenderInput || '✏️ Input', callback_data: 'ib:in:sender' },
    { text: ib.btnClearSender || '🧹 Clear', callback_data: 'ib:sd_clear' },
  ]);
  rows.push([{ text: ib.btnBackFilter || dict.dashboard.btnBackMain, callback_data: 'ib:flt' }]);
  return rows;
}
