-- =============================================================================
-- Migration : 0002_attachment_stage.sql
-- Staging rows for outbound mail attachments (strongly consistent, short-lived).
-- The worker also creates this lazily (CREATE TABLE IF NOT EXISTS), so applying
-- this migration is optional.
-- =============================================================================

CREATE TABLE IF NOT EXISTS cf_mail2tg_attachment_stage (
  sid        INTEGER NOT NULL,
  message_id INTEGER NOT NULL,
  file_id    TEXT    NOT NULL,
  name       TEXT    NOT NULL,
  size       INTEGER NOT NULL DEFAULT 0,
  is_photo   INTEGER NOT NULL DEFAULT 0,
  caption    TEXT    NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,
  PRIMARY KEY (sid, message_id)
);
