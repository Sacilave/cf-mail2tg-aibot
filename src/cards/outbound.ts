/**
 * =============================================================================
 * Module: src/cards/outbound.ts
 * Description: Reply, compose wizard, outbound confirmation, and sender
 *              profile management cards & keyboards.
 * =============================================================================
 */

import { escapeHtml, formatBytes } from '../sanitizer';
import { formatReplySubject, buildOutboundEmailContent } from '../email-sender';
import { hasSignatureContent } from '../router';
import type { SenderProfile, OutboundIncludePrefs, OutboundSendMode } from '../types';
import { getTranslation, type TranslationDict } from '../i18n';

// ======================== Reply Cards ========================

export function renderReplyPromptCard(options: {
  dict: TranslationDict;
  fromRoute: string;
  targetSender: string;
  subject: string;
}): string {
  const { dict, fromRoute, targetSender, subject } = options;
  const rc = dict.replyCard || getTranslation(dict.langCode).replyCard!;
  const replyTitle = rc.promptTitle || '✉️ Reply';
  const labelSender = rc.labelFrom || 'From';
  const labelRecipient = rc.labelTo || 'To';
  const labelSubject = rc.labelSubject || 'Subject';
  const inputPrompt = rc.inputPrompt || '';
  const cancelTip = rc.cancelTip ?? '';

  return [
    replyTitle,
    `━━━━━━━━━━━━━━━━━━`,
    `• <b>${labelSender}:</b> <code>${escapeHtml(fromRoute)}</code>`,
    `• <b>${labelRecipient}:</b> <code>${escapeHtml(targetSender)}</code>`,
    `• <b>${labelSubject}:</b> <code>${escapeHtml(formatReplySubject(subject))}</code>`,
    ``,
    inputPrompt,
    cancelTip,
  ].filter((line, idx, arr) => line !== '' || (idx > 0 && idx < arr.length - 1)).join('\n');
}

export function renderReplySuccessCard(options: {
  dict: TranslationDict;
  fromRoute: string;
  targetSender: string;
  subject: string;
  text: string;
  messageId?: string;
}): string {
  const { dict, fromRoute, targetSender, subject, text, messageId } = options;
  const rc = dict.replyCard || getTranslation(dict.langCode).replyCard!;
  const successTitle = rc.successTitle || '✅ Reply Sent';
  const labelSender = rc.labelFrom || 'From';
  const labelRecipient = rc.labelTo || 'To';
  const labelSubject = rc.labelSubject || 'Subject';
  const labelCert = rc.labelCert || 'Message ID';
  const labelSummary = rc.labelSummary || 'Body';
  const footerNote = rc.footerNote ?? '';

  const preview = text.length > 300 ? `${text.slice(0, 300)}...` : text;

  const lines = [
    successTitle,
    `━━━━━━━━━━━━━━━━━━`,
    `• <b>${labelSender}:</b> <code>${escapeHtml(fromRoute)}</code>`,
    `• <b>${labelRecipient}:</b> <code>${escapeHtml(targetSender)}</code>`,
    `• <b>${labelSubject}:</b> <b>${escapeHtml(formatReplySubject(subject))}</b>`,
    messageId ? `• <b>${labelCert}:</b> <code>${escapeHtml(messageId)}</code>` : '',
    ``,
    `📝 <b>${labelSummary}:</b>`,
    `<blockquote expandable>${escapeHtml(preview)}</blockquote>`,
  ].filter((line, idx) => line !== '' || idx === 6);

  if (footerNote) {
    lines.push(`━━━━━━━━━━━━━━━━━━`, footerNote);
  }
  return lines.join('\n');
}

// ======================== Email Compose Presentation Layer ========================

