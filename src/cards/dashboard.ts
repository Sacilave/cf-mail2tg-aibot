/**
 * =============================================================================
 * Module: src/cards/dashboard.ts
 * Description: Interactive dashboard, AI settings, routes/tags/keywords/forward
 *              menus, start welcome card, and usage guide cards.
 * =============================================================================
 */

import { escapeHtml } from '../sanitizer';
import type { CustomRouteRule, OutboundSendMode } from '../types';
import { getTranslation, type TranslationDict } from '../i18n';
import { findProvider } from '../ai/providers';
import type { AiLimitsConfig } from '../ai/types';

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
      { text: dict.dashboard.btnNewEmail || dict.common?.btnNewEmail || '✉️ New Email', callback_data: 'comp:start' },
      { text: dict.dashboard.btnInbox || dict.inbox?.btnViewInbox || '📬 Inbox', callback_data: 'm:inbox' },
    ],
    [
      { text: dict.dashboard.btnRoutes, callback_data: 'm:routes' },
      { text: dict.dashboard.btnKeywords, callback_data: 'm:kw' },
    ],
    [
      { text: dict.dashboard.btnRefresh, callback_data: 'm:refresh' },
      { text: dict.dashboard.btnMoreSettings, callback_data: 'm:more' },
    ],
  ];
}

export function renderMoreSettingsHtml(dict: TranslationDict): string {
  return [
    dict.dashboard.moreSettingsTitle,
    `━━━━━━━━━━━━━━━━━━`,
    dict.dashboard.moreSettingsDesc,
  ].join('\n');
}

export function getMoreSettingsKeyboard(
  dict: TranslationDict,
  keyboardEnabled: boolean = true
): Array<Array<{ text: string; callback_data: string }>> {
  return [
    [
      { text: dict.dashboard.btnAi, callback_data: 'm:ai' },
      { text: dict.dashboard.btnForward, callback_data: 'm:fwd' },
    ],
    [
      { text: dict.dashboard.btnLang, callback_data: 'm:lang' },
      { text: dict.dashboard.btnExport || '📦 Export', callback_data: 'm:export' },
    ],
    [
      { text: dict.dashboard.btnSendMode || '📤 Send Mode', callback_data: 'm:sendmode' },
      {
        text: keyboardEnabled ? dict.dashboard.btnKeyboardOn : dict.dashboard.btnKeyboardOff,
        callback_data: 'm:kb_toggle',
      },
    ],
    [
      { text: dict.dashboard.btnSetup, callback_data: 'm:setup' },
      { text: dict.startCommand.btnGuide, callback_data: 'm:guide' },
    ],
    [
      { text: dict.dashboard.btnBackMain, callback_data: 'm:main' },
    ],
  ];
}

export function renderSendModeSettingsHtml(
  dict: TranslationDict,
  currentMode: OutboundSendMode,
  reminderSec: number = 25,
  countdownSec: number = 15
): string {
  const dash = dict.dashboard;
  const currentLabel =
    currentMode === 'auto_countdown'
      ? dash.sendModeAutoLabel(countdownSec)
      : dash.sendModeManualLabel(reminderSec);
  return [
    dash.sendModeTitle,
    `━━━━━━━━━━━━━━━━━━`,
    dash.sendModeDesc(currentLabel, reminderSec, countdownSec),
  ].join('\n');
}

