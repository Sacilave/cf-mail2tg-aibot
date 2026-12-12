/**
 * =============================================================================
 * Module: src/exporter.ts
 * Description: Secure multi-format (CSV, JSON, Markdown) email export engine
 *              with CSV formula injection defense, Markdown fence isolation,
 *              and memory-safe keyset-paginated chunking.
 * =============================================================================
 */

import { queryEmailsBatch } from './db';
import type {
  EmailArchiveRecord,
  ExportCursor,
  ExportFilterOptions,
  ExportFormat,
  ExportScope,
} from './types';

export const DEFAULT_MAX_CHUNK_BYTES = 6 * 1024 * 1024; // 6 MB safe ceiling (< TG 50 MB & Worker 128 MB RAM)
export const DEFAULT_MAX_RECORDS_PER_CHUNK = 1000;
export const DEFAULT_MAX_FILES_PER_RUN = 30; // Keep subrequests well under CF Workers 50 free-tier limit
export const DEFAULT_MAX_CHUNKS = 20;

export interface ExportChunkMetadata {
  exportedAtIso: string;
  filterSummary: string;
  partIndex: number;
  scope: ExportScope;
}

export interface GeneratedExportFile {
  format: 'csv' | 'json' | 'markdown';
  fileName: string;
  mimeType: string;
  content: string;
  byteLength: number;
  recordCount: number;
  partIndex: number;
}

export interface StreamExportResult {
  totalExported: number;
  totalFilesSent: number;
  totalParts: number;
  truncated: boolean;
  nextCursor: ExportCursor | null;
}

const textEncoder = new TextEncoder();

export function utf8ByteLength(str: string): number {
  return textEncoder.encode(str).byteLength;
}

/**
 * Strict filename sanitizer: allow only [a-zA-Z0-9_-] to prevent path traversal or header injection.
 */
export function sanitizeExportFileName(raw: string, fallback: string = 'export'): string {
  const cleaned = String(raw || '').replace(/[^a-zA-Z0-9_-]+/g, '_').replace(/^_+|_+$/g, '');
  return cleaned.slice(0, 80) || fallback;
}

/**
 * Sanitize a single CSV cell with RFC 4180 escaping AND CSV Formula Injection (DDE) defense.
 * Any value starting with =, +, -, @, \t, or \r (even after leading spaces) is prefixed with '.
 */