export function getComposeSenderKeyboard(
  senders: string[],
  dict?: TranslationDict,
  displayNames?: Record<string, string>
): Array<Array<{ text: string; callback_data: string }>> {
  const rows: Array<Array<{ text: string; callback_data: string }>> = [];

  // Separate primary/core senders: first 2 available senders in Row 1
  const coreSenders = senders.slice(0, 2);
  const otherSenders = senders.slice(2);

  const labelFor = (emoji: string, sender: string) => {
    const prefix = sender.split('@')[0]?.toLowerCase() || '';
    const name = displayNames?.[prefix];
    return name ? `${emoji} ${sender} · ${name}` : `${emoji} ${sender}`;
  };

  if (coreSenders.length > 0) {
    const coreRow: Array<{ text: string; callback_data: string }> = [];
    for (let idx = 0; idx < coreSenders.length; idx++) {
      const sender = coreSenders[idx];
      const emoji = idx === 0 ? '✉️' : '📬';
      coreRow.push({
        text: labelFor(emoji, sender),
        callback_data: `comp:from:${sender}`.slice(0, 64),
      });
    }
    rows.push(coreRow);
  }

  for (let i = 0; i < otherSenders.length; i += 2) {
    const row = [
      {
        text: labelFor('📬', otherSenders[i]),
        callback_data: `comp:from:${otherSenders[i]}`.slice(0, 64),
      },
    ];
    if (i + 1 < otherSenders.length) {
      row.push({
        text: labelFor('📬', otherSenders[i + 1]),
        callback_data: `comp:from:${otherSenders[i + 1]}`.slice(0, 64),
      });
    }
    rows.push(row);
  }

  rows.push([
    {
      text: dict?.composeCard?.btnCustomPrefix || '✍️ Custom Prefix',
      callback_data: 'comp:custom',
    },
    {
      text: dict?.composeCard?.btnCancel || dict?.dashboard?.btnCancel || '❌ Cancel',
      callback_data: 'm:cancel',
    },
  ]);

  return rows;
}

export function getComposeConfirmKeyboard(
  dict?: TranslationDict
): Array<Array<{ text: string; callback_data: string }>> {
  return [
    [
      {
        text: dict?.composeCard?.btnConfirmSend || '🚀 Send',
        callback_data: 'comp:send',
      },
      {
        text: dict?.composeCard?.btnCancel || dict?.dashboard?.btnCancel || '❌ Cancel',
        callback_data: 'm:cancel',
      },
    ],
  ];
}

export function getComposeCancelKeyboard(
  dict?: TranslationDict
): Array<Array<{ text: string; callback_data: string }>> {
  return [
    [
      {
        text: dict?.composeCard?.btnCancel || dict?.dashboard?.btnCancel || '❌ Cancel',
        callback_data: 'm:cancel',
      },
    ],
  ];
}

export function renderComposeSenderPromptCard(dict: TranslationDict): string {
  const cc = dict.composeCard || getTranslation(dict.langCode).composeCard!;
  const title = cc.selectSenderTitle || '✉️ Compose';
  const prompt = cc.selectSenderPrompt || '';
  const tip = cc.selectSenderTip || '';

  return [
    title,
    `━━━━━━━━━━━━━━━━━━`,
    prompt,
    tip ? `` : '',
    tip,
  ]
    .filter((line, idx, arr) => line !== '' || (idx > 0 && idx < arr.length - 1))
    .join('\n');
}

export function renderComposeCustomPrefixPromptCard(options: {
  dict: TranslationDict;
  domain?: string;
}): string {
  const { dict, domain = 'example.com' } = options;
  const cc = dict.composeCard || getTranslation(dict.langCode).composeCard!;
  const title = cc.customPrefixTitle || '✍️ Custom Prefix';
  const domainLine = cc.customPrefixDomainLabel
    ? cc.customPrefixDomainLabel(escapeHtml(domain))
    : `<code>@${escapeHtml(domain)}</code>`;
  const bodyBlock = cc.customPrefixBody
    ? cc.customPrefixBody(escapeHtml(domain))
    : (cc.customPrefixPrompt || '');

  return [
    title,
    `━━━━━━━━━━━━━━━━━━`,
    domainLine,
    ``,
    bodyBlock,
  ].join('\n');
}

export function getComposeToKeyboard(
  dict?: TranslationDict,
  suggested?: Array<{ address: string; label: string }>
): Array<Array<{ text: string; callback_data: string }>> {
  const rows: Array<Array<{ text: string; callback_data: string }>> = [];
  if (suggested && suggested.length > 0) {
    for (let i = 0; i < suggested.length; i++) {
      rows.push([
        {
          text: suggested[i].label,
          callback_data: `comp:to_pick:${i}`,
        },
      ]);
    }
  }
  rows.push([
    {
      text: dict?.composeCard?.btnCancel || dict?.dashboard?.btnCancel || '❌ Cancel',
      callback_data: 'comp:cancel',
    },
  ]);
  return rows;
}

