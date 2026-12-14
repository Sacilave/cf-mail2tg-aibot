/**
 * =============================================================================
 * Module: src/attachments.ts
 * Description: Hardened outbound attachment pipeline for Telegram -> Resend.
 *   - Extract media refs from Telegram messages (photo / document)
 *   - Validate (extension allowlist, size, magic-number check, filename sanitize)
 *   - Download with streaming size cap (bot token never leaks into errors)
 * =============================================================================
 */

import type { TranslationDict } from './i18n/types';
import { getTranslation } from './i18n';

export interface AttachmentRef {
  fileId: string;
  name: string;
  /** Declared size in bytes (0 if unknown) */
  size: number;
  /** True when sent as a compressed Telegram photo (always JPEG) */
  isPhoto?: boolean;
}

export interface ResolvedAttachment {
  filename: string;
  /** base64 content */
  content: string;
  contentType: string;
  size: number;
}

export const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024;
export const MAX_TOTAL_ATTACHMENT_BYTES = 12 * 1024 * 1024;

const EXT_MIME: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  gif: 'image/gif',
  webp: 'image/webp',
  pdf: 'application/pdf',
  txt: 'text/plain',
  md: 'text/markdown',
  csv: 'text/csv',
  json: 'application/json',
  zip: 'application/zip',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xls: 'application/vnd.ms-excel',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ppt: 'application/vnd.ms-powerpoint',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
};

/** Extensions that are never allowed, even if someone extends the allowlist. */
const BLOCKED_EXT = new Set([
  'exe', 'bat', 'cmd', 'com', 'scr', 'js', 'mjs', 'vbs', 'vbe', 'jar', 'msi', 'ps1',
  'lnk', 'hta', 'iso', 'dll', 'sh', 'apk', 'reg', 'svg', 'html', 'htm',
]);

export function isOutboundAttachmentsEnabled(env: any): boolean {
  const v = String(env?.ALLOW_OUTBOUND_ATTACHMENTS ?? '').trim().toLowerCase();
  return !(v === 'false' || v === '0' || v === 'off');
}

/** Extract the (single) media reference from a Telegram message, if any. */
export function extractMediaRef(message: any): AttachmentRef | null {
  if (!message) return null;
  if (Array.isArray(message.photo) && message.photo.length > 0) {
    const best = [...message.photo].sort(
      (a: any, b: any) => (b.file_size || b.width * b.height || 0) - (a.file_size || a.width * a.height || 0)
    )[0];
    if (best?.file_id) {
      return {
        fileId: String(best.file_id),
        name: `photo_${Date.now()}.jpg`,
        size: Number(best.file_size) || 0,
        isPhoto: true,
      };
    }
  }
  const sticker = message.sticker;
  if (sticker) {
    if (!sticker.is_animated && !sticker.is_video && sticker.file_id) {
      return {
        fileId: String(sticker.file_id),
        name: `sticker_${Date.now()}.webp`,
        size: Number(sticker.file_size) || 0,
      };
    }
    const thumb = sticker.thumbnail || sticker.thumb;
    if (thumb?.file_id) {
      return {
        fileId: String(thumb.file_id),
        name: `sticker_${Date.now()}.webp`,
        size: Number(thumb.file_size) || 0,
      };
    }
  }
  const animation = message.animation;
  if (animation) {
    const animMime = String(animation.mime_type || '').toLowerCase();
    const animName = String(animation.file_name || '');
    if (animation.file_id && (animMime === 'image/gif' || animName.toLowerCase().endsWith('.gif'))) {
      return {
        fileId: String(animation.file_id),
        name: animName || `animation_${Date.now()}.gif`,
        size: Number(animation.file_size) || 0,
      };
    }
    const thumb = animation.thumbnail || animation.thumb;
    if (thumb?.file_id) {
      return {
        fileId: String(thumb.file_id),
        name: `sticker_gif_${Date.now()}.jpg`,
        size: Number(thumb.file_size) || 0,
      };
    }
  }
  const doc = message.document;
  if (doc?.file_id) {
    return {
      fileId: String(doc.file_id),
      name: String(doc.file_name || `file_${Date.now()}`),
      size: Number(doc.file_size) || 0,
    };
  }
  return null;
}

