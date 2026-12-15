import { describe, it, expect, vi, beforeEach } from 'vitest';
import worker from '../src/index';
import {
  recordRecentInboundSender,
  getRecentInboundSenders,
  recordRecentOutboundRecipient,
  getRecentOutboundRecipients,
  buildRecipientPickerPools,
  getSuggestedRecipients,
  setWhitelist,
  getInteractiveSession,
  setInteractiveSession,
} from '../src/router';

function createMockKv() {
  const store = new Map<string, string>();
  return {
    store,
    get: vi.fn(async (key: string) => store.get(key) || null),
    put: vi.fn(async (key: string, value: string) => {
      store.set(key, value);
    }),
    delete: vi.fn(async (key: string) => {
      store.delete(key);
    }),
  };
}

function createMockD1(options: {
  outbound?: Array<{ to_addr: string; latest_at: number }>;
  inbound?: Array<{ from_addr: string; latest_at: number }>;
}) {
  return {
    prepare: vi.fn((sql: string) => ({
      bind: vi.fn((..._args: any[]) => ({
        all: vi.fn(async () => {
          if (sql.includes("direction = 'outbound'")) {
            return { results: options.outbound || [] };
          }
          if (sql.includes("direction = 'inbound'")) {
            return { results: options.inbound || [] };
          }
          return { results: [] };
        }),
      })),
    })),
  } as any;
}