export function renderComposeToPromptCard(options: {
  dict: TranslationDict;
  fromAddress: string;
  hasSuggestions?: boolean;
}): string {
  const { dict, fromAddress, hasSuggestions } = options;
  const cc = dict.composeCard || getTranslation(dict.langCode).composeCard!;
  const rc = dict.replyCard || getTranslation(dict.langCode).replyCard!;
  const title = cc.stepToTitle || '✉️ To';
  const prompt = hasSuggestions
    ? (cc.stepToSuggestPrompt || cc.stepToPrompt || '')
    : (cc.stepToPrompt || '');
  return [
    title,
    `━━━━━━━━━━━━━━━━━━`,
    `• <b>${rc.labelFrom || 'From'}:</b> <code>${escapeHtml(fromAddress)}</code>`,
    ``,
    prompt,
  ].join('\n');
}

export function renderComposeSubjectPromptCard(options: {
  dict: TranslationDict;
  fromAddress: string;
  toAddress: string;
}): string {
  const { dict, fromAddress, toAddress } = options;
  const cc = dict.composeCard || getTranslation(dict.langCode).composeCard!;
  const rc = dict.replyCard || getTranslation(dict.langCode).replyCard!;
  const title = cc.stepSubjectTitle || '✉️ Subject';
  return [
    title,
    `━━━━━━━━━━━━━━━━━━`,
    `• <b>${rc.labelFrom || 'From'}:</b> <code>${escapeHtml(fromAddress)}</code>`,
    `• <b>${rc.labelTo || 'To'}:</b> <code>${escapeHtml(toAddress)}</code>`,
    ``,
    cc.stepSubjectPrompt || '',
  ].join('\n');
}

export function renderComposeBodyPromptCard(options: {
  dict: TranslationDict;
  fromAddress: string;
  toAddress: string;
  subject: string;
}): string {
  const { dict, fromAddress, toAddress, subject } = options;
  const cc = dict.composeCard || getTranslation(dict.langCode).composeCard!;
  const rc = dict.replyCard || getTranslation(dict.langCode).replyCard!;
  const title = cc.stepBodyTitle || '✉️ Body';
  return [
    title,
    `━━━━━━━━━━━━━━━━━━`,
    `• <b>${rc.labelFrom || 'From'}:</b> <code>${escapeHtml(fromAddress)}</code>`,
    `• <b>${rc.labelTo || 'To'}:</b> <code>${escapeHtml(toAddress)}</code>`,
    `• <b>${rc.labelSubject || 'Subject'}:</b> <b>${escapeHtml(subject)}</b>`,
    ``,
    cc.stepBodyPrompt || '',
  ].join('\n');
}

export function renderComposeConfirmCard(options: {
  dict: TranslationDict;
  fromAddress: string;
  toAddress: string;
  subject: string;
  body: string;
}): string {
  const { dict, fromAddress, toAddress, subject, body } = options;
  const cc = dict.composeCard || getTranslation(dict.langCode).composeCard!;
  const rc = dict.replyCard || getTranslation(dict.langCode).replyCard!;
  const title = cc.confirmTitle || '🚀 Confirm';
  const preview = body.length > 500 ? `${body.slice(0, 500)}...` : body;
  return [
    title,
    `━━━━━━━━━━━━━━━━━━`,
    `• <b>${rc.labelFrom || 'From'}:</b> <code>${escapeHtml(fromAddress)}</code>`,
    `• <b>${rc.labelTo || 'To'}:</b> <code>${escapeHtml(toAddress)}</code>`,
    `• <b>${rc.labelSubject || 'Subject'}:</b> <b>${escapeHtml(subject)}</b>`,
    ``,
    cc.bodyPreviewLabel || '📝 <b>Preview:</b>',
    `<blockquote expandable>${escapeHtml(preview)}</blockquote>`,
    `━━━━━━━━━━━━━━━━━━`,
    cc.confirmPrompt || '',
  ].join('\n');
}

