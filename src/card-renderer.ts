/**
 * =============================================================================
 * Module: src/card-renderer.ts
 * Description: Dedicated presentation layer for Telegram notification cards
 *              (HTML parse_mode cards, plain-text fallbacks, and security alerts).
 * =============================================================================
 */

import { escapeHtml, formatBytes, formatTelegramSafeHtml } from './sanitizer';
import { formatReplySubject } from './email-sender';
import type { EmailIntentTag, CustomRouteRule } from './types';
import type { TranslationDict } from './i18n';
import { findProvider } from './ai/providers';
import type { AiLimitsConfig } from './ai/types';

export interface RenderSizeAlertOptions {
  dict: TranslationDict;
  routeTag: string;
  targetDomain: string;
  from: string;
  to: string;
  rawSize: number;
  maxSizeBytes: number;
}

export function renderSizeAlertCard(options: RenderSizeAlertOptions): string {
  const { dict, routeTag, targetDomain, from, to, rawSize, maxSizeBytes } = options;
  const personaDisplay = dict.emailCard.personaTags[routeTag] || routeTag;

  return [
    `⚠️ <b>【 ${dict.securityAlerts.sizeCapTitle} 】</b>`,
    `━━━━━━━━━━━━━━━━━━`,
    `${personaDisplay}`,
    `🌐 <b>${dict.emailCard.recipientDomain}:</b> <code>${escapeHtml(targetDomain)}</code>`,
    `👤 <b>${dict.emailCard.senderFrom}:</b> <code>${escapeHtml(from)}</code>`,
    `📬 <b>${dict.emailCard.targetEmail}:</b> <code>${escapeHtml(to)}</code>`,
    `📌 <b>${dict.securityAlerts.reasonLabel}:</b> ${dict.securityAlerts.sizeCapReason(
      formatBytes(rawSize),
      formatBytes(maxSizeBytes)
    )}`,
    `🛡️ <b>${dict.securityAlerts.actionLabel}:</b> ${dict.securityAlerts.sizeCapAction}`,
    `💡 <i>${dict.securityAlerts.sizeCapTip}</i>`,
  ].join('\n');
}

export interface RenderRateLimitOptions {
  dict: TranslationDict;
  routeTag: string;
  targetDomain: string;
  from: string;
  cleanReplyEmail: string;
  to: string;
  reason?: string;
  forwardSuccess: boolean;
  baseForwardTarget: string;
  actualForwardedTo: string;
  forwardError: string | null;
}

export function renderRateLimitCard(options: RenderRateLimitOptions): string {
  const {
    dict,
    routeTag,
    targetDomain,
    from,
    cleanReplyEmail,
    to,
    reason,
    forwardSuccess,
    baseForwardTarget,
    actualForwardedTo,
    forwardError,
  } = options;

  const personaDisplay = dict.emailCard.personaTags[routeTag] || routeTag;
  const defenseStatus = forwardSuccess
    ? dict.securityAlerts.rateLimitStatusForwarded(
        escapeHtml(baseForwardTarget),
        actualForwardedTo !== baseForwardTarget ? escapeHtml(actualForwardedTo) : undefined
      )
    : forwardError
      ? dict.securityAlerts.rateLimitStatusFailed(escapeHtml(forwardError))
      : dict.securityAlerts.rateLimitStatusPureTG;

  return [
    `⚠️ <b>【 ${dict.securityAlerts.rateLimitTitle} 】</b>`,
    `━━━━━━━━━━━━━━━━━━`,
    `${personaDisplay}`,
    `🌐 <b>${dict.emailCard.recipientDomain}:</b> <code>${escapeHtml(targetDomain)}</code>`,
    `👤 <b>${dict.securityAlerts.rateLimitHighFreqSender}:</b> <code>${escapeHtml(cleanReplyEmail || from)}</code>`,
    `📬 <b>${dict.emailCard.targetEmail}:</b> <code>${escapeHtml(to)}</code>`,
    `📌 <b>${dict.securityAlerts.triggerLabel}:</b> ${escapeHtml(
      reason || dict.securityAlerts.rateLimitReason
    )}`,
    `🛡️ <b>${dict.securityAlerts.defenseStatusLabel}:</b> ${defenseStatus}`,
    `💡 <i>${dict.securityAlerts.rateLimitTip}</i>`,
  ].join('\n');
}

export interface RenderAttachmentRejectOptions {
  dict: TranslationDict;
  routeTag: string;
  targetDomain: string;
  from: string;
  to: string;
  reason?: string;
  detectedAttachments: string[];
}

export function renderAttachmentRejectCard(options: RenderAttachmentRejectOptions): string {
  const { dict, routeTag, targetDomain, from, to, reason, detectedAttachments } = options;
  const personaDisplay = dict.emailCard.personaTags[routeTag] || routeTag;

  return [
    `🚫 <b>【 ${dict.securityAlerts.attachmentTitle} 】</b>`,
    `━━━━━━━━━━━━━━━━━━`,
    `${personaDisplay}`,
    `🌐 <b>${dict.emailCard.recipientDomain}:</b> <code>${escapeHtml(targetDomain)}</code>`,
    `👤 <b>${dict.emailCard.senderFrom}:</b> <code>${escapeHtml(from)}</code>`,
    `📬 <b>${dict.emailCard.targetEmail}:</b> <code>${escapeHtml(to)}</code>`,
    `📌 <b>${dict.securityAlerts.reasonLabel}:</b> ${escapeHtml(
      reason || dict.securityAlerts.attachmentReason
    )}`,
    `📎 <b>${dict.securityAlerts.attachmentDetected}:</b> <code>${escapeHtml(
      detectedAttachments.join(', ')
    )}</code>`,
    `🛡️ <b>${dict.securityAlerts.actionLabel}:</b> ${dict.securityAlerts.attachmentAction}`,
  ].join('\n');
}

export interface RenderEmailCardOptions {
  dict: TranslationDict;
  intentTag: EmailIntentTag;
  targetName: string;
  extractedCode?: string;
  routeTag: string;
  targetDomain: string;
  to: string;
  from: string;
  cleanReplyEmail: string;
  authBadge: string;
  aiBadge?: string;
  subject: string;
  attachmentsSummary?: string;
  snippet: string;
  forwardSuccess: boolean;
  baseForwardTarget: string;
  actualForwardedTo: string;
  forwardError: string | null;
}

export const INTENT_ICON_MAP: Record<EmailIntentTag, string> = {
  验证: '🔐',
  营销: '📢',
  告警: '🚨',
  账单: '💰',
  业务: '💬',
  通知: '🔔',
};

