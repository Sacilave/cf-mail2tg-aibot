import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import worker from '../src/index';
import type { EmailArchiveRecord } from '../src/types';

function createStatefulMockD1(initialRows: EmailArchiveRecord[] = []) {
  const rows = [...initialRows];

  const db = {
    rows,
    prepare(sql: string) {
      let bound: any[] = [];
      const stmt = {
        bind(...p: any[]) {
          bound = p;
          return stmt;
        },
        async run() {
          if (sql.includes('INSERT OR IGNORE INTO cf_mail2tg_emails')) {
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
            ] = bound;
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
          } else if (sql.includes('UPDATE cf_mail2tg_emails SET')) {
            const id = bound[bound.length - 2];
            const found = rows.find((r) => r.id === id);
            if (found && sql.includes('ai_summary = ?')) {
              found.aiSummary = bound[0];
            }
          }
          return { success: true };
        },
        async first<T>() {
          if (sql.includes('COUNT(*) AS total')) {
            return { total: rows.length, est_bytes: rows.length * 400 } as T;
          }
          return null;
        },
        async all<T>() {
          if (sql.includes('GROUP BY route_prefix')) {
            return {
              results: [
                { route_prefix: 'support', route_tag: '客服', cnt: rows.length },
              ] as unknown as T[],
            };
          }
          const limit = Number(bound[bound.length - 1] ?? 200);
          let list = [...rows];
          if (sql.includes('created_at < ?')) {
            const cTs = Number(bound[bound.length - 4]);
            const cId = String(bound[bound.length - 2]);
            list = list.filter((r) => r.createdAt < cTs || (r.createdAt === cTs && r.id < cId));
          }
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
  };

  return db as unknown as D1Database & { rows: EmailArchiveRecord[] };
}

describe('Telegram Secure Email Export & D1 Archiving Integration', () => {
  let kvStore: Map<string, string>;
  let mockKv: any;
  let mockDb: D1Database & { rows: EmailArchiveRecord[] };
  let fetchMock: any;
  let baseEnv: any;

  const SECRET = 'super_secure_webhook_secret_123';
  const ADMIN_ID = '987654321';

  beforeEach(() => {
    kvStore = new Map<string, string>();
    mockKv = {
      async get(k: string) {
        return kvStore.get(k) || null;
      },
      async put(k: string, v: string) {
        kvStore.set(k, v);
      },
      async delete(k: string) {
        kvStore.delete(k);
      },
      async list(opts?: { prefix?: string }) {
        const keys: Array<{ name: string }> = [];
        for (const k of kvStore.keys()) {
          if (!opts?.prefix || k.startsWith(opts.prefix)) {
            keys.push({ name: k });
          }
        }
        return { keys };
      },
    };

    mockDb = createStatefulMockD1([
      {
        id: 'mail-1',
        direction: 'inbound',
        createdAt: Date.UTC(2026, 11, 8, 10, 0, 0),
        fromAddr: 'client@acme.com',
        fromRaw: 'Client <client@acme.com>',
        fromDomain: 'acme.com',
        toAddr: 'support@example.com',
        routePrefix: 'support',
        routeTag: '客服',
        productName: 'Customer Support',
        intent: '业务',
        isMarketing: false,
        spfPass: true,
        dkimPass: true,
        forwardStatus: 'forwarded',
        subject: 'Invoice Question',
        snippet: 'Need invoice copy',
        bodyText: 'Please send me the invoice.',
      },
    ]);

    fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ ok: true }),
      text: async () => 'ok',
    });
    vi.stubGlobal('fetch', fetchMock);

    baseEnv = {
      TELEGRAM_BOT_TOKEN: '123456:mock_token',
      TELEGRAM_ADMIN_CHAT_ID: ADMIN_ID,
      TELEGRAM_WEBHOOK_SECRET: SECRET,
      DEFAULT_LANGUAGE: 'zh-CN',
      MAIL_ROUTES_KV: mockKv,
      DB: mockDb,
    };
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  function postWebhook(payload: any, envOverride?: any, secretOverride?: string | null) {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (secretOverride !== null) {
      headers['x-telegram-bot-api-secret-token'] = secretOverride ?? SECRET;
    }
    return worker.fetch(
      new Request('https://worker.dev/', {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
      }),
      envOverride || baseEnv
    );
  }

  it('安全守卫: 未配置 TELEGRAM_WEBHOOK_SECRET 时应 Fail-Closed 返回 503 且不调用 sendDocument', async () => {
    const envNoSecret = { ...baseEnv, TELEGRAM_WEBHOOK_SECRET: undefined };
    const res = await postWebhook(
      {
        message: {
          from: { id: Number(ADMIN_ID) },
          chat: { id: Number(ADMIN_ID), type: 'private' },
          text: '/export',
        },
      },
      envNoSecret,
      null
    );

    expect(res.status).toBe(503);
    expect(fetchMock).not.toHaveBeenCalled();

    // Attempt direct exp:run callback without secret
    const cbRes = await postWebhook(
      {
        callback_query: {
          id: 'cb-1',
          from: { id: Number(ADMIN_ID) },
          message: { message_id: 10, chat: { id: Number(ADMIN_ID), type: 'private' } },
          data: 'exp:run',
        },
      },
      envNoSecret,
      null
    );
    expect(cbRes.status).toBe(503);
    expect(
      fetchMock.mock.calls.some((c: any[]) => String(c[0]).includes('sendDocument'))
    ).toBe(false);
  });

  it('安全守卫: 群组上下文或非管理员触发 exp:* 回调必须静默阻断', async () => {
    // Group chat callback even with admin from.id
    await postWebhook({
      callback_query: {
        id: 'cb-group',
        from: { id: Number(ADMIN_ID) },
        message: { message_id: 10, chat: { id: -10099999, type: 'group' } },
        data: 'exp:run',
      },
    });
    expect(fetchMock).not.toHaveBeenCalled();

    // Wrong user
    await postWebhook({
      callback_query: {
        id: 'cb-stranger',
        from: { id: 111111 },
        message: { message_id: 10, chat: { id: Number(ADMIN_ID), type: 'private' } },
        data: 'exp:run',
      },
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('发送 /export 应展示多维筛选控制台与实时命中统计', async () => {
    const res = await postWebhook({
      message: {
        from: { id: Number(ADMIN_ID) },
        chat: { id: Number(ADMIN_ID), type: 'private' },
        text: '/export',
      },
    });

    expect(res.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body.text).toContain('安全邮件归档与多维数据导出');
    expect(body.text).toContain('cf_mail2tg_emails');
    expect(body.text).toContain('当前命中:</b> <b>1</b>');
    const cbData = body.reply_markup.inline_keyboard.flat().map((b: any) => b.callback_data);
    expect(cbData).toContain('exp:menu:time');
    expect(cbData).toContain('exp:menu:route');
    expect(cbData).toContain('exp:menu:intent');
    expect(cbData).toContain('exp:menu:attr');
    expect(cbData).toContain('exp:menu:fmt');
    expect(cbData).toContain('exp:run');
    expect(cbData).toContain('exp:all_confirm');
  });

  it('通过交互回调设置筛选条件后点击 exp:run 应支持三格式同时导出并通过 sendDocument 推送', async () => {
    // 1. Choose 'all' formats
    await postWebhook({
      callback_query: {
        id: 'cb-fmt',
        from: { id: Number(ADMIN_ID) },
        message: { message_id: 22, chat: { id: Number(ADMIN_ID), type: 'private' } },
        data: 'exp:fmt:all',
      },
    });

    const saved = JSON.parse(kvStore.get('session:export_filter') || '{}');
    expect(saved.format).toBe('all');

    // 2. Execute export
    fetchMock.mockClear();
    await postWebhook({
      callback_query: {
        id: 'cb-run',
        from: { id: Number(ADMIN_ID) },
        message: { message_id: 22, chat: { id: Number(ADMIN_ID), type: 'private' } },
        data: 'exp:run',
      },
    });

    const docCalls = fetchMock.mock.calls.filter((c: any[]) =>
      String(c[0]).includes('/sendDocument')
    );
    expect(docCalls.length).toBe(3);

    const fileNames = docCalls.map((c: any[]) => {
      const form = c[1].body as FormData;
      const doc = form.get('document') as File;
      return doc.name;
    });
    expect(fileNames.some((n: string) => n.endsWith('.csv'))).toBe(true);
    expect(fileNames.some((n: string) => n.endsWith('.json'))).toBe(true);
    expect(fileNames.some((n: string) => n.endsWith('.md'))).toBe(true);

    // Audit receipt sent
    const msgCalls = fetchMock.mock.calls.filter((c: any[]) =>
      String(c[0]).includes('/sendMessage')
    );
    expect(
      msgCalls.some((c: any[]) => JSON.parse(c[1].body).text.includes('邮件导出审计回执'))
    ).toBe(true);

    // Active lock released
    expect(kvStore.has('lock:export_active')).toBe(false);
  });

  it('并发互斥锁 ownerToken 隔离: 任务 A 结束后不得误删任务 B 的锁', async () => {
    const { acquireExportLock, releaseExportLock } = await import('../src/router');
    const lockA = await acquireExportLock(mockKv, 1000);
    expect(lockA.acquired).toBe(true);

    // Simulate task A expired after 50s and task B acquired a fresh lock
    const lockB = await acquireExportLock(mockKv, 50_000);
    expect(lockB.acquired).toBe(true);
    expect(lockB.ownerToken).not.toBe(lockA.ownerToken);

    // Task A finally releases with its stale ownerToken -> must NOT delete task B's lock!
    await releaseExportLock(mockKv, lockA.ownerToken, 50_100);
    expect(kvStore.has('lock:export_active')).toBe(true);

    // Task B releases with its matching ownerToken -> deletes lock cleanly
    await releaseExportLock(mockKv, lockB.ownerToken, 50_200);
    expect(kvStore.has('lock:export_active')).toBe(false);
  });

  it('exp:resume 在命中导出冷却锁时不得丢失断点游标', async () => {
    kvStore.set(
      'session:export_resume',
      JSON.stringify({
        filter: { timePreset: 'all', routes: [], intents: [], marketing: 'all', auth: 'all', forwardStatus: 'all', direction: 'all', format: 'csv', scope: 'full' },
        cursor: { createdAt: 5000, id: 'mail-1' },
      })
    );
    kvStore.set('lock:export_cooldown', JSON.stringify({ expiresAt: Date.now() + 4000 }));

    await postWebhook({
      callback_query: {
        id: 'cb-resume',
        from: { id: Number(ADMIN_ID) },
        message: { message_id: 22, chat: { id: Number(ADMIN_ID), type: 'private' } },
        data: 'exp:resume',
      },
    });

    expect(kvStore.has('session:export_resume')).toBe(true);
  });

  it('并发互斥锁应拦截同时进行的重复导出请求', async () => {
    kvStore.set('lock:export_active', JSON.stringify({ expiresAt: Date.now() + 20_000 }));

    await postWebhook({
      callback_query: {
        id: 'cb-locked',
        from: { id: Number(ADMIN_ID) },
        message: { message_id: 22, chat: { id: Number(ADMIN_ID), type: 'private' } },
        data: 'exp:run',
      },
    });

    expect(
      fetchMock.mock.calls.some((c: any[]) => String(c[0]).includes('/sendDocument'))
    ).toBe(false);
    const msgCall = fetchMock.mock.calls.find((c: any[]) =>
      String(c[0]).includes('/sendMessage')
    );
    expect(JSON.parse(msgCall[1].body).text).toContain('正在执行中');
  });

  it('自定义日期输入与关键词输入交互应校验格式并更新筛选状态', async () => {
    await postWebhook({
      callback_query: {
        id: 'cb-date',
        from: { id: Number(ADMIN_ID) },
        message: { message_id: 25, chat: { id: Number(ADMIN_ID), type: 'private' } },
        data: 'exp:in:date',
      },
    });

    fetchMock.mockClear();
    await postWebhook({
      message: {
        from: { id: Number(ADMIN_ID) },
        chat: { id: Number(ADMIN_ID), type: 'private' },
        text: '2026-11-01 ~ 2026-12-09',
      },
    });

    const saved = JSON.parse(kvStore.get('session:export_filter') || '{}');
    expect(saved.timePreset).toBe('custom');
    expect(saved.customStartMs).toBe(Date.UTC(2026, 10, 1, 0, 0, 0, 0));
    expect(saved.customEndMs).toBe(Date.UTC(2026, 11, 9, 23, 59, 59, 999));
    expect(kvStore.has('session:interactive_action')).toBe(false);
  });

  it('入站邮件即便在 MARKETING_TG_POLICY=mute 下也应写入 D1 归档', async () => {
    const rawEmail = [
      'From: Promo <promo@shop.com>',
      'To: hi@example.com',
      'Subject: 50% Off Unsubscribe Now',
      'List-Unsubscribe: <mailto:unsub@shop.com>',
      'Content-Type: text/plain; charset=utf-8',
      '',
      'Big discount sale unsubscribe here.',
    ].join('\r\n');

    const mockMessage = {
      from: 'promo@shop.com',
      to: 'hi@example.com',
      rawSize: rawEmail.length,
      headers: new Map<string, string>([
        ['subject', '50% Off Unsubscribe Now'],
        ['list-unsubscribe', '<mailto:unsub@shop.com>'],
      ]),
      raw: new ReadableStream({
        start(controller) {
          controller.enqueue(new TextEncoder().encode(rawEmail));
          controller.close();
        },
      }),
      forward: vi.fn().mockResolvedValue(undefined),
      setReject: vi.fn(),
    };

    const muteEnv = {
      ...baseEnv,
      MARKETING_TG_POLICY: 'mute',
    };

    await worker.email(mockMessage, muteEnv, {});

    // Still archived to D1 (1 initial + 1 muted marketing email)
    expect(mockDb.rows.length).toBe(2);
    const archived = mockDb.rows[1];
    expect(archived.fromAddr).toBe('promo@shop.com');
    expect(archived.isMarketing).toBe(true);
    expect(archived.intent).toBe('营销');

    // TG push was suppressed
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('安全回归: Authentication-Results 头部伪造应被识别为未通过，且假冒 MIME From 不得触发白名单特免', async () => {
    const { setWhitelist } = await import('../src/router');
    await setWhitelist(mockKv, ['trusted@vip.com']);

    const rawEmail = [
      'From: Trusted <trusted@vip.com>',
      'To: hi@example.com',
      'Subject: Special Promo Unsubscribe',
      'List-Unsubscribe: <mailto:unsub@evil.com>',
      'Content-Type: text/plain; charset=utf-8',
      '',
      'Spoofed body',
    ].join('\r\n');

    const mockMessage = {
      from: 'evil@attacker.com',
      to: 'hi@example.com',
      rawSize: rawEmail.length,
      headers: new Map<string, string>([
        ['subject', 'Special Promo Unsubscribe'],
        [
          'authentication-results',
          'evil.mx; spf=pass; dkim=pass, mx.cloudflare.net; spf=fail; dkim=fail',
        ],
        ['list-unsubscribe', '<mailto:unsub@evil.com>'],
      ]),
      raw: new ReadableStream({
        start(c) {
          c.enqueue(new TextEncoder().encode(rawEmail));
          c.close();
        },
      }),
      forward: vi.fn().mockResolvedValue(undefined),
      setReject: vi.fn(),
    };

    await worker.email(mockMessage, baseEnv, {});
    const archived = mockDb.rows[mockDb.rows.length - 1];
    expect(archived.spfPass).toBe(false);
    expect(archived.dkimPass).toBe(false);
    expect(archived.isMarketing).toBe(true); // Did NOT bypass via spoofed MIME From whitelist
  });

  it('可靠性回归: 即使传入 ctx.waitUntil，setReject 与 message.forward 也必须在 email() 返回前同步完成', async () => {
    const bgPromises: Promise<any>[] = [];
    const mockCtx = {
      waitUntil: (p: Promise<any>) => {
        bgPromises.push(p);
      },
    };

    const forwardMock = vi.fn().mockResolvedValue(undefined);
    const rawEmail = 'From: a@b.com\r\nTo: hi@example.com\r\nSubject: Hi\r\n\r\nHello';
    const okMsg = {
      from: 'a@b.com',
      to: 'hi@example.com',
      rawSize: rawEmail.length,
      headers: new Map<string, string>([['subject', 'Hi']]),
      raw: new ReadableStream({
        start(c) {
          c.enqueue(new TextEncoder().encode(rawEmail));
          c.close();
        },
      }),
      forward: forwardMock,
      setReject: vi.fn(),
    };

    await worker.email(okMsg, { ...baseEnv, FORWARD_TO_EMAIL: 'backup@gmail.com' }, mockCtx);
    expect(forwardMock).toHaveBeenCalledTimes(1);
    await Promise.all(bgPromises);

    const rejectMock = vi.fn();
    await worker.email(
      {
        from: 'heavy@spam.com',
        to: 'hi@example.com',
        rawSize: 10 * 1024 * 1024,
        headers: new Map<string, string>(),
        setReject: rejectMock,
        forward: vi.fn(),
      },
      { ...baseEnv, MAX_EMAIL_SIZE_BYTES: 1024 },
      mockCtx
    );
    expect(rejectMock).toHaveBeenCalledTimes(1);
    await Promise.all(bgPromises);
  });

  it('安全回归: 超大 Webhook 请求体 (>256KB) 应返回 413 且 /setkey forward 应拒绝非法邮箱', async () => {
    const hugeBody = JSON.stringify({ message: { from: { id: Number(ADMIN_ID) }, text: 'A'.repeat(300_000) } });
    const hugeRes = await worker.fetch(
      new Request('https://worker.dev/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-telegram-bot-api-secret-token': SECRET,
        },
        body: hugeBody,
      }),
      baseEnv
    );
    expect(hugeRes.status).toBe(413);

    await postWebhook({
      message: {
        from: { id: Number(ADMIN_ID) },
        chat: { id: Number(ADMIN_ID), type: 'private' },
        text: '/setkey forward invalid-email-address',
      },
    });
    expect(kvStore.has('config:sys:forward_to_email')).toBe(false);
    const msgBody = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(msgBody.text).toContain('邮箱格式不合法');
  });
});
