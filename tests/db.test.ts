import { describe, it, expect, vi } from 'vitest';
import {
  ARCHIVE_TABLE,
  buildExportWhereClause,
  createDefaultExportFilter,
  DEFAULT_DB_PARTITION,
  escapeSqlLike,
  getDistinctArchiveRoutes,
  getExportStats,
  insertEmailArchive,
  queryEmailsBatch,
  resolveDbPartition,
  resolveTimeRangeMs,
  updateEmailArchiveAi,
} from '../src/db';
import type { EmailArchiveRecord } from '../src/types';

function createInMemoryMockD1(initialRows: EmailArchiveRecord[] = []) {
  const rows = [...initialRows];

  const db = {
    preparedCalls: [] as Array<{ sql: string; params: any[] }>,
    prepare(sql: string) {
      let boundParams: any[] = [];
      const stmt = {
        bind(...params: any[]) {
          boundParams = params;
          return stmt;
        },
        async run() {
          db.preparedCalls.push({ sql, params: boundParams });
          if (sql.includes(`INSERT OR IGNORE INTO ${ARCHIVE_TABLE}`)) {
            const [
              id,
              partitionKey,
              direction,
              createdAt,
              fromAddr,
              fromRaw,
              fromDomain,
              toAddr,
              routePrefix,
              routeTag,
              productName,
              intent,
              isMarketing,
              spfPass,
              dkimPass,
              forwardStatus,
              forwardedTo,
              subject,
              snippet,
              bodyText,
              aiSummary,
              aiTranslation,
              messageId,
            ] = boundParams;
            if (!rows.some((r) => r.id === id)) {
              rows.push({
                id,
                partitionKey,
                direction,
                createdAt,
                fromAddr,
                fromRaw,
                fromDomain,
                toAddr,
                routePrefix,
                routeTag,
                productName,
                intent,
                isMarketing: Boolean(isMarketing),
                spfPass: Boolean(spfPass),
                dkimPass: Boolean(dkimPass),
                forwardStatus,
                forwardedTo,
                subject,
                snippet,
                bodyText,
                aiSummary,
                aiTranslation,
                messageId,
              });
            }
          } else if (sql.includes(`UPDATE ${ARCHIVE_TABLE} SET`)) {
            const partitionKey = boundParams[boundParams.length - 1];
            const id = boundParams[boundParams.length - 2];
            const target = rows.find(
              (r) =>
                r.id === id &&
                (r.partitionKey || DEFAULT_DB_PARTITION) === partitionKey
            );
            if (target) {
              if (sql.includes('ai_summary = ?')) {
                target.aiSummary = boundParams[0];
              }
              if (sql.includes('ai_translation = ?')) {
                target.aiTranslation = boundParams[sql.includes('ai_summary = ?') ? 1 : 0];
              }
            }
          }
          return { success: true };
        },
        async first<T>() {
          db.preparedCalls.push({ sql, params: boundParams });
          if (sql.includes('COUNT(*) AS total')) {
            const part = boundParams[0];
            const partRows = rows.filter(
              (r) => (r.partitionKey || DEFAULT_DB_PARTITION) === part
            );
            return { total: partRows.length, est_bytes: partRows.length * 512 } as T;
          }
          return null;
        },
        async all<T>() {
          db.preparedCalls.push({ sql, params: boundParams });
          if (sql.includes('GROUP BY route_prefix')) {
            const part = boundParams[0];
            const counts = new Map<string, { route_prefix: string; route_tag: string; cnt: number }>();
            for (const r of rows) {
              if ((r.partitionKey || DEFAULT_DB_PARTITION) !== part) continue;
              const prev = counts.get(r.routePrefix) || {
                route_prefix: r.routePrefix,
                route_tag: r.routeTag,
                cnt: 0,
              };
              prev.cnt += 1;
              counts.set(r.routePrefix, prev);
            }
            return { results: Array.from(counts.values()) as unknown as T[] };
          }

          const part = boundParams[0];
          const sorted = rows
            .filter((r) => (r.partitionKey || DEFAULT_DB_PARTITION) === part)
            .sort((a, b) =>
              b.createdAt !== a.createdAt ? b.createdAt - a.createdAt : b.id.localeCompare(a.id)
            );
          const limit = Number(boundParams[boundParams.length - 1] ?? 200);
          let filtered = sorted;
          if (sql.includes('created_at < ?')) {
            const cursorTs = Number(boundParams[boundParams.length - 4]);
            const cursorId = String(boundParams[boundParams.length - 2]);
            filtered = sorted.filter(
              (r) => r.createdAt < cursorTs || (r.createdAt === cursorTs && r.id < cursorId)
            );
          }

          const results = filtered.slice(0, limit).map((r) => ({
            id: r.id,
            partition_key: r.partitionKey || DEFAULT_DB_PARTITION,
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
            is_marketing: r.isMarketing ? 1 : 0,
            spf_pass: r.spfPass ? 1 : 0,
            dkim_pass: r.dkimPass ? 1 : 0,
            forward_status: r.forwardStatus,
            subject: r.subject,
            snippet: r.snippet,
            body_text: sql.includes("'' AS body_text") ? '' : r.bodyText,
            ai_summary: r.aiSummary ?? null,
            ai_translation: r.aiTranslation ?? null,
            message_id: r.messageId ?? null,
          }));

          return { results: results as unknown as T[] };
        },
      };
      return stmt;
    },
    rows,
  };

  return db as unknown as D1Database & {
    preparedCalls: Array<{ sql: string; params: any[] }>;
    rows: EmailArchiveRecord[];
  };
}

