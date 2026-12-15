/**
 * =============================================================================
 * Module: src/db.ts
 * Description: Cloudflare D1 persistence layer for email archiving & filtered export.
 *              Isolated via dedicated table namespace (`cf_mail2tg_emails`) and
 *              logical `partition_key`, using strictly parameterized SQL queries.
 * =============================================================================
 */

import type {
  EmailArchiveRecord,
  EmailDirection,
  EmailIntentTag,
  ExportCursor,
  ExportFilterOptions,
  ExportStatsResult,
  ForwardStatus,
} from './types';

export const ARCHIVE_TABLE = 'cf_mail2tg_emails';
export const DEFAULT_DB_PARTITION = 'cf-mail2tg-aibot';

const VALID_INTENTS: ReadonlySet<string> = new Set<string>([
  '验证',
  '营销',
  '告警',
  '账单',
  '工作',
  '日常',
  '通知',
  '业务', // Legacy compatibility for historical archive rows
]);

const VALID_DIRECTIONS: ReadonlySet<string> = new Set(['inbound', 'outbound']);
const VALID_FORWARD_STATUSES: ReadonlySet<string> = new Set(['forwarded', 'failed', 'none']);

const MAX_BODY_TEXT_CHARS = 100_000;
const MAX_SNIPPET_CHARS = 2_000;
const MAX_SUBJECT_CHARS = 1_000;
const MAX_RAW_ADDR_CHARS = 500;
const MAX_FILTER_ROUTES = 30;
const MAX_FILTER_SENDERS = 10;
const MAX_SEARCH_TERM_LEN = 100;

/**
 * Normalize logical partition key (defaults to 'cf-mail2tg-aibot').
 */
export function resolveDbPartition(raw?: string): string {
  const cleaned = String(raw || '').trim().toLowerCase().slice(0, 64);
  return cleaned || DEFAULT_DB_PARTITION;
}

/**
 * Create a clean default ExportFilterOptions object (all emails, CSV format, full content).
 */
export function createDefaultExportFilter(partitionKey?: string): ExportFilterOptions {
  return {
    partitionKey: resolveDbPartition(partitionKey),
    timePreset: 'all',
    routes: [],
    intents: [],
    marketing: 'all',
    auth: 'all',
    forwardStatus: 'all',
    direction: 'all',
    format: 'csv',
    scope: 'full',
  };
}

/**
 * Escape LIKE wildcards (`\`, `%`, `_`) so user search input is matched literally.
 */
export function escapeSqlLike(term: string): string {
  return term.replace(/[\\%_]/g, '\\$&');
}

/**
 * Resolve effective [startMs, endMs] bounds from ExportFilterOptions.
 */
export function resolveTimeRangeMs(
  filter: ExportFilterOptions,
  now: number = Date.now()
): { startMs?: number; endMs?: number } {
  switch (filter.timePreset) {
    case 'today': {
      const d = new Date(now);
      const startMs = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 0, 0, 0, 0);
      return { startMs, endMs: now };
    }
    case '7d':
      return { startMs: now - 7 * 86_400_000, endMs: now };
    case '30d':
      return { startMs: now - 30 * 86_400_000, endMs: now };
    case '90d':
      return { startMs: now - 90 * 86_400_000, endMs: now };
    case 'custom': {
      const startMs =
        typeof filter.customStartMs === 'number' && Number.isFinite(filter.customStartMs)
          ? filter.customStartMs
          : undefined;
      const endMs =
        typeof filter.customEndMs === 'number' && Number.isFinite(filter.customEndMs)
          ? filter.customEndMs
          : undefined;
      return { startMs, endMs };
    }
    case 'all':
    default:
      return {};
  }
}

/**
 * Build a strictly parameterized SQL WHERE clause scoped to `partition_key`.
 * Never interpolates user input directly into SQL.
 */
