/**
 * =============================================================================
 * Module: src/handlers/setup.ts
 * Description: Fail-Closed webhook & Telegram command registration handler,
 *              plus constant-time secret comparison and error sanitization.
 * =============================================================================
 */

import { sanitizeErrorMessage } from '../ai';
import { getCommandsPayload, resolveLanguage, syncAllTelegramCommands } from '../i18n';
import type { Env } from '../types';

/**
 * Constant-time string equality check via fixed-length SHA-256 digests (hides secret length).
 */
export async function timingSafeEqualStr(a: string, b: string): Promise<boolean> {
  const enc = new TextEncoder();
  const [hashA, hashB] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(a)),
    crypto.subtle.digest('SHA-256', enc.encode(b)),
  ]);
  const bytesA = new Uint8Array(hashA);
  const bytesB = new Uint8Array(hashB);
  let mismatch = 0;
  for (let i = 0; i < bytesA.length; i++) {
    mismatch |= bytesA[i] ^ bytesB[i];
  }
  return mismatch === 0;
}

export function sanitizeSetupError(raw: unknown, botToken?: string, webhookSecret?: string): string {
  let msg = sanitizeErrorMessage(String(raw || 'Setup failed'));
  if (botToken) msg = msg.split(botToken).join('[REDACTED_BOT_TOKEN]');
  if (webhookSecret) msg = msg.split(webhookSecret).join('[REDACTED_SECRET]');
  return msg;
}

export async function handleSetupRequest(
  request: Request,
  url: URL,
  env: Env | undefined,
  botToken: string,
  webhookSecret?: string
): Promise<Response> {
  if (!webhookSecret) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: '503 Service Unavailable: TELEGRAM_WEBHOOK_SECRET must be configured before setup.',
      }),
      {
        status: 503,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
        },
      }
    );
  }

  const querySecret = url.searchParams.get('secret')?.trim();
  const headerSecret = request.headers.get('x-telegram-bot-api-secret-token')?.trim();
  const authHeader = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '').trim();
  const providedSecret = headerSecret || authHeader || querySecret;
  if (!providedSecret || !(await timingSafeEqualStr(providedSecret, webhookSecret))) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: '403 Forbidden: Invalid or missing setup secret token (?secret=... or X-Telegram-Bot-Api-Secret-Token)',
      }),
      {
        status: 403,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
        },
      }
    );
  }

  const webhookUrl = `${url.origin}/`;
  try {
    const currentLang = await resolveLanguage(env?.MAIL_ROUTES_KV, env?.DEFAULT_LANGUAGE);
    const commandsPayload = getCommandsPayload(currentLang);

    const cmdRes = await fetch(`https://api.telegram.org/bot${botToken}/setMyCommands`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(commandsPayload),
      signal: AbortSignal.timeout(15000),
    });
    const cmdData = await cmdRes.json();

    if (url.pathname === '/setup-commands') {
      const syncAll = url.searchParams.get('all') === 'true' || url.searchParams.get('multi') === 'true';
      if (syncAll) {
        const allResults = await syncAllTelegramCommands(botToken, currentLang);
        return new Response(JSON.stringify({ ok: true, multiLanguage: true, results: allResults }, null, 2), {
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'no-store',
          },
        });
      }
      return new Response(JSON.stringify({ ok: true, setMyCommands: cmdData }, null, 2), {
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
        },
      });
    }

    const infoRes = await fetch(`https://api.telegram.org/bot${botToken}/getWebhookInfo`, {
      signal: AbortSignal.timeout(15000),
    });
    const infoData: any = await infoRes.json().catch(() => ({}));

    const tgRes = await fetch(`https://api.telegram.org/bot${botToken}/setWebhook`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: webhookUrl, secret_token: webhookSecret }),
      signal: AbortSignal.timeout(15000),
    });
    const tgData = await tgRes.json();
    return new Response(
      JSON.stringify({ ok: true, webhookUrl, setMyCommands: cmdData, info: infoData, telegram: tgData }, null, 2),
      {
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
        },
      }
    );
  } catch (err: any) {
    return new Response(
      JSON.stringify({ ok: false, error: sanitizeSetupError(err?.message || err, botToken, webhookSecret) }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
        },
      }
    );
  }
}
