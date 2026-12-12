/**
 * =============================================================================
 * Comprehensive Product Showcase Generator (Bilingual for Telegram Screenshots)
 * Sends 21 anonymized, production-accurate Telegram cards & panels with real
 * inline keyboards so you can capture high-trust screenshots directly in TG.
 *
 * Usage:
 *   npx tsx scripts/send-showcase.ts [zh|en] [--no-labels]
 * =============================================================================
 */

import fs from 'node:fs';
import path from 'node:path';
import { ProxyAgent } from 'undici';
import {
  renderMasterDashboardHtml,
  getMasterMenuKeyboard,
  renderMoreSettingsHtml,
  getMoreSettingsKeyboard,
  getAiMenuKeyboard,
  renderAiLimitsCard,
  getAiLimitsMenuKeyboard,
  getRoutesMenuKeyboard,
} from '../src/cards/dashboard';
import {
  renderInboxListCardHtml,
  getInboxListKeyboard,
  renderInboxFilterPanelHtml,
  getInboxFilterPanelKeyboard,
  renderExportPanelHtml,
  getExportPanelKeyboard,
} from '../src/cards/archive';
import {
  renderEmailCardHtml,
  renderRateLimitCard,
} from '../src/cards/inbound';
import {
  getEmailReplyKeyboard,
  renderEmailSummaryCard,
  renderEmailTranslationCard,
} from '../src/cards/email-actions';
import {
  renderComposeSenderPromptCard,
  getComposeSenderKeyboard,
  renderComposeToPromptCard,
  getComposeToKeyboard,
  renderOutboundConfirmCard,
  getOutboundConfirmKeyboard,
  renderReplySuccessCard,
  renderSenderProfileDetailCard,
  getSenderProfileDetailKeyboard,
} from '../src/cards/outbound';
import { getTranslation } from '../src/i18n';
import type {
  AllowedTag,
  EmailArchiveRecord,
  EmailIntentTag,
  ExportFilterOptions,
  InboxSessionState,
  OutboundIncludePrefs,
  SenderProfile,
} from '../src/types';

function loadDevVars(): Record<string, string> {
  const env: Record<string, string> = {};
  const devVarsPath = path.resolve(process.cwd(), '.dev.vars');

  if (fs.existsSync(devVarsPath)) {
    const content = fs.readFileSync(devVarsPath, 'utf-8');
    for (const line of content.split('\n')) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx !== -1) {
        const key = trimmed.slice(0, eqIdx).trim();
        let val = trimmed.slice(eqIdx + 1).trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          val = val.slice(1, -1);
        }
        env[key] = val;
      }
    }
  }

  for (const [k, v] of Object.entries(process.env)) {
    if (v && !env[k]) env[k] = v;
  }
  return env;
}

type InlineKeyboard = Array<Array<{ text: string; callback_data?: string; url?: string }>>;

