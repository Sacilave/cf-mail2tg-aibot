import { describe, it, expect } from 'vitest';
import {
  formatEmailsAsCsv,
  formatEmailsAsJson,
  formatEmailsAsMarkdown,
  formatSafeMarkdownCodeBlock,
  sanitizeCsvCell,
  sanitizeExportFileName,
  streamExportFiles,
  type GeneratedExportFile,
} from '../src/exporter';
import { createDefaultExportFilter } from '../src/db';
import type { EmailArchiveRecord } from '../src/types';

function makeRecord(id: string, overrides: Partial<EmailArchiveRecord> = {}): EmailArchiveRecord {
  return {
    id,
    direction: 'inbound',
    createdAt: Date.UTC(2026, 11, 9, 10, 0, 0),
    fromAddr: 'sender@example.com',
    fromRaw: 'Sender <sender@example.com>',
    fromDomain: 'example.com',
    toAddr: 'support@example.com',
    routePrefix: 'support',
    routeTag: '客服',
    productName: 'Customer Support',
    intent: '业务',
    isMarketing: false,
    spfPass: true,
    dkimPass: true,
    forwardStatus: 'forwarded',
    forwardedTo: 'private-secret@gmail.com',
    subject: 'Order Question',
    snippet: 'Hello world',
    bodyText: 'Hello world body',
    aiSummary: 'Customer asks about order.',
    aiTranslation: null,
    messageId: '<msg@example.com>',
    ...overrides,
  };
}

