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
