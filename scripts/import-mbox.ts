/**
 * =============================================================================
 * Script: scripts/import-mbox.ts
 * Description: One-off streaming Gmail Takeout (.mbox) importer for Cloudflare D1.
 *              Parses RFC822 emails with PostalMime and batch-inserts into
 *              `cf_mail2tg_emails` under the configured `partition_key`.
 *
 * Usage:
 *   npx tsx scripts/import-mbox.ts <path-to-file.mbox> [--remote] [--dry-run]
 *     [--partition=cf-mail2tg-aibot] [--domain=example.com] [--db=cf-mail2tg-db]
 * =============================================================================
 */

import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import PostalMime from 'postal-mime';
import { defaultEmailRouter } from '../src/router';
import { cleanHtmlToText, extractCleanEmail, extractDomain } from '../src/sanitizer';

interface CliOptions {
  mboxPath: string;
  remote: boolean;
  dryRun: boolean;
  partition: string;
  domain: string;
  dbName: string;
  batchSize: number;
}

function parseArgs(argv: string[]): CliOptions {
  const args = argv.slice(2);
  let mboxPath = '';
  let remote = false;
  let dryRun = false;
  let partition = 'cf-mail2tg-aibot';
  let domain = 'example.com';
  let dbName = 'cf-mail2tg-db';
  let batchSize = 200;

  for (const arg of args) {
    if (arg === '--remote') remote = true;
    else if (arg === '--dry-run') dryRun = true;
    else if (arg.startsWith('--partition=')) partition = arg.slice('--partition='.length).trim() || partition;
    else if (arg.startsWith('--domain=')) domain = arg.slice('--domain='.length).trim().toLowerCase() || domain;
    else if (arg.startsWith('--db=')) dbName = arg.slice('--db='.length).trim() || dbName;
    else if (arg.startsWith('--batch=')) {
      const n = Number(arg.slice('--batch='.length));
      if (Number.isFinite(n) && n >= 1 && n <= 500) batchSize = Math.floor(n);
    } else if (!arg.startsWith('--') && !mboxPath) {
      mboxPath = arg;
    }
  }

  if (!mboxPath) {
    console.error(
      '用法: npx tsx scripts/import-mbox.ts <path-to-file.mbox> [--remote] [--dry-run] [--partition=cf-mail2tg-aibot] [--domain=example.com]'
    );
    process.exit(1);
  }

  return { mboxPath, remote, dryRun, partition, domain, dbName, batchSize };
}

function sqlStr(val: string | null | undefined): string {
  if (val === null || val === undefined) return 'NULL';
  return `'${String(val).replace(/'/g, "''")}'`;
}

function makeDeterministicId(seed: string): string {
  const hash = crypto.createHash('sha256').update(seed).digest('hex').slice(0, 16);
  return `mbox_${hash}`;
}

function buildInsertSql(row: {
  id: string;
  partitionKey: string;
  direction: 'inbound' | 'outbound';
  createdAt: number;
  fromAddr: string;
  fromRaw: string;
  fromDomain: string;
  toAddr: string;
  routePrefix: string;
  routeTag: string;
  productName: string;
  intent: string;
  isMarketing: boolean;
  subject: string;
  snippet: string;
  bodyText: string;
  messageId: string | null;
}): string {
  return `INSERT OR IGNORE INTO cf_mail2tg_emails (
  id, partition_key, direction, created_at, from_addr, from_raw, from_domain,
  to_addr, route_prefix, route_tag, product_name, intent, is_marketing,
  spf_pass, dkim_pass, forward_status, forwarded_to,
  subject, snippet, body_text, ai_summary, ai_translation, message_id
) VALUES (
  ${sqlStr(row.id)}, ${sqlStr(row.partitionKey)}, ${sqlStr(row.direction)}, ${Math.floor(row.createdAt)},
  ${sqlStr(row.fromAddr)}, ${sqlStr(row.fromRaw)}, ${sqlStr(row.fromDomain)},
  ${sqlStr(row.toAddr)}, ${sqlStr(row.routePrefix)}, ${sqlStr(row.routeTag)}, ${sqlStr(row.productName)},
  ${sqlStr(row.intent)}, ${row.isMarketing ? 1 : 0},
  0, 0, 'none', '',
  ${sqlStr(row.subject)}, ${sqlStr(row.snippet)}, ${sqlStr(row.bodyText)}, NULL, NULL, ${sqlStr(row.messageId)}
);`;
}

function executeSqlBatch(sqlStatements: string[], opts: CliOptions, batchIndex: number): void {
  if (sqlStatements.length === 0) return;
  if (opts.dryRun) {
    console.log(`[Dry-Run] 批次 #${batchIndex}: 准备写入 ${sqlStatements.length} 封邮件`);
    return;
  }

  const tmpDir = path.resolve('scratch');
  if (!fs.existsSync(tmpDir)) fs.mkdirSync(tmpDir, { recursive: true });
  const tmpFile = path.join(tmpDir, `import_batch_${Date.now()}_${batchIndex}.sql`);

  try {
    fs.writeFileSync(tmpFile, sqlStatements.join('\n'), 'utf8');
    const cmdArgs = ['wrangler', 'd1', 'execute', opts.dbName, '--file', tmpFile];
    if (opts.remote) cmdArgs.push('--remote');
    else cmdArgs.push('--local');

    const npxBin = process.platform === 'win32' ? 'npx.cmd' : 'npx';
    execFileSync(npxBin, cmdArgs, { stdio: 'inherit' });
  } finally {
    if (fs.existsSync(tmpFile)) {
      fs.unlinkSync(tmpFile);
    }
  }
}