export function renderEmailCardHtml(options: RenderEmailCardOptions): string {
  const {
    dict,
    intentTag,
    targetName,
    extractedCode,
    routeTag,
    targetDomain,
    to,
    from,
    cleanReplyEmail,
    authBadge,
    aiBadge,
    subject,
    attachmentsSummary,
    snippet,
    forwardSuccess,
    baseForwardTarget,
    actualForwardedTo,
    forwardError,
  } = options;

  const intentIcon = INTENT_ICON_MAP[intentTag] || '📧';
  const localizedIntent = dict.emailCard.intentTags[intentTag] || intentTag;
  const localizedPersona = dict.emailCard.personaTags[routeTag] || routeTag;

  const backupStatusText = forwardSuccess
    ? dict.emailCard.backupSynced(
        escapeHtml(baseForwardTarget),
        actualForwardedTo !== baseForwardTarget ? escapeHtml(actualForwardedTo) : undefined
      )
    : forwardError
      ? dict.emailCard.backupFailed(escapeHtml(forwardError))
      : dict.emailCard.backupPureTG;

  const titleLine = `${intentIcon} ${dict.emailCard.newEmailTitle(
    localizedIntent,
    escapeHtml(targetName)
  )}`;

  const cardLines = [titleLine, `━━━━━━━━━━━━━━━━━━`];

  if (extractedCode) {
    cardLines.push(
      `🔢 <b>${dict.emailCard.verificationCode}:</b> <code>${escapeHtml(extractedCode)}</code> <i>(${dict.emailCard.copyHint})</i>`,
      `━━━━━━━━━━━━━━━━━━`
    );
  }

  cardLines.push(
    `📂 <b>${dict.emailCard.businessType}:</b> <code>${escapeHtml(localizedPersona)}</code>`,
    `🌐 <b>${dict.emailCard.recipientDomain}:</b> <code>${escapeHtml(targetDomain)}</code>`,
    `📬 <b>${dict.emailCard.targetEmail}:</b> <code>${escapeHtml(to)}</code>`,
    `👤 <b>${dict.emailCard.senderFrom}:</b> <code>${escapeHtml(from)}</code>`,
    `${authBadge}`
  );

  if (aiBadge) {
    cardLines.push(`${aiBadge}`);
  }

  cardLines.push(
    `━━━━━━━━━━━━━━━━━━`,
    `📌 <b>${dict.emailCard.subjectLabel}:</b> <b>${escapeHtml(subject || dict.emailCard.noSubject)}</b>`
  );

  if (attachmentsSummary) {
    cardLines.push(
      `📎 <b>${dict.emailCard.attachmentsLabel}:</b> <code>${escapeHtml(attachmentsSummary)}</code> (${dict.emailCard.attachmentsSynced})`
    );
  }

  cardLines.push(
    ``,
    `📝 <b>${dict.emailCard.snippetLabel}:</b>`,
    `<blockquote expandable>${escapeHtml(snippet || dict.emailCard.noTextContent)}</blockquote>`,
    `━━━━━━━━━━━━━━━━━━`,
    `📥 <b>${dict.emailCard.backupStatusLabel}:</b> ${backupStatusText}`,
    `✉️ <b>${dict.emailCard.replyContactLabel}:</b> <code>${escapeHtml(cleanReplyEmail || from)}</code>`
  );

  return cardLines.join('\n');
}

export function renderEmailCardPlainText(options: RenderEmailCardOptions): string {
  const {
    dict,
    intentTag,
    targetName,
    extractedCode,
    routeTag,
    targetDomain,
    to,
    from,
    cleanReplyEmail,
    aiBadge,
    subject,
    attachmentsSummary,
    snippet,
    forwardSuccess,
    actualForwardedTo,
  } = options;

  const intentIcon = INTENT_ICON_MAP[intentTag] || '📧';
  const localizedIntent = dict.emailCard.intentTags[intentTag] || intentTag;
  const localizedPersona = dict.emailCard.personaTags[routeTag] || routeTag;

  const plainLines = [
    `${intentIcon} 【${localizedIntent} · ${targetName}】`,
    extractedCode
      ? `${dict.emailCard.verificationCode}: ${extractedCode} (${dict.emailCard.copyHint})`
      : '',
    `${dict.emailCard.businessType}: ${localizedPersona}`,
    `${dict.emailCard.recipientDomain}: ${targetDomain}`,
    `${dict.emailCard.targetEmail}: ${to}`,
    `${dict.emailCard.senderFrom}: ${from}`,
    aiBadge ? `AI: ${aiBadge.replace(/<[^>]+>/g, '')}` : '',
    `----------------------------------`,
    `${dict.emailCard.subjectLabel}: ${subject}`,
    attachmentsSummary ? `${dict.emailCard.attachmentsLabel}: ${attachmentsSummary}` : '',
    `----------------------------------`,
    snippet || dict.emailCard.noTextContent,
    `----------------------------------`,
    `${dict.emailCard.backupStatusLabel}: ${
      forwardSuccess ? `已同步投递至备份邮箱 (${actualForwardedTo})` : '未同步投递'
    }`,
    `${dict.emailCard.replyContactLabel}: ${cleanReplyEmail || from}`,
  ];

  return plainLines
    .filter(Boolean)
    .join('\n')
    .slice(0, 3800);
}

// ======================== Dashboard & Interactive Keyboards ========================

export interface RenderDashboardOptions {
  dict: TranslationDict;
  provider: string;
  model: string;
  keyConfigured: boolean;
  forwardEmail: string;
  gmailAliasesEnabled: boolean;
  customRulesCount: number;
  keywordsCount: number;
  langName: string;
}