describe('D1 Database Layer (src/db.ts)', () => {
  it('escapeSqlLike 应转义反斜杠、百分号与下划线', () => {
    expect(escapeSqlLike('100%_test\\path')).toBe('100\\%\\_test\\\\path');
  });

  it('resolveTimeRangeMs 应正确解析各预设时间范围与自定义区间', () => {
    const fixedNow = Date.UTC(2026, 11, 9, 12, 0, 0);
    const base = createDefaultExportFilter();

    expect(resolveTimeRangeMs({ ...base, timePreset: 'all' }, fixedNow)).toEqual({});
    expect(resolveTimeRangeMs({ ...base, timePreset: 'today' }, fixedNow)).toEqual({
      startMs: Date.UTC(2026, 11, 9, 0, 0, 0, 0),
      endMs: fixedNow,
    });
    expect(resolveTimeRangeMs({ ...base, timePreset: '7d' }, fixedNow)).toEqual({
      startMs: fixedNow - 7 * 86_400_000,
      endMs: fixedNow,
    });
    expect(
      resolveTimeRangeMs(
        { ...base, timePreset: 'custom', customStartMs: 1000, customEndMs: 2000 },
        fixedNow
      )
    ).toEqual({ startMs: 1000, customStartMs: undefined, endMs: 2000 } as any);
  });

  it('buildExportWhereClause 应严格参数化全部细分筛选条件并免疫 SQL 注入', () => {
    const fixedNow = Date.UTC(2026, 11, 9, 12, 0, 0);
    const maliciousKeyword = "invoice'; DROP TABLE emails; -- 100%_match";
    const { whereSql, params } = buildExportWhereClause(
      {
        timePreset: '30d',
        direction: 'inbound',
        routes: ['support', 'vip@example.com'],
        intents: ['业务', '账单', 'INVALID_TAG' as any],
        marketing: 'non_marketing',
        auth: 'verified',
        forwardStatus: 'forwarded',
        senderOrDomain: '@github.com, alice@example.com',
        keyword: maliciousKeyword,
        format: 'csv',
        scope: 'full',
      },
      { now: fixedNow, cursor: { createdAt: 5000, id: 'abc' } }
    );

    // SQL never contains raw malicious literal
    expect(whereSql).not.toContain('DROP TABLE');
    expect(whereSql).not.toContain('github.com');
    expect(whereSql).not.toContain('INVALID_TAG');

    // Parameterized placeholders match
    expect(whereSql).toContain('partition_key = ?');
    expect(whereSql).toContain('direction = ?');
    expect(whereSql).toContain('(route_prefix = ? OR to_addr = ?)');
    expect(whereSql).toContain('intent IN (?, ?)');
    expect(whereSql).toContain('is_marketing = 0');
    expect(whereSql).toContain('(spf_pass = 1 AND dkim_pass = 1)');
    expect(whereSql).toContain('forward_status = ?');
    expect(whereSql).toContain('(from_domain = ? OR from_addr = ?)');
    expect(whereSql).toContain("ESCAPE '\\'");
    expect(whereSql).toContain('(created_at < ? OR (created_at = ? AND id < ?))');

    expect(params).toContain('support');
    expect(params).toContain('vip@example.com');
    expect(params).toContain('github.com');
    expect(params).toContain('alice@example.com');
    expect(params).toContain("%invoice'; DROP TABLE emails; -- 100\\%\\_match%");
  });

  it('insertEmailArchive 与 updateEmailArchiveAi 应安全写入、截断超长正文并同步 AI 缓存', async () => {
    const mockDb = createInMemoryMockD1();
    const ok = await insertEmailArchive(mockDb, {
      id: 'id-1',
      direction: 'inbound',
      createdAt: 1700000000000,
      fromAddr: 'Alice@Example.com',
      fromRaw: 'Alice <Alice@Example.com>',
      fromDomain: 'Example.com',
      toAddr: 'Support@example.com',
      routePrefix: 'Support',
      routeTag: '客服',
      productName: 'Customer Support',
      intent: '业务',
      isMarketing: false,
      spfPass: true,
      dkimPass: true,
      forwardStatus: 'forwarded',
      forwardedTo: 'backup@gmail.com',
      subject: 'Hello',
      snippet: 'Hi there',
      bodyText: 'A'.repeat(120_000),
    });

    expect(ok).toBe(true);
    expect(mockDb.rows.length).toBe(1);
    expect(mockDb.rows[0].fromAddr).toBe('alice@example.com');
    expect(mockDb.rows[0].bodyText.length).toBe(100_000);

    const updated = await updateEmailArchiveAi(mockDb, 'id-1', {
      aiSummary: 'Summary text',
    });
    expect(updated).toBe(true);
    expect(mockDb.rows[0].aiSummary).toBe('Summary text');
  });

  it('queryEmailsBatch 应支持 Keyset 分页及 metadata 轻量模式，且 D1 缺失时安全降级', async () => {
    const sampleRows: EmailArchiveRecord[] = [
      {
        id: 'id-1',
        direction: 'inbound',
        createdAt: 1000,
        fromAddr: 'a@x.com',
        fromRaw: 'a@x.com',
        fromDomain: 'x.com',
        toAddr: 'hi@example.com',
        routePrefix: 'hi',
        routeTag: '个人',
        productName: '',
        intent: '通知',
        isMarketing: false,
        spfPass: true,
        dkimPass: true,
        forwardStatus: 'none',
        subject: 'Old',
        snippet: 's1',
        bodyText: 'Full body 1',
      },
      {
        id: 'id-2',
        direction: 'inbound',
        createdAt: 2000,
        fromAddr: 'b@y.com',
        fromRaw: 'b@y.com',
        fromDomain: 'y.com',
        toAddr: 'support@example.com',
        routePrefix: 'support',
        routeTag: '客服',
        productName: '',
        intent: '业务',
        isMarketing: false,
        spfPass: true,
        dkimPass: true,
        forwardStatus: 'forwarded',
        subject: 'New',
        snippet: 's2',
        bodyText: 'Full body 2',
      },
    ];

    const mockDb = createInMemoryMockD1(sampleRows);

    const page1 = await queryEmailsBatch(
      mockDb,
      { ...createDefaultExportFilter(), scope: 'metadata' },
      { limit: 1 }
    );
    expect(page1.rows.length).toBe(1);
    expect(page1.rows[0].id).toBe('id-2');
    expect(page1.rows[0].bodyText).toBe('');
    expect(page1.hasMore).toBe(true);
    expect(page1.nextCursor).toEqual({ createdAt: 2000, id: 'id-2' });

    const page2 = await queryEmailsBatch(
      mockDb,
      { ...createDefaultExportFilter(), scope: 'full' },
      { cursor: page1.nextCursor!, limit: 1 }
    );
    expect(page2.rows.length).toBe(1);
    expect(page2.rows[0].id).toBe('id-1');
    expect(page2.rows[0].bodyText).toBe('Full body 1');
    expect(page2.hasMore).toBe(false);

    const routes = await getDistinctArchiveRoutes(mockDb);
    expect(routes.length).toBe(2);

    const stats = await getExportStats(mockDb, createDefaultExportFilter());
    expect(stats.totalCount).toBe(2);

    // Undefined DB fallback
    expect(await insertEmailArchive(undefined, sampleRows[0])).toBe(false);
    expect(await getExportStats(undefined, createDefaultExportFilter())).toEqual({
      totalCount: 0,
      estimatedBytes: 0,
    });
    expect(await queryEmailsBatch(undefined, createDefaultExportFilter())).toEqual({
      rows: [],
      nextCursor: null,
      hasMore: false,
    });
  });

  it('D1 抛出异常时 insertEmailArchive 应吞掉错误并返回 false 以保障 Zero-Drop 主流程', async () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const brokenDb = {
      prepare() {
        return {
          bind() {
            return {
              async run() {
                throw new Error('D1_ERROR');
              },
            };
          },
        };
      },
    } as unknown as D1Database;

    const ok = await insertEmailArchive(brokenDb, {
      id: 'x',
      direction: 'inbound',
      createdAt: 1000,
      fromAddr: 'a@b.com',
      fromRaw: 'a@b.com',
      fromDomain: 'b.com',
      toAddr: 'c@d.com',
      routePrefix: 'c',
      routeTag: '通用',
      productName: '',
      intent: '业务',
      isMarketing: false,
      spfPass: false,
      dkimPass: false,
      forwardStatus: 'none',
      subject: 's',
      snippet: 'sn',
      bodyText: 'b',
    });

    expect(ok).toBe(false);
    spy.mockRestore();
  });

  it('逻辑分区隔离: 不同 partitionKey 之间读写、统计与 AI 回写互不越权串库', async () => {
    const mockDb = createInMemoryMockD1();
    await insertEmailArchive(mockDb, {
      id: 'm-a',
      partitionKey: 'cf-mail2tg-aibot',
      direction: 'inbound',
      createdAt: 1000,
      fromAddr: 'a@example.com',
      fromRaw: 'a@example.com',
      fromDomain: 'example.com',
      toAddr: 'hi@example.com',
      routePrefix: 'hi',
      routeTag: '个人',
      productName: '',
      intent: '业务',
      isMarketing: false,
      spfPass: true,
      dkimPass: true,
      forwardStatus: 'none',
      subject: 'Site A',
      snippet: 'A',
      bodyText: 'Body A',
    });
    await insertEmailArchive(mockDb, {
      id: 'm-b',
      partitionKey: 'other-project',
      direction: 'inbound',
      createdAt: 2000,
      fromAddr: 'b@example.com',
      fromRaw: 'b@example.com',
      fromDomain: 'example.com',
      toAddr: 'hi@other.dev',
      routePrefix: 'other',
      routeTag: '通用',
      productName: '',
      intent: '通知',
      isMarketing: false,
      spfPass: true,
      dkimPass: true,
      forwardStatus: 'none',
      subject: 'Site B',
      snippet: 'B',
      bodyText: 'Body B',
    });

    expect(resolveDbPartition('  ')).toBe('cf-mail2tg-aibot');

    const statsA = await getExportStats(mockDb, createDefaultExportFilter('cf-mail2tg-aibot'));
    const statsB = await getExportStats(mockDb, createDefaultExportFilter('other-project'));
    expect(statsA.totalCount).toBe(1);
    expect(statsB.totalCount).toBe(1);

    const batchA = await queryEmailsBatch(mockDb, createDefaultExportFilter('cf-mail2tg-aibot'));
    expect(batchA.rows.map((r) => r.id)).toEqual(['m-a']);

    // Cross-partition AI update should not mutate other partition
    await updateEmailArchiveAi(mockDb, 'm-b', { aiSummary: 'Hacked' }, 'cf-mail2tg-aibot');
    expect(mockDb.rows.find((r) => r.id === 'm-b')?.aiSummary).toBeNull();
  });
});
