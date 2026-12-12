import { describe, it, expect, vi, beforeEach } from 'vitest';
import worker, { renderFullEmailWebPage } from '../src/index';

function b64(bytes: Uint8Array): string {
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/.{76}/g, '$&\r\n');
}

let seq = 0;
function buildMime(files: Array<{ name: string; type: string; size: number }>): string {
  seq++;
  const boundary = 'BOUNDARY123';
  const parts = [
    `From: Friend <friend${seq}@example.com>`,
    `To: hi@example.com`,
    `Subject: Photos`,
    `MIME-Version: 1.0`,
    `Content-Type: multipart/mixed; boundary="${boundary}"`,
    ``,
    `--${boundary}`,
    `Content-Type: text/plain; charset=utf-8`,
    ``,
    `Here are the pictures`,
  ];
  for (const f of files) {
    const bytes = new Uint8Array(f.size).fill(7);
    bytes[0] = 0xff;
    bytes[1] = 0xd8;
    bytes[2] = 0xff;
    parts.push(
      `--${boundary}`,
      `Content-Type: ${f.type}; name="${f.name}"`,
      `Content-Disposition: attachment; filename="${f.name}"`,
      `Content-Transfer-Encoding: base64`,
      ``,
      b64(bytes)
    );
  }
  parts.push(`--${boundary}--`, ``);
  return parts.join('\r\n');
}

function makeMessage(raw: string) {
  return {
    from: `friend${seq}@example.com`,
    to: 'hi@example.com',
    rawSize: raw.length,
    headers: new Map([['subject', 'Photos']]),
    raw: new ReadableStream({
      start(c) {
        c.enqueue(new TextEncoder().encode(raw));
        c.close();
      },
    }),
    forward: vi.fn().mockResolvedValue(undefined),
    setReject: vi.fn(),
  };
}

const baseEnv = {
  TELEGRAM_BOT_TOKEN: 'tok',
  TELEGRAM_ADMIN_CHAT_ID: 'admin',
  FORWARD_TO_EMAIL: 'backup@example.com',
  DEFAULT_LANGUAGE: 'zh-CN',
  MAX_EMAIL_SIZE_BYTES: '10485760',
};

function stubFetch() {
  const calls: Array<{
    method: string;
    keys: string[];
    caption?: string;
    media?: Array<{ caption?: string; parse_mode?: string }>;
    replyParameters?: string;
  }> = [];
  const fetchMock = vi.fn().mockImplementation(async (url: string, init: any) => {
    if (String(url).includes('api.telegram.org')) {
      const method = String(url).split('/').pop() as string;
      if (init?.body instanceof FormData) {
        const fd = init.body as FormData;
        const keys = [...fd.keys()];
        const caption = fd.get('caption');
        const mediaRaw = fd.get('media');
        const replyParameters = fd.get('reply_parameters');
        let media: Array<{ caption?: string; parse_mode?: string }> | undefined;
        if (typeof mediaRaw === 'string') {
          try {
            media = JSON.parse(mediaRaw);
          } catch {}
        }
        calls.push({
          method,
          keys,
          caption: typeof caption === 'string' ? caption : undefined,
          media,
          replyParameters: typeof replyParameters === 'string' ? replyParameters : undefined,
        });
      } else {
        calls.push({ method, keys: [] });
      }
    }
    return {
      ok: true,
      status: 200,
      json: async () => ({ ok: true, result: { message_id: 777 } }),
      text: async () => '',
    };
  });
  vi.stubGlobal('fetch', fetchMock);
  return calls;
}