async function processRawMessage(
  rawLines: string[],
  opts: CliOptions
): Promise<string | null> {
  if (rawLines.length === 0) return null;
  const rawMessage = rawLines.join('\r\n');
  if (!rawMessage.trim()) return null;

  try {
    const parsed = await PostalMime.parse(rawMessage);
    const fromRaw = parsed.from?.address
      ? parsed.from.name
        ? `${parsed.from.name} <${parsed.from.address}>`
        : parsed.from.address
      : 'unknown@unknown';
    const fromAddr = (extractCleanEmail(fromRaw) || 'unknown@unknown').toLowerCase();
    const fromDomain = extractDomain(fromAddr);

    // Prefer recipient address matching our domain if multiple exist
    const allRecipients = [
      ...(parsed.to || []).map((a) => a.address || ''),
      ...(parsed.cc || []).map((a) => a.address || ''),
    ]
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);

    const domainMatch = allRecipients.find((addr) => addr.endsWith(`@${opts.domain}`));
    const toAddr = (domainMatch || allRecipients[0] || `inbox@${opts.domain}`).slice(0, 320);

    const direction: 'inbound' | 'outbound' =
      fromDomain === opts.domain ? 'outbound' : 'inbound';

    const routeTarget = direction === 'outbound' ? fromAddr : toAddr;
    const routePrefix = (routeTarget.split('@')[0] || '').toLowerCase().slice(0, 120);
    const route = defaultEmailRouter.resolve(routeTarget, '');

    const createdAt = parsed.date ? Date.parse(parsed.date) || Date.now() : Date.now();
    const subject = (parsed.subject || '(无主题)').slice(0, 1000);
    const rawBody = parsed.text?.trim()
      ? parsed.text.trim()
      : parsed.html?.trim()
        ? cleanHtmlToText(parsed.html)
        : '';
    const bodyText = rawBody.slice(0, 100_000);
    const snippet = bodyText.slice(0, 300);

    const headerMap = new Map<string, string>();
    for (const h of parsed.headers || []) {
      if (h.key) headerMap.set(h.key.toLowerCase(), h.value || '');
    }
    const isMarketing = Boolean(
      headerMap.get('list-unsubscribe') ||
        ['bulk', 'list', 'junk'].includes((headerMap.get('precedence') || '').toLowerCase())
    );
    const intent = isMarketing ? '营销' : route.category === 'commercial' ? '工作' : '日常';
    const messageId = parsed.messageId ? String(parsed.messageId).slice(0, 500) : null;
    const id = makeDeterministicId(messageId || `${createdAt}|${fromAddr}|${toAddr}|${subject}`);

    return buildInsertSql({
      id,
      partitionKey: opts.partition,
      direction,
      createdAt,
      fromAddr: fromAddr.slice(0, 320),
      fromRaw: fromRaw.slice(0, 500),
      fromDomain: fromDomain.slice(0, 255),
      toAddr,
      routePrefix,
      routeTag: route.tag,
      productName: route.productName || '',
      intent,
      isMarketing,
      subject,
      snippet,
      bodyText,
      messageId,
    });
  } catch (err) {
    console.warn('[ImportMbox] 跳过无法解析的邮件:', (err as Error)?.message || err);
    return null;
  }
}

async function main(): Promise<void> {
  const opts = parseArgs(process.argv);
  const absPath = path.resolve(opts.mboxPath);
  if (!fs.existsSync(absPath)) {
    console.error(`❌ 找不到 MBOX 文件: ${absPath}`);
    process.exit(1);
  }

  console.log(
    `📦 开始解析 MBOX: ${absPath}\n   目标库: ${opts.dbName} (${opts.remote ? 'REMOTE' : 'LOCAL'}) | 分区: ${opts.partition} | 域名: ${opts.domain}`
  );

  const rl = readline.createInterface({
    input: fs.createReadStream(absPath, { encoding: 'utf8' }),
    crlfDelay: Infinity,
  });

  let currentLines: string[] = [];
  let batchSql: string[] = [];
  let totalParsed = 0;
  let batchIndex = 0;

  for await (const line of rl) {
    // Standard MBOX message delimiter: "From sender@domain Day Mon DD HH:MM:SS YYYY"
    if (/^From \S+ /.test(line) && currentLines.length > 0) {
      const sql = await processRawMessage(currentLines, opts);
      if (sql) {
        batchSql.push(sql);
        totalParsed += 1;
        if (batchSql.length >= opts.batchSize) {
          batchIndex += 1;
          executeSqlBatch(batchSql, opts, batchIndex);
          batchSql = [];
        }
      }
      currentLines = [];
      continue;
    }

    // Unescape mboxo ">From " quoting
    currentLines.push(line.startsWith('>From ') ? line.slice(1) : line);
  }

  if (currentLines.length > 0) {
    const sql = await processRawMessage(currentLines, opts);
    if (sql) {
      batchSql.push(sql);
      totalParsed += 1;
    }
  }

  if (batchSql.length > 0) {
    batchIndex += 1;
    executeSqlBatch(batchSql, opts, batchIndex);
  }

  console.log(`✅ 导入完成！共处理 ${totalParsed} 封历史邮件，分 ${batchIndex} 批写入。`);
}

main().catch((err) => {
  console.error('❌ 导入失败:', err);
  process.exit(1);
});