export function renderMasterDashboardHtml(options: RenderDashboardOptions): string {
  const {
    dict,
    provider,
    model,
    keyConfigured,
    forwardEmail,
    gmailAliasesEnabled,
    customRulesCount,
    keywordsCount,
    langName,
  } = options;

  const isEn = dict.langCode === 'en-US';

  const engineLabel = dict.dashboard.statusEngineLabel || (isEn ? 'AI Engine' : 'AI 审信引擎');
  const keyLabel = dict.dashboard.statusKeyLabel || (isEn ? 'API Key Status' : '密钥状态');
  const keyStatus = keyConfigured
    ? (dict.dashboard.statusKeyReady || (isEn ? '🟢 Ready' : '🟢 已就绪 (Ready)'))
    : (dict.dashboard.statusKeyNone || (isEn ? '⚪ Not Set (None)' : '⚪ 未绑定 (None)'));

  const forwardLabel = dict.dashboard.statusForwardLabel || (isEn ? 'Backup Forward' : '备份邮箱');
  const forwardNone = dict.dashboard.statusForwardNone || (isEn ? '⚪ TG-Only Mode (Not Set)' : '⚪ 纯TG模式 (未设置)');
  const fwdDisplay = forwardEmail ? `<code>${escapeHtml(forwardEmail)}</code>` : forwardNone;

  const aliasLabel = dict.dashboard.statusAliasLabel || (isEn ? 'Gmail Aliases' : 'Gmail 别名');
  const aliasStatus = gmailAliasesEnabled
    ? (dict.dashboard.statusAliasOn || (isEn ? '🟢 Enabled (+tag)' : '🟢 已开启 (+tag)'))
    : (dict.dashboard.statusAliasOff || (isEn ? '⚪ Disabled (Direct)' : '⚪ 已停用 (直转)'));

  const rulesLabel = dict.dashboard.statusRulesLabel || (isEn ? 'Custom Rules' : '自定义规则');
  const rulesUnit = dict.dashboard.statusRulesUnit !== undefined ? ` ${dict.dashboard.statusRulesUnit}` : (isEn ? ' rule(s)' : ' 条');

  const keywordsLabel = dict.dashboard.statusKeywordsLabel || (isEn ? 'Spam Keywords' : '垃圾拦截词');
  const keywordsUnit = dict.dashboard.statusKeywordsUnit !== undefined ? ` ${dict.dashboard.statusKeywordsUnit}` : (isEn ? ' keyword(s)' : ' 个');

  const langLabel = dict.dashboard.statusLangLabel || (isEn ? 'Display Language' : '显示语言');
  const tipText = dict.dashboard.tipTapButtons || (isEn ? '💡 Tap buttons below to enter corresponding control panels' : '💡 轻触下方按钮直接进入对应控制面板');

  return [
    dict.dashboard.title,
    `━━━━━━━━━━━━━━━━━━`,
    dict.dashboard.desc,
    ``,
    `🤖 <b>${escapeHtml(engineLabel)}:</b> <b>${escapeHtml(provider)}</b> (<code>${escapeHtml(model)}</code>)`,
    `🔑 <b>${escapeHtml(keyLabel)}:</b> ${keyStatus}`,
    `📬 <b>${escapeHtml(forwardLabel)}:</b> ${fwdDisplay}`,
    `🏷️ <b>${escapeHtml(aliasLabel)}:</b> ${aliasStatus}`,
    `📂 <b>${escapeHtml(rulesLabel)}:</b> <code>${customRulesCount}</code>${rulesUnit}`,
    `🚫 <b>${escapeHtml(keywordsLabel)}:</b> <code>${keywordsCount}</code>${keywordsUnit}`,
    `🌐 <b>${escapeHtml(langLabel)}:</b> <b>${escapeHtml(langName)}</b>`,
    `━━━━━━━━━━━━━━━━━━`,
    `<i>${tipText}</i>`,
  ].join('\n');
}

export function getMasterMenuKeyboard(
  dict: TranslationDict
): Array<Array<{ text: string; callback_data: string }>> {
  return [
    [
      { text: dict.dashboard.btnAi, callback_data: 'm:ai' },
      { text: dict.dashboard.btnRoutes, callback_data: 'm:routes' },
    ],
    [
      { text: dict.dashboard.btnKeywords, callback_data: 'm:kw' },
      { text: dict.dashboard.btnForward, callback_data: 'm:fwd' },
    ],
    [
      { text: dict.dashboard.btnLang, callback_data: 'm:lang' },
      { text: dict.dashboard.btnRefresh, callback_data: 'm:refresh' },
    ],
    [
      { text: dict.dashboard.btnNewEmail || '✉️ 发起新邮件', callback_data: 'comp:start' },
      { text: dict.dashboard.btnSetup || '⚡ 配置向导', callback_data: 'm:setup' },
    ],
    [
      { text: dict.startCommand.btnGuide || '📖 使用指南', callback_data: 'm:guide' },
    ],
  ];
}

export function getAiMenuKeyboard(
  dict: TranslationDict,
  currentProvider: string,
  _currentModel: string
): Array<Array<{ text: string; callback_data: string }>> {
  return [
    [
      { text: `☁️ Workers AI${currentProvider === 'workers-ai' ? ' ✓' : ''}`, callback_data: 'p:workers-ai' },
      { text: `🐳 DeepSeek${currentProvider === 'deepseek' ? ' ✓' : ''}`, callback_data: 'p:deepseek' },
    ],
    [
      { text: `⚡ Groq${currentProvider === 'groq' ? ' ✓' : ''}`, callback_data: 'p:groq' },
      { text: `🟢 OpenAI${currentProvider === 'openai' ? ' ✓' : ''}`, callback_data: 'p:openai' },
    ],
    [
      { text: `✨ Gemini${currentProvider === 'gemini' ? ' ✓' : ''}`, callback_data: 'p:gemini' },
      { text: `🧠 Claude${currentProvider === 'claude' ? ' ✓' : ''}`, callback_data: 'p:claude' },
    ],
    [
      { text: `🌐 OpenRouter${currentProvider === 'openrouter' ? ' ✓' : ''}`, callback_data: 'p:openrouter' },
      { text: `🚀 MiniMax${currentProvider === 'minimax' ? ' ✓' : ''}`, callback_data: 'p:minimax' },
    ],
    [
      { text: dict.dashboard.btnManageModels, callback_data: 'm:models' },
    ],
    [
      { text: dict.dashboard.btnAiLimits || '⚙️ AI 超时与上限设置', callback_data: 'm:ailimits' },
    ],
    [
      { text: dict.dashboard.btnSetAiKey || '🔑 绑定 API Key', callback_data: 'ai:setkey' },
      { text: dict.dashboard.btnResetAiKey || '🔄 清除自定义 Key', callback_data: 'ai:resetkey' },
    ],
    [
      { text: dict.dashboard.btnBackMain, callback_data: 'm:main' },
    ],
  ];
}

export function getModelsMenuKeyboard(
  dict: TranslationDict,
  providerId: string,
  currentModel: string
): Array<Array<{ text: string; callback_data: string }>> {
  const provider = findProvider(providerId);
  const rows: Array<Array<{ text: string; callback_data: string }>> = [];

  if (provider && provider.models && provider.models.length > 0) {
    for (const m of provider.models) {
      const isSelected = m.id === currentModel;
      rows.push([
        {
          text: `${isSelected ? '✓ ' : ''}${m.name}`,
          callback_data: `mod:${m.id}`.slice(0, 64),
        },
      ]);
    }
  }

  rows.push([
    { text: dict.dashboard.btnBackAi, callback_data: 'm:ai' },
    { text: dict.dashboard.btnBackMain, callback_data: 'm:main' },
  ]);
  return rows;
}

export function renderAiLimitsCard(
  limits: AiLimitsConfig,
  sources?: {
    timeoutMs?: 'kv' | 'env' | 'default';
    maxContextChars?: 'kv' | 'env' | 'default';
    maxOutputTokens?: 'kv' | 'env' | 'default';
  },
  notice?: string
): string {
  const srcLabel = (s?: 'kv' | 'env' | 'default') =>
    s === 'kv' ? '自定义' : s === 'env' ? '环境变量' : '默认满配';
  const timeoutSec = Math.round(limits.timeoutMs / 1000);
  const lines = [
    `⚙️ <b>【 AI 超时与上下文上限设置 】</b>`,
    `━━━━━━━━━━━━━━━━━━`,
    `• ⏱️ <b>等待超时 (Timeout):</b> <code>${timeoutSec} 秒</code> <i>(${srcLabel(sources?.timeoutMs)})</i>`,
    `• 📏 <b>上下文输入上限:</b> <code>${limits.maxContextChars.toLocaleString('en-US')} 字符</code> <i>(${srcLabel(sources?.maxContextChars)})</i>`,
    `• 📤 <b>最大输出额度:</b> <code>${limits.maxOutputTokens.toLocaleString('en-US')} tokens</code> <i>(${srcLabel(sources?.maxOutputTokens)})</i>`,
    `━━━━━━━━━━━━━━━━━━`,
  ];
  if (notice) {
    lines.push(notice, ``);
  }
  lines.push(
    `💡 <i>默认已给足高额度（120秒 / 5万字 / 8192 tokens），可按需单独微调或一键拉满至极限模式：</i>`
  );
  return lines.join('\n');
}

