import { describe, it, expect } from 'vitest';
import {
  extractMediaRef,
  sanitizeFilename,
  validateAttachmentRef,
  validateMagic,
  detectMagic,
  isOutboundAttachmentsEnabled,
  MAX_ATTACHMENT_BYTES,
} from '../src/attachments';

describe('attachments', () => {
  it('extracts the largest photo', () => {
    const ref = extractMediaRef({
      photo: [
        { file_id: 'small', file_size: 100, width: 10, height: 10 },
        { file_id: 'big', file_size: 9000, width: 100, height: 100 },
      ],
    });
    expect(ref?.fileId).toBe('big');
    expect(ref?.isPhoto).toBe(true);
  });

  it('extracts document and returns null for plain text', () => {
    expect(extractMediaRef({ document: { file_id: 'd', file_name: 'a.pdf', file_size: 5 } })?.name).toBe('a.pdf');
    expect(extractMediaRef({ text: 'hi' })).toBeNull();
  });

  it('extracts static sticker, animated sticker thumbnail, and GIF animation', () => {
    const staticSticker = extractMediaRef({
      sticker: { file_id: 'stk_1', is_animated: false, is_video: false, file_size: 12345 },
    });
    expect(staticSticker?.fileId).toBe('stk_1');
    expect(staticSticker?.name).toMatch(/^sticker_\d+\.webp$/);

    const animSticker = extractMediaRef({
      sticker: {
        file_id: 'stk_tgs',
        is_animated: true,
        is_video: false,
        thumbnail: { file_id: 'stk_thumb', file_size: 4096 },
      },
    });
    expect(animSticker?.fileId).toBe('stk_thumb');
    expect(animSticker?.name).toMatch(/^sticker_\d+\.webp$/);

    const gifAnim = extractMediaRef({
      animation: { file_id: 'gif_1', mime_type: 'image/gif', file_name: 'dance.gif', file_size: 8888 },
    });
    expect(gifAnim?.fileId).toBe('gif_1');
    expect(gifAnim?.name).toBe('dance.gif');

    const mp4Anim = extractMediaRef({
      animation: {
        file_id: 'mp4_1',
        mime_type: 'video/mp4',
        file_name: 'funny.mp4',
        thumbnail: { file_id: 'gif_thumb', file_size: 2048 },
      },
      document: { file_id: 'mp4_1', file_name: 'funny.mp4', file_size: 50000 },
    });
    expect(mp4Anim?.fileId).toBe('gif_thumb');
    expect(mp4Anim?.name).toMatch(/^sticker_gif_\d+\.jpg$/);
  });

  it('sanitizes filenames (path, bidi, control chars)', () => {
    expect(sanitizeFilename('../../etc/passwd')).not.toMatch(/[\\/]/);
    expect(sanitizeFilename('inv\u202Efdp.exe')).not.toMatch(/\u202E/);
    expect(sanitizeFilename('a\r\nb.png')).toBe('ab.png');
    expect(sanitizeFilename('x'.repeat(300) + '.png').length).toBeLessThanOrEqual(100);
  });

  it('rejects blocked / unknown extensions and oversize', () => {
    expect(validateAttachmentRef({ fileId: '1', name: 'a.exe', size: 1 })).not.toBeNull();
    expect(validateAttachmentRef({ fileId: '1', name: 'a.svg', size: 1 })).not.toBeNull();
    expect(validateAttachmentRef({ fileId: '1', name: 'noext', size: 1 })).not.toBeNull();
    expect(validateAttachmentRef({ fileId: '1', name: 'a.png', size: MAX_ATTACHMENT_BYTES + 1 })).not.toBeNull();
    expect(validateAttachmentRef({ fileId: '1', name: 'a.png', size: 10 })).toBeNull();
    expect(validateAttachmentRef({ fileId: '1', name: 'photo.jpg', size: 10, isPhoto: true })).toBeNull();
  });

  it('checks magic numbers against extension', () => {
    const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0, 0, 0, 0]);
    const jpg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0]);
    const exe = new Uint8Array([0x4d, 0x5a, 0x90, 0x00]);
    expect(detectMagic(png)).toBe('png');
    expect(validateMagic(png, 'a.png')).toBeNull();
    expect(validateMagic(exe, 'evil.png')).not.toBeNull();
    expect(validateMagic(png, 'a.jpg')).not.toBeNull();
    expect(validateMagic(jpg, 'p.jpg', true)).toBeNull();
    expect(validateMagic(png, 'p.jpg', true)).not.toBeNull();
  });

  it('feature flag defaults to enabled, can be disabled', () => {
    expect(isOutboundAttachmentsEnabled({})).toBe(true);
    expect(isOutboundAttachmentsEnabled({ ALLOW_OUTBOUND_ATTACHMENTS: 'false' })).toBe(false);
  });
});
