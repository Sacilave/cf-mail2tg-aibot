import { describe, it, expect, vi, beforeEach } from 'vitest';
import worker from '../src/index';
import {
  getEmailArchiveById,
  queryEmailsBatch,
} from '../src/db';
import {
  ensureEmailReplyMetaFromArchive,
  EMAIL_REPLY_PREFIX,
  getInboxSessionState,
  getInteractiveSession,
} from '../src/router';
import {
  handleInboxCallback,
  handleInboxInteractiveInput,
  handleRecentCommand,
  replayArchivedEmailCard,
} from '../src/inbox-handler';
import { getTranslation } from '../src/i18n';
import type { EmailArchiveRecord, Env } from '../src/types';

function makeMockRecord(idx: number, overrides: Partial<EmailArchiveRecord> = {}): EmailArchiveRecord {
  const id = `r_test_${idx}`;
  return {
    id,
    partitionKey: 'cf-mail2tg-aibot',
    direction: 'inbound',
    createdAt: 1765500000000 - idx * 60_000,
    fromAddr: idx === 1 ? 'noreply@github.com' : `sender${idx}@example.com`,
    fromRaw: idx === 1 ? 'GitHub <noreply@github.com>' : `Sender ${idx} <sender${idx}@example.com>`,
    fromDomain: idx === 1 ? 'github.com' : 'example.com',
    toAddr: idx === 3 ? 'support@example.com' : 'admin@example.com',
    routePrefix: idx === 3 ? 'support' : 'admin',
    routeTag: idx === 3 ? '客服' : '个人',
    productName: 'Personal',
    intent: idx === 0 ? '验证' : '日常',
    isMarketing: idx === 2,
    spfPass: true,
    dkimPass: true,
    forwardStatus: 'forwarded',
    forwardedTo: 'backup@gmail.com',
    subject: `Test Subject #${idx}`,
    snippet: idx === 0 ? 'Verification code: 482910\nPlease enter it soon.' : `Preview body for email ${idx}`,
    bodyText: idx === 0 ? 'Verification code: 482910\nPlease enter it soon.' : `Full body text for email ${idx}`,
    aiSummary: null,
    aiTranslation: null,
    messageId: `<msg-${idx}@example.com>`,
    ...overrides,
  };
}