export function getAiLimitsMenuKeyboard(
  dict: TranslationDict
): Array<Array<{ text: string; callback_data: string }>> {
  return [
    [
      { text: '⏱️ 等待超时', callback_data: 'ailim:timeout' },
      { text: '📏 上下文长度', callback_data: 'ailim:context' },
    ],
    [
      { text: '📤 输出 Token 上限', callback_data: 'ailim:tokens' },
    ],
    [
      { text: '🚀 一键拉满 (极限)', callback_data: 'ailim:max' },
      { text: '🔄 恢复默认', callback_data: 'ailim:reset' },
    ],
    [
      { text: dict.dashboard.btnBackAi, callback_data: 'm:ai' },
      { text: dict.dashboard.btnBackMain, callback_data: 'm:main' },
    ],
  ];
}

export function getAiLimitPresetKeyboard(
  dict: TranslationDict,
  field: 'timeout' | 'context' | 'tokens',
  currentValue: number
): Array<Array<{ text: string; callback_data: string }>> {
  const rows: Array<Array<{ text: string; callback_data: string }>> = [];

  if (field === 'timeout') {
    const presets = [
      { label: '30 秒', val: 30000 },
      { label: '60 秒', val: 60000 },
      { label: '120 秒 (默认)', val: 120000 },
      { label: '180 秒', val: 180000 },
      { label: '300 秒 (5分钟)', val: 300000 },
    ];
    for (let i = 0; i < presets.length; i += 2) {
      const pair = presets.slice(i, i + 2).map((p) => ({
        text: `${currentValue === p.val ? '✓ ' : ''}${p.label}`,
        callback_data: `ailim:set:timeout:${p.val}`,
      }));
      rows.push(pair);
    }
    rows.push([{ text: '✏️ 自定义秒数 (10~600秒)', callback_data: 'ailim:custom:timeout' }]);
  } else if (field === 'context') {
    const presets = [
      { label: '10,000 字', val: 10000 },
      { label: '30,000 字', val: 30000 },
      { label: '50,000 字 (默认)', val: 50000 },
      { label: '100,000 字', val: 100000 },
      { label: '200,000 字', val: 200000 },
    ];
    for (let i = 0; i < presets.length; i += 2) {
      const pair = presets.slice(i, i + 2).map((p) => ({
        text: `${currentValue === p.val ? '✓ ' : ''}${p.label}`,
        callback_data: `ailim:set:context:${p.val}`,
      }));
      rows.push(pair);
    }
    rows.push([{ text: '✏️ 自定义字数 (1千~50万)', callback_data: 'ailim:custom:context' }]);
  } else {
    const presets = [
      { label: '2,048 tokens', val: 2048 },
      { label: '4,096 tokens', val: 4096 },
      { label: '8,192 (默认)', val: 8192 },
      { label: '16,384 tokens', val: 16384 },
      { label: '32,768 tokens', val: 32768 },
    ];
    for (let i = 0; i < presets.length; i += 2) {
      const pair = presets.slice(i, i + 2).map((p) => ({
        text: `${currentValue === p.val ? '✓ ' : ''}${p.label}`,
        callback_data: `ailim:set:tokens:${p.val}`,
      }));
      rows.push(pair);
    }
    rows.push([{ text: '✏️ 自定义 Token (512~65536)', callback_data: 'ailim:custom:tokens' }]);
  }

  rows.push([
    { text: '🔙 返回上限设置', callback_data: 'm:ailimits' },
    { text: dict.dashboard.btnBackMain, callback_data: 'm:main' },
  ]);
  return rows;
}

export function getRoutesMenuKeyboard(
  dict: TranslationDict,
  customRules: CustomRouteRule[]
): Array<Array<{ text: string; callback_data: string }>> {
  const rows: Array<Array<{ text: string; callback_data: string }>> = [
    [
      { text: dict.dashboard.btnAddRoute, callback_data: 'ra:start' },
      { text: dict.dashboard.btnTags || '🏷️ 标签管理', callback_data: 'm:tags' },
    ],
  ];

  if (customRules && customRules.length > 0) {
    for (const r of customRules) {
      rows.push([
        {
          text: `🗑️ 删除 ${r.prefix} (${dict.emailCard.personaTags[r.tag] || r.tag})`,
          callback_data: `rd:${r.prefix}`.slice(0, 64),
        },
      ]);
    }
  }

  rows.push([{ text: dict.dashboard.btnBackMain, callback_data: 'm:main' }]);
  return rows;
}

export function getRouteTagSelectionKeyboard(
  dict: TranslationDict,
  customTags: string[] = []
): Array<Array<{ text: string; callback_data: string }>> {
  const rows: Array<Array<{ text: string; callback_data: string }>> = [
    [
      { text: `👤 ${dict.emailCard.personaTags['个人'] || '个人'}`, callback_data: 'ra:tag:个人' },
      { text: `🎧 ${dict.emailCard.personaTags['客服'] || '客服'}`, callback_data: 'ra:tag:客服' },
    ],
    [
      { text: `💼 ${dict.emailCard.personaTags['商务'] || '商务'}`, callback_data: 'ra:tag:商务' },
      { text: `🚀 ${dict.emailCard.personaTags['产品'] || '产品'}`, callback_data: 'ra:tag:产品' },
    ],
    [
      { text: `🌐 ${dict.emailCard.personaTags['通用'] || '通用'}`, callback_data: 'ra:tag:通用' },
    ],
  ];

  if (customTags && customTags.length > 0) {
    for (let i = 0; i < customTags.length; i += 2) {
      const row = [{ text: `🏷️ ${customTags[i]}`, callback_data: `ra:tag:${customTags[i]}`.slice(0, 64) }];
      if (i + 1 < customTags.length) {
        row.push({ text: `🏷️ ${customTags[i + 1]}`, callback_data: `ra:tag:${customTags[i + 1]}`.slice(0, 64) });
      }
      rows.push(row);
    }
  }

  rows.push([{ text: '➕ 自定义新标签', callback_data: 'ta:start' }]);
  rows.push([{ text: dict.dashboard.btnCancel, callback_data: 'm:routes' }]);
  return rows;
}

