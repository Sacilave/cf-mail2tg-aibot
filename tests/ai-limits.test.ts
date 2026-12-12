import { describe, it, expect, vi, beforeEach } from 'vitest';
import app, {
  DEFAULT_AI_LIMITS,
  MAX_AI_LIMITS_PRESET,
  getEffectiveAiLimits,
  resetAiLimits,
  saveEmailReplyMeta,
  summarizeEmail,
  translateEmail,
  renderEmailTranslationCards,
  renderAiLimitsCard,
  getAiLimitsMenuKeyboard,
  getAiLimitPresetKeyboard,
  getTranslation,
} from '../src/index';
import {
  buildSummarizePrompt,
  buildTranslatePrompt,
  parseTranslationResponse,
  stripThinkingTags,
} from '../src/ai/prompt';
import { getAiMenuKeyboard } from '../src/card-renderer';

describe('AI Limits Configuration & Generous Defaults', () => {
  let kvStore: Record<string, string>;
  let mockKv: any;

  beforeEach(() => {
    vi.restoreAllMocks();
    kvStore = {};
    mockKv = {
      get: vi.fn(async (key: string) => kvStore[key] || null),
      put: vi.fn(async (key: string, val: string) => {
        kvStore[key] = val;
      }),
      delete: vi.fn(async (key: string) => {
        delete kvStore[key];
      }),
    };
  });

  it('should provide generous default limits (120s timeout, 50,000 context chars, 8,192 output tokens)', async () => {
    expect(DEFAULT_AI_LIMITS.timeoutMs).toBe(120000);
    expect(DEFAULT_AI_LIMITS.maxContextChars).toBe(50000);
    expect(DEFAULT_AI_LIMITS.maxOutputTokens).toBe(8192);

    const resolved = await getEffectiveAiLimits({}, mockKv);
    expect(resolved.timeoutMs).toBe(120000);
    expect(resolved.maxContextChars).toBe(50000);
    expect(resolved.maxOutputTokens).toBe(8192);
    expect(resolved.sources).toEqual({
      timeoutMs: 'default',
      maxContextChars: 'default',
      maxOutputTokens: 'default',
    });
  });

  it('should resolve limits with priority KV > Env > Default and clamp within bounds', async () => {
    const env = {
      AI_TIMEOUT_MS: '180000',
      AI_MAX_CONTEXT_CHARS: '100000',
      AI_MAX_OUTPUT_TOKENS: '16384',
    };

    const fromEnv = await getEffectiveAiLimits(env, mockKv);
    expect(fromEnv.timeoutMs).toBe(180000);
    expect(fromEnv.maxContextChars).toBe(100000);
    expect(fromEnv.maxOutputTokens).toBe(16384);
    expect(fromEnv.sources.timeoutMs).toBe('env');

    // KV overrides Env
    kvStore['config:sys:ai_timeout_ms'] = '240000';
    kvStore['config:sys:ai_max_context_chars'] = '9999999'; // should clamp to 500000
    kvStore['config:sys:ai_max_output_tokens'] = '100'; // should clamp to 512

    const fromKv = await getEffectiveAiLimits(env, mockKv);
    expect(fromKv.timeoutMs).toBe(240000);
    expect(fromKv.maxContextChars).toBe(500000);
    expect(fromKv.maxOutputTokens).toBe(512);
    expect(fromKv.sources).toEqual({
      timeoutMs: 'kv',
      maxContextChars: 'kv',
      maxOutputTokens: 'kv',
    });

    await resetAiLimits(mockKv);
    const afterReset = await getEffectiveAiLimits({}, mockKv);
    expect(afterReset.timeoutMs).toBe(DEFAULT_AI_LIMITS.timeoutMs);
    expect(afterReset.maxContextChars).toBe(DEFAULT_AI_LIMITS.maxContextChars);
    expect(afterReset.maxOutputTokens).toBe(DEFAULT_AI_LIMITS.maxOutputTokens);
  });

  it('should pass long email content (e.g. 20,000 chars) without truncating at old 2500/3000 limits', () => {
    const longBody = 'Hello world! '.repeat(1500) + 'FINAL_SENTENCE_MARKER';
    const sumPrompt = buildSummarizePrompt('a@b.com', 'Long Subject', longBody, '简体中文');
    const trPrompt = buildTranslatePrompt('Long Subject', longBody, '简体中文');

    expect(sumPrompt).toContain('FINAL_SENTENCE_MARKER');
    expect(trPrompt).toContain('FINAL_SENTENCE_MARKER');

    // Respects explicit custom maxContextChars
    const smallPrompt = buildTranslatePrompt('Sub', longBody, '简体中文', 2000);
    expect(smallPrompt).not.toContain('FINAL_SENTENCE_MARKER');
  });

  it('should strip <think> reasoning blocks before parsing translation JSON', () => {
    expect(stripThinkingTags('<think>internal thought</think>Hello')).toBe('Hello');

    const raw = `<think>Let me translate carefully...</think>\n{"translatedSubject": "季度报告", "translatedText": "这是完整的翻译正文。"}`;
    const parsed = parseTranslationResponse(raw, 'Quarterly Report', 'Original');
    expect(parsed.translatedSubject).toBe('季度报告');
    expect(parsed.translatedText).toBe('这是完整的翻译正文。');
  });

  it('should retry without max_tokens if an OpenAI-compatible endpoint rejects a high max_tokens value', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: false,
        status: 400,
        text: async () => 'Invalid max_tokens: exceeds model limit of 4096',
      })
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => ({
          choices: [
            {
              message: {
                content: JSON.stringify({
                  translatedSubject: '测试主题',
                  translatedText: '翻译成功内容',
                }),
              },
            },
          ],
        }),
      });
    vi.stubGlobal('fetch', fetchMock);

    const res = await translateEmail({
      provider: 'openai',
      apiKey: 'sk-test-key',
      model: 'gpt-4o-mini',
      subject: 'Test Subject',
      bodyText: 'Hello there',
      maxOutputTokens: 32768,
    });

    expect(res.success).toBe(true);
    expect(res.translatedText).toBe('翻译成功内容');
    expect(fetchMock).toHaveBeenCalledTimes(2);

    const firstBody = JSON.parse(fetchMock.mock.calls[0][1].body);
    const secondBody = JSON.parse(fetchMock.mock.calls[1][1].body);
    expect(firstBody.max_tokens).toBe(32768);
    expect(secondBody.max_tokens).toBeUndefined();
  });

  it('should split long translated emails into multiple Telegram-safe cards without losing text', () => {
    const dict = getTranslation('zh-CN');
    const longTranslation = Array.from({ length: 80 }, (_, i) => `第 ${i + 1} 段：这是一段较长的邮件翻译正文内容，用于验证超长译文自动分段推送功能。`).join('\n');

    const cards = renderEmailTranslationCards({
      dict,
      subject: 'Long Email',
      translatedSubject: '超长邮件',
      translatedText: longTranslation,
      provider: 'deepseek',
    });

    expect(cards.length).toBeGreaterThan(1);
    expect(cards[0]).toContain(`(1/${cards.length})`);
    expect(cards[cards.length - 1]).toContain(`(${cards.length}/${cards.length})`);
    expect(cards[cards.length - 1]).toContain('第 80 段');
  });

  it('should include AI limits settings button in AI menu and render limits keyboards properly', () => {
    const dict = getTranslation('zh-CN');
    const aiKb = getAiMenuKeyboard(dict, 'deepseek', 'deepseek-chat');
    const flatAiBtns = aiKb.flat();
    expect(flatAiBtns.some((b) => b.callback_data === 'm:ailimits')).toBe(true);

    const limitsCard = renderAiLimitsCard(DEFAULT_AI_LIMITS);
    expect(limitsCard).toContain('120 秒');
    expect(limitsCard).toContain('50,000 字符');
    expect(limitsCard).toContain('8,192 tokens');

    const limitsKb = getAiLimitsMenuKeyboard(dict).flat();
    expect(limitsKb.some((b) => b.callback_data === 'ailim:timeout')).toBe(true);
    expect(limitsKb.some((b) => b.callback_data === 'ailim:context')).toBe(true);
    expect(limitsKb.some((b) => b.callback_data === 'ailim:tokens')).toBe(true);
    expect(limitsKb.some((b) => b.callback_data === 'ailim:max')).toBe(true);
    expect(limitsKb.some((b) => b.callback_data === 'ailim:reset')).toBe(true);

    const timeoutPresets = getAiLimitPresetKeyboard(dict, 'timeout', 120000).flat();
    expect(timeoutPresets.some((b) => b.callback_data === 'ailim:set:timeout:120000' && b.text.includes('✓'))).toBe(true);
    expect(timeoutPresets.some((b) => b.callback_data === 'ailim:custom:timeout')).toBe(true);
  });

  describe('Telegram Webhook interactive AI limits menu', () => {
    const makeEnv = () => ({
      MAIL_ROUTES_KV: mockKv,
      TELEGRAM_BOT_TOKEN: '123456:mock_token',
      TELEGRAM_ADMIN_CHAT_ID: '123456789',
      TELEGRAM_WEBHOOK_SECRET: 'test_webhook_secret',
      DEEPSEEK_API_KEY: 'sk-mock-deepseek',
    });

    const postCallback = async (data: string) =>
      app.fetch(
        new Request('https://worker.example.com/', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-telegram-bot-api-secret-token': 'test_webhook_secret',
          },
          body: JSON.stringify({
            callback_query: {
              id: 'cb_1',
              from: { id: 123456789, language_code: 'zh-CN' },
              message: { message_id: 99 },
              data,
            },
          }),
        }),
        makeEnv() as any
      );

    const postMessage = async (text: string) =>
      app.fetch(
        new Request('https://worker.example.com/', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-telegram-bot-api-secret-token': 'test_webhook_secret',
          },
          body: JSON.stringify({
            message: {
              message_id: 100,
              chat: { id: 123456789 },
              from: { id: 123456789, language_code: 'zh-CN' },
              text,
            },
          }),
        }),
        makeEnv() as any
      );

    it('should support preset update, one-tap max, reset, and custom numeric input via menu', async () => {
      vi.stubGlobal(
        'fetch',
        vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true, result: {} })))
      );

      // 1. Preset timeout 180s
      await postCallback('ailim:set:timeout:180000');
      expect(kvStore['config:sys:ai_timeout_ms']).toBe('180000');

      // 2. Preset context 100,000
      await postCallback('ailim:set:context:100000');
      expect(kvStore['config:sys:ai_max_context_chars']).toBe('100000');

      // 3. Preset tokens 16,384
      await postCallback('ailim:set:tokens:16384');
      expect(kvStore['config:sys:ai_max_output_tokens']).toBe('16384');

      // 4. One-tap max
      await postCallback('ailim:max');
      expect(kvStore['config:sys:ai_timeout_ms']).toBe(String(MAX_AI_LIMITS_PRESET.timeoutMs));
      expect(kvStore['config:sys:ai_max_context_chars']).toBe(String(MAX_AI_LIMITS_PRESET.maxContextChars));
      expect(kvStore['config:sys:ai_max_output_tokens']).toBe(String(MAX_AI_LIMITS_PRESET.maxOutputTokens));

      // 5. Reset to generous defaults
      await postCallback('ailim:reset');
      expect(kvStore['config:sys:ai_timeout_ms']).toBeUndefined();
      expect(kvStore['config:sys:ai_max_context_chars']).toBeUndefined();
      expect(kvStore['config:sys:ai_max_output_tokens']).toBeUndefined();

      // 6. Custom numeric input for timeout (240 seconds)
      await postCallback('ailim:custom:timeout');
      await postMessage('240');
      expect(kvStore['config:sys:ai_timeout_ms']).toBe('240000');
    });

    it('should pass custom KV limits into ai:tr translation request', async () => {
      kvStore['config:sys:ai_timeout_ms'] = '240000';
      kvStore['config:sys:ai_max_context_chars'] = '120000';
      kvStore['config:sys:ai_max_output_tokens'] = '16384';

      const replyId = await saveEmailReplyMeta(mockKv, {
        from: 'partner@global.com',
        to: 'me@example.com',
        subject: 'Long Contract',
        bodyText: 'Clause 1. '.repeat(600) + 'END_OF_CONTRACT_CLAUSE',
      });

      let capturedAiBody: any = null;
      const fetchMock = vi.fn().mockImplementation(async (url: string, init?: RequestInit) => {
        if (String(url).includes('deepseek')) {
          capturedAiBody = JSON.parse(String(init?.body || '{}'));
          return new Response(
            JSON.stringify({
              choices: [
                {
                  message: {
                    content: JSON.stringify({
                      translatedSubject: '长合同',
                      translatedText: '翻译后的完整合同内容。',
                    }),
                  },
                },
              ],
            }),
            { status: 200 }
          );
        }
        return new Response(JSON.stringify({ ok: true, result: {} }), { status: 200 });
      });
      vi.stubGlobal('fetch', fetchMock);

      const res = await postCallback(`ai:tr:${replyId}`);
      expect(res.status).toBe(200);
      expect(capturedAiBody).not.toBeNull();
      expect(capturedAiBody.max_tokens).toBe(16384);
      expect(capturedAiBody.messages[0].content).toContain('END_OF_CONTRACT_CLAUSE');
    });
  });
});
