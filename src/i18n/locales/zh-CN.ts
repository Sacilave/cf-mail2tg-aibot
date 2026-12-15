import type { TranslationDict } from '../types';

export const zhCN: TranslationDict = {
  langCode: 'zh-CN',
  langName: '简体中文',
  flag: '🇨🇳',

  commandDesc: {
    start: '🚀 概览',
    menu: '🎛️ 控制台',
    settings: '🎛️ 控制台',
    send: '✉️ 写邮件',
    recent: '📬 查看最近邮件与索引',
    status: '📊 状态',
    config: '📊 状态',
    guide: '📖 教程',
    setup: '⚡ 向导',
    lang: '🌐 语言',
    provider: '🤖 AI 厂商',
    model: '🧠 切换模型',
    routes: '📂 路由',
    keywords: '🚫 拦截词',
    addkeywords: '➕ 追加拦截词',
    resetkeywords: '🔄 重置拦截词',
    add: '➕ 添加路由',
    del: '➖ 删除路由',
    setkey: '🔑 设置密钥',
    resetkey: '🔄 重置密钥',
    cancel: '❌ 取消',
    export: '📦 导出',
    help: '❓ 帮助',
  },

  dashboard: {
    title: '🎛️ <b>控制台</b>',
    desc: '管理 AI 模型、路由、拦截词与系统设置：',
    btnAi: '🤖 AI 模型',
    btnRoutes: '📂 业务路由',
    btnKeywords: '🚫 垃圾拦截',
    btnForward: '📬 邮箱转发',
    btnLang: '🌐 语言 / Language',
    btnRefresh: '🔄 刷新状态',
    btnBackMain: '🔙 返回主菜单',
    btnBackAi: '🔙 返回 AI 设置',
    btnBackRoutes: '🔙 返回路由设置',
    btnManageModels: '🎯 切换具体模型',
    btnAiLimits: '⚙️ AI 超时与上限设置',
    btnSetKey: '🔑 设置 API Key',
    btnSetAiKey: '🔑 绑定 API Key',
    btnResetAiKey: '🔄 清除自定义 Key',
    btnAddRoute: '➕ 添加分流规则',
    btnTags: '🏷️ 标签管理',
    btnAddKw: '➕ 追加拦截词',
    btnSetForward: '📬 修改备份邮箱',
    btnResetForward: '🗑️ 清除备份邮箱',
    btnSetup: '⚡ 配置向导',
    btnExport: '📦 数据导出',
    btnInbox: '📬 最近邮件',
    btnNewEmail: '✉️ 发起新邮件',
    btnMoreSettings: '⚙️ 更多设置',
    moreSettingsTitle: '⚙️ <b>更多设置</b>',
    moreSettingsDesc: '管理 AI 模型、转发邮箱、语言与快捷键盘：',
    btnKeyboardOn: '⌨️ 快捷键盘: 开',
    btnKeyboardOff: '⌨️ 快捷键盘: 关',
    toastKeyboardShown: '✅ 已开启底部快捷键盘',
    toastKeyboardHidden: '✅ 已隐藏底部快捷键盘',
    btnSendMode: '📤 发送模式',
    sendModeTitle: '📤 <b>【 发信确认模式设置 】</b>',
    sendModeDesc: (currentLabel: string, reminderSec: number, countdownSec: number) =>
      `当前模式：<b>${currentLabel}</b>\n\n• <b>手动确认（默认）</b>：弹出确认卡片，若 <code>${reminderSec}</code> 秒内未操作则发送新消息提醒，避免遗漏。\n• <b>倒计时自动发送</b>：保持相同确认卡片与按钮，<code>${countdownSec}</code> 秒后自动发出；期间可随时立即发送、暂停或取消。`,
    sendModeManualLabel: (reminderSec: number) => `🖐️ 手动确认（${reminderSec}秒未确认提醒）`,
    sendModeAutoLabel: (countdownSec: number) => `⏳ 倒计时自动发送（${countdownSec}秒）`,
    btnSendModeManual: '🖐️ 手动确认（默认）',
    btnSendModeAuto: (countdownSec: number) => `⏳ 倒计时自动发送 (${countdownSec}s)`,
    btnBackMore: '⬅️ 返回更多设置',
    toastSendModeManual: (reminderSec: number) => `✅ 已切换为手动确认（${reminderSec}秒提醒）`,
    toastSendModeAuto: (countdownSec: number) => `✅ 已切换为倒计时自动发送（${countdownSec}秒）`,
    btnCancel: '❌ 取消',
    routesTitle: '📂 <b>【 邮件分流规则 】</b>',
    routesSelectTagPrompt: '请为新规则选择<b>业务分类标签</b>（轻触按钮选择）：',
    routesInputPrefixPrompt: (tag: string) =>
      `已选择分类标签：<b>【${tag}】</b>\n\n` +
      `请直接回复您想要绑定的<b>邮箱前缀</b>（例如 <code>vip</code> 或 <code>support</code>）：\n` +
      `<i>（💡 如需同时指定专属转发目标，请回复: 前缀 邮箱，例如: vip user@example.com）</i>`,
    routesAddSuccess: (prefix: string, tag: string, forward: string) =>
      `✅ <b>分流规则添加成功！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• 匹配前缀: <code>${prefix}</code>\n` +
      `• 业务画像: <b>${tag}</b>\n` +
      `• 投递目标: <code>${forward}</code>`,
    routesDeletedSuccess: (prefix: string) => `✅ 已成功删除前缀为 <code>${prefix}</code> 的分流规则！`,
    routesCustomHeader: '<b>自定义业务规则 (优先匹配):</b>',
    routesBaselineHeader: '<b>系统默认基线:</b>',
    routesBaselineLines: [
      '• <code>support/help/service</code> ➜ <b>客服</b>',
      '• <code>sales/billing/business</code> ➜ <b>商务</b>',
      '• <code>admin/me/i/hi/blog</code> ➜ <b>个人</b>',
      '• <code>product/feedback/app</code> ➜ <b>产品</b>',
      '• <i>其他未定义前缀</i> ➜ <b>通用</b>',
    ],
    routesTip: '<i>💡 点击【➕ 添加分流规则】或下方【🗑️ 删除】按钮快捷管理：</i>',
    routesDefaultTarget: '默认备份',
    routesAddStep1Title: '➕ <b>【 新增分流规则 (1/2) · 选标签 】</b>',
    routesAddStep2Title: '➕ <b>【 新增分流规则 (2/2) · 设前缀 】</b>',
    routesTagSelectedToast: (tag: string) => `已选分类: ${tag}`,
    tagsTitle: '🏷️ <b>【 分类标签管理 】</b>',
    tagsPrompt: '在此管理您的自定义业务分类标签。这些标签可在添加前缀分流规则时使用：',
    tagsEmpty: '暂无自定义标签，当前使用系统默认分类（个人、客服、商务、产品、通用）。',
    tagsDefaultBaseline: '• <b>系统默认基准:</b> <code>个人</code> · <code>客服</code> · <code>商务</code> · <code>产品</code> · <code>通用</code>',
    tagsTip: '<i>💡 点击【➕ 新增标签】添加专属标签，或点击下方【🗑️ 删除】移除自定义标签：</i>',
    tagsAddSuccess: (tag: string) => `✅ 成功添加自定义标签: <b>【${tag}】</b>！`,
    tagsDeleteSuccess: (tag: string) => `✅ 已删除自定义标签: <b>【${tag}】</b>！`,
    tagsDeleteToast: (tag: string) => `已删除标签: ${tag}`,
    tagsAddPrompt:
      '🏷️ <b>【 新建分类标签 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '请直接回复您想要创建的业务标签名称（例如：<code>财务</code>、<code>监控</code>、<code>内部</code>，10字以内）：',
    tagsInvalid: '❌ 标签名称无效或已存在（必须为1-10个字符且不含空格）。',
    btnAddCustomTag: '➕ 自定义新标签',
    btnAddNewTag: '➕ 新增标签',
    btnDeleteItem: (label: string) => `🗑️ 删除 ${label}`,
    kwTitle: '🚫 <b>【 垃圾拦截词库 】</b>',
    kwPreviewHeader: '<b>词库预览 (前15个):</b>',
    kwAddTip: '<i>💡 发送 <code>/addkw 词1 词2</code> 可追加新词；或点击下方按钮重置：</i>',
    kwFullViewTitle: (count: number) => `📋 <b>【 完整拦截词库 (共 ${count} 个) 】</b>`,
    kwResetToast: '已恢复系统默认词库',
    kwResetSuccess: '✅ <b>已重置为默认拦截词库！</b>',
    kwAddPrompt: '🚫 <b>【 添加拦截词 】</b>\n━━━━━━━━━━━━━━━━━━\n请直接回复您想要追加的关键词（一行一个，或以逗号/空格分隔）：',
    btnViewAllKw: '📋 查看全部关键词',
    btnResetDefaultKw: '🔄 重置为默认词库',
    fwdTitle: '📬 <b>【 备份与转发邮箱 】</b>',
    fwdTargetLabel: '备份转发目标',
    fwdPureTg: '⚪ 纯TG模式 (未设置)',
    fwdAliasLabel: 'Gmail 别名路由 (+tag)',
    fwdAliasOn: '🟢 已启用',
    fwdAliasOff: '⚪ 已停用',
    fwdTip: '<i>💡 如需修改转发邮箱，可发送 <code>/setkey forward &lt;email&gt;</code>；轻触下方按钮可直接切换 Gmail 别名：</i>',
    btnToggleAliasOn: '🔄 开启 Gmail 别名 (+tag)',
    btnToggleAliasOff: '🔄 停用 Gmail 别名 (+tag)',
    fwdAliasOnToast: '已开启 Gmail 别名 (+tag)',
    fwdAliasOffToast: '已停用 Gmail 别名',
    fwdSetPrompt: '📬 <b>【 修改备份转发邮箱 】</b>\n━━━━━━━━━━━━━━━━━━\n请直接回复您的新目标邮箱（例如: <code>yourname@gmail.com</code>）：\n<i>（⚠️ 注意: 请确保该邮箱已在 Cloudflare Email Routing 中完成验证）</i>',
    fwdSetSuccess: (email: string) => `✅ <b>备份转发邮箱设置成功！</b>\n━━━━━━━━━━━━━━━━━━\n目标地址: <code>${email}</code>\n来信将自动通过保底轨双轨转递。`,
    fwdResetToast: '已清除备份邮箱，已回退为单轨纯TG模式',
    fwdResetDone: '✅ <b>已清除自定义备份邮箱！</b>',
    toastUpdated: '已更新设置！',
    toastCancelled: '已取消当前操作',
    statusEngineLabel: 'AI 审信引擎',
    statusKeyLabel: '密钥状态',
    statusKeyReady: '🟢 已就绪',
    statusKeyNone: '⚪ 未绑定',
    statusForwardLabel: '备份邮箱',
    statusForwardNone: '⚪ 未设置 (纯TG)',
    statusAliasLabel: 'Gmail 别名',
    statusAliasOn: '🟢 已开启 (+tag)',
    statusAliasOff: '⚪ 已停用',
    statusRulesLabel: '自定义规则',
    statusRulesUnit: '条',
    statusKeywordsLabel: '垃圾拦截词',
    statusKeywordsUnit: '个',
    statusLangLabel: '显示语言',
    tipTapButtons: '点击下方按钮进行操作',
  },

  replyKeyboard: {
    send: '✉️ 写邮件',
    recent: '📬 最近邮件',
    menu: '🎛️ 控制台',
    status: '📊 状态',
    routes: '📂 路由',
    more: '⚙️ 更多设置',
  },

  providerCommand: {
    title: '🏢 <b>【 选择 AI 厂商 】</b>',
    current: (provider: string, model: string) => `当前厂商: <b>${provider}</b> (模型: <code>${model}</code>)`,
    prompt: '请直接回复对应序号进行切换（5分钟内有效）：',
    success: (provider: string, model: string, note: string) =>
      `✅ <b>API 厂商切换成功！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• 当前厂商: <b>${provider}</b>\n` +
      `• 运行模型: <code>${model}</code>\n` +
      `${note}`,
    invalidOption: '❌ 无效的序号，请输入 1 到 9 之间的数字。如需退出请发送 /cancel。',
    kvError: '❌ 无法保存配置，未检测到绑定的 MAIL_ROUTES_KV 数据库。',
    tipSetKey: '💡 提示: 若该厂商需要 API Key，可发送 <code>/setkey ai &lt;你的Key&gt;</code> 进行绑定。如需更换模型，可发送 <code>/model</code>。',
  },

  modelCommand: {
    title: (provider: string) => `🧠 <b>【 选择 ${provider} 模型 】</b>`,
    current: (model: string) => `当前运行模型: <code>${model}</code>`,
    prompt: '请直接回复对应序号完成切换，或直接回复自定义模型名称（5分钟内有效）：',
    success: (model: string) =>
      `✅ <b>运行模型更新成功！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `当前生效模型: <code>${model}</code>`,
    invalidOption: '❌ 无效的模型序号或名称。如需退出请发送 /cancel。',
    kvError: '❌ 无法保存配置，未检测到绑定的 MAIL_ROUTES_KV 数据库。',
  },

  langCommand: {
    selectPrompt:
      '🌐 <b>【 语言偏好设置 / Language Settings 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '请选择 Telegram 消息卡片与交互指令的显示语言：\n' +
      'Please select your preferred language for notifications and commands:',
    currentLang: (name: string) => `\n📌 当前生效语言: <b>${name}</b>`,
    successAlert: (name: string) => `语言已成功切换为 ${name}！`,
    successCard: (name: string) =>
      `✅ <b>语言偏好已更新！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `当前系统语言已设置为: <b>${name}</b>\n` +
      `后续收到的新邮件推送卡片、安全警报与指令面板将即刻以该语言呈现。\n\n` +
      `💡 <i>发送 /help 可查看当前语言的完整指令字典。</i>`,
    invalidArg:
      '❌ <b>无效的语言代码！</b>\n' +
      '可用语言选项: <code>zh-CN</code> (简体中文), <code>en-US</code> (English), <code>zh-TW</code> (繁體中文), <code>ja-JP</code> (日本語), <code>ko-KR</code> (한국어), <code>pt-BR</code> (Português), <code>ru-RU</code> (Русский), <code>es-ES</code> (Español), <code>fr-FR</code> (Français), <code>de-DE</code> (Deutsch)\n' +
      '示例: <code>/lang en</code> 或直接发送 <code>/lang</code> 打开交互式菜单。',
  },

  startCommand: {
    title: '👋 <b>cf-mail2tg-aibot 邮件网关</b>',
    subtitle: '邮件转推与 AI 审信网关已就绪。',
    statusSectionTitle: '📊 <b>运行状态:</b>',
    statusRunningLabel: '运行状态',
    statusRunningValue: '在线',
    statusEngineLabel: '审信引擎',
    statusForwardLabel: '备份转发',
    statusNoForward: '未设置 (纯TG)',
    statusAliasOn: 'Gmail 别名已开启',
    statusAliasOff: '直转模式',
    statusDefenseLabel: '安全策略',
    statusDefenseValue: '拦截附件 (550) · 上限 5MB',
    guideTip: '点击下方按钮进入控制台或查看教程。',
    btnOpenMenu: '🎛️ 控制台',
    btnGuide: '📖 使用指南',
  },

  usageGuide: {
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
      '• <code>/start</code> - 🚀 概览\n' +
      '• <code>/menu</code> - 🎛️ 控制台\n' +
      '• <code>/send</code> - ✉️ 写邮件\n' +
      '• <code>/status</code> - 📊 状态\n' +
      '• <code>/routes</code> - 📂 路由\n' +
      '• <code>/keywords</code> - 🚫 拦截词\n' +
      '• <code>/export</code> - 📦 导出\n' +
      '• <code>/lang</code> - 🌐 语言',
    footerTip: '轻触消息下方按键即可快捷操作，无需手动输入指令。',
    btnBackStart: '🔙 返回总览',
    btnBackDashboard: '🎛️ 控制台',
    btnViewDocs: '🌐 查看 GitHub 详细文档',
    hubTitle: '📖 <b>使用指南</b>',
    hubSubtitle: '选一个想看的功能，或点「新手引导」手把手发第一封邮件：',
    btnTour: '🎮 新手引导',
    btnCatRead: '📬 收信与看信',
    btnCatSend: '✉️ 写信与回信',
    btnCatRoutes: '📂 路由与转发',
    btnCatSpam: '🚫 拦截与白名单',
    btnCatAi: '🤖 AI 与常用工具',
    btnCatAll: '📋 全流程总览',
    btnBackGuide: '🔙 返回指南',
    btnPrevStep: '⬅️ 上一步',
    btnNextStep: '下一步 ➡️',
    btnTrySend: '✉️ 立即写第一封邮件',
    catRead:
      '📬 <b>收信与看信</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>自动收信</b>：别人发到你域名邮箱的信，会自动推送到这里。\n' +
      '• <b>验证码置顶</b>：登录/注册验证码会单独放在最上面，点一下就能复制。\n' +
      '• <b>卡片按钮</b>：每封信下面都有按钮：\n' +
      '  - <code>↩️ 回复</code>：直接回信给发件人\n' +
      '  - <code>✨ AI 总结 / AI 翻译</code>：一键看重点或翻译成中文\n' +
      '  - <code>📋 复制正文</code> / <code>📖 全文</code>：查看或复制完整内容\n' +
      '  - <code>🔎 搜原件</code>：生成 Gmail 搜索词，快速找回原邮件\n' +
      '• <b>查历史邮件</b>：点底部「📬 最近邮件」或发 <code>/recent</code>，支持按时间、发件人、关键词筛选。',
    catSend:
      '✉️ <b>写信与回信</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>发起新邮件</b>：点「✉️ 写邮件」或发 <code>/send</code>，按提示 3 步完成：\n' +
      '  1️⃣ 选发件邮箱（也可以点自定义前缀临时起名）\n' +
      '  2️⃣ 输收件人邮箱（支持直接点常用联系人）\n' +
      '  3️⃣ 输主题和正文\n' +
      '• <b>带图片或文件</b>：输入正文时，直接发图片或文件过来即可自动附带。\n' +
      '• <b>发信名片</b>：在控制台可设置发件人署名、问候语和落款签名，发信前可一键开关。\n' +
      '• <b>二次确认</b>：发送前会展示完整预览，确认无误再点「🚀 发送」。\n' +
      '• <b>直接回信</b>：点任意邮件下方的「↩️ 回复」，发文字或图片即可。',
    catRoutes:
      '📂 <b>路由与转发</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>按前缀自动分类</b>：发到不同前缀的邮件会自动打标签（如 <code>support@</code> 归为客服，<code>admin@</code> 归为个人）。\n' +
      '• <b>自定义规则</b>：在控制台「📂 业务路由」点添加，或发 <code>/add 标签 前缀</code>；删除用 <code>/del 前缀</code>。\n' +
      '• <b>备份转发</b>：在「📬 邮箱转发」绑定你的常用邮箱（如 Gmail），收信时会自动备份一份过去。\n' +
      '• <b>Gmail 别名</b>：开启后转发地址会自动带上 <code>+标签</code>（如 <code>name+support@gmail.com</code>），方便邮箱自动归档。',
    catSpam:
      '🚫 <b>拦截与白名单</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>广告自动静音</b>：带退订链接或命中拦截词的推广邮件，会静音推送，不打扰你。\n' +
      '• <b>管理拦截词</b>：发 <code>/keywords</code> 查看全部词库，直接回复消息即可修改；发 <code>/addkeywords 词</code> 追加新词。\n' +
      '• <b>信任白名单</b>：发 <code>/whitelist</code> 查看或修改白名单。白名单发件人永不静音、直接响铃。\n' +
      '• <b>安全拦截</b>：超过 5MB 的超大邮件和危险附件会自动拒收，防止垃圾邮件占满空间。',
    catAi:
      '🤖 <b>AI 与常用工具</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>AI 开关与切换</b>：在「⚙️ 更多设置 → 🤖 AI 模型」可切换厂商、模型和超时上限；也可用 <code>/provider</code>、<code>/model</code>。\n' +
      '• <b>更新密钥</b>：用 <code>/setkey ai 你的Key</code> 或 <code>/setkey forward 邮箱</code> 随时修改。\n' +
      '• <b>导出备份</b>：点「📦 数据导出」或发 <code>/export</code>，导出历史邮件记录。\n' +
      '• <b>其他工具</b>：<code>/status</code> 看运行状态、<code>/lang</code> 换语言、<code>/setup</code> 跑配置向导、<code>/cancel</code> 随时取消当前操作。',
    catAll:
      '📋 <b>全流程总览</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>1️⃣ 收到邮件</b>\n' +
      '别人发信到你的域名邮箱 → 自动分类（验证码/账单/工作/广告）→ 广告静音、重要邮件响铃，同时转发备份邮箱。\n\n' +
      '<b>2️⃣ 看信与处理</b>\n' +
      '点开置顶验证码即可复制；点邮件下方按钮可 AI 总结、翻译、看全文或翻看「📬 最近邮件」。\n\n' +
      '<b>3️⃣ 写信与回信</b>\n' +
      '点「✉️ 写邮件」或邮件下方「↩️ 回复」→ 填好内容和附件 → 二次确认后点「🚀 发送」。\n\n' +
      '<b>4️⃣ 管理设置</b>\n' +
      '在「🎛️ 控制台」管理路由、拦截词、白名单、AI 模型、发信名片和语言。\n\n' +
      '⚡ <b>常用指令</b>：<code>/send</code> 写信 · <code>/recent</code> 最近邮件 · <code>/menu</code> 控制台 · <code>/status</code> 状态 · <code>/cancel</code> 取消',
    tour1:
      '🎮 <b>新手引导 (1/4) · 找到写邮件</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '欢迎！只需 4 步，带你发出一封完整的邮件。\n\n' +
      '<b>第一步：打开写信功能</b>\n' +
      '你可以用任意一种方式开始：\n' +
      '• 点击底部快捷键盘里的「✉️ 写邮件」\n' +
      '• 或直接发送指令 <code>/send</code>\n\n' +
      '<i>点击「下一步」看看怎么选发件人和收件人。</i>',
    tour2:
      '🎮 <b>新手引导 (2/4) · 选发件人与收件人</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>第二步：选发谁、发给谁</b>\n' +
      '1. 点一个你要用的<b>发件邮箱</b>（也可以点「✍️ 自定义前缀」临时起一个前缀）。\n' +
      '2. 输入对方的<b>收件人邮箱</b>（例如 <code>alice@example.com</code>），如果下面有常用联系人按钮，直接点一下就能选中。\n\n' +
      '<i>随时发 <code>/cancel</code> 或点「❌ 取消」都能退出。</i>',
    tour3:
      '🎮 <b>新手引导 (3/4) · 填主题、正文和附件</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>第三步：写内容（可带图/文件）</b>\n' +
      '1. 按提示输入<b>邮件主题</b>（比如：你好）。\n' +
      '2. 直接发送<b>正文内容</b>（支持多行文字）。\n' +
      '💡 <i>如果要发图片或文件，不用打字，直接把图片/文件发过来，系统会自动作为附件带上。</i>',
    tour4:
      '🎮 <b>新手引导 (4/4) · 确认并发送</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>第四步：检查并点发送</b>\n' +
      '提交正文后，你会看到一张<b>二次确认卡片</b>：\n' +
      '• 核对发件人、收件人、主题、正文和附件数量。\n' +
      '• 如果配了发信名片，还能点按钮开关署名或落款。\n' +
      '• 没问题就点「🚀 发送」，邮件立刻发出！\n\n' +
      '👇 <b>准备好了吗？点下面按钮直接实战一次：</b>',
  },

  helpCommand: {
    title: '📖 <b>【 cf-mail2tg-aibot 指令帮助 】</b>',
    menuHint: '您可直接点击左下角 <b>[Menu]</b> 按钮或发送以下指令：',
    keysSectionTitle: '🔑 <b>状态与配置指令:</b>',
    settingsDesc: '• <code>/settings</code> - 打开交互式设置控制台',
    configDesc: '• <code>/status</code> - 查看运行状态与密钥详情 (带脱敏掩码)',
    providerDesc: '• <code>/provider</code> - 交互式切换大模型厂商',
    modelDesc: '• <code>/model</code> - 交互式切换当前厂商的运行模型',
    setkeyAiDesc: '• <code>/setkey ai &lt;key&gt;</code> - 手机端热更新通用大模型 API Key',
    setkeyMinimaxDesc: '• <code>/setkey minimax &lt;key&gt;</code> - 手机端热更新 MiniMax 密钥',
    setkeyForwardDesc: '• <code>/setkey forward &lt;email&gt;</code> - 手机端热更新备份邮箱',
    resetkeyDesc: '• <code>/resetkey &lt;minimax|forward&gt;</code> - 重置动态覆盖回退默认值',
    keywordsSectionTitle: '📋 <b>营销关键词与防垃圾指令:</b>',
    keywordsDesc: '• <code>/keywords</code> - 查看并一键复制全部营销关键词',
    addkeywordsDesc: '• <code>/addkeywords</code> - 增量安全追加关键词（绝不覆盖已有词）',
    resetkeywordsDesc: '• <code>/resetkeywords</code> - 恢复系统默认基线关键词',
    routesSectionTitle: '🔀 <b>域名路由与画像指令:</b>',
    routesDesc: '• <code>/routes</code> - 查看所有已生效的内置与 KV 路由规则',
    addDesc: '• <code>/add 标签 前缀 [目标]</code> - 添加新地址分流规则',
    delDesc: '• <code>/del 前缀</code> - 删除自定义路由规则（带二次确认）',
    langSectionTitle: '🌐 <b>国际化与多语言:</b>',
    langDesc: '• <code>/lang [语言代码]</code> - 切换 Bot 与邮件卡片的显示语言',
    setupSectionTitle: '🛠️ <b>配置向导与会话:</b>',
    setupDesc: '• <code>/setup</code> - 启动交互式 2 步配置向导',
    cancelDesc: '• <code>/cancel</code> - 随时取消当前进行中的向导会话',
    footerTip: '💡 <i>提示: 您也可以随时直接回复 Bot 发送的任何关键词列表消息进行快捷修改。</i>',
  },

  configCommand: {
    title: '📊 <b>【 系统运行状态 】</b>',
    llmTitle: '🤖 <b>大模型审信 (LLM):</b>',
    llmProvider: (provider: string) => `  • 模型厂商: <b>${provider}</b>`,
    llmReady: (source: string) => `  • 绑定状态: ✅ 已就绪 ${source}`,
    llmNotConfigured: '  • 绑定状态: ⚪ 未配置 (当前使用本地正则嗅探)',
    llmMaskedKey: (key: string) => `  • 密钥脱敏: <code>${key}</code>`,
    llmModel: (model: string) => `  • 运行模型: <code>${model}</code>`,
    forwardTitle: '📥 <b>备份转发:</b>',
    forwardTarget: (target: string, source: string) => `  • 目标邮箱: <code>${target}</code> ${source}`,
    forwardNotConfigured: '  • 目标邮箱: ⚪ 未配置 (纯TG模式)',
    forwardAliasesActive: '  • 别名分流: ✅ 已开启 (+tag)',
    forwardAliasesDisabled: '  • 别名分流: ⚪ 已停用',
    kvTitle: '🗄️ <b>KV 数据库 (MAIL_ROUTES_KV):</b>',
    kvConnected: '  • 连接状态: ✅ 已连接',
    kvNotConnected: '  • 连接状态: ❌ 未连接',
    kvKeywordsCount: (count: number) => `  • 拦截关键词: <b>${count}</b> 个`,
    kvCustomRulesCount: (count: number) => `  • 自定义路由: <b>${count}</b> 条`,
    securityTitle: '🛡️ <b>安全策略:</b>',
    securityBlockAll: '  • 附件拦截: 🔴 全量拒信 (SMTP 550)',
    securityHighRiskOnly: '  • 附件拦截: 🟢 仅拦截高危格式',
    securityMaxCap: (size: string) => `  • 体积上限: <b>${size}</b> (SMTP 552)`,
    securityMarketingPolicy: (policy: string) =>
      `  • 营销推送策略: <code>${policy === 'mute' ? '完全不推TG (mute)' : '静默不响铃 (silent)'}</code>`,
    systemLangTitle: '🌐 <b>系统显示语言:</b>',
    systemLangDesc: (name: string, source: string) => `  • 当前语言: <b>${name}</b> ${source}`,
    shortcutsTitle: '💡 <b>快捷更新指令:</b>',
    shortcutProvider: '• <code>/provider</code> - 交互式切换大模型厂商',
    shortcutModel: '• <code>/model</code> - 交互式切换大模型版本',
    shortcutSetkeyAi: '• <code>/setkey ai &lt;API_KEY&gt;</code> - 热更新当前大模型密钥',
    shortcutSetkeyMinimax: '• <code>/setkey minimax &lt;API_KEY&gt;</code> - 热更新大模型密钥',
    shortcutSetkeyForward: '• <code>/setkey forward &lt;邮箱地址&gt;</code> - 热更新备份邮箱',
    shortcutSetkeyResend: '• <code>/setkey resend re_...</code> - 绑定 Resend 发信密钥',
    shortcutResetkeyMinimax: '• <code>/resetkey minimax</code> - 清除密钥动态覆盖并回退',
    shortcutResetkeyForward: '• <code>/resetkey forward</code> - 清除备份邮箱动态覆盖',
    shortcutResetkeyResend: '• <code>/resetkey resend</code> - 重置 Resend 发信密钥',
    shortcutLang: '• <code>/lang</code> - 切换系统显示语言 (支持10种主流语言)',
    llmFreeReady: '(边缘免密·就绪)',
    resendTitle: '📤 <b>【 快捷回复通道 (Resend) 】</b>',
    resendReady: (maskedKey: string, source: string) => `  • 发信状态: 🟢 已就绪 <code>${maskedKey}</code> ${source}`,
    resendNotBound: '  • 发信状态: ⚪ 未绑定 (发送 <code>/setkey resend re_...</code> 开启回复)',
  },

  setkeyCommand: {
    helpTitle: '💡 <b>【 密钥配置说明 】</b>',
    helpUsage: '<b>格式:</b> <code>/setkey &lt;类型&gt; &lt;值&gt;</code>',
    helpAi: '• <b>更新通用大模型密钥:</b>\n  <code>/setkey ai sk-your-api-key</code>',
    helpResend: '• <b>更新 Resend 邮件回复发信密钥:</b>\n  <code>/setkey resend re_your-api-key</code>',
    helpMinimax: '• <b>更新 MiniMax 密钥:</b>\n  <code>/setkey minimax sk-your-api-key</code>',
    helpForward: '• <b>更新备份邮箱:</b>\n  <code>/setkey forward your-inbox@gmail.com</code>',
    helpTip: '💡 <i>更新后即刻保存在 KV 并在边缘端实时生效。</i>',
    kvError: '❌ <b>系统错误:</b> 未绑定 MAIL_ROUTES_KV 数据库。',
    successAi: (maskedKey: string) =>
      `✅ <b>AI 密钥已更新</b>\n` +
      `脱敏预览: <code>${maskedKey}</code>`,
    successResend: (maskedKey: string) =>
      `✅ <b>Resend API Key 绑定成功！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `已持久化保存至 KV，脱敏预览: <code>${maskedKey}</code>\n` +
      `后续点击邮件卡片下方的【↩️ 回复邮件】即可自动向外发信。`,
    resendKeyEmpty: '❌ Key 不能为空，请提供有效的 Resend API Key:',
    successMinimax: (maskedKey: string) =>
      `✅ <b>AI 密钥已更新</b>\n` +
      `脱敏预览: <code>${maskedKey}</code>`,
    successForward: (email: string) =>
      `✅ <b>备份邮箱已更新</b>\n` +
      `目标地址: <code>${email}</code>\n` +
      `⚠️ <i>请确保该邮箱已在 Cloudflare Email Routing 完成验证。</i>`,
    invalidForwardEmail: (input: string) => `❌ 邮箱格式不合法: <code>${input}</code>`,
    unsupportedType: (type: string) =>
      `❌ <b>不支持的配置类型:</b> 「<code>${type}</code>」\n目前支持 <code>ai</code>、<code>resend</code>、<code>minimax</code> 或 <code>forward</code>。`,
  },

  resetkeyCommand: {
    helpTitle: '💡 <b>【 密钥重置说明 】</b>',
    helpUsage: '<b>格式:</b> <code>/resetkey &lt;minimax|forward&gt;</code>',
    helpDesc: '删除 KV 中的动态覆盖项，恢复使用环境变量中的初始默认值。',
    kvError: '❌ <b>系统错误:</b> 未绑定 MAIL_ROUTES_KV 数据库。',
    successReset: (subType: string) =>
      `🔄 <b>已重置 ${subType} 动态配置！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `已清除 KV 动态覆盖，系统已自动回退至环境变量中的初始默认配置。`,
  },

  keywordsCommand: {
    title: '📋 <b>【 当前垃圾拦截词库 】</b>',
    countDesc: (count: number) => `当前生效关键词共 <b>${count}</b> 个。`,
    instructions:
      '💡 <b>修改方式（复制修改后【直接回复本条消息】）：</b>\n' +
      '1. 单击下方灰色代码块，在手机或电脑上一键复制全部内容；\n' +
      '2. 选择<b>「回复 (Reply)」本条消息</b>（或直接发送 <code>setkeywords ...</code>），粘贴并按需增删关键字（<b>一行一个关键字</b>）；\n' +
      '3. 发送后网关将自动全量更新并即刻在边缘生效！',
    emptyError:
      '❌ <b>更新失败:</b> 未检测到任何有效关键词。\n请输入至少一个关键词（每行一个），支持直接回复修改。',
    kvError: '❌ <b>系统错误:</b> 未绑定 MAIL_ROUTES_KV 数据库。',
    successUpdate: (count: number, preview: string, moreCount: string) =>
      `✅ <b>已更新 ${count} 个拦截词</b>\n\n` +
      `<code>${preview}${moreCount}</code>`,
    moreItemsCount: (count: number) => ` 等共 ${count} 个`,
    updateError: '❌ <b>更新失败:</b> 保存至数据库时出现异常。',
    addHelpTitle: '💡 <b>【 添加关键词说明 】</b>',
    addHelpUsage: '<b>格式:</b> <code>/addkeywords 关键词1\n关键词2</code>',
    addHelpDesc: '自动去重并合并至现有词库，保留原有关键词。',
    successAppend: (addedCount: number, totalCount: number, preview: string) =>
      `✅ <b>已新增 ${addedCount} 个拦截词</b>（共 ${totalCount} 个）\n\n` +
      `<code>${preview}</code>`,
    appendError: '❌ <b>添加失败:</b> 保存至数据库时出现异常。',
    resetSuccess: (count: number) =>
      `🔄 <b>【营销关键词已重置为默认基线】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `已恢复系统预设的 <b>${count}</b> 个中英文标准营销关键词。`,
  },

  whitelistCommand: {
    title: '⭐ <b>【 邮件信任白名单库 】</b>',
    countDesc: (count: number) => `当前生效白名单条目共 <b>${count}</b> 条。`,
    instructions:
      '💡 <b>修改方式（复制修改后【直接回复本条消息】）：</b>\n' +
      '1. 单击下方灰色代码块，在手机或电脑上一键复制全部内容；\n' +
      '2. 选择<b>「回复 (Reply)」本条消息</b>（或发送 <code>setwhitelist ...</code>），粘贴并按需增删邮箱或域名（<b>一行一个邮箱或@域名</b>）；\n' +
      '3. 白名单发件人<b>不会被判定为营销邮件</b>，且跳过 AI 调用。',
    emptyError:
      '❌ <b>更新失败:</b> 未检测到任何有效白名单条目。\n请输入至少一个邮箱或域名（每行一个）。',
    kvError: '❌ <b>系统错误:</b> 未绑定 MAIL_ROUTES_KV 数据库。',
    successUpdate: (count: number, preview: string, moreCount: string) =>
      `✅ <b>已更新 ${count} 条白名单</b>\n\n` +
      `<code>${preview}${moreCount}</code>`,
    moreItemsCount: (count: number) => ` 等共 ${count} 条`,
    updateError: '❌ <b>更新失败:</b> 保存至数据库时出现异常。',
    addHelpTitle: '💡 <b>【 添加白名单说明 】</b>',
    addHelpUsage: '<b>格式:</b> <code>/addwhitelist 邮箱1\n邮箱2</code> 或 <code>/addwhitelist @domain.com</code>',
    addHelpDesc: '自动去重并合并至现有白名单，保留原有条目。',
    successAppend: (addedCount: number, totalCount: number, preview: string) =>
      `✅ <b>已新增 ${addedCount} 条白名单</b>（共 ${totalCount} 条）\n\n` +
      `<code>${preview}</code>`,
    appendError: '❌ <b>添加失败:</b> 保存至数据库时出现异常。',
    resetSuccess: (count: number) =>
      `🔄 <b>【信任白名单已重置为默认基线】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `已恢复默认预设，管理员邮箱已自动作为安全基线予以信任。`,
  },

  routesCommand: {
    title: '📋 <b>【 当前分流规则库 】</b>',
    presetBaselineTitle: '🔹 <b>系统预设基线画像:</b>',
    fallbackGeneric: '• <i>(其余未匹配地址)</i> ➔ 🏷️ <b>通用</b>',
    customRulesTitle: '🔸 <b>动态自定义规则 (KV 存储):</b>',
    noCustomRules: '<i>(暂无自定义规则，可使用 add 个人 xxx 快速添加)</i>',
    addHelpTitle: '💡 <b>【 添加规则说明 】</b>',
    addHelpUsage:
      '<b>格式:</b> <code>add &lt;标签&gt; &lt;前缀&gt; [转发邮箱]</code>\n\n' +
      '• <b>标签限定:</b> <code>个人</code>、<code>通用</code>、<code>免费产品</code>、<code>付费产品</code>、<code>商业支持</code>\n' +
      '• <b>前缀说明:</b> 例如输入 <code>support</code> 对应 <code>support@你的域名</code>\n' +
      '• <b>转发邮箱:</b> 可选，未提供时默认使用主转发邮箱\n\n' +
      '<b>示例:</b>\n' +
      '• <code>add 个人 blog</code>\n' +
      '• <code>add 商业支持 help user@domain.com</code>',
    addMissingPrefix:
      '❌ <b>添加失败:</b> 缺少前缀参数。\n正确格式: <code>add &lt;标签&gt; &lt;前缀&gt; [转发邮箱]</code>',
    addInvalidTag: (allowed: string, input: string) =>
      `❌ <b>添加失败:</b> 标签必须为 [${allowed}] 之一。\n您输入的标签为「<code>${input}</code>」，请检查后重试。`,
    addInvalidPrefix: (prefix: string) =>
      `❌ <b>添加失败:</b> 邮箱前缀「<code>${prefix}</code>」格式不合法，仅支持字母、数字、点及减号。`,
    addSuccess: (prefix: string, tag: string, forward: string) =>
      `✅ <b>新路由规则添加成功！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `📬 <b>目标前缀:</b> <code>${prefix}</code>\n` +
      `🏷️ <b>归属标签:</b> ${tag}\n` +
      `📥 <b>转发目标:</b> <code>${forward || '(未配置独立转发，纯TG通知)'}</code>\n\n` +
      `💡 <i>Catch-all 开启后，发往该前缀的邮件将即刻按此规则分流。</i>`,
    delHelpTitle: '💡 <b>【 删除规则说明 】</b>',
    delHelpUsage: '<b>格式:</b> <code>del &lt;前缀&gt;</code>\n<b>示例:</b> <code>del blog</code>',
    delNotFound: (prefix: string) =>
      `⚠️ <b>未找到规则:</b> 数据库中未找到前缀为 <code>${prefix}</code> 的自定义规则。`,
    delConfirmPrompt: (prefix: string, tag: string, forward: string) =>
      `⚠️ <b>请二次确认是否删除规则？</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `📬 <b>目标前缀:</b> <code>${prefix}</code>\n` +
      `🏷️ <b>当前标签:</b> ${tag}\n` +
      `📥 <b>转发目标:</b> <code>${forward || '(无独立转发)'}</code>\n\n` +
      `⚠️ <i>请点击下方按钮确认，点击后将从数据库彻底抹除！</i>`,
    delBtnConfirm: '🔴 确认删除',
    delBtnCancel: '⚪ 取消',
    delAlertDeleted: '已从数据库彻底删除',
    delAlertNotFound: '未找到该规则',
    delSuccessText: (prefix: string) =>
      `🗑️ <b>已彻底删除规则！</b>\n━━━━━━━━━━━━━━━━━━\n前缀 <code>${prefix}</code> 相关的路由与分流配置已完全从数据库抹除。`,
    delNotFoundText: (prefix: string) =>
      `⚠️ <b>删除失败:</b> 未在数据库中找到 <code>${prefix}</code>，可能已被删除。`,
    delAlertCancelled: '操作已取消',
    delCancelledText: (prefix: string) =>
      `❌ 已取消，<code>${prefix}</code> 规则保持不变。`,
  },

  setupCommand: {
    startWizardText:
      `🚀 <b>【 快速配置向导 (1/2) · 备份邮箱 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `2 步完成基础配置（发送 <code>skip</code> 可跳过当前步，<code>/cancel</code> 退出）。\n\n` +
      `<b>第 1 步：设置备份邮箱</b>\n` +
      `收到邮件时顺便转发一份到你的常用邮箱（如 Gmail），需先在 Cloudflare Email Routing 验证该地址。\n\n` +
      `👉 请回复邮箱地址（如 <code>yourname@gmail.com</code>），或发 <code>skip</code> 跳过：`,
    cancelSuccess:
      `❌ <b>已退出配置向导</b>\n` +
      `未保存的配置保持不变，随时发 <code>/setup</code> 可重新开始。`,
    skipStep1Text:
      `⏭️ <b>已跳过备份邮箱。</b>\n\n` +
      `🚀 <b>【 快速配置向导 (2/2) · 选择 AI 厂商 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>第 2 步：选择 AI 厂商与密钥（可选）</b>\n` +
      `用于智能分类邮件、提取验证码、总结与翻译。\n` +
      `• 选 <b>Workers AI</b>：完全免费、免填 Key，点击即完成！\n` +
      `• 选其他厂商：点击下方厂商后输入对应 API Key（之后也可用 <code>/provider</code> 随时切换）。\n\n` +
      `👉 请点击下方按钮选择 AI 厂商，或发 <code>skip</code> 使用本地规则完成配置：`,
    formatErrorStep1: (input: string) =>
      `❌ <b>邮箱格式不对：</b><code>${input}</code>\n` +
      `请输入正确邮箱（如 <code>mymail@gmail.com</code>），或发 <code>skip</code> 跳过：`,
    successStep1Text: (email: string) =>
      `✅ <b>已保存备份邮箱：</b><code>${email}</code>\n\n` +
      `🚀 <b>【 快速配置向导 (2/2) · 选择 AI 厂商 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>第 2 步：选择 AI 厂商与密钥（可选）</b>\n` +
      `用于智能分类邮件、提取验证码、总结与翻译。\n` +
      `• 选 <b>Workers AI</b>：完全免费、免填 Key，点击即完成！\n` +
      `• 选其他厂商：点击下方厂商后输入对应 API Key（之后也可用 <code>/provider</code> 随时切换）。\n\n` +
      `👉 请点击下方按钮选择 AI 厂商，或发 <code>skip</code> 使用本地规则完成配置：`,
    step2Card:
      `🚀 <b>【 快速配置向导 (2/2) · 选择 AI 厂商 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>第 2 步：选择 AI 厂商与密钥（可选）</b>\n` +
      `用于智能分类邮件、提取验证码、总结与翻译。\n` +
      `• 选 <b>Workers AI</b>：完全免费、免填 Key，点击即完成！\n` +
      `• 选其他厂商：点击下方厂商后输入对应 API Key（之后也可用 <code>/provider</code> 随时切换）。\n\n` +
      `👉 请点击下方按钮选择 AI 厂商，或发 <code>skip</code> 使用本地规则完成配置：`,
    skipStep2Text: (fwdText: string, mmxText: string) =>
      `⏭️ <b>已跳过 AI 配置。</b>\n\n` +
      `🎉 <b>【 配置完成 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• 备份邮箱: ${fwdText}\n` +
      `• AI 分类: ${mmxText}\n\n` +
      `💡 <i>之后可随时发送 <code>/provider</code> 切换 AI 厂商，或点击下方按钮进控制台、看指南。</i>`,
    keyEmptyError:
      `❌ <b>API Key 不能为空</b>\n请回复有效 Key，或发 <code>skip</code> 跳过：`,
    successStep2Text: (maskedKey: string, fwdText: string) =>
      `✅ <b>已保存 AI 密钥：</b><code>${maskedKey}</code>\n\n` +
      `🎉 <b>【 配置完成 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• 备份邮箱: ${fwdText}\n` +
      `• AI 分类: ✅ 已就绪 (<code>${maskedKey}</code>)\n\n` +
      `💡 <i>现在可以点下方按钮进控制台、看指南，或直接体验发第一封邮件。</i>`,
    kvRequiredError: `⚠️ <b>系统错误:</b> 未绑定 MAIL_ROUTES_KV，无法启动向导。`,
    notConfiguredPureTg: '⚪ 未设置 (仅 TG 收信)',
    notConfiguredRegexFallback: '⚪ 未设置 (使用本地规则)',
    readyWithMask: (masked: string) => `✅ 已就绪 (<code>${masked}</code>)`,
    btnWorkersAiFree: '⚡ Workers AI (免费免 Key)',
    btnSkipStep: '⏭️ 跳过此步',
    step2FreeCompleteText: (providerName: string, model: string, fwdText: string) =>
      `✅ <b>已启用免费边缘 AI：</b><b>${providerName}</b>\n\n` +
      `🎉 <b>【 配置完成 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• 备份邮箱: ${fwdText}\n` +
      `• AI 厂商: <b>${providerName}</b> (<code>${model}</code>)\n` +
      `• 密钥状态: 🟢 免 Key 原生就绪\n\n` +
      `💡 <i>之后随时可用 <code>/provider</code> 切换其他厂商，现在可以点下方按钮体验全部功能！</i>`,
    step3KeyPrompt: (providerName: string, model: string) =>
      `🔑 <b>【 快速配置向导 (2/2) · 填写 API Key 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• 已选厂商: <b>${providerName}</b>\n` +
      `• 默认模型: <code>${model}</code>\n\n` +
      `👉 请直接回复该厂商的 <b>API Key</b>（消息将自动撤回保护隐私），或点击/发送 <code>skip</code> 稍后再配置：`,
    successStep3Text: (providerName: string, model: string, maskedKey: string, fwdText: string) =>
      `✅ <b>已保存 AI 密钥：</b><code>${maskedKey}</code>\n\n` +
      `🎉 <b>【 配置完成 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• 备份邮箱: ${fwdText}\n` +
      `• AI 厂商: <b>${providerName}</b> (<code>${model}</code>)\n` +
      `• AI 状态: ✅ 已就绪 (<code>${maskedKey}</code>)\n\n` +
      `💡 <i>现在可以点下方按钮进控制台、看指南，或直接体验发第一封邮件。</i>`,
    step2InvalidProvider: '⚠️ 请点击上方按钮选择 AI 厂商，或发送 <code>1~9</code> / 厂商名，或发送 <code>skip</code> 跳过：',
    freeNoKeyStatus: '🟢 免 Key 运行 (已就绪)',
  },

  emailCard: {
    intentTags: {
      验证: '验证',
      营销: '营销',
      告警: '告警',
      账单: '账单',
      工作: '工作',
      日常: '日常',
      业务: '业务',
      通知: '通知',
    },
    personaTags: {
      个人: '个人',
      客服: '客服',
      商务: '商务',
      产品: '产品',
      通用: '通用',
      免费产品: '免费产品',
      付费产品: '付费产品',
      商业支持: '商业支持',
    },
    newEmailTitle: (intentTag: string, targetName: string) =>
      `<b>【新邮件 · ${intentTag} · ${targetName}】</b>`,
    verificationCode: '验证码',
    copyHint: '轻触直接复制',
    businessType: '收信身份',
    recipientDomain: '收信站点',
    targetEmail: '目标邮箱',
    senderFrom: '发件来源',
    authSPFDKIMPass: '🛡️ <b>鉴真:</b> <code>SPF/DKIM 通过</code>',
    authSPFOnly: '🛡️ <b>鉴真:</b> <code>SPF 通过 · DKIM 未校验</code>',
    authDKIMOnly: '🛡️ <b>鉴真:</b> <code>SPF 未校验 · DKIM 通过</code>',
    authFailed: '🚨 <b>鉴真:</b> <code>SPF/DKIM 未通过 (疑似仿冒)</code>',
    authUnknown: '🛡️ <b>鉴真:</b> <code>未知签名</code>',
    aiRfcUnsubShortCircuit: '🏷️ <b>规则:</b> <code>退订头命中 (免AI)</code>',
    aiWhitelistShortCircuit: '⭐ <b>白名单:</b> <code>直通 (免AI)</code>',
    aiKeywordShortCircuit: (keyword: string) =>
      `🏷️ <b>规则:</b> <code>关键词 [${keyword}] (免AI)</code>`,
    aiMarketing: '🤖 <b>分类:</b> <code>营销推广 (静默)</code>',
    aiVerification: '🤖 <b>分类:</b> <code>验证码 (强提醒)</code>',
    aiSecurity: '🤖 <b>分类:</b> <code>安全告警 (紧急)</code>',
    aiBilling: '🤖 <b>分类:</b> <code>财务账单 (响铃)</code>',
    aiNotification: '🤖 <b>分类:</b> <code>系统通知 (静默)</code>',
    aiWork: '🤖 <b>分类:</b> <code>工作往来 (响铃)</code>',
    aiDaily: '🤖 <b>分类:</b> <code>日常沟通 (响铃)</code>',
    aiImportant: '🤖 <b>分类:</b> <code>重要信件 (响铃)</code>',
    aiErrorFallback: (detail: string) =>
      `🤖 <b>AI 状态:</b> <code>⚠️ 调用失败: ${detail} (保底响铃)</code>`,
    aiRegexVerification: '🏷️ <b>规则:</b> <code>特征匹配验证码 (响铃)</code>',
    subjectLabel: '主　　题',
    noSubject: '(无主题)',
    unknownSender: '未知发件人',
    attachmentsLabel: '附　　件',
    attachmentsSynced: '已同步至邮箱',
    attachmentsUnit: (count: number) => ` 等共 ${count} 个文件`,
    unnamedAttachment: '未命名附件',
    snippetLabel: '邮件摘要',
    noTextContent: '(无纯文本正文内容)',
    snippetFolded: (max: number) => `... (仅展示前 ${max} 字)`,
    backupStatusLabel: '备份状态',
    backupSynced: (base: string, alias?: string) =>
      `<code>已转发 ${base}${alias ? ` · ${alias}` : ''}</code>`,
    backupFailed: (error: string) => `<code>⚠️ 转发失败 (${error})</code>`,
    backupPureTG: '<code>纯 TG 模式</code>',
    replyContactLabel: '回复联系',
    btnReply: '↩️ 回复',
    btnViewFull: '📖 全文',
    btnLocateKeywords: '🔎 搜原件',
    locateTitle: '🔎 <b>【 备份邮箱定位关键词 】</b>',
    locateTip: '点击复制后粘贴到 Gmail 搜索：',
    locateExactLabel: '精确唯一匹配 (推荐)',
    locateFallbackLabel: '发件人 + 主题匹配',
    btnOpenGmailSearch: '🌐 在 Gmail 网页版中搜索',
  },

  securityAlerts: {
    reasonLabel: '拦截原因',
    actionLabel: '防御动作',
    triggerLabel: '触发原因',
    defenseStatusLabel: '防御状态',
    sizeCapTitle: '超大邮件拦截',
    sizeCapReason: (size: string, cap: string) =>
      `邮件体积为 <b>${size}</b>，超出网关安全上限 (${cap})`,
    sizeCapAction: '已向发件方返回 SMTP 552 拒信退回，<b>未转入备份邮箱 (0 空间消耗)</b>。',
    sizeCapTip: '建议发件人通过网盘或 GitHub 链接分享超大文件。',
    attachmentTitle: '危险附件策略拦截',
    attachmentReason: '触发附件安全防御',
    attachmentDetected: '检测附件',
    attachmentAction: '已向发信方返回 SMTP 550 拒信，<b>未转入备份邮箱 (0 空间占用)</b>。',
    rateLimitTitle: '邮件中继 · 频控限流预警',
    rateLimitHighFreqSender: '高频发信',
    rateLimitReason: '短时间内来信频次超限',
    rateLimitStatusForwarded: (base: string, alias?: string) =>
      `该邮件已安全直转备份邮箱 (<code>${base}</code>${alias ? ` · 别名 <code>${alias}</code>` : ''})`,
    rateLimitStatusFailed: (error: string) => `⚠️ 转寄失败: ${error}`,
    rateLimitStatusPureTG: '纯TG通知模式 (无转存邮箱)',
    rateLimitTip: '为免打扰与防 TG 429 频控，本周期内已暂停该来源的推送，后续信件请移步备份邮箱查阅。',
  },

  replyCard: {
    promptTitle: '✉️ <b>回复邮件</b>',
    successTitle: '✅ <b>回复已发送</b>',
    errorTitle: '❌ <b>回复发送失败</b>',
    labelFrom: '发件身份',
    labelTo: '回复对象',
    labelSubject: '邮件主题',
    labelCert: '发信凭证',
    labelSummary: '回复内容',
    inputPrompt: '💬 <i>请直接发送回复内容（支持文字、图片、文件或表情包）：</i>',
    cancelTip: '',
    footerNote: '',
    toastActivated: '已激活邮件回复，请输入内容',
    emptyBodyError: '❌ 回复内容不能为空，请重新发送文字正文:',
    noKeySessionTerminated: '❌ 未检测到 Resend API Key，回复会话已终止。',
    noKeyCard:
      `⚠️ <b>【 未配置发信密钥 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `系统检测到您尚未绑定 Resend API Key，无法向外回复邮件。\n\n` +
      `💡 <b>快捷配置:</b>\n` +
      `1. 前往 resend.com 获取 API Key\n` +
      `2. 直接向机器人发送: <code>/setkey resend re_xxxxxx</code>\n` +
      `配置完成后即可随时一键回复！`,
    replyFailedCard: (error: string) =>
      `❌ <b>【 邮件回复发送失败 】</b>\n• <b>错误详情:</b> <code>${error}</code>`,
    sessionExpiredToast: '❌ 回复会话已失效，请重新点击回复',
  },

  composeCard: {
    selectSenderTitle: '✉️ <b>写邮件 · 选择发件人</b>',
    selectSenderPrompt: '请选择发信路由身份，或点击自定义前缀：',
    selectSenderTip: '<i>💡 点击下方按钮直接选择：</i>',
    stepToTitle: '✉️ <b>写邮件 (1/3) 收件人</b>',
    stepToPrompt: '💬 <i>请输入收件人邮箱（如 alice@example.com）：</i>',
    stepToSuggestPrompt: '💡 <i>点击下方按钮选择联系人，或直接回复新邮箱：</i>',
    recipientTagWhitelist: '⭐ 白名单:',
    recipientTagOutbound: '📤 最近发信:',
    recipientTagInbound: '📥 最近来信:',
    btnWhitelistContacts: (count: number) => `⭐ 白名单 (${count})`,
    btnRecentContacts: (count: number) => `🕒 最近联系人 (${count})`,
    btnBackSuggested: '⬅️ 返回推荐',
    btnPagePrev: '⬅️ 上一页',
    btnPageNext: '下一页 ➡️',
    toViewWhitelistHeader: (count: number, page: number, totalPages: number) =>
      `• <b>⭐ 白名单联系人：</b> 共 ${count} 个（第 ${page}/${totalPages} 页）`,
    toViewRecentHeader: (count: number, page: number, totalPages: number) =>
      `• <b>🕒 最近联系人：</b> 共 ${count} 个（第 ${page}/${totalPages} 页）`,
    toViewEmptyWhitelist: '暂无白名单邮箱联系人',
    toViewEmptyRecent: '暂无最近联系人记录',
    stepSubjectTitle: '✉️ <b>写邮件 (2/3) 主题</b>',
    stepSubjectPrompt: '💬 <i>请输入邮件主题：</i>',
    stepBodyTitle: '✉️ <b>写邮件 (3/3) 正文</b>',
    stepBodyPrompt: '💬 <i>请输入邮件正文内容（支持文字、图片、文件或表情包）：</i>',
    confirmTitle: '🚀 <b>【 发送邮件二次确认 】</b>',
    confirmPrompt: '<i>可继续发送图片/文件/表情包追加附件，或确认无误后点击发送</i>',
    confirmCountdownPrompt: (seconds: number) =>
      `⏳ <b>将在 ${seconds} 秒后自动发送</b>\n<i>可点击下方按钮立即发送、暂停或取消</i>`,
    confirmCountdownPausedPrompt: '⏸ <b>自动发送已暂停</b>\n<i>确认无误后请手动点击发送或取消</i>',
    btnPauseAutoSend: '⏸ 暂停自动发送',
    toastAutoSendPaused: '⏸ 已暂停自动发送，请手动确认',
    unconfirmedReminderCard: (to: string, subject: string, seconds: number) =>
      `⏰ <b>【 待确认发送提醒 】</b>\n━━━━━━━━━━━━━━━━━━\n您有一封邮件已等待 <code>${seconds}</code> 秒尚未确认发送：\n• <b>收件人：</b> <code>${to}</code>\n• <b>主题：</b> <b>${subject}</b>\n━━━━━━━━━━━━━━━━━━\n<i>可直接点击下方按钮确认发送或取消</i>`,
    successTitle: '✅ <b>邮件已发送</b>',
    errorTitle: '❌ <b>邮件发送失败</b>',
    btnConfirmSend: '🚀 发送',
    btnCancel: '❌ 取消',
    btnCustomPrefix: '✍️ 自定义前缀',
    customPrefixTitle: '✍️ <b>【 发送新邮件 · 输入自定义发信前缀 】</b>',
    customPrefixPrompt: '💬 <i>请输入您希望使用的发件人前缀（例如：hello 或 dev）：\n发信地址将自动组合为 <code>&lt;前缀&gt;@domain</code></i>',
    customPrefixDomainLabel: (domain: string) => `🌐 <b>发信域名:</b> <code>@${domain}</code>`,
    customPrefixBody: (domain: string) =>
      `💬 <i>请输入您希望使用的发信前缀（例如：hello 或 dev）：</i>\n` +
      `发件地址将自动组合为 <code>&lt;前缀&gt;@${domain}</code>。\n\n` +
      `<i>（发送 /cancel 或点击下方按钮可随时取消）</i>`,
    invalidEmailAlert: '❌ 邮箱地址格式无效，请重新输入（如 alice@example.com），或发送 /cancel 取消发信。',
    invalidPrefixAlert: '❌ 前缀格式无效（仅支持英文字母、数字及点减下划线），请重新输入，或发送 /cancel 取消。',
    noApiKeyAlert: '⚠️ 尚未配置 Resend API Key，无法主动外发邮件。',
    noKeyCard:
      `⚠️ <b>【 未配置 Resend 发信服务密钥 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `系统检测到您尚未配置 <code>RESEND_API_KEY</code>，暂时无法主动外发邮件。\n\n` +
      `💡 <b>配置指引:</b>\n` +
      `1. 前往 <a href="https://resend.com/api-keys">Resend 控制台</a> 获取发信 API Key；\n` +
      `2. 直接发送指令: <code>/setkey resend re_xxxxxx</code> 即可秒级热更新生效；\n` +
      `3. 或在 Cloudflare Workers 后台绑定 <code>RESEND_API_KEY</code> 环境变量。`,
    senderPickedToast: (sender: string) => `已选定身份: ${sender}`,
    recipientPickedToast: (recipient: string) => `已选收件人: ${recipient}`,
    sessionExpiredToast: '⚠️ 发信会话已失效，请重新发起',
    invalidRecipientToast: '⚠️ 无效的收件人地址',
    sameAddressToast: '⚠️ 发件人和收件人不能完全相同',
    emptyBodyPrompt: '❌ 邮件正文不能为空，请输入内容或直接发送图片/文件，或发送 /cancel 取消。',
    attachmentSummaryLine: (count: number, names: string, size: string) =>
      `• <b>含 ${count} 个附件:</b> ${names} (${size})`,
    bodyPreviewLabel: '📝 <b>正文预览:</b>',
    summaryLabel: '📝 <b>邮件摘要:</b>',
    errorDetailLabel: '错误详情',
    resendErrorTip: '💡 <i>请检查 Resend 控制台是否已完成发件域名解析验证，或发送 /setkey resend 检查发信密钥。</i>',
    resendSetKeyPrompt:
      '🔑 <b>【 绑定 Resend 发信 API Key 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '💬 <i>请直接在输入框发送您的 Resend API Key（格式如 <code>re_123456789...</code>）：</i>\n\n' +
      '<i>（发送 /cancel 可随时取消操作）</i>',
    resendKeyEmptyError: '❌ Key 不能为空，请重新发送有效的 API Key:',
    resendKeyBound: (maskedKey: string) =>
      `✅ <b>Resend API Key 绑定成功！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `已持久化保存至 KV，脱敏预览: <code>${maskedKey}</code>\n` +
      `后续即可随时使用 <code>/send</code> 主动发信或一键回复。\n`,
    resendSetCmdHelp:
      '🔑 <b>【 配置 Resend 发信密钥 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '用法: <code>/setresend re_your-api-key</code>\n\n' +
      '或直接点击菜单中的设置绑定。',
    resendSetCmdSuccess: (maskedKey: string) =>
      `✅ <b>Resend API Key 配置成功！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `脱敏预览: <code>${maskedKey}</code>\n` +
      `现在您可以随时使用 <code>/send</code> 发起新邮件或点击通知卡片一键回复！\n`,
  },

  senderProfile: {
    btnManageProfiles: '🪪 发信名片配置',
    menuTitle: '🪪 <b>【 发信名片与预设管理 】</b>',
    menuDesc: '可为每个发件路由独立配置发件人署名、落款、头衔、联系方式、脚注及默认回信/密送地址；未独立配置的路由将回退至全局默认名片。',
    menuNotConfigured: '未配置',
    menuCustomConfigured: '✅ 已独立配置',
    menuInheritDefault: '继承默认',
    statusLabel: '状态',
    btnGlobalDefault: '🌐 全局默认名片',
    detailTitle: (target: string) => `🪪 <b>【 发信名片 · ${target} 】</b>`,
    sourceCustom: '独立配置',
    sourceDefault: '继承全局默认',
    sourceEmpty: '未配置',
    labelDisplayName: '发件署名',
    labelClosing: '落款致意',
    labelSignOff: '落款人',
    labelTitleOrOrg: '头衔/团队',
    labelContact: '联系方式',
    labelFooter: '底部脚注',
    labelGreeting: '开场白',
    labelReplyTo: '回信地址 (Reply-To)',
    labelBcc: '默认密送 (BCC)',
    notSet: '<i>未设置</i>',
    btnEditDisplayName: '✏️ 设发件署名',
    btnEditSignature: '✍️ 设致意与落款',
    btnEditTitle: '🏷️ 设头衔/团队',
    btnEditContact: '🔗 设联系方式',
    btnEditFooter: '📌 设底部脚注',
    btnEditGreeting: '👋 设开场白',
    btnEditHeaders: '↩️ 设回信/密送',
    btnBulkTemplate: '📝 批量模板设置',
    btnApplyPreset: '🎭 套用内置预设',
    btnResetProfile: '🗑️ 清空/恢复默认',
    btnBackProfiles: '🔙 返回名片列表',
    presetTitle: (target: string) => `🎭 <b>【 选择内置预设 · ${target} 】</b>`,
    presetPersonal: '👤 个人随性',
    presetSupport: '🎧 产品客服',
    presetBusiness: '💼 商务合作',
    presetMinimal: '✨ 极简纯信',
    presetApplied: (name: string) => `✅ 已套用预设：${name}`,
    resetSuccess: '✅ 已清空该路由独立名片，恢复默认继承。',
    editFieldPrompt: (fieldLabel: string, currentVal: string) =>
      `✏️ 请回复新的 <b>${fieldLabel}</b>：\n当前值: <code>${currentVal || '未设置'}</code>\n\n<i>💡 发送 <code>无</code> 或 <code>clear</code> 可清空该项，发送 /cancel 取消。</i>`,
    editHeadersPrompt: (replyTo: string, bcc: string) =>
      `↩️ 请按两行或单行回复 <b>Reply-To 与默认密送 (BCC)</b>：\n<code>回信: ${replyTo || ''}</code>\n<code>密送: ${bcc || ''}</code>\n\n<i>💡 留空代表清除；多个 BCC 可用英文逗号分隔；发送 /cancel 取消。</i>`,
    editSignaturePrompt: (closing: string, signOff: string) =>
      `✍️ 请按模板回复 <b>落款致意语与落款人</b>：\n<code>致意: ${closing || ''}</code>\n<code>落款: ${signOff || ''}</code>\n\n<i>💡 留空代表清除；落款人留空时自动回退使用发件署名；发送 /cancel 取消。</i>`,
    bulkPromptTitle: (target: string) => `📝 <b>【 批量多行模板设置 · ${target} 】</b>`,
    bulkPromptHint: '请复制下方模板修改后直接回复（保留键名，冒号后留空或填 <code>无</code> 代表清空该项，支持多行脚注；发送 /cancel 取消）：',
    bulkSuccess: (target: string) => `✅ <b>${target}</b> 发信名片已批量更新！`,
    bulkInvalidEmail: (field: string, val: string) => `❌ <b>${field}</b> 邮箱格式无效：<code>${val}</code>，请修正后重新回复模板。`,
    editSuccess: (fieldLabel: string) => `✅ <b>${fieldLabel}</b> 已更新！`,
    invalidEmailError: '❌ 邮箱格式无效，请检查后重新输入：',
    togDisplayName: '署名',
    togSignature: '落款',
    togFooter: '脚注',
    togGreeting: '开场',
    togReplyTo: '回信',
    togBcc: '密送',
    unconfiguredSuffix: '(未设)',
    alertUnconfigured: (part: string) => `⚠️ 该路由尚未配置「${part}」，请先到发信名片中设置`,
    alertSessionExpired: '⚠️ 该确认卡片已过期，请使用最新发信窗口或重新发起',
    previewFrom: '发件署名',
    previewReplyTo: '回信地址',
    previewBcc: '默认密送',
    previewSignature: '落款预览',
    previewGreeting: '开场白',
    previewFooter: '脚注预览',
    replyConfirmTitle: '📨 <b>【 邮件回复二次确认 】</b>',
  },

  inbox: {
    title: (page) => `📬 <b>【 最近邮件索引 · 第 ${page} 页 】</b>`,
    filterSummary: (dirLabel, timeLabel, mktLabel, count) =>
      `🔎 <b>视图:</b> ${dirLabel} · ${timeLabel} · ${mktLabel} (共 <b>${count}</b> 封)`,
    dirInbound: '仅收件',
    dirAll: '收+发',
    dirOutbound: '仅发信',
    timeAll: '全部时间',
    timeToday: '今天',
    time7d: '近7天',
    time30d: '近30天',
    mktAll: '含营销',
    mktNonMkt: '已隐藏营销',
    mktOnly: '仅营销',
    btnHideMkt: '🚫 隐藏营销',
    btnShowMkt: '📢 显示营销',
    btnPageSize: (size) => `📄 ${size}条`,
    btnPrev: '⬅️ 上一页',
    btnNext: '下一页 ➡️',
    btnRefresh: '🔄 刷新',
    btnExportFiltered: '📦 导出当前',
    emptyList: '📭 <i>当前筛选条件下暂无邮件记录。</i>',
    emptyPreview: '(无正文预览)',
    dbNotReady: '⚠️ <b>D1 数据库未绑定:</b> 当前尚未绑定 Cloudflare D1 (<code>env.DB</code>)，无法查询历史邮件索引。',
    footerTip: '点击邮件查看详情：',
    toastSentCard: '📨 已发送邮件详情卡片',
    toastNotFound: '❌ 未找到该邮件归档记录',
    toastSessionExpired: '⏳ 索引会话已过期，正在刷新最新列表...',
    toastRefreshed: '🔄 已刷新最新邮件',
    replayArchiveBadge: (timeStr) => `🕰️ <b>归档重放:</b> <code>${timeStr}</code>`,
    time90d: '近90天',
    authAll: '不限',
    authVerified: 'SPF+DKIM双过',
    authUnverified: '认证异常',
    btnFilterPanel: '🔍 筛选',
    btnClearFilters: '🧹 清空筛选',
    btnBackFilter: '🔙 返回筛选面板',
    btnFilterTime: '时间',
    btnFilterRoute: '路由',
    btnFilterIntent: '分类',
    btnFilterAttr: '属性/方向',
    btnFilterSender: '发件人',
    btnFilterKeyword: '关键词',
    btnApplyFilters: (count) => `✅ 查看结果 (${count})`,
    filterPanelTitle: '🔍 <b>邮件筛选</b>',
    filterMatchedCount: (count) => `📊 <b>当前命中:</b> <b>${count.toLocaleString('en-US')}</b> 封邮件`,
    filterAllRoutes: '全部路由',
    filterAllIntents: '全部分类',
    filterUnlimited: '不限',
    filterNone: '无',
    badgeAll: '全部',
    badgeSet: '已设',
    badgeUnlimited: '不限',
    badgeNone: '无',
    labelTime: '时间范围',
    labelDirection: '收发方向',
    labelRoutes: '收信路由',
    labelSender: '发件人/域名',
    labelIntents: '邮件分类',
    labelAttributes: '营销/鉴真',
    labelKeyword: '关键词',
    subMenuTimePrompt: '📅 <b>【 选择索引时间范围 】</b>\n━━━━━━━━━━━━━━━━━━\n请选择预设时间窗口或自定义 UTC 日期区间：',
    subMenuRoutePrompt: '🔀 <b>【 按收信路由筛选 (支持多选) 】</b>\n━━━━━━━━━━━━━━━━━━\n轻触勾选路由前缀，或手动输入完整邮箱：',
    subMenuSenderPrompt: '👤 <b>【 按发件人筛选 (支持多选) 】</b>\n━━━━━━━━━━━━━━━━━━\n🕒 最近来信 / 🔥 历史高频发件人（点击勾选，或手动输入任意邮箱/@域名）：',
    subMenuIntentPrompt: '🏷️ <b>【 按邮件分类筛选 (支持多选) 】</b>\n━━━━━━━━━━━━━━━━━━\n勾选需要查看的邮件类型（全部未选表示不限）：',
    btnManualSenderInput: '✏️ 手动输入邮箱/@域名',
    btnClearSender: '🧹 清空发件人',
    noSenderSuggestions: '暂无历史发件人记录，可直接点击下方按钮手动输入。',
    subMenuAttrPrompt: '🛡️ <b>【 属性、安全认证与收发方向筛选 】</b>\n━━━━━━━━━━━━━━━━━━\n轻触下方按钮可循环切换各维度条件：',
    inputPromptDate: '📅 <b>【 输入自定义时间区间 (UTC) 】</b>\n━━━━━━━━━━━━━━━━━━\n请回复日期范围，例如：\n• <code>2026-11-01 ~ 2026-12-09</code>\n• <code>2026-12-01</code> <i>(仅单日)</i>\n发送 <code>clear</code> 恢复全部时间，发送 <code>/cancel</code> 取消。',
    inputPromptSender: '👤 <b>【 输入发件人 / 域名筛选 】</b>\n━━━━━━━━━━━━━━━━━━\n支持输入完整邮箱、域名或 <code>@域名</code>（可用逗号分隔多个），例如：\n• <code>@github.com</code>\n• <code>billing@stripe.com, noreply@vercel.com</code>\n发送 <code>clear</code> 清空条件，发送 <code>/cancel</code> 取消。',
    inputPromptKeyword: '🔍 <b>【 输入主题 / 正文 / 摘要关键词 】</b>\n━━━━━━━━━━━━━━━━━━\n请直接回复要搜索的关键词：\n发送 <code>clear</code> 清空关键词，发送 <code>/cancel</code> 取消。',
    inputPromptRoute: '🔀 <b>【 手动输入收信路由前缀或完整邮箱 】</b>\n━━━━━━━━━━━━━━━━━━\n多个条件可用逗号分隔，例如：\n• <code>support, billing</code>\n• <code>vip@example.com</code>\n发送 <code>clear</code> 清空路由筛选，发送 <code>/cancel</code> 取消。',
    btnCancelInput: '❌ 取消输入',
    toastFiltersCleared: '🧹 已清空全部筛选条件',
    btnViewInbox: '📬 最近邮件',
  },

  attachments: {
    unsupportedType: (ext: string) =>
      `不支持的文件类型 (.${ext || '无扩展名'})。允许: 图片、PDF、TXT/MD/CSV/JSON、ZIP、Office 文档`,
    fileTooLarge: (sizeMb: string, maxMb: number) =>
      `文件过大 (${sizeMb}MB)，单个附件上限 ${maxMb}MB`,
    magicMismatchPhoto: '图片内容校验失败',
    magicMismatchExt: (ext: string) => `文件内容与扩展名 .${ext} 不符，已拒绝`,
    telegramTooBig: '文件超过 Telegram Bot 20MB 下载上限',
    telegramFetchFailed: '无法从 Telegram 获取文件，请重新发送',
    exceedsLimit: (limitMb: string) => `文件过大，超过 ${limitMb}MB 上限`,
    downloadFailed: '下载文件失败，请重新发送',
    emptyFile: '文件内容为空',
    downloadTimeout: '下载附件超时或网络异常，请重试',
    dbNotBound: '❌ 数据库 (D1) 未绑定，无法暂存附件。',
    outboundDisabled: '出站附件功能已被管理员关闭',
    tooManyAttachments: (max: number) => `❌ 最多支持 ${max} 个附件，请先确认发送或清空。`,
    retryOrCancel: '请重新发送，或点击取消。',
    clearedPrompt: '🗑 附件已清空，请重新发送正文或图片/文件。',
    emptyBodyAndAttachments: '❌ 正文与附件均为空，请重新点击回复',
    inboundPhotoLabel: '附件图片',
    inboundDocLabel: '邮件附件',
    inboundEmailSubjectLabel: '所属邮件:',
    inboundAlbumHeader: (count: number) => `🖼️ <b>邮件图片附件 (${count} 张)</b>`,
    inboundPushReport: (delivered: number, total: number, skipped: number) =>
      `📎 附件推送: 成功 ${delivered}/${total}${skipped > 0 ? `，${skipped} 个过大或超出数量上限未推送（完整附件已随邮件转发到备份邮箱）` : ''}`,
    archiveTag: '[附件]',
  },

  common: {
    kvNotReady: '⚠️ KV 数据库未就绪',
    sessionExpired: '❌ 会话已失效',
    contextExpired: '❌ 该邮件上下文已过期或未找到',
    sendingEmail: '🚀 正在投递邮件...',
    resendNotSet: '⚠️ 尚未配置 Resend API Key',
    aiNotConfigured: '⚠️ 尚未配置 AI 模型或 API Key',
    btnRetry: '🔁 重试',
    btnRetrySend: '🔁 重试发送',
    btnResendCompose: '✉️ 重新发信',
    btnBindResendKey: '🔑 绑定 Resend Key',
    btnNewEmail: '✉️ 发起新邮件',
    btnClearAttachments: '🗑 清空附件',
    toastAttachmentsCleared: '🗑 已清空附件',
    unknownError: '未知错误',
    noSubject: '(无主题)',
    noBody: '(无正文)',
    idleTextPrompt: '💡 <b>提示:</b> 未检测到正在进行的发信或配置会话（可能已超时退出或已完成）。\n\n如需发送新邮件，请直接点击下方按键或发送 <code>/send</code>：',
    attachmentFailedTitle: '❌ <b>附件处理失败</b>',
    defaultForwardTarget: '默认备份邮箱',
    routeNotFoundToast: '❌ 路由不存在',
  },

  emailActions: {
    btnAiSummary: '🤖 AI 总结',
    btnAiTranslate: '🌐 AI 翻译',
    btnCopyBody: '📋 复制正文',
    toastCachedSummary: '⚡ 已调取缓存速读总结',
    toastSummarizing: '🤖 AI 深度提炼总结中，请稍候...',
    cacheSummaryProvider: 'AI速读 (缓存)',
    toastCachedTranslation: '⚡ 已调取缓存精准翻译',
    toastTranslating: '🌐 AI 翻译转换中，请稍候...',
    cacheTranslationProvider: 'AI精准翻译 (缓存)',
    summaryCardTitle: '🤖 <b>【 AI 智能速读总结 】</b>',
    summaryCardFooter: (provider: string) => `⚡ <i>由 ${provider} 大模型深度提炼（Humanizer 实用主义风格）</i>`,
    summaryFailedCard: (error: string, timeoutSec: number, maxChars: string, maxTokens: number) =>
      `❌ <b>【 AI 总结失败 】</b>\n━━━━━━━━━━━━━━━━━━\n原因: <code>${error}</code>\n当前上限: <code>${timeoutSec}秒 / ${maxChars}字 / ${maxTokens} tokens</code>\n建议稍后重试或点击下方按钮调高超时/上下文上限。`,
    translateCardTitle: '🌐 <b>【 邮件全文精准翻译 】</b>',
    translateCardPagedTitle: (page: number, total: number) => `🌐 <b>【 邮件全文精准翻译 (${page}/${total}) 】</b>`,
    translateOrigSubject: '📌 <b>原题:</b>',
    translateTransSubject: '✨ <b>译题:</b>',
    translateTruncatedNote: '\n\n...(全文过长，余下内容已分段推送)',
    translateCardFooter: (provider: string) => `⚡ <i>由 ${provider} 大模型翻译（已自然去除机械翻译感）</i>`,
    translateFailedCard: (error: string, timeoutSec: number, maxChars: string, maxTokens: number) =>
      `❌ <b>【 AI 翻译失败 】</b>\n━━━━━━━━━━━━━━━━━━\n原因: <code>${error}</code>\n当前上限: <code>${timeoutSec}秒 / ${maxChars}字 / ${maxTokens} tokens</code>\n建议稍后重试或点击下方按钮调高超时/上下文上限。`,
    aiNotConfiguredSummaryCard:
      `⚠️ <b>【 未配置 AI 模型或 API Key 】</b>\n━━━━━━━━━━━━━━━━━━\n当前无法执行 AI 智能速读总结。\n\n💡 <b>快捷配置:</b>\n1. 可使用 Workers AI（免费免 Key）\n2. 或通过菜单 <code>/start</code> -> <b>🤖 AI 研判</b> 绑定 DeepSeek / MiniMax / OpenAI 密钥！`,
    aiNotConfiguredTranslateCard:
      `⚠️ <b>【 未配置 AI 模型或 API Key 】</b>\n━━━━━━━━━━━━━━━━━━\n当前无法执行 AI 全文精准翻译。\n\n💡 <b>快捷配置:</b>\n1. 可使用 Workers AI（免费免 Key）\n2. 或通过菜单 <code>/start</code> -> <b>🤖 AI 研判</b> 绑定 DeepSeek / MiniMax / OpenAI 密钥！`,
    toastCopyReady: '📋 点击下方代码块即可一键复制正文！',
    copyTitle: '📋 <b>【 邮件正文拷贝板 】</b>',
    copyHint: '💡 <i>在 Telegram 中轻触或点击下方文本框即可快速复制全文：</i>',
    copyTruncatedNote: '\n\n... (正文过长已截断，如需查看完整全文请点击【查看完整原文】)',
    emptyBodyText: '(邮件无正文内容)',
    toastDeliveringDoc: '🔒 正在安全投递完整原文文档...',
    docCaptionTitle: '📄 <b>【 邮件完整原文 (端到端加密交付) 】</b>',
    docCharCount: (count: number) => `📊 <b>正文长度:</b> 约 ${count} 字符`,
    docSecurityNote: '🔒 <i>该文件已由安全网关通过 Telegram 专属受控信道直传，零公网暴露。点击即可在本地离线沙箱中完整查看排版与样式。</i>',
    fallbackReaderTitle: '📖 <b>【 邮件完整原文阅读器 (零公网安全模式) 】</b>',
    fallbackReaderNote: '💡 <i>公网 Web 阅读器已永久下线以保护数据安全。请使用下方按钮进行对话内安全分页速读或复制正文：</i>',
    btnInChatRead: '📖 对话内分页速读',
    btnInChatReadPage1: '📖 对话内分页速读 (第 1 页)',
    btnExtractPlain: '📋 快速提取纯文本',
    btnSendFullHtml: '📥 发送完整 HTML 原文文件',
    toastLoadingPage: (page: number, total: number) => `📄 正在加载第 ${page}/${total} 页...`,
    pageReaderTitle: (page: number, total: number) => `📖 <b>【 对话内长文阅读器 · 第 ${page}/${total} 页 】</b>`,
    pageReaderStats: (start: number, end: number, total: number) =>
      `📊 <i>当前展示第 ${start} ~ ${end} 字 (全文共 ${total} 字) · 零公网暴露</i>`,
    btnPrevPage: '⬅️ 上一页',
    btnNextPage: '下一页 ➡️',
    webPageTitleSuffix: '完整邮件原文',
    webPageBanner: '<b>端到端安全视图</b> · 零公网暴露 · 本地离线沙箱运行 · 外部追踪已被 CSP 拦截',
    webPageToLabel: '收件人',
    webPageAttachmentsTitle: (count: number) => `📎 邮件附件 (${count})`,
    webPageFooter: 'cf-mail2tg-aibot · 端到端安全视图 · Telegram 加密受控直传',
    webPageCopyBtn: '复制全文文本',
    webPageCopiedBtn: '已复制 ✓',
  },

  aiMenu: {
    title: '🤖 <b>【 AI 审信模型 】</b>',
    labelProvider: '当前厂商',
    labelModel: '运行模型',
    labelKeyStatus: '密钥状态',
    labelLimits: '上限配额',
    labelFeatures: '厂商特性',
    keyReady: '🟢 已配置',
    keyFree: '🟢 免密运行',
    keyUnbound: '⚪ 未绑定',
    limitsSummary: (sec: number, chars: string, tokens: string) => `${sec}秒 · ${chars}字 · ${tokens} tokens`,
    menuTip: '💡 <i>轻触下方厂商按钮立即秒切，或点击【切换具体模型】/【AI 超时与上限设置】进行精细调节：</i>',
    toastSwitchedProvider: (name: string) => `已切换至 ${name}`,
    providerSwitchedSuccess: '✅ <b>厂商切换成功！</b>',
    modelMenuTip: '<i>💡 轻触下方按钮直接切换至推荐模型：</i>',
    toastSwitchedModel: (model: string) => `已切换为 ${model}`,
    modelUpdated: (model: string) => `✅ <b>模型已更新为:</b> <code>${model}</code>`,
    modelMenuMoreTip: '<i>💡 轻触下方按钮可继续挑选其他推荐模型：</i>',
    setAiKeyPrompt: (provider: string) =>
      `🔑 <b>【 绑定 API Key 】</b>\n━━━━━━━━━━━━━━━━━━\n当前厂商: <b>${provider}</b>\n\n请直接回复您的 API Key（如 <code>sk-...</code>）：\n<i>（注：Workers AI 免密运行，无需配置 Key）</i>`,
    toastKeyCleared: '已清除自定义 API Key',
    keyClearedNote: '✅ <b>已清除自定义 API Key，已恢复初始设置！</b>',
    keyEmptyError: '❌ Key 不能为空，请重新回复有效的 API Key:',
    keySavedSuccess: (masked: string) =>
      `✅ <b>大模型 API Key 绑定成功！</b>\n━━━━━━━━━━━━━━━━━━\n已持久化保存至 KV，脱敏预览: <code>${masked}</code>\n后续审信将即刻使用新密钥。`,
    providerFreeReady: '• 运行状态: 🟢 原生免密钥就绪 (完全免费)',
    providerReplyTip: '💡 <i>直接回复数字 <b>1~9</b> 即可完成切换，发送 /cancel 退出。</i>',
    providerActiveMark: ' ✓ [当前]',
    modelRecommendedMark: ' ⭐ [推荐]',
    modelEmptyList: '(暂无预设列表，请直接回复模型名称)',
    modelReplyTip: (count: number) => `💡 <i>直接回复数字 <b>1~${count}</b> 或输入自定义模型名，发送 /cancel 退出。</i>`,
    limitsTitle: '⚙️ <b>【 AI 超时与上下文上限设置 】</b>',
    limitsTimeoutLabel: '等待超时 (Timeout)',
    limitsContextLabel: '上下文输入上限',
    limitsTokensLabel: '最大输出额度',
    limitsSourceCustom: '自定义',
    limitsSourceEnv: '环境变量',
    limitsSourceDefault: '默认满配',
    limitsSecUnit: (sec: number) => `${sec} 秒`,
    limitsCharUnit: (chars: string) => `${chars} 字符`,
    limitsTip: '💡 <i>默认已给足高额度（120秒 / 5万字 / 8192 tokens），可按需单独微调或一键拉满至极限模式：</i>',
    btnTimeout: '⏱️ 等待超时',
    btnContext: '📏 上下文长度',
    btnTokens: '📤 输出 Token 上限',
    btnMaxMode: '🚀 一键拉满 (极限)',
    btnResetDefault: '🔄 恢复默认',
    btnBackLimits: '🔙 返回上限设置',
    timeoutSubTitle: '⏱️ <b>【 设置 AI 等待超时时间 】</b>',
    contextSubTitle: '📏 <b>【 设置 AI 上下文输入长度上限 】</b>',
    tokensSubTitle: '📤 <b>【 设置 AI 最大输出 Token 上限 】</b>',
    currentValLabel: '当前值',
    presetOrCustomTip: '💡 <i>请直接点击下方预设档位，或点击【自定义】手动输入数值：</i>',
    btnCustomTimeout: '✏️ 自定义秒数 (10~600秒)',
    btnCustomContext: '✏️ 自定义字数 (1千~50万)',
    btnCustomTokens: '✏️ 自定义 Token (512~65536)',
    presetTimeoutLabel: (sec: number, isDefault?: boolean, mins?: number) =>
      `${sec} 秒${isDefault ? ' (默认)' : mins ? ` (${mins}分钟)` : ''}`,
    presetContextLabel: (chars: string, isDefault?: boolean) =>
      `${chars} 字${isDefault ? ' (默认)' : ''}`,
    presetTokenLabel: (tokens: string, isDefault?: boolean) =>
      isDefault ? `${tokens} (默认)` : `${tokens} tokens`,
    toastSetTimeout: (sec: number) => `已设置等待超时为 ${sec} 秒`,
    toastSetContext: (chars: string) => `已设置上下文上限为 ${chars} 字符`,
    toastSetTokens: (tokens: string) => `已设置输出上限为 ${tokens} tokens`,
    toastMaxMode: '🚀 已一键拉满至极限模式',
    toastResetDefaults: '🔄 已恢复默认满配上限',
    noticeLimitsUpdated: '✅ <b>AI 上限参数已更新并立即生效！</b>',
    noticeMaxMode: '🚀 <b>已一键拉满至极限模式（300秒 / 20万字 / 32,768 tokens）！</b>',
    noticeResetDefaults: '🔄 <b>已恢复默认满配上限（120秒 / 5万字 / 8,192 tokens）！</b>',
    noticeCustomSaved: '✅ <b>自定义 AI 上限已保存并立即生效！</b>',
    customTimeoutPrompt: '⏱️ <b>【 自定义 AI 等待超时时间 】</b>\n━━━━━━━━━━━━━━━━━━\n请直接回复等待秒数（范围 <code>10</code> ~ <code>600</code>，例如回复 <code>180</code> 表示 180 秒）：',
    customContextPrompt: '📏 <b>【 自定义 AI 上下文输入上限 】</b>\n━━━━━━━━━━━━━━━━━━\n请直接回复最大输入字符数（范围 <code>1000</code> ~ <code>500000</code>，例如回复 <code>100000</code>）：',
    customTokensPrompt: '📤 <b>【 自定义 AI 最大输出 Token 】</b>\n━━━━━━━━━━━━━━━━━━\n请直接回复最大输出 Token 数（范围 <code>512</code> ~ <code>65536</code>，例如回复 <code>16384</code>）：',
    customTimeoutError: (minSec: number, maxSec: number) => `❌ 输入无效，请输入 <code>${minSec}</code> ~ <code>${maxSec}</code> 之间的秒数（例如 <code>180</code>）：`,
    customContextError: (min: number, max: number) => `❌ 输入无效，请输入 <code>${min}</code> ~ <code>${max}</code> 之间的字符数（例如 <code>100000</code>）：`,
    customTokensError: (min: number, max: number) => `❌ 输入无效，请输入 <code>${min}</code> ~ <code>${max}</code> 之间的 Token 数（例如 <code>16384</code>）：`,
  },

  exportPanel: {
    title: '📦 <b>【 安全邮件归档与多维数据导出 】</b>',
    securityNotReadyBanner:
      '🛑 <b>安全拦截:</b> 检测到未配置 <code>TELEGRAM_WEBHOOK_SECRET</code>。为确保绝对安全、防止 Webhook 伪造导出，当前已锁定导出功能。请先执行 <code>wrangler secret put TELEGRAM_WEBHOOK_SECRET</code> 后再使用。',
    dbNotReadyBanner: '⚠️ <b>D1 数据库未绑定:</b> 当前尚未绑定 Cloudflare D1 (<code>env.DB</code>)，无法查询历史归档。',
    dbMigrateHint: '💡 请确认 <code>wrangler.jsonc</code> 中已配置 <code>d1_databases</code> 并执行 <code>npx wrangler d1 migrations apply personal --remote</code>。',
    labelPartition: '归档分区',
    labelTime: '时间范围',
    labelDirection: '邮件方向',
    labelRoutes: '路由筛选',
    labelIntents: '意图分类',
    labelAttributes: '属性状态',
    labelSender: '发件人/域名',
    labelKeyword: '关键词搜索',
    labelFormat: '导出格式',
    labelScope: '内容粒度',
    matchedSummary: (count: string, size: string) => `📊 <b>当前命中:</b> <b>${count}</b> 封邮件 <i>(预估约 ${size})</i>`,
    securityFooter: '🔒 <i>零公网暴露：导出文件仅通过当前加密私聊直传，单卷上限 15MB 自动分卷，并已启用 CSV 公式注入与 Markdown 围栏防御。</i>',
    timeAll: '全部',
    timeToday: '今天',
    time7d: '近7天',
    time30d: '近30天',
    time90d: '近90天',
    dirInbound: '仅入站收信',
    dirOutbound: '仅出站发信',
    dirAll: '全部 (收信 + 发信)',
    allRoutes: '全部路由',
    allIntents: '全部意图',
    mktExclude: '排除营销',
    mktOnly: '仅营销邮件',
    mktAll: '不限',
    authVerified: 'SPF+DKIM 双过',
    authUnverified: '认证异常/未双过',
    authAll: '不限',
    fwdForwarded: '已转发',
    fwdFailed: '转发失败',
    fwdNone: '未配置转发',
    fwdAll: '不限',
    unlimited: '不限',
    none: '无',
    scopeMetadata: '轻量索引 (仅元数据+AI摘要)',
    scopeFull: '完整内容 (含正文与AI摘要)',
    formatAllLabel: '三格式全导',
    badgeItems: (count: number) => `${count}项`,
    badgeAll: '全部',
    badgeSet: '已设',
    badgeMetadata: '仅元数据',
    badgeFull: '完整正文',
    btnTime: (label: string) => `📅 时间: ${label}`,
    btnRoute: (badge: string) => `🔀 路由: ${badge}`,
    btnIntent: (badge: string) => `🏷️ 意图: ${badge}`,
    btnAttr: '🛡️ 属性/方向筛选',
    btnSender: (badge: string) => `👤 发件人: ${badge}`,
    btnKeyword: (badge: string) => `🔍 关键词: ${badge}`,
    btnFormat: (label: string) => `📄 格式: ${label}`,
    btnScope: (badge: string) => `📐 粒度: ${badge}`,
    btnRunFiltered: (count: number) => `🚀 导出当前筛选 (${count})`,
    btnAllConfirm: '⚡ 一键全量导出',
    btnReset: '🔄 重置筛选',
    btnBackPanel: '🔙 返回导出面板',
    btnTimeAll: '♾️ 全部时间',
    btnTimeToday: '📆 今天 (UTC)',
    btnTime7d: '🕒 近 7 天',
    btnTime30d: '🗓️ 近 30 天',
    btnTime90d: '📚 近 90 天',
    btnTimeCustom: '✏️ 自定义日期区间',
    btnManualRoute: '✏️ 手动输入路由/邮箱',
    btnClearRoute: '🧹 清空路由筛选',
    btnClearIntent: '🧹 清空意图筛选',
    attrMktExclude: '🚫 排除营销',
    attrMktOnly: '📢 仅看营销',
    attrMktAll: '♾️ 营销: 不限',
    attrAuthVerified: '🛡️ 仅 SPF+DKIM 双过',
    attrAuthUnverified: '⚠️ 仅认证异常',
    attrAuthAll: '♾️ 认证: 不限',
    attrFwdForwarded: '✅ 仅转发成功',
    attrFwdFailed: '❌ 仅转发失败',
    attrFwdNone: '⚪ 仅未转发',
    attrFwdAll: '♾️ 转发: 不限',
    attrDirInbound: '📥 仅入站收信',
    attrDirOutbound: '📤 仅出站发信',
    attrDirAll: '♾️ 方向: 全部',
    btnFmtAll: '📦 三格式全导出',
    btnAllCsv: '📊 全量 CSV',
    btnAllJson: '🧬 全量 JSON',
    btnAllMd: '📝 全量 Markdown',
    btnAllThree: '📦 全量三格式',
    btnCancelBack: '❌ 取消返回面板',
    btnResumeExport: '▶️ 继续导出剩余邮件',
    btnReturnPanel: '📦 返回导出面板',
    btnCancelInput: '❌ 取消输入',
    errDateFormat: '日期格式无效。请输入 <code>YYYY-MM-DD</code> 或 <code>YYYY-MM-DD ~ YYYY-MM-DD</code>。',
    errCalendarDate: '包含无效的日历日期，请检查月份与天数。',
    errDateOrder: '起始日期不能晚于结束日期。',
    errSecurityBlocked: '🛑 <b>安全拒绝导出：</b> 未配置 <code>TELEGRAM_WEBHOOK_SECRET</code>。为防止 Webhook 伪造攻击，请先配置 Secret 后再执行导出。',
    errDbNotReady: '⚠️ <b>无法导出：</b> 当前尚未绑定 Cloudflare D1 数据库 (<code>env.DB</code>)。请先创建 D1 并执行迁移脚本。',
    errLocked: (sec: number) => `⏳ 已有导出任务正在执行中，请约 ${sec} 秒后再试。`,
    errCooldown: (sec: number) => `🕒 导出操作冷却中，请 ${sec} 秒后再试。`,
    docTitle: (part: number) => `📦 <b>邮件数据安全导出</b> (Part ${part})`,
    docMeta: (fmt: string, count: number, size: string) => `• 格式: <code>${fmt}</code> | 本卷: <b>${count}</b> 封 | 大小: <code>${size}</code>`,
    docFilter: (summary: string) => `• 筛选: <i>${summary}</i>`,
    emptyMatched: '📭 <b>没有符合当前筛选条件的归档邮件</b>，请调整筛选条件后再试。',
    receiptTitle: (icon: string) => `${icon} <b>【 邮件导出审计回执 】</b>`,
    receiptCount: (count: number) => `• <b>导出邮件数:</b> <b>${count}</b> 封`,
    receiptFiles: (files: number, parts: number) => `• <b>生成文件数:</b> <code>${files}</code> 个 (${parts} 卷)`,
    receiptFilter: (summary: string) => `• <b>筛选条件:</b> <i>${summary}</i>`,
    receiptElapsed: (ms: number) => `• <b>耗时:</b> <code>${ms} ms</code>`,
    receiptWarn: (failures: number) => `• <b>⚠️ 投递警告:</b> 有 <code>${failures}</code> 个分卷上传 Telegram 失败，请缩小筛选范围后重试。`,
    receiptSafe: '• <b>安全状态:</b> <i>全量分卷已通过私聊加密信道直传完毕，零公网暴露。</i>',
    receiptResumeTip: '⏭️ <i>单次安全分卷已达上限，剩余邮件已保存断点游标，点击下方按钮可继续导出。</i>',
    quickUsageHint: '💡 <b>快捷导出用法:</b> <code>/export [all|today|7d|30d|90d] [csv|json|md|all]</code>\n例如: <code>/export 7d json</code> 或直接点击下方多维筛选面板：',
    quickStarting: (timeArg: string, fmtArg: string) => `⏳ 正在按快捷条件 (<code>${timeArg} / ${fmtArg}</code>) 安全打包导出...`,
    toastSecurityLocked: '🛑 未配置 Webhook Secret，已锁定导出',
    toastReset: '已重置全部筛选条件',
    toastScopeMetadata: '已切换为轻量索引导出',
    toastScopeFull: '已切换为完整正文导出',
    subMenuTimePrompt: '📅 <b>【 选择导出时间范围 】</b>\n━━━━━━━━━━━━━━━━━━\n请选择预设时间窗口或自定义 UTC 日期区间：',
    toastInvalidTime: '无效的时间选项',
    toastTimeUpdated: '已更新时间范围',
    subMenuRoutePrompt: '🔀 <b>【 按路由 / 收件箱筛选 (支持多选) 】</b>\n━━━━━━━━━━━━━━━━━━\n轻触勾选需要导出的路由前缀，或手动输入完整邮箱：',
    toastRouteCleared: '已清空路由筛选',
    subMenuIntentPrompt: '🏷️ <b>【 按 AI 意图分类筛选 (支持多选) 】</b>\n━━━━━━━━━━━━━━━━━━\n勾选需要包含的意图标签（全部未选表示不限）：',
    toastInvalidIntent: '无效意图标签',
    toastIntentCleared: '已清空意图筛选',
    subMenuAttrPrompt: '🛡️ <b>【 属性、安全认证与收发方向筛选 】</b>\n━━━━━━━━━━━━━━━━━━\n轻触下方按钮可循环切换各维度条件：',
    subMenuFmtPrompt: '📄 <b>【 选择导出文件格式 】</b>\n━━━━━━━━━━━━━━━━━━\n支持单独导出 CSV / JSON / Markdown，或一次打包输出三种格式：',
    toastInvalidFmt: '无效格式',
    toastFmtSelected: (fmt: string) => `已选定导出格式: ${fmt}`,
    toastKvSessionNeeded: '⚠️ 需要 KV 会话支持',
    inputPromptDate: '📅 <b>【 输入自定义时间区间 (UTC) 】</b>\n━━━━━━━━━━━━━━━━━━\n请回复日期范围，例如：\n• <code>2026-11-01 ~ 2026-12-09</code>\n• <code>2026-12-01</code> <i>(仅单日)</i>\n发送 <code>clear</code> 恢复全部时间，发送 <code>/cancel</code> 取消。',
    inputPromptSender: '👤 <b>【 输入发件人 / 域名筛选 】</b>\n━━━━━━━━━━━━━━━━━━\n支持输入完整邮箱、域名或 <code>@域名</code>（可用逗号分隔多个），例如：\n• <code>@github.com</code>\n• <code>billing@stripe.com, noreply@vercel.com</code>\n发送 <code>clear</code> 清空条件，发送 <code>/cancel</code> 取消。',
    inputPromptKeyword: '🔍 <b>【 输入主题 / 正文 / 摘要关键词 】</b>\n━━━━━━━━━━━━━━━━━━\n请直接回复要搜索的关键词（精确字面匹配，自动防御 SQL 通配符）：\n发送 <code>clear</code> 清空关键词，发送 <code>/cancel</code> 取消。',
    inputPromptRoute: '🔀 <b>【 手动输入路由前缀或完整收件邮箱 】</b>\n━━━━━━━━━━━━━━━━━━\n多个条件可用逗号分隔，例如：\n• <code>support, billing</code>\n• <code>vip@example.com</code>\n发送 <code>clear</code> 清空路由筛选，发送 <code>/cancel</code> 取消。',
    allConfirmPrompt: (count: string, size: string) =>
      `⚡ <b>【 确认一键全量导出 】</b>\n━━━━━━━━━━━━━━━━━━\n将导出数据库中的<b>全部历史邮件</b>（当前共 <b>${count}</b> 封，约 <code>${size}</code>）。\n\n请选择全量导出的文件格式（建议优先选 CSV 或 JSON 以便后续分析）：`,
    toastStartingAll: '⚡ 正在启动全量安全导出...',
    toastStartingRun: '🚀 正在查询并生成导出文件...',
    toastKvUnavailable: '⚠️ KV 不可用',
    toastResumeExpired: '❌ 续传游标已过期，请重新发起导出',
    toastResuming: '▶️ 正在继续导出剩余部分...',
    toastResumeReadError: '❌ 续传游标读取失败',
  },

  sources: {
    kvOverride: '(动态KV覆盖)',
    envDefault: '(环境默认)',
  },
};