export function getSendModeSettingsKeyboard(
  dict: TranslationDict,
  currentMode: OutboundSendMode,
  countdownSec: number = 15
): Array<Array<{ text: string; callback_data: string }>> {
  const dash = dict.dashboard;
  const manualText = `${dash.btnSendModeManual}${currentMode === 'manual' ? ' ✓' : ''}`;
  const autoText = `${dash.btnSendModeAuto(countdownSec)}${currentMode === 'auto_countdown' ? ' ✓' : ''}`;
  return [
    [{ text: manualText, callback_data: 'sm:set:manual' }],
    [{ text: autoText, callback_data: 'sm:set:auto_countdown' }],
    [{ text: dash.btnBackMore || dash.btnMoreSettings, callback_data: 'm:more' }],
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
      { text: dict.dashboard.btnAiLimits || '⚙️ AI Limits', callback_data: 'm:ailimits' },
    ],
    [
      { text: dict.dashboard.btnSetAiKey || dict.dashboard.btnSetKey, callback_data: 'ai:setkey' },
      { text: dict.dashboard.btnResetAiKey || '🔄 Clear Key', callback_data: 'ai:resetkey' },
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
  notice?: string,
  dict?: TranslationDict
): string {
  const d = dict || getTranslation('zh-CN');
  const am = d.aiMenu || getTranslation('zh-CN').aiMenu!;
  const srcLabel = (s?: 'kv' | 'env' | 'default') =>
    s === 'kv' ? am.limitsSourceCustom : s === 'env' ? am.limitsSourceEnv : am.limitsSourceDefault;
  const timeoutSec = Math.round(limits.timeoutMs / 1000);
  const lines = [
    am.limitsTitle,
    `━━━━━━━━━━━━━━━━━━`,
    `• ⏱️ <b>${am.limitsTimeoutLabel}:</b> <code>${am.limitsSecUnit(timeoutSec)}</code> <i>(${srcLabel(sources?.timeoutMs)})</i>`,
    `• 📏 <b>${am.limitsContextLabel}:</b> <code>${am.limitsCharUnit(limits.maxContextChars.toLocaleString('en-US'))}</code> <i>(${srcLabel(sources?.maxContextChars)})</i>`,
    `• 📤 <b>${am.limitsTokensLabel}:</b> <code>${limits.maxOutputTokens.toLocaleString('en-US')} tokens</code> <i>(${srcLabel(sources?.maxOutputTokens)})</i>`,
    `━━━━━━━━━━━━━━━━━━`,
  ];
  if (notice) {
    lines.push(notice, ``);
  }
  lines.push(am.limitsTip);
  return lines.join('\n');
}

export function getAiLimitsMenuKeyboard(
  dict: TranslationDict
): Array<Array<{ text: string; callback_data: string }>> {
  const am = dict.aiMenu || getTranslation(dict.langCode).aiMenu!;
  return [
    [
      { text: am.btnTimeout, callback_data: 'ailim:timeout' },
      { text: am.btnContext, callback_data: 'ailim:context' },
    ],
    [
      { text: am.btnTokens, callback_data: 'ailim:tokens' },
    ],
    [
      { text: am.btnMaxMode, callback_data: 'ailim:max' },
      { text: am.btnResetDefault, callback_data: 'ailim:reset' },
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
  const am = dict.aiMenu || getTranslation(dict.langCode).aiMenu!;
  const rows: Array<Array<{ text: string; callback_data: string }>> = [];

  if (field === 'timeout') {
    const presets = [
      { label: am.presetTimeoutLabel(30), val: 30000 },
      { label: am.presetTimeoutLabel(60), val: 60000 },
      { label: am.presetTimeoutLabel(120, true), val: 120000 },
      { label: am.presetTimeoutLabel(180), val: 180000 },
      { label: am.presetTimeoutLabel(300, false, 5), val: 300000 },
    ];
    for (let i = 0; i < presets.length; i += 2) {
      const pair = presets.slice(i, i + 2).map((p) => ({
        text: `${currentValue === p.val ? '✓ ' : ''}${p.label}`,
        callback_data: `ailim:set:timeout:${p.val}`,
      }));
      rows.push(pair);
    }
    rows.push([{ text: am.btnCustomTimeout, callback_data: 'ailim:custom:timeout' }]);
  } else if (field === 'context') {
    const presets = [
      { label: am.presetContextLabel('10,000'), val: 10000 },
      { label: am.presetContextLabel('30,000'), val: 30000 },
      { label: am.presetContextLabel('50,000', true), val: 50000 },
      { label: am.presetContextLabel('100,000'), val: 100000 },
      { label: am.presetContextLabel('200,000'), val: 200000 },
    ];
    for (let i = 0; i < presets.length; i += 2) {
      const pair = presets.slice(i, i + 2).map((p) => ({
        text: `${currentValue === p.val ? '✓ ' : ''}${p.label}`,
        callback_data: `ailim:set:context:${p.val}`,
      }));
      rows.push(pair);
    }
    rows.push([{ text: am.btnCustomContext, callback_data: 'ailim:custom:context' }]);
  } else {
    const presets = [
      { label: am.presetTokenLabel('2,048'), val: 2048 },
      { label: am.presetTokenLabel('4,096'), val: 4096 },
      { label: am.presetTokenLabel('8,192', true), val: 8192 },
      { label: am.presetTokenLabel('16,384'), val: 16384 },
      { label: am.presetTokenLabel('32,768'), val: 32768 },
    ];
    for (let i = 0; i < presets.length; i += 2) {
      const pair = presets.slice(i, i + 2).map((p) => ({
        text: `${currentValue === p.val ? '✓ ' : ''}${p.label}`,
        callback_data: `ailim:set:tokens:${p.val}`,
      }));
      rows.push(pair);
    }
    rows.push([{ text: am.btnCustomTokens, callback_data: 'ailim:custom:tokens' }]);
  }

  rows.push([
    { text: am.btnBackLimits, callback_data: 'm:ailimits' },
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
      { text: dict.dashboard.btnTags || '🏷️ Tags', callback_data: 'm:tags' },
    ],
    [
      { text: dict.senderProfile?.btnManageProfiles || '🪪 Sender Profiles', callback_data: 'sp:list' },
    ],
  ];

  if (customRules && customRules.length > 0) {
    for (const r of customRules) {
      const itemLabel = `${r.prefix} (${dict.emailCard.personaTags[r.tag] || r.tag})`;
      rows.push([
        {
          text: dict.dashboard.btnDeleteItem ? dict.dashboard.btnDeleteItem(itemLabel) : `🗑️ ${itemLabel}`,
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
      { text: `💎 ${dict.emailCard.personaTags['付费产品'] || '付费产品'}`, callback_data: 'ra:tag:付费产品' },
    ],
    [
      { text: `🆓 ${dict.emailCard.personaTags['免费产品'] || '免费产品'}`, callback_data: 'ra:tag:免费产品' },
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

  rows.push([{ text: dict.dashboard.btnAddCustomTag || '➕ Custom Tag', callback_data: 'ta:start' }]);
  rows.push([{ text: dict.dashboard.btnCancel, callback_data: 'm:routes' }]);
  return rows;
}

export function getTagsMenuKeyboard(
  dict: TranslationDict,
  customTags: string[] = []
): Array<Array<{ text: string; callback_data: string }>> {
  const rows: Array<Array<{ text: string; callback_data: string }>> = [
    [{ text: dict.dashboard.btnAddNewTag || '➕ Add Tag', callback_data: 'ta:start' }],
  ];

  if (customTags && customTags.length > 0) {
    for (const tag of customTags) {
      rows.push([
        {
          text: dict.dashboard.btnDeleteItem ? dict.dashboard.btnDeleteItem(tag) : `🗑️ ${tag}`,
          callback_data: `td:${tag}`.slice(0, 64),
        },
      ]);
    }
  }

  rows.push([{ text: dict.dashboard.btnBackRoutes, callback_data: 'm:routes' }]);
  return rows;
}

export function getKeywordsMenuKeyboard(
  dict: TranslationDict
): Array<Array<{ text: string; callback_data: string }>> {
  return [
    [
      { text: dict.dashboard.btnViewAllKw || '📋 View All', callback_data: 'kw:view' },
      { text: dict.dashboard.btnAddKw || '➕ Add Keywords', callback_data: 'kw:add_start' },
    ],
    [
      { text: dict.dashboard.btnResetDefaultKw || '🔄 Reset Defaults', callback_data: 'kw:reset_confirm' },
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
        text: aliasesActive
          ? (dict.dashboard.btnToggleAliasOff || '🔄 Disable Gmail Aliases (+tag)')
          : (dict.dashboard.btnToggleAliasOn || '🔄 Enable Gmail Aliases (+tag)'),
        callback_data: 'fwd:toggle_alias',
      },
    ],
    [
      { text: dict.dashboard.btnSetForward || '📬 Set Forward Email', callback_data: 'fwd:set_start' },
      { text: dict.dashboard.btnResetForward || '🗑️ Clear Forward Email', callback_data: 'fwd:reset_confirm' },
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
      { text: dict.startCommand.btnGuide, callback_data: 'm:guide' },
      { text: dict.dashboard.btnLang, callback_data: 'm:lang' },
    ],
  ];
}

// ======================== Detailed Usage Guide ========================

export type GuideCategory = 'read' | 'send' | 'routes' | 'spam' | 'ai' | 'all';

export function renderUsageGuideHtml(dict: TranslationDict): string {
  const guide = dict.usageGuide;
  const title = guide?.hubTitle || guide?.title || '📖 <b>Usage Guide</b>';
  const subtitle = guide?.hubSubtitle || guide?.commandsTitle || '';

  return [
    title,
    `━━━━━━━━━━━━━━━━━━`,
    subtitle,
  ].join('\n');
}

export function getUsageGuideKeyboard(
  dict: TranslationDict
): Array<Array<{ text: string; callback_data?: string; url?: string }>> {
  const g = dict.usageGuide;
  return [
    [
      {
        text: g?.btnTour || '🎮 Tour',
        callback_data: 'm:guide:tour:1',
      },
    ],
    [
      { text: g?.btnCatRead || '📬 Read', callback_data: 'm:guide:cat:read' },
      { text: g?.btnCatSend || '✉️ Send', callback_data: 'm:guide:cat:send' },
    ],
    [
      { text: g?.btnCatRoutes || '📂 Routes', callback_data: 'm:guide:cat:routes' },
      { text: g?.btnCatSpam || '🚫 Spam', callback_data: 'm:guide:cat:spam' },
    ],
    [
      { text: g?.btnCatAi || '🤖 AI', callback_data: 'm:guide:cat:ai' },
      { text: g?.btnCatAll || '📋 Overview', callback_data: 'm:guide:cat:all' },
    ],
    [
      {
        text: g?.btnViewDocs || '🌐 GitHub Docs',
        url: 'https://github.com/Sacilave/cf-mail2tg-aibot#readme',
      },
    ],
    [
      { text: g?.btnBackStart || dict.usageGuide.btnBackStart, callback_data: 'm:start' },
      { text: g?.btnBackDashboard || dict.startCommand.btnOpenMenu, callback_data: 'm:main' },
    ],
  ];
}

export function renderUsageGuideCategoryHtml(
  dict: TranslationDict,
  category: GuideCategory
): string {
  const g = dict.usageGuide;
  const map: Record<GuideCategory, string | undefined> = {
    read: g?.catRead,
    send: g?.catSend,
    routes: g?.catRoutes,
    spam: g?.catSpam,
    ai: g?.catAi,
    all: g?.catAll,
  };
  return map[category] || renderUsageGuideHtml(dict);
}

export function getUsageGuideCategoryKeyboard(
  dict: TranslationDict,
  category: GuideCategory
): Array<Array<{ text: string; callback_data?: string }>> {
  const g = dict.usageGuide;
  const rows: Array<Array<{ text: string; callback_data?: string }>> = [];
  if (category === 'send') {
    rows.push([
      { text: g?.btnTrySend || dict.dashboard.btnNewEmail || '✉️ Compose', callback_data: 'comp:start' },
    ]);
  } else if (category === 'all') {
    rows.push([
      { text: g?.btnTour || '🎮 Tour', callback_data: 'm:guide:tour:1' },
    ]);
  }
  rows.push([
    { text: g?.btnBackGuide || dict.startCommand.btnGuide, callback_data: 'm:guide' },
    { text: g?.btnBackDashboard || dict.startCommand.btnOpenMenu, callback_data: 'm:main' },
  ]);
  return rows;
}

export function renderUsageGuideTourHtml(
  dict: TranslationDict,
  step: number
): string {
  const g = dict.usageGuide;
  const steps: Record<number, string | undefined> = {
    1: g?.tour1,
    2: g?.tour2,
    3: g?.tour3,
    4: g?.tour4,
  };
  return steps[step] || g?.tour1 || renderUsageGuideHtml(dict);
}

export function getUsageGuideTourKeyboard(
  dict: TranslationDict,
  step: number
): Array<Array<{ text: string; callback_data?: string }>> {
  const g = dict.usageGuide;
  const rows: Array<Array<{ text: string; callback_data?: string }>> = [];

  if (step <= 1) {
    rows.push([
      { text: g?.btnNextStep || 'Next ➡️', callback_data: 'm:guide:tour:2' },
    ]);
  } else if (step === 2 || step === 3) {
    rows.push([
      { text: g?.btnPrevStep || '⬅️ Back', callback_data: `m:guide:tour:${step - 1}` },
      { text: g?.btnNextStep || 'Next ➡️', callback_data: `m:guide:tour:${step + 1}` },
    ]);
  } else {
    rows.push([
      { text: g?.btnTrySend || dict.dashboard.btnNewEmail || '✉️ Compose', callback_data: 'comp:start' },
    ]);
    rows.push([
      { text: g?.btnPrevStep || '⬅️ Back', callback_data: 'm:guide:tour:3' },
    ]);
  }

  rows.push([
    { text: g?.btnBackGuide || dict.startCommand.btnGuide, callback_data: 'm:guide' },
    { text: g?.btnBackDashboard || dict.startCommand.btnOpenMenu, callback_data: 'm:main' },
  ]);
  return rows;
}
