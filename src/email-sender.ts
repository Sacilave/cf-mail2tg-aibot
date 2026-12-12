/**
 * =============================================================================
 * Module: src/email-sender.ts
 * Description: Hardened Outbound Email Dispatcher via Resend API
 *              Strictly compliant with RFC 5322 & RFC 2822 (Re:, In-Reply-To, References).
 *              Hardened against CRLF Header Injection & Malformed Addresses.
 * =============================================================================
 */

import { escapeHtml, extractCleanEmail, extractDomain } from './sanitizer';
import { isValidEmail, hasSignatureContent } from './router';
import type { SenderProfile, OutboundIncludePrefs } from './types';

export interface SendEmailOptions {
  /** Resend API Key (starts with re_) */
  apiKey: string;
  /** Sender address (must match verified domain, e.g. support@example.com) */
  from: string;
  /** Optional sender display name (RFC 5322 / RFC 2047 formatted) */
  fromName?: string;
  /** Recipient address (original sender, e.g. client@example.com) */
  to: string;
  /** Optional Reply-To email address */
  replyTo?: string;
  /** Optional CC email addresses */
  cc?: string[];
  /** Optional BCC email addresses */
  bcc?: string[];
  /** Email subject (e.g. Re: Original Subject) */
  subject: string;
  /** Plain text message body */
  text: string;
  /** Optional HTML body */
  html?: string;
  /** Message-ID of original email for threading (RFC 2822 In-Reply-To) */
  inReplyTo?: string;
  /** Message-ID references for threading (RFC 2822 References) */
  references?: string;
  /** Whether this is a reply (default: true if inReplyTo is provided, otherwise false) */
  isReply?: boolean;
  /** Outbound attachments (base64 content) */
  attachments?: Array<{ filename: string; content: string; contentType?: string }>;
  /** Resend Idempotency-Key to make retries safe */
  idempotencyKey?: string;
  /** Optional Resend metadata tags */
  tags?: Array<{ name: string; value: string }>;
}

export interface SendEmailResult {
  success: boolean;
  id?: string;
  error?: string;
}

/**
 * Sanitize header values to completely neutralize CRLF & Control Character Injection
 * Strips \r, \n, and ASCII non-printable control characters (0x00-0x1F, 0x7F)
 */
export function cleanHeaderValue(val?: string | null): string {
  if (!val) return '';
  return val.replace(/[\r\n\x00-\x1F\x7F]+/g, ' ').trim();
}

/**
 * Format subject to ensure standard 'Re: ' prefix without duplicate 'Re: Re:'
 * and sanitize against CRLF injection
 */
export function formatReplySubject(subject: string): string {
  const clean = cleanHeaderValue(subject);
  if (!clean) return 'Re: (No Subject)';
  if (/^re:\s*/i.test(clean)) {
    return clean;
  }
  return `Re: ${clean}`;
}

function toBase64Utf8(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin);
}

/**
 * Format RFC 5322 / RFC 2047 sender header: `"Display Name" <email@domain>`.
 * Strips CRLF, control chars, and angle brackets from displayName to prevent header injection.
 */
export function formatSenderHeader(cleanEmail: string, displayName?: string | null): string {
  const cleanAddr = cleanHeaderValue(extractCleanEmail(cleanEmail));
  if (!cleanAddr) return '';
  const rawName = cleanHeaderValue(displayName).replace(/[<>]+/g, '').trim();
  if (!rawName) return cleanAddr;
  const isAscii = /^[\x20-\x7E]+$/.test(rawName);
  if (isAscii) {
    const escaped = rawName.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
    return `"${escaped}" <${cleanAddr}>`;
  }
  return `=?UTF-8?B?${toBase64Utf8(rawName)}?= <${cleanAddr}>`;
}

/**
 * Filter & validate CC/BCC email list, preventing self-loops and same-domain routing loops.
 */