function createMockDb(records: EmailArchiveRecord[]) {
  const toDbRow = (r: EmailArchiveRecord) => ({
    id: r.id,
    partition_key: r.partitionKey || 'cf-mail2tg-aibot',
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
    forwarded_to: r.forwardedTo || '',
    subject: r.subject,
    snippet: r.snippet,
    body_text: r.bodyText,
    ai_summary: r.aiSummary ?? null,
    ai_translation: r.aiTranslation ?? null,
    message_id: r.messageId ?? null,
  });

  const applyMockSqlFilter = (sql: string, args: any[]): EmailArchiveRecord[] => {
    let filtered = [...records];
    if (sql.includes('direction = ?')) {
      filtered = filtered.filter((r) => r.direction === 'inbound');
    }
    if (sql.includes('is_marketing = 0')) {
      filtered = filtered.filter((r) => !r.isMarketing);
    }
    if (sql.includes('route_prefix = ?')) {
      const idx = args.findIndex((a) => typeof a === 'string' && (a === 'support' || a === 'admin'));
      if (idx >= 0) {
        filtered = filtered.filter((r) => r.routePrefix === args[idx]);
      }
    }
    if (sql.includes('from_domain = ?')) {
      const idx = args.findIndex((a) => typeof a === 'string' && (a === 'github.com' || a === 'example.com'));
      if (idx >= 0) {
        filtered = filtered.filter((r) => r.fromDomain === args[idx]);
      }
    }
    if (sql.includes('subject LIKE ?')) {
      const pattern = args.find((a) => typeof a === 'string' && a.startsWith('%') && a.endsWith('%')) as string | undefined;
      if (pattern) {
        const kw = pattern.slice(1, -1).toLowerCase();
        filtered = filtered.filter(
          (r) => r.subject.toLowerCase().includes(kw) || r.bodyText.toLowerCase().includes(kw)
        );
      }
    }
    if (sql.includes('intent IN')) {
      if (args.includes('验证')) {
        filtered = filtered.filter((r) => r.intent === '验证');
      }
    }
    return filtered;
  };

  const prepare = vi.fn((sql: string) => ({
    bind: (...args: any[]) => ({
      first: async () => {
        if (sql.includes('COUNT(*)')) {
          const filtered = applyMockSqlFilter(sql, args);
          return { total: filtered.length };
        }
        if (sql.includes('WHERE id = ?')) {
          const targetId = args[0];
          const part = args[1];
          const found = records.find((r) => r.id === targetId && (r.partitionKey || 'cf-mail2tg-aibot') === part);
          return found ? toDbRow(found) : null;
        }
        return null;
      },
      all: async () => {
        if (sql.includes('GROUP BY from_addr')) {
          if (sql.includes('COUNT(*) AS cnt')) {
            return {
              results: [
                { from_addr: 'noreply@github.com', cnt: 12 },
                { from_addr: 'sender0@example.com', cnt: 5 },
              ],
            };
          }
          return {
            results: [
              { from_addr: 'sender0@example.com' },
              { from_addr: 'noreply@github.com' },
            ],
          };
        }
        if (sql.includes('GROUP BY route_prefix')) {
          return {
            results: [
              { route_prefix: 'admin', cnt: 10 },
              { route_prefix: 'support', cnt: 2 },
            ],
          };
        }
        let filtered = applyMockSqlFilter(sql, args);
        if (sql.includes('created_at < ?')) {
          const limitIdx = args.length - 1;
          const cursorId = args[limitIdx - 1];
          const cursorCreatedAt = args[limitIdx - 2];
          filtered = filtered.filter(
            (r) => r.createdAt < cursorCreatedAt || (r.createdAt === cursorCreatedAt && r.id < cursorId)
          );
        }
        const limit = args[args.length - 1] ?? 10;
        const sliced = filtered.slice(0, limit).map((r) => {
          const row = toDbRow(r);
          if (sql.includes('SUBSTR(body_text, 1, 240)')) {
            row.body_text = row.body_text.slice(0, 240);
          }
          return row;
        });
        return { results: sliced };
      },
    }),
  }));

  return { prepare } as unknown as D1Database;
}