describe('inbound attachments end-to-end', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('delivers multiple inbound images to Telegram as one album with annotated filenames', async () => {
    const calls = stubFetch();
    const msg = makeMessage(
      buildMime([
        { name: 'a.jpg', type: 'image/jpeg', size: 60000 },
        { name: 'b.jpg', type: 'image/jpeg', size: 60000 },
        { name: 'c.jpg', type: 'image/jpeg', size: 60000 },
      ])
    );
    await worker.email(msg as any, { ...baseEnv, BLOCK_ALL_ATTACHMENTS: 'false' } as any, null as any);

    expect(msg.setReject).not.toHaveBeenCalled();
    expect(msg.forward).toHaveBeenCalled();
    const album = calls.filter((c) => c.method === 'sendMediaGroup');
    expect(album.length).toBe(1);
    expect(album[0].keys.filter((k) => k.startsWith('file')).length).toBe(3);
    expect(album[0].media?.[0]?.caption).toContain('a.jpg');
    expect(album[0].media?.[0]?.caption).toContain('b.jpg');
    expect(album[0].media?.[0]?.caption).toContain('c.jpg');
    expect(album[0].media?.[0]?.caption).toContain('Photos');
    expect(album[0].replyParameters).toContain('777');
  });

  it('delivers a single inbound image via sendPhoto with filename caption in one message box', async () => {
    const calls = stubFetch();
    const msg = makeMessage(buildMime([{ name: 'one.jpg', type: 'image/jpeg', size: 60000 }]));
    await worker.email(msg as any, { ...baseEnv, BLOCK_ALL_ATTACHMENTS: 'false' } as any, null as any);
    expect(msg.setReject).not.toHaveBeenCalled();
    const photoCall = calls.find((c) => c.method === 'sendPhoto');
    expect(photoCall).toBeDefined();
    expect(photoCall?.caption).toContain('one.jpg');
    expect(photoCall?.caption).toContain('Photos');
    expect(photoCall?.replyParameters).toContain('777');
  });

  it('sends non-image files as documents with filename caption', async () => {
    const calls = stubFetch();
    const msg = makeMessage(buildMime([{ name: 'doc.pdf', type: 'application/pdf', size: 5000 }]));
    await worker.email(msg as any, { ...baseEnv, BLOCK_ALL_ATTACHMENTS: 'false' } as any, null as any);
    const docCall = calls.find((c) => c.method === 'sendDocument');
    expect(docCall).toBeDefined();
    expect(docCall?.caption).toContain('doc.pdf');
    expect(docCall?.caption).toContain('Photos');
    expect(docCall?.replyParameters).toContain('777');
  });

  it('resolves cid: inline images and attachment images into KV metadata for offline HTML viewer', async () => {
    stubFetch();
    const kvStore = new Map<string, string>();
    const mockKv = {
      get: vi.fn(async (k: string) => kvStore.get(k) ?? null),
      put: vi.fn(async (k: string, v: string) => {
        kvStore.set(k, v);
      }),
    };

    const boundary = 'MIXED_REL_1';
    seq++;
    const pngBytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00]);
    const raw = [
      `From: Sender <friend${seq}@example.com>`,
      `To: hi@example.com`,
      `Subject: Inline Image Test`,
      `MIME-Version: 1.0`,
      `Content-Type: multipart/related; boundary="${boundary}"`,
      ``,
      `--${boundary}`,
      `Content-Type: text/html; charset=utf-8`,
      ``,
      `<p>Look below:</p><img src="cid:inline1@mail">`,
      `--${boundary}`,
      `Content-Type: image/png; name="inline1.png"`,
      `Content-Disposition: inline; filename="inline1.png"`,
      `Content-ID: <inline1@mail>`,
      `Content-Transfer-Encoding: base64`,
      ``,
      b64(pngBytes),
      `--${boundary}--`,
      ``,
    ].join('\r\n');

    await worker.email(
      makeMessage(raw) as any,
      { ...baseEnv, BLOCK_ALL_ATTACHMENTS: 'false', MAIL_ROUTES_KV: mockKv } as any,
      null as any
    );

    const savedJson = [...kvStore.entries()].find(([k]) => k.startsWith('mail:reply:'))?.[1];
    expect(savedJson).toBeDefined();
    const meta = JSON.parse(savedJson!);
    expect(meta.bodyHtml).toContain('src="data:image/png;base64,');
    expect(meta.bodyHtml).not.toContain('cid:inline1@mail');
    expect(meta.attachments?.[0]?.inlined).toBe(true);

    const htmlDoc = renderFullEmailWebPage(meta);
    expect(htmlDoc).toContain('src="data:image/png;base64,');
    expect(htmlDoc).toContain('inline1.png');
  });

  it('still rejects dangerous attachments at the edge', async () => {
    const calls = stubFetch();
    const msg = makeMessage(buildMime([{ name: 'trojan.exe', type: 'application/octet-stream', size: 2000 }]));
    await worker.email(msg as any, { ...baseEnv, BLOCK_ALL_ATTACHMENTS: 'false' } as any, null as any);
    expect(msg.setReject).toHaveBeenCalled();
    expect(calls.some((c) => c.method === 'sendMediaGroup' || c.method === 'sendDocument')).toBe(false);
  });

  it('does not push attachments when FORWARD_ATTACHMENTS_TO_TG=false', async () => {
    const calls = stubFetch();
    const msg = makeMessage(buildMime([{ name: 'one.jpg', type: 'image/jpeg', size: 60000 }]));
    await worker.email(
      msg as any,
      { ...baseEnv, BLOCK_ALL_ATTACHMENTS: 'false', FORWARD_ATTACHMENTS_TO_TG: 'false' } as any,
      null as any
    );
    expect(msg.setReject).not.toHaveBeenCalled();
    expect(calls.some((c) => c.method === 'sendPhoto' || c.method === 'sendDocument')).toBe(false);
  });
});
