/**
 * =============================================================================
 * Module: src/outbound-attachments.ts
 * Description: Strongly-consistent staging store (D1) for multi-attachment
 *   outbound mail. Telegram delivers album items as separate, possibly
 *   concurrent webhook updates, so each item is one row keyed by
 *   (session id, message id): inserts never overwrite each other, and reads
 *   see every committed row immediately.
 *
 *   NOTE: Cloudflare KV `list()` is eventually consistent (a just-written key
 *   may not be listed for up to ~60s), which is why KV is NOT used here.
 * =============================================================================
 */

import type { AttachmentRef } from './attachments';

export const MAX_ATTACHMENTS_PER_MAIL = 10;
const STAGE_TTL_MS = 15 * 60 * 1000;
const CARD_LOCK_TTL_MS = 10 * 1000;
const TABLE = 'cf_mail2tg_attachment_stage';
const CARD_TABLE = 'cf_mail2tg_outbound_card';

export interface StagedAttachment extends AttachmentRef {
  messageId: number;
  caption: string;
}

const readyDbs = new WeakSet<object>();

async function ensureTable(db: any): Promise<void> {
  if (readyDbs.has(db)) return;
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS ${TABLE} (
        sid        INTEGER NOT NULL,
        message_id INTEGER NOT NULL,
        file_id    TEXT    NOT NULL,
        name       TEXT    NOT NULL,
        size       INTEGER NOT NULL DEFAULT 0,
        is_photo   INTEGER NOT NULL DEFAULT 0,
        caption    TEXT    NOT NULL DEFAULT '',
        created_at INTEGER NOT NULL,
        PRIMARY KEY (sid, message_id)
      )`
    )
    .run();
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS ${CARD_TABLE} (
        sid                INTEGER PRIMARY KEY,
        confirm_message_id INTEGER,
        owner_msg_id       INTEGER NOT NULL DEFAULT 0,
        updated_at         INTEGER NOT NULL
      )`
    )
    .run();
  readyDbs.add(db);
}

export async function stageAttachment(
  db: any,
  sid: number,
  messageId: number,
  ref: AttachmentRef,
  caption: string
): Promise<void> {
  await ensureTable(db);
  const now = Date.now();
  // Opportunistic GC of abandoned sessions (sampled to avoid an extra D1 write on every item)
  if (Math.random() < 0.1) {
    await db.prepare(`DELETE FROM ${TABLE} WHERE created_at < ?`).bind(now - STAGE_TTL_MS).run();
  }
  await db
    .prepare(
      `INSERT OR REPLACE INTO ${TABLE} (sid, message_id, file_id, name, size, is_photo, caption, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(sid, messageId, ref.fileId, ref.name, ref.size || 0, ref.isPhoto ? 1 : 0, caption.slice(0, 2000), now)
    .run();
}

/** List staged attachments ordered by Telegram message_id (= send order). */
export async function listStagedAttachments(db: any, sid: number): Promise<StagedAttachment[]> {
  await ensureTable(db);
  const res = await db
    .prepare(
      `SELECT message_id, file_id, name, size, is_photo, caption FROM ${TABLE}
       WHERE sid = ? AND created_at >= ? ORDER BY message_id ASC LIMIT ?`
    )
    .bind(sid, Date.now() - STAGE_TTL_MS, MAX_ATTACHMENTS_PER_MAIL)
    .all();
  return ((res?.results || []) as any[]).map((r) => ({
    messageId: Number(r.message_id),
    fileId: String(r.file_id),
    name: String(r.name),
    size: Number(r.size) || 0,
    isPhoto: Number(r.is_photo) === 1,
    caption: String(r.caption || ''),
  }));
}

export async function clearStagedAttachments(db: any, sid: number): Promise<void> {
  try {
    await ensureTable(db);
    await db.prepare(`DELETE FROM ${TABLE} WHERE sid = ?`).bind(sid).run();
    await db.prepare(`DELETE FROM ${CARD_TABLE} WHERE sid = ?`).bind(sid).run();
  } catch (err) {
    console.error('[OutboundAttachments] clear failed:', err);
  }
}

/**
 * Claim the right to send the initial confirmation card for `sid`, or return
 * the already-sent `confirmMessageId` so concurrent updates edit it instead.
 */
export async function claimOrGetOutboundCard(
  db: any,
  sid: number,
  ownerMsgId: number
): Promise<{ confirmMessageId: number | null; isOwner: boolean }> {
  await ensureTable(db);
  const now = Date.now();
  await db
    .prepare(`DELETE FROM ${CARD_TABLE} WHERE sid = ? AND confirm_message_id IS NULL AND updated_at < ?`)
    .bind(sid, now - CARD_LOCK_TTL_MS)
    .run();
  await db
    .prepare(
      `INSERT OR IGNORE INTO ${CARD_TABLE} (sid, confirm_message_id, owner_msg_id, updated_at)
       VALUES (?, NULL, ?, ?)`
    )
    .bind(sid, ownerMsgId, now)
    .run();
  const row = await db
    .prepare(`SELECT confirm_message_id, owner_msg_id FROM ${CARD_TABLE} WHERE sid = ?`)
    .bind(sid)
    .first();
  return {
    confirmMessageId: row?.confirm_message_id != null ? Number(row.confirm_message_id) : null,
    isOwner: Number(row?.owner_msg_id) === ownerMsgId,
  };
}

export async function getOutboundConfirmMessageId(db: any, sid: number): Promise<number | null> {
  await ensureTable(db);
  const row = await db
    .prepare(`SELECT confirm_message_id FROM ${CARD_TABLE} WHERE sid = ?`)
    .bind(sid)
    .first();
  return row?.confirm_message_id != null ? Number(row.confirm_message_id) : null;
}

export async function setOutboundConfirmMessageId(db: any, sid: number, messageId: number): Promise<void> {
  await ensureTable(db);
  await db
    .prepare(
      `INSERT OR REPLACE INTO ${CARD_TABLE} (sid, confirm_message_id, owner_msg_id, updated_at)
       VALUES (?, ?, 0, ?)`
    )
    .bind(sid, messageId, Date.now())
    .run();
}

export async function releaseOutboundCardClaim(db: any, sid: number, ownerMsgId: number): Promise<void> {
  try {
    await ensureTable(db);
    await db
      .prepare(`DELETE FROM ${CARD_TABLE} WHERE sid = ? AND owner_msg_id = ? AND confirm_message_id IS NULL`)
      .bind(sid, ownerMsgId)
      .run();
  } catch (err) {
    console.error('[OutboundAttachments] release claim failed:', err);
  }
}

/** First non-empty caption in send order (Telegram puts the album caption on one item). */
export function pickCaption(items: StagedAttachment[]): string {
  for (const it of items) {
    if (it.caption && it.caption.trim()) return it.caption.trim();
  }
  return '';
}
