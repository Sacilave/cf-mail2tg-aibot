/**
 * =============================================================================
 * Module: src/cards/email-actions.ts
 * Description: Email action inline keyboards, Gmail locate cards, AI summary
 *              and translation cards, and sandboxed offline HTML web view.
 * =============================================================================
 */

import { escapeHtml, formatBytes, formatTelegramSafeHtml } from '../sanitizer';
import type { EmailAttachmentPreview } from '../types';
import { getTranslation, type TranslationDict } from '../i18n';

export function getEmailReplyKeyboard(
  dict: TranslationDict,
  replyId: string
): Array<Array<{ text: string; callback_data?: string }>> {
  const ea = dict.emailActions || getTranslation(dict.langCode).emailActions!;
  return [
    [
      {
        text: dict.emailCard?.btnReply || '↩️ Reply',
        callback_data: `rep:${replyId}`,
      },
      {
        text: ea.btnAiSummary,
        callback_data: `ai:sum:${replyId}`,
      },
    ],
    [
      {
        text: ea.btnAiTranslate,
        callback_data: `ai:tr:${replyId}`,
      },
      {
        text: ea.btnCopyBody,
        callback_data: `act:copy:${replyId}`,
      },
    ],
    [
      {
        text: dict.emailCard?.btnViewFull || '📖 View Full',
        callback_data: `act:view:${replyId}`,
      },
      {
        text: dict.emailCard?.btnLocateKeywords || '🔎 Locate',
        callback_data: `act:gm:${replyId}`,
      },
    ],
  ];
}