export function renderComposeSuccessCard(options: {
  dict: TranslationDict;
  fromAddress: string;
  toAddress: string;
  subject: string;
  body: string;
  messageId?: string;
}): string {
  const { dict, fromAddress, toAddress, subject, body, messageId } = options;
  const cc = dict.composeCard || getTranslation(dict.langCode).composeCard!;
  const rc = dict.replyCard || getTranslation(dict.langCode).replyCard!;
  const title = cc.successTitle || '✅ Sent';
  const preview = body.length > 300 ? `${body.slice(0, 300)}...` : body;
  return [
    title,
    `━━━━━━━━━━━━━━━━━━`,
    `• <b>${rc.labelFrom || 'From'}:</b> <code>${escapeHtml(fromAddress)}</code>`,
    `• <b>${rc.labelTo || 'To'}:</b> <code>${escapeHtml(toAddress)}</code>`,
    `• <b>${rc.labelSubject || 'Subject'}:</b> <b>${escapeHtml(subject)}</b>`,
    messageId ? `• <b>${rc.labelCert || 'Message ID'}:</b> <code>${escapeHtml(messageId)}</code>` : '',
    ``,
    cc.summaryLabel || '📝 <b>Summary:</b>',
    `<blockquote expandable>${escapeHtml(preview)}</blockquote>`,
  ]
    .filter(Boolean)
    .join('\n');
}

export function renderComposeErrorCard(options: {
  dict: TranslationDict;
  fromAddress: string;
  toAddress: string;
  subject: string;
  error?: string;
}): string {
  const { dict, fromAddress, toAddress, subject, error } = options;
  const cc = dict.composeCard || getTranslation(dict.langCode).composeCard!;
  const rc = dict.replyCard || getTranslation(dict.langCode).replyCard!;
  const title = cc.errorTitle || '❌ Failed';
  const errText = error || dict.common?.unknownError || 'Unknown error';
  return [
    title,
    `━━━━━━━━━━━━━━━━━━`,
    `• <b>${rc.labelFrom || 'From'}:</b> <code>${escapeHtml(fromAddress)}</code>`,
    `• <b>${rc.labelTo || 'To'}:</b> <code>${escapeHtml(toAddress)}</code>`,
    `• <b>${rc.labelSubject || 'Subject'}:</b> <b>${escapeHtml(subject)}</b>`,
    `• <b>${cc.errorDetailLabel || 'Error'}:</b> <code>${escapeHtml(errText)}</code>`,
    ``,
    cc.resendErrorTip || '',
  ].filter((line, idx, arr) => line !== '' || idx < arr.length - 1).join('\n');
}

export function renderComposeNoApiKeyCard(options: { dict: TranslationDict }): string {
  const { dict } = options;
  const cc = dict.composeCard || getTranslation(dict.langCode).composeCard!;
  return cc.noKeyCard || dict.common?.resendNotSet || '⚠️ Resend API Key not configured.';
}

// ======================== Outbound Confirmation & Sender Profile UI ========================

function safeTruncateText(str: string, maxLen: number): string {
  const s = (str || '').trim();
  if (s.length <= maxLen) return s;
  return `${s.slice(0, maxLen)}...`;
}

