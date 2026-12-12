import { describe, it, expect } from 'vitest';
// @ts-ignore - node:sqlite types are not shipped with this project's @types/node version
import { DatabaseSync } from 'node:sqlite';
import {
  selectForwardableAttachments,
  MAX_FORWARD_FILES,
  prepareHtmlAndAttachmentsForArchive,
} from '../src/inbound-media';
import { stageAttachment, listStagedAttachments, clearStagedAttachments, pickCaption } from '../src/outbound-attachments';

/** Minimal D1 adapter over node:sqlite (real SQL semantics, read-your-writes). */
function sqliteD1() {
  const sql = new DatabaseSync(':memory:');
  return {
    prepare(q: string) {
      let params: any[] = [];
      const api: any = {
        bind(...p: any[]) {
          params = p;
          return api;
        },
        async run() {
          sql.prepare(q).run(...params);
          return { success: true };
        },
        async all() {
          return { results: sql.prepare(q).all(...params) };
        },
      };
      return api;
    },
  };
}

describe('inbound-media selection', () => {
  const big = (n: number) => new Uint8Array(n).fill(1);

  it('skips tiny inline images and empty content', () => {
    const { items } = selectForwardableAttachments([
      { filename: 'logo.png', mimeType: 'image/png', disposition: 'inline', contentId: 'x', content: big(2000) },
      { filename: 'empty.txt', mimeType: 'text/plain', content: new Uint8Array(0) },
      { filename: 'a.jpg', mimeType: 'image/jpeg', content: big(50000) },
    ]);
    expect(items.map((i) => i.filename)).toEqual(['a.jpg']);
  });

  it('caps count and total size, counting skipped', () => {
    const many = Array.from({ length: 14 }, (_, i) => ({ filename: `f${i}.pdf`, mimeType: 'application/pdf', content: big(1000) }));
    const r = selectForwardableAttachments(many);
    expect(r.items.length).toBe(MAX_FORWARD_FILES);
    expect(r.skipped).toBe(4);
    const huge = selectForwardableAttachments([{ filename: 'h.zip', mimeType: 'application/zip', content: big(21 * 1024 * 1024) }]);
    expect(huge.items.length).toBe(0);
    expect(huge.skipped).toBe(1);
  });

  it('sanitizes filenames', () => {
    const { items } = selectForwardableAttachments([{ filename: '../x\u202Eevil.pdf', mimeType: 'application/pdf', content: big(10) }]);
    expect(items[0].filename).not.toMatch(/[\\/\u202E]/);
  });
});

describe('outbound staging (D1, album race safety)', () => {
  const ref = (n: string) => ({ fileId: n, name: `${n}.jpg`, size: 10, isPhoto: true });

  it('reads its own writes immediately (regression: showed 0 attachments)', async () => {
    const db = sqliteD1();
    await stageAttachment(db, 7, 101, ref('a'), 'hello');
    const items = await listStagedAttachments(db, 7);
    expect(items.length).toBe(1);
    expect(items[0].name).toBe('a.jpg');
    expect(items[0].isPhoto).toBe(true);
  });

  it('keeps items from concurrent album writes, ordered by message id, isolated per session', async () => {
    const db = sqliteD1();
    await Promise.all([
      stageAttachment(db, 7, 103, ref('c'), ''),
      stageAttachment(db, 7, 101, ref('a'), 'hello'),
      stageAttachment(db, 7, 102, ref('b'), ''),
      stageAttachment(db, 8, 999, ref('other'), ''),
    ]);
    const items = await listStagedAttachments(db, 7);
    expect(items.map((i) => i.fileId)).toEqual(['a', 'b', 'c']);
    expect(pickCaption(items)).toBe('hello');
    await clearStagedAttachments(db, 7);
    expect(await listStagedAttachments(db, 7)).toEqual([]);
    expect((await listStagedAttachments(db, 8)).length).toBe(1);
  });

  it('caps at 10 attachments', async () => {
    const db = sqliteD1();
    for (let i = 0; i < 14; i++) await stageAttachment(db, 1, 100 + i, ref(`f${i}`), '');
    expect((await listStagedAttachments(db, 1)).length).toBe(10);
  });
});

describe('archive HTML & attachment image preparation', () => {
  it('resolves cid: inline images into data URIs and keeps unreferenced image attachments for preview', () => {
    const pngBytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const jpgBytes = new Uint8Array(2048).fill(0xff);
    const svgBytes = new TextEncoder().encode('<svg onload="alert(1)"></svg>');

    const res = prepareHtmlAndAttachmentsForArchive(
      '<p>Hello</p><img src="cid:logo@example.com">',
      [
        {
          filename: 'logo.png',
          mimeType: 'image/png',
          disposition: 'inline',
          contentId: '<logo@example.com>',
          content: pngBytes,
        },
        {
          filename: 'photo.jpg',
          mimeType: 'image/jpeg',
          disposition: 'attachment',
          content: jpgBytes,
        },
        {
          filename: 'vector.svg',
          mimeType: 'image/svg+xml',
          disposition: 'attachment',
          content: svgBytes,
        },
        {
          filename: 'report.pdf',
          mimeType: 'application/pdf',
          disposition: 'attachment',
          content: new Uint8Array([1, 2, 3]),
        },
      ]
    );

    expect(res.bodyHtml).toContain('src="data:image/png;base64,');
    expect(res.bodyHtml).not.toContain('cid:logo@example.com');
    expect(res.attachments.length).toBe(4);
    expect(res.attachments[0].inlined).toBe(true);
    expect(res.attachments[0].dataUri).toBeUndefined();
    expect(res.attachments[1].inlined).toBeUndefined();
    expect(res.attachments[1].dataUri).toMatch(/^data:image\/jpeg;base64,/);
    expect(res.attachments[2].dataUri).toBeUndefined(); // SVG must never be inlined as data URI
    expect(res.attachments[3].dataUri).toBeUndefined();
  });
});