export function buildExportWhereClause(
  filter: ExportFilterOptions,
  options: { cursor?: ExportCursor; now?: number } = {}
): { whereSql: string; params: Array<string | number> } {
  const partition = resolveDbPartition(filter.partitionKey);
  const clauses: string[] = ['partition_key = ?'];
  const params: Array<string | number> = [partition];

  // 1. Time range
  const { startMs, endMs } = resolveTimeRangeMs(filter, options.now);
  if (typeof startMs === 'number') {
    clauses.push('created_at >= ?');
    params.push(startMs);
  }
  if (typeof endMs === 'number') {
    clauses.push('created_at <= ?');
    params.push(endMs);
  }

  // 2. Direction
  if (filter.direction && filter.direction !== 'all' && VALID_DIRECTIONS.has(filter.direction)) {
    clauses.push('direction = ?');
    params.push(filter.direction);
  }

  // 3. Routes (prefix or full to_addr)
  if (Array.isArray(filter.routes) && filter.routes.length > 0) {
    const cleanRoutes = filter.routes
      .map((r) => String(r || '').trim().toLowerCase())
      .filter((r) => r.length > 0 && r.length <= 120)
      .slice(0, MAX_FILTER_ROUTES);

    if (cleanRoutes.length > 0) {
      const routeSubClauses: string[] = [];
      for (const r of cleanRoutes) {
        if (r.includes('@')) {
          routeSubClauses.push('to_addr = ?');
          params.push(r);
        } else {
          routeSubClauses.push('route_prefix = ?');
          params.push(r);
        }
      }
      clauses.push(`(${routeSubClauses.join(' OR ')})`);
    }
  }

  // 4. AI Intent Tags (whitelisted; expand 工作/日常 to also match legacy 业务 rows)
  if (Array.isArray(filter.intents) && filter.intents.length > 0) {
    const validIntents = filter.intents
      .map((i) => String(i || '').trim())
      .filter((i) => VALID_INTENTS.has(i));
    if (validIntents.length > 0) {
      const expandedIntents = [...validIntents];
      if ((validIntents.includes('工作') || validIntents.includes('日常')) && !expandedIntents.includes('业务')) {
        expandedIntents.push('业务');
      }
      const placeholders = expandedIntents.map(() => '?').join(', ');
      clauses.push(`intent IN (${placeholders})`);
      params.push(...expandedIntents);
    }
  }

  // 5. Marketing status
  if (filter.marketing === 'non_marketing') {
    clauses.push('is_marketing = 0');
  } else if (filter.marketing === 'marketing_only') {
    clauses.push('is_marketing = 1');
  }

  // 6. Auth status
  if (filter.auth === 'verified') {
    clauses.push('(spf_pass = 1 AND dkim_pass = 1)');
  } else if (filter.auth === 'unverified') {
    clauses.push('(spf_pass = 0 OR dkim_pass = 0)');
  }

  // 7. Forward status
  if (
    filter.forwardStatus &&
    filter.forwardStatus !== 'all' &&
    VALID_FORWARD_STATUSES.has(filter.forwardStatus)
  ) {
    clauses.push('forward_status = ?');
    params.push(filter.forwardStatus);
  }

  // 8. Sender or domain filter (supports comma/space separated tokens)
  if (filter.senderOrDomain && filter.senderOrDomain.trim().length > 0) {
    const tokens = filter.senderOrDomain
      .trim()
      .slice(0, 300)
      .split(/[\s,;]+/)
      .map((t) => t.trim().toLowerCase())
      .filter((t) => t.length > 0 && t.length <= MAX_SEARCH_TERM_LEN)
      .slice(0, MAX_FILTER_SENDERS);

    if (tokens.length > 0) {
      const senderSubClauses: string[] = [];
      for (const tok of tokens) {
        if (tok.startsWith('@')) {
          const dom = tok.slice(1);
          if (dom) {
            senderSubClauses.push('from_domain = ?');
            params.push(dom);
          }
        } else if (tok.includes('@')) {
          senderSubClauses.push('from_addr = ?');
          params.push(tok);
        } else {
          senderSubClauses.push("(from_domain = ? OR from_addr LIKE ? ESCAPE '\\')");
          params.push(tok, `%${escapeSqlLike(tok)}%`);
        }
      }
      if (senderSubClauses.length > 0) {
        clauses.push(`(${senderSubClauses.join(' OR ')})`);
      }
    }
  }

  // 9. Keyword search across subject, body_text, and ai_summary
  if (filter.keyword && filter.keyword.trim().length > 0) {
    const kw = filter.keyword.trim().slice(0, MAX_SEARCH_TERM_LEN);
    const pattern = `%${escapeSqlLike(kw)}%`;
    clauses.push(
      "(subject LIKE ? ESCAPE '\\' OR body_text LIKE ? ESCAPE '\\' OR COALESCE(ai_summary, '') LIKE ? ESCAPE '\\')"
    );
    params.push(pattern, pattern, pattern);
  }

  // 10. Keyset cursor pagination (ordered by created_at DESC, id DESC)
  if (options.cursor) {
    clauses.push('(created_at < ? OR (created_at = ? AND id < ?))');
    params.push(options.cursor.createdAt, options.cursor.createdAt, options.cursor.id);
  }

  return {
    whereSql: `WHERE ${clauses.join(' AND ')}`,
    params,
  };
}