describe('Recent Mail & Archive Index Browser', () => {
  let kvStore: Map<string, string>;
  let mockKv: any;
  let records: EmailArchiveRecord[];
  let mockDb: D1Database;
  let env: Env;
  let tgMock: any;

  beforeEach(() => {
    kvStore = new Map<string, string>();
    mockKv = {
      get: vi.fn(async (k: string) => kvStore.get(k) ?? null),
      put: vi.fn(async (k: string, v: string) => {
        kvStore.set(k, v);
      }),
      delete: vi.fn(async (k: string) => {
        kvStore.delete(k);
      }),
      list: vi.fn(async () => ({ keys: [] })),
    };
    records = Array.from({ length: 12 }, (_, i) => makeMockRecord(i));
    mockDb = createMockDb(records);
    env = {
      TELEGRAM_BOT_TOKEN: 'bot-token',
      TELEGRAM_ADMIN_CHAT_ID: '123456',
      TELEGRAM_WEBHOOK_SECRET: 'secret-123',
      DB: mockDb,
      MAIL_ROUTES_KV: mockKv,
      DB_PARTITION: 'cf-mail2tg-aibot',
    };
    tgMock = {
      sendMessage: vi.fn(async () => true),
      editMessage: vi.fn(async () => true),
      answerCallback: vi.fn(async () => true),
      sendDocument: vi.fn(async () => true),
    };
  });

  it('D1 getEmailArchiveById and preview scope query work with partition isolation', async () => {
    const found = await getEmailArchiveById(mockDb, 'r_test_0', 'cf-mail2tg-aibot');
    expect(found).not.toBeNull();
    expect(found?.subject).toBe('Test Subject #0');
    expect(found?.forwardedTo).toBe('backup@gmail.com');

    const miss = await getEmailArchiveById(mockDb, 'r_test_0', 'other-partition');
    expect(miss).toBeNull();

    const batch = await queryEmailsBatch(
      mockDb,
      {
        partitionKey: 'cf-mail2tg-aibot',
        timePreset: 'all',
        routes: [],
        intents: [],
        marketing: 'all',
        auth: 'all',
        forwardStatus: 'all',
        direction: 'inbound',
        format: 'csv',
        scope: 'preview',
      },
      { limit: 6 }
    );
    expect(batch.rows.length).toBe(6);
    expect(batch.hasMore).toBe(true);
    expect(batch.nextCursor).not.toBeNull();
  });

  it('/recent defaults to 6 inbound emails (including marketing) with 1-column item buttons', async () => {
    await handleRecentCommand(
      {
        env,
        botToken: 'bot-token',
        adminChatId: '123456',
        dict: getTranslation('zh-CN'),
        fromId: 123456,
        chatId: 123456,
        chatType: 'private',
        tg: tgMock,
      },
      []
    );

    expect(tgMock.sendMessage).toHaveBeenCalledTimes(1);
    const [, , html, markup] = tgMock.sendMessage.mock.calls[0];
    expect(html).toContain('最近邮件索引 · 第 1 页');
    expect(html).toContain('仅收件');
    expect(html).toContain('含营销');
    expect(html).toContain('Test Subject #0');
    expect(html).toContain('Test Subject #5');
    expect(html).not.toContain('Test Subject #6');

    // First 6 rows should be 1 button per row
    for (let i = 0; i < 6; i++) {
      expect(markup.inline_keyboard[i].length).toBe(1);
      expect(markup.inline_keyboard[i][0].callback_data).toBe(`ib:o:${i}`);
    }

    const flatButtons = markup.inline_keyboard.flat();
    expect(flatButtons.some((b: any) => b.callback_data === 'ib:flt')).toBe(true);
    expect(flatButtons.some((b: any) => b.callback_data === 'ib:mkt')).toBe(true);
    expect(flatButtons.some((b: any) => b.callback_data === 'ib:next')).toBe(true);
    for (const btn of flatButtons) {
      expect(new TextEncoder().encode(btn.callback_data).byteLength).toBeLessThanOrEqual(64);
    }
  });

  it('page size cycles 6 -> 10 -> 15 -> 6 and switches to 2-column compact buttons when > 6', async () => {
    const ctx = {
      env,
      botToken: 'bot-token',
      adminChatId: '123456',
      dict: getTranslation('zh-CN'),
      fromId: 123456,
      chatId: 123456,
      chatType: 'private',
      messageId: 150,
      callbackId: 'cb_sz',
      tg: tgMock,
    };

    await handleInboxCallback(ctx, 'm:inbox');
    await handleInboxCallback(ctx, 'ib:sz'); // 6 -> 10

    const state10 = await getInboxSessionState(mockKv, 'cf-mail2tg-aibot');
    expect(state10.pageSize).toBe(10);
    expect(state10.pageIds.length).toBe(10);

    const lastEditMarkup = tgMock.editMessage.mock.calls[tgMock.editMessage.mock.calls.length - 1][4];
    // 10 items -> 5 rows of 2 buttons each
    expect(lastEditMarkup.inline_keyboard[0].length).toBe(2);
    expect(lastEditMarkup.inline_keyboard[4].length).toBe(2);

    await handleInboxCallback(ctx, 'ib:sz'); // 10 -> 15
    expect((await getInboxSessionState(mockKv, 'cf-mail2tg-aibot')).pageSize).toBe(15);

    await handleInboxCallback(ctx, 'ib:sz'); // 15 -> 6
    expect((await getInboxSessionState(mockKv, 'cf-mail2tg-aibot')).pageSize).toBe(6);
  });

  it('professional filter panel supports route, intent, sender, and keyword filtering + reset', async () => {
    const ctx = {
      env,
      botToken: 'bot-token',
      adminChatId: '123456',
      dict: getTranslation('zh-CN'),
      fromId: 123456,
      chatId: 123456,
      chatType: 'private',
      messageId: 300,
      callbackId: 'cb_flt',
      tg: tgMock,
    };

    await handleInboxCallback(ctx, 'm:inbox');
    await handleInboxCallback(ctx, 'ib:flt');
    const panelHtml = tgMock.editMessage.mock.calls.at(-1)?.[3];
    expect(panelHtml).toContain('邮件筛选');

    // Select route 'support'
    await handleInboxCallback(ctx, 'ib:m:route');
    await handleInboxCallback(ctx, 'ib:rt:support');
    let st = await getInboxSessionState(mockKv, 'cf-mail2tg-aibot');
    expect(st.routes).toEqual(['support']);

    // Apply view -> should show only record #3 (support@example.com)
    await handleInboxCallback(ctx, 'ib:view');
    st = await getInboxSessionState(mockKv, 'cf-mail2tg-aibot');
    expect(st.pageIds).toEqual(['r_test_3']);

    // Trigger sender input session and provide '@github.com'
    await handleInboxCallback(ctx, 'ib:clr');
    await handleInboxCallback(ctx, 'ib:in:sender');
    const sess = await getInteractiveSession(mockKv);
    expect(sess?.type).toBe('inbox_sender_input');

    const handled = await handleInboxInteractiveInput(ctx, 'inbox_sender_input', '@github.com');
    expect(handled).toBe(true);
    st = await getInboxSessionState(mockKv, 'cf-mail2tg-aibot');
    expect(st.senderOrDomain).toBe('@github.com');

    // View filtered result -> record #1 (noreply@github.com)
    await handleInboxCallback(ctx, 'ib:view');
    st = await getInboxSessionState(mockKv, 'cf-mail2tg-aibot');
    expect(st.pageIds).toEqual(['r_test_1']);
  });

  it('sender picker merges recent + top frequent senders with multi-select toggle', async () => {
    const ctx = {
      env,
      botToken: 'bot-token',
      adminChatId: '123456',
      dict: getTranslation('zh-CN'),
      fromId: 123456,
      chatId: 123456,
      chatType: 'private',
      messageId: 350,
      callbackId: 'cb_sender',
      tg: tgMock,
    };

    await handleInboxCallback(ctx, 'm:inbox');
    await handleInboxCallback(ctx, 'ib:m:sender');

    const st = await getInboxSessionState(mockKv, 'cf-mail2tg-aibot');
    expect(st.senderSuggestions).toEqual(['sender0@example.com', 'noreply@github.com']);

    const senderMarkup = tgMock.editMessage.mock.calls.at(-1)?.[4];
    const senderBtns = senderMarkup.inline_keyboard.flat();
    expect(senderBtns.some((b: any) => b.callback_data === 'ib:sd:0')).toBe(true);
    expect(senderBtns.some((b: any) => b.callback_data === 'ib:in:sender')).toBe(true);
    expect(senderBtns.some((b: any) => b.callback_data === 'ib:sd_clear')).toBe(true);

    // Toggle sender #1 (noreply@github.com) on, then clear
    await handleInboxCallback(ctx, 'ib:sd:1');
    expect((await getInboxSessionState(mockKv, 'cf-mail2tg-aibot')).senderOrDomain).toBe('noreply@github.com');

    await handleInboxCallback(ctx, 'ib:sd_clear');
    expect((await getInboxSessionState(mockKv, 'cf-mail2tg-aibot')).senderOrDomain).toBeUndefined();
  });

  it('/recent supports quick CLI filter args (to:, from:, kw:, tag:, page size)', async () => {
    await handleRecentCommand(
      {
        env,
        botToken: 'bot-token',
        adminChatId: '123456',
        dict: getTranslation('zh-CN'),
        fromId: 123456,
        chatId: 123456,
        chatType: 'private',
        tg: tgMock,
      },
      ['10', 'to:support', 'from:@github.com', 'kw:Subject', 'tag:验证']
    );

    const st = await getInboxSessionState(mockKv, 'cf-mail2tg-aibot');
    expect(st.pageSize).toBe(10);
    expect(st.routes).toEqual(['support']);
    expect(st.senderOrDomain).toBe('@github.com');
    expect(st.keyword).toBe('Subject');
    expect(st.intents).toEqual(['验证']);
  });

  it('clicking ib:o:0 replays full inbound email card and re-hydrates expired KV reply meta', async () => {
    await handleInboxCallback(
      {
        env,
        botToken: 'bot-token',
        adminChatId: '123456',
        dict: getTranslation('zh-CN'),
        fromId: 123456,
        chatId: 123456,
        chatType: 'private',
        messageId: 100,
        callbackId: 'cb_1',
        tg: tgMock,
      },
      'm:inbox'
    );

    expect(kvStore.has(`${EMAIL_REPLY_PREFIX}r_test_0`)).toBe(false);

    await handleInboxCallback(
      {
        env,
        botToken: 'bot-token',
        adminChatId: '123456',
        dict: getTranslation('zh-CN'),
        fromId: 123456,
        chatId: 123456,
        chatType: 'private',
        messageId: 100,
        callbackId: 'cb_2',
        tg: tgMock,
      },
      'ib:o:0'
    );

    expect(tgMock.sendMessage).toHaveBeenCalledTimes(1);
    const [, , cardHtml, cardMarkup] = tgMock.sendMessage.mock.calls[0];
    expect(cardHtml).toContain('Test Subject #0');
    expect(cardHtml).toContain('<code>482910</code>');
    expect(cardHtml).toContain('归档重放');

    const cardButtons = cardMarkup.inline_keyboard.flat();
    expect(cardButtons.some((b: any) => b.callback_data === 'rep:r_test_0')).toBe(true);
    expect(cardButtons.some((b: any) => b.callback_data === 'ai:sum:r_test_0')).toBe(true);
    expect(cardButtons.some((b: any) => b.callback_data === 'act:view:r_test_0')).toBe(true);
    expect(kvStore.has(`${EMAIL_REPLY_PREFIX}r_test_0`)).toBe(true);
  });

  it('ensureEmailReplyMetaFromArchive preserves existing KV entry with attachments/bodyHtml', async () => {
    kvStore.set(
      `${EMAIL_REPLY_PREFIX}r_test_1`,
      JSON.stringify({
        id: 'r_test_1',
        from: 'noreply@github.com',
        to: 'admin@example.com',
        subject: 'Test Subject #1',
        createdAt: 1765500000000,
        bodyHtml: '<p>Rich HTML</p>',
        attachments: [{ filename: 'invoice.pdf', mimeType: 'application/pdf', size: 1024 }],
      })
    );

    const meta = await ensureEmailReplyMetaFromArchive(mockKv, records[1]);
    expect(meta.bodyHtml).toBe('<p>Rich HTML</p>');
    expect(meta.attachments?.length).toBe(1);
  });

  it('pagination (ib:next / ib:prev) and marketing toggle (ib:mkt) update KV session and edit list', async () => {
    const baseCtx = {
      env,
      botToken: 'bot-token',
      adminChatId: '123456',
      dict: getTranslation('zh-CN'),
      fromId: 123456,
      chatId: 123456,
      chatType: 'private',
      messageId: 200,
      callbackId: 'cb_nav',
      tg: tgMock,
    };

    await handleInboxCallback(baseCtx, 'm:inbox');
    await handleInboxCallback(baseCtx, 'ib:next');
    const statePage2 = await getInboxSessionState(mockKv, 'cf-mail2tg-aibot');
    expect(statePage2.currentPage).toBe(1);
    expect(statePage2.pageIds).toEqual(['r_test_6', 'r_test_7', 'r_test_8', 'r_test_9', 'r_test_10', 'r_test_11']);

    await handleInboxCallback(baseCtx, 'ib:prev');
    const statePage1 = await getInboxSessionState(mockKv, 'cf-mail2tg-aibot');
    expect(statePage1.currentPage).toBe(0);

    await handleInboxCallback(baseCtx, 'ib:mkt');
    const stateNoMkt = await getInboxSessionState(mockKv, 'cf-mail2tg-aibot');
    expect(stateNoMkt.marketing).toBe('non_marketing');
    expect(stateNoMkt.pageIds).not.toContain('r_test_2');
  });

  it('rejects unauthorized or non-private chat requests (Fail-Closed)', async () => {
    await handleRecentCommand(
      {
        env,
        botToken: 'bot-token',
        adminChatId: '123456',
        dict: getTranslation('zh-CN'),
        fromId: 999999,
        chatId: 999999,
        chatType: 'private',
        tg: tgMock,
      },
      []
    );
    expect(tgMock.sendMessage).not.toHaveBeenCalled();

    const ok = await replayArchivedEmailCard(
      {
        env: { ...env, TELEGRAM_WEBHOOK_SECRET: '' },
        botToken: 'bot-token',
        adminChatId: '123456',
        dict: getTranslation('zh-CN'),
        fromId: 123456,
        chatId: 123456,
        chatType: 'group',
        tg: tgMock,
      },
      'r_test_0'
    );
    expect(ok).toBe(false);
  });

  it('end-to-end worker.fetch handles /recent webhook and m:inbox callback', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ ok: true }),
    });
    vi.stubGlobal('fetch', fetchMock);
    try {
      const cmdReq = new Request('https://worker.dev/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-telegram-bot-api-secret-token': 'secret-123',
        },
        body: JSON.stringify({
          message: {
            from: { id: 123456 },
            chat: { id: 123456, type: 'private' },
            text: '/recent to:support',
          },
        }),
      });
      const cmdRes = await worker.fetch(cmdReq, env);
      expect(cmdRes.status).toBe(200);
      expect(fetchMock).toHaveBeenCalledTimes(1);
      const sentPayload = JSON.parse(fetchMock.mock.calls[0][1].body);
      expect(sentPayload.text).toContain('Test Subject #3');
      expect(sentPayload.text).not.toContain('Test Subject #0');

      fetchMock.mockClear();
      const cbReq = new Request('https://worker.dev/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-telegram-bot-api-secret-token': 'secret-123',
        },
        body: JSON.stringify({
          callback_query: {
            id: 'cb_e2e_1',
            from: { id: 123456 },
            data: 'm:inbox',
            message: { message_id: 500, chat: { id: 123456, type: 'private' } },
          },
        }),
      });
      const cbRes = await worker.fetch(cbReq, env);
      expect(cbRes.status).toBe(200);
      expect(fetchMock).toHaveBeenCalledTimes(2); // answerCallbackQuery + editMessageText
      const editPayload = JSON.parse(fetchMock.mock.calls[1][1].body);
      expect(editPayload.text).toContain('Recent Mail Index');

      // Test act:gm:<id> locate keywords button with D1 fallback (KV expired)
      fetchMock.mockClear();
      const gmReq = new Request('https://worker.dev/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-telegram-bot-api-secret-token': 'secret-123',
        },
        body: JSON.stringify({
          callback_query: {
            id: 'cb_gm_1',
            from: { id: 123456 },
            data: 'act:gm:r_test_0',
            message: { message_id: 501, chat: { id: 123456, type: 'private' } },
          },
        }),
      });
      const gmRes = await worker.fetch(gmReq, env);
      expect(gmRes.status).toBe(200);
      expect(fetchMock).toHaveBeenCalledTimes(2);
      const gmPayload = JSON.parse(fetchMock.mock.calls[1][1].body);
      expect(gmPayload.text).toContain('rfc822msgid:msg-0@example.com');
      expect(gmPayload.text).toContain('from:sender0@example.com');
      expect(gmPayload.reply_markup.inline_keyboard[0][0].url).toContain('mail.google.com/mail/u/0/#search/');
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