describe('Secure Multi-Format Exporter (src/exporter.ts)', () => {
  it('sanitizeCsvCell 应严格防御 Excel/DDE 公式注入并遵循 RFC 4180 转义', () => {
    expect(sanitizeCsvCell('=CMD("calc")')).toBe('"\'=CMD(""calc"")"');
    expect(sanitizeCsvCell('+1+1')).toBe("'+1+1");
    expect(sanitizeCsvCell('-2+3')).toBe("'-2+3");
    expect(sanitizeCsvCell('@SUM(A1:A2)')).toBe("'@SUM(A1:A2)");
    expect(sanitizeCsvCell('\t=evil')).toBe("'\t=evil");
    expect(sanitizeCsvCell('\r=evil')).toBe('"\'\r=evil"');
    expect(sanitizeCsvCell(' \t=combo')).toBe("' \t=combo");
    expect(sanitizeCsvCell('\n=newline_formula')).toBe('"\'\n=newline_formula"');
    expect(sanitizeCsvCell('  =leading_space')).toBe("'  =leading_space");
    expect(sanitizeCsvCell('normal, "quoted"\nline')).toBe('"normal, ""quoted""\nline"');
    expect(sanitizeCsvCell(null)).toBe('');
  });

  it('sanitizeExportFileName 应阻止路径穿越与非法头字符', () => {
    expect(sanitizeExportFileName('../../etc/passwd\r\n')).toBe('etc_passwd');
    expect(sanitizeExportFileName('mail_export_20261209_p1')).toBe('mail_export_20261209_p1');
  });

  it('formatEmailsAsCsv 应包含 UTF-8 BOM、隐藏私人 forwarded_to、并防御主题公式注入', () => {
    const rec = makeRecord('r1', {
      subject: '=HYPERLINK("http://evil.com","Click")',
      bodyText: 'Line 1\n=1+1',
    });

    const csv = formatEmailsAsCsv([rec], 'full');
    expect(csv.startsWith('\uFEFF')).toBe(true);
    expect(csv).not.toContain('private-secret@gmail.com');
    expect(csv).not.toContain('forwarded_to');
    expect(csv).toContain('"\'=HYPERLINK(""http://evil.com"",""Click"")"');
    expect(csv).toContain('body_text');

    const metaCsv = formatEmailsAsCsv([rec], 'metadata');
    expect(metaCsv).not.toContain('body_text');
    expect(metaCsv).not.toContain('Line 1');
  });

  it('formatEmailsAsJson 应输出合法可解析 JSON 且遵循 full/metadata 粒度', () => {
    const rec = makeRecord('r1');
    const jsonStr = formatEmailsAsJson([rec], {
      exportedAtIso: '2026-12-09T10:00:00.000Z',
      filterSummary: '时间=全部时间',
      partIndex: 1,
      scope: 'full',
    });
    const parsed = JSON.parse(jsonStr);
    expect(parsed.count).toBe(1);
    expect(parsed.emails[0].body_text).toBe('Hello world body');
    expect(JSON.stringify(parsed)).not.toContain('private-secret@gmail.com');

    const metaJson = JSON.parse(
      formatEmailsAsJson([rec], {
        exportedAtIso: '2026-12-09T10:00:00.000Z',
        filterSummary: '时间=全部时间',
        partIndex: 1,
        scope: 'metadata',
      })
    );
    expect(metaJson.emails[0].body_text).toBeUndefined();
    expect(metaJson.emails[0].ai_summary).toBe('Customer asks about order.');
  });

  it('formatEmailsAsMarkdown 与 formatSafeMarkdownCodeBlock 应防御表格破坏、XSS 与反引号逃逸', () => {
    const bodyWithTripleTicks = 'Code:\n```\nconsole.log(1)\n```\n<script>alert(1)</script>';
    const fenced = formatSafeMarkdownCodeBlock(bodyWithTripleTicks, 'text');
    expect(fenced.startsWith('````text\n')).toBe(true);
    expect(fenced.endsWith('\n````')).toBe(true);

    const md = formatEmailsAsMarkdown(
      [
        makeRecord('r1', {
          subject: 'Evil | <script>alert(1)</script>',
          bodyText: bodyWithTripleTicks,
        }),
      ],
      {
        exportedAtIso: '2026-12-09T10:00:00.000Z',
        filterSummary: '时间=全部时间',
        partIndex: 1,
        scope: 'full',
      }
    );

    expect(md).toContain('Evil \\| \\<script\\>alert\\(1\\)\\</script\\>');
    expect(md).toContain('````text');
    expect(md).not.toContain('private-secret@gmail.com');
  });

  it('streamExportFiles 应按分卷阈值流式切片并支持三格式同时导出', async () => {
    const records = Array.from({ length: 5 }, (_, i) =>
      makeRecord(`id-${i}`, {
        createdAt: 10_000 - i * 1000,
        bodyText: `Body #${i} ` + 'x'.repeat(200),
      })
    );

    const mockDb = {
      prepare(sql: string) {
        let params: any[] = [];
        return {
          bind(...p: any[]) {
            params = p;
            return this;
          },
          async all<T>() {
            let list = [...records];
            if (sql.includes('created_at < ?')) {
              const cTs = Number(params[params.length - 4]);
              const cId = String(params[params.length - 2]);
              list = list.filter((r) => r.createdAt < cTs || (r.createdAt === cTs && r.id < cId));
            }
            const limit = Number(params[params.length - 1]);
            const results = list.slice(0, limit).map((r) => ({
              id: r.id,
              direction: r.direction,
              created_at: r.createdAt,
              from_addr: r.fromAddr,
              from_raw: r.fromRaw,
              from_domain: r.fromDomain,
              to_addr: r.toAddr,
              route_prefix: r.routePrefix,
              route_tag: r.routeTag,
              product_name: r.productName,
              intent: r.intent,
              is_marketing: 0,
              spf_pass: 1,
              dkim_pass: 1,
              forward_status: r.forwardStatus,
              subject: r.subject,
              snippet: r.snippet,
              body_text: r.bodyText,
              ai_summary: r.aiSummary,
              ai_translation: r.aiTranslation,
              message_id: r.messageId,
            }));
            return { results: results as unknown as T[] };
          },
        };
      },
    } as unknown as D1Database;

    const generated: GeneratedExportFile[] = [];
    const res = await streamExportFiles(
      mockDb,
      { ...createDefaultExportFilter(), format: 'all' },
      async (file) => {
        generated.push(file);
      },
      { maxRecordsPerChunk: 2, batchSize: 2 }
    );

    expect(res.totalExported).toBe(5);
    expect(res.totalParts).toBe(3); // 2 + 2 + 1
    expect(res.totalFilesSent).toBe(9); // 3 parts * 3 formats
    expect(res.truncated).toBe(false);
    expect(generated.filter((f) => f.format === 'csv').length).toBe(3);
    expect(generated.filter((f) => f.format === 'json').length).toBe(3);
    expect(generated.filter((f) => f.format === 'markdown').length).toBe(3);
  });

  it('streamExportFiles 在达到 maxChunks 时应截断并返回断点续传游标', async () => {
    const records = Array.from({ length: 5 }, (_, i) =>
      makeRecord(`id-${i}`, { createdAt: 10_000 - i * 1000 })
    );

    const mockDb = {
      prepare() {
        let params: any[] = [];
        return {
          bind(...p: any[]) {
            params = p;
            return this;
          },
          async all<T>() {
            const limit = Number(params[params.length - 1]);
            const results = records.slice(0, limit).map((r) => ({
              id: r.id,
              direction: r.direction,
              created_at: r.createdAt,
              from_addr: r.fromAddr,
              from_raw: r.fromRaw,
              from_domain: r.fromDomain,
              to_addr: r.toAddr,
              route_prefix: r.routePrefix,
              route_tag: r.routeTag,
              product_name: r.productName,
              intent: r.intent,
              is_marketing: 0,
              spf_pass: 1,
              dkim_pass: 1,
              forward_status: r.forwardStatus,
              subject: r.subject,
              snippet: r.snippet,
              body_text: r.bodyText,
              ai_summary: r.aiSummary,
              ai_translation: r.aiTranslation,
              message_id: r.messageId,
            }));
            return { results: results as unknown as T[] };
          },
        };
      },
    } as unknown as D1Database;

    const files: GeneratedExportFile[] = [];
    const res = await streamExportFiles(
      mockDb,
      { ...createDefaultExportFilter(), format: 'json' },
      async (f) => {
        files.push(f);
      },
      { maxRecordsPerChunk: 2, maxChunks: 2, batchSize: 10 }
    );

    expect(res.truncated).toBe(true);
    expect(res.totalParts).toBe(2);
    expect(res.totalExported).toBe(4);
    expect(res.nextCursor).toEqual({ createdAt: 7000, id: 'id-3' });
  });
});