export function getOutboundConfirmKeyboard(options: {
  mode: 'compose' | 'reply';
  dict: TranslationDict;
  profile?: SenderProfile | null;
  prefs: OutboundIncludePrefs;
  sidTag: string;
  attachmentCount?: number;
  sendMode?: OutboundSendMode;
  countdownPaused?: boolean;
}): Array<Array<{ text: string; callback_data: string }>> {
  const {
    mode,
    dict,
    profile,
    prefs,
    sidTag,
    attachmentCount = 0,
    sendMode = 'manual',
    countdownPaused = false,
  } = options;
  const sp = dict.senderProfile;
  const tag = sidTag.slice(0, 12);

  const hasName = Boolean(profile?.displayName?.trim());
  const hasSig = hasSignatureContent(profile);
  const unsetSuffix = sp?.unconfiguredSuffix || '';

  const dnText = `${prefs.includeDisplayName && hasName ? '✅' : '⬜'} ${sp?.togDisplayName || 'Name'}${hasName ? '' : ` ${unsetSuffix}`}`;
  const sigText = `${prefs.includeSignature && hasSig ? '✅' : '⬜'} ${sp?.togSignature || 'Signature'}${hasSig ? '' : ` ${unsetSuffix}`}`;

  const rows: Array<Array<{ text: string; callback_data: string }>> = [
    [
      { text: dnText, callback_data: `sp:t:dn:${tag}` },
      { text: sigText, callback_data: `sp:t:sig:${tag}` },
    ],
  ];

  const extraToggles: Array<{ text: string; callback_data: string }> = [];
  if (profile?.footerNote?.trim()) {
    extraToggles.push({
      text: `${prefs.includeFooter ? '✅' : '⬜'} ${sp?.togFooter || 'Footer'}`,
      callback_data: `sp:t:ft:${tag}`,
    });
  }
  if (profile?.greeting?.trim()) {
    extraToggles.push({
      text: `${prefs.includeGreeting ? '✅' : '⬜'} ${sp?.togGreeting || 'Greeting'}`,
      callback_data: `sp:t:gr:${tag}`,
    });
  }
  if (profile?.replyTo?.trim()) {
    extraToggles.push({
      text: `${prefs.includeReplyTo ? '✅' : '⬜'} ${sp?.togReplyTo || 'Reply-To'}`,
      callback_data: `sp:t:rt:${tag}`,
    });
  }
  if (profile?.defaultBcc?.trim()) {
    extraToggles.push({
      text: `${prefs.includeBcc ? '✅' : '⬜'} ${sp?.togBcc || 'BCC'}`,
      callback_data: `sp:t:bc:${tag}`,
    });
  }

  for (let i = 0; i < extraToggles.length; i += 2) {
    rows.push(extraToggles.slice(i, i + 2));
  }

  if (sendMode === 'auto_countdown' && !countdownPaused) {
    rows.push([
      {
        text: dict.composeCard?.btnPauseAutoSend || '⏸ Pause Auto-Send',
        callback_data: `ob:pause:${tag}`,
      },
    ]);
  }

  const confirmBtnText =
    attachmentCount > 0
      ? `${dict.composeCard?.btnConfirmSend || '🚀 Send'} (${attachmentCount})`
      : dict.composeCard?.btnConfirmSend || '🚀 Send';

  rows.push([
    {
      text: confirmBtnText,
      callback_data: mode === 'compose' ? 'comp:send' : 'rep:ok',
    },
    {
      text: dict.composeCard?.btnCancel || dict.dashboard?.btnCancel || '❌ Cancel',
      callback_data: 'm:cancel',
    },
  ]);

  return rows;
}

