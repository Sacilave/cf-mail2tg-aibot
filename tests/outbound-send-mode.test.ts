import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import worker, {
  getTranslation,
  SUPPORTED_LANGUAGES,
} from '../src/index';
import {
  getOutboundSendMode,
  setOutboundSendMode,
  setInteractiveSession,
  getInteractiveSession,
  clearInteractiveSession,
} from '../src/router';
import { runOutboundConfirmationTimer } from '../src/handlers/outbound-timer';
import {
  renderOutboundConfirmCard,
  getOutboundConfirmKeyboard,
} from '../src/card-renderer';

function createMockKv() {
  const store = new Map<string, string>();
  return {
    store,
    get: vi.fn(async (key: string) => store.get(key) ?? null),
    put: vi.fn(async (key: string, val: string) => {
      store.set(key, val);
    }),
    delete: vi.fn(async (key: string) => {
      store.delete(key);
    }),
  };
}

function makeWebhookReq(body: any, secret = 'test-secret') {
  return new Request('https://mail.example.com/telegram/webhook', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Telegram-Bot-Api-Secret-Token': secret,
    },
    body: JSON.stringify(body),
  });
}

describe('Outbound Send Mode (Manual Reminder & Countdown Auto-Send)', () => {
  let kv: ReturnType<typeof createMockKv>;
  let fetchSpy: ReturnType<typeof vi.fn>;
  let env: any;

  beforeEach(() => {
    kv = createMockKv();
    fetchSpy = vi.fn(async (url: string) => {
      if (String(url).includes('api.resend.com')) {
        return new Response(JSON.stringify({ id: 're_auto_123' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }
      return new Response(
        JSON.stringify({ ok: true, result: { message_id: 777 } }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    });
    vi.stubGlobal('fetch', fetchSpy);
    env = {
      TELEGRAM_BOT_TOKEN: 'bot-token',
      TELEGRAM_ADMIN_CHAT_ID: '123456',
      TELEGRAM_WEBHOOK_SECRET: 'test-secret',
      RESEND_API_KEY: 're_test_key',
      EMAIL_DOMAIN: 'example.com',
      DEFAULT_LANGUAGE: 'zh-CN',
      MAIL_ROUTES_KV: kv,
    };
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('defaults to manual mode and switches via m:sendmode / sm:set:* callbacks', async () => {
    expect(await getOutboundSendMode(kv)).toBe('manual');

    const openRes = await worker.fetch(
      makeWebhookReq({
        callback_query: {
          id: 'cb1',
          from: { id: 123456 },
          message: { message_id: 10, chat: { id: 123456 } },
          data: 'm:sendmode',
        },
      }),
      env,
      { waitUntil: vi.fn() }
    );
    expect(openRes.status).toBe(200);

    await worker.fetch(
      makeWebhookReq({
        callback_query: {
          id: 'cb2',
          from: { id: 123456 },
          message: { message_id: 10, chat: { id: 123456 } },
          data: 'sm:set:auto_countdown',
        },
      }),
      env,
      { waitUntil: vi.fn() }
    );
    expect(await getOutboundSendMode(kv)).toBe('auto_countdown');

    await worker.fetch(
      makeWebhookReq({
        callback_query: {
          id: 'cb3',
          from: { id: 123456 },
          message: { message_id: 10, chat: { id: 123456 } },
          data: 'sm:set:manual',
        },
      }),
      env,
      { waitUntil: vi.fn() }
    );
    expect(await getOutboundSendMode(kv)).toBe('manual');
  });

  it('manual mode: sends unconfirmed reminder with quick Send/Cancel buttons if still pending', async () => {
    const createdAt = Date.now();
    await setInteractiveSession(kv, {
      type: 'compose_email',
      composeStep: 'confirm',
      composeFrom: 'hello@example.com',
      composeTo: 'alice@example.com',
      composeSubject: 'Meeting Notes',
      composeBody: 'See you tomorrow',
      createdAt,
      confirmNonce: 'nonce-1',
    });

    const outcome = await runOutboundConfirmationTimer({
      env,
      botToken: env.TELEGRAM_BOT_TOKEN,
      adminChatId: env.TELEGRAM_ADMIN_CHAT_ID,
      dict: getTranslation('zh-CN'),
      mode: 'compose',
      sendMode: 'manual',
      sessionCreatedAt: createdAt,
      confirmNonce: 'nonce-1',
      toAddress: 'alice@example.com',
      subject: 'Meeting Notes',
      delayMs: 0,
    });

    expect(outcome).toBe('reminded');
    const sendCalls = fetchSpy.mock.calls.filter(([u]) => String(u).includes('/sendMessage'));
    expect(sendCalls.length).toBe(1);
    const payload = JSON.parse(sendCalls[0][1].body);
    expect(payload.text).toContain('alice@example.com');
    expect(payload.text).toContain('Meeting Notes');
    expect(payload.reply_markup.inline_keyboard[0][0].callback_data).toBe('comp:send');
    expect(payload.reply_markup.inline_keyboard[0][1].callback_data).toBe('m:cancel');
  });

  it('manual mode: aborts reminder if user already confirmed or cancelled', async () => {
    const createdAt = Date.now();
    await setInteractiveSession(kv, {
      type: 'reply_email',
      replyStep: 'confirm',
      fromRoute: 'hello@example.com',
      targetSender: 'bob@example.com',
      subject: 'Hello',
      replyBody: 'Got it',
      createdAt,
      confirmNonce: 'nonce-2',
    });
    await clearInteractiveSession(kv);

    const outcome = await runOutboundConfirmationTimer({
      env,
      botToken: env.TELEGRAM_BOT_TOKEN,
      adminChatId: env.TELEGRAM_ADMIN_CHAT_ID,
      dict: getTranslation('zh-CN'),
      mode: 'reply',
      sendMode: 'manual',
      sessionCreatedAt: createdAt,
      confirmNonce: 'nonce-2',
      toAddress: 'bob@example.com',
      subject: 'Hello',
      delayMs: 0,
    });

    expect(outcome).toBe('aborted');
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('auto_countdown mode: renders identical confirm buttons plus Pause Auto-Send button, and ob:pause pauses countdown', async () => {
    await setOutboundSendMode(kv, 'auto_countdown');
    const dict = getTranslation('zh-CN');
    const prefs = {
      includeDisplayName: false,
      includeSignature: false,
      includeFooter: false,
      includeGreeting: false,
      includeReplyTo: false,
      includeBcc: false,
    };

    const card = renderOutboundConfirmCard({
      mode: 'compose',
      dict,
      fromAddress: 'hello@example.com',
      toAddress: 'alice@example.com',
      subject: 'Test',
      body: 'Hi there',
      prefs,
      sendMode: 'auto_countdown',
      countdownSeconds: 15,
      countdownPaused: false,
    });
    expect(card).toContain('15');

    const kb = getOutboundConfirmKeyboard({
      mode: 'compose',
      dict,
      prefs,
      sidTag: '123456',
      sendMode: 'auto_countdown',
      countdownPaused: false,
    });
    const allCallbacks = kb.flat().map((b) => b.callback_data);
    expect(allCallbacks).toContain('ob:pause:123456');
    expect(allCallbacks).toContain('comp:send');
    expect(allCallbacks).toContain('m:cancel');

    const createdAt = 1700000123456;
    await setInteractiveSession(kv, {
      type: 'compose_email',
      composeStep: 'confirm',
      composeFrom: 'hello@example.com',
      composeTo: 'alice@example.com',
      composeSubject: 'Test',
      composeBody: 'Hi there',
      createdAt,
      confirmNonce: 'nonce-3',
    });

    await worker.fetch(
      makeWebhookReq({
        callback_query: {
          id: 'cb-pause',
          from: { id: 123456 },
          message: { message_id: 22, chat: { id: 123456 } },
          data: 'ob:pause:123456',
        },
      }),
      env,
      { waitUntil: vi.fn() }
    );

    const updated = await getInteractiveSession(kv);
    expect(updated?.autoSendPaused).toBe(true);
    expect(updated?.confirmNonce).not.toBe('nonce-3');

    const autoSendFn = vi.fn();
    const outcome = await runOutboundConfirmationTimer({
      env,
      botToken: env.TELEGRAM_BOT_TOKEN,
      adminChatId: env.TELEGRAM_ADMIN_CHAT_ID,
      dict,
      mode: 'compose',
      sendMode: 'auto_countdown',
      sessionCreatedAt: createdAt,
      confirmNonce: 'nonce-3',
      toAddress: 'alice@example.com',
      subject: 'Test',
      delayMs: 0,
      executeAutoSend: autoSendFn,
    });
    expect(outcome).toBe('aborted');
    expect(autoSendFn).not.toHaveBeenCalled();
  });

  it('auto_countdown mode: fires executeAutoSend when timer completes and session is still active', async () => {
    const createdAt = Date.now();
    await setInteractiveSession(kv, {
      type: 'reply_email',
      replyStep: 'confirm',
      fromRoute: 'hello@example.com',
      targetSender: 'bob@example.com',
      subject: 'Quick check',
      replyBody: 'Auto sent body',
      createdAt,
      confirmNonce: 'nonce-4',
    });

    const autoSendFn = vi.fn(async () => {});
    const outcome = await runOutboundConfirmationTimer({
      env,
      botToken: env.TELEGRAM_BOT_TOKEN,
      adminChatId: env.TELEGRAM_ADMIN_CHAT_ID,
      dict: getTranslation('en-US'),
      mode: 'reply',
      sendMode: 'auto_countdown',
      sessionCreatedAt: createdAt,
      confirmNonce: 'nonce-4',
      toAddress: 'bob@example.com',
      subject: 'Quick check',
      delayMs: 0,
      executeAutoSend: autoSendFn,
    });

    expect(outcome).toBe('auto_sent');
    expect(autoSendFn).toHaveBeenCalledTimes(1);
  });

  it('all 10 locales define complete send mode & reminder i18n keys', () => {
    for (const meta of SUPPORTED_LANGUAGES) {
      const dict = getTranslation(meta.code);
      expect(dict.dashboard.btnSendMode).toBeTruthy();
      expect(dict.dashboard.sendModeTitle).toBeTruthy();
      expect(dict.dashboard.sendModeDesc('label', 25, 15)).toContain('25');
      expect(dict.dashboard.sendModeDesc('label', 25, 15)).toContain('15');
      expect(dict.dashboard.btnSendModeManual).toBeTruthy();
      expect(dict.dashboard.btnSendModeAuto(15)).toContain('15');
      expect(dict.dashboard.btnBackMore).toBeTruthy();
      expect(dict.dashboard.toastSendModeManual(25)).toContain('25');
      expect(dict.dashboard.toastSendModeAuto(15)).toContain('15');
      expect(dict.composeCard?.btnPauseAutoSend).toBeTruthy();
      expect(dict.composeCard?.toastAutoSendPaused).toBeTruthy();
      expect(dict.composeCard?.confirmCountdownPrompt?.(15)).toContain('15');
      expect(dict.composeCard?.confirmCountdownPausedPrompt).toBeTruthy();
      expect(dict.composeCard?.unconfirmedReminderCard?.('a@b.com', 'Subj', 25)).toContain('a@b.com');
    }
  });
});
