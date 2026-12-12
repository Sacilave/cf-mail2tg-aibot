/**
 * =============================================================================
 * Module: src/inbound-media.ts
 * Description: Forward attachments from inbound email to Telegram with filename
 *              annotations, and resolve inline/attached images for offline HTML
 *              viewing.
 *   - Photos (jpeg/png/webp) are batched into albums via sendMediaGroup
 *   - Everything else goes through sendDocument
 *   - Bounded by count/size, never throws, never blocks mail delivery
 * =============================================================================
 */

import { sanitizeFilename } from './attachments';
import { escapeHtml, formatBytes } from './sanitizer';
import { getTranslation } from './i18n';
import type { TranslationDict } from './i18n/types';
import type { EmailAttachmentPreview } from './types';

export interface InboundAttachmentItem {
  filename: string;
  mimeType: string;
  bytes: Uint8Array;
}

export const MAX_FORWARD_FILES = 10;
export const MAX_FORWARD_FILE_BYTES = 20 * 1024 * 1024;
export const MAX_FORWARD_TOTAL_BYTES = 20 * 1024 * 1024;
const PHOTO_MAX_BYTES = 10 * 1024 * 1024;
const TINY_INLINE_BYTES = 30 * 1024;
const PHOTO_MIMES = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp']);

const MAX_ARCHIVE_SINGLE_IMAGE_BYTES = 2 * 1024 * 1024;
const MAX_ARCHIVE_TOTAL_IMAGE_BYTES = 4 * 1024 * 1024;
const MAX_RAW_HTML_CHARS = 500_000;
const MAX_HTML_WITH_DATA_URI_CHARS = 2_000_000;
const TINY_UNREFERENCED_INLINE_BYTES = 1024;

const SAFE_INLINE_IMAGE_MIMES = new Set([
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/webp',
  'image/bmp',
  'image/avif',
  'image/x-icon',
  'image/vnd.microsoft.icon',
]);

const EXT_TO_IMAGE_MIME: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.bmp': 'image/bmp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
};

export function isForwardToTelegramEnabled(env: any): boolean {
  const v = String(env?.FORWARD_ATTACHMENTS_TO_TG ?? '').trim().toLowerCase();
  return !(v === 'false' || v === '0' || v === 'off');
}

function decodeBase64ToBytes(b64: string): Uint8Array | null {
  try {
    const clean = b64.replace(/\s+/g, '');
    const bin = atob(clean);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      out[i] = bin.charCodeAt(i);
    }
    return out;
  } catch {
    return null;
  }
}

function toBytes(content: any, encoding?: string): Uint8Array | null {
  if (!content) return null;
  if (content instanceof Uint8Array) return content;
  if (content instanceof ArrayBuffer) return new Uint8Array(content);
  if (ArrayBuffer.isView(content)) {
    return new Uint8Array(content.buffer, content.byteOffset, content.byteLength);
  }
  if (typeof content === 'string') {
    if (encoding === 'base64') {
      return decodeBase64ToBytes(content);
    }
    return new TextEncoder().encode(content);
  }
  if (content?.buffer instanceof ArrayBuffer) return new Uint8Array(content.buffer);
  return null;
}

function uint8ToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunkSize = 0x4000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

function normalizeImageMime(rawMime: unknown, filename?: string): string {
  let mime = String(rawMime || 'application/octet-stream').split(';')[0].trim().toLowerCase();
  if (mime === 'image/jpg') mime = 'image/jpeg';
  if (!mime || mime === 'application/octet-stream') {
    const lowerName = (filename || '').trim().toLowerCase();
    for (const [ext, inferred] of Object.entries(EXT_TO_IMAGE_MIME)) {
      if (lowerName.endsWith(ext)) {
        return inferred;
      }
    }
  }
  return mime || 'application/octet-stream';
}

function normalizeCidKey(raw: string): string {
  let s = String(raw || '').trim();
  if (s.startsWith('<') && s.endsWith('>')) {
    s = s.slice(1, -1).trim();
  }
  try {
    s = decodeURIComponent(s);
  } catch {}
  return s.toLowerCase();
}

/**
 * Resolve `cid:` inline image references in email HTML into offline `data:image/...;base64,...` URIs,
 * and collect attachment previews/metadata for the standalone offline HTML viewer.
 */
