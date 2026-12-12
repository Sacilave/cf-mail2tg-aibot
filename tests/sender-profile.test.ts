import { describe, it, expect, vi, beforeEach } from 'vitest';
import worker, {
  getInteractiveSession,
  saveEmailReplyMeta,
} from '../src/index';
import {
  formatSenderHeader,
  filterSafeRecipients,
  buildOutboundEmailContent,
} from '../src/email-sender';
import {
  setSenderProfile,
  getSenderProfile,
  getOutboundPrefs,
  saveOutboundPrefs,
  createDefaultOutboundPrefs,
  parseBulkProfileTemplate,
  formatBulkProfileTemplate,
} from '../src/router';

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
    list: vi.fn(async ({ prefix }: { prefix?: string } = {}) => {
      const keys = Array.from(store.keys())
        .filter((k) => !prefix || k.startsWith(prefix))
        .map((name) => ({ name }));
      return { keys };
    }),
  };
}

describe('Sender Profiles, Presets & Mandatory Confirmation Flow', () => {
  let mockKv: ReturnType<typeof createMockKv>;
  let fetchMock: ReturnType<typeof vi.fn>;
  let env: any;

  beforeEach(() => {
    mockKv = createMockKv();
    mockKv.store.set('config:sys:resend_api_key', 're_test_key_999');
    fetchMock = vi.fn().mockImplementation(async (url: string) => {
      if (url.includes('api.resend.com/emails')) {
        return { ok: true, json: async () => ({ id: 're_sent_12345' }) };
      }
      return { ok: true, json: async () => ({ ok: true }) };
    });
    globalThis.fetch = fetchMock as any;

    env = {
      TELEGRAM_BOT_TOKEN: 'bot_token',
      TELEGRAM_ADMIN_CHAT_ID: '123456',
      TELEGRAM_WEBHOOK_SECRET: 'sec_123',
      EMAIL_DOMAIN: 'example.com',
      MAIL_ROUTES_KV: mockKv,
    };
  });

  const postMsg = async (text: string, messageId = 100) => {
    const req = new Request('https://worker.dev/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-telegram-bot-api-secret-token': 'sec_123',
      },
      body: JSON.stringify({
        message: {
          message_id: messageId,
          from: { id: 123456, language_code: 'zh-CN' },
          text,
        },
      }),
    });
    return worker.fetch(req, env);
  };

  const postCb = async (data: string, messageId = 200) => {
    const req = new Request('https://worker.dev/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-telegram-bot-api-secret-token': 'sec_123',
      },
      body: JSON.stringify({
        callback_query: {
          id: `cb_${Date.now()}_${Math.random()}`,
          from: { id: 123456, language_code: 'zh-CN' },
          data,
          message: { message_id: messageId },
        },
      }),
    });
    return worker.fetch(req, env);
  };

  describe('1. RFC 5322 / RFC 2047 & Anti-Loop Unit Tests', () => {
    it('formatSenderHeader safely quotes ASCII names, encodes UTF-8, and strips CRLF/angles', () => {
      expect(formatSenderHeader('support@example.com', 'Alice, Inc.')).toBe(
        '"Alice, Inc." <support@example.com>'
      );
      expect(formatSenderHeader('support@example.com', 'Bad\r\n<Evil> "Name"')).toBe(
        '"Bad Evil \\"Name\\"" <support@example.com>'
      );
      const zh = formatSenderHeader('support@example.com', 'Alice 客服团队');
      expect(zh).toMatch(/^=\?UTF-8\?B\?[A-Za-z0-9+/=]+\?= <support@example\.com>$/);
      expect(formatSenderHeader('support@example.com', '')).toBe('support@example.com');
    });

    it('filterSafeRecipients blocks self-loops, recipient-loops, and same-domain BCC loops', () => {
      const safe = filterSafeRecipients(
        [
          'support@example.com',
          'admin@example.com',
          'client@example.com',
          'archive@gmail.com',
          'ARCHIVE@gmail.com',
          'bad-email',
        ],
        'support@example.com',
        'client@example.com',
        true
      );
      expect(safe).toEqual(['archive@gmail.com']);
    });

    it('buildOutboundEmailContent renders pure body + toggled parts without mutating draft', () => {
      const profile = {
        id: 'support',
        displayName: 'Acme Support',
        greeting: '您好，',
        closing: 'Best regards,',
        signOffName: 'Acme Team',
        titleOrOrg: 'Customer Success',
        contactInfo: 'https://example.com',
        footerNote: '<script>alert(1)</script> Official Desk',
        replyTo: 'reply@external.com',
        defaultBcc: 'crm@external.com, loop@example.com',
      };

      // Default prefs: only displayName
      const onlyName = buildOutboundEmailContent({
        rawBody: 'Hello world',
        fromEmail: 'support@example.com',
        toEmail: 'user@example.com',
        profile,
        prefs: createDefaultOutboundPrefs(),
      });
      expect(onlyName.fromDisplayName).toBe('Acme Support');
      expect(onlyName.text).toBe('Hello world');
      expect(onlyName.replyTo).toBeUndefined();
      expect(onlyName.bcc).toBeUndefined();

      // Full prefs
      const full = buildOutboundEmailContent({
        rawBody: 'Hello world',
        fromEmail: 'support@example.com',
        toEmail: 'user@example.com',
        profile,
        prefs: {
          includeDisplayName: false,
          includeSignature: true,
          includeFooter: true,
          includeGreeting: true,
          includeReplyTo: true,
          includeBcc: true,
        },
      });
      expect(full.fromDisplayName).toBeUndefined();
      expect(full.text).toContain('您好，\n\nHello world\n\n-- \nBest regards,\nAcme Team');
      expect(full.text).toContain('Official Desk');
      expect(full.html).not.toContain('<script>');
      expect(full.html).toContain('&lt;script&gt;');
      expect(full.html).toContain('href="https://example.com"');
      expect(full.replyTo).toBe('reply@external.com');
      expect(full.bcc).toEqual(['crm@external.com']);
    });
  });

  describe('2. Bulk Multi-Line Template Parser', () => {
    it('parses full-width colons, multi-line footers, and clear tokens', () => {
      const tpl = [
        '署名：Alice',
        '致意: Cheers,',
        '落款: 无',
        '脚注：Line 1',
        'Line 2',
        '回信: desk@external.com',
        '密送: a@ext.com, b@ext.com',
      ].join('\n');

      const parsed = parseBulkProfileTemplate(tpl);
      expect(parsed.ok).toBe(true);
      if (parsed.ok) {
        expect(parsed.profile.displayName).toBe('Alice');
        expect(parsed.profile.closing).toBe('Cheers,');
        expect(parsed.profile.signOffName).toBeUndefined();
        expect(parsed.profile.footerNote).toBe('Line 1\nLine 2');
        expect(parsed.profile.replyTo).toBe('desk@external.com');
        expect(parsed.profile.defaultBcc).toBe('a@ext.com, b@ext.com');
      }
    });

    it('rejects invalid Reply-To or BCC emails in bulk template', () => {
      const bad = parseBulkProfileTemplate('署名: Alice\n回信: invalid-email');
      expect(bad.ok).toBe(false);
    });
  });

  describe('3. End-to-End Confirmation Toggles & Memory Persistence', () => {
    it('defaults to displayName-only, allows toggling on confirmation card, and remembers choice on next send', async () => {
      await setSenderProfile(mockKv, 'service', {
        displayName: 'Coconut Rat',
        closing: 'Best,',
        signOffName: 'Alice',
      });

      // 1st compose: /send -> select service -> to -> subject -> body
      await postMsg('/send');
      await postCb('comp:from:service@example.com');
      await postMsg('alice@example.com');
      await postMsg('First Mail');
      await postMsg('Body 1');

      let session = await getInteractiveSession(mockKv);
      expect(session?.composeStep).toBe('confirm');
      expect(session?.outboundPrefs?.includeDisplayName).toBe(true);
      expect(session?.outboundPrefs?.includeSignature).toBe(false);

      const sidTag = String(session!.createdAt || 0).slice(-6);

      // Toggle OFF displayName, toggle ON signature
      await postCb(`sp:t:dn:${sidTag}`);
      await postCb(`sp:t:sig:${sidTag}`);

      session = await getInteractiveSession(mockKv);
      expect(session?.outboundPrefs?.includeDisplayName).toBe(false);
      expect(session?.outboundPrefs?.includeSignature).toBe(true);

      // Confirm send
      fetchMock.mockClear();
      await postCb('comp:send');
      const resendCall1 = fetchMock.mock.calls.find((c: any) => c[0].includes('api.resend.com/emails'));
      expect(resendCall1).toBeDefined();
      const payload1 = JSON.parse(resendCall1![1].body);
      expect(payload1.from).toBe('service@example.com'); // displayName toggled OFF
      expect(payload1.text).toContain('-- \nBest,\nAlice'); // signature toggled ON

      // 2nd compose with same route: should remember { includeDisplayName: false, includeSignature: true }
      await postMsg('/send');
      await postCb('comp:from:service@example.com');
      await postMsg('bob@example.com');
      await postMsg('Second Mail');
      await postMsg('Body 2');

      const session2 = await getInteractiveSession(mockKv);
      expect(session2?.composeStep).toBe('confirm');
      expect(session2?.outboundPrefs?.includeDisplayName).toBe(false);
      expect(session2?.outboundPrefs?.includeSignature).toBe(true);
    });

    it('ignores stale confirmation toggle callbacks from expired cards', async () => {
      await setSenderProfile(mockKv, 'service', { displayName: 'Alice' });
      await postMsg('/send');
      await postCb('comp:from:service@example.com');
      await postMsg('alice@example.com');
      await postMsg('Subject');
      await postMsg('Body');

      const sessionBefore = await getInteractiveSession(mockKv);
      await postCb('sp:t:dn:000000'); // wrong sidTag
      const sessionAfter = await getInteractiveSession(mockKv);
      expect(sessionAfter?.outboundPrefs?.includeDisplayName).toBe(
        sessionBefore?.outboundPrefs?.includeDisplayName
      );
    });

    it('supports reply_email confirmation card with toggles and memory', async () => {
      await setSenderProfile(mockKv, 'support', {
        displayName: 'support',
        closing: 'Regards,',
        signOffName: 'Vibe Team',
      });
      const replyId = await saveEmailReplyMeta(mockKv, {
        from: 'user@example.com',
        to: 'support@example.com',
        subject: 'Question',
        messageId: '<q1@example.com>',
      });

      await postCb(`rep:${replyId}`);
      await postMsg('Here is the answer.');

      const session = await getInteractiveSession(mockKv);
      expect(session?.replyStep).toBe('confirm');
      const sidTag = String(session!.createdAt || 0).slice(-6);

      // Toggle signature ON
      await postCb(`sp:t:sig:${sidTag}`);
      fetchMock.mockClear();
      await postCb('rep:ok');

      const resendCall = fetchMock.mock.calls.find((c: any) => c[0].includes('api.resend.com/emails'));
      expect(resendCall).toBeDefined();
      const payload = JSON.parse(resendCall![1].body);
      expect(payload.from).toBe('"support" <support@example.com>');
      expect(payload.text).toContain('Here is the answer.');
      expect(payload.text).toContain('-- \nRegards,\nVibe Team');

      const savedPrefs = await getOutboundPrefs(mockKv, 'support');
      expect(savedPrefs.includeDisplayName).toBe(true);
      expect(savedPrefs.includeSignature).toBe(true);
    });

    it('supports bulk multi-line profile setup via Telegram buttons', async () => {
      await postCb('sp:list');
      await postCb('sp:vi:0'); // service
      await postCb('sp:f:bulk');

      const session = await getInteractiveSession(mockKv);
      expect(session?.type).toBe('edit_sender_profile_bulk');
      expect(session?.editingProfilePrefix).toBe('service');

      const tpl = formatBulkProfileTemplate(
        {
          id: 'service',
          displayName: 'Acme Studio',
          closing: 'Best,',
          signOffName: 'Alice',
          contactInfo: 'https://example.com',
        },
        undefined
      );
      await postMsg(tpl);

      const { profile, source } = await getSenderProfile(mockKv, 'service');
      expect(source).toBe('custom');
      expect(profile?.displayName).toBe('Acme Studio');
      expect(profile?.contactInfo).toBe('https://example.com');
    });
  });
});