async function sendTgMessage(
  botToken: string,
  chatId: string,
  text: string,
  options?: {
    dispatcher?: any;
    isSilent?: boolean;
    inlineKeyboard?: InlineKeyboard;
  }
) {
  const payload: Record<string, unknown> = {
    chat_id: chatId,
    text,
    parse_mode: 'HTML',
    disable_web_page_preview: true,
    disable_notification: Boolean(options?.isSilent),
  };

  if (options?.inlineKeyboard && options.inlineKeyboard.length > 0) {
    payload.reply_markup = { inline_keyboard: options.inlineKeyboard };
  }

  const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    // @ts-ignore
    dispatcher: options?.dispatcher,
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Telegram API Error ${res.status}: ${err}`);
  }
}

interface ShowcaseItem {
  filename: string;
  desc: string;
  html: string;
  keyboard?: InlineKeyboard;
  isSilent?: boolean;
}

async function main() {
  const devVars = loadDevVars();
  const botToken = devVars.TELEGRAM_BOT_TOKEN?.trim();
  const adminChatId = devVars.TELEGRAM_ADMIN_CHAT_ID?.trim();

  const proxyUrl =
    devVars.HTTPS_PROXY || devVars.HTTP_PROXY || process.env.HTTPS_PROXY || process.env.HTTP_PROXY || '';

  let dispatcher: any = undefined;
  if (proxyUrl) {
    try {
      dispatcher = new ProxyAgent(proxyUrl);
    } catch {}
  }

  if (!botToken || !adminChatId) {
    console.error('❌ [Error] Missing TELEGRAM_BOT_TOKEN or TELEGRAM_ADMIN_CHAT_ID in .dev.vars');
    process.exit(1);
  }

  const args = process.argv.slice(2);
  const noLabels = args.includes('--no-labels');
  const langArg = (args.find((a) => !a.startsWith('--')) || 'zh').toLowerCase();
  const isZh = langArg.startsWith('zh') || langArg === 'cn';
  const targetLang = isZh ? 'zh-CN' : 'en-US';
  const dict = getTranslation(targetLang);

  // Strictly anonymized placeholder identities (never read personal emails from .dev.vars)
  const demoDomain = 'example.com';
  const baseBackup = 'backup-inbox@gmail.com';
  const now = Date.now();

  const sampleProfile: SenderProfile = {
    displayName: isZh ? 'Alex Chen · 独立开发者' : 'Alex Chen · Indie Dev',
    closing: isZh ? '此致\n敬礼' : 'Best regards,',
    signOffName: 'Alex Chen',
    titleOrOrg: isZh ? 'Founder @ Acme Cloud' : 'Founder @ Acme Cloud',
    contactInfo: 'https://example.com · @alex_dev',
    footerNote: isZh ? '由 cf-mail2tg-aibot 安全网关投递' : 'Sent via cf-mail2tg-aibot Gateway',
    greeting: isZh ? '您好，感谢来信！' : 'Hi there, thanks for reaching out!',
    replyTo: `support@${demoDomain}`,
    defaultBcc: `archive@${demoDomain}`,
  };

  const samplePrefs: OutboundIncludePrefs = {
    includeDisplayName: true,
    includeSignature: true,
    includeFooter: true,
    includeGreeting: true,
    includeReplyTo: true,
    includeBcc: false,
  };

  const inboxState: InboxSessionState = {
    direction: 'all',
    timePreset: '7d',
    marketing: 'all',
    auth: 'all',
    routes: ['business', 'billing'],
    intents: [],
    senderOrDomain: '',
    keyword: '',
    currentPage: 0,
    pageSize: 5,
  };

  const sampleArchiveRows: EmailArchiveRecord[] = [
    {
      id: 101,
      replyId: 'demo-reply-101',
      direction: 'inbound',
      fromAddr: 'chen.li@innovatetech.example',
      fromRaw: '李晨 <chen.li@innovatetech.example>',
      toAddr: `business@${demoDomain}`,
      routePrefix: 'business',
      routeTag: '商务',
      subject: isZh ? '关于企业级私有化部署与 SLA 合作咨询' : 'Enterprise Self-Hosting & SLA Inquiry',
      snippet: isZh
        ? '我们计划在 35 人工程团队内部引入该邮件网关，希望预约周四上午线上交流...'
        : 'Our 35-engineer team evaluated cf-mail2tg-aibot and would like to discuss enterprise SLA...',
      bodyText: '',
      intent: '工作',
      isMarketing: false,
      authStatus: 'pass',
      forwardSuccess: true,
      forwardedTo: 'backup-inbox+business@gmail.com',
      createdAt: now - 12 * 60 * 1000,
    },
    {
      id: 102,
      replyId: 'demo-reply-102',
      direction: 'outbound',
      fromAddr: `business@${demoDomain}`,
      fromRaw: `business@${demoDomain}`,
      toAddr: 'chen.li@innovatetech.example',
      routePrefix: 'business',
      routeTag: '商务',
      subject: isZh ? 'Re: 关于企业级私有化部署与 SLA 合作咨询' : 'Re: Enterprise Self-Hosting & SLA Inquiry',
      snippet: isZh
        ? '您好！感谢关注，附件已附上架构白皮书与私有化部署报价清单，周四上午 10:00 可以沟通。'
        : 'Hi! Thanks for reaching out. Attached is our deployment whitepaper. Thursday 10 AM works great.',
      bodyText: '',
      intent: '工作',
      isMarketing: false,
      authStatus: 'pass',
      forwardSuccess: true,
      forwardedTo: '',
      createdAt: now - 5 * 60 * 1000,
    },
    {
      id: 103,
      replyId: 'demo-reply-103',
      direction: 'inbound',
      fromAddr: 'invoices@stripe.example',
      fromRaw: 'Stripe <invoices@stripe.example>',
      toAddr: `billing@${demoDomain}`,
      routePrefix: 'billing',
      routeTag: '付费产品',
      subject: isZh ? '账单付款成功通知 #INV-2026-9812 ($249.00)' : 'Payment Receipt #INV-2026-9812 ($249.00)',
      snippet: isZh
        ? 'Cloudflare Workers Pro 年度订阅扣费成功，增值税电子发票已生成。'
        : 'Your annual Cloudflare Workers Pro subscription payment succeeded. Invoice PDF attached.',
      bodyText: '',
      intent: '账单',
      isMarketing: false,
      authStatus: 'pass',
      forwardSuccess: true,
      forwardedTo: 'backup-inbox+billing@gmail.com',
      createdAt: now - 95 * 60 * 1000,
    },
    {
      id: 104,
      replyId: 'demo-reply-104',
      direction: 'inbound',
      fromAddr: 'noreply@github.example',
      fromRaw: 'GitHub <noreply@github.example>',
      toAddr: `admin@${demoDomain}`,
      routePrefix: 'admin',
      routeTag: '个人',
      subject: isZh ? '【GitHub】请验证您的新设备登录请求' : '[GitHub] Please verify your new device login',
      snippet: isZh
        ? '本次安全验证码为 729406，10 分钟内有效。'
        : 'Your security verification code is 729406. Valid for 10 minutes.',
      bodyText: '',
      intent: '验证',
      isMarketing: false,
      authStatus: 'pass',
      forwardSuccess: true,
      forwardedTo: baseBackup,
      createdAt: now - 3 * 3600 * 1000,
    },
  ];

  const exportFilter: ExportFilterOptions = {
    timePreset: '30d',
    direction: 'all',
    routes: ['business', 'billing'],
    intents: ['工作', '账单'],
    marketing: 'non_marketing',
    auth: 'all',
    forwarded: 'all',
    senderOrDomain: '',
    keyword: '',
    format: 'csv',
    scope: 'full',
  };

  const items: ShowcaseItem[] = [
    // -------------------------------------------------------------------------
    // Group 1: 控制面板与系统配置
    // -------------------------------------------------------------------------
    {
      filename: 'gateway-home.png',
      desc: isZh ? '主控面板 (/start /status)' : 'Gateway Home Dashboard',
      html: renderMasterDashboardHtml({
        dict,
        provider: 'MiniMax',
        model: 'MiniMax-M2.5',
        keyConfigured: true,
        forwardEmail: baseBackup,
        gmailAliasesEnabled: true,
        customRulesCount: 6,
        keywordsCount: 18,
        langName: isZh ? '简体中文 (zh-CN)' : 'English (en-US)',
      }),
      keyboard: getMasterMenuKeyboard(dict),
    },
    {
      filename: 'settings-more.png',
      desc: isZh ? '更多设置与系统工具' : 'More Settings Panel',
      html: renderMoreSettingsHtml(dict),
      keyboard: getMoreSettingsKeyboard(dict, true),
    },
    {
      filename: 'ai-providers.png',
      desc: isZh ? '8 大 AI 引擎切换与模型管理' : 'AI Providers & Model Switcher',
      html: isZh
        ? `🤖 <b>【 AI 审信引擎与模型管理 】</b>\n━━━━━━━━━━━━━━━━━━\n• <b>当前引擎:</b> <b>MiniMax</b>\n• <b>当前模型:</b> <code>MiniMax-M2.5</code>\n• <b>密钥状态:</b> 🟢 已配置\n━━━━━━━━━━━━━━━━━━\n<i>💡 支持 Workers AI 零配置免费兜底，或切换 DeepSeek / Groq / OpenAI / Gemini / Claude / OpenRouter / MiniMax。</i>`
        : `🤖 <b>【 AI Engine & Model Management 】</b>\n━━━━━━━━━━━━━━━━━━\n• <b>Provider:</b> <b>MiniMax</b>\n• <b>Model:</b> <code>MiniMax-M2.5</code>\n• <b>API Key:</b> 🟢 Configured\n━━━━━━━━━━━━━━━━━━\n<i>💡 Use free Cloudflare Workers AI out-of-the-box, or switch to DeepSeek / Groq / OpenAI / Gemini / Claude / OpenRouter / MiniMax.</i>`,
      keyboard: getAiMenuKeyboard(dict, 'minimax', 'MiniMax-M2.5'),
    },
    {
      filename: 'ai-limits.png',
      desc: isZh ? 'AI 超时、上下文与 Token 熔断配额' : 'AI Limits & Quota Guardrails',
      html: renderAiLimitsCard(
        { timeoutMs: 15000, maxContextChars: 12000, maxOutputTokens: 1024 },
        { timeoutMs: 'kv', maxContextChars: 'kv', maxOutputTokens: 'default' },
        undefined,
        dict
      ),
      keyboard: getAiLimitsMenuKeyboard(dict),
    },
    {
      filename: 'routes-rules.png',
      desc: isZh ? '多前缀路由画像与规则管理' : 'Custom Prefix Routes & Personas',
      html: isZh
        ? `📂 <b>【 自定义邮箱前缀与路由画像 】</b>\n━━━━━━━━━━━━━━━━━━\n按接收前缀自动归类标签、触发 Gmail <code>+tag</code> 别名转发，并绑定专属发件人签名画像：\n\n• <code>business@</code> ➔ 💼 商务\n• <code>billing@</code> ➔ 💳 付费产品\n• <code>support@</code> ➔ 🛠️ 客服支持\n• <code>dev@</code> ➔ 💻 开发测试`
        : `📂 <b>【 Custom Prefix Routes & Personas 】</b>\n━━━━━━━━━━━━━━━━━━\nAuto-tag inbound emails by address prefix, route via Gmail <code>+tag</code> aliases, and bind sender profiles:\n\n• <code>business@</code> ➔ 💼 Business\n• <code>billing@</code> ➔ 💳 Billing\n• <code>support@</code> ➔ 🛠️ Support\n• <code>dev@</code> ➔ 💻 Dev`,
      keyboard: getRoutesMenuKeyboard(dict, [
        { prefix: 'business', tag: '商务' },
        { prefix: 'billing', tag: '付费产品' },
        { prefix: 'support', tag: '工作' },
        { prefix: 'dev', tag: '个人' },
      ]),
    },

    // -------------------------------------------------------------------------
    // Group 2: 历史邮件浏览、多维筛选与数据导出
    // -------------------------------------------------------------------------
    {
      filename: 'inbox-list.png',
      desc: isZh ? '收件箱历史邮件列表（入站+出站混合视图）' : 'Inbox History Browser',
      html: renderInboxListCardHtml({
        dict,
        state: inboxState,
        rows: sampleArchiveRows,
        totalCount: 42,
        dbReady: true,
      }),
      keyboard: getInboxListKeyboard({
        dict,
        state: inboxState,
        rows: sampleArchiveRows,
        hasMore: true,
      }),
    },
    {
      filename: 'inbox-filter.png',
      desc: isZh ? '历史邮件 7 维精细筛选面板' : 'Inbox Multi-Dimensional Filter Panel',
      html: renderInboxFilterPanelHtml({
        dict,
        state: {
          ...inboxState,
          intents: ['工作', '账单'],
          auth: 'pass',
          senderOrDomain: 'innovatetech.example',
          keyword: 'SLA',
        },
        totalCount: 8,
      }),
      keyboard: getInboxFilterPanelKeyboard(
        dict,
        {
          ...inboxState,
          intents: ['工作', '账单'],
          auth: 'pass',
          senderOrDomain: 'innovatetech.example',
          keyword: 'SLA',
        },
        8
      ),
    },
    {
      filename: 'export-panel.png',
      desc: isZh ? '数据导出向导 (/export)' : 'Data Export Wizard (/export)',
      html: renderExportPanelHtml({
        dict,
        filter: exportFilter,
        stats: { totalCount: 128, estimatedBytes: 425984 },
        dbReady: true,
        securityReady: true,
      }),
      keyboard: getExportPanelKeyboard(
        exportFilter,
        { totalCount: 128, estimatedBytes: 425984 },
        dict
      ),
    },

    // -------------------------------------------------------------------------
    // Group 3: 入站邮件通知、6 合 1 交互与安全风控
    // -------------------------------------------------------------------------
    {
      filename: 'email-verification.png',
      desc: isZh ? '🔐 验证码置顶与一键复制 + 6 合 1 按钮' : 'Verification Code Pinned + 6-in-1 Actions',
      html: renderEmailCardHtml({
        dict,
        intentTag: '验证',
        targetName: 'admin',
        extractedCode: '729406',
        routeTag: '个人' as AllowedTag,
        targetDomain: demoDomain,
        to: `admin@${demoDomain}`,
        from: 'GitHub Security <noreply@github.example>',
        cleanReplyEmail: 'noreply@github.example',
        authBadge: isZh
          ? '🛡️ <b>鉴真:</b> <code>SPF 通过 · DKIM 官方签名有效 (来源可信)</code>'
          : '🛡️ <b>Auth:</b> <code>SPF PASS · DKIM Valid (Verified Origin)</code>',
        aiBadge: isZh
          ? '🤖 <b>AI 研判:</b> <code>MiniMax: 动态验证码 (重要·强提醒)</code>'
          : '🤖 <b>AI Verdict:</b> <code>MiniMax: Security OTP (High Priority)</code>',
        subject: isZh ? '【GitHub】请验证您的新设备登录请求' : '[GitHub] Please verify your new device login',
        snippet: isZh
          ? '开发者你好：\n\n系统检测到您的账户正在尝试从新设备（东京，日本）登录。\n\n本次安全验证码为: 729406\n该验证码将在 10 分钟后失效。如非本人操作，请立即前往安全中心修改密码。'
          : 'Hi Developer,\n\nA sign-in attempt requires further verification from a new device (Tokyo, JP).\n\nVerification code: 729406\nThis code expires in 10 minutes.',
        forwardSuccess: true,
        baseForwardTarget: baseBackup,
        actualForwardedTo: baseBackup,
        forwardError: null,
      }),
      keyboard: getEmailReplyKeyboard(dict, 'demo-otp-1'),
    },
    {
      filename: 'email-business.png',
      desc: isZh ? '💼 商务合作来信（Gmail 别名路由 + 6 合 1 按钮）' : 'Business Inquiry with Gmail Alias Routing',
      html: renderEmailCardHtml({
        dict,
        intentTag: '工作',
        targetName: 'business',
        routeTag: '商务' as AllowedTag,
        targetDomain: demoDomain,
        to: `business@${demoDomain}`,
        from: '李晨 <chen.li@innovatetech.example>',
        cleanReplyEmail: 'chen.li@innovatetech.example',
        authBadge: isZh
          ? '🛡️ <b>鉴真:</b> <code>SPF 通过 · DKIM 签名有效 (企业域名可信)</code>'
          : '🛡️ <b>Auth:</b> <code>SPF PASS · DKIM Valid (Trusted Domain)</code>',
        aiBadge: isZh
          ? '🤖 <b>AI 研判:</b> <code>MiniMax: 商业合作洽谈 (高优先级来信)</code>'
          : '🤖 <b>AI Verdict:</b> <code>MiniMax: Business Partnership (High Priority)</code>',
        subject: isZh
          ? '关于 cf-mail2tg-aibot 企业级授权与私有化部署咨询'
          : 'Enterprise Licensing & Private Deployment Inquiry',
        snippet: isZh
          ? '您好！我是创智科技基础架构负责人。我们在边缘集群环境中测试了贵团队开源的 cf-mail2tg-aibot 邮件网关，计划在 35 人工程团队内部引入，希望了解企业多租户路由与 SLA 支持方案。周四上午方便线上沟通 15 分钟吗？'
          : 'Hi! I lead Infrastructure at InnovateTech. Our 35-engineer team tested cf-mail2tg-aibot and plans to adopt it internally. Could we schedule a 15-min call on Thursday morning to discuss enterprise SLA?',
        forwardSuccess: true,
        baseForwardTarget: baseBackup,
        actualForwardedTo: 'backup-inbox+business@gmail.com',
        forwardError: null,
      }),
      keyboard: getEmailReplyKeyboard(dict, 'demo-biz-2'),
    },
    {
      filename: 'email-billing.png',
      desc: isZh ? '💰 财务账单与附件摘要' : 'Billing Invoice & Attachment Summary',
      html: renderEmailCardHtml({
        dict,
        intentTag: '账单',
        targetName: 'billing',
        routeTag: '付费产品' as AllowedTag,
        targetDomain: demoDomain,
        to: `billing@${demoDomain}`,
        from: 'Stripe Billing <invoices@stripe.example>',
        cleanReplyEmail: 'invoices@stripe.example',
        authBadge: isZh
          ? '🛡️ <b>鉴真:</b> <code>SPF 通过 · DKIM 官方签名有效</code>'
          : '🛡️ <b>Auth:</b> <code>SPF PASS · DKIM Valid</code>',
        aiBadge: isZh
          ? '🤖 <b>AI 研判:</b> <code>MiniMax: 财务扣费凭单 (发票入账)</code>'
          : '🤖 <b>AI Verdict:</b> <code>MiniMax: Billing Receipt (Invoice)</code>',
        subject: isZh
          ? '账单付款成功通知 #INV-2026-9812 ($249.00 USD)'
          : 'Payment Receipt #INV-2026-9812 ($249.00 USD)',
        snippet: isZh
          ? '账单编号: #INV-2026-9812\n付款金额: $249.00 USD\n支付方式: Visa 尾号 4921\n服务项目: Edge Workers Pro 年度订阅\n\n电子发票已附于本邮件中。'
          : 'Invoice: #INV-2026-9812\nAmount Paid: $249.00 USD\nCard: Visa ending in 4921\nItem: Edge Workers Pro Annual Plan\n\nYour PDF invoice is attached.',
        attachmentsSummary: 'invoice-INV-2026-9812.pdf (84 KB)',
        forwardSuccess: true,
        baseForwardTarget: baseBackup,
        actualForwardedTo: 'backup-inbox+billing@gmail.com',
        forwardError: null,
      }),
      keyboard: getEmailReplyKeyboard(dict, 'demo-bill-3'),
    },
    {
      filename: 'email-security-alert.png',
      desc: isZh ? '🚨 仿冒发件人鉴真与钓鱼拦截' : 'Spoof Detection & Phishing Alert',
      html: renderEmailCardHtml({
        dict,
        intentTag: '告警',
        targetName: 'security',
        routeTag: '通用' as AllowedTag,
        targetDomain: demoDomain,
        to: `security@${demoDomain}`,
        from: 'Security Center <notice@fake-auth-portal.example>',
        cleanReplyEmail: 'notice@fake-auth-portal.example',
        authBadge: isZh
          ? '🚨 <b>鉴真:</b> <code>SPF/DKIM 校验不合格 (高危仿冒发件人·来源未经验证)</code>'
          : '🚨 <b>Auth:</b> <code>SPF/DKIM FAILED (High Risk Spoofed Sender)</code>',
        aiBadge: isZh
          ? '🤖 <b>AI 研判:</b> <code>MiniMax: 钓鱼仿冒告警 (检测到可疑跳转链接)</code>'
          : '🤖 <b>AI Verdict:</b> <code>MiniMax: Phishing Attempt (Suspicious URL)</code>',
        subject: isZh
          ? '【紧急】您的域名解析凭据存在异常，请立即解除冻结'
          : '[URGENT] Domain DNS Credentials Suspended — Verify Now',
        snippet: isZh
          ? '警告：检测到异常登录，请在 2 小时内点击链接完成校验，否则将暂停当前域名的 NS 解析服务。\n\n[已标记可疑链接: http://fake-auth-portal.example/login?token=demo]'
          : 'Warning: Unauthorized access detected. Verify within 2 hours or your NS records will be suspended.\n\n[Flagged URL: http://fake-auth-portal.example/login?token=demo]',
        forwardSuccess: true,
        baseForwardTarget: baseBackup,
        actualForwardedTo: baseBackup,
        forwardError: null,
      }),
      keyboard: getEmailReplyKeyboard(dict, 'demo-sec-4'),
    },
    {
      filename: 'email-marketing-muted.png',
      desc: isZh ? '📢 营销推广降噪（关键词短路免调 AI · 静默推送）' : 'Marketing Noise Suppression (AI Bypassed & Muted)',
      html: renderEmailCardHtml({
        dict,
        intentTag: '营销',
        targetName: 'newsletter',
        routeTag: '通用' as AllowedTag,
        targetDomain: demoDomain,
        to: `newsletter@${demoDomain}`,
        from: 'Cloud Weekly <promo@cloud-weekly.example>',
        cleanReplyEmail: 'promo@cloud-weekly.example',
        authBadge: isZh
          ? '🛡️ <b>鉴真:</b> <code>SPF 通过 · DKIM 签名有效</code>'
          : '🛡️ <b>Auth:</b> <code>SPF PASS · DKIM Valid</code>',
        aiBadge: isZh
          ? '🏷️ <b>规则命中:</b> <code>关键词匹配 [限时特惠, 3折] (短路免调AI·静默推送)</code>'
          : '🏷️ <b>Rule Matched:</b> <code>Keyword [70% off, promo] (AI Bypassed · Muted)</code>',
        subject: isZh
          ? '限时特惠：开发者工具年度大促，云额度低至 3 折！'
          : 'Flash Sale: 70% Off Developer Toolkits & Cloud Credits!',
        snippet: isZh
          ? '精选超过 50 款开发工具与边缘算力包，本周日 24:00 截止，使用优惠码 DEV2026 立享折上折。'
          : 'Unlock 50+ developer tools and edge credits at 70% off. Offer ends Sunday midnight with code DEV2026.',
        forwardSuccess: true,
        baseForwardTarget: baseBackup,
        actualForwardedTo: baseBackup,
        forwardError: null,
      }),
      keyboard: getEmailReplyKeyboard(dict, 'demo-mkt-5'),
      isSilent: true,
    },
    {
      filename: 'action-ai-summary.png',
      desc: isZh ? '🤖 点击 [AI 总结] 后的高信息密度提炼卡片' : 'AI Summary Action Card',
      html: renderEmailSummaryCard({
        dict,
        subject: isZh
          ? '关于 cf-mail2tg-aibot 企业级授权与私有化部署咨询'
          : 'Enterprise Licensing & Private Deployment Inquiry',
        from: '李晨 <chen.li@innovatetech.example>',
        provider: 'MiniMax-M2.5',
        summary: isZh
          ? [
              '📌 <b>核心诉求：</b>创智科技（35 人工程团队）拟引入企业级私有化部署方案。',
              '🔹 <b>关注重点：</b>多租户路由、Webhook 告警扩展、本地 Ollama/vLLM 私有模型对接、SLA 支持。',
              '✅ <b>待办行动：</b>确认周四上午 15 分钟线上会议时间并发送报价清单。',
            ].join('\n\n')
          : [
              '📌 <b>Key Intent:</b> InnovateTech (35-engineer team) wants to adopt cf-mail2tg-aibot for internal deployment.',
              '🔹 <b>Requirements:</b> Multi-tenant routing, custom webhooks, local Ollama/vLLM integration, and enterprise SLA.',
              '✅ <b>Action Item:</b> Confirm availability for a 15-min call on Thursday morning.',
            ].join('\n\n'),
      }),
    },
    {
      filename: 'action-ai-translate.png',
      desc: isZh ? '🌐 点击 [AI 翻译] 后的双语对照译文卡片' : 'AI Translation Action Card',
      html: renderEmailTranslationCard({
        dict,
        subject: 'Enterprise Licensing & Private Deployment Inquiry',
        translatedSubject: isZh
          ? '企业级授权与私有化部署咨询'
          : 'Enterprise Licensing & Private Deployment Inquiry',
        provider: 'MiniMax-M2.5',
        translatedText: isZh
          ? '您好！我是创智科技的基础设施负责人。\n\n我们的 35 人工程团队在边缘集群环境中完整评估了贵团队开源的 cf-mail2tg-aibot 邮件网关，对其 0.2ms 频控与双轨保底转发架构印象深刻。\n\n我们希望进一步了解多租户路由、私有大模型对接以及企业 SLA 支持方案，不知周四上午是否方便安排一次 15 分钟的线上交流？'
          : 'Hello! I am the Infrastructure Lead at InnovateTech.\n\nOur 35-engineer team evaluated cf-mail2tg-aibot in our edge cluster and was impressed by its 0.2ms rate limiter and zero-drop dual-track forwarding.\n\nCould we schedule a 15-minute call this Thursday morning to discuss multi-tenant routing, private LLM integration, and enterprise SLA?',
      }),
    },
    {
      filename: 'defense-rate-limit.png',
      desc: isZh ? '🛡️ 高频发件人 0.2ms 频控熔断告警' : '0.2ms Rate-Limit Circuit Breaker Alert',
      html: renderRateLimitCard({
        dict,
        routeTag: '通用',
        targetDomain: demoDomain,
        from: 'bot-flood@spammer.example',
        cleanReplyEmail: 'bot-flood@spammer.example',
        to: `contact@${demoDomain}`,
        reason: isZh ? '60 秒内连续触发 12 次投递（超出阈值 5 次/分）' : '12 emails in 60s (exceeded 5/min threshold)',
        forwardSuccess: true,
        baseForwardTarget: baseBackup,
        actualForwardedTo: baseBackup,
        forwardError: null,
      }),
    },

    // -------------------------------------------------------------------------
    // Group 4: 主动发信、回复闭环与发件人画像
    // -------------------------------------------------------------------------
    {
      filename: 'compose-sender.png',
      desc: isZh ? '✉️ 主动发信 · 第 0 步选择发件身份' : 'Outbound Compose Step 0: Sender Selection',
      html: renderComposeSenderPromptCard(dict),
      keyboard: getComposeSenderKeyboard(
        [`admin@${demoDomain}`, `business@${demoDomain}`, `billing@${demoDomain}`, `support@${demoDomain}`],
        dict,
        {
          admin: 'Alex',
          business: isZh ? '商务合作' : 'Business',
          billing: isZh ? '财务结算' : 'Billing',
          support: 'Support',
        }
      ),
    },
    {
      filename: 'compose-recipient.png',
      desc: isZh ? '👤 主动发信 · 第 1 步智能收件人快捷候选' : 'Outbound Compose Step 1: Quick-Pick Recipients',
      html: renderComposeToPromptCard({
        dict,
        fromAddress: `business@${demoDomain}`,
        hasSuggestions: true,
      }),
      keyboard: getComposeToKeyboard(dict, [
        { address: 'chen.li@innovatetech.example', label: '⭐ chen.li@innovatetech.example' },
        { address: 'partner@acme-cloud.example', label: '📥 partner@acme-cloud.example' },
        { address: 'finance@stripe.example', label: '📤 finance@stripe.example' },
      ]),
    },
    {
      filename: 'compose-confirm.png',
      desc: isZh ? '🚀 发信最终核验卡片（含附件与签名开关）' : 'Outbound Final Confirmation Card',
      html: renderOutboundConfirmCard({
        mode: 'compose',
        dict,
        fromAddress: `business@${demoDomain}`,
        toAddress: 'chen.li@innovatetech.example',
        subject: isZh ? 'Re: 企业级私有化部署架构白皮书与报价清单' : 'Enterprise Deployment Whitepaper & SLA Proposal',
        body: isZh
          ? '李晨您好：\n\n随信附上最新的私有化部署架构白皮书（含 Ollama/vLLM 对接示例）及企业版 SLA 服务清单。\n\n周四上午 10:00 腾讯会议见，如有任何提前需要确认的技术细节，欢迎随时回复本邮件。'
          : 'Hi Chen,\n\nAttached is our latest self-hosting architecture whitepaper (including Ollama/vLLM examples) and enterprise SLA schedule.\n\nLooking forward to our call on Thursday at 10:00 AM.',
        profile: sampleProfile,
        prefs: samplePrefs,
        attachmentCount: 2,
        attachmentBytes: 1482752,
        attachmentNames: ['Architecture-Whitepaper-2026.pdf', 'Enterprise-SLA-Pricing.xlsx'],
      }),
      keyboard: getOutboundConfirmKeyboard({
        mode: 'compose',
        dict,
        profile: sampleProfile,
        prefs: samplePrefs,
        sidTag: 'demo-sid-01',
        attachmentCount: 2,
      }),
    },
    {
      filename: 'reply-sent.png',
      desc: isZh ? '✅ RFC 5322 线程回复成功回执' : 'RFC 5322 Threaded Reply Sent Card',
      html: renderReplySuccessCard({
        dict,
        fromRoute: `business@${demoDomain}`,
        targetSender: 'chen.li@innovatetech.example',
        subject: isZh ? '关于企业级私有化部署与 SLA 合作咨询' : 'Enterprise Self-Hosting & SLA Inquiry',
        text: isZh
          ? '您好！感谢关注，周四上午 10:00 可以安排 15 分钟线上会议，会议链接已一并附上。'
          : 'Hi! Thanks for reaching out. Thursday at 10:00 AM works great for a 15-minute call.',
        messageId: 're_demo_9a8f7c6b5e4d3a21',
      }),
    },
    {
      filename: 'sender-profile.png',
      desc: isZh ? '🪪 发件人画像与个性签名配置' : 'Sender Profile & Signature Card',
      html: renderSenderProfileDetailCard(dict, `business@${demoDomain}`, sampleProfile, 'custom'),
      keyboard: getSenderProfileDetailKeyboard(dict),
    },
  ];

  console.log(`\n========================================================`);
  console.log(`🚀 Comprehensive Showcase Generator (${isZh ? '简体中文' : 'English'})`);
  console.log(`   Target Chat ID: ${adminChatId}`);
  console.log(`   Total Cards:    ${items.length}`);
  console.log(`   Labels Mode:    ${noLabels ? 'OFF' : 'ON'}`);
  console.log(`========================================================\n`);

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const num = String(i + 1).padStart(2, '0');
    console.log(`[${num}/${items.length}] Sending ${item.filename} — ${item.desc}`);

    try {
      if (!noLabels) {
        await sendTgMessage(
          botToken,
          adminChatId,
          `📸 <b>[${num}/${items.length}]</b> <code>${item.filename}</code>\n<i>${item.desc}</i>`,
          { dispatcher, isSilent: true }
        );
        await new Promise((r) => setTimeout(r, 400));
      }

      await sendTgMessage(botToken, adminChatId, item.html, {
        dispatcher,
        isSilent: item.isSilent,
        inlineKeyboard: item.keyboard,
      });
      console.log(`   ✅ Sent!`);
    } catch (err: any) {
      console.error(`   ❌ Failed: ${err.message}`);
    }

    if (i < items.length - 1) {
      await new Promise((r) => setTimeout(r, 900));
    }
  }

  console.log(`\n🎉 All ${items.length} anonymized showcase cards delivered to Telegram!`);
  console.log(`   Save each screenshot using its corresponding filename into docs/screenshots/`);
}

main().catch(console.error);