export function prepareHtmlAndAttachmentsForArchive(
  rawHtml: string,
  rawAttachments: any[] = []
): { bodyHtml: string; attachments: EmailAttachmentPreview[] } {
  let html = typeof rawHtml === 'string' ? rawHtml : '';
  if (html) {
    const hasEmbeddedDataUri = /data:image\//i.test(html);
    const maxLen = hasEmbeddedDataUri ? MAX_HTML_WITH_DATA_URI_CHARS : MAX_RAW_HTML_CHARS;
    if (html.length > maxLen) {
      html = html.slice(0, maxLen);
    }
  }

  interface Candidate {
    index: number;
    filename: string;
    mimeType: string;
    size: number;
    bytes: Uint8Array | null;
    isSafeImage: boolean;
    isInline: boolean;
    contentIdKey: string;
    dataUri?: string;
    inlined: boolean;
  }

  const candidates: Candidate[] = [];
  const cidLookup = new Map<string, Candidate>();
  const nameLookup = new Map<string, Candidate>();

  (rawAttachments || []).forEach((att, idx) => {
    const filename = sanitizeFilename(att?.filename || `attachment_${idx + 1}`);
    const mimeType = normalizeImageMime(att?.mimeType, filename);
    const bytes = toBytes(att?.content, att?.encoding);
    const size = bytes ? bytes.byteLength : 0;
    const isSafeImage = SAFE_INLINE_IMAGE_MIMES.has(mimeType);
    const isInline = att?.disposition === 'inline' || Boolean(att?.related) || Boolean(att?.contentId);
    const contentIdKey = att?.contentId ? normalizeCidKey(String(att.contentId)) : '';

    const item: Candidate = {
      index: idx,
      filename,
      mimeType,
      size,
      bytes,
      isSafeImage,
      isInline,
      contentIdKey,
      inlined: false,
    };
    candidates.push(item);

    if (contentIdKey && !cidLookup.has(contentIdKey)) {
      cidLookup.set(contentIdKey, item);
    }
    const nameKey = filename.toLowerCase();
    if (nameKey && !nameLookup.has(nameKey)) {
      nameLookup.set(nameKey, item);
    }
  });

  let embeddedBytesUsed = 0;

  const ensureDataUri = (cand: Candidate): string | undefined => {
    if (cand.dataUri) return cand.dataUri;
    if (!cand.isSafeImage || !cand.bytes || cand.bytes.byteLength === 0) return undefined;
    if (cand.bytes.byteLength > MAX_ARCHIVE_SINGLE_IMAGE_BYTES) return undefined;
    if (embeddedBytesUsed + cand.bytes.byteLength > MAX_ARCHIVE_TOTAL_IMAGE_BYTES) return undefined;
    embeddedBytesUsed += cand.bytes.byteLength;
    cand.dataUri = `data:${cand.mimeType};base64,${uint8ToBase64(cand.bytes)}`;
    return cand.dataUri;
  };

  const resolveCid = (rawCid: string): string | undefined => {
    const key = normalizeCidKey(rawCid);
    if (!key) return undefined;
    const cand = cidLookup.get(key) || nameLookup.get(key);
    if (!cand) return undefined;
    const uri = ensureDataUri(cand);
    if (uri) {
      cand.inlined = true;
    }
    return uri;
  };

  if (html && candidates.length > 0) {
    html = html.replace(
      /\bsrc\s*=\s*(?:"cid:([^"]*)"|'cid:([^']*)'|cid:([^\s>]+))/gi,
      (fullMatch, dq, sq, uq) => {
        const uri = resolveCid(dq ?? sq ?? uq ?? '');
        return uri ? `src="${uri}"` : fullMatch;
      }
    );

    html = html.replace(
      /url\(\s*(?:"cid:([^"]*)"|'cid:([^']*)'|cid:([^)\s]+))\s*\)/gi,
      (fullMatch, dq, sq, uq) => {
        const uri = resolveCid(dq ?? sq ?? uq ?? '');
        return uri ? `url("${uri}")` : fullMatch;
      }
    );
  }

  const attachments: EmailAttachmentPreview[] = candidates.map((cand) => {
    if (cand.isSafeImage && !cand.inlined && cand.bytes) {
      const skipTinyTracking = cand.isInline && cand.bytes.byteLength < TINY_UNREFERENCED_INLINE_BYTES;
      if (!skipTinyTracking) {
        ensureDataUri(cand);
      }
    }
    const preview: EmailAttachmentPreview = {
      filename: cand.filename,
      mimeType: cand.mimeType,
      size: cand.size,
    };
    if (cand.inlined) {
      preview.inlined = true;
    } else if (cand.dataUri) {
      preview.dataUri = cand.dataUri;
    }
    return preview;
  });

  return { bodyHtml: html, attachments };
}