export function buildGmailLocateQueries(meta: {
  from: string;
  subject: string;
  messageId?: string | null;
}): { exactQuery?: string; fallbackQuery: string; primaryQuery: string; gmailUrl: string } {
  const cleanMsgId = (meta.messageId || '').trim().replace(/^<+|>+$/g, '');
  const exactQuery = cleanMsgId ? `rfc822msgid:${cleanMsgId}` : undefined;

  const cleanFrom = (meta.from || '').match(/<([^>]+)>/)?.[1]?.trim() || (meta.from || '').trim();
  const cleanSubj = (meta.subject || '').replace(/"/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);
  const parts: string[] = [];
  if (cleanFrom) parts.push(`from:${cleanFrom}`);
  if (cleanSubj) parts.push(`"${cleanSubj}"`);
  const fallbackQuery = parts.join(' ') || cleanFrom || cleanSubj || 'in:anywhere';

  const primaryQuery = exactQuery || fallbackQuery;
  const gmailUrl = `https://mail.google.com/mail/u/0/#search/${encodeURIComponent(primaryQuery)}`;
  return { exactQuery, fallbackQuery, primaryQuery, gmailUrl };
}

export function renderGmailLocateCard(
  meta: { from: string; subject: string; messageId?: string | null },
  dict: TranslationDict
): { html: string; gmailUrl: string } {
  const { exactQuery, fallbackQuery, gmailUrl } = buildGmailLocateQueries(meta);
  const ec = dict.emailCard;

  const lines: string[] = [
    ec?.locateTitle || '🔎 <b>【 Locate Keywords 】</b>',
    '━━━━━━━━━━━━━━━━━━',
    `<i>💡 ${ec?.locateTip || ''}</i>`,
    '',
  ];

  if (exactQuery) {
    lines.push(
      `🎯 <b>${ec?.locateExactLabel || 'Message-ID'}:</b>`,
      `<code>${escapeHtml(exactQuery)}</code>`,
      ''
    );
  }

  lines.push(
    `🧩 <b>${ec?.locateFallbackLabel || 'From + Subject'}:</b>`,
    `<code>${escapeHtml(fallbackQuery)}</code>`
  );

  return { html: lines.join('\n'), gmailUrl };
}

export function renderEmailSummaryCard(options: {
  dict: TranslationDict;
  subject: string;
  from: string;
  summary: string;
  provider?: string;
}): string {
  const { dict, subject, from, summary, provider = 'AI' } = options;
  const ea = dict.emailActions || getTranslation(dict.langCode).emailActions!;
  const safeSummary = formatTelegramSafeHtml(summary, 3000);
  return [
    ea.summaryCardTitle,
    `━━━━━━━━━━━━━━━━━━`,
    `📌 <b>${dict.emailCard.subjectLabel}:</b> <b>${escapeHtml(subject)}</b>`,
    `👤 <b>${dict.emailCard.senderFrom}:</b> <code>${escapeHtml(from)}</code>`,
    `━━━━━━━━━━━━━━━━━━`,
    ``,
    safeSummary,
    ``,
    `━━━━━━━━━━━━━━━━━━`,
    ea.summaryCardFooter(escapeHtml(provider)),
  ].join('\n');
}

export function renderEmailTranslationCard(options: {
  dict: TranslationDict;
  subject: string;
  translatedSubject: string;
  translatedText: string;
  provider?: string;
}): string {
  const { dict, subject, translatedSubject, translatedText, provider = 'AI' } = options;
  const ea = dict.emailActions || getTranslation(dict.langCode).emailActions!;
  const maxBodyLen = 3400;
  const isTruncated = (translatedText || '').length > maxBodyLen;
  const safeText = isTruncated
    ? (translatedText || '').slice(0, maxBodyLen) + ea.translateTruncatedNote
    : (translatedText || '');
  return [
    ea.translateCardTitle,
    `━━━━━━━━━━━━━━━━━━`,
    `${ea.translateOrigSubject} <code>${escapeHtml(subject)}</code>`,
    `${ea.translateTransSubject} <b>${escapeHtml(translatedSubject || subject)}</b>`,
    `━━━━━━━━━━━━━━━━━━`,
    ``,
    `<blockquote>${escapeHtml(safeText)}</blockquote>`,
    ``,
    `━━━━━━━━━━━━━━━━━━`,
    ea.translateCardFooter(escapeHtml(provider)),
  ].join('\n');
}

/**
 * Render full translated email across 1 or more Telegram-safe messages so long translations are never truncated.
 */
export function renderEmailTranslationCards(options: {
  dict: TranslationDict;
  subject: string;
  translatedSubject: string;
  translatedText: string;
  provider?: string;
}): string[] {
  const { dict, subject, translatedSubject, translatedText = '', provider = 'AI' } = options;
  const ea = dict.emailActions || getTranslation(dict.langCode).emailActions!;
  const chunkLimit = 3200;

  if (translatedText.length <= chunkLimit) {
    return [renderEmailTranslationCard(options)];
  }

  const chunks: string[] = [];
  let remaining = translatedText;
  while (remaining.length > 0) {
    if (remaining.length <= chunkLimit) {
      chunks.push(remaining);
      break;
    }
    let splitIdx = remaining.lastIndexOf('\n', chunkLimit);
    if (splitIdx < Math.floor(chunkLimit * 0.5)) {
      splitIdx = chunkLimit;
    }
    chunks.push(remaining.slice(0, splitIdx).trimEnd());
    remaining = remaining.slice(splitIdx).replace(/^\n+/, '');
  }

  const total = chunks.length;
  return chunks.map((chunk, idx) => {
    if (idx === 0) {
      return [
        ea.translateCardPagedTitle(1, total),
        `━━━━━━━━━━━━━━━━━━`,
        `${ea.translateOrigSubject} <code>${escapeHtml(subject)}</code>`,
        `${ea.translateTransSubject} <b>${escapeHtml(translatedSubject || subject)}</b>`,
        `━━━━━━━━━━━━━━━━━━`,
        ``,
        `<blockquote>${escapeHtml(chunk)}</blockquote>`,
      ].join('\n');
    }
    const isLast = idx === total - 1;
    const lines = [
      ea.translateCardPagedTitle(idx + 1, total),
      ``,
      `<blockquote>${escapeHtml(chunk)}</blockquote>`,
    ];
    if (isLast) {
      lines.push(
        ``,
        `━━━━━━━━━━━━━━━━━━`,
        ea.translateCardFooter(escapeHtml(provider))
      );
    }
    return lines.join('\n');
  });
}

function generateCspNonce(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function decodeHtmlEntitiesForUriCheck(raw: string): string {
  return raw
    .replace(/&#x([0-9a-f]+);?/gi, (_, hex) => {
      const cp = parseInt(hex, 16);
      return Number.isFinite(cp) && cp > 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : '';
    })
    .replace(/&#(\d+);?/g, (_, dec) => {
      const cp = parseInt(dec, 10);
      return Number.isFinite(cp) && cp > 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : '';
    })
    .replace(/[\x00-\x20]+/g, '')
    .toLowerCase();
}