export function getTagsMenuKeyboard(
  dict: TranslationDict,
  customTags: string[] = []
): Array<Array<{ text: string; callback_data: string }>> {
  const rows: Array<Array<{ text: string; callback_data: string }>> = [
    [{ text: '➕ 新增标签', callback_data: 'ta:start' }],
  ];

  if (customTags && customTags.length > 0) {
    for (const tag of customTags) {
      rows.push([
        {
          text: `🗑️ 删除 ${tag}`,
          callback_data: `td:${tag}`.slice(0, 64),
        },
      ]);
    }
  }

  rows.push([{ text: dict.dashboard.btnBackRoutes || '🔙 返回业务路由', callback_data: 'm:routes' }]);
  return rows;
}

export function getKeywordsMenuKeyboard(
  dict: TranslationDict
): Array<Array<{ text: string; callback_data: string }>> {
  return [
    [
      { text: '📋 查看全部关键词', callback_data: 'kw:view' },
      { text: dict.dashboard.btnAddKw || '➕ 追加拦截词', callback_data: 'kw:add_start' },
    ],
    [
      { text: '🔄 重置为默认词库', callback_data: 'kw:reset_confirm' },
    ],
    [
      { text: dict.dashboard.btnBackMain, callback_data: 'm:main' },
    ],
  ];
}

export function getForwardMenuKeyboard(
  dict: TranslationDict,
  aliasesActive: boolean
): Array<Array<{ text: string; callback_data: string }>> {
  return [
    [
      {
        text: aliasesActive ? '🔄 停用 Gmail 别名 (+tag)' : '🔄 开启 Gmail 别名 (+tag)',
        callback_data: 'fwd:toggle_alias',
      },
    ],
    [
      { text: dict.dashboard.btnSetForward || '📬 修改备份邮箱', callback_data: 'fwd:set_start' },
      { text: dict.dashboard.btnResetForward || '🗑️ 清除备份邮箱', callback_data: 'fwd:reset_confirm' },
    ],
    [
      { text: dict.dashboard.btnBackMain, callback_data: 'm:main' },
    ],
  ];
}

// ======================== Start Welcome Card & Keyboard ========================

export interface RenderStartOptions {
  dict: TranslationDict;
  provider: string;
  model: string;
  forwardEmail: string;
  gmailAliasesEnabled: boolean;
}

export function renderStartCardHtml(options: RenderStartOptions): string {
  const { dict, provider, model, forwardEmail, gmailAliasesEnabled } = options;
  const fwdDisplay = forwardEmail ? `<code>${escapeHtml(forwardEmail)}</code>` : dict.startCommand.statusNoForward;
  const aliasDisplay = gmailAliasesEnabled ? dict.startCommand.statusAliasOn : dict.startCommand.statusAliasOff;

  return [
    dict.startCommand.title,
    `━━━━━━━━━━━━━━━━━━`,
    dict.startCommand.subtitle,
    ``,
    dict.startCommand.statusSectionTitle,
    `• <b>${dict.startCommand.statusRunningLabel}:</b> 🟢 ${dict.startCommand.statusRunningValue}`,
    `• <b>${dict.startCommand.statusEngineLabel}:</b> <b>${escapeHtml(provider)}</b> (<code>${escapeHtml(model)}</code>)`,
    `• <b>${dict.startCommand.statusForwardLabel}:</b> ${fwdDisplay} <i>(${aliasDisplay})</i>`,
    `• <b>${dict.startCommand.statusDefenseLabel}:</b> ${dict.startCommand.statusDefenseValue}`,
    ``,
    `━━━━━━━━━━━━━━━━━━`,
    `<i>💡 ${dict.startCommand.guideTip}</i>`,
  ].join('\n');
}

export function getStartKeyboard(
  dict: TranslationDict
): Array<Array<{ text: string; callback_data: string }>> {
  return [
    [{ text: dict.startCommand.btnOpenMenu, callback_data: 'm:main' }],
    [
      { text: dict.startCommand.btnGuide || '📖 使用指南', callback_data: 'm:guide' },
      { text: dict.dashboard.btnLang, callback_data: 'm:lang' },
    ],
  ];
}

// ======================== Detailed Usage Guide ========================

export function renderUsageGuideHtml(dict: TranslationDict): string {
  const guide = dict.usageGuide || {
    title: '📖 <b>【 cf-mail2tg-aibot 使用指南 】</b>',
    subtitle: '网关基础功能与配置说明：',
    principlesTitle: '⚙️ <b>1. 工作流程</b>',
    principlesContent:
      '• <b>邮件接收</b>: 域名邮箱接收来信，由 Worker 脚本进行过滤与结构化解析。\n' +
      '• <b>基础防护</b>: 拦截超大邮件 (默认 5MB) 与危险格式附件，防止垃圾邮件冲击。\n' +
      '• <b>双轨投递</b>: 提取正文文本与验证码推送至 Telegram，同时原样转发至备份邮箱。',
    tagsTitle: '🏷️ <b>2. 邮件分类与验证码</b>',
    tagsContent:
      '• <b>意图类型</b>: <code>验证</code> · <code>营销</code> · <code>告警</code> · <code>账单</code> · <code>业务</code> · <code>通知</code>\n' +
      '• <b>验证码提取</b>: 识别到登录与注册验证码时置顶显示，支持直接点击复制。\n' +
      '• <b>安全校验</b>: 校验发件人 SPF / DKIM 签名状态以标识发件来源可信度。',
    antiSpamTitle: '🛡️ <b>3. 垃圾拦截与静默推送</b>',
    antiSpamContent:
      '• <b>规则过滤</b>: 识别含退订标头 (RFC 8058) 或命中拦截词库的邮件，自动归为营销分类。\n' +
      '• <b>静默通知</b>: 营销邮件默认开启静音推送，且不触发 AI 模型调用以节约算力。\n' +
      '• <b>词库匹配</b>: 根据系统语言自动匹配词库，支持使用 <code>/addkeywords</code> 自行扩充。',
    routesTitle: '📂 <b>4. 前缀路由与别名</b>',
    routesContent:
      '• <b>前缀分流</b>: 根据收信前缀归类业务画像（如 <code>support@</code> 归为客服，<code>admin@</code> 归为个人）。\n' +
      '• <b>邮箱别名</b>: 开启后转发时自动追加 <code>+tag</code> 别名（如 <code>user+support@gmail.com</code>），便于在邮箱内分类归档。',
    commandsTitle: '⚡ <b>5. 常用指令速查</b>',
    commandsContent:
      '• <code>/start</code> - 查看运行状态与快捷入口\n' +
      '• <code>/menu</code> - 打开设置面板 (⚙️ 设置)\n' +
      '• <code>/guide</code> - 查看本使用指南\n' +
      '• <code>/routes</code> - 管理前缀分流规则与自定义标签\n' +
      '• <code>/keywords</code> - 查看与维护拦截词库\n' +
      '• <code>/ai</code> - 切换 AI 模型厂商与版本\n' +
      '• <code>/lang</code> - 切换系统语言',
    footerTip: '轻触消息下方按键即可快捷操作，无需手动输入指令。',
    btnBackStart: '🔙 返回总览',
    btnBackDashboard: '⚙️ 设置',
    btnViewDocs: '🌐 查看 GitHub 详细文档',
  };

  return [
    guide.title,
    `━━━━━━━━━━━━━━━━━━`,
    guide.subtitle,
    ``,
    guide.principlesTitle,
    guide.principlesContent,
    ``,
    guide.tagsTitle,
    guide.tagsContent,
    ``,
    guide.antiSpamTitle,
    guide.antiSpamContent,
    ``,
    guide.routesTitle,
    guide.routesContent,
    ``,
    guide.commandsTitle,
    guide.commandsContent,
    ``,
    `━━━━━━━━━━━━━━━━━━`,
    `<i>💡 ${guide.footerTip}</i>`,
  ].join('\n');
}

