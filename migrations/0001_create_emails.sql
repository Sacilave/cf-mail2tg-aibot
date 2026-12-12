-- =============================================================================
-- Migration : 0001_create_emails.sql
-- Database  : cf-mail2tg-db (Cloudflare D1)
-- Table     : cf_mail2tg_emails (isolated namespace + partition_key)
-- =============================================================================

CREATE TABLE IF NOT EXISTS cf_mail2tg_emails (
  id             TEXT    PRIMARY KEY,
  partition_key  TEXT    NOT NULL DEFAULT 'cf-mail2tg-aibot',
  direction      TEXT    NOT NULL DEFAULT 'inbound',
  created_at     INTEGER NOT NULL,
  from_addr      TEXT    NOT NULL,
  from_raw       TEXT    NOT NULL,
  from_domain    TEXT    NOT NULL,
  to_addr        TEXT    NOT NULL,
  route_prefix   TEXT    NOT NULL,
  route_tag      TEXT    NOT NULL,
  product_name   TEXT    NOT NULL DEFAULT '',
  intent         TEXT    NOT NULL,
  is_marketing   INTEGER NOT NULL DEFAULT 0,
  spf_pass       INTEGER NOT NULL DEFAULT 0,
  dkim_pass      INTEGER NOT NULL DEFAULT 0,
  forward_status TEXT    NOT NULL DEFAULT 'none',
  forwarded_to   TEXT    NOT NULL DEFAULT '',
  subject        TEXT    NOT NULL,
  snippet        TEXT    NOT NULL DEFAULT '',
  body_text      TEXT    NOT NULL DEFAULT '',
  ai_summary     TEXT,
  ai_translation TEXT,
  message_id     TEXT
);

CREATE INDEX IF NOT EXISTS idx_cf_mail2tg_part_created ON cf_mail2tg_emails(partition_key, created_at DESC, id DESC);
CREATE INDEX IF NOT EXISTS idx_cf_mail2tg_part_route   ON cf_mail2tg_emails(partition_key, route_prefix, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_cf_mail2tg_part_to      ON cf_mail2tg_emails(partition_key, to_addr, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_cf_mail2tg_part_intent  ON cf_mail2tg_emails(partition_key, intent, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_cf_mail2tg_part_mkt     ON cf_mail2tg_emails(partition_key, is_marketing, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_cf_mail2tg_part_domain  ON cf_mail2tg_emails(partition_key, from_domain, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_cf_mail2tg_part_from    ON cf_mail2tg_emails(partition_key, from_addr, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_cf_mail2tg_part_fwd     ON cf_mail2tg_emails(partition_key, forward_status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_cf_mail2tg_part_dir     ON cf_mail2tg_emails(partition_key, direction, created_at DESC);
