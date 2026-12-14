import { describe, it, expect, vi, beforeEach } from 'vitest';
// @ts-ignore - node:sqlite types are not shipped with this project's @types/node version
import { DatabaseSync } from 'node:sqlite';
import worker from '../src/index';

/** Minimal D1 adapter over node:sqlite (real read-your-writes semantics). */
function sqliteD1() {
  const sql = new DatabaseSync(':memory:');
  return {
    prepare(q: string) {
      let params: any[] = [];
      const api: any = {
        bind(...p: any[]) {
          params = p;
          return api;
        },
        async run() {
          sql.prepare(q).run(...params);
          return { success: true };
        },
        async all() {
          return { results: sql.prepare(q).all(...params) };
        },
        async first() {
          return sql.prepare(q).get(...params) ?? null;
        },
      };
      return api;
    },
  };
}

const ADMIN = '987654321';
const SECRET = 'test_webhook_secret';
const SESSION_KEY = 'session:interactive_action';
const CREATED_AT = 1_700_000_000_000;

describe('compose/reply with attachments: full Telegram flow', () => {
  let store: Map<string, string>;
  let env: any;
  let tgMessages: any[];
  let resendBodies: any[];

  beforeEach(() => {
    store = new Map();
    tgMessages = [];
    resendBodies = [];
    env = {
      TELEGRAM_BOT_TOKEN: '123456789:test_mock_token',
      TELEGRAM_ADMIN_CHAT_ID: ADMIN,
      TELEGRAM_WEBHOOK_SECRET: SECRET,
      FORWARD_TO_EMAIL: 'backup@example.com',
      DEFAULT_LANGUAGE: 'zh-CN',
      RESEND_API_KEY: 're_test_key',
      DB: sqliteD1(),
      MAIL_ROUTES_KV: {
        get: async (k: string) => store.get(k) ?? null,
        put: async (k: string, v: string) => void store.set(k, v),
        delete: async (k: string) => void store.delete(k),
        // Eventually consistent like production: a just-written key is NOT listed.
        list: async () => ({ keys: [] }),
      },
    };

    const jpeg = new Uint8Array(2048).fill(9);
    jpeg[0] = 0xff;
    jpeg[1] = 0xd8;
    jpeg[2] = 0xff;

    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(async (url: string, init: any) => {
        const u = String(url);
        if (u.endsWith('/getFile')) {
          return {
            ok: true,
            status: 200,
            json: async () => ({ ok: true, result: { file_path: 'photos/p.jpg', file_size: 2048 } }),
          };
        }
        if (u.includes('/file/bot')) {
          return {
            ok: true,
            status: 200,
            headers: new Headers({ 'content-length': '2048' }),
            body: new Response(jpeg).body,
          };
        }
        if (u.includes('api.resend.com')) {
          resendBodies.push(JSON.parse(init.body));
          return { ok: true, status: 200, json: async () => ({ id: 'resend_1' }) };
        }
        if (u.endsWith('/sendMessage')) {
          tgMessages.push(JSON.parse(init.body));
        }
        return { ok: true, status: 200, json: async () => ({ ok: true }) };
      })
    );
  });

  const post = (update: any) =>
    worker.fetch(
      new Request('https://worker.dev/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-telegram-bot-api-secret-token': SECRET },
        body: JSON.stringify(update),
      }),
      env
    );

  const photoMessage = (id: number, extra: any = {}) => ({
    message: {
      message_id: id,
      chat: { id: Number(ADMIN), type: 'private' },
      from: { id: Number(ADMIN) },
      photo: [
        { file_id: 'small', file_size: 500, width: 90, height: 90 },
        { file_id: 'big', file_size: 2048, width: 800, height: 800 },
      ],
      ...extra,
    },
  });

  const click = (data: string, id: string) =>
    post({
      callback_query: {
        id,
        from: { id: Number(ADMIN) },
        data,
        message: { message_id: 600, chat: { id: Number(ADMIN), type: 'private' } },
      },
    });

  const composeSession = () =>
    store.set(
      SESSION_KEY,
      JSON.stringify({
        type: 'compose_email',
        composeStep: 'input_body',
        composeFrom: 'service@example.com',
        composeTo: 'owner@example.com',
        composeSubject: '主题',
        createdAt: CREATED_AT,
      })
    );

  it('compose: body + 1 photo shows "1 attachment" and sends caption + attachment', async () => {
    composeSession();

    // 1) user sends a photo whose caption is the body
    await post(photoMessage(500, { caption: '这是正文内容' }));
    const card = tgMessages.find((m) => String(m.text).includes('发送邮件二次确认'));
    expect(card).toBeDefined();
    expect(card.text).toContain('含 1 个附件');
    expect(card.text).toContain('这是正文内容');
    const buttons = JSON.stringify(card.reply_markup);
    expect(buttons).toContain('🚀 发送 (1)');
    expect(buttons).not.toContain('🚀 发送 (0)');

    // 2) user clicks confirm
    await click('comp:send', 'cb1');
    expect(resendBodies.length).toBe(1);
    expect(resendBodies[0].text).toBe('这是正文内容');
    expect(resendBodies[0].attachments.length).toBe(1);
    expect(resendBodies[0].attachments[0].content_type).toBe('image/jpeg');
    expect(tgMessages.some((m) => String(m.text).includes('正文与附件均为空'))).toBe(false);
  });

  it('compose: two separate photos are merged into one mail', async () => {
    composeSession();
    await post(photoMessage(501, { caption: '正文' }));
    await post(photoMessage(502));
    const last = [...tgMessages].reverse().find((m) => String(m.text).includes('发送邮件二次确认'));
    expect(last.text).toContain('含 2 个附件');

    await click('comp:send', 'cb2');
    expect(resendBodies[0].attachments.length).toBe(2);
    expect(resendBodies[0].text).toBe('正文');
  });

  it('reply: photo-only (no body) still counts the attachment and sends', async () => {
    store.set(
      SESSION_KEY,
      JSON.stringify({
        type: 'reply_email',
        replyId: 'r1',
        fromRoute: 'service@example.com',
        targetSender: 'friend@example.com',
        subject: 'Hello',
        createdAt: CREATED_AT,
      })
    );
    await post(photoMessage(510));
    const card = tgMessages.find((m) => String(m.text).includes('邮件回复二次确认'));
    expect(card.text).toContain('含 1 个附件');

    await click('rep:ok', 'cb3');
    expect(resendBodies.length).toBe(1);
    expect(resendBodies[0].attachments.length).toBe(1);
  });

  it('compose: appending a second photo after confirm posts a fresh confirm card at the bottom and deletes the old one', async () => {
    let nextId = 800;
    const tgDeletes: any[] = [];
    const baseFetch = globalThis.fetch as any;
    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(async (url: string, init: any) => {
        const u = String(url);
        if (u.endsWith('/sendMessage')) {
          tgMessages.push(JSON.parse(init.body));
          return { ok: true, status: 200, json: async () => ({ ok: true, result: { message_id: nextId++ } }) };
        }
        if (u.endsWith('/deleteMessage')) {
          tgDeletes.push(JSON.parse(init.body));
          return { ok: true, status: 200, json: async () => ({ ok: true }) };
        }
        return baseFetch(url, init);
      })
    );

    composeSession();
    await post(photoMessage(601, { caption: '正文' }));
    await post(photoMessage(602));

    expect(tgMessages.length).toBe(2);
    expect(tgMessages[0].text).toContain('含 1 个附件');
    expect(tgMessages[1].text).toContain('含 2 个附件');
    expect(tgDeletes.length).toBe(1);
    expect(tgDeletes[0].message_id).toBe(800);
  });

  it('reply: text body first -> confirm card -> append photo & sticker -> fresh confirm card -> sends all together', async () => {
    let nextId = 850;
    const tgDeletes: any[] = [];
    const webp = new Uint8Array(64).fill(7);
    webp[0] = 0x52; webp[1] = 0x49; webp[2] = 0x46; webp[3] = 0x46;
    webp[8] = 0x57; webp[9] = 0x45; webp[10] = 0x42; webp[11] = 0x50;
    const jpeg = new Uint8Array(2048).fill(9);
    jpeg[0] = 0xff; jpeg[1] = 0xd8; jpeg[2] = 0xff;

    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(async (url: string, init: any) => {
        const u = String(url);
        if (u.endsWith('/getFile')) {
          const { file_id } = JSON.parse(init.body);
          if (file_id === 'stk_webp_1') {
            return { ok: true, status: 200, json: async () => ({ ok: true, result: { file_path: 'stickers/s.webp', file_size: 64 } }) };
          }
          return { ok: true, status: 200, json: async () => ({ ok: true, result: { file_path: 'photos/p.jpg', file_size: 2048 } }) };
        }
        if (u.includes('/file/bot')) {
          const isWebp = u.endsWith('.webp');
          const bytes = isWebp ? webp : jpeg;
          return {
            ok: true,
            status: 200,
            headers: new Headers({ 'content-length': String(bytes.byteLength) }),
            body: new Response(bytes).body,
          };
        }
        if (u.includes('api.resend.com')) {
          resendBodies.push(JSON.parse(init.body));
          return { ok: true, status: 200, json: async () => ({ id: 'resend_reply_1' }) };
        }
        if (u.endsWith('/sendMessage')) {
          tgMessages.push(JSON.parse(init.body));
          return { ok: true, status: 200, json: async () => ({ ok: true, result: { message_id: nextId++ } }) };
        }
        if (u.endsWith('/deleteMessage')) {
          tgDeletes.push(JSON.parse(init.body));
          return { ok: true, status: 200, json: async () => ({ ok: true }) };
        }
        return { ok: true, status: 200, json: async () => ({ ok: true }) };
      })
    );

    store.set(
      SESSION_KEY,
      JSON.stringify({
        type: 'reply_email',
        replyId: 'r_append',
        fromRoute: 'service@example.com',
        targetSender: 'friend@example.com',
        subject: 'Weekend',
        createdAt: CREATED_AT,
      })
    );

    // 1) User sends text body first
    await post({
      message: {
        message_id: 901,
        chat: { id: Number(ADMIN), type: 'private' },
        from: { id: Number(ADMIN) },
        text: '先发一段文字正文',
      },
    });
    expect(tgMessages.length).toBe(1);
    expect(tgMessages[0].text).toContain('邮件回复二次确认');
    expect(tgMessages[0].text).toContain('先发一段文字正文');

    // 2) User appends a photo
    await post(photoMessage(902));
    expect(tgMessages.length).toBe(2);
    expect(tgMessages[1].text).toContain('先发一段文字正文');
    expect(tgMessages[1].text).toContain('含 1 个附件');
    expect(tgDeletes.map((d) => d.message_id)).toEqual([850]);

    // 3) User appends a sticker
    await post({
      message: {
        message_id: 903,
        chat: { id: Number(ADMIN), type: 'private' },
        from: { id: Number(ADMIN) },
        sticker: { file_id: 'stk_webp_1', is_animated: false, is_video: false, file_size: 64 },
      },
    });
    expect(tgMessages.length).toBe(3);
    expect(tgMessages[2].text).toContain('先发一段文字正文');
    expect(tgMessages[2].text).toContain('含 2 个附件');
    expect(tgDeletes.map((d) => d.message_id)).toEqual([850, 851]);

    // 4) User confirms send -> Resend receives text + photo + sticker together
    await click('rep:ok', 'cb_reply_all');
    expect(resendBodies.length).toBe(1);
    expect(resendBodies[0].text).toBe('先发一段文字正文');
    expect(resendBodies[0].attachments.length).toBe(2);
    expect(resendBodies[0].attachments.map((a: any) => a.content_type)).toEqual(['image/jpeg', 'image/webp']);
  });

  it('reply prompt does not send force_reply so Telegram input quote is never stuck', async () => {
    store.set(
      'mail:reply:r_no_force',
      JSON.stringify({
        id: 'r_no_force',
        from: 'client@example.com',
        to: 'service@example.com',
        subject: 'Test',
        createdAt: CREATED_AT,
      })
    );
    await click('rep:r_no_force', 'cb_rep_start');
    expect(tgMessages.length).toBe(1);
    expect(tgMessages[0].reply_markup?.force_reply).toBeUndefined();
    expect(tgMessages[0].reply_markup?.inline_keyboard).toBeDefined();
  });

  it('att:clear keeps typed body and refreshes confirmation card with 0 attachments', async () => {
    const tgEdits: any[] = [];
    const baseFetch = globalThis.fetch as any;
    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(async (url: string, init: any) => {
        const u = String(url);
        if (u.endsWith('/editMessageText')) {
          tgEdits.push(JSON.parse(init.body));
          return { ok: true, status: 200, json: async () => ({ ok: true }) };
        }
        return baseFetch(url, init);
      })
    );

    composeSession();
    await post(photoMessage(610, { caption: '保留这段正文' }));
    await click('att:clear', 'cb_clear');

    expect(tgEdits.length).toBe(1);
    expect(tgEdits[0].text).toContain('保留这段正文');
    expect(tgEdits[0].text).not.toContain('含 1 个附件');
  });

  it('compose: two concurrent album (media_group_id) attachments only send 1 message with 2 attachments', async () => {
    let nextId = 900;
    const tgEdits: any[] = [];
    const baseFetch = globalThis.fetch as any;
    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(async (url: string, init: any) => {
        const u = String(url);
        if (u.endsWith('/sendMessage')) {
          tgMessages.push(JSON.parse(init.body));
          return { ok: true, status: 200, json: async () => ({ ok: true, result: { message_id: nextId++ } }) };
        }
        if (u.endsWith('/editMessageText')) {
          tgEdits.push(JSON.parse(init.body));
          return { ok: true, status: 200, json: async () => ({ ok: true }) };
        }
        return baseFetch(url, init);
      })
    );

    composeSession();
    await Promise.all([
      post(photoMessage(701, { media_group_id: 'grp_1', caption: '相册正文' })),
      post(photoMessage(702, { media_group_id: 'grp_1' })),
    ]);

    expect(tgMessages.length).toBe(1);
    expect(tgMessages[0].text).toContain('含 2 个附件');
    expect(tgMessages[0].text).toContain('相册正文');
    expect(tgEdits.length).toBe(0);
  });
});