export function renderOutboundConfirmCard(options: {
  mode: 'compose' | 'reply';
  dict: TranslationDict;
  fromAddress: string;
  toAddress: string;
  subject: string;
  body: string;
  profile?: SenderProfile | null;
  prefs: OutboundIncludePrefs;
  attachmentCount?: number;
  attachmentBytes?: number;
  attachmentNames?: string[];
  sendMode?: OutboundSendMode;
  countdownSeconds?: number;
  countdownPaused?: boolean;
}): string {
  const {
    mode,
    dict,
    fromAddress,
    toAddress,
    subject,
    body,
    profile,
    prefs,
    attachmentCount = 0,
    attachmentBytes = 0,
    attachmentNames = [],
    sendMode = 'manual',
    countdownSeconds = 15,
    countdownPaused = false,
  } = options;
  const sp = dict.senderProfile;
  const cc = dict.composeCard || getTranslation(dict.langCode).composeCard!;
  const rc = dict.replyCard || getTranslation(dict.langCode).replyCard!;
  const built = buildOutboundEmailContent({
    rawBody: body,
    fromEmail: fromAddress,
    toEmail: toAddress,
    profile,
    prefs,
  });

  const title =
    mode === 'reply'
      ? sp?.replyConfirmTitle || '📨 Confirm Reply'
      : cc.confirmTitle || '🚀 Confirm Send';

  const displayFrom = built.fromDisplayName
    ? `${built.fromDisplayName} <${fromAddress}>`
    : fromAddress;
  const displaySubject = mode === 'reply' ? formatReplySubject(subject) : subject;

  const lines: string[] = [
    title,
    `━━━━━━━━━━━━━━━━━━`,
    `• <b>${rc.labelFrom || 'From'}:</b> <code>${escapeHtml(displayFrom)}</code>`,
    `• <b>${rc.labelTo || 'To'}:</b> <code>${escapeHtml(toAddress)}</code>`,
    `• <b>${rc.labelSubject || 'Subject'}:</b> <b>${escapeHtml(displaySubject)}</b>`,
  ];

  if (built.replyTo) {
    lines.push(`• <b>${sp?.previewReplyTo || 'Reply-To'}:</b> <code>${escapeHtml(built.replyTo)}</code>`);
  }
  if (built.bcc && built.bcc.length > 0) {
    lines.push(`• <b>${sp?.previewBcc || 'BCC'}:</b> <code>${escapeHtml(built.bcc.join(', '))}</code>`);
  }
  if (attachmentCount > 0) {
    const listPreview = attachmentNames.slice(0, 5).map((n) => escapeHtml(n)).join(', ');
    const more = attachmentNames.length > 5 ? ` …(+${attachmentNames.length - 5})` : '';
    const namesStr = `${listPreview}${more}`;
    const sizeStr = formatBytes(attachmentBytes);
    const attLine = cc.attachmentSummaryLine
      ? cc.attachmentSummaryLine(attachmentCount, namesStr, sizeStr)
      : `• <b>📎 (${attachmentCount}):</b> ${namesStr} (${sizeStr})`;
    lines.push(attLine);
  }

  lines.push('');

  if (built.greetingPreview) {
    lines.push(`👋 <b>${sp?.previewGreeting || 'Greeting'}:</b> <i>${escapeHtml(safeTruncateText(built.greetingPreview, 150))}</i>`);
  }

  const bodyPreview = safeTruncateText(body || dict.common?.noBody || '(No body)', 1000);
  lines.push(cc.bodyPreviewLabel || '📝 <b>Preview:</b>');
  lines.push(`<blockquote expandable>${escapeHtml(bodyPreview)}</blockquote>`);

  if (built.signaturePreview) {
    lines.push(`✍️ <b>${sp?.previewSignature || 'Signature'}:</b>`);
    lines.push(`<blockquote expandable>${escapeHtml(safeTruncateText(built.signaturePreview, 300))}</blockquote>`);
  }

  if (built.footerPreview) {
    lines.push(`📌 <b>${sp?.previewFooter || 'Footer'}:</b> <i>${escapeHtml(safeTruncateText(built.footerPreview, 250))}</i>`);
  }

  lines.push(`━━━━━━━━━━━━━━━━━━`);
  if (sendMode === 'auto_countdown') {
    if (countdownPaused) {
      lines.push(cc.confirmCountdownPausedPrompt || cc.confirmPrompt || '');
    } else {
      lines.push(
        cc.confirmCountdownPrompt
          ? cc.confirmCountdownPrompt(countdownSeconds)
          : cc.confirmPrompt || ''
      );
    }
  } else {
    lines.push(cc.confirmPrompt || '');
  }

  return lines.join('\n');
}

export function renderSenderProfileMenuCard(
  dict: TranslationDict,
  prefixes: string[],
  configuredMap: Record<string, boolean>,
  hasDefault: boolean
): string {
  const sp = dict.senderProfile || getTranslation(dict.langCode).senderProfile!;
  const notCfg = sp.menuNotConfigured || sp.sourceEmpty || 'Not configured';
  const customCfg = sp.menuCustomConfigured || sp.sourceCustom || 'Configured';
  const inheritCfg = sp.menuInheritDefault || sp.sourceDefault || 'Inherit default';
  const lines = [
    sp.menuTitle,
    `━━━━━━━━━━━━━━━━━━`,
    sp.menuDesc || '',
    ``,
    `• ${sp.btnGlobalDefault}: ${hasDefault ? '✅' : `<i>${escapeHtml(notCfg)}</i>`}`,
    ...prefixes.map((p) => `• <code>${escapeHtml(p)}</code>: ${configuredMap[p] ? escapeHtml(customCfg) : `<i>${escapeHtml(inheritCfg)}</i>`}`),
  ];
  return lines.join('\n');
}

export function getSenderProfileMenuKeyboard(
  dict: TranslationDict,
  prefixes: string[],
  configuredMap: Record<string, boolean>
): Array<Array<{ text: string; callback_data: string }>> {
  const sp = dict.senderProfile;
  const rows: Array<Array<{ text: string; callback_data: string }>> = [
    [{ text: sp?.btnGlobalDefault || '🌐 Global Default', callback_data: 'sp:v:def' }],
  ];
  for (let i = 0; i < prefixes.length; i += 2) {
    const row: Array<{ text: string; callback_data: string }> = [
      {
        text: `${configuredMap[prefixes[i]] ? '✅' : '🪪'} ${prefixes[i]}`,
        callback_data: `sp:vi:${i}`,
      },
    ];
    if (i + 1 < prefixes.length) {
      row.push({
        text: `${configuredMap[prefixes[i + 1]] ? '✅' : '🪪'} ${prefixes[i + 1]}`,
        callback_data: `sp:vi:${i + 1}`,
      });
    }
    rows.push(row);
  }
  rows.push([{ text: dict.dashboard.btnRoutes, callback_data: 'm:routes' }]);
  return rows;
}