export function getUsageGuideKeyboard(
  dict: TranslationDict
): Array<Array<{ text: string; callback_data?: string; url?: string }>> {
  return [
    [
      {
        text: dict.usageGuide?.btnViewDocs || '🌐 查看 GitHub 详细文档',
        url: 'https://github.com/Sacilave/cf-mail2tg-aibot#readme',
      },
    ],
    [
      { text: dict.usageGuide?.btnBackStart || '🔙 返回总览', callback_data: 'm:start' },
      { text: dict.usageGuide?.btnBackDashboard || dict.startCommand.btnOpenMenu, callback_data: 'm:main' },
    ],
  ];
}

// ======================== Email Reply Presentation Layer ========================

export function getEmailReplyKeyboard(
  dict: TranslationDict,
  replyId: string
): Array<Array<{ text: string; callback_data?: string }>> {
  return [
    [
      {
        text: dict.emailCard?.btnReply || '↩️ 回复邮件',
        callback_data: `rep:${replyId}`,
      },
      {
        text: '🤖 AI 总结',
        callback_data: `ai:sum:${replyId}`,
      },
    ],
    [
      {
        text: '🌐 AI 翻译',
        callback_data: `ai:tr:${replyId}`,
      },
      {
        text: '📋 复制正文',
        callback_data: `act:copy:${replyId}`,
      },
    ],
    [
      {
        text: '📖 查看完整原文',
        callback_data: `act:view:${replyId}`,
      },
    ],
  ];
}

export function renderReplyPromptCard(options: {
  dict: TranslationDict;
  fromRoute: string;
  targetSender: string;
  subject: string;
}): string {
  const { dict, fromRoute, targetSender, subject } = options;
  const replyTitle = dict.replyCard?.promptTitle || '✉️ <b>【 准备回复邮件 】</b>';
  const labelSender = dict.replyCard?.labelFrom || '发件身份';
  const labelRecipient = dict.replyCard?.labelTo || '回复对象';
  const labelSubject = dict.replyCard?.labelSubject || '邮件主题';
  const inputPrompt = dict.replyCard?.inputPrompt || '💬 <i>请直接在输入框发送您想要回复的正文内容：</i>';
  const cancelTip = dict.replyCard?.cancelTip || '<i>（发送 /cancel 或点击下方按钮可随时取消）</i>';

  return [
    replyTitle,
    `━━━━━━━━━━━━━━━━━━`,
    `• <b>${labelSender}:</b> <code>${escapeHtml(fromRoute)}</code>`,
    `• <b>${labelRecipient}:</b> <code>${escapeHtml(targetSender)}</code>`,
    `• <b>${labelSubject}:</b> <code>${escapeHtml(formatReplySubject(subject))}</code>`,
    ``,
    inputPrompt,
    cancelTip,
  ].join('\n');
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
  const successTitle = dict.replyCard?.successTitle || '✅ <b>【 邮件回复已投递 】</b>';
  const labelSender = dict.replyCard?.labelFrom || '发件身份';
  const labelRecipient = dict.replyCard?.labelTo || '收件地址';
  const labelSubject = dict.replyCard?.labelSubject || '邮件主题';
  const labelCert = dict.replyCard?.labelCert || '发信凭证';
  const labelSummary = dict.replyCard?.labelSummary || '回复内容摘要';
  const footerNote = dict.replyCard?.footerNote || '🚀 <i>已通过 Resend 安全通道极速送达对方收件箱。</i>';

  const preview = text.length > 300 ? `${text.slice(0, 300)}...` : text;

  return [
    successTitle,
    `━━━━━━━━━━━━━━━━━━`,
    `• <b>${labelSender}:</b> <code>${escapeHtml(fromRoute)}</code>`,
    `• <b>${labelRecipient}:</b> <code>${escapeHtml(targetSender)}</code>`,
    `• <b>${labelSubject}:</b> <b>${escapeHtml(formatReplySubject(subject))}</b>`,
    messageId ? `• <b>${labelCert}:</b> <code>${escapeHtml(messageId)}</code>` : '',
    ``,
    `📝 <b>${labelSummary}:</b>`,
    `<blockquote expandable>${escapeHtml(preview)}</blockquote>`,
    `━━━━━━━━━━━━━━━━━━`,
    footerNote,
  ].filter(Boolean).join('\n');
}


// ======================== Email Compose Presentation Layer ========================

export function getComposeSenderKeyboard(
  senders: string[],
  dict?: TranslationDict
): Array<Array<{ text: string; callback_data: string }>> {
  const rows: Array<Array<{ text: string; callback_data: string }>> = [];

  // Separate primary/core senders: first 2 available senders in Row 1
  const coreSenders = senders.slice(0, 2);
  const otherSenders = senders.slice(2);

  // Core senders row
  if (coreSenders.length > 0) {
    const coreRow: Array<{ text: string; callback_data: string }> = [];
    for (let idx = 0; idx < coreSenders.length; idx++) {
      const sender = coreSenders[idx];
      const emoji = idx === 0 ? '✉️' : '📬';
      coreRow.push({
        text: `${emoji} ${sender}`,
        callback_data: `comp:from:${sender}`.slice(0, 64),
      });
    }
    rows.push(coreRow);
  }

  // Other senders in chunks of 2
  for (let i = 0; i < otherSenders.length; i += 2) {
    const row = [
      {
        text: `📬 ${otherSenders[i]}`,
        callback_data: `comp:from:${otherSenders[i]}`.slice(0, 64),
      },
    ];
    if (i + 1 < otherSenders.length) {
      row.push({
        text: `📬 ${otherSenders[i + 1]}`,
        callback_data: `comp:from:${otherSenders[i + 1]}`.slice(0, 64),
      });
    }
    rows.push(row);
  }

  // Bottom action buttons
  rows.push([
    {
      text: dict?.composeCard?.btnCustomPrefix || '✍️ 自定义前缀',
      callback_data: 'comp:custom',
    },
    {
      text: dict?.composeCard?.btnCancel || dict?.dashboard?.btnCancel || '❌ 取消发信',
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
        text: dict?.composeCard?.btnConfirmSend || '🚀 确认立即发送',
        callback_data: 'comp:send',
      },
      {
        text: dict?.composeCard?.btnCancel || dict?.dashboard?.btnCancel || '❌ 放弃并取消',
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
        text: dict?.composeCard?.btnCancel || dict?.dashboard?.btnCancel || '❌ 取消发信',
        callback_data: 'm:cancel',
      },
    ],
  ];
}