function neutralizeUriAttribute(attrName: 'href' | 'src' | 'action', rawHtml: string): string {
  const pattern = new RegExp(`\\b${attrName}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'gi');
  return rawHtml.replace(pattern, (_m, dq, sq, uq) => {
    const val = dq ?? sq ?? uq ?? '';
    const decoded = decodeHtmlEntitiesForUriCheck(val);
    if (
      decoded.startsWith('javascript:') ||
      decoded.startsWith('vbscript:') ||
      (attrName === 'href' && decoded.startsWith('data:')) ||
      (attrName === 'src' && decoded.startsWith('data:text/html')) ||
      decoded.startsWith('data:image/svg+xml')
    ) {
      return `${attrName}="#"`;
    }
    return _m;
  });
}

function isSafeImageDataUri(uri?: string): uri is string {
  if (!uri) return false;
  return /^data:image\/(?!svg\+xml)[a-z0-9.+-]+;base64,[a-z0-9+/=]+$/i.test(uri.trim());
}

export function renderFullEmailWebPage(meta: {
  subject: string;
  from: string;
  to: string;
  createdAt: number;
  bodyText?: string;
  bodyHtml?: string;
  attachments?: EmailAttachmentPreview[];
  dict?: TranslationDict;
}): string {
  const d = meta.dict || getTranslation('zh-CN');
  const ea = d.emailActions || getTranslation('zh-CN').emailActions!;
  const safeSubject = escapeHtml(meta.subject || d.emailCard.noSubject);
  const safeFrom = escapeHtml(meta.from);
  const safeTo = escapeHtml(meta.to);
  const locale = d.langCode || 'zh-CN';
  const timeStr = new Date(meta.createdAt).toLocaleString(locale, { timeZone: 'Asia/Shanghai' });
  const cspNonce = generateCspNonce();

  // Sanitize bodyHtml to neutralize active script execution, CSS exfiltration, phishing redirects, and dangerous tags
  let safeHtmlBody = meta.bodyHtml || '';
  if (safeHtmlBody) {
    safeHtmlBody = safeHtmlBody
      .replace(/<script\b[^>]*>[\s\S]*?(?:<\/script\b[^>]*>|$)/gi, '')
      .replace(/<style\b[^>]*>[\s\S]*?(?:<\/style\b[^>]*>|$)/gi, '')
      .replace(/<svg\b[^>]*>[\s\S]*?(?:<\/svg\b[^>]*>|$)/gi, '')
      .replace(/<meta\b[^>]*>/gi, '')
      .replace(/<base\b[^>]*>/gi, '')
      .replace(/<link\b[^>]*>/gi, '')
      .replace(/<form\b[^>]*>[\s\S]*?(?:<\/form\b[^>]*>|$)/gi, '')
      .replace(/<\/?form\b[^>]*>/gi, '')
      .replace(/<iframe\b[^>]*>[\s\S]*?(?:<\/iframe\b[^>]*>|$)/gi, '')
      .replace(/<\/?iframe\b[^>]*>/gi, '')
      .replace(/<object\b[^>]*>[\s\S]*?(?:<\/object\b[^>]*>|$)/gi, '')
      .replace(/<\/?object\b[^>]*>/gi, '')
      .replace(/<embed\b[^>]*>/gi, '')
      .replace(/<applet\b[^>]*>[\s\S]*?(?:<\/applet\b[^>]*>|$)/gi, '')
      .replace(/[\s\/]+on[a-z0-9_-]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, ' data-blocked-handler="" ');

    safeHtmlBody = neutralizeUriAttribute('href', safeHtmlBody);
    safeHtmlBody = neutralizeUriAttribute('src', safeHtmlBody);
    safeHtmlBody = neutralizeUriAttribute('action', safeHtmlBody);
  }

  const contentBlock = safeHtmlBody
    ? safeHtmlBody
    : `<div class="pre-text">${escapeHtml(meta.bodyText || ea.emptyBodyText)}</div>`;

  const attachmentsList = Array.isArray(meta.attachments) ? meta.attachments : [];
  let attachmentsSection = '';
  if (attachmentsList.length > 0) {
    const chipsHtml = attachmentsList
      .map((att) => {
        const name = escapeHtml(att.filename || 'attachment');
        const sizeLabel = att.size > 0 ? `<span>${escapeHtml(formatBytes(att.size))}</span>` : '';
        return `<div class="att-chip">📎 ${name}${sizeLabel}</div>`;
      })
      .join('');

    const imageCardsHtml = attachmentsList
      .filter((att) => !att.inlined && isSafeImageDataUri(att.dataUri))
      .map((att) => {
        const name = escapeHtml(att.filename || 'image');
        const sizeText = att.size > 0 ? ` · ${escapeHtml(formatBytes(att.size))}` : '';
        return [
          '<div class="att-card">',
          `  <div class="att-card-head"><span>🖼️ ${name}</span><span class="att-size">${sizeText.replace(/^ · /, '')}</span></div>`,
          `  <img src="${att.dataUri!.trim()}" alt="${name}">`,
          '</div>',
        ].join('\n');
      })
      .join('\n');

    attachmentsSection = [
      '<div class="attachments-section">',
      `  <div class="attachments-title">${escapeHtml(ea.webPageAttachmentsTitle(attachmentsList.length))}</div>`,
      `  <div class="att-chips">${chipsHtml}</div>`,
      imageCardsHtml ? `  <div class="att-gallery">${imageCardsHtml}</div>` : '',
      '</div>',
    ]
      .filter(Boolean)
      .join('\n');
  }

  const copyBtnTextJson = JSON.stringify(ea.webPageCopyBtn);
  const copiedBtnTextJson = JSON.stringify(ea.webPageCopiedBtn);

  return `<!DOCTYPE html>
<html lang="${escapeHtml(locale)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:; script-src 'nonce-${cspNonce}'; base-uri 'none'; form-action 'none';">
  <title>${safeSubject} - ${escapeHtml(ea.webPageTitleSuffix)}</title>
  <style>
    :root {
      color-scheme: dark;
      --bg: #0a0c12;
      --surface: #11141d;
      --surface-2: #161a26;
      --line: rgba(255,255,255,0.07);
      --line-strong: rgba(255,255,255,0.12);
      --text: #e8ecf4;
      --text-2: #b4bdd0;
      --muted: #7d889f;
      --accent: #7c9cff;
      --accent-2: #a78bfa;
      --ok: #4ade80;
    }
    * { box-sizing: border-box; }
    html { background: var(--bg); }
    body {
      margin: 0; padding: 40px 16px 56px; min-height: 100vh;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", Inter, Roboto, sans-serif;
      color: var(--text); line-height: 1.75; -webkit-font-smoothing: antialiased;
      background:
        radial-gradient(900px 420px at 15% -10%, rgba(124,156,255,0.13), transparent 60%),
        radial-gradient(700px 380px at 95% 0%, rgba(167,139,250,0.10), transparent 60%),
        var(--bg);
      background-repeat: no-repeat;
    }
    .wrapper {
      max-width: 820px; margin: 0 auto; background: var(--surface);
      border: 1px solid var(--line); border-radius: 20px; overflow: hidden;
      box-shadow: 0 1px 0 rgba(255,255,255,0.04) inset, 0 30px 80px -20px rgba(0,0,0,0.7);
    }
    .security-badge {
      display: flex; align-items: center; gap: 8px; padding: 10px 28px;
      font-size: 12px; letter-spacing: .02em; color: var(--muted);
      border-bottom: 1px solid var(--line); background: rgba(255,255,255,0.015);
    }
    .security-badge .dot { width: 7px; height: 7px; border-radius: 50%; background: var(--ok); box-shadow: 0 0 0 3px rgba(74,222,128,0.15); flex: none; }
    .security-badge b { color: var(--text-2); font-weight: 600; }
    .header { padding: 32px 32px 26px; }
    .title { margin: 0 0 24px; font-size: 26px; line-height: 1.35; font-weight: 700; letter-spacing: -0.01em; color: #fff; word-break: break-word; }
    .sender { display: flex; align-items: center; gap: 14px; margin-bottom: 18px; }
    .avatar {
      width: 44px; height: 44px; border-radius: 50%; flex: none; display: grid; place-items: center;
      font-size: 18px; font-weight: 700; color: #0a0c12;
      background: linear-gradient(135deg, var(--accent), var(--accent-2));
    }
    .sender-info { min-width: 0; }
    .sender-name { font-size: 15px; font-weight: 600; color: var(--text); word-break: break-all; }
    .sender-time { font-size: 12.5px; color: var(--muted); }
    .chips { display: flex; flex-wrap: wrap; gap: 8px; }
    .chip {
      display: inline-flex; gap: 6px; align-items: baseline; max-width: 100%;
      padding: 5px 12px; font-size: 12.5px; color: var(--text-2);
      background: var(--surface-2); border: 1px solid var(--line); border-radius: 999px; word-break: break-all;
    }
    .chip span { color: var(--muted); }
    .body-wrap { padding: 0 32px 32px; }
    .body-container {
      position: relative; padding: 28px 30px; font-size: 15.5px; color: var(--text);
      background: var(--surface-2); border: 1px solid var(--line); border-radius: 14px;
      word-break: break-word; overflow-x: auto;
    }
    .body-container :where(*:not(a):not(img):not(svg)) { color: var(--text) !important; background: transparent !important; border-color: var(--line-strong) !important; }
    .body-container a { color: var(--accent) !important; text-decoration: underline; text-underline-offset: 3px; text-decoration-color: rgba(124,156,255,0.4); }
    .body-container a:hover { text-decoration-color: var(--accent); }
    .body-container img { max-width: 100%; height: auto; border-radius: 8px; }
    .body-container table { max-width: 100%; border-collapse: collapse; }
    .body-container td, .body-container th { padding: 6px 10px; }
    .body-container hr { border: 0; border-top: 1px solid var(--line-strong); margin: 20px 0; }
    .body-container p { margin: 0 0 1em; }
    .body-container blockquote, .body-container blockquote :where(*:not(a)) { color: var(--text-2) !important; }
    .body-container blockquote {
      margin: 18px 0 !important; padding: 10px 18px !important;
      border: 0 !important; border-left: 3px solid var(--accent-2) !important; border-radius: 0 10px 10px 0;
      background: rgba(167,139,250,0.07) !important; font-size: 14.5px;
    }
    .body-container pre, .body-container code {
      font-family: ui-monospace, "SF Mono", Consolas, monospace; font-size: 13.5px;
      background: rgba(0,0,0,0.35) !important; border-radius: 6px;
    }
    .body-container pre { padding: 14px 16px; overflow-x: auto; white-space: pre-wrap; }
    .body-container code { padding: 2px 6px; }
    .pre-text { white-space: pre-wrap; font-family: inherit; }
    .attachments-section {
      margin-top: 18px; padding: 20px 22px; background: var(--surface-2);
      border: 1px solid var(--line); border-radius: 14px;
    }
    .attachments-title { font-size: 13.5px; font-weight: 600; color: var(--text-2); margin-bottom: 12px; }
    .att-chips { display: flex; flex-wrap: wrap; gap: 8px; }
    .att-chip {
      display: inline-flex; align-items: center; gap: 8px; max-width: 100%;
      padding: 6px 12px; font-size: 12.5px; color: var(--text); word-break: break-all;
      background: rgba(255,255,255,0.03); border: 1px solid var(--line-strong); border-radius: 999px;
    }
    .att-chip span { color: var(--muted); font-size: 11.5px; flex: none; }
    .att-gallery { display: grid; gap: 14px; margin-top: 16px; }
    .att-card {
      border: 1px solid var(--line); border-radius: 12px; overflow: hidden;
      background: rgba(0,0,0,0.22);
    }
    .att-card-head {
      display: flex; justify-content: space-between; align-items: center; gap: 10px;
      padding: 10px 14px; font-size: 12.5px; color: var(--text-2);
      border-bottom: 1px solid var(--line); word-break: break-all;
    }
    .att-size { color: var(--muted); flex: none; }
    .att-card img { display: block; max-width: 100%; height: auto; margin: 0 auto; }
    .footer {
      display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;
      padding: 16px 32px; font-size: 12px; color: var(--muted);
      border-top: 1px solid var(--line); background: rgba(255,255,255,0.015);
    }
    button.copy-btn {
      font: inherit; font-size: 13px; font-weight: 600; color: #0a0c12; cursor: pointer;
      padding: 9px 18px; border: 0; border-radius: 10px;
      background: linear-gradient(135deg, var(--accent), var(--accent-2));
      transition: transform .15s, box-shadow .15s;
    }
    button.copy-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 20px -4px rgba(124,156,255,0.55); }
    button.copy-btn:active { transform: translateY(0); }
    ::-webkit-scrollbar { height: 8px; width: 8px; } ::-webkit-scrollbar-thumb { background: var(--line-strong); border-radius: 8px; }
    @media (max-width: 600px) {
      body { padding: 0; }
      .wrapper { border-radius: 0; border-left: 0; border-right: 0; }
      .header { padding: 24px 18px 20px; } .title { font-size: 21px; }
      .body-wrap { padding: 0 12px 20px; } .body-container { padding: 20px 16px; font-size: 15px; }
      .security-badge, .footer { padding-left: 18px; padding-right: 18px; }
    }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="security-badge">
      <i class="dot"></i><span>${ea.webPageBanner}</span>
    </div>
    <div class="header">
      <h1 class="title">${safeSubject}</h1>
      <div class="sender">
        <div class="avatar">${escapeHtml(((meta.from || '').replace(/^[^A-Za-z0-9\u4e00-\u9fa5]+/, '').charAt(0) || '?').toUpperCase())}</div>
        <div class="sender-info">
          <div class="sender-name">${safeFrom}</div>
          <div class="sender-time">${timeStr}</div>
        </div>
      </div>
      <div class="chips">
        <div class="chip"><span>${escapeHtml(ea.webPageToLabel)}</span>${safeTo}</div>
      </div>
    </div>
    <div class="body-wrap">
      <div class="body-container">
        ${contentBlock}
      </div>
      ${attachmentsSection}
    </div>
    <div class="footer">
      <span>${escapeHtml(ea.webPageFooter)}</span>
      <button type="button" class="copy-btn" id="copyFullBtn">${escapeHtml(ea.webPageCopyBtn)}</button>
    </div>
  </div>
  <script nonce="${cspNonce}">
    (function () {
      var btn = document.getElementById('copyFullBtn');
      if (!btn) return;
      var copyLabel = ${copyBtnTextJson};
      var copiedLabel = ${copiedBtnTextJson};
      btn.addEventListener('click', function () {
        var box = document.querySelector('.body-container');
        if (!box || !navigator.clipboard) return;
        navigator.clipboard.writeText(box.innerText).then(function () {
          btn.textContent = copiedLabel;
          setTimeout(function () { btn.textContent = copyLabel; }, 1800);
        });
      });
    })();
  </script>
</body>
</html>`;
}

export const renderOfflineEmailHtml = renderFullEmailWebPage;
