import { describe, it, expect, vi, beforeEach } from 'vitest';
import worker, {
  decodeQuotedPrintable,
  extractTextSnippet,
  defaultEmailRateLimiter,
  getTranslation,
} from '../src/index';
import { getSuggestedRecipients, setDynamicConfig } from '../src/router';
import { validateAttachmentRef, validateMagic } from '../src/attachments';

class MockKv {
  public store = new Map<string, string>();
  async get(key: string) {
    return this.store.get(key) ?? null;
  }
  async put(key: string, val: string) {
    this.store.set(key, val);
  }
  async delete(key: string) {
    this.store.delete(key);
  }
  async list(opts?: { prefix?: string }) {
    const keys = Array.from(this.store.keys())
      .filter((k) => !opts?.prefix || k.startsWith(opts.prefix))
      .map((name) => ({ name }));
    return { keys };
  }
}

describe('Audit Regression & Optimization Tests', () => {
  beforeEach(() => {
    defaultEmailRateLimiter.reset();
    vi.restoreAllMocks();
  });

  it('decodeQuotedPrintable handles literal % signs and malformed sequences without losing UTF-8 decoding', () => {
    const input = 'Save 50% off =E4=B8=AD=E6=96=87 100% today!=\r\n Next line';
    expect(decodeQuotedPrintable(input)).toBe('Save 50% off 中文 100% today! Next line');

    const malformed = 'Test 50% =E4=BD(incomplete)';
    expect(() => decodeQuotedPrintable(malformed)).not.toThrow();
    expect(decodeQuotedPrintable(malformed)).toContain('Test 50%');
    expect(decodeQuotedPrintable(malformed)).toContain('(incomplete)');
  });

  it('extractTextSnippet decodes base64 UTF-8 Chinese MIME parts without mojibake', () => {
    const b64 = Buffer.from('您好，这是 Base64 中文测试正文！', 'utf8').toString('base64');
    const rawMime = [
      'From: sender@example.com',
      'Content-Type: multipart/alternative; boundary="b123"',
      '',
      '--b123',
      'Content-Type: text/plain; charset="utf-8"',
      'Content-Transfer-Encoding: base64',
      '',
      b64,
      '--b123--',
    ].join('\r\n');

    expect(extractTextSnippet(rawMime)).toBe('您好，这是 Base64 中文测试正文！');
  });

  it('enable_gmail_aliases KV override takes precedence over env.ENABLE_GMAIL_ALIASES="false" in email()', async () => {
    const kv = new MockKv();
    await setDynamicConfig(kv, 'enable_gmail_aliases', 'true');

    const forwardMock = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => ({ ok: true, result: { message_id: 1 } }) })
    );

    const mockMessage = {
      from: 'friend@example.com',
      to: 'support@example.com',
      forward: forwardMock,
      headers: { get: (k: string) => (k.toLowerCase() === 'subject' ? 'Hello' : null) },
      raw: new ReadableStream({
        start(c) {
          c.enqueue(new TextEncoder().encode('From: friend@example.com\r\nSubject: Hello\r\n\r\nHi there'));
          c.close();
        },
      }),
    };

    const env: any = {
      TELEGRAM_BOT_TOKEN: 'bot:token',
      TELEGRAM_ADMIN_CHAT_ID: '12345',
      FORWARD_TO_EMAIL: 'owner@gmail.com',
      ENABLE_GMAIL_ALIASES: 'false',
      MAIL_ROUTES_KV: kv,
    };

    await worker.email(mockMessage, env, undefined);
    expect(forwardMock).toHaveBeenCalledWith('owner+support@gmail.com');
  });

  it('email() skips recent_inbound_senders KV write when D1 is bound and getSuggestedRecipients reads from D1', async () => {
    const kv = new MockKv();
    const d1Rows = [{ from_addr: 'vip@client.com' }];
    const mockDb: any = {
      prepare: vi.fn(() => ({
        bind: vi.fn(() => ({
          run: vi.fn(async () => ({ success: true })),
          all: vi.fn(async () => ({ results: d1Rows })),
          first: vi.fn(async () => null),
        })),
      })),
    };

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => ({ ok: true, result: { message_id: 2 } }) })
    );

    const mockMessage = {
      from: 'vip@client.com',
      to: 'hi@example.com',
      forward: vi.fn().mockResolvedValue(undefined),
      headers: { get: (k: string) => (k.toLowerCase() === 'subject' ? 'Contract' : null) },
      raw: new ReadableStream({
        start(c) {
          c.enqueue(new TextEncoder().encode('From: vip@client.com\r\nSubject: Contract\r\n\r\nPlease review.'));
          c.close();
        },
      }),
    };

    const env: any = {
      TELEGRAM_BOT_TOKEN: 'bot:token',
      TELEGRAM_ADMIN_CHAT_ID: '12345',
      FORWARD_TO_EMAIL: 'owner@gmail.com',
      MAIL_ROUTES_KV: kv,
      DB: mockDb,
    };

    await worker.email(mockMessage, env, undefined);
    expect(kv.store.has('recent_inbound_senders')).toBe(false);

    const suggested = await getSuggestedRecipients(kv, 'owner@gmail.com', mockDb);
    expect(suggested.some((s) => s.address === 'vip@client.com' && s.source === 'inbound')).toBe(true);
  });

  it('attachment validation messages respect supplied TranslationDict locale', () => {
    const enDict = getTranslation('en-US');
    const err = validateAttachmentRef({ fileId: 'f1', name: 'script.sh', size: 100 }, enDict);
    expect(err).toContain('Unsupported file type');

    const magicErr = validateMagic(new Uint8Array([0x00, 0x01, 0x02, 0x03]), 'photo.jpg', true, enDict);
    expect(magicErr).toBe('Image content verification failed');
  });

  it('strictly blocks group chats, mismatched chat.id, bots, sender_chat, and inline_message_id callbacks', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const kv = new MockKv();
    const env: any = {
      TELEGRAM_BOT_TOKEN: 'bot:token',
      TELEGRAM_ADMIN_CHAT_ID: '999000',
      TELEGRAM_WEBHOOK_SECRET: 'sec_123',
      MAIL_ROUTES_KV: kv,
    };

    const post = (payload: any) =>
      worker.fetch(
        new Request('https://worker.dev/', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-telegram-bot-api-secret-token': 'sec_123',
          },
          body: JSON.stringify(payload),
        }),
        env
      );

    // 1. Admin user in a different private/group chat.id
    await post({
      message: { from: { id: 999000 }, chat: { id: 888777, type: 'private' }, text: '/status' },
    });
    // 2. Bot account spoofing admin id
    await post({
      message: { from: { id: 999000, is_bot: true }, chat: { id: 999000, type: 'private' }, text: '/status' },
    });
    // 3. Channel / anonymous sender_chat
    await post({
      message: { from: { id: 999000 }, sender_chat: { id: -100123 }, chat: { id: 999000, type: 'private' }, text: '/status' },
    });
    // 4. Inline message callback_query
    await post({
      callback_query: { id: 'cb1', from: { id: 999000 }, inline_message_id: 'inline_1', data: 'm:main' },
    });
    // 5. Group callback_query
    await post({
      callback_query: {
        id: 'cb2',
        from: { id: 999000 },
        message: { message_id: 1, chat: { id: -100999, type: 'supergroup' } },
        data: 'm:main',
      },
    });
    // 6. Unsupported update type (edited_message / inline_query)
    const resEdited = await post({
      edited_message: { from: { id: 999000 }, chat: { id: 999000, type: 'private' }, text: '/status' },
    });
    expect(resEdited.status).toBe(403);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
