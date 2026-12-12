import { describe, it, expect, vi, beforeEach } from 'vitest';
import worker from '../src/index';

function createKvStore(initial: Record<string, string> = {}) {
  const store = new Map<string, string>(Object.entries(initial));
  return {
    store,
    kv: {
      get: vi.fn(async (key: string) => store.get(key) ?? null),
      put: vi.fn(async (key: string, val: string) => {
        store.set(key, val);
      }),
      delete: vi.fn(async (key: string) => {
        store.delete(key);
      }),
      list: vi.fn(async () => ({ keys: [], list_complete: true })),
    },
  };
}

describe('Non-Chinese i18n Runtime Coverage (no hardcoded Chinese leaks)', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  const HAS_CJK = /[\u4e00-\u9fff]/;

  it.each(['en-US', 'ru-RU', 'de-DE', 'es-ES', 'fr-FR', 'ko-KR', 'pt-BR'])(
    'callback popups and sub-panels in %s contain zero Chinese characters',
    async (lang) => {
      const { kv, store } = createKvStore({ 'config:sys:system_language': lang });
      const fetchMock = vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ ok: true, result: { message_id: 100 } }), { status: 200 })
      );
      vi.stubGlobal('fetch', fetchMock);

      const env: any = {
        TELEGRAM_BOT_TOKEN: 'bot-token',
        TELEGRAM_ADMIN_CHAT_ID: '123456',
        TELEGRAM_WEBHOOK_SECRET: 'secret',
        DEFAULT_LANGUAGE: lang,
        MAIL_ROUTES_KV: kv,
      };

      const callbacks = [
        'm:main',
        'm:ai',
        'm:ailimits',
        'ailim:timeout',
        'ailim:reset',
        'm:routes',
        'm:tags',
        'ra:start',
        'm:kw',
        'kw:view',
        'm:fwd',
        'fwd:toggle_alias',
        'm:export',
        'm:inbox',
        'comp:start',
        'att:clear',
        'ai:sum:missing-id',
        'act:copy:missing-id',
      ];

      for (const data of callbacks) {
        fetchMock.mockClear();
        if (data === 'att:clear') {
          store.delete('session:interactive');
        }
        const req = new Request('https://worker.dev/', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-telegram-bot-api-secret-token': 'secret',
          },
          body: JSON.stringify({
            callback_query: {
              id: `cb-${data}`,
              from: { id: 123456, language_code: lang },
              message: { message_id: 50, chat: { id: 123456, type: 'private' } },
              data,
            },
          }),
        });

        const res = await worker.fetch(req, env);
        expect(res.status).toBe(200);

        for (const call of fetchMock.mock.calls) {
          const payload = JSON.parse(String(call[1]?.body || '{}'));
          const textToCheck = [
            payload.text || '',
            ...(Array.isArray(payload.reply_markup?.inline_keyboard)
              ? payload.reply_markup.inline_keyboard.flat().map((b: any) => b.text || '')
              : []),
          ].join('\n');

          expect(textToCheck, `Unexpected CJK text in callback "${data}" for ${lang}:\n${textToCheck}`).not.toMatch(HAS_CJK);
        }
      }
    }
  );

  it('ja-JP callbacks respond with localized Japanese kana/UI instead of Chinese fallback', async () => {
    const { kv } = createKvStore({ 'config:sys:system_language': 'ja-JP' });
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ ok: true, result: { message_id: 101 } }), { status: 200 })
    );
    vi.stubGlobal('fetch', fetchMock);

    const env: any = {
      TELEGRAM_BOT_TOKEN: 'bot-token',
      TELEGRAM_ADMIN_CHAT_ID: '123456',
      TELEGRAM_WEBHOOK_SECRET: 'secret',
      DEFAULT_LANGUAGE: 'ja-JP',
      MAIL_ROUTES_KV: kv,
    };

    for (const data of ['m:main', 'm:ai', 'm:ailimits', 'comp:start', 'att:clear']) {
      fetchMock.mockClear();
      const req = new Request('https://worker.dev/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-telegram-bot-api-secret-token': 'secret',
        },
        body: JSON.stringify({
          callback_query: {
            id: `cb-ja-${data}`,
            from: { id: 123456, language_code: 'ja-JP' },
            message: { message_id: 50, chat: { id: 123456, type: 'private' } },
            data,
          },
        }),
      });
      const res = await worker.fetch(req, env);
      expect(res.status).toBe(200);
      const bodies = fetchMock.mock.calls.map((c) => JSON.parse(String(c[1]?.body || '{}')).text || '').join('\n');
      expect(bodies).toMatch(/[\u3040-\u30ff]/);
    }
  });
});