export function renderSenderProfileDetailCard(
  dict: TranslationDict,
  targetLabel: string,
  profile: SenderProfile | null,
  source: 'custom' | 'default' | 'empty'
): string {
  const sp = dict.senderProfile || getTranslation(dict.langCode).senderProfile!;
  const none = sp.notSet || '<i>Not set</i>';
  const fmt = (v?: string) => (v && v.trim() ? `<code>${escapeHtml(safeTruncateText(v, 180))}</code>` : none);
  const srcLabel =
    source === 'custom'
      ? sp.sourceCustom
      : source === 'default'
        ? sp.sourceDefault
        : sp.sourceEmpty;

  return [
    sp.detailTitle(escapeHtml(targetLabel)),
    `━━━━━━━━━━━━━━━━━━`,
    `• <b>${sp.statusLabel || 'Status'}:</b> ${srcLabel}`,
    `• <b>${sp.labelDisplayName}:</b> ${fmt(profile?.displayName)}`,
    `• <b>${sp.labelClosing}:</b> ${fmt(profile?.closing)}`,
    `• <b>${sp.labelSignOff}:</b> ${fmt(profile?.signOffName)}`,
    `• <b>${sp.labelTitleOrOrg}:</b> ${fmt(profile?.titleOrOrg)}`,
    `• <b>${sp.labelContact}:</b> ${fmt(profile?.contactInfo)}`,
    `• <b>${sp.labelFooter}:</b> ${fmt(profile?.footerNote)}`,
    `• <b>${sp.labelGreeting}:</b> ${fmt(profile?.greeting)}`,
    `• <b>${sp.labelReplyTo}:</b> ${fmt(profile?.replyTo)}`,
    `• <b>${sp.labelBcc}:</b> ${fmt(profile?.defaultBcc)}`,
  ].join('\n');
}

export function getSenderProfileDetailKeyboard(
  dict: TranslationDict
): Array<Array<{ text: string; callback_data: string }>> {
  const sp = dict.senderProfile || getTranslation(dict.langCode).senderProfile!;
  return [
    [
      { text: sp.btnEditDisplayName, callback_data: 'sp:f:dn' },
      { text: sp.btnEditSignature, callback_data: 'sp:f:sig' },
    ],
    [
      { text: sp.btnEditTitle, callback_data: 'sp:f:org' },
      { text: sp.btnEditContact, callback_data: 'sp:f:cnt' },
    ],
    [
      { text: sp.btnEditFooter, callback_data: 'sp:f:ft' },
      { text: sp.btnEditGreeting, callback_data: 'sp:f:gr' },
    ],
    [
      { text: sp.btnEditHeaders, callback_data: 'sp:f:hdr' },
      { text: sp.btnBulkTemplate, callback_data: 'sp:f:bulk' },
    ],
    [
      { text: sp.btnApplyPreset, callback_data: 'sp:pre' },
      { text: sp.btnResetProfile, callback_data: 'sp:rst' },
    ],
    [{ text: sp.btnBackProfiles, callback_data: 'sp:list' }],
  ];
}

export function getSenderPresetKeyboard(
  dict: TranslationDict
): Array<Array<{ text: string; callback_data: string }>> {
  const sp = dict.senderProfile || getTranslation(dict.langCode).senderProfile!;
  return [
    [
      { text: sp.presetPersonal, callback_data: 'sp:pa:personal' },
      { text: sp.presetSupport, callback_data: 'sp:pa:support' },
    ],
    [
      { text: sp.presetBusiness, callback_data: 'sp:pa:business' },
      { text: sp.presetMinimal, callback_data: 'sp:pa:minimal' },
    ],
    [{ text: dict.dashboard.btnCancel, callback_data: 'sp:back' }],
  ];
}