export function renderComposeSenderPromptCard(dict: TranslationDict): string {
  const title = dict.composeCard?.selectSenderTitle || '✉️ <b>【 发起新邮件 · 请选择发信路由身份 】</b>';
  const prompt =
    dict.composeCard?.selectSenderPrompt ||
    '请选择本次发信所使用的专属路由身份：\n• <b>核心身份:</b> <code>service@example.com</code> 与 <code>support@example.com</code>\n• 亦可选择已配置的路由或点击自定义前缀输入任意地址。';

  return [
    title,
    `━━━━━━━━━━━━━━━━━━`,
    prompt,
    ``,
    `<i>💡 点击下方按钮直接选择：</i>`,
  ].join('\n');
}

export function renderComposeCustomPrefixPromptCard(options: {
  dict: TranslationDict;
  domain?: string;
}): string {
  const { dict, domain = 'example.com' } = options;
  const title = dict.composeCard?.customPrefixTitle || '✍️ <b>【 发送新邮件 · 输入自定义发信前缀 】</b>';
  return [
    title,
    `━━━━━━━━━━━━━━━━━━`,
    `🌐 <b>发信域名:</b> <code>@${escapeHtml(domain)}</code>`,
    ``,
    `💬 <i>请输入您希望使用的发信前缀（例如：hello 或 dev）：</i>`,
    `发件地址将自动组合为 <code>&lt;前缀&gt;@${escapeHtml(domain)}</code>。\n`,
    `<i>（发送 /cancel 或点击下方按钮可随时取消）</i>`,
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
      text: dict?.composeCard?.btnCancel || dict?.dashboard?.btnCancel || '❌ 放弃本次发信',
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
  const title = dict.composeCard?.stepToTitle || '✉️ <b>【 发送新邮件 (1/3) · 收件人 】</b>';
  const prompt = hasSuggestions
    ? '💡 <i>可直接点击下方按键秒选常用/历史联系人，或在输入框直接回复新收件人邮箱：</i>\n<i>（发送 /cancel 或点击下方按钮可随时取消）</i>'
    : (dict.composeCard?.stepToPrompt ||
        '💬 <i>请输入收件人的完整电子邮箱地址（例如：alice@example.com）：</i>\n<i>（发送 /cancel 或点击下方按钮可随时取消）</i>');
  return [
    title,
    `━━━━━━━━━━━━━━━━━━`,
    `• <b>发件身份:</b> <code>${escapeHtml(fromAddress)}</code>`,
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
  const title = dict.composeCard?.stepSubjectTitle || '✉️ <b>【 发送新邮件 (2/3) · 邮件主题 】</b>';
  return [
    title,
    `━━━━━━━━━━━━━━━━━━`,
    `• <b>发件身份:</b> <code>${escapeHtml(fromAddress)}</code>`,
    `• <b>收件地址:</b> <code>${escapeHtml(toAddress)}</code>`,
    ``,
    dict.composeCard?.stepSubjectPrompt ||
      '💬 <i>请输入邮件的主题 (Subject)：</i>\n<i>（发送 /cancel 或点击下方按钮可随时取消）</i>',
  ].join('\n');
}

export function renderComposeBodyPromptCard(options: {
  dict: TranslationDict;
  fromAddress: string;
  toAddress: string;
  subject: string;
}): string {
  const { dict, fromAddress, toAddress, subject } = options;
  const title = dict.composeCard?.stepBodyTitle || '✉️ <b>【 发送新邮件 (3/3) · 正文内容 】</b>';
  return [
    title,
    `━━━━━━━━━━━━━━━━━━`,
    `• <b>发件身份:</b> <code>${escapeHtml(fromAddress)}</code>`,
    `• <b>收件地址:</b> <code>${escapeHtml(toAddress)}</code>`,
    `• <b>邮件主题:</b> <b>${escapeHtml(subject)}</b>`,
    ``,
    dict.composeCard?.stepBodyPrompt ||
      '💬 <i>请直接输入邮件正文内容（支持多行文本）：</i>\n<i>（发送 /cancel 或点击下方按钮可随时取消）</i>',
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
  const title = dict.composeCard?.confirmTitle || '🚀 <b>【 发送邮件 · 最终核验确认 】</b>';
  const preview = body.length > 500 ? `${body.slice(0, 500)}...` : body;
  return [
    title,
    `━━━━━━━━━━━━━━━━━━`,
    `• <b>发件身份:</b> <code>${escapeHtml(fromAddress)}</code>`,
    `• <b>收件对象:</b> <code>${escapeHtml(toAddress)}</code>`,
    `• <b>邮件主题:</b> <b>${escapeHtml(subject)}</b>`,
    ``,
    `📝 <b>正文预览:</b>`,
    `<blockquote expandable>${escapeHtml(preview)}</blockquote>`,
    `━━━━━━━━━━━━━━━━━━`,
    dict.composeCard?.confirmPrompt || '⚠️ <i>请仔细核对以上信息无误后，点击下方按钮确认发送。</i>',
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
  const title = dict.composeCard?.successTitle || '✅ <b>【 邮件已成功投递 】</b>';
  const preview = body.length > 300 ? `${body.slice(0, 300)}...` : body;
  return [
    title,
    `━━━━━━━━━━━━━━━━━━`,
    `• <b>发件身份:</b> <code>${escapeHtml(fromAddress)}</code>`,
    `• <b>收件对象:</b> <code>${escapeHtml(toAddress)}</code>`,
    `• <b>邮件主题:</b> <b>${escapeHtml(subject)}</b>`,
    messageId ? `• <b>发信凭证:</b> <code>${escapeHtml(messageId)}</code>` : '',
    ``,
    `📝 <b>邮件摘要:</b>`,
    `<blockquote expandable>${escapeHtml(preview)}</blockquote>`,
    `━━━━━━━━━━━━━━━━━━`,
    `🚀 <i>已通过 Resend 安全通道极速送达目标邮箱。</i>`,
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
  const title = dict.composeCard?.errorTitle || '❌ <b>【 邮件发送失败 】</b>';
  return [
    title,
    `━━━━━━━━━━━━━━━━━━`,
    `• <b>发件身份:</b> <code>${escapeHtml(fromAddress)}</code>`,
    `• <b>收件对象:</b> <code>${escapeHtml(toAddress)}</code>`,
    `• <b>邮件主题:</b> <b>${escapeHtml(subject)}</b>`,
    `• <b>错误详情:</b> <code>${escapeHtml(error || '未知网络错误')}</code>`,
    ``,
    `💡 <i>请检查 Resend 控制台是否已完成发件域名解析验证，或发送 /setkey resend 检查发信密钥。</i>`,
  ].join('\n');
}

export function renderComposeNoApiKeyCard(options: { dict: TranslationDict }): string {
  return [
    `⚠️ <b>【 未配置 Resend 发信服务密钥 】</b>`,
    `━━━━━━━━━━━━━━━━━━`,
    `系统检测到您尚未配置 <code>RESEND_API_KEY</code>，暂时无法主动外发邮件。\n`,
    `💡 <b>配置指引:</b>`,
    `1. 前往 <a href="https://resend.com/api-keys">Resend 控制台</a> 获取发信 API Key；`,
    `2. 直接发送指令: <code>/setkey resend re_xxxxxx</code> 即可秒级热更新生效；`,
    `3. 或在 Cloudflare Workers 后台绑定 <code>RESEND_API_KEY</code> 环境变量。`,
  ].join('\n');
}


export function renderEmailSummaryCard(options: {
  dict: TranslationDict;
  subject: string;
  from: string;
  summary: string;
  provider?: string;
}): string {
  const { subject, from, summary, provider = 'AI' } = options;
  const safeSummary = formatTelegramSafeHtml(summary, 3000);
  return [
    `🤖 <b>【 AI 智能速读总结 】</b>`,
    `━━━━━━━━━━━━━━━━━━`,
    `📌 <b>主　题:</b> <b>${escapeHtml(subject)}</b>`,
    `👤 <b>发件人:</b> <code>${escapeHtml(from)}</code>`,
    `━━━━━━━━━━━━━━━━━━`,
    ``,
    safeSummary,
    ``,
    `━━━━━━━━━━━━━━━━━━`,
    `⚡ <i>由 ${escapeHtml(provider)} 大模型深度提炼（Humanizer 实用主义风格）</i>`,
  ].join('\n');
}

export function renderEmailTranslationCard(options: {
  dict: TranslationDict;
  subject: string;
  translatedSubject: string;
  translatedText: string;
  provider?: string;
}): string {
  const { subject, translatedSubject, translatedText, provider = 'AI' } = options;
  const maxBodyLen = 3400;
  const isTruncated = (translatedText || '').length > maxBodyLen;
  const safeText = isTruncated
    ? (translatedText || '').slice(0, maxBodyLen) + '\n\n...(全文过长，余下内容已分段推送)'
    : (translatedText || '');
  return [
    `🌐 <b>【 邮件全文精准翻译 】</b>`,
    `━━━━━━━━━━━━━━━━━━`,
    `📌 <b>原题:</b> <code>${escapeHtml(subject)}</code>`,
    `✨ <b>译题:</b> <b>${escapeHtml(translatedSubject || subject)}</b>`,
    `━━━━━━━━━━━━━━━━━━`,
    ``,
    `<blockquote>${escapeHtml(safeText)}</blockquote>`,
    ``,
    `━━━━━━━━━━━━━━━━━━`,
    `⚡ <i>由 ${escapeHtml(provider)} 大模型翻译（已自然去除机械翻译感）</i>`,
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
  const { subject, translatedSubject, translatedText = '', provider = 'AI' } = options;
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
        `🌐 <b>【 邮件全文精准翻译 (1/${total}) 】</b>`,
        `━━━━━━━━━━━━━━━━━━`,
        `📌 <b>原题:</b> <code>${escapeHtml(subject)}</code>`,
        `✨ <b>译题:</b> <b>${escapeHtml(translatedSubject || subject)}</b>`,
        `━━━━━━━━━━━━━━━━━━`,
        ``,
        `<blockquote>${escapeHtml(chunk)}</blockquote>`,
      ].join('\n');
    }
    const isLast = idx === total - 1;
    const lines = [
      `🌐 <b>【 邮件全文翻译 (${idx + 1}/${total}) 】</b>`,
      ``,
      `<blockquote>${escapeHtml(chunk)}</blockquote>`,
    ];
    if (isLast) {
      lines.push(
        ``,
        `━━━━━━━━━━━━━━━━━━`,
        `⚡ <i>由 ${escapeHtml(provider)} 大模型翻译（已自然去除机械翻译感）</i>`
      );
    }
    return lines.join('\n');
  });
}

export function renderFullEmailWebPage(meta: {
  subject: string;
  from: string;
  to: string;
  createdAt: number;
  bodyText?: string;
  bodyHtml?: string;
}): string {
  const safeSubject = escapeHtml(meta.subject || '(无主题)');
  const safeFrom = escapeHtml(meta.from);
  const safeTo = escapeHtml(meta.to);
  const timeStr = new Date(meta.createdAt).toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' });

  // Sanitize bodyHtml to neutralize active script execution, phishing redirects, and dangerous tags
  let safeHtmlBody = meta.bodyHtml || '';
  if (safeHtmlBody) {
    safeHtmlBody = safeHtmlBody
      // Remove all script blocks
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      // Remove meta refresh / redirect / base tags
      .replace(/<meta\b[^>]*>/gi, '')
      .replace(/<base\b[^>]*>/gi, '')
      // Remove iframes, objects, embeds
      .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
      .replace(/<iframe\b[^>]*>/gi, '')
      .replace(/<object\b[^<]*(?:(?!<\/object>)<[^<]*)*<\/object>/gi, '')
      .replace(/<object\b[^>]*>/gi, '')
      .replace(/<embed\b[^>]*>/gi, '')
      // Neutralize javascript: URIs
      .replace(/\bhref\s*=\s*(['"]?)\s*javascript:[^'">\s]*/gi, 'href=$1#')
      // Neutralize all inline event handlers (on* with double quotes, single quotes, or unquoted)
      .replace(/\son\w+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');
  }

  const contentBlock = safeHtmlBody
    ? safeHtmlBody
    : `<div class="pre-text">${escapeHtml(meta.bodyText || '(邮件无正文内容)')}</div>`;

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${safeSubject} - 完整邮件原文</title>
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
    /* 邮件自带的颜色/背景一律归一为深色主题，保证可读 */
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
      <i class="dot"></i><span><b>端到端安全视图</b> · 零公网暴露 · 本地离线沙箱运行 · 外部追踪已被 CSP 拦截</span>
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
        <div class="chip"><span>收件人</span>${safeTo}</div>
      </div>
    </div>
    <div class="body-wrap"><div class="body-container">
      ${contentBlock}
    </div></div>
    <div class="footer">
      <span>cf-mail2tg-aibot · 端到端安全视图 · Telegram 加密受控直传</span>
      <button class="copy-btn" onclick="var b=this;navigator.clipboard.writeText(document.querySelector('.body-container').innerText).then(function(){b.textContent='已复制 ✓';setTimeout(function(){b.textContent='复制全文文本'},1800)})">复制全文文本</button>
    </div>
  </div>
</body>
</html>`;
}