/**
 * Insert or ignore an email record into the partitioned D1 archive table.
 * Never throws; returns false if D1 is absent or write fails.
 */
export async function insertEmailArchive(
  db: D1Database | undefined,
  record: EmailArchiveRecord
): Promise<boolean> {
  if (!db || typeof db.prepare !== 'function') return false;

  try {
    const id = String(record.id || '').trim();
    if (!id) return false;

    const partitionKey = resolveDbPartition(record.partitionKey);
    const direction: EmailDirection = VALID_DIRECTIONS.has(record.direction)
      ? record.direction
      : 'inbound';
    const forwardStatus: ForwardStatus = VALID_FORWARD_STATUSES.has(record.forwardStatus)
      ? record.forwardStatus
      : 'none';

    const stmt = db.prepare(
      `INSERT OR IGNORE INTO ${ARCHIVE_TABLE} (
        id, partition_key, direction, created_at, from_addr, from_raw, from_domain,
        to_addr, route_prefix, route_tag, product_name, intent, is_marketing,
        spf_pass, dkim_pass, forward_status, forwarded_to,
        subject, snippet, body_text, ai_summary, ai_translation, message_id
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );

    await stmt
      .bind(
        id.slice(0, 128),
        partitionKey,
        direction,
        Math.floor(record.createdAt || Date.now()),
        (record.fromAddr || '').trim().toLowerCase().slice(0, 320),
        (record.fromRaw || '').trim().slice(0, MAX_RAW_ADDR_CHARS),
        (record.fromDomain || '').trim().toLowerCase().slice(0, 255),
        (record.toAddr || '').trim().toLowerCase().slice(0, 320),
        (record.routePrefix || '').trim().toLowerCase().slice(0, 120),
        (record.routeTag || '').trim().slice(0, 64),
        (record.productName || '').trim().slice(0, 120),
        (record.intent || '日常').trim().slice(0, 32),
        record.isMarketing ? 1 : 0,
        record.spfPass ? 1 : 0,
        record.dkimPass ? 1 : 0,
        forwardStatus,
        (record.forwardedTo || '').trim().toLowerCase().slice(0, 320),
        (record.subject || '').slice(0, MAX_SUBJECT_CHARS),
        (record.snippet || '').slice(0, MAX_SNIPPET_CHARS),
        (record.bodyText || '').slice(0, MAX_BODY_TEXT_CHARS),
        record.aiSummary ? String(record.aiSummary).slice(0, 20_000) : null,
        record.aiTranslation ? String(record.aiTranslation).slice(0, 100_000) : null,
        record.messageId ? String(record.messageId).slice(0, 500) : null
      )
      .run();

    return true;
  } catch (err) {
    console.error('[D1Archive] Failed to insert email archive:', err);
    return false;
  }
}

/**
 * Sync generated AI summary or translation back into partitioned D1 archive.
 */
export async function updateEmailArchiveAi(
  db: D1Database | undefined,
  id: string,
  updates: { aiSummary?: string; aiTranslation?: string },
  partitionKey?: string
): Promise<boolean> {
  if (!db || typeof db.prepare !== 'function' || !id) return false;

  const setParts: string[] = [];
  const params: Array<string | number> = [];

  if (typeof updates.aiSummary === 'string') {
    setParts.push('ai_summary = ?');
    params.push(updates.aiSummary.slice(0, 20_000));
  }
  if (typeof updates.aiTranslation === 'string') {
    setParts.push('ai_translation = ?');
    params.push(updates.aiTranslation.slice(0, 100_000));
  }

  if (setParts.length === 0) return false;
  params.push(id.trim(), resolveDbPartition(partitionKey));

  try {
    await db
      .prepare(`UPDATE ${ARCHIVE_TABLE} SET ${setParts.join(', ')} WHERE id = ? AND partition_key = ?`)
      .bind(...params)
      .run();
    return true;
  } catch (err) {
    console.error('[D1Archive] Failed to update AI cache in D1:', err);
    return false;
  }
}

/**
 * Count matched emails via covering index and estimate payload size without scanning body blobs.
 */
export async function getExportStats(
  db: D1Database | undefined,
  filter: ExportFilterOptions,
  now?: number
): Promise<ExportStatsResult> {
  if (!db || typeof db.prepare !== 'function') {
    return { totalCount: 0, estimatedBytes: 0 };
  }

  try {
    const { whereSql, params } = buildExportWhereClause(filter, { now });
    const sql = `SELECT COUNT(*) AS total FROM ${ARCHIVE_TABLE} ${whereSql}`;
    const row = await db.prepare(sql).bind(...params).first<{ total: number }>();

    const totalCount = Number(row?.total || 0);
    const avgRecordBytes = filter.scope === 'metadata' ? 512 : 4096;
    return {
      totalCount,
      estimatedBytes: totalCount * avgRecordBytes,
    };
  } catch (err) {
    console.error('[D1Archive] Failed to query export stats:', err);
    return { totalCount: 0, estimatedBytes: 0 };
  }
}

function mapArchiveRow(r: Record<string, any>): EmailArchiveRecord {
  return {
    id: String(r.id),
    partitionKey: String(r.partition_key || DEFAULT_DB_PARTITION),
    direction: (r.direction === 'outbound' ? 'outbound' : 'inbound') as EmailDirection,
    createdAt: Number(r.created_at),
    fromAddr: String(r.from_addr || ''),
    fromRaw: String(r.from_raw || ''),
    fromDomain: String(r.from_domain || ''),
    toAddr: String(r.to_addr || ''),
    routePrefix: String(r.route_prefix || ''),
    routeTag: String(r.route_tag || ''),
    productName: String(r.product_name || ''),
    intent: String(r.intent || '日常'),
    isMarketing: Boolean(r.is_marketing),
    spfPass: Boolean(r.spf_pass),
    dkimPass: Boolean(r.dkim_pass),
    forwardStatus: (VALID_FORWARD_STATUSES.has(r.forward_status)
      ? r.forward_status
      : 'none') as ForwardStatus,
    forwardedTo: r.forwarded_to ? String(r.forwarded_to) : '',
    subject: String(r.subject || ''),
    snippet: String(r.snippet || ''),
    bodyText: String(r.body_text || ''),
    aiSummary: r.ai_summary ?? null,
    aiTranslation: r.ai_translation ?? null,
    messageId: r.message_id ?? null,
  };
}

/**
 * Fetch a single archived email record by ID within the active partition.
 */
export async function getEmailArchiveById(
  db: D1Database | undefined,
  id: string,
  partitionKey?: string
): Promise<EmailArchiveRecord | null> {
  if (!db || typeof db.prepare !== 'function' || !id) return null;
  const cleanId = id.trim();
  if (!cleanId) return null;

  try {
    const partition = resolveDbPartition(partitionKey);
    const row = await db
      .prepare(
        `SELECT
           id, partition_key, direction, created_at, from_addr, from_raw, from_domain,
           to_addr, route_prefix, route_tag, product_name, intent, is_marketing,
           spf_pass, dkim_pass, forward_status, forwarded_to, subject,
           snippet, body_text, ai_summary, ai_translation, message_id
         FROM ${ARCHIVE_TABLE}
         WHERE id = ? AND partition_key = ?
         LIMIT 1`
      )
      .bind(cleanId, partition)
      .first<Record<string, any>>();

    return row ? mapArchiveRow(row) : null;
  } catch (err) {
    console.error('[D1Archive] Failed to get email archive by id:', err);
    return null;
  }
}

/**
 * Query a batch of archived emails using keyset pagination (created_at DESC, id DESC).
 */
export async function queryEmailsBatch(
  db: D1Database | undefined,
  filter: ExportFilterOptions,
  options: { cursor?: ExportCursor; limit?: number; now?: number } = {}
): Promise<{ rows: EmailArchiveRecord[]; nextCursor: ExportCursor | null; hasMore: boolean }> {
  if (!db || typeof db.prepare !== 'function') {
    return { rows: [], nextCursor: null, hasMore: false };
  }

  const batchLimit = Math.min(Math.max(1, Math.floor(options.limit ?? 200)), 500);
  const isFull = filter.scope !== 'metadata' && filter.scope !== 'preview';
  const isPreview = filter.scope === 'preview';

  try {
    const { whereSql, params } = buildExportWhereClause(filter, {
      cursor: options.cursor,
      now: options.now,
    });

    const bodyCols = isFull
      ? 'snippet, body_text, ai_translation'
      : isPreview
        ? 'snippet, SUBSTR(body_text, 1, 240) AS body_text, NULL AS ai_translation'
        : "'' AS snippet, '' AS body_text, NULL AS ai_translation";
    const sql = `
      SELECT
        id, partition_key, direction, created_at, from_addr, from_raw, from_domain,
        to_addr, route_prefix, route_tag, product_name, intent, is_marketing,
        spf_pass, dkim_pass, forward_status, forwarded_to, subject,
        ${bodyCols}, ai_summary, message_id
      FROM ${ARCHIVE_TABLE}
      ${whereSql}
      ORDER BY created_at DESC, id DESC
      LIMIT ?
    `;

    const result = await db
      .prepare(sql)
      .bind(...params, batchLimit + 1)
      .all<Record<string, any>>();

    const rawRows = result?.results || [];
    const hasMore = rawRows.length > batchLimit;
    const sliced = hasMore ? rawRows.slice(0, batchLimit) : rawRows;

    const rows: EmailArchiveRecord[] = sliced.map(mapArchiveRow);

    const last = rows[rows.length - 1];
    const nextCursor = hasMore && last ? { createdAt: last.createdAt, id: last.id } : null;

    return { rows, nextCursor, hasMore };
  } catch (err) {
    console.error('[D1Archive] Failed to query emails batch:', err);
    return { rows: [], nextCursor: null, hasMore: false };
  }
}

/**
 * List distinct route prefixes archived in the active partition ordered by count descending.
 */
export async function getDistinctArchiveRoutes(
  db: D1Database | undefined,
  limit: number = 20,
  partitionKey?: string
): Promise<Array<{ prefix: string; tag: string; count: number }>> {
  if (!db || typeof db.prepare !== 'function') return [];

  try {
    const safeLimit = Math.min(Math.max(1, Math.floor(limit)), 50);
    const partition = resolveDbPartition(partitionKey);
    const res = await db
      .prepare(
        `SELECT route_prefix, COUNT(*) AS cnt
         FROM ${ARCHIVE_TABLE}
         WHERE partition_key = ? AND route_prefix != ''
         GROUP BY route_prefix
         ORDER BY cnt DESC
         LIMIT ?`
      )
      .bind(partition, safeLimit)
      .all<{ route_prefix: string; cnt: number }>();

    return (res?.results || []).map((r) => ({
      prefix: String(r.route_prefix || ''),
      tag: '',
      count: Number(r.cnt || 0),
    }));
  } catch (err) {
    console.error('[D1Archive] Failed to list distinct routes:', err);
    return [];
  }
}

/**
 * Query recent unique non-marketing inbound sender addresses from D1 (zero KV writes).
 */
export async function getRecentInboundSendersFromDb(
  db: D1Database | undefined,
  partitionKey?: string,
  limit: number = 5
): Promise<string[]> {
  if (!db || typeof db.prepare !== 'function') return [];

  try {
    const partition = resolveDbPartition(partitionKey);
    const safeLimit = Math.min(Math.max(1, Math.floor(limit)), 20);
    const res = await db
      .prepare(
        `SELECT from_addr, MAX(created_at) AS latest_at
         FROM ${ARCHIVE_TABLE}
         WHERE partition_key = ? AND direction = 'inbound' AND is_marketing = 0 AND from_addr != ''
         GROUP BY from_addr
         ORDER BY latest_at DESC
         LIMIT ?`
      )
      .bind(partition, safeLimit)
      .all<{ from_addr: string }>();

    return (res?.results || [])
      .map((r) => String(r.from_addr || '').trim().toLowerCase())
      .filter(Boolean);
  } catch (err) {
    console.error('[D1Archive] Failed to query recent inbound senders:', err);
    return [];
  }
}

export interface RecentContactRow {
  address: string;
  latestAt: number;
}

/**
 * Query recent unique non-marketing inbound sender addresses with timestamps from D1.
 */
export async function getRecentInboundContactsFromDb(
  db: D1Database | undefined,
  partitionKey?: string,
  limit: number = 30
): Promise<RecentContactRow[]> {
  if (!db || typeof db.prepare !== 'function') return [];

  try {
    const partition = resolveDbPartition(partitionKey);
    const safeLimit = Math.min(Math.max(1, Math.floor(limit)), 50);
    const res = await db
      .prepare(
        `SELECT from_addr, MAX(created_at) AS latest_at
         FROM ${ARCHIVE_TABLE}
         WHERE partition_key = ? AND direction = 'inbound' AND is_marketing = 0 AND from_addr != ''
         GROUP BY from_addr
         ORDER BY latest_at DESC
         LIMIT ?`
      )
      .bind(partition, safeLimit)
      .all<{ from_addr: string; latest_at: number }>();

    return (res?.results || [])
      .map((r) => ({
        address: String(r.from_addr || '').trim().toLowerCase(),
        latestAt: Number(r.latest_at || 0),
      }))
      .filter((r) => Boolean(r.address));
  } catch (err) {
    console.error('[D1Archive] Failed to query recent inbound contacts:', err);
    return [];
  }
}

/**
 * Query recent unique outbound recipient addresses with timestamps from D1 (zero KV writes).
 */
export async function getRecentOutboundContactsFromDb(
  db: D1Database | undefined,
  partitionKey?: string,
  limit: number = 30
): Promise<RecentContactRow[]> {
  if (!db || typeof db.prepare !== 'function') return [];

  try {
    const partition = resolveDbPartition(partitionKey);
    const safeLimit = Math.min(Math.max(1, Math.floor(limit)), 50);
    const res = await db
      .prepare(
        `SELECT to_addr, MAX(created_at) AS latest_at
         FROM ${ARCHIVE_TABLE}
         WHERE partition_key = ? AND direction = 'outbound' AND to_addr != ''
         GROUP BY to_addr
         ORDER BY latest_at DESC
         LIMIT ?`
      )
      .bind(partition, safeLimit)
      .all<{ to_addr: string; latest_at: number }>();

    return (res?.results || [])
      .map((r) => ({
        address: String(r.to_addr || '').trim().toLowerCase(),
        latestAt: Number(r.latest_at || 0),
      }))
      .filter((r) => Boolean(r.address));
  } catch (err) {
    console.error('[D1Archive] Failed to query recent outbound contacts:', err);
    return [];
  }
}

/**
 * Query most frequent inbound sender addresses from D1 ordered by email count descending.
 */
export async function getTopInboundSendersFromDb(
  db: D1Database | undefined,
  partitionKey?: string,
  limit: number = 6
): Promise<Array<{ email: string; count: number }>> {
  if (!db || typeof db.prepare !== 'function') return [];

  try {
    const partition = resolveDbPartition(partitionKey);
    const safeLimit = Math.min(Math.max(1, Math.floor(limit)), 20);
    const res = await db
      .prepare(
        `SELECT from_addr, COUNT(*) AS cnt, MAX(created_at) AS latest_at
         FROM ${ARCHIVE_TABLE}
         WHERE partition_key = ? AND direction = 'inbound' AND from_addr != ''
         GROUP BY from_addr
         ORDER BY cnt DESC, latest_at DESC
         LIMIT ?`
      )
      .bind(partition, safeLimit)
      .all<{ from_addr: string; cnt: number }>();

    return (res?.results || [])
      .map((r) => ({
        email: String(r.from_addr || '').trim().toLowerCase(),
        count: Number(r.cnt || 0),
      }))
      .filter((r) => Boolean(r.email));
  } catch (err) {
    console.error('[D1Archive] Failed to query top inbound senders:', err);
    return [];
  }
}