/** Pick attachments worth pushing: skip tiny inline signature images, cap count & bytes. */
export function selectForwardableAttachments(attachments: any[]): {
  items: InboundAttachmentItem[];
  skipped: number;
} {
  const items: InboundAttachmentItem[] = [];
  let total = 0;
  let skipped = 0;
  for (const att of attachments || []) {
    const bytes = toBytes(att?.content, att?.encoding);
    if (!bytes || bytes.byteLength === 0) {
      skipped++;
      continue;
    }
    const mime = String(att.mimeType || 'application/octet-stream').toLowerCase();
    const isInline = att.disposition === 'inline' || Boolean(att.related) || Boolean(att.contentId);
    if (isInline && mime.startsWith('image/') && bytes.byteLength < TINY_INLINE_BYTES) {
      continue; // signature logos / tracking pixels, not user-meaningful
    }
    if (
      items.length >= MAX_FORWARD_FILES ||
      bytes.byteLength > MAX_FORWARD_FILE_BYTES ||
      total + bytes.byteLength > MAX_FORWARD_TOTAL_BYTES
    ) {
      skipped++;
      continue;
    }
    total += bytes.byteLength;
    items.push({
      filename: sanitizeFilename(att.filename || `attachment_${items.length + 1}`),
      mimeType: mime,
      bytes,
    });
  }
  return { items, skipped };
}

export interface PushOptions {
  botToken: string;
  chatId: string | number;
  threadId?: number | string;
  silent?: boolean;
  replyToMessageId?: number;
  subject?: string;
  dict?: TranslationDict;
}

function truncateLabel(text: string, maxLen: number): string {
  const clean = String(text || '').replace(/[\r\n]+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, Math.max(1, maxLen - 3))}...`;
}

function buildSingleAttachmentCaption(
  item: InboundAttachmentItem,
  kind: 'photo' | 'doc',
  subject?: string,
  dict?: TranslationDict
): string {
  const attDict = (dict || getTranslation('zh-CN')).attachments!;
  const icon = kind === 'photo' ? '🖼️' : '📎';
  const label = kind === 'photo' ? attDict.inboundPhotoLabel : attDict.inboundDocLabel;
  const safeName = escapeHtml(truncateLabel(item.filename, 160));
  const sizeText = escapeHtml(formatBytes(item.bytes.byteLength));
  const lines = [`${icon} <b>${label}:</b> <code>${safeName}</code> (${sizeText})`];
  const cleanSubject = subject ? truncateLabel(subject, 120) : '';
  if (cleanSubject) {
    lines.push(`📌 <b>${attDict.inboundEmailSubjectLabel}</b> <i>${escapeHtml(cleanSubject)}</i>`);
  }
  return lines.join('\n');
}

function buildAlbumCaption(group: InboundAttachmentItem[], subject?: string, dict?: TranslationDict): string {
  const attDict = (dict || getTranslation('zh-CN')).attachments!;
  const header = attDict.inboundAlbumHeader(group.length);
  const cleanSubject = subject ? truncateLabel(subject, 100) : '';
  const subjectLine = cleanSubject ? `📌 <b>${attDict.inboundEmailSubjectLabel}</b> <i>${escapeHtml(cleanSubject)}</i>` : '';

  const buildLines = (nameCap: number, includeSubject: boolean): string => {
    const lines = [
      header,
      ...group.map(
        (it, idx) =>
          `${idx + 1}. <code>${escapeHtml(truncateLabel(it.filename, nameCap))}</code> (${escapeHtml(formatBytes(it.bytes.byteLength))})`
      ),
    ];
    if (includeSubject && subjectLine) {
      lines.push(subjectLine);
    }
    return lines.join('\n');
  };

  for (const nameCap of [80, 48, 28]) {
    const full = buildLines(nameCap, true);
    if (full.length <= 980) return full;
  }
  const withoutSubject = buildLines(28, false);
  if (withoutSubject.length <= 980) return withoutSubject;
  return header;
}

async function tgMultipart(botToken: string, method: string, form: FormData): Promise<{ ok: boolean; status: number }> {
  try {
    const res = await fetch(`https://api.telegram.org/bot${botToken}/${method}`, {
      method: 'POST',
      body: form,
      signal: AbortSignal.timeout(45000),
    });
    return { ok: res.ok, status: res.status };
  } catch {
    // Do not log error object: it may embed the URL (bot token)
    return { ok: false, status: 0 };
  }
}