/** Strip path parts, control/bidi chars, and limit length. */
export function sanitizeFilename(name: string): string {
  let n = String(name || '')
    .replace(/[\u0000-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, '')
    .replace(/[\\/:*?"<>|]+/g, '_')
    .replace(/^\.+/, '')
    .trim();
  if (n.length > 100) {
    const dot = n.lastIndexOf('.');
    const ext = dot > 0 ? n.slice(dot).slice(0, 12) : '';
    n = n.slice(0, 100 - ext.length) + ext;
  }
  return n || `file_${Date.now()}`;
}

function getExt(name: string): string {
  const dot = name.lastIndexOf('.');
  return dot >= 0 ? name.slice(dot + 1).toLowerCase() : '';
}

/** Pre-download validation based on metadata only. Returns error message or null. */
export function validateAttachmentRef(ref: AttachmentRef, dict?: TranslationDict): string | null {
  const attDict = (dict || getTranslation('zh-CN')).attachments!;
  const name = sanitizeFilename(ref.name);
  const ext = getExt(name);
  if (!ref.isPhoto) {
    if (!ext || BLOCKED_EXT.has(ext) || !EXT_MIME[ext]) {
      return attDict.unsupportedType(ext);
    }
  }
  if (ref.size > MAX_ATTACHMENT_BYTES) {
    return attDict.fileTooLarge((ref.size / 1048576).toFixed(1), MAX_ATTACHMENT_BYTES / 1048576);
  }
  return null;
}

/** Detect real type from magic numbers. */
export function detectMagic(b: Uint8Array): 'jpg' | 'png' | 'gif' | 'webp' | 'pdf' | 'zip' | null {
  if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg';
  if (b.length >= 4 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'png';
  if (b.length >= 4 && b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x38) return 'gif';
  if (
    b.length >= 12 &&
    b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 &&
    b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50
  ) return 'webp';
  if (b.length >= 4 && b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46) return 'pdf';
  if (b.length >= 4 && b[0] === 0x50 && b[1] === 0x4b && (b[2] === 0x03 || b[2] === 0x05)) return 'zip';
  return null;
}

const MAGIC_EXTS: Record<string, string[]> = {
  jpg: ['jpg', 'jpeg'],
  png: ['png'],
  gif: ['gif'],
  webp: ['webp'],
  pdf: ['pdf'],
};
const OOXML_EXTS = ['zip', 'docx', 'xlsx', 'pptx'];

/** Validate content bytes against declared extension. Returns error or null. */
export function validateMagic(bytes: Uint8Array, filename: string, isPhoto?: boolean, dict?: TranslationDict): string | null {
  const attDict = (dict || getTranslation('zh-CN')).attachments!;
  const ext = getExt(filename);
  const real = detectMagic(bytes);
  if (isPhoto) {
    return real === 'jpg' ? null : attDict.magicMismatchPhoto;
  }
  if (MAGIC_EXTS[ext]) {
    return real && MAGIC_EXTS[ext].includes(real === 'jpg' ? 'jpg' : real) ? null : attDict.magicMismatchExt(ext);
  }
  if (OOXML_EXTS.includes(ext)) {
    return real === 'zip' ? null : attDict.magicMismatchExt(ext);
  }
  // Text-like / legacy office: refuse anything that is actually an executable-looking image/pdf mismatch
  if (['txt', 'md', 'csv', 'json'].includes(ext) && real) {
    return attDict.magicMismatchExt(ext);
  }
  return null;
}

export function bytesToBase64(bytes: Uint8Array): string {
  let bin = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(bin);
}

export type DownloadResult =
  | { ok: true; attachment: ResolvedAttachment }
  | { ok: false; error: string; retryable: boolean };

/** Download + validate a Telegram file. Errors never contain the bot token. */
export async function downloadTelegramAttachment(
  botToken: string,
  ref: AttachmentRef,
  remainingBudget: number = MAX_TOTAL_ATTACHMENT_BYTES,
  dict?: TranslationDict
): Promise<DownloadResult> {
  const attDict = (dict || getTranslation('zh-CN')).attachments!;
  const metaErr = validateAttachmentRef(ref, dict);
  if (metaErr) return { ok: false, error: metaErr, retryable: false };

  const filename = sanitizeFilename(ref.name);
  const limit = Math.min(MAX_ATTACHMENT_BYTES, remainingBudget);

  try {
    const metaRes = await fetch(`https://api.telegram.org/bot${botToken}/getFile`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ file_id: ref.fileId }),
      signal: AbortSignal.timeout(15000),
    });
    const meta: any = await metaRes.json().catch(() => ({}));
    if (!metaRes.ok || !meta?.ok || !meta?.result?.file_path) {
      const tooBig = /too big/i.test(String(meta?.description || ''));
      return {
        ok: false,
        error: tooBig ? attDict.telegramTooBig : attDict.telegramFetchFailed,
        retryable: !tooBig && metaRes.status >= 500,
      };
    }
    if (Number(meta.result.file_size) > limit) {
      return { ok: false, error: attDict.exceedsLimit((limit / 1048576).toFixed(0)), retryable: false };
    }

    const fileRes = await fetch(`https://api.telegram.org/file/bot${botToken}/${meta.result.file_path}`, {
      signal: AbortSignal.timeout(30000),
    });
    if (!fileRes.ok || !fileRes.body) {
      return { ok: false, error: attDict.downloadFailed, retryable: fileRes.status >= 500 };
    }
    const declared = Number(fileRes.headers.get('content-length')) || 0;
    if (declared > limit) {
      return { ok: false, error: attDict.exceedsLimit((limit / 1048576).toFixed(0)), retryable: false };
    }

    const reader = fileRes.body.getReader();
    const chunks: Uint8Array[] = [];
    let total = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > limit) {
        await reader.cancel().catch(() => {});
        return { ok: false, error: attDict.exceedsLimit((limit / 1048576).toFixed(0)), retryable: false };
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(total);
    let off = 0;
    for (const c of chunks) {
      bytes.set(c, off);
      off += c.byteLength;
    }
    if (total === 0) return { ok: false, error: attDict.emptyFile, retryable: false };

    let resolvedFilename = filename;
    if (!ref.isPhoto && resolvedFilename.startsWith('sticker_')) {
      const detected = detectMagic(bytes);
      if (detected === 'jpg' || detected === 'png' || detected === 'gif' || detected === 'webp') {
        resolvedFilename = resolvedFilename.replace(/\.[^.]+$/, `.${detected}`);
      }
    }

    const magicErr = validateMagic(bytes, resolvedFilename, ref.isPhoto, dict);
    if (magicErr) return { ok: false, error: magicErr, retryable: false };

    const ext = getExt(resolvedFilename);
    return {
      ok: true,
      attachment: {
        filename: resolvedFilename,
        content: bytesToBase64(bytes),
        contentType: ref.isPhoto ? 'image/jpeg' : EXT_MIME[ext] || 'application/octet-stream',
        size: total,
      },
    };
  } catch {
    // Deliberately do not include err.message: fetch errors can embed the URL (with bot token)
    return { ok: false, error: attDict.downloadTimeout, retryable: true };
  }
}

export function formatSize(bytes: number): string {
  if (!bytes) return '未知大小';
  if (bytes < 1024) return `${bytes}B`;
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)}KB`;
  return `${(bytes / 1048576).toFixed(1)}MB`;
}