export function sanitizeCsvCell(value: unknown): string {
  if (value === null || value === undefined) return '';
  let str = String(value);

  // Formula injection defense: check leading dangerous characters or whitespace + formula trigger
  if (/^[\s\u00A0]*[=+\-@\t\r\n]/.test(str)) {
    str = `'${str}`;
  }

  // RFC 4180 quoting if cell contains quote, comma, newline, or starts with quote guard
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Escape inline text for Markdown tables & headings (prevents raw HTML XSS and table breakage).
 */
export function escapeMarkdownInline(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/[\r\n]+/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/([|`*_{}[\]()#<>])/g, '\\$1')
    .trim();
}

/**
 * Return a safe fenced code block whose backtick fence length exceeds any run inside body.
 */
export function formatSafeMarkdownCodeBlock(body: string, lang: string = 'text'): string {
  const safeBody = String(body || '').replace(/\r\n/g, '\n');
  let maxTicks = 2;
  const matches = safeBody.match(/`+/g);
  if (matches) {
    for (const m of matches) {
      if (m.length > maxTicks) maxTicks = m.length;
    }
  }
  const fence = '`'.repeat(maxTicks + 1);
  return `${fence}${lang}\n${safeBody}\n${fence}`;
}

/**
 * Build a concise human-readable summary of active ExportFilterOptions.
 */
export function describeExportFilters(filter: ExportFilterOptions): string {
  const parts: string[] = [];

  const timeLabels: Record<string, string> = {
    all: '全部时间',
    today: '今天 (UTC)',
    '7d': '近 7 天',
    '30d': '近 30 天',
    '90d': '近 90 天',
    custom: '自定义时间',
  };
  if (filter.timePreset === 'custom') {
    const s = filter.customStartMs ? new Date(filter.customStartMs).toISOString().slice(0, 10) : '...';
    const e = filter.customEndMs ? new Date(filter.customEndMs).toISOString().slice(0, 10) : '...';
    parts.push(`时间=${s}~${e}`);
  } else {
    parts.push(`时间=${timeLabels[filter.timePreset] || filter.timePreset}`);
  }

  if (filter.direction !== 'all') {
    parts.push(`方向=${filter.direction === 'inbound' ? '仅收信' : '仅发信'}`);
  }
  if (filter.routes.length > 0) {
    parts.push(`路由=${filter.routes.join(',')}`);
  }
  if (filter.intents.length > 0) {
    parts.push(`意图=${filter.intents.join(',')}`);
  }
  if (filter.marketing === 'non_marketing') {
    parts.push('营销=排除营销');
  } else if (filter.marketing === 'marketing_only') {
    parts.push('营销=仅营销');
  }
  if (filter.auth === 'verified') {
    parts.push('认证=SPF+DKIM通过');
  } else if (filter.auth === 'unverified') {
    parts.push('认证=未双过');
  }
  if (filter.forwardStatus !== 'all') {
    parts.push(`转发=${filter.forwardStatus}`);
  }
  if (filter.senderOrDomain) {
    parts.push(`发件人=${filter.senderOrDomain}`);
  }
  if (filter.keyword) {
    parts.push(`关键词=${filter.keyword}`);
  }
  parts.push(`粒度=${filter.scope === 'metadata' ? '仅元数据' : '完整正文'}`);

  return parts.join(' | ');
}

/**
 * Format records as UTF-8 BOM CSV with Formula Injection protection.
 */
export function formatEmailsAsCsv(
  records: EmailArchiveRecord[],
  scope: ExportScope = 'full'
): string {
  const headers = [
    'id',
    'direction',
    'created_at_iso',
    'from_addr',
    'from_raw',
    'from_domain',
    'to_addr',
    'route_prefix',
    'route_tag',
    'product_name',
    'intent',
    'is_marketing',
    'spf_pass',
    'dkim_pass',
    'forward_status',
    'subject',
    'ai_summary',
  ];
  if (scope === 'full') {
    headers.push('body_text');
  }

  const lines: string[] = [headers.join(',')];
  for (const r of records) {
    const iso = Number.isFinite(r.createdAt) ? new Date(r.createdAt).toISOString() : '';
    const row: unknown[] = [
      r.id,
      r.direction,
      iso,
      r.fromAddr,
      r.fromRaw,
      r.fromDomain,
      r.toAddr,
      r.routePrefix,
      r.routeTag,
      r.productName,
      r.intent,
      r.isMarketing ? 'true' : 'false',
      r.spfPass ? 'true' : 'false',
      r.dkimPass ? 'true' : 'false',
      r.forwardStatus,
      r.subject,
      r.aiSummary || '',
    ];
    if (scope === 'full') {
      row.push(r.bodyText || '');
    }
    lines.push(row.map(sanitizeCsvCell).join(','));
  }

  // UTF-8 BOM ensures Excel opens Chinese/Unicode cleanly without garbled text
  return '\uFEFF' + lines.join('\r\n') + '\r\n';
}

/**
 * Format records as structured JSON.
 */
export function formatEmailsAsJson(
  records: EmailArchiveRecord[],
  meta: ExportChunkMetadata
): string {
  const payload = {
    schema_version: '1.0',
    exported_at: meta.exportedAtIso,
    filters: meta.filterSummary,
    scope: meta.scope,
    part_index: meta.partIndex,
    count: records.length,
    emails: records.map((r) => {
      const base: Record<string, unknown> = {
        id: r.id,
        direction: r.direction,
        created_at: Number.isFinite(r.createdAt) ? new Date(r.createdAt).toISOString() : null,
        created_at_ms: r.createdAt,
        from: {
          address: r.fromAddr,
          raw: r.fromRaw,
          domain: r.fromDomain,
        },
        to: {
          address: r.toAddr,
          route_prefix: r.routePrefix,
          route_tag: r.routeTag,
          product_name: r.productName,
        },
        classification: {
          intent: r.intent,
          is_marketing: r.isMarketing,
        },
        auth: {
          spf_pass: r.spfPass,
          dkim_pass: r.dkimPass,
        },
        forward_status: r.forwardStatus,
        subject: r.subject,
        snippet: r.snippet,
        ai_summary: r.aiSummary ?? null,
        message_id: r.messageId ?? null,
      };
      if (meta.scope === 'full') {
        base.ai_translation = r.aiTranslation ?? null;
        base.body_text = r.bodyText || '';
      }
      return base;
    }),
  };

  return JSON.stringify(payload, null, 2);
}

/**
 * Format records as an obsidian/notion-friendly Markdown archive report with XSS/fence safety.
 */
export function formatEmailsAsMarkdown(
  records: EmailArchiveRecord[],
  meta: ExportChunkMetadata
): string {
  const lines: string[] = [
    `# 邮件数据归档导出报告 (Part ${meta.partIndex})`,
    '',
    `- **导出时间 (UTC)**: ${escapeMarkdownInline(meta.exportedAtIso)}`,
    `- **筛选条件**: ${escapeMarkdownInline(meta.filterSummary)}`,
    `- **导出粒度**: ${meta.scope === 'metadata' ? '仅元数据与摘要' : '完整正文'}`,
    `- **本卷邮件数**: ${records.length}`,
    '',
    '## 目录索引',
    '',
    '| # | 时间 (UTC) | 方向 | 意图 | 路由 | 发件人 | 主题 |',
    '| :---: | :--- | :---: | :---: | :--- | :--- | :--- |',
  ];

  records.forEach((r, idx) => {
    const t = Number.isFinite(r.createdAt)
      ? new Date(r.createdAt).toISOString().replace('T', ' ').slice(0, 19)
      : '-';
    const dir = r.direction === 'outbound' ? '发信' : '收信';
    lines.push(
      `| ${idx + 1} | ${t} | ${dir} | ${escapeMarkdownInline(r.intent)} | ${escapeMarkdownInline(r.routePrefix || r.toAddr)} | ${escapeMarkdownInline(r.fromAddr)} | ${escapeMarkdownInline(r.subject || '(无主题)')} |`
    );
  });

  lines.push('', '---', '');

  records.forEach((r, idx) => {
    const t = Number.isFinite(r.createdAt) ? new Date(r.createdAt).toISOString() : '';
    const authText = `SPF:${r.spfPass ? 'PASS' : 'FAIL'} / DKIM:${r.dkimPass ? 'PASS' : 'FAIL'}`;
    lines.push(`## ${idx + 1}. [${escapeMarkdownInline(r.intent)}] ${escapeMarkdownInline(r.subject || '(无主题)')}`);
    lines.push('');
    lines.push(`- **ID**: \`${escapeMarkdownInline(r.id)}\``);
    lines.push(`- **时间**: ${t}`);
    lines.push(`- **方向**: ${r.direction === 'outbound' ? '出站发信' : '入站收信'}`);
    lines.push(`- **发件人**: ${escapeMarkdownInline(r.fromRaw || r.fromAddr)} (\`${escapeMarkdownInline(r.fromDomain)}\`)`);
    lines.push(`- **收件路由**: \`${escapeMarkdownInline(r.toAddr)}\` (${escapeMarkdownInline(r.routeTag)} / ${escapeMarkdownInline(r.routePrefix)})`);
    lines.push(`- **安全认证**: ${authText} | **营销标记**: ${r.isMarketing ? '是' : '否'} | **转发状态**: ${escapeMarkdownInline(r.forwardStatus)}`);

    if (r.aiSummary) {
      lines.push('');
      lines.push('**AI 摘要**:');
      const quotedSummary = String(r.aiSummary)
        .replace(/\r\n/g, '\n')
        .split('\n')
        .map((line) => `> ${escapeMarkdownInline(line)}`)
        .join('\n');
      lines.push(quotedSummary);
    }

    if (meta.scope === 'full') {
      lines.push('');
      lines.push('**正文内容**:');
      lines.push('');
      lines.push(formatSafeMarkdownCodeBlock(r.bodyText || r.snippet || '(空正文)', 'text'));
    }

    lines.push('', '---', '');
  });

  return lines.join('\n');
}

function resolveFormatsList(format: ExportFormat): Array<'csv' | 'json' | 'markdown'> {
  if (format === 'all') return ['csv', 'json', 'markdown'];
  return [format];
}

function buildFileForFormat(
  format: 'csv' | 'json' | 'markdown',
  records: EmailArchiveRecord[],
  meta: ExportChunkMetadata,
  stamp: string
): GeneratedExportFile {
  const baseName = sanitizeExportFileName(`mail_export_${stamp}_p${meta.partIndex}`);
  if (format === 'csv') {
    const content = formatEmailsAsCsv(records, meta.scope);
    return {
      format,
      fileName: `${baseName}.csv`,
      mimeType: 'text/csv; charset=utf-8',
      content,
      byteLength: utf8ByteLength(content),
      recordCount: records.length,
      partIndex: meta.partIndex,
    };
  }
  if (format === 'json') {
    const content = formatEmailsAsJson(records, meta);
    return {
      format,
      fileName: `${baseName}.json`,
      mimeType: 'application/json; charset=utf-8',
      content,
      byteLength: utf8ByteLength(content),
      recordCount: records.length,
      partIndex: meta.partIndex,
    };
  }
  const content = formatEmailsAsMarkdown(records, meta);
  return {
    format,
    fileName: `${baseName}.md`,
    mimeType: 'text/markdown; charset=utf-8',
    content,
    byteLength: utf8ByteLength(content),
    recordCount: records.length,
    partIndex: meta.partIndex,
  };
}

/**
 * Estimate single record's worst-case serialized byte overhead to chunk safely before OOM.
 */
function estimateRecordBytes(r: EmailArchiveRecord, scope: ExportScope): number {
  const metaSize =
    (r.subject?.length || 0) * 3 +
    (r.aiSummary?.length || 0) * 3 +
    (r.fromRaw?.length || 0) * 2 +
    512;
  if (scope === 'metadata') return metaSize;
  return (
    metaSize +
    (r.snippet?.length || 0) * 3 +
    (r.aiTranslation?.length || 0) * 3 +
    (r.bodyText?.length || 0) * 3
  );
}

/**
 * Stream D1 archived emails in keyset-paginated batches, chunk safely within memory/size/subrequest caps,
 * and invoke `onFile` for each generated export file before releasing chunk memory.
 */
export async function streamExportFiles(
  db: D1Database | undefined,
  filter: ExportFilterOptions,
  onFile: (file: GeneratedExportFile) => Promise<void>,
  options: {
    maxChunkBytes?: number;
    maxRecordsPerChunk?: number;
    maxChunks?: number;
    batchSize?: number;
    startCursor?: ExportCursor;
    onChunkComplete?: () => Promise<void>;
    now?: number;
  } = {}
): Promise<StreamExportResult> {
  const formats = resolveFormatsList(filter.format);
  const maxChunkBytes = options.maxChunkBytes ?? DEFAULT_MAX_CHUNK_BYTES;
  const maxRecordsPerChunk = options.maxRecordsPerChunk ?? DEFAULT_MAX_RECORDS_PER_CHUNK;
  const defaultChunksForFormats = Math.max(
    1,
    Math.min(DEFAULT_MAX_CHUNKS, Math.floor(DEFAULT_MAX_FILES_PER_RUN / formats.length))
  );
  const maxChunks = options.maxChunks ?? defaultChunksForFormats;
  const batchSize = options.batchSize ?? (filter.scope === 'metadata' ? 200 : 50);
  const now = options.now ?? Date.now();

  const exportedAtIso = new Date(now).toISOString();
  const stamp = exportedAtIso.replace(/[-:T]/g, '').slice(0, 12);
  const filterSummary = describeExportFilters(filter);

  let cursor: ExportCursor | undefined = options.startCursor;
  let totalExported = 0;
  let totalFilesSent = 0;
  let partIndex = 0;
  let truncated = false;
  let resumeCursor: ExportCursor | null = null;

  let chunkBuffer: EmailArchiveRecord[] = [];
  let chunkEstBytes = 0;

  const flushChunk = async (): Promise<boolean> => {
    if (chunkBuffer.length === 0) return true;
    partIndex += 1;
    const meta: ExportChunkMetadata = {
      exportedAtIso,
      filterSummary,
      partIndex,
      scope: filter.scope,
    };

    for (const fmt of formats) {
      const file = buildFileForFormat(fmt, chunkBuffer, meta, stamp);
      await onFile(file);
      totalFilesSent += 1;
    }

    totalExported += chunkBuffer.length;
    const last = chunkBuffer[chunkBuffer.length - 1];
    resumeCursor = last ? { createdAt: last.createdAt, id: last.id } : null;
    chunkBuffer = [];
    chunkEstBytes = 0;

    if (options.onChunkComplete) {
      await options.onChunkComplete();
    }

    return partIndex < maxChunks;
  };

  while (true) {
    const batch = await queryEmailsBatch(db, filter, {
      cursor,
      limit: batchSize,
      now,
    });

    if (batch.rows.length === 0) {
      break;
    }

    for (const row of batch.rows) {
      const est = estimateRecordBytes(row, filter.scope);

      // Flush before adding if current chunk would exceed size or record count cap
      if (
        chunkBuffer.length > 0 &&
        (chunkEstBytes + est > maxChunkBytes || chunkBuffer.length >= maxRecordsPerChunk)
      ) {
        const canContinue = await flushChunk();
        if (!canContinue) {
          truncated = true;
          break;
        }
      }

      chunkBuffer.push(row);
      chunkEstBytes += est;
    }

    if (truncated) {
      break;
    }

    if (!batch.hasMore || !batch.nextCursor) {
      break;
    }
    cursor = batch.nextCursor;
  }

  if (!truncated && chunkBuffer.length > 0) {
    await flushChunk();
  }

  return {
    totalExported,
    totalFilesSent,
    totalParts: partIndex,
    truncated,
    nextCursor: truncated ? resumeCursor : null,
  };
}
