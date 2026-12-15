import type { TranslationDict } from '../types';

export const enUS: TranslationDict = {
  langCode: 'en-US',
  langName: 'English',
  flag: '🇺🇸',

  commandDesc: {
    start: '🚀 Overview',
    menu: '🎛️ Control Panel',
    settings: '🎛️ Control Panel',
    send: '✉️ Compose',
    recent: '📬 Recent emails & index',
    status: '📊 Status',
    config: '📊 Status',
    guide: '📖 Guide',
    setup: '⚡ Setup',
    lang: '🌐 Language',
    provider: '🤖 AI Provider',
    model: '🧠 AI Model',
    routes: '📂 Routes',
    keywords: '🚫 Spam Filter',
    addkeywords: '➕ Add Keywords',
    resetkeywords: '🔄 Reset Keywords',
    add: '➕ Add Route',
    del: '➖ Delete Route',
    setkey: '🔑 Set Key',
    resetkey: '🔄 Reset Key',
    cancel: '❌ Cancel',
    export: '📦 Export',
    help: '❓ Help',
  },

  dashboard: {
    title: '🎛️ <b>Control Panel</b>',
    desc: 'Manage AI models, routes, spam filters, and settings:',
    btnAi: '🤖 AI Model',
    btnRoutes: '📂 Routes',
    btnKeywords: '🚫 Anti-Spam',
    btnForward: '📬 Forwarding',
    btnLang: '🌐 Language',
    btnRefresh: '🔄 Refresh',
    btnBackMain: '🔙 Main Menu',
    btnBackAi: '🔙 AI Settings',
    btnBackRoutes: '🔙 Route Settings',
    btnManageModels: '🎯 Switch Model',
    btnAiLimits: '⚙️ AI Limits & Timeout',
    btnSetKey: '🔑 Set API Key',
    btnSetAiKey: '🔑 Set API Key',
    btnResetAiKey: '🔄 Clear Custom Key',
    btnAddRoute: '➕ Add Route',
    btnTags: '🏷️ Tag Manager',
    btnAddKw: '➕ Add Keywords',
    btnSetForward: '📬 Update Forward Email',
    btnResetForward: '🗑️ Clear Forward Email',
    btnSetup: '⚡ Setup Wizard',
    btnExport: '📦 Data Export',
    btnInbox: '📬 Recent Mail',
    btnNewEmail: '✉️ Compose Email',
    btnMoreSettings: '⚙️ More Settings',
    moreSettingsTitle: '⚙️ <b>More Settings</b>',
    moreSettingsDesc: 'Manage AI engines, forwarding, language, and quick bar:',
    btnKeyboardOn: '⌨️ Quick Bar: ON',
    btnKeyboardOff: '⌨️ Quick Bar: OFF',
    toastKeyboardShown: '✅ Bottom quick bar enabled',
    toastKeyboardHidden: '✅ Bottom quick bar hidden',
    btnSendMode: '📤 Send Mode',
    sendModeTitle: '📤 <b>[ Outbound Send Mode ]</b>',
    sendModeDesc: (currentLabel: string, reminderSec: number, countdownSec: number) =>
      `Current mode: <b>${currentLabel}</b>\n\n• <b>Manual Confirm (Default)</b>: Shows the confirmation card and sends a reminder if unconfirmed after <code>${reminderSec}</code>s.\n• <b>Countdown Auto-Send</b>: Keeps the same confirmation card and buttons, auto-sending after <code>${countdownSec}</code>s unless sent, paused, or cancelled.`,
    sendModeManualLabel: (reminderSec: number) => `🖐️ Manual Confirm (${reminderSec}s reminder)`,
    sendModeAutoLabel: (countdownSec: number) => `⏳ Countdown Auto-Send (${countdownSec}s)`,
    btnSendModeManual: '🖐️ Manual Confirm (Default)',
    btnSendModeAuto: (countdownSec: number) => `⏳ Countdown Auto-Send (${countdownSec}s)`,
    btnBackMore: '⬅️ Back to More Settings',
    toastSendModeManual: (reminderSec: number) => `✅ Switched to Manual Confirm (${reminderSec}s reminder)`,
    toastSendModeAuto: (countdownSec: number) => `✅ Switched to Countdown Auto-Send (${countdownSec}s)`,
    btnCancel: '❌ Cancel',
    routesTitle: '📂 <b>【 Email Routing Rules 】</b>',
    routesSelectTagPrompt: 'Select a <b>business category tag</b> for this new route (tap button):',
    routesInputPrefixPrompt: (tag: string) =>
      `Selected Category Tag: <b>【${tag}】</b>\n\n` +
      `Please reply with the <b>email prefix</b> you wish to bind (e.g. <code>vip</code> or <code>support</code>):\n` +
      `<i>(💡 To specify a dedicated forward target, reply: prefix email, e.g.: vip user@example.com)</i>`,
    routesAddSuccess: (prefix: string, tag: string, forward: string) =>
      `✅ <b>Routing rule added successfully!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Match Prefix: <code>${prefix}</code>\n` +
      `• Persona Tag: <b>${tag}</b>\n` +
      `• Destination: <code>${forward}</code>`,
    routesDeletedSuccess: (prefix: string) => `✅ Routing rule for prefix <code>${prefix}</code> deleted successfully!`,
    routesCustomHeader: '<b>Custom Routing Rules (Priority Match):</b>',
    routesBaselineHeader: '<b>System Default Baseline:</b>',
    routesBaselineLines: [
      '• <code>support/help/service</code> ➜ <b>Support</b>',
      '• <code>sales/billing/business</code> ➜ <b>Business</b>',
      '• <code>admin/me/i/hi/blog</code> ➜ <b>Personal</b>',
      '• <code>product/feedback/app</code> ➜ <b>Product</b>',
      '• <i>Other undefined prefixes</i> ➜ <b>General</b>',
    ],
    routesTip: '<i>💡 Tap [➕ Add Route] or [🗑️ Delete] buttons below to manage rules:</i>',
    routesDefaultTarget: 'Default Forward',
    routesAddStep1Title: '➕ <b>【 Add Route (1/2) · Select Tag 】</b>',
    routesAddStep2Title: '➕ <b>【 Add Route (2/2) · Set Prefix 】</b>',
    routesTagSelectedToast: (tag: string) => `Selected tag: ${tag}`,
    tagsTitle: '🏷️ <b>【 Category Tags 】</b>',
    tagsPrompt: 'Manage your custom business category tags here. These tags can be assigned to routing rules:',
    tagsEmpty: 'No custom tags yet. System default categories are currently in use (Personal, Support, Business, Product, Generic).',
    tagsDefaultBaseline: '• <b>System Baseline:</b> <code>Personal</code> · <code>Support</code> · <code>Business</code> · <code>Product</code> · <code>General</code>',
    tagsTip: '<i>💡 Tap [➕ New Tag] to add a custom tag, or [🗑️ Delete] below to remove one:</i>',
    tagsAddSuccess: (tag: string) => `✅ Custom tag added successfully: <b>【${tag}】</b>!`,
    tagsDeleteSuccess: (tag: string) => `✅ Custom tag deleted: <b>【${tag}】</b>!`,
    tagsDeleteToast: (tag: string) => `Deleted tag: ${tag}`,
    tagsAddPrompt:
      '🏷️ <b>【 New Category Tag 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'Please reply with the tag name you want to create (e.g. <code>Finance</code>, <code>Monitoring</code>, <code>Dev</code>, max 10 chars):',
    tagsInvalid: '❌ Invalid or duplicate tag name (must be 1-10 characters without spaces).',
    btnAddCustomTag: '➕ Custom Tag',
    btnAddNewTag: '➕ New Tag',
    btnDeleteItem: (label: string) => `🗑️ Delete ${label}`,
    kwTitle: '🚫 <b>【 Spam Keyword Filter 】</b>',
    kwPreviewHeader: '<b>Keyword Preview (First 15):</b>',
    kwAddTip: '<i>💡 Send <code>/addkw word1 word2</code> to append keywords, or tap below to reset:</i>',
    kwFullViewTitle: (count: number) => `📋 <b>【 Full Spam Keyword List (${count} total) 】</b>`,
    kwResetToast: 'Restored default spam keywords',
    kwResetSuccess: '✅ <b>Spam keywords reset to default!</b>',
    kwAddPrompt: '🚫 <b>【 Add Spam Keywords 】</b>\n━━━━━━━━━━━━━━━━━━\nReply with keywords to append (one per line, or separated by commas/spaces):',
    btnViewAllKw: '📋 View All Keywords',
    btnResetDefaultKw: '🔄 Reset to Defaults',
    fwdTitle: '📬 <b>【 Forwarding & Backup Inbox 】</b>',
    fwdTargetLabel: 'Backup Target',
    fwdPureTg: '⚪ TG-Only Mode (Not Set)',
    fwdAliasLabel: 'Gmail Aliases (+tag)',
    fwdAliasOn: '🟢 Enabled',
    fwdAliasOff: '⚪ Disabled',
    fwdTip: '<i>💡 To change forwarding email, send <code>/setkey forward &lt;email&gt;</code>; tap below to toggle Gmail aliases:</i>',
    btnToggleAliasOn: '🔄 Enable Gmail Aliases (+tag)',
    btnToggleAliasOff: '🔄 Disable Gmail Aliases (+tag)',
    fwdAliasOnToast: 'Gmail aliases (+tag) enabled',
    fwdAliasOffToast: 'Gmail aliases disabled',
    fwdSetPrompt: '📬 <b>【 Update Backup Forward Email 】</b>\n━━━━━━━━━━━━━━━━━━\nReply with your destination email (e.g. <code>yourname@gmail.com</code>):\n<i>(⚠️ Ensure this address is verified in Cloudflare Email Routing)</i>',
    fwdSetSuccess: (email: string) => `✅ <b>Backup Forward Email Updated!</b>\n━━━━━━━━━━━━━━━━━━\nTarget: <code>${email}</code>\nInbound emails will automatically forward here.`,
    fwdResetToast: 'Backup email cleared; switched to TG-only mode',
    fwdResetDone: '✅ <b>Custom backup forward email cleared!</b>',
    toastUpdated: 'Settings updated!',
    toastCancelled: 'Operation cancelled',
    statusEngineLabel: 'AI Engine',
    statusKeyLabel: 'API Key Status',
    statusKeyReady: '🟢 Ready',
    statusKeyNone: '⚪ Not Set',
    statusForwardLabel: 'Backup Forward',
    statusForwardNone: '⚪ Not Set (TG-Only)',
    statusAliasLabel: 'Gmail Aliases',
    statusAliasOn: '🟢 Enabled (+tag)',
    statusAliasOff: '⚪ Disabled',
    statusRulesLabel: 'Custom Rules',
    statusRulesUnit: 'rule(s)',
    statusKeywordsLabel: 'Spam Keywords',
    statusKeywordsUnit: 'keyword(s)',
    statusLangLabel: 'Display Language',
    tipTapButtons: 'Tap a button below to configure',
  },

  replyKeyboard: {
    send: '✉️ Compose',
    recent: '📬 Recent Mail',
    menu: '🎛️ Control Panel',
    status: '📊 Status',
    routes: '📂 Routes',
    more: '⚙️ More Settings',
  },

  providerCommand: {
    title: '🏢 <b>【 Select AI Provider 】</b>',
    current: (provider: string, model: string) => `Current Provider: <b>${provider}</b> (Model: <code>${model}</code>)`,
    prompt: 'Reply with the corresponding number (valid for 5 minutes):',
    success: (provider: string, model: string, note: string) =>
      `✅ <b>AI Provider Switched Successfully!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Active Provider: <b>${provider}</b>\n` +
      `• Running Model: <code>${model}</code>\n` +
      `${note}`,
    invalidOption: '❌ Invalid selection. Please enter a number between 1 and 9. Send /cancel to exit.',
    kvError: '❌ Cannot save configuration: MAIL_ROUTES_KV namespace binding not found.',
    tipSetKey: '💡 Tip: If this provider requires an API Key, send <code>/setkey ai &lt;your-key&gt;</code>. To switch models, send <code>/model</code>.',
  },

  modelCommand: {
    title: (provider: string) => `🧠 <b>【 Select ${provider} Model 】</b>`,
    current: (model: string) => `Current Model: <code>${model}</code>`,
    prompt: 'Reply with a number or enter a custom model name (valid for 5 minutes):',
    success: (model: string) =>
      `✅ <b>Model Updated Successfully!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Active Model: <code>${model}</code>`,
    invalidOption: '❌ Invalid model option. Send /cancel to exit.',
    kvError: '❌ Cannot save configuration: MAIL_ROUTES_KV namespace binding not found.',
  },

  langCommand: {
    selectPrompt:
      '🌐 <b>【 Language Settings / 语言偏好设置 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'Please select your preferred language for notifications and commands:\n' +
      '请选择 Telegram 消息卡片与交互指令的显示语言：',
    currentLang: (name: string) => `\n📌 Current Active Language: <b>${name}</b>`,
    successAlert: (name: string) => `Language successfully switched to ${name}!`,
    successCard: (name: string) =>
      `✅ <b>Language Preference Updated!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Active system language is now set to: <b>${name}</b>\n` +
      `All future incoming email cards, security alerts, and command panels will be rendered in this language.\n\n` +
      `💡 <i>Send /help to explore all commands in your selected language.</i>`,
    invalidArg:
      '❌ <b>Invalid Language Code!</b>\n' +
      'Available options: <code>zh-CN</code> (简体中文), <code>en-US</code> (English), <code>zh-TW</code> (繁體中文), <code>ja-JP</code> (日本語), <code>ko-KR</code> (한국어), <code>pt-BR</code> (Português), <code>ru-RU</code> (Русский), <code>es-ES</code> (Español), <code>fr-FR</code> (Français), <code>de-DE</code> (Deutsch)\n' +
      'Example: <code>/lang en</code> or send <code>/lang</code> to open interactive menu.',
  },

  startCommand: {
    title: '👋 <b>cf-mail2tg-aibot Gateway</b>',
    subtitle: 'Email routing and AI triage gateway is ready.',
    statusSectionTitle: '📊 <b>Status:</b>',
    statusRunningLabel: 'Status',
    statusRunningValue: 'Online',
    statusEngineLabel: 'AI Engine',
    statusForwardLabel: 'Backup Forward',
    statusNoForward: 'Not Set (TG-Only)',
    statusAliasOn: 'Gmail Aliases On',
    statusAliasOff: 'Direct Forward',
    statusDefenseLabel: 'Security',
    statusDefenseValue: 'Block Attachments (550) · 5MB Cap',
    guideTip: 'Tap below to open Control Panel or User Guide.',
    btnOpenMenu: '🎛️ Control Panel',
    btnGuide: '📖 User Guide',
  },

  usageGuide: {
    title: '📖 <b>【 cf-mail2tg-aibot User Guide 】</b>',
    subtitle: 'Gateway architecture and configuration instructions:',
    principlesTitle: '⚙️ <b>1. Workflow</b>',
    principlesContent:
      '• <b>Inbound Processing</b>: Emails sent to your domain are received and parsed by the Worker script.\n' +
      '• <b>Basic Safeguards</b>: Rejects oversized emails (default 5MB) and dangerous file types to block spam floods.\n' +
      '• <b>Dual-Track Delivery</b>: Extracts plain text and OTP codes to Telegram while forwarding raw emails to your backup inbox.',
    tagsTitle: '🏷️ <b>2. Email Classification & OTP Codes</b>',
    tagsContent:
      '• <b>Intent Types</b>: <code>Verification</code> · <code>Marketing</code> · <code>Security</code> · <code>Billing</code> · <code>Direct</code> · <code>Notification</code>\n' +
      '• <b>OTP Extraction</b>: Automatically identifies verification codes and displays them at the top for 1-tap copying.\n' +
      '• <b>Sender Authentication</b>: Verifies SPF / DKIM / DMARC records to indicate sender trustworthiness.',
    antiSpamTitle: '🛡️ <b>3. Spam Filtering & Silent Delivery</b>',
    antiSpamContent:
      '• <b>Rule Filtering</b>: Flags emails with unsubscribe headers (RFC 8058) or keyword matches as Marketing.\n' +
      '• <b>Silent Alerts</b>: Marketing emails default to silent delivery and skip AI model invocation to conserve quota.\n' +
      '• <b>Dictionary Sync</b>: Matches keywords based on the configured language, expandable via <code>/addkeywords</code>.',
    routesTitle: '📂 <b>4. Prefix Routing & Aliases</b>',
    routesContent:
      '• <b>Prefix Triage</b>: Categorizes emails by inbox prefix (e.g. <code>support@</code> to Support, <code>admin@</code> to Personal).\n' +
      '• <b>Inbox Aliases</b>: Appends <code>+tag</code> aliases during forwarding (e.g. <code>user+support@gmail.com</code>) for personal inbox filtering.',
    commandsTitle: '⚡ <b>5. Command Quick Reference</b>',
    commandsContent:
      '• <code>/start</code> - 🚀 Overview\n' +
      '• <code>/menu</code> - 🎛️ Control Panel\n' +
      '• <code>/send</code> - ✉️ Compose\n' +
      '• <code>/status</code> - 📊 Status\n' +
      '• <code>/routes</code> - 📂 Routes\n' +
      '• <code>/keywords</code> - 🚫 Spam Filter\n' +
      '• <code>/export</code> - 📦 Export\n' +
      '• <code>/lang</code> - 🌐 Language',
    footerTip: 'Most actions can be performed via the inline buttons below without typing commands.',
    btnBackStart: '🔙 Back to Overview',
    btnBackDashboard: '🎛️ Control Panel',
    btnViewDocs: '🌐 View Detailed Docs on GitHub',
    hubTitle: '📖 <b>User Guide</b>',
    hubSubtitle: 'Pick a topic below, or start the step-by-step tour to send your first email:',
    btnTour: '🎮 Quick Tour',
    btnCatRead: '📬 Reading Mail',
    btnCatSend: '✉️ Sending & Replying',
    btnCatRoutes: '📂 Routes & Forwarding',
    btnCatSpam: '🚫 Spam & Whitelist',
    btnCatAi: '🤖 AI & Tools',
    btnCatAll: '📋 Full Overview',
    btnBackGuide: '🔙 Back to Guide',
    btnPrevStep: '⬅️ Prev',
    btnNextStep: 'Next ➡️',
    btnTrySend: '✉️ Write First Email Now',
    catRead:
      '📬 <b>Reading Mail</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Auto Delivery</b>: Emails sent to your domain arrive right here.\n' +
      '• <b>1-Tap OTP Copy</b>: Verification codes are pinned at the top—tap to copy.\n' +
      '• <b>Action Buttons</b> under every email:\n' +
      '  - <code>↩️ Reply</code>: Reply directly to the sender\n' +
      '  - <code>✨ AI Summary / Translate</code>: Quick recap or translation\n' +
      '  - <code>📋 Copy</code> / <code>📖 Full Text</code>: Copy or read the full email\n' +
      '  - <code>🔎 Find Original</code>: Search query to locate it in Gmail\n' +
      '• <b>History</b>: Tap「📬 Recent Mail」or send <code>/recent</code> to browse and filter.',
    catSend:
      '✉️ <b>Sending & Replying</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>New Email</b>: Tap「✉️ Compose」or send <code>/send</code> and follow 3 steps:\n' +
      '  1️⃣ Pick a sender address (or enter a custom prefix)\n' +
      '  2️⃣ Enter recipient email (or tap a recent contact)\n' +
      '  3️⃣ Enter subject and body\n' +
      '• <b>Attachments</b>: Send photos or files directly when asked for the body.\n' +
      '• <b>Sender Profiles</b>: Set display name, greeting, and signature in Control Panel.\n' +
      '• <b>Confirm</b>: Review the preview card and tap「🚀 Send」.\n' +
      '• <b>Reply</b>: Tap「↩️ Reply」under any email and type your message.',
    catRoutes:
      '📂 <b>Routes & Forwarding</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Auto Tagging</b>: Prefixes sort mail automatically (e.g. <code>support@</code> → Support, <code>admin@</code> → Personal).\n' +
      '• <b>Custom Rules</b>: Manage in「📂 Routes」, or use <code>/add Tag Prefix</code> and <code>/del Prefix</code>.\n' +
      '• <b>Backup Forwarding</b>: Bind your main inbox (e.g. Gmail) in「📬 Forwarding」to keep a copy.\n' +
      '• <b>Gmail Aliases</b>: Adds <code>+tag</code> when forwarding (e.g. <code>name+support@gmail.com</code>) for easy inbox filtering.',
    catSpam:
      '🚫 <b>Spam & Whitelist</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Silent Promo</b>: Newsletters and promo emails are delivered silently.\n' +
      '• <b>Spam Keywords</b>: Send <code>/keywords</code> and reply to edit, or <code>/addkeywords word</code> to append.\n' +
      '• <b>Whitelist</b>: Send <code>/whitelist</code> to manage trusted senders—they always ring and skip AI.\n' +
      '• <b>Safety Guards</b>: Oversized emails (>5MB) and risky attachments are blocked automatically.',
    catAi:
      '🤖 <b>AI & Tools</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>AI Settings</b>: Switch provider, model, or limits in「⚙️ More Settings → 🤖 AI Model」or via <code>/provider</code> & <code>/model</code>.\n' +
      '• <b>Keys</b>: Update anytime with <code>/setkey ai &lt;key&gt;</code> or <code>/setkey forward &lt;email&gt;</code>.\n' +
      '• <b>Export</b>: Tap「📦 Export」or send <code>/export</code> to download mail history.\n' +
      '• <b>More</b>: <code>/status</code> (status), <code>/lang</code> (language), <code>/setup</code> (wizard), <code>/cancel</code> (abort).',
    catAll:
      '📋 <b>Full Overview</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>1️⃣ Receive</b>: Domain mail arrives → auto-sorted (OTP/Billing/Work/Promo) → promo muted, important mail rings, backup copy forwarded.\n\n' +
      '<b>2️⃣ Read & Act</b>: Tap OTPs to copy; use buttons to summarize, translate, view full text, or browse <code>/recent</code>.\n\n' +
      '<b>3️⃣ Send & Reply</b>: Tap「✉️ Compose」or「↩️ Reply」→ enter content/files → review & tap「🚀 Send」.\n\n' +
      '<b>4️⃣ Manage</b>: Open「🎛️ Control Panel」for routes, filters, whitelist, AI, sender profiles, and language.\n\n' +
      '⚡ <b>Commands</b>: <code>/send</code> · <code>/recent</code> · <code>/menu</code> · <code>/status</code> · <code>/cancel</code>',
    tour1:
      '🎮 <b>Quick Tour (1/4) · Open Compose</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'Send your first email in 4 easy steps!\n\n' +
      '<b>Step 1: Start composing</b>\n' +
      '• Tap「✉️ Compose」on the bottom bar\n' +
      '• Or send <code>/send</code>\n\n' +
      '<i>Tap Next to see how to pick sender & recipient.</i>',
    tour2:
      '🎮 <b>Quick Tour (2/4) · Sender & Recipient</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>Step 2: Choose From & To</b>\n' +
      '1. Tap a <b>sender address</b> (or「✍️ Custom Prefix」).\n' +
      '2. Type the <b>recipient email</b> (e.g. <code>alice@example.com</code>), or tap a suggested contact.\n\n' +
      '<i>Send <code>/cancel</code> or tap「❌ Cancel」anytime to exit.</i>',
    tour3:
      '🎮 <b>Quick Tour (3/4) · Subject, Body & Files</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>Step 3: Write your message</b>\n' +
      '1. Enter the <b>subject</b>.\n' +
      '2. Send the <b>body text</b> (multiline supported).\n' +
      '💡 <i>Need to attach a photo or file? Just send it directly in chat and it will be attached automatically.</i>',
    tour4:
      '🎮 <b>Quick Tour (4/4) · Review & Send</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>Step 4: Confirm and dispatch</b>\n' +
      'You will see a <b>confirmation card</b>:\n' +
      '• Check From, To, Subject, Body, and attachment count.\n' +
      '• Toggle display name or signature if configured.\n' +
      '• Tap「🚀 Send」to deliver!\n\n' +
      '👇 <b>Ready? Tap below to try it now:</b>',
  },

  helpCommand: {
    title: '📖 <b>【 cf-mail2tg-aibot Command Help 】</b>',
    menuHint: 'Tap the <b>[Menu]</b> button or send any command below:',
    keysSectionTitle: '🔑 <b>Status & Configuration Commands:</b>',
    configDesc: '• <code>/config</code> - View system status & masked credentials',
    providerDesc: '• <code>/provider</code> - Interactive switch of AI provider',
    modelDesc: '• <code>/model</code> - Interactive switch of running model version',
    setkeyAiDesc: '• <code>/setkey ai &lt;key&gt;</code> - Hot-update universal AI API key',
    setkeyMinimaxDesc: '• <code>/setkey minimax &lt;key&gt;</code> - Hot-update MiniMax API key',
    setkeyForwardDesc: '• <code>/setkey forward &lt;email&gt;</code> - Hot-update backup forwarding inbox',
    resetkeyDesc: '• <code>/resetkey &lt;minimax|forward&gt;</code> - Reset dynamic key override to defaults',
    keywordsSectionTitle: '📋 <b>Marketing Keywords & Spam Shield:</b>',
    keywordsDesc: '• <code>/keywords</code> - View and 1-tap copy all marketing keywords',
    addkeywordsDesc: '• <code>/addkeywords</code> - Safely append keywords without overwriting',
    resetkeywordsDesc: '• <code>/resetkeywords</code> - Restore baseline default marketing keywords',
    routesSectionTitle: '🔀 <b>Domain Routing & Persona Rules:</b>',
    routesDesc: '• <code>/routes</code> - View all active baseline and KV custom rules',
    addDesc: '• <code>/add Tag Prefix [Target]</code> - Add address routing rule',
    delDesc: '• <code>/del Prefix</code> - Delete custom route rule (with confirmation)',
    langSectionTitle: '🌐 <b>Internationalization (i18n):</b>',
    langDesc: '• <code>/lang [code]</code> - Switch language for bot messages and email cards',
    setupSectionTitle: '🛠️ <b>Interactive Setup Wizard:</b>',
    setupDesc: '• <code>/setup</code> - Launch 2-step interactive configuration wizard',
    cancelDesc: '• <code>/cancel</code> - Exit active setup or interactive session anytime',
    footerTip: '💡 <i>Tip: You can reply directly to any keywords message from the Bot to edit.</i>',
  },

  configCommand: {
    title: '📊 <b>【 System Status & Readiness 】</b>',
    llmTitle: '🤖 <b>LLM Email Classification (AI):</b>',
    llmProvider: (provider: string) => `  • AI Provider: <b>${provider}</b>`,
    llmReady: (source: string) => `  • Binding Status: ✅ Ready ${source}`,
    llmNotConfigured: '  • Binding Status: ⚪ Not configured (Using local regex sniffer)',
    llmMaskedKey: (key: string) => `  • Masked Key: <code>${key}</code>`,
    llmModel: (model: string) => `  • Model: <code>${model}</code>`,
    forwardTitle: '📥 <b>Backup Forwarding:</b>',
    forwardTarget: (target: string, source: string) => `  • Target Inbox: <code>${target}</code> ${source}`,
    forwardNotConfigured: '  • Target Inbox: ⚪ Not configured (TG-Only)',
    forwardAliasesActive: '  • Gmail Aliases: ✅ Enabled (+tag)',
    forwardAliasesDisabled: '  • Gmail Aliases: ⚪ Disabled',
    kvTitle: '🗄️ <b>KV Database (MAIL_ROUTES_KV):</b>',
    kvConnected: '  • Connection: ✅ Connected',
    kvNotConnected: '  • Connection: ❌ Not bound',
    kvKeywordsCount: (count: number) => `  • Spam Keywords: <b>${count}</b>`,
    kvCustomRulesCount: (count: number) => `  • Custom Routes: <b>${count}</b>`,
    securityTitle: '🛡️ <b>Security Policies:</b>',
    securityBlockAll: '  • Attachments: 🔴 Block All (SMTP 550)',
    securityHighRiskOnly: '  • Attachments: 🟢 Block high-risk only',
    securityMaxCap: (size: string) => `  • Size Cap: <b>${size}</b> (SMTP 552)`,
    securityMarketingPolicy: (policy: string) =>
      `  • Marketing Policy: <code>${policy === 'mute' ? 'Suppress TG Push (mute)' : 'Silent Notification (silent)'}</code>`,
    systemLangTitle: '🌐 <b>System Display Language:</b>',
    systemLangDesc: (name: string, source: string) => `  • Current Language: <b>${name}</b> ${source}`,
    shortcutsTitle: '💡 <b>Quick Update Commands:</b>',
    shortcutProvider: '• <code>/provider</code> - Interactive AI provider switch',
    shortcutModel: '• <code>/model</code> - Interactive model switch',
    shortcutSetkeyAi: '• <code>/setkey ai &lt;API_KEY&gt;</code> - Hot-update AI provider key',
    shortcutSetkeyMinimax: '• <code>/setkey minimax &lt;API_KEY&gt;</code> - Hot-update LLM key',
    shortcutSetkeyForward: '• <code>/setkey forward &lt;email&gt;</code> - Hot-update backup inbox',
    shortcutSetkeyResend: '• <code>/setkey resend re_...</code> - Set Resend outbound key',
    shortcutResetkeyMinimax: '• <code>/resetkey minimax</code> - Clear LLM key override',
    shortcutResetkeyForward: '• <code>/resetkey forward</code> - Clear forward inbox override',
    shortcutResetkeyResend: '• <code>/resetkey resend</code> - Reset Resend outbound key',
    shortcutLang: '• <code>/lang</code> - Switch display language (10 languages supported)',
    llmFreeReady: '(Edge No-Key · Ready)',
    resendTitle: '📤 <b>【 Outbound / Reply Channel (Resend) 】</b>',
    resendReady: (maskedKey: string, source: string) => `  • Outbound Status: 🟢 Ready <code>${maskedKey}</code> ${source}`,
    resendNotBound: '  • Outbound Status: ⚪ Not Set (send <code>/setkey resend re_...</code> to enable)',
  },

  setkeyCommand: {
    helpTitle: '💡 <b>【 Hot-Update Credentials Guide 】</b>',
    helpUsage: '<b>Usage:</b> <code>/setkey &lt;type&gt; &lt;value&gt;</code>',
    helpAi: '• <b>Update Universal AI Key:</b>\n  <code>/setkey ai sk-your-api-key</code>',
    helpResend: '• <b>Update Resend Outbound Key:</b>\n  <code>/setkey resend re_your-api-key</code>',
    helpMinimax: '• <b>Update MiniMax API Key:</b>\n  <code>/setkey minimax sk-your-api-key</code>',
    helpForward: '• <b>Update Backup Forward Inbox:</b>\n  <code>/setkey forward your-inbox@gmail.com</code>',
    helpTip: '💡 <i>Changes take effect immediately at Cloudflare edge.</i>',
    kvError: '❌ <b>System Error:</b> MAIL_ROUTES_KV is not bound.',
    successAi: (maskedKey: string) =>
      `✅ <b>AI API Key Updated</b>\n` +
      `Preview: <code>${maskedKey}</code>`,
    successResend: (maskedKey: string) =>
      `✅ <b>Resend API Key Saved!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Persisted in KV. Preview: <code>${maskedKey}</code>\n` +
      `You can now reply directly from inbound email cards or compose with /send.`,
    resendKeyEmpty: '❌ Key cannot be empty. Please provide a valid Resend API Key:',
    successMinimax: (maskedKey: string) =>
      `✅ <b>AI API Key Updated</b>\n` +
      `Preview: <code>${maskedKey}</code>`,
    successForward: (email: string) =>
      `✅ <b>Backup Inbox Updated</b>\n` +
      `Target: <code>${email}</code>\n` +
      `⚠️ <i>Verify this address in Cloudflare Email Routing.</i>`,
    invalidForwardEmail: (input: string) => `❌ Invalid email format: <code>${input}</code>`,
    unsupportedType: (type: string) =>
      `❌ <b>Unsupported config type:</b> 「<code>${type}</code>」\nSupported types: <code>ai</code>, <code>resend</code>, <code>minimax</code>, or <code>forward</code>.`,
  },

  resetkeyCommand: {
    helpTitle: '💡 <b>【 Reset Key Command Guide 】</b>',
    helpUsage: '<b>Usage:</b> <code>/resetkey &lt;minimax|forward&gt;</code>',
    helpDesc: 'Deletes the dynamic override from KV and falls back to environment variables.',
    kvError: '❌ <b>System Error:</b> MAIL_ROUTES_KV is not bound.',
    successReset: (subType: string) =>
      `🔄 <b>Reset ${subType} dynamic config!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `KV override cleared. System has fallen back to environment default.`,
  },

  keywordsCommand: {
    title: '📋 <b>【 Marketing Filter Keywords Management 】</b>',
    countDesc: (count: number) => `Currently active keywords: <b>${count}</b>.`,
    instructions:
      '💡 <b>How to edit (Copy, modify, and [Reply to this message]):</b>\n' +
      '1. Tap the code block below to copy all keywords;\n' +
      '2. Select <b>Reply to this message</b> (or send <code>setkeywords ...</code>), paste and adjust (<b>one keyword per line</b>);\n' +
      '3. Send your reply to update the keywords database globally in real time!',
    emptyError:
      '❌ <b>Update Failed:</b> No valid keywords detected.\nPlease provide at least one keyword (one per line).',
    kvError: '❌ <b>System Error:</b> MAIL_ROUTES_KV is not bound.',
    successUpdate: (count: number, preview: string, moreCount: string) =>
      `✅ <b>Updated ${count} spam keywords</b>\n\n` +
      `<code>${preview}${moreCount}</code>`,
    moreItemsCount: (count: number) => ` (${count} total)`,
    updateError: '❌ <b>Update Failed:</b> Error occurred while writing to KV database.',
    addHelpTitle: '💡 <b>【 Incremental Append Keywords Guide 】</b>',
    addHelpUsage: '<b>Usage:</b> <code>/addkeywords keyword1\nkeyword2</code>',
    addHelpDesc: 'Keywords are deduplicated and merged safely. <b>Existing keywords will never be overwritten.</b>',
    successAppend: (addedCount: number, totalCount: number, preview: string) =>
      `✅ <b>Added ${addedCount} keywords</b> (${totalCount} total)\n\n` +
      `<code>${preview}</code>`,
    appendError: '❌ <b>Append Failed:</b> Database write error.',
    resetSuccess: (count: number) =>
      `🔄 <b>【 Marketing Keywords Restored to Baseline 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Restored system default <b>${count}</b> standard bilingual marketing keywords.`,
  },

  whitelistCommand: {
    title: '⭐ <b>【 Trusted Senders Whitelist 】</b>',
    countDesc: (count: number) => `Active whitelist entries: <b>${count}</b>.`,
    instructions:
      '💡 <b>How to edit (Copy, modify, and [Reply to this message]):</b>\n' +
      '1. Tap the code block below to copy all entries;\n' +
      '2. Select <b>Reply to this message</b> (or send <code>setwhitelist ...</code>), paste and edit (<b>one address or @domain per line</b>);\n' +
      '3. Whitelisted senders will <b>never be classified as marketing</b> and short-circuit AI to save quota!',
    emptyError:
      '❌ <b>Update Failed:</b> No valid whitelist entries detected.\nPlease enter at least one address or domain.',
    kvError: '❌ <b>System Error:</b> MAIL_ROUTES_KV database is not bound.',
    successUpdate: (count: number, preview: string, moreCount: string) =>
      `✅ <b>Updated ${count} whitelist entries</b>\n\n` +
      `<code>${preview}${moreCount}</code>`,
    moreItemsCount: (count: number) => ` (${count} total)`,
    updateError: '❌ <b>Update Failed:</b> Failed to save to database.',
    addHelpTitle: '💡 <b>【 Add Whitelist Help 】</b>',
    addHelpUsage: '<b>Usage:</b> <code>/addwhitelist email1\nemail2</code> or <code>/addwhitelist @domain.com</code>',
    addHelpDesc: 'Entries will be deduplicated and safely merged into the whitelist <b>without overwriting</b>.',
    successAppend: (addedCount: number, totalCount: number, preview: string) =>
      `✅ <b>Added ${addedCount} whitelist entries</b> (${totalCount} total)\n\n` +
      `<code>${preview}</code>`,
    appendError: '❌ <b>Add Failed:</b> Failed to save to database.',
    resetSuccess: (count: number) =>
      `🔄 <b>【Whitelist Reset to Default Baseline】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Restored system default, admin email is preserved in baseline.`,
  },

  routesCommand: {
    title: '📋 <b>【 Active Routing Rules 】</b>',
    presetBaselineTitle: '🔹 <b>System Preset Baseline Personas:</b>',
    fallbackGeneric: '• <i>(Unmatched addresses)</i> ➔ 🏷️ <b>General</b>',
    customRulesTitle: '🔸 <b>Dynamic Custom Rules (KV Storage):</b>',
    noCustomRules: '<i>(No custom rules yet. Use "add personal prefix" to add one)</i>',
    addHelpTitle: '💡 <b>【 Add Route Rule Guide 】</b>',
    addHelpUsage:
      '<b>Usage:</b> <code>add &lt;tag&gt; &lt;prefix&gt; [forward_email]</code>\n\n' +
      '• <b>Allowed Tags:</b> <code>Personal</code>, <code>General</code>, <code>Free Product</code>, <code>Paid Product</code>, <code>Commercial Support</code>\n' +
      '• <b>Prefix:</b> e.g. <code>support</code> maps to <code>support@your-domain.com</code>\n' +
      '• <b>Forward Email:</b> Optional. Defaults to primary forward email.\n\n' +
      '<b>Examples:</b>\n' +
      '• <code>add Personal blog</code>\n' +
      '• <code>add Commercial help user@domain.com</code>',
    addMissingPrefix:
      '❌ <b>Add Failed:</b> Missing prefix argument.\nUsage: <code>add &lt;tag&gt; &lt;prefix&gt; [forward_email]</code>',
    addInvalidTag: (allowed: string, input: string) =>
      `❌ <b>Add Failed:</b> Tag must be one of [${allowed}].\nYou provided: 「<code>${input}</code>」.`,
    addInvalidPrefix: (prefix: string) =>
      `❌ <b>Add Failed:</b> Prefix 「<code>${prefix}</code>」 is invalid. Only letters, numbers, dots, and hyphens are permitted.`,
    addSuccess: (prefix: string, tag: string, forward: string) =>
      `✅ <b>New Route Rule Added Successfully!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `📬 <b>Target Prefix:</b> <code>${prefix}</code>\n` +
      `🏷️ <b>Persona Tag:</b> ${tag}\n` +
      `📥 <b>Forward Target:</b> <code>${forward || '(Pure TG Push)'}</code>\n\n` +
      `💡 <i>Catch-all will immediately route emails matching this prefix according to this rule.</i>`,
    delHelpTitle: '💡 <b>【 Delete Route Rule Guide 】</b>',
    delHelpUsage: '<b>Usage:</b> <code>del &lt;prefix&gt;</code>\n<b>Example:</b> <code>del blog</code>',
    delNotFound: (prefix: string) =>
      `⚠️ <b>Rule Not Found:</b> No custom rule found for prefix <code>${prefix}</code> in KV.`,
    delConfirmPrompt: (prefix: string, tag: string, forward: string) =>
      `⚠️ <b>Confirm Deletion of Route Rule?</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `📬 <b>Prefix:</b> <code>${prefix}</code>\n` +
      `🏷️ <b>Current Tag:</b> ${tag}\n` +
      `📥 <b>Forward Target:</b> <code>${forward || '(None)'}</code>\n\n` +
      `⚠️ <i>Tap button below to confirm. This will permanently delete from KV!</i>`,
    delBtnConfirm: '🔴 Confirm Delete',
    delBtnCancel: '⚪ Cancel',
    delAlertDeleted: 'Permanently deleted from database',
    delAlertNotFound: 'Rule not found',
    delSuccessText: (prefix: string) =>
      `🗑️ <b>Rule Deleted Successfully!</b>\n━━━━━━━━━━━━━━━━━━\nRouting rule for prefix <code>${prefix}</code> has been completely erased from KV.`,
    delNotFoundText: (prefix: string) =>
      `⚠️ <b>Delete Failed:</b> <code>${prefix}</code> not found in database.`,
    delAlertCancelled: 'Action cancelled',
    delCancelledText: (prefix: string) =>
      `❌ Cancelled. Rule for <code>${prefix}</code> unchanged.`,
  },

  setupCommand: {
    startWizardText:
      `🚀 <b>【 Setup Wizard (1/2) · Backup Email 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Welcome to the rapid setup wizard! We will bind core credentials in 2 steps.\n` +
      `💡 <i>Type <code>skip</code> to bypass current step, or send <code>/cancel</code> anytime to exit.</i>\n\n` +
      `<b>Step 1: Configure Backup Forward Email</b>\n` +
      `Forwards inbound emails reliably to your primary mailbox (e.g. Gmail).\n` +
      `⚠️ <i>Ensure this address is verified under Cloudflare Email Routing ➔ Destination addresses!</i>\n\n` +
      `👉 <b>Please reply directly with your destination email</b> (e.g. <code>yourname@gmail.com</code>), or send <code>skip</code>:`,
    cancelSuccess:
      `❌ <b>Exited Setup Wizard</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Active wizard session has been reset. You can restart anytime with <code>/setup</code>.`,
    skipStep1Text:
      `⏭️ <b>Skipped backup forward email configuration.</b>\n\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `🚀 <b>【 Setup Wizard (2/2) · AI Provider 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>Step 2: Choose AI Provider & Key (Optional)</b>\n` +
      `Used for smart sorting, OTP extraction, summaries & translation.\n` +
      `• <b>Workers AI</b>: Free & edge-native, no API Key needed (tap to finish)!\n` +
      `• <b>Other Providers</b>: Tap a provider below, then reply with its API Key (switch anytime via <code>/provider</code>).\n\n` +
      `👉 Tap an AI provider below, or send <code>skip</code> to finish using local rules:`,
    formatErrorStep1: (input: string) =>
      `❌ <b>Invalid Email Address!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `You entered: <code>${input}</code>\n` +
      `Please provide a valid email format (e.g.: <code>mymail@gmail.com</code>), or send <code>skip</code>:`,
    successStep1Text: (email: string) =>
      `✅ <b>Backup Forward Email Bound Successfully!</b>\n` +
      `Saved target address: <code>${email}</code>\n\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `🚀 <b>【 Setup Wizard (2/2) · AI Provider 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>Step 2: Choose AI Provider & Key (Optional)</b>\n` +
      `Used for smart sorting, OTP extraction, summaries & translation.\n` +
      `• <b>Workers AI</b>: Free & edge-native, no API Key needed (tap to finish)!\n` +
      `• <b>Other Providers</b>: Tap a provider below, then reply with its API Key (switch anytime via <code>/provider</code>).\n\n` +
      `👉 Tap an AI provider below, or send <code>skip</code> to finish using local rules:`,
    step2Card:
      `🚀 <b>【 Setup Wizard (2/2) · AI Provider 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>Step 2: Choose AI Provider & Key (Optional)</b>\n` +
      `Used for smart sorting, OTP extraction, summaries & translation.\n` +
      `• <b>Workers AI</b>: Free & edge-native, no API Key needed (tap to finish)!\n` +
      `• <b>Other Providers</b>: Tap a provider below, then reply with its API Key (switch anytime via <code>/provider</code>).\n\n` +
      `👉 Tap an AI provider below, or send <code>skip</code> to finish using local rules:`,
    skipStep2Text: (fwdText: string, mmxText: string) =>
      `⏭️ <b>Skipped AI setup.</b>\n\n` +
      `🎉 <b>【 Setup Complete 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Backup Forward: ${fwdText}\n` +
      `• AI Sorting: ${mmxText}\n\n` +
      `💡 <i>You can run <code>/provider</code> anytime to switch AI providers, or tap a button below to open Control Panel or User Guide.</i>`,
    keyEmptyError:
      `❌ <b>API Key cannot be empty!</b>\nReply with a valid API Key, or send <code>skip</code>:`,
    successStep2Text: (maskedKey: string, fwdText: string) =>
      `✅ <b>AI API Key saved:</b> <code>${maskedKey}</code>\n\n` +
      `🎉 <b>【 Setup Complete 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Backup Forward: ${fwdText}\n` +
      `• AI Sorting: ✅ Ready (<code>${maskedKey}</code>)\n\n` +
      `💡 <i>Tap a button below to open Control Panel, User Guide, or try sending your first email.</i>`,
    kvRequiredError: `⚠️ <b>System Error:</b> MAIL_ROUTES_KV database is not bound. Wizard cannot start.`,
    notConfiguredPureTg: '⚪ Unconfigured (Pure TG Single-Track)',
    notConfiguredRegexFallback: '⚪ Unconfigured (Local Regex Fallback)',
    readyWithMask: (masked: string) => `✅ Ready (<code>${masked}</code>)`,
    btnWorkersAiFree: '⚡ Workers AI (Free · No Key)',
    btnSkipStep: '⏭️ Skip Step',
    step2FreeCompleteText: (providerName: string, model: string, fwdText: string) =>
      `✅ <b>Enabled Free Edge AI:</b> <b>${providerName}</b>\n\n` +
      `🎉 <b>【 Setup Complete 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Backup Forward: ${fwdText}\n` +
      `• AI Provider: <b>${providerName}</b> (<code>${model}</code>)\n` +
      `• Key Status: 🟢 Free & Ready (No Key Required)\n\n` +
      `💡 <i>Switch providers anytime with <code>/provider</code>, or tap below to explore the Control Panel.</i>`,
    step3KeyPrompt: (providerName: string, model: string) =>
      `🔑 <b>【 Setup Wizard (2/2) · Enter API Key 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Selected Provider: <b>${providerName}</b>\n` +
      `• Default Model: <code>${model}</code>\n\n` +
      `👉 Reply with your <b>API Key</b> for this provider (your message will be deleted for security), or send <code>skip</code> to configure later:`,
    successStep3Text: (providerName: string, model: string, maskedKey: string, fwdText: string) =>
      `✅ <b>AI API Key saved:</b> <code>${maskedKey}</code>\n\n` +
      `🎉 <b>【 Setup Complete 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Backup Forward: ${fwdText}\n` +
      `• AI Provider: <b>${providerName}</b> (<code>${model}</code>)\n` +
      `• AI Status: ✅ Ready (<code>${maskedKey}</code>)\n\n` +
      `💡 <i>Tap a button below to open Control Panel, User Guide, or try sending your first email.</i>`,
    step2InvalidProvider: '⚠️ Please tap a provider button above, reply with <code>1~9</code> / provider name, or send <code>skip</code>:',
    freeNoKeyStatus: '🟢 Free · No Key (Ready)',
  },

  emailCard: {
    intentTags: {
      验证: 'Verification',
      营销: 'Marketing',
      告警: 'Security Alert',
      账单: 'Billing',
      工作: 'Work',
      日常: 'Personal',
      业务: 'Business',
      通知: 'Notification',
    },
    personaTags: {
      个人: 'Personal',
      客服: 'Customer Support',
      商务: 'Business & Sales',
      产品: 'Product',
      通用: 'General',
      免费产品: 'Free Product',
      付费产品: 'Paid Product',
      商业支持: 'Commercial Support',
    },
    newEmailTitle: (intentTag: string, targetName: string) =>
      `<b>【New Email · ${intentTag} · ${targetName}】</b>`,
    verificationCode: 'Verification Code',
    copyHint: 'Tap to copy',
    businessType: 'Route Identity',
    recipientDomain: 'Target Domain',
    targetEmail: 'Target Inbox',
    senderFrom: 'Sender',
    authSPFDKIMPass: '🛡️ <b>Auth:</b> <code>SPF/DKIM Passed</code>',
    authSPFOnly: '🛡️ <b>Auth:</b> <code>SPF Passed · DKIM Missing</code>',
    authDKIMOnly: '🛡️ <b>Auth:</b> <code>SPF Missing · DKIM Passed</code>',
    authFailed: '🚨 <b>Auth:</b> <code>SPF/DKIM Failed (Possible Spoof)</code>',
    authUnknown: '🛡️ <b>Auth:</b> <code>Unknown Signature</code>',
    aiRfcUnsubShortCircuit: '🏷️ <b>Rule:</b> <code>Unsubscribe Header (No AI)</code>',
    aiWhitelistShortCircuit: '⭐ <b>Whitelist:</b> <code>Bypassed (No AI)</code>',
    aiKeywordShortCircuit: (keyword: string) =>
      `🏷️ <b>Rule:</b> <code>Keyword [${keyword}] (No AI)</code>`,
    aiMarketing: '🤖 <b>Category:</b> <code>Marketing (Silent)</code>',
    aiVerification: '🤖 <b>Category:</b> <code>Verification (Priority)</code>',
    aiSecurity: '🤖 <b>Category:</b> <code>Security Alert (Urgent)</code>',
    aiBilling: '🤖 <b>Category:</b> <code>Billing (Alert)</code>',
    aiNotification: '🤖 <b>Category:</b> <code>Notification (Silent)</code>',
    aiWork: '🤖 <b>Category:</b> <code>Work (Alert)</code>',
    aiDaily: '🤖 <b>Category:</b> <code>Personal (Alert)</code>',
    aiImportant: '🤖 <b>Category:</b> <code>Important (Alert)</code>',
    aiErrorFallback: (detail: string) =>
      `🤖 <b>AI Status:</b> <code>⚠️ Error: ${detail} (Alert Fallback)</code>`,
    aiRegexVerification: '🏷️ <b>Rule:</b> <code>Code Pattern Matched (Alert)</code>',
    subjectLabel: 'Subject',
    noSubject: '(No Subject)',
    unknownSender: 'Unknown Sender',
    attachmentsLabel: 'Attachments',
    attachmentsSynced: 'Synced to backup inbox',
    attachmentsUnit: (count: number) => ` etc. (${count} files in total)`,
    unnamedAttachment: 'Unnamed file',
    snippetLabel: 'Email Snippet',
    noTextContent: '(No plain text body content)',
    snippetFolded: (max: number) => `... (Showing first ${max} chars)`,
    backupStatusLabel: 'Backup Status',
    backupSynced: (base: string, alias?: string) =>
      `<code>Forwarded to ${base}${alias ? ` · ${alias}` : ''}</code>`,
    backupFailed: (error: string) => `<code>⚠️ Forward failed (${error})</code>`,
    backupPureTG: '<code>TG-Only Mode</code>',
    replyContactLabel: 'Reply To',
    btnReply: '↩️ Reply',
    btnViewFull: '📖 Full Text',
    btnLocateKeywords: '🔎 Find Original',
    locateTitle: '🔎 <b>[ Backup Mail Search Keywords ]</b>',
    locateTip: 'Tap a code block below to copy and paste into Gmail search to locate the original email:',
    locateExactLabel: 'Exact Match (Recommended)',
    locateFallbackLabel: 'Sender + Subject Match',
    btnOpenGmailSearch: '🌐 Search in Gmail Web',
  },

  securityAlerts: {
    reasonLabel: 'Reason',
    actionLabel: 'Defense Action',
    triggerLabel: 'Trigger Reason',
    defenseStatusLabel: 'Defense Status',
    sizeCapTitle: 'Email Gateway · Size Cap Circuit Breaker',
    sizeCapReason: (size: string, cap: string) =>
      `Email size is <b>${size}</b>, exceeding gateway cap (${cap})`,
    sizeCapAction:
      'Rejected with SMTP 552. <b>Not forwarded to backup inbox (0 storage consumption).</b>',
    sizeCapTip: 'Tip: Suggest sender use cloud drives or GitHub releases for large attachments.',
    attachmentTitle: 'Email Gateway · Attachment Armor Interception',
    attachmentReason: 'Attachment security policy violated',
    attachmentDetected: 'Detected attachments',
    attachmentAction:
      'Rejected with SMTP 550. <b>Not forwarded to backup inbox (0 storage consumption).</b>',
    rateLimitTitle: 'Email Gateway · Rate Limit Warning',
    rateLimitHighFreqSender: 'High-frequency sender',
    rateLimitReason: 'Inbound message frequency exceeded window threshold',
    rateLimitStatusForwarded: (base: string, alias?: string) =>
      `Email safely forwarded to backup inbox (<code>${base}</code>${alias ? ` · Alias <code>${alias}</code>` : ''})`,
    rateLimitStatusFailed: (error: string) => `⚠️ Forward failed: ${error}`,
    rateLimitStatusPureTG: 'Pure TG notification mode (No backup inbox)',
    rateLimitTip: 'Telegram push notifications temporarily silenced for this sender to prevent spam & TG 429.',
  },

  replyCard: {
    promptTitle: '✉️ <b>Reply Email</b>',
    successTitle: '✅ <b>Reply Sent</b>',
    errorTitle: '❌ <b>Reply Failed</b>',
    labelFrom: 'From',
    labelTo: 'To',
    labelSubject: 'Subject',
    labelCert: 'Message-ID',
    labelSummary: 'Reply Content',
    inputPrompt: '💬 <i>Send your reply below (text, photo, file, or sticker):</i>',
    cancelTip: '',
    footerNote: '',
    toastActivated: 'Reply mode activated. Please send your reply.',
    emptyBodyError: '❌ Reply body cannot be empty. Please enter text:',
    noKeySessionTerminated: '❌ Resend API Key not found. Reply session terminated.',
    noKeyCard:
      `⚠️ <b>【 Outbound Key Not Configured 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Resend API Key is not bound yet, so replies cannot be sent.\n\n` +
      `💡 <b>Quick Setup:</b>\n` +
      `1. Get an API Key at resend.com\n` +
      `2. Send: <code>/setkey resend re_xxxxxx</code>\n` +
      `Once configured, you can reply in 1 tap!`,
    replyFailedCard: (error: string) =>
      `❌ <b>【 Reply Failed 】</b>\n• <b>Error:</b> <code>${error}</code>`,
    sessionExpiredToast: '❌ Reply session expired. Please tap Reply again.',
  },

  composeCard: {
    selectSenderTitle: '✉️ <b>Compose · Select Sender</b>',
    selectSenderPrompt: 'Select a sender identity or enter a custom prefix:',
    selectSenderTip: '<i>💡 Tap a button below to select:</i>',
    stepToTitle: '✉️ <b>Compose (1/3) Recipient</b>',
    stepToPrompt: '💬 <i>Enter recipient email (e.g. alice@example.com):</i>',
    stepToSuggestPrompt: '💡 <i>Tap a suggested contact below, or reply with an email address:</i>',
    recipientTagWhitelist: '⭐ Whitelist:',
    recipientTagOutbound: '📤 Sent:',
    recipientTagInbound: '📥 Received:',
    btnWhitelistContacts: (count: number) => `⭐ Whitelist (${count})`,
    btnRecentContacts: (count: number) => `🕒 Recent (${count})`,
    btnBackSuggested: '⬅️ Back',
    btnPagePrev: '⬅️ Prev',
    btnPageNext: 'Next ➡️',
    toViewWhitelistHeader: (count: number, page: number, totalPages: number) =>
      `• <b>⭐ Whitelist Contacts:</b> ${count} total (Page ${page}/${totalPages})`,
    toViewRecentHeader: (count: number, page: number, totalPages: number) =>
      `• <b>🕒 Recent Contacts:</b> ${count} total (Page ${page}/${totalPages})`,
    toViewEmptyWhitelist: 'No whitelist email contacts yet',
    toViewEmptyRecent: 'No recent contacts yet',
    stepSubjectTitle: '✉️ <b>Compose (2/3) Subject</b>',
    stepSubjectPrompt: '💬 <i>Enter email subject:</i>',
    stepBodyTitle: '✉️ <b>Compose (3/3) Body</b>',
    stepBodyPrompt: '💬 <i>Enter email body (text, photo, file, or sticker):</i>',
    confirmTitle: '🚀 <b>【 Confirm Email 】</b>',
    confirmPrompt: '<i>Send photos/files/stickers to attach more, or tap Send to dispatch</i>',
    confirmCountdownPrompt: (seconds: number) =>
      `⏳ <b>Auto-sending in ${seconds}s</b>\n<i>Tap below to send now, pause, or cancel</i>`,
    confirmCountdownPausedPrompt: '⏸ <b>Auto-send paused</b>\n<i>Tap below to send manually or cancel</i>',
    btnPauseAutoSend: '⏸ Pause Auto-Send',
    toastAutoSendPaused: '⏸ Auto-send paused; please confirm manually',
    unconfirmedReminderCard: (to: string, subject: string, seconds: number) =>
      `⏰ <b>[ Pending Send Reminder ]</b>\n━━━━━━━━━━━━━━━━━━\nAn email has been waiting <code>${seconds}</code>s for confirmation:\n• <b>To:</b> <code>${to}</code>\n• <b>Subject:</b> <b>${subject}</b>\n━━━━━━━━━━━━━━━━━━\n<i>Tap below to send now or cancel</i>`,
    successTitle: '✅ <b>Email Sent</b>',
    errorTitle: '❌ <b>Send Failed</b>',
    btnConfirmSend: '🚀 Send',
    btnCancel: '❌ Cancel',
    btnCustomPrefix: '✍️ Custom Prefix',
    customPrefixTitle: '✍️ <b>【 Compose Email · Custom Sender Prefix 】</b>',
    customPrefixPrompt: '💬 <i>Please enter your custom sender prefix (e.g. hello or dev):\nThe sender will be formatted as <code>&lt;prefix&gt;@domain</code></i>',
    customPrefixDomainLabel: (domain: string) => `🌐 <b>Sender Domain:</b> <code>@${domain}</code>`,
    customPrefixBody: (domain: string) =>
      `💬 <i>Enter your desired sender prefix (e.g. hello or dev):</i>\n` +
      `Address will be formatted as <code>&lt;prefix&gt;@${domain}</code>.\n\n` +
      `<i>(Send /cancel or tap Cancel below to abort)</i>`,
    invalidEmailAlert: '❌ Invalid email address format. Please try again (e.g. alice@example.com) or send /cancel to abort.',
    invalidPrefixAlert: '❌ Invalid prefix format (letters, digits, dots, dashes, underscores only). Please try again or send /cancel.',
    noApiKeyAlert: '⚠️ Resend API Key is not configured yet. Cannot send outbound emails.',
    noKeyCard:
      `⚠️ <b>【 Resend API Key Not Configured 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<code>RESEND_API_KEY</code> is not configured yet, so outbound emails cannot be sent.\n\n` +
      `💡 <b>Setup Guide:</b>\n` +
      `1. Get an API Key from <a href="https://resend.com/api-keys">Resend Dashboard</a>;\n` +
      `2. Send <code>/setkey resend re_xxxxxx</code> to apply immediately;\n` +
      `3. Or bind <code>RESEND_API_KEY</code> in Cloudflare Workers settings.`,
    senderPickedToast: (sender: string) => `Selected sender: ${sender}`,
    recipientPickedToast: (recipient: string) => `Selected recipient: ${recipient}`,
    sessionExpiredToast: '⚠️ Compose session expired. Please start again.',
    invalidRecipientToast: '⚠️ Invalid recipient address',
    sameAddressToast: '⚠️ Sender and recipient cannot be identical',
    emptyBodyPrompt: '❌ Email body cannot be empty. Send text or attach a photo/file, or send /cancel.',
    attachmentSummaryLine: (count: number, names: string, size: string) =>
      `• <b>${count} attachment(s):</b> ${names} (${size})`,
    bodyPreviewLabel: '📝 <b>Body Preview:</b>',
    summaryLabel: '📝 <b>Email Summary:</b>',
    errorDetailLabel: 'Error Details',
    resendErrorTip: '💡 <i>Verify your sender domain in the Resend dashboard, or run /setkey resend to check your API key.</i>',
    resendSetKeyPrompt:
      '🔑 <b>【 Set Resend Outbound API Key 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '💬 <i>Reply with your Resend API Key (e.g. <code>re_123456789...</code>):</i>\n\n' +
      '<i>(Send /cancel anytime to abort)</i>',
    resendKeyEmptyError: '❌ Key cannot be empty. Please send a valid API Key:',
    resendKeyBound: (maskedKey: string) =>
      `✅ <b>Resend API Key Saved!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Saved to KV. Preview: <code>${maskedKey}</code>\n` +
      `You can now compose with <code>/send</code> or reply in 1 tap.\n`,
    resendSetCmdHelp:
      '🔑 <b>【 Set Resend API Key 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'Usage: <code>/setresend re_your-api-key</code>\n\n' +
      'Or configure it directly from the interactive menu.',
    resendSetCmdSuccess: (maskedKey: string) =>
      `✅ <b>Resend API Key Configured!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Preview: <code>${maskedKey}</code>\n` +
      `You can now use <code>/send</code> to compose or reply from any notification card!\n`,
  },

  senderProfile: {
    btnManageProfiles: '🪪 Sender Profiles',
    menuTitle: '🪪 <b>【 Sender Profiles & Presets 】</b>',
    menuDesc: 'Configure display name, sign-off, title, contact info, footer, Reply-To, and default BCC per route. Unconfigured routes inherit the Global Default profile.',
    menuNotConfigured: 'Not set',
    menuCustomConfigured: '✅ Custom',
    menuInheritDefault: 'Inherit default',
    statusLabel: 'Status',
    btnGlobalDefault: '🌐 Global Default Profile',
    detailTitle: (target: string) => `🪪 <b>【 Sender Profile · ${target} 】</b>`,
    sourceCustom: 'Custom',
    sourceDefault: 'Inherited Default',
    sourceEmpty: 'Not Configured',
    labelDisplayName: 'Display Name',
    labelClosing: 'Closing',
    labelSignOff: 'Sign-off Name',
    labelTitleOrOrg: 'Title / Team',
    labelContact: 'Contact / URL',
    labelFooter: 'Footer Note',
    labelGreeting: 'Greeting',
    labelReplyTo: 'Reply-To',
    labelBcc: 'Default BCC',
    notSet: '<i>Not set</i>',
    btnEditDisplayName: '✏️ Display Name',
    btnEditSignature: '✍️ Closing & Sign-off',
    btnEditTitle: '🏷️ Title / Team',
    btnEditContact: '🔗 Contact / URL',
    btnEditFooter: '📌 Footer Note',
    btnEditGreeting: '👋 Greeting',
    btnEditHeaders: '↩️ Reply-To / BCC',
    btnBulkTemplate: '📝 Bulk Template',
    btnApplyPreset: '🎭 Apply Preset',
    btnResetProfile: '🗑️ Clear / Reset',
    btnBackProfiles: '🔙 Back to Profiles',
    presetTitle: (target: string) => `🎭 <b>【 Choose Preset · ${target} 】</b>`,
    presetPersonal: '👤 Personal',
    presetSupport: '🎧 Support',
    presetBusiness: '💼 Business',
    presetMinimal: '✨ Minimal',
    presetApplied: (name: string) => `✅ Applied preset: ${name}`,
    resetSuccess: '✅ Cleared route profile; reverted to default inheritance.',
    editFieldPrompt: (fieldLabel: string, currentVal: string) =>
      `✏️ Reply with new <b>${fieldLabel}</b>:\nCurrent: <code>${currentVal || 'Not set'}</code>\n\n<i>💡 Send <code>clear</code> or <code>none</code> to clear, or /cancel to abort.</i>`,
    editHeadersPrompt: (replyTo: string, bcc: string) =>
      `↩️ Reply with <b>Reply-To & Default BCC</b>:\n<code>Reply-To: ${replyTo || ''}</code>\n<code>BCC: ${bcc || ''}</code>\n\n<i>💡 Leave blank to clear; separate multiple BCCs with commas; /cancel to abort.</i>`,
    editSignaturePrompt: (closing: string, signOff: string) =>
      `✍️ Reply with <b>Closing & Sign-off Name</b>:\n<code>Closing: ${closing || ''}</code>\n<code>Sign-off: ${signOff || ''}</code>\n\n<i>💡 Leave blank to clear; empty Sign-off falls back to Display Name; /cancel to abort.</i>`,
    bulkPromptTitle: (target: string) => `📝 <b>【 Bulk Multi-line Setup · ${target} 】</b>`,
    bulkPromptHint: 'Copy, edit, and reply with the template below (keep keys; leave empty or type <code>none</code> to clear; /cancel to abort):',
    bulkSuccess: (target: string) => `✅ Sender profile for <b>${target}</b> updated!`,
    bulkInvalidEmail: (field: string, val: string) => `❌ Invalid email in <b>${field}</b>: <code>${val}</code>. Please fix and resend.`,
    editSuccess: (fieldLabel: string) => `✅ Updated <b>${fieldLabel}</b>!`,
    invalidEmailError: '❌ Invalid email address format. Please try again:',
    togDisplayName: 'Name',
    togSignature: 'Sign-off',
    togFooter: 'Footer',
    togGreeting: 'Greeting',
    togReplyTo: 'Reply-To',
    togBcc: 'BCC',
    unconfiguredSuffix: '(Unset)',
    alertUnconfigured: (part: string) => `⚠️ "${part}" is not configured for this route yet. Set it in Sender Profiles first.`,
    alertSessionExpired: '⚠️ This confirmation card has expired. Please use the latest window or start again.',
    previewFrom: 'Sender Name',
    previewReplyTo: 'Reply-To',
    previewBcc: 'Default BCC',
    previewSignature: 'Sign-off Preview',
    previewGreeting: 'Greeting',
    previewFooter: 'Footer Preview',
    replyConfirmTitle: '📨 <b>【 Confirm Reply 】</b>',
  },

  inbox: {
    title: (page) => `📬 <b>[ Recent Mail Index · Page ${page} ]</b>`,
    filterSummary: (dirLabel, timeLabel, mktLabel, count) =>
      `🔎 <b>View:</b> ${dirLabel} · ${timeLabel} · ${mktLabel} (<b>${count}</b> total)`,
    dirInbound: 'Inbox Only',
    dirAll: 'All Mail',
    dirOutbound: 'Sent Only',
    timeAll: 'All Time',
    timeToday: 'Today',
    time7d: 'Last 7d',
    time30d: 'Last 30d',
    mktAll: 'All',
    mktNonMkt: 'No Promo',
    mktOnly: 'Promo Only',
    btnHideMkt: '🚫 Hide Promo',
    btnShowMkt: '📢 Show Promo',
    btnPageSize: (size) => `📄 ${size}/pg`,
    btnPrev: '⬅️ Prev',
    btnNext: 'Next ➡️',
    btnRefresh: '🔄 Refresh',
    btnExportFiltered: '📦 Export View',
    emptyList: '📭 <i>No emails found for current filters.</i>',
    emptyPreview: '(No body preview)',
    dbNotReady: '⚠️ <b>D1 Not Bound:</b> Cloudflare D1 (<code>env.DB</code>) is not configured for archive queries.',
    footerTip: 'Tap an email below to view details:',
    toastSentCard: '📨 Email card sent',
    toastNotFound: '❌ Archived email not found',
    toastSessionExpired: '⏳ Index session expired, refreshing...',
    toastRefreshed: '🔄 Refreshed',
    replayArchiveBadge: (timeStr) => `🕰️ <b>Archived:</b> <code>${timeStr}</code>`,
    time90d: 'Last 90d',
    authAll: 'Any',
    authVerified: 'SPF+DKIM Pass',
    authUnverified: 'Unverified',
    btnFilterPanel: '🔍 Filters',
    btnClearFilters: '🧹 Reset Filters',
    btnBackFilter: '🔙 Back to Filters',
    btnFilterTime: 'Time',
    btnFilterRoute: 'Route',
    btnFilterIntent: 'Category',
    btnFilterAttr: 'Attr / Dir',
    btnFilterSender: 'Sender',
    btnFilterKeyword: 'Keyword',
    btnApplyFilters: (count) => `✅ Show Results (${count})`,
    filterPanelTitle: '🔍 <b>Mail Filters</b>',
    filterMatchedCount: (count) => `📊 <b>Matched:</b> <b>${count.toLocaleString('en-US')}</b> emails`,
    filterAllRoutes: 'All Routes',
    filterAllIntents: 'All Categories',
    filterUnlimited: 'Any',
    filterNone: 'None',
    badgeAll: 'All',
    badgeSet: 'Set',
    badgeUnlimited: 'Any',
    badgeNone: 'None',
    labelTime: 'Time Range',
    labelDirection: 'Direction',
    labelRoutes: 'Target Route',
    labelSender: 'Sender / Domain',
    labelIntents: 'Category',
    labelAttributes: 'Promo / Auth',
    labelKeyword: 'Keyword',
    subMenuTimePrompt: '📅 <b>[ Select Index Time Range ]</b>\n━━━━━━━━━━━━━━━━━━\nChoose a preset window or custom UTC date range:',
    subMenuRoutePrompt: '🔀 <b>[ Filter by Target Route (Multi-Select) ]</b>\n━━━━━━━━━━━━━━━━━━\nTap route prefixes to toggle, or enter a full email:',
    subMenuSenderPrompt: '👤 <b>[ Filter by Sender (Multi-Select) ]</b>\n━━━━━━━━━━━━━━━━━━\n🕒 Recent / 🔥 Frequent senders (tap to toggle, or enter email / @domain):',
    subMenuIntentPrompt: '🏷️ <b>[ Filter by Mail Category (Multi-Select) ]</b>\n━━━━━━━━━━━━━━━━━━\nSelect categories to include (none = all):',
    btnManualSenderInput: '✏️ Enter Email / @Domain',
    btnClearSender: '🧹 Clear Sender',
    noSenderSuggestions: 'No sender history yet; tap below to enter manually.',
    subMenuAttrPrompt: '🛡️ <b>[ Attributes, Auth & Direction ]</b>\n━━━━━━━━━━━━━━━━━━\nTap buttons below to cycle each filter:',
    inputPromptDate: '📅 <b>[ Enter Custom UTC Date Range ]</b>\n━━━━━━━━━━━━━━━━━━\nReply with a date range, e.g.:\n• <code>2026-11-01 ~ 2026-12-09</code>\n• <code>2026-12-01</code> <i>(single day)</i>\nSend <code>clear</code> to reset or <code>/cancel</code> to abort.',
    inputPromptSender: '👤 <b>[ Enter Sender / Domain Filter ]</b>\n━━━━━━━━━━━━━━━━━━\nEnter full email, domain, or <code>@domain</code> (comma-separated), e.g.:\n• <code>@github.com</code>\n• <code>billing@stripe.com, noreply@vercel.com</code>\nSend <code>clear</code> to clear or <code>/cancel</code> to abort.',
    inputPromptKeyword: '🔍 <b>[ Enter Search Keyword ]</b>\n━━━━━━━━━━━━━━━━━━\nReply with keyword to match subject, body, or AI summary.\nSend <code>clear</code> to clear or <code>/cancel</code> to abort.',
    inputPromptRoute: '🔀 <b>[ Enter Route Prefix or Full Recipient ]</b>\n━━━━━━━━━━━━━━━━━━\nSeparate multiple items with commas, e.g.:\n• <code>support, billing</code>\n• <code>vip@example.com</code>\nSend <code>clear</code> to clear or <code>/cancel</code> to abort.',
    btnCancelInput: '❌ Cancel Input',
    toastFiltersCleared: '🧹 All filters cleared',
    btnViewInbox: '📬 Recent Mail',
  },

  attachments: {
    unsupportedType: (ext: string) =>
      `Unsupported file type (.${ext || 'none'}). Allowed: Images, PDF, TXT/MD/CSV/JSON, ZIP, Office docs`,
    fileTooLarge: (sizeMb: string, maxMb: number) =>
      `File too large (${sizeMb}MB). Max per attachment is ${maxMb}MB`,
    magicMismatchPhoto: 'Image content verification failed',
    magicMismatchExt: (ext: string) => `File content does not match .${ext} extension`,
    telegramTooBig: 'File exceeds Telegram Bot 20MB download limit',
    telegramFetchFailed: 'Unable to fetch file from Telegram, please resend',
    exceedsLimit: (limitMb: string) => `File too large, exceeds ${limitMb}MB limit`,
    downloadFailed: 'Failed to download file, please resend',
    emptyFile: 'File is empty',
    downloadTimeout: 'Attachment download timed out or network error, please retry',
    dbNotBound: '❌ D1 database is not bound; cannot stage attachments.',
    outboundDisabled: 'Outbound attachments have been disabled by admin',
    tooManyAttachments: (max: number) => `❌ Up to ${max} attachments supported. Please send or clear first.`,
    retryOrCancel: 'Please resend or tap Cancel.',
    clearedPrompt: '🗑 Attachments cleared. Please send body text or new files.',
    emptyBodyAndAttachments: '❌ Both body and attachments are empty. Please tap Reply again.',
    inboundPhotoLabel: 'Attachment Photo',
    inboundDocLabel: 'Email Attachment',
    inboundEmailSubjectLabel: 'Email:',
    inboundAlbumHeader: (count: number) => `🖼️ <b>Email Photo Attachments (${count})</b>`,
    inboundPushReport: (delivered: number, total: number, skipped: number) =>
      `📎 Attachments pushed: ${delivered}/${total}${skipped > 0 ? ` (${skipped} skipped due to size/count cap; full attachments forwarded to backup inbox)` : ''}`,
    archiveTag: '[Attachment]',
  },

  common: {
    kvNotReady: '⚠️ KV database is not ready',
    sessionExpired: '❌ Session expired',
    contextExpired: '❌ Email context expired or not found',
    sendingEmail: '🚀 Sending email...',
    resendNotSet: '⚠️ Resend API Key is not configured',
    aiNotConfigured: '⚠️ AI model or API Key is not configured',
    btnRetry: '🔁 Retry',
    btnRetrySend: '🔁 Retry Send',
    btnResendCompose: '✉️ Compose Again',
    btnBindResendKey: '🔑 Set Resend Key',
    btnNewEmail: '✉️ New Email',
    btnClearAttachments: '🗑 Clear Attachments',
    toastAttachmentsCleared: '🗑 Attachments cleared',
    unknownError: 'Unknown error',
    noSubject: '(No Subject)',
    noBody: '(No Body)',
    idleTextPrompt: '💡 <b>Tip:</b> No active compose or setup session found (it may have expired or completed).\n\nTo compose a new email, tap below or send <code>/send</code>:',
    attachmentFailedTitle: '❌ <b>Attachment Processing Failed</b>',
    defaultForwardTarget: 'Default Forward',
    routeNotFoundToast: '❌ Route not found',
  },

  emailActions: {
    btnAiSummary: '🤖 AI Summary',
    btnAiTranslate: '🌐 AI Translate',
    btnCopyBody: '📋 Copy Body',
    toastCachedSummary: '⚡ Loaded cached AI summary',
    toastSummarizing: '🤖 Generating AI summary, please wait...',
    cacheSummaryProvider: 'AI Summary (Cached)',
    toastCachedTranslation: '⚡ Loaded cached translation',
    toastTranslating: '🌐 Translating email, please wait...',
    cacheTranslationProvider: 'AI Translation (Cached)',
    summaryCardTitle: '🤖 <b>【 AI Smart Summary 】</b>',
    summaryCardFooter: (provider: string) => `⚡ <i>Summarized by ${provider}</i>`,
    summaryFailedCard: (error: string, timeoutSec: number, maxChars: string, maxTokens: number) =>
      `❌ <b>【 AI Summary Failed 】</b>\n━━━━━━━━━━━━━━━━━━\nReason: <code>${error}</code>\nCurrent limits: <code>${timeoutSec}s / ${maxChars} chars / ${maxTokens} tokens</code>\nTry again later or increase limits below.`,
    translateCardTitle: '🌐 <b>【 Full Email Translation 】</b>',
    translateCardPagedTitle: (page: number, total: number) => `🌐 <b>【 Email Translation (${page}/${total}) 】</b>`,
    translateOrigSubject: '📌 <b>Original:</b>',
    translateTransSubject: '✨ <b>Translated:</b>',
    translateTruncatedNote: '\n\n...(Content truncated; remaining parts sent separately)',
    translateCardFooter: (provider: string) => `⚡ <i>Translated by ${provider}</i>`,
    translateFailedCard: (error: string, timeoutSec: number, maxChars: string, maxTokens: number) =>
      `❌ <b>【 AI Translation Failed 】</b>\n━━━━━━━━━━━━━━━━━━\nReason: <code>${error}</code>\nCurrent limits: <code>${timeoutSec}s / ${maxChars} chars / ${maxTokens} tokens</code>\nTry again later or increase limits below.`,
    aiNotConfiguredSummaryCard:
      `⚠️ <b>【 AI Model or API Key Not Configured 】</b>\n━━━━━━━━━━━━━━━━━━\nUnable to generate AI summary.\n\n💡 <b>Quick Setup:</b>\n1. Enable free Workers AI (no key required)\n2. Or open <code>/start</code> ➔ <b>🤖 AI Model</b> to bind DeepSeek / OpenAI / MiniMax key.`,
    aiNotConfiguredTranslateCard:
      `⚠️ <b>【 AI Model or API Key Not Configured 】</b>\n━━━━━━━━━━━━━━━━━━\nUnable to translate email.\n\n💡 <b>Quick Setup:</b>\n1. Enable free Workers AI (no key required)\n2. Or open <code>/start</code> ➔ <b>🤖 AI Model</b> to bind DeepSeek / OpenAI / MiniMax key.`,
    toastCopyReady: '📋 Tap the code block below to copy the body!',
    copyTitle: '📋 <b>【 Email Body Copyboard 】</b>',
    copyHint: '💡 <i>Tap the text block below to copy the full text in Telegram:</i>',
    copyTruncatedNote: '\n\n... (Truncated; tap View Full to read everything)',
    emptyBodyText: '(No email body text)',
    toastDeliveringDoc: '🔒 Delivering full HTML email document...',
    docCaptionTitle: '📄 <b>【 Full Email Document (End-to-End Secure) 】</b>',
    docCharCount: (count: number) => `📊 <b>Body Length:</b> ~${count} chars`,
    docSecurityNote: '🔒 <i>Delivered directly inside Telegram with zero public web exposure. Open locally in an offline sandbox view.</i>',
    fallbackReaderTitle: '📖 <b>【 In-Chat Email Reader (Zero Public Exposure) 】</b>',
    fallbackReaderNote: '💡 <i>Public web viewer is permanently disabled for security. Use the buttons below to paginate or copy text:</i>',
    btnInChatRead: '📖 Read in Chat',
    btnInChatReadPage1: '📖 Read in Chat (Page 1)',
    btnExtractPlain: '📋 Copy Plain Text',
    btnSendFullHtml: '📥 Send Full HTML File',
    toastLoadingPage: (page: number, total: number) => `📄 Loading page ${page}/${total}...`,
    pageReaderTitle: (page: number, total: number) => `📖 <b>【 In-Chat Reader · Page ${page}/${total} 】</b>`,
    pageReaderStats: (start: number, end: number, total: number) =>
      `📊 <i>Showing chars ${start}–${end} of ${total} · Zero public exposure</i>`,
    btnPrevPage: '⬅️ Prev',
    btnNextPage: 'Next ➡️',
    webPageTitleSuffix: 'Full Email',
    webPageBanner: '<b>End-to-End Secure View</b> · Zero Public Exposure · Offline Sandbox · External Trackers Blocked by CSP',
    webPageToLabel: 'To',
    webPageAttachmentsTitle: (count: number) => `📎 Attachments (${count})`,
    webPageFooter: 'cf-mail2tg-aibot · End-to-End Secure View · Direct Telegram Delivery',
    webPageCopyBtn: 'Copy Full Text',
    webPageCopiedBtn: 'Copied ✓',
  },

  aiMenu: {
    title: '🤖 <b>【 AI Triage Engine 】</b>',
    labelProvider: 'Provider',
    labelModel: 'Active Model',
    labelKeyStatus: 'Key Status',
    labelLimits: 'Limits',
    labelFeatures: 'Highlights',
    keyReady: '🟢 Configured',
    keyFree: '🟢 Free (No Key)',
    keyUnbound: '⚪ Not Set',
    limitsSummary: (sec: number, chars: string, tokens: string) => `${sec}s · ${chars} chars · ${tokens} tokens`,
    menuTip: '💡 <i>Tap a provider below to switch immediately, or adjust models & limits:</i>',
    toastSwitchedProvider: (name: string) => `Switched to ${name}`,
    providerSwitchedSuccess: '✅ <b>Provider switched successfully!</b>',
    modelMenuTip: '<i>💡 Tap a recommended model below to switch:</i>',
    toastSwitchedModel: (model: string) => `Switched to ${model}`,
    modelUpdated: (model: string) => `✅ <b>Model updated to:</b> <code>${model}</code>`,
    modelMenuMoreTip: '<i>💡 Tap another model below to switch:</i>',
    setAiKeyPrompt: (provider: string) =>
      `🔑 <b>【 Set API Key 】</b>\n━━━━━━━━━━━━━━━━━━\nCurrent Provider: <b>${provider}</b>\n\nReply with your API Key (e.g. <code>sk-...</code>):\n<i>(Note: Workers AI runs free without an API Key)</i>`,
    toastKeyCleared: 'Custom API Key cleared',
    keyClearedNote: '✅ <b>Custom API Key cleared; reverted to defaults!</b>',
    keyEmptyError: '❌ Key cannot be empty. Please reply with a valid API Key:',
    keySavedSuccess: (masked: string) =>
      `✅ <b>AI API Key Saved!</b>\n━━━━━━━━━━━━━━━━━━\nPersisted in KV. Preview: <code>${masked}</code>\nFuture triage will use the new key immediately.`,
    providerFreeReady: '• Status: 🟢 Edge-native free mode ready (No Key needed)',
    providerReplyTip: '💡 <i>Reply with a number <b>1~9</b> to switch, or send /cancel to exit.</i>',
    providerActiveMark: ' ✓ [Active]',
    modelRecommendedMark: ' ⭐ [Recommended]',
    modelEmptyList: '(No preset list; reply directly with a model name)',
    modelReplyTip: (count: number) => `💡 <i>Reply with <b>1~${count}</b> or a custom model ID, or send /cancel to exit.</i>`,
    limitsTitle: '⚙️ <b>【 AI Timeout & Context Limits 】</b>',
    limitsTimeoutLabel: 'Timeout',
    limitsContextLabel: 'Max Context Length',
    limitsTokensLabel: 'Max Output Tokens',
    limitsSourceCustom: 'Custom',
    limitsSourceEnv: 'Env',
    limitsSourceDefault: 'Default',
    limitsSecUnit: (sec: number) => `${sec}s`,
    limitsCharUnit: (chars: string) => `${chars} chars`,
    limitsTip: '💡 <i>Generous defaults (120s / 50k chars / 8,192 tokens) are active. Customize below or boost to max:</i>',
    btnTimeout: '⏱️ Timeout',
    btnContext: '📏 Context Length',
    btnTokens: '📤 Output Tokens',
    btnMaxMode: '🚀 Max Mode',
    btnResetDefault: '🔄 Reset Defaults',
    btnBackLimits: '🔙 Back to Limits',
    timeoutSubTitle: '⏱️ <b>【 Set AI Request Timeout 】</b>',
    contextSubTitle: '📏 <b>【 Set AI Max Context Length 】</b>',
    tokensSubTitle: '📤 <b>【 Set AI Max Output Tokens 】</b>',
    currentValLabel: 'Current Value',
    presetOrCustomTip: '💡 <i>Choose a preset below, or tap Custom to enter a value:</i>',
    btnCustomTimeout: '✏️ Custom Seconds (10~600s)',
    btnCustomContext: '✏️ Custom Chars (1k~500k)',
    btnCustomTokens: '✏️ Custom Tokens (512~65536)',
    presetTimeoutLabel: (sec: number, isDefault?: boolean, mins?: number) =>
      `${sec}s${isDefault ? ' (Default)' : mins ? ` (${mins}m)` : ''}`,
    presetContextLabel: (chars: string, isDefault?: boolean) =>
      `${chars} chars${isDefault ? ' (Default)' : ''}`,
    presetTokenLabel: (tokens: string, isDefault?: boolean) =>
      isDefault ? `${tokens} (Default)` : `${tokens} tokens`,
    toastSetTimeout: (sec: number) => `Timeout set to ${sec}s`,
    toastSetContext: (chars: string) => `Context limit set to ${chars} chars`,
    toastSetTokens: (tokens: string) => `Output limit set to ${tokens} tokens`,
    toastMaxMode: '🚀 Switched to Max Mode',
    toastResetDefaults: '🔄 Restored default limits',
    noticeLimitsUpdated: '✅ <b>AI limits updated and active immediately!</b>',
    noticeMaxMode: '🚀 <b>Max Mode activated (300s / 200k chars / 32,768 tokens)!</b>',
    noticeResetDefaults: '🔄 <b>Restored default limits (120s / 50k chars / 8,192 tokens)!</b>',
    noticeCustomSaved: '✅ <b>Custom AI limit saved and active!</b>',
    customTimeoutPrompt: '⏱️ <b>【 Custom AI Timeout 】</b>\n━━━━━━━━━━━━━━━━━━\nReply with timeout in seconds (<code>10</code> ~ <code>600</code>, e.g. <code>180</code>):',
    customContextPrompt: '📏 <b>【 Custom AI Max Context 】</b>\n━━━━━━━━━━━━━━━━━━\nReply with max input characters (<code>1000</code> ~ <code>500000</code>, e.g. <code>100000</code>):',
    customTokensPrompt: '📤 <b>【 Custom AI Max Output Tokens 】</b>\n━━━━━━━━━━━━━━━━━━\nReply with max output tokens (<code>512</code> ~ <code>65536</code>, e.g. <code>16384</code>):',
    customTimeoutError: (minSec: number, maxSec: number) => `❌ Invalid input. Enter seconds between <code>${minSec}</code> and <code>${maxSec}</code> (e.g. <code>180</code>):`,
    customContextError: (min: number, max: number) => `❌ Invalid input. Enter chars between <code>${min}</code> and <code>${max}</code> (e.g. <code>100000</code>):`,
    customTokensError: (min: number, max: number) => `❌ Invalid input. Enter tokens between <code>${min}</code> and <code>${max}</code> (e.g. <code>16384</code>):`,
  },

  exportPanel: {
    title: '📦 <b>【 Secure Email Archive & Data Export 】</b>',
    securityNotReadyBanner:
      '🛑 <b>Security Lock:</b> <code>TELEGRAM_WEBHOOK_SECRET</code> is not configured. Export is locked to prevent spoofed requests. Run <code>wrangler secret put TELEGRAM_WEBHOOK_SECRET</code> first.',
    dbNotReadyBanner: '⚠️ <b>D1 Not Bound:</b> Cloudflare D1 (<code>env.DB</code>) is not configured for archive queries.',
    dbMigrateHint: '💡 Configure <code>d1_databases</code> in <code>wrangler.jsonc</code> and run <code>npx wrangler d1 migrations apply personal --remote</code>.',
    labelPartition: 'Partition',
    labelTime: 'Time Range',
    labelDirection: 'Direction',
    labelRoutes: 'Route Filter',
    labelIntents: 'Categories',
    labelAttributes: 'Attributes',
    labelSender: 'Sender / Domain',
    labelKeyword: 'Keyword',
    labelFormat: 'Format',
    labelScope: 'Content Scope',
    matchedSummary: (count: string, size: string) => `📊 <b>Matched:</b> <b>${count}</b> emails <i>(est. ${size})</i>`,
    securityFooter: '🔒 <i>Zero public exposure: files are sent directly via private encrypted chat, auto-split at 15MB, with CSV formula & Markdown escaping.</i>',
    timeAll: 'All',
    timeToday: 'Today',
    time7d: 'Last 7d',
    time30d: 'Last 30d',
    time90d: 'Last 90d',
    dirInbound: 'Inbound Only',
    dirOutbound: 'Outbound Only',
    dirAll: 'All (In + Out)',
    allRoutes: 'All Routes',
    allIntents: 'All Categories',
    mktExclude: 'Exclude Promo',
    mktOnly: 'Promo Only',
    mktAll: 'Any',
    authVerified: 'SPF+DKIM Pass',
    authUnverified: 'Unverified',
    authAll: 'Any',
    fwdForwarded: 'Forwarded',
    fwdFailed: 'Failed',
    fwdNone: 'Not Forwarded',
    fwdAll: 'Any',
    unlimited: 'Any',
    none: 'None',
    scopeMetadata: 'Metadata Only (Headers + AI Summary)',
    scopeFull: 'Full Content (Body + AI Summary)',
    formatAllLabel: 'All 3 Formats',
    badgeItems: (count: number) => `${count} sel`,
    badgeAll: 'All',
    badgeSet: 'Set',
    badgeMetadata: 'Metadata',
    badgeFull: 'Full Body',
    btnTime: (label: string) => `📅 Time: ${label}`,
    btnRoute: (badge: string) => `🔀 Route: ${badge}`,
    btnIntent: (badge: string) => `🏷️ Intent: ${badge}`,
    btnAttr: '🛡️ Attr / Direction',
    btnSender: (badge: string) => `👤 Sender: ${badge}`,
    btnKeyword: (badge: string) => `🔍 Keyword: ${badge}`,
    btnFormat: (label: string) => `📄 Format: ${label}`,
    btnScope: (badge: string) => `📐 Scope: ${badge}`,
    btnRunFiltered: (count: number) => `🚀 Export Filtered (${count})`,
    btnAllConfirm: '⚡ Export All',
    btnReset: '🔄 Reset Filters',
    btnBackPanel: '🔙 Back to Export',
    btnTimeAll: '♾️ All Time',
    btnTimeToday: '📆 Today (UTC)',
    btnTime7d: '🕒 Last 7 Days',
    btnTime30d: '🗓️ Last 30 Days',
    btnTime90d: '📚 Last 90 Days',
    btnTimeCustom: '✏️ Custom Date Range',
    btnManualRoute: '✏️ Enter Route / Email',
    btnClearRoute: '🧹 Clear Routes',
    btnClearIntent: '🧹 Clear Intents',
    attrMktExclude: '🚫 Exclude Promo',
    attrMktOnly: '📢 Promo Only',
    attrMktAll: '♾️ Promo: Any',
    attrAuthVerified: '🛡️ SPF+DKIM Pass Only',
    attrAuthUnverified: '⚠️ Unverified Only',
    attrAuthAll: '♾️ Auth: Any',
    attrFwdForwarded: '✅ Forwarded Only',
    attrFwdFailed: '❌ Failed Only',
    attrFwdNone: '⚪ Not Forwarded',
    attrFwdAll: '♾️ Forward: Any',
    attrDirInbound: '📥 Inbound Only',
    attrDirOutbound: '📤 Outbound Only',
    attrDirAll: '♾️ Direction: All',
    btnFmtAll: '📦 All 3 Formats',
    btnAllCsv: '📊 Full CSV',
    btnAllJson: '🧬 Full JSON',
    btnAllMd: '📝 Full Markdown',
    btnAllThree: '📦 Full All 3',
    btnCancelBack: '❌ Cancel',
    btnResumeExport: '▶️ Resume Export',
    btnReturnPanel: '📦 Back to Export',
    btnCancelInput: '❌ Cancel Input',
    errDateFormat: 'Invalid date format. Enter <code>YYYY-MM-DD</code> or <code>YYYY-MM-DD ~ YYYY-MM-DD</code>.',
    errCalendarDate: 'Invalid calendar date. Please check month and day.',
    errDateOrder: 'Start date cannot be later than end date.',
    errSecurityBlocked: '🛑 <b>Export Blocked:</b> <code>TELEGRAM_WEBHOOK_SECRET</code> is not configured.',
    errDbNotReady: '⚠️ <b>Cannot Export:</b> Cloudflare D1 (<code>env.DB</code>) is not bound.',
    errLocked: (sec: number) => `⏳ Another export is in progress. Please retry in ~${sec}s.`,
    errCooldown: (sec: number) => `🕒 Export is cooling down. Please retry in ${sec}s.`,
    docTitle: (part: number) => `📦 <b>Secure Email Export</b> (Part ${part})`,
    docMeta: (fmt: string, count: number, size: string) => `• Format: <code>${fmt}</code> | Records: <b>${count}</b> | Size: <code>${size}</code>`,
    docFilter: (summary: string) => `• Filter: <i>${summary}</i>`,
    emptyMatched: '📭 <b>No archived emails match your filters.</b> Adjust filters and retry.',
    receiptTitle: (icon: string) => `${icon} <b>【 Export Audit Receipt 】</b>`,
    receiptCount: (count: number) => `• <b>Exported Emails:</b> <b>${count}</b>`,
    receiptFiles: (files: number, parts: number) => `• <b>Files Generated:</b> <code>${files}</code> (${parts} part(s))`,
    receiptFilter: (summary: string) => `• <b>Filters:</b> <i>${summary}</i>`,
    receiptElapsed: (ms: number) => `• <b>Elapsed:</b> <code>${ms} ms</code>`,
    receiptWarn: (failures: number) => `• <b>⚠️ Warning:</b> <code>${failures}</code> part(s) failed to upload to Telegram. Narrow filters and retry.`,
    receiptSafe: '• <b>Security:</b> <i>All parts delivered directly via private encrypted chat with zero public exposure.</i>',
    receiptResumeTip: '⏭️ <i>Part limit reached for this batch. Cursor saved—tap below to resume remaining emails.</i>',
    quickUsageHint: '💡 <b>Quick Export:</b> <code>/export [all|today|7d|30d|90d] [csv|json|md|all]</code>\nExample: <code>/export 7d json</code> or use the filter panel below:',
    quickStarting: (timeArg: string, fmtArg: string) => `⏳ Packaging export for (<code>${timeArg} / ${fmtArg}</code>)...`,
    toastSecurityLocked: '🛑 Webhook Secret missing; export locked',
    toastReset: 'All filters reset',
    toastScopeMetadata: 'Switched to Metadata-Only export',
    toastScopeFull: 'Switched to Full-Body export',
    subMenuTimePrompt: '📅 <b>【 Select Export Time Range 】</b>\n━━━━━━━━━━━━━━━━━━\nChoose a preset window or custom UTC date range:',
    toastInvalidTime: 'Invalid time preset',
    toastTimeUpdated: 'Time range updated',
    subMenuRoutePrompt: '🔀 <b>【 Filter by Route / Recipient (Multi-Select) 】</b>\n━━━━━━━━━━━━━━━━━━\nTap route prefixes to toggle, or enter a full email:',
    toastRouteCleared: 'Route filter cleared',
    subMenuIntentPrompt: '🏷️ <b>【 Filter by AI Category (Multi-Select) 】</b>\n━━━━━━━━━━━━━━━━━━\nSelect categories to include (none = all):',
    toastInvalidIntent: 'Invalid category',
    toastIntentCleared: 'Category filter cleared',
    subMenuAttrPrompt: '🛡️ <b>【 Attributes, Auth & Direction 】</b>\n━━━━━━━━━━━━━━━━━━\nTap buttons below to cycle each filter:',
    subMenuFmtPrompt: '📄 <b>【 Select Export File Format 】</b>\n━━━━━━━━━━━━━━━━━━\nExport CSV / JSON / Markdown individually, or all 3 formats together:',
    toastInvalidFmt: 'Invalid format',
    toastFmtSelected: (fmt: string) => `Selected format: ${fmt}`,
    toastKvSessionNeeded: '⚠️ KV session required',
    inputPromptDate: '📅 <b>【 Enter Custom UTC Date Range 】</b>\n━━━━━━━━━━━━━━━━━━\nReply with a date range, e.g.:\n• <code>2026-11-01 ~ 2026-12-09</code>\n• <code>2026-12-01</code> <i>(single day)</i>\nSend <code>clear</code> to reset or <code>/cancel</code> to abort.',
    inputPromptSender: '👤 <b>【 Enter Sender / Domain Filter 】</b>\n━━━━━━━━━━━━━━━━━━\nEnter full email, domain, or <code>@domain</code> (comma-separated), e.g.:\n• <code>@github.com</code>\n• <code>billing@stripe.com, noreply@vercel.com</code>\nSend <code>clear</code> to clear or <code>/cancel</code> to abort.',
    inputPromptKeyword: '🔍 <b>【 Enter Subject / Body / Summary Keyword 】</b>\n━━━━━━━━━━━━━━━━━━\nReply with exact search keyword (SQL-wildcard safe):\nSend <code>clear</code> to clear or <code>/cancel</code> to abort.',
    inputPromptRoute: '🔀 <b>【 Enter Route Prefix or Full Recipient 】</b>\n━━━━━━━━━━━━━━━━━━\nSeparate multiple items with commas, e.g.:\n• <code>support, billing</code>\n• <code>vip@example.com</code>\nSend <code>clear</code> to clear or <code>/cancel</code> to abort.',
    allConfirmPrompt: (count: string, size: string) =>
      `⚡ <b>【 Confirm Full Archive Export 】</b>\n━━━━━━━━━━━━━━━━━━\nWill export <b>all archived emails</b> (<b>${count}</b> total, ~<code>${size}</code>).\n\nChoose export format (CSV or JSON recommended):`,
    toastStartingAll: '⚡ Starting full export...',
    toastStartingRun: '🚀 Querying and packaging export...',
    toastKvUnavailable: '⚠️ KV unavailable',
    toastResumeExpired: '❌ Resume cursor expired. Please start a new export.',
    toastResuming: '▶️ Resuming remaining export...',
    toastResumeReadError: '❌ Failed to read resume cursor',
  },

  sources: {
    kvOverride: '(KV Override)',
    envDefault: '(Env Default)',
  },
};