describe('Recipient Quick-Pick Engine Unit & Flow Tests', () => {
  let mockKv: ReturnType<typeof createMockKv>;

  beforeEach(() => {
    mockKv = createMockKv();
    vi.clearAllMocks();
  });

  describe('History Tracking & Recipient Picker Pools Aggregation', () => {
    it('recordRecentInboundSender should record latest senders and deduplicate', async () => {
      await recordRecentInboundSender(mockKv, 'sender1@example.com');
      await recordRecentInboundSender(mockKv, 'sender2@example.com');
      await recordRecentInboundSender(mockKv, 'sender2@example.com');

      const senders = await getRecentInboundSenders(mockKv);
      expect(senders[0]).toBe('sender2@example.com');
      expect(senders[1]).toBe('sender1@example.com');
      expect(senders.length).toBe(2);
    });

    it('recordRecentOutboundRecipient should record latest outbound recipients', async () => {
      await recordRecentOutboundRecipient(mockKv, 'client1@domain.com');
      await recordRecentOutboundRecipient(mockKv, 'client2@domain.com');

      const recipients = await getRecentOutboundRecipients(mockKv);
      expect(recipients[0]).toBe('client2@domain.com');
      expect(recipients[1]).toBe('client1@domain.com');
    });

    it('buildRecipientPickerPools should build compact default (1 whitelist + 1 outbound + 1 inbound) and full pools', async () => {
      await setWhitelist(mockKv, [
        'example.com', // domain-only entry should be skipped
        'owner@example.com',
        'partner@firm.com',
        'service@example.com', // matches excludeAddress, should be excluded
      ]);
      await recordRecentOutboundRecipient(mockKv, 'older-out@domain.com');
      await recordRecentOutboundRecipient(mockKv, 'owner@example.com'); // duplicate of whitelist[0]
      await recordRecentOutboundRecipient(mockKv, 'client@outbound.com');
      await recordRecentInboundSender(mockKv, 'client@outbound.com'); // duplicate of outbound
      await recordRecentInboundSender(mockKv, 'stranger@inbound.com');

      const pools = await buildRecipientPickerPools({
        kv: mockKv,
        defaultEmail: 'owner@example.com',
        excludeAddress: 'service@example.com',
      });

      // Default list: top 1 whitelist + top 1 outbound (deduped) + top 1 inbound (deduped)
      expect(pools.defaultList).toEqual([
        { address: 'owner@example.com', source: 'whitelist' },
        { address: 'client@outbound.com', source: 'outbound' },
        { address: 'stranger@inbound.com', source: 'inbound' },
      ]);

      // Whitelist pool: valid emails only, excluding self
      expect(pools.whitelist.map((c) => c.address)).toEqual([
        'owner@example.com',
        'partner@firm.com',
      ]);

      // Recent pool: merged outbound + inbound deduplicated
      expect(pools.recent.map((c) => c.address)).toContain('client@outbound.com');
      expect(pools.recent.map((c) => c.address)).toContain('older-out@domain.com');
      expect(pools.recent.map((c) => c.address)).toContain('stranger@inbound.com');
      expect(new Set(pools.recent.map((c) => c.address)).size).toBe(pools.recent.length);
    });

    it('buildRecipientPickerPools should sort merged D1 outbound & inbound contacts by latestAt DESC', async () => {
      await setWhitelist(mockKv, ['wl@example.com']);
      const mockDb = createMockD1({
        outbound: [
          { to_addr: 'out-old@example.com', latest_at: 1000 },
          { to_addr: 'out-new@example.com', latest_at: 4000 },
          { to_addr: 'shared@example.com', latest_at: 2000 },
        ],
        inbound: [
          { from_addr: 'in-newest@example.com', latest_at: 5000 },
          { from_addr: 'shared@example.com', latest_at: 3000 }, // newer inbound wins
        ],
      });

      const pools = await buildRecipientPickerPools({
        kv: mockKv,
        db: mockDb,
      });

      expect(pools.recent).toEqual([
        { address: 'in-newest@example.com', source: 'inbound' },
        { address: 'out-new@example.com', source: 'outbound' },
        { address: 'shared@example.com', source: 'inbound' },
        { address: 'out-old@example.com', source: 'outbound' },
      ]);

      expect(pools.defaultList).toEqual([
        { address: 'wl@example.com', source: 'whitelist' },
        { address: 'out-new@example.com', source: 'outbound' },
        { address: 'in-newest@example.com', source: 'inbound' },
      ]);
    });

    it('getSuggestedRecipients should remain compatible and contain no hardcoded Chinese', async () => {
      await setWhitelist(mockKv, ['owner@example.com']);
      await recordRecentOutboundRecipient(mockKv, 'client@outbound.com');
      await recordRecentInboundSender(mockKv, 'stranger@inbound.com');

      const suggested = await getSuggestedRecipients(mockKv, 'owner@example.com');
      expect(suggested.map((s) => s.address)).toEqual([
        'owner@example.com',
        'client@outbound.com',
        'stranger@inbound.com',
      ]);
      for (const s of suggested) {
        expect(s.label).not.toMatch(/[\u4e00-\u9fff]/);
      }
    });
  });

  describe('Compose Flow - Expandable Recipient Picker & Reliability', () => {
    const env = {
      TELEGRAM_BOT_TOKEN: 'test_token',
      TELEGRAM_ADMIN_CHAT_ID: '123456',
      TELEGRAM_WEBHOOK_SECRET: 'test_webhook_secret',
      FORWARD_TO_EMAIL: 'owner@example.com',
      EMAIL_DOMAIN: 'example.com',
      DEFAULT_LANGUAGE: 'zh-CN',
    };

    const makeCallbackReq = (data: string, messageId = 777) =>
      new Request('https://worker.dev/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-telegram-bot-api-secret-token': 'test_webhook_secret',
        },
        body: JSON.stringify({
          callback_query: {
            id: `cb_${Date.now()}`,
            from: { id: 123456 },
            message: { message_id: messageId, chat: { id: 123456 } },
            data,
          },
        }),
      });

    it('comp:from should render compact default view (3 items) + Whitelist/Recent buttons + m:cancel', async () => {
      const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true })));
      vi.stubGlobal('fetch', fetchMock);

      const workerEnv = { ...env, MAIL_ROUTES_KV: mockKv };
      await setWhitelist(mockKv, ['wl1@example.com', 'wl2@example.com', 'wl3@example.com']);
      await recordRecentOutboundRecipient(mockKv, 'out1@work.com');
      await recordRecentOutboundRecipient(mockKv, 'out2@work.com');
      await recordRecentInboundSender(mockKv, 'in1@client.com');

      const res = await worker.fetch(makeCallbackReq('comp:from:service@example.com'), workerEnv);
      expect(res.status).toBe(200);

      const sendCall = fetchMock.mock.calls.find((c) => c[0].includes('sendMessage'));
      expect(sendCall).toBeDefined();

      const body = JSON.parse(sendCall![1].body);
      const keyboard = body.reply_markup.inline_keyboard;
      const flat = keyboard.flat();

      // 3 default contacts + 1 category row (2 btns) + 1 cancel row = 5 rows
      expect(keyboard.length).toBe(5);
      expect(flat[0].text).toContain('wl1@example.com');
      expect(flat[1].text).toContain('out2@work.com');
      expect(flat[2].text).toContain('in1@client.com');

      // Category expand buttons with counts (3 configured + 1 FORWARD_TO_EMAIL = 4)
      expect(flat.some((b: any) => b.text.includes('白名单 (4)') && b.callback_data.includes(':w:0'))).toBe(true);
      expect(flat.some((b: any) => b.text.includes('最近联系人 (3)') && b.callback_data.includes(':r:0'))).toBe(true);
      // Cancel button uses m:cancel
      expect(flat.some((b: any) => b.callback_data === 'm:cancel')).toBe(true);
    });

    it('expanding Whitelist & paginating should edit message in-place and pick exact contact', async () => {
      const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true })));
      vi.stubGlobal('fetch', fetchMock);

      const workerEnv = { ...env, MAIL_ROUTES_KV: mockKv };
      const manyWhitelist = Array.from({ length: 10 }, (_, i) => `user${i + 1}@wl.com`);
      await setWhitelist(mockKv, manyWhitelist);

      // Step 1: Enter recipient selection
      await worker.fetch(makeCallbackReq('comp:from:service@example.com'), workerEnv);
      const session = await getInteractiveSession(mockKv);
      const sidTag = String(session!.createdAt || 0).slice(-6);

      // Step 2: Click Whitelist expand (page 0)
      fetchMock.mockClear();
      const resExpand = await worker.fetch(makeCallbackReq(`comp:to_v:${sidTag}:w:0`, 888), workerEnv);
      expect(resExpand.status).toBe(200);

      const editCall0 = fetchMock.mock.calls.find((c) => c[0].includes('editMessageText'));
      expect(editCall0).toBeDefined();
      const body0 = JSON.parse(editCall0![1].body);
      expect(body0.text).toContain('1/2');
      const btns0 = body0.reply_markup.inline_keyboard.flat();
      expect(btns0.some((b: any) => b.text.includes('user1@wl.com'))).toBe(true);
      expect(btns0.some((b: any) => b.text.includes('user8@wl.com'))).toBe(true);
      expect(btns0.some((b: any) => b.text.includes('user9@wl.com'))).toBe(false);
      expect(btns0.some((b: any) => b.callback_data === `comp:to_v:${sidTag}:w:1`)).toBe(true);

      // Step 3: Go to page 1
      fetchMock.mockClear();
      const resPage1 = await worker.fetch(makeCallbackReq(`comp:to_v:${sidTag}:w:1`, 888), workerEnv);
      expect(resPage1.status).toBe(200);
      const editCall1 = fetchMock.mock.calls.find((c) => c[0].includes('editMessageText'));
      const body1 = JSON.parse(editCall1![1].body);
      expect(body1.text).toContain('2/2');
      const btns1 = body1.reply_markup.inline_keyboard.flat();
      expect(btns1.some((b: any) => b.text.includes('user9@wl.com') && b.callback_data === `comp:to_p:${sidTag}:w:8`)).toBe(true);
      expect(btns1.some((b: any) => b.text.includes('user10@wl.com') && b.callback_data === `comp:to_p:${sidTag}:w:9`)).toBe(true);

      // Step 4: Pick user10@wl.com (absolute index 9 in whitelist pool)
      fetchMock.mockClear();
      const resPick = await worker.fetch(makeCallbackReq(`comp:to_p:${sidTag}:w:9`, 888), workerEnv);
      expect(resPick.status).toBe(200);

      const updatedSession = await getInteractiveSession(mockKv);
      expect(updatedSession?.composeStep).toBe('input_subject');
      expect(updatedSession?.composeTo).toBe('user10@wl.com');
      expect(updatedSession?.recipientPools).toBeUndefined();

      const sendSubj = fetchMock.mock.calls.find((c) => c[0].includes('sendMessage'));
      expect(sendSubj).toBeDefined();
      expect(JSON.parse(sendSubj![1].body).text).toContain('user10@wl.com');
    });

    it('stale sidTag callbacks should be rejected without mutating active session', async () => {
      const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true })));
      vi.stubGlobal('fetch', fetchMock);

      const workerEnv = { ...env, MAIL_ROUTES_KV: mockKv };
      await setInteractiveSession(mockKv, {
        type: 'compose_email',
        composeStep: 'input_to',
        composeFrom: 'service@example.com',
        recipientPools: {
          defaultList: [{ address: 'valid@example.com', source: 'whitelist' }],
          whitelist: [{ address: 'valid@example.com', source: 'whitelist' }],
          recent: [],
        },
        createdAt: 1700000123456,
      });

      const res = await worker.fetch(makeCallbackReq('comp:to_p:999999:w:0', 888), workerEnv);
      expect(res.status).toBe(200);

      const session = await getInteractiveSession(mockKv);
      expect(session?.composeStep).toBe('input_to');
      expect(session?.composeTo).toBeUndefined();

      const answerCall = fetchMock.mock.calls.find((c) => c[0].includes('answerCallbackQuery'));
      expect(JSON.parse(answerCall![1].body).text).toContain('失效');
    });

    it('legacy comp:to_pick:0 and comp:cancel callbacks should remain compatible', async () => {
      const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true })));
      vi.stubGlobal('fetch', fetchMock);

      const workerEnv = { ...env, MAIL_ROUTES_KV: mockKv };
      await setInteractiveSession(mockKv, {
        type: 'compose_email',
        composeStep: 'input_to',
        composeFrom: 'service@example.com',
        suggestedRecipients: ['colleague@work.com'],
        createdAt: Date.now(),
      });

      const res = await worker.fetch(makeCallbackReq('comp:to_pick:0', 888), workerEnv);
      expect(res.status).toBe(200);
      const session = await getInteractiveSession(mockKv);
      expect(session?.composeStep).toBe('input_subject');
      expect(session?.composeTo).toBe('colleague@work.com');

      // Legacy comp:cancel clears session
      fetchMock.mockClear();
      const resCancel = await worker.fetch(makeCallbackReq('comp:cancel', 888), workerEnv);
      expect(resCancel.status).toBe(200);
      expect(await getInteractiveSession(mockKv)).toBeNull();
    });
  });
});