function baseForm(o: PushOptions): FormData {
  const f = new FormData();
  f.append('chat_id', String(o.chatId));
  if (o.threadId) f.append('message_thread_id', String(o.threadId));
  if (o.silent) f.append('disable_notification', 'true');
  if (o.replyToMessageId) {
    f.append(
      'reply_parameters',
      JSON.stringify({ message_id: o.replyToMessageId, allow_sending_without_reply: true })
    );
  }
  return f;
}

async function sendDoc(o: PushOptions, it: InboundAttachmentItem): Promise<{ ok: boolean; status: number }> {
  const f = baseForm(o);
  f.append('document', new Blob([it.bytes], { type: it.mimeType }), it.filename);
  f.append('caption', buildSingleAttachmentCaption(it, 'doc', o.subject, o.dict));
  f.append('parse_mode', 'HTML');
  const res = await tgMultipart(o.botToken, 'sendDocument', f);
  if (!res.ok && res.status === 400) {
    // Fallback without reply_parameters / HTML parse_mode if Telegram rejects metadata
    const plain = new FormData();
    plain.append('chat_id', String(o.chatId));
    if (o.threadId) plain.append('message_thread_id', String(o.threadId));
    if (o.silent) plain.append('disable_notification', 'true');
    plain.append('document', new Blob([it.bytes], { type: it.mimeType }), it.filename);
    plain.append('caption', `📎 ${truncateLabel(it.filename, 160)} (${formatBytes(it.bytes.byteLength)})`);
    return tgMultipart(o.botToken, 'sendDocument', plain);
  }
  return res;
}

async function sendAlbum(o: PushOptions, group: InboundAttachmentItem[]): Promise<{ ok: boolean; status: number }> {
  const f = baseForm(o);
  const albumCaption = buildAlbumCaption(group, o.subject, o.dict);
  const media = group.map((it, i) => {
    f.append(`file${i}`, new Blob([it.bytes], { type: it.mimeType }), it.filename);
    if (i === 0) {
      return {
        type: 'photo',
        media: `attach://file${i}`,
        caption: albumCaption,
        parse_mode: 'HTML',
      };
    }
    return { type: 'photo', media: `attach://file${i}` };
  });
  f.append('media', JSON.stringify(media));
  return tgMultipart(o.botToken, 'sendMediaGroup', f);
}

/**
 * Push attachments to Telegram. Returns number delivered.
 * Each photo, album, or document carries an annotated filename caption so media + label appear in one message box.
 * Any failure falls back to sendDocument (lossless), and a 429 aborts the remainder.
 */
export async function pushAttachmentsToTelegram(o: PushOptions, items: InboundAttachmentItem[]): Promise<number> {
  const photos = items.filter((i) => PHOTO_MIMES.has(i.mimeType) && i.bytes.byteLength <= PHOTO_MAX_BYTES);
  const docs = items.filter((i) => !photos.includes(i));
  let delivered = 0;

  for (let i = 0; i < photos.length; i += 10) {
    const group = photos.slice(i, i + 10);
    if (group.length === 1) {
      const pf = baseForm(o);
      pf.append('photo', new Blob([group[0].bytes], { type: group[0].mimeType }), group[0].filename);
      pf.append('caption', buildSingleAttachmentCaption(group[0], 'photo', o.subject, o.dict));
      pf.append('parse_mode', 'HTML');
      let r = await tgMultipart(o.botToken, 'sendPhoto', pf);
      if (r.status === 429) return delivered;
      if (!r.ok) r = await sendDoc(o, group[0]);
      if (r.status === 429) return delivered;
      if (r.ok) delivered++;
      continue;
    }
    const r = await sendAlbum(o, group);
    if (r.ok) {
      delivered += group.length;
      continue;
    }
    if (r.status === 429) return delivered;
    // Album rejected (e.g. bad dimensions): fall back to documents one by one
    for (const it of group) {
      const d = await sendDoc(o, it);
      if (d.status === 429) return delivered;
      if (d.ok) delivered++;
    }
  }

  for (const it of docs) {
    const r = await sendDoc(o, it);
    if (r.status === 429) return delivered;
    if (r.ok) delivered++;
  }
  return delivered;
}