export function filterSafeRecipients(
  list: string[] | undefined,
  fromEmail: string,
  toEmail: string,
  blockSameDomain = false
): string[] {
  if (!Array.isArray(list) || list.length === 0) return [];
  const fromLower = fromEmail.toLowerCase();
  const toLower = toEmail.toLowerCase();
  const fromDomain = extractDomain(fromLower);
  const out: string[] = [];
  const seen = new Set<string>();
  for (const item of list) {
    const clean = cleanHeaderValue(extractCleanEmail(item));
    if (!clean || !isValidEmail(clean)) continue;
    const lower = clean.toLowerCase();
    if (lower === fromLower || lower === toLower) continue;
    if (blockSameDomain && fromDomain !== 'unknown' && extractDomain(lower) === fromDomain) {
      continue;
    }
    if (!seen.has(lower)) {
      seen.add(lower);
      out.push(clean);
      if (out.length >= 5) break;
    }
  }
  return out;
}

function linkifyEscapedText(text: string): string {
  const escaped = escapeHtml(text);
  return escaped.replace(
    /(https?:\/\/[^\s<>"'&]+(?:&amp;[^\s<>"'&]+)*)/gi,
    (url) => `<a href="${url}" style="color: #2563eb; text-decoration: none;">${url}</a>`
  );
}

export interface BuiltOutboundContent {
  text: string;
  html: string;
  fromDisplayName?: string;
  replyTo?: string;
  bcc?: string[];
  greetingPreview: string;
  signaturePreview: string;
  footerPreview: string;
}

/**
 * Pure renderer that composes final plain-text and HTML email bodies from raw user body,
 * SenderProfile, and OutboundIncludePrefs without mutating the raw user draft.
 */
export function buildOutboundEmailContent(options: {
  rawBody: string;
  fromEmail: string;
  toEmail: string;
  profile?: SenderProfile | null;
  prefs: OutboundIncludePrefs;
}): BuiltOutboundContent {
  const { rawBody, fromEmail, toEmail, profile, prefs } = options;
  const cleanBody = (rawBody || '').trim();

  const useDisplayName = Boolean(prefs.includeDisplayName && profile?.displayName?.trim());
  const useGreeting = Boolean(prefs.includeGreeting && profile?.greeting?.trim());
  const useSignature = Boolean(prefs.includeSignature && hasSignatureContent(profile));
  const useFooter = Boolean(prefs.includeFooter && profile?.footerNote?.trim());
  const useReplyTo = Boolean(prefs.includeReplyTo && profile?.replyTo?.trim());
  const useBcc = Boolean(prefs.includeBcc && profile?.defaultBcc?.trim());

  const greetingText = useGreeting ? profile!.greeting!.trim() : '';
  const sigLines: string[] = [];
  if (useSignature && profile) {
    if (profile.closing?.trim()) sigLines.push(profile.closing.trim());
    const signName = (profile.signOffName || profile.displayName || '').trim();
    if (signName) sigLines.push(signName);
    if (profile.titleOrOrg?.trim()) sigLines.push(profile.titleOrOrg.trim());
    if (profile.contactInfo?.trim()) sigLines.push(profile.contactInfo.trim());
  }
  const signatureText = sigLines.join('\n');
  const footerText = useFooter ? profile!.footerNote!.trim() : '';

  // Plain text assembly (RFC 3676 "-- " signature separator)
  const textParts: string[] = [];
  if (greetingText) textParts.push(greetingText);
  if (cleanBody) textParts.push(cleanBody);
  if (signatureText) textParts.push(`-- \n${signatureText}`);
  if (footerText) textParts.push(footerText);
  const finalText = textParts.join('\n\n');

  // HTML assembly
  const htmlBlocks: string[] = [];
  if (greetingText) {
    htmlBlocks.push(`<div style="margin-bottom: 12px; white-space: pre-wrap;">${escapeHtml(greetingText)}</div>`);
  }
  if (cleanBody) {
    htmlBlocks.push(`<div style="white-space: pre-wrap;">${escapeHtml(cleanBody)}</div>`);
  }
  if (signatureText) {
    const sigHtmlLines: string[] = [];
    if (profile?.closing?.trim()) {
      sigHtmlLines.push(`<div style="margin-bottom: 6px; color: #374151;">${escapeHtml(profile.closing.trim())}</div>`);
    }
    const signName = (profile?.signOffName || profile?.displayName || '').trim();
    if (signName) {
      sigHtmlLines.push(`<div style="font-weight: 600; color: #111827;">${escapeHtml(signName)}</div>`);
    }
    if (profile?.titleOrOrg?.trim()) {
      sigHtmlLines.push(`<div style="color: #6b7280; font-size: 13px;">${escapeHtml(profile.titleOrOrg.trim())}</div>`);
    }
    if (profile?.contactInfo?.trim()) {
      sigHtmlLines.push(`<div style="color: #6b7280; font-size: 13px; white-space: pre-wrap;">${linkifyEscapedText(profile.contactInfo.trim())}</div>`);
    }
    htmlBlocks.push(
      `<div style="margin-top: 20px; padding-top: 12px; border-top: 1px solid #e5e7eb;">${sigHtmlLines.join('')}</div>`
    );
  }
  if (footerText) {
    htmlBlocks.push(
      `<div style="margin-top: 16px; padding-top: 10px; border-top: 1px dashed #e5e7eb; font-size: 12px; color: #9ca3af; white-space: pre-wrap;">${linkifyEscapedText(footerText)}</div>`
    );
  }
  const finalHtml = `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 14px; line-height: 1.6; color: #111827;">${htmlBlocks.join('')}</div>`;

  let replyTo: string | undefined;
  if (useReplyTo && profile?.replyTo) {
    const cleanReply = cleanHeaderValue(extractCleanEmail(profile.replyTo));
    if (cleanReply && isValidEmail(cleanReply)) {
      replyTo = cleanReply;
    }
  }

  let bcc: string[] | undefined;
  if (useBcc && profile?.defaultBcc) {
    const rawBccs = profile.defaultBcc.split(/[,，;\n]+/).map((s) => s.trim()).filter(Boolean);
    const safeBccs = filterSafeRecipients(rawBccs, fromEmail, toEmail, true);
    if (safeBccs.length > 0) {
      bcc = safeBccs;
    }
  }

  return {
    text: finalText,
    html: finalHtml,
    fromDisplayName: useDisplayName ? profile!.displayName!.trim() : undefined,
    replyTo,
    bcc,
    greetingPreview: greetingText,
    signaturePreview: signatureText,
    footerPreview: footerText,
  };
}

/**
 * Send an email reply via Resend API with full parameter hardening
 */
export async function sendEmailViaResend(options: SendEmailOptions): Promise<SendEmailResult> {
  const { apiKey, from, to, subject, text, html, inReplyTo, references } = options;

  const cleanKey = (apiKey || '').trim().replace(/^['"]|['"]$/g, '');
  if (!cleanKey) {
    return {
      success: false,
      error: 'Resend API Key is missing. Please configure it via /setkey resend <key>',
    };
  }

  // Sanitize and validate email addresses
  const cleanFrom = cleanHeaderValue(extractCleanEmail(from));
  const cleanTo = cleanHeaderValue(extractCleanEmail(to));

  if (!cleanFrom || !cleanTo) {
    return {
      success: false,
      error: 'Sender or recipient address is missing or invalid.',
    };
  }

  if (!isValidEmail(cleanFrom)) {
    return {
      success: false,
      error: `Invalid sender email format: ${cleanFrom}`,
    };
  }

  if (!isValidEmail(cleanTo)) {
    return {
      success: false,
      error: `Invalid recipient email format: ${cleanTo}`,
    };
  }

  // Prevent sending to self in an infinite loop
  if (cleanFrom.toLowerCase() === cleanTo.toLowerCase()) {
    return {
      success: false,
      error: 'Sender and recipient address cannot be identical (preventing self-loop).',
    };
  }

  const isReplyEmail = options.isReply ?? Boolean(inReplyTo);
  const normalizedSubject = isReplyEmail ? formatReplySubject(subject) : (cleanHeaderValue(subject) || '(No Subject)');
  const headers: Record<string, string> = {};

  const cleanInReplyTo = cleanHeaderValue(inReplyTo);
  const cleanReferences = cleanHeaderValue(references);

  if (cleanInReplyTo) {
    headers['In-Reply-To'] = cleanInReplyTo;
  }
  if (cleanReferences) {
    headers['References'] = cleanReferences;
  } else if (cleanInReplyTo) {
    headers['References'] = cleanInReplyTo;
  }

  // Body cap defense: Cap text at 100KB to prevent edge memory exhaustion
  const maxBodyLength = 100 * 1024;
  const cleanText = (text || '').trim().slice(0, maxBodyLength);
  const formattedFrom = options.fromName ? formatSenderHeader(cleanFrom, options.fromName) : cleanFrom;

  const payload: Record<string, any> = {
    from: formattedFrom,
    to: [cleanTo],
    subject: normalizedSubject,
    text: cleanText,
  };

  if (options.replyTo) {
    const cleanReplyTo = cleanHeaderValue(extractCleanEmail(options.replyTo));
    if (cleanReplyTo && isValidEmail(cleanReplyTo)) {
      payload.reply_to = cleanReplyTo;
    }
  }

  const safeCc = filterSafeRecipients(options.cc, cleanFrom, cleanTo, false);
  if (safeCc.length > 0) {
    payload.cc = safeCc;
  }

  const safeBcc = filterSafeRecipients(options.bcc, cleanFrom, cleanTo, true);
  if (safeBcc.length > 0) {
    payload.bcc = safeBcc;
  }

  if (Array.isArray(options.tags) && options.tags.length > 0) {
    payload.tags = options.tags
      .slice(0, 10)
      .map((t) => ({
        name: cleanHeaderValue(t.name).replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 256),
        value: cleanHeaderValue(t.value).replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 256),
      }))
      .filter((t) => t.name && t.value);
  }

  if (html && html.trim()) {
    payload.html = html.trim().slice(0, maxBodyLength * 2);
  } else {
    // Generate clean HTML format fallback preserving line breaks
    payload.html = `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 14px; line-height: 1.6; color: #111827; white-space: pre-wrap;">${escapeHtml(cleanText)}</div>`;
  }

  if (Object.keys(headers).length > 0) {
    payload.headers = headers;
  }

  const hasAttachments = Array.isArray(options.attachments) && options.attachments.length > 0;
  if (hasAttachments) {
    payload.attachments = options.attachments!.map((a) => ({
      filename: cleanHeaderValue(a.filename) || 'attachment',
      content: a.content,
      ...(a.contentType ? { content_type: a.contentType } : {}),
    }));
  }

  const reqHeaders: Record<string, string> = {
    'Authorization': `Bearer ${cleanKey}`,
    'Content-Type': 'application/json',
  };
  if (options.idempotencyKey) {
    reqHeaders['Idempotency-Key'] = cleanHeaderValue(options.idempotencyKey).slice(0, 256);
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: reqHeaders,
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(hasAttachments ? 30000 : 10000), // safety timeout
    });

    const data: any = await response.json().catch(() => ({}));

    if (!response.ok) {
      const errMsg = data?.message || data?.error?.message || `HTTP ${response.status} ${response.statusText}`;
      return {
        success: false,
        error: errMsg,
      };
    }

    return {
      success: true,
      id: data?.id,
    };
  } catch (err: any) {
    return {
      success: false,
      error: err?.message || String(err),
    };
  }
}
