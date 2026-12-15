import type { TranslationDict } from '../types';

export const zhTW: TranslationDict = {
  langCode: 'zh-TW',
  langName: '繁體中文',
  flag: '🇭🇰',

  commandDesc: {
    start: '🚀 概覽',
    menu: '🎛️ 控制台',
    settings: '🎛️ 控制台',
    send: '✉️ 寫郵件',
    recent: '📬 查看最近郵件與索引',
    status: '📊 狀態',
    config: '📊 狀態',
    guide: '📖 教學',
    setup: '⚡ 精靈',
    lang: '🌐 語言',
    provider: '🤖 AI 廠商',
    model: '🧠 切換模型',
    routes: '📂 路由',
    keywords: '🚫 攔截詞',
    addkeywords: '➕ 追加攔截詞',
    resetkeywords: '🔄 重設攔截詞',
    add: '➕ 新增路由',
    del: '➖ 刪除路由',
    setkey: '🔑 設定金鑰',
    resetkey: '🔄 重設金鑰',
    cancel: '❌ 取消',
    export: '📦 匯出',
    help: '❓ 幫助',
  },

  dashboard: {
    title: '🎛️ <b>控制台</b>',
    desc: '管理 AI 模型、路由、攔截詞與系統設定：',
    btnAi: '🤖 AI 模型',
    btnRoutes: '📂 業務路由',
    btnKeywords: '🚫 垃圾攔截',
    btnForward: '📬 信箱轉發',
    btnLang: '🌐 語言 / Language',
    btnRefresh: '🔄 重新整理',
    btnBackMain: '🔙 返回主選單',
    btnBackAi: '🔙 返回 AI 設定',
    btnBackRoutes: '🔙 返回路由設定',
    btnManageModels: '🎯 切換具體模型',
    btnAiLimits: '⚙️ AI 超時與上限設定',
    btnSetKey: '🔑 設定 API Key',
    btnSetAiKey: '🔑 綁定 API Key',
    btnResetAiKey: '🔄 清除自訂 Key',
    btnAddRoute: '➕ 新增分流規則',
    btnTags: '🏷️ 標籤管理',
    btnAddKw: '➕ 追加關鍵字',
    btnSetForward: '📬 修改備份信箱',
    btnResetForward: '🗑️ 清除備份信箱',
    btnSetup: '⚡ 設定精靈',
    btnExport: '📦 資料匯出',
    btnInbox: '📬 最近郵件',
    btnNewEmail: '✉️ 撰寫郵件',
    btnMoreSettings: '⚙️ 更多設定',
    moreSettingsTitle: '⚙️ <b>更多設定</b>',
    moreSettingsDesc: '管理 AI 模型、轉發信箱、語言與快捷鍵盤：',
    btnKeyboardOn: '⌨️ 快捷鍵盤: 開',
    btnKeyboardOff: '⌨️ 快捷鍵盤: 關',
    toastKeyboardShown: '✅ 已開啟底部快捷鍵盤',
    toastKeyboardHidden: '✅ 已隱藏底部快捷鍵盤',
    btnSendMode: '📤 傳送模式',
    sendModeTitle: '📤 <b>【 寄信確認模式設定 】</b>',
    sendModeDesc: (currentLabel: string, reminderSec: number, countdownSec: number) =>
      `目前模式：<b>${currentLabel}</b>\n\n• <b>手動確認（預設）</b>：彈出確認卡片，若 <code>${reminderSec}</code> 秒內未操作則傳送新訊息提醒，避免遺漏。\n• <b>倒數自動傳送</b>：維持相同確認卡片與按鈕，<code>${countdownSec}</code> 秒後自動寄出；期間可隨時立即傳送、暫停或取消。`,
    sendModeManualLabel: (reminderSec: number) => `🖐️ 手動確認（${reminderSec}秒未確認提醒）`,
    sendModeAutoLabel: (countdownSec: number) => `⏳ 倒數自動傳送（${countdownSec}秒）`,
    btnSendModeManual: '🖐️ 手動確認（預設）',
    btnSendModeAuto: (countdownSec: number) => `⏳ 倒數自動傳送 (${countdownSec}s)`,
    btnBackMore: '⬅️ 返回更多設定',
    toastSendModeManual: (reminderSec: number) => `✅ 已切換為手動確認（${reminderSec}秒提醒）`,
    toastSendModeAuto: (countdownSec: number) => `✅ 已切換為倒數自動傳送（${countdownSec}秒）`,
    btnCancel: '❌ 取消',
    routesTitle: '📂 <b>【 郵件分流規則 】</b>',
    routesSelectTagPrompt: '請為新規則選擇<b>業務分類標籤</b>（輕觸按鈕選擇）：',
    routesInputPrefixPrompt: (tag: string) =>
      `已選擇分類標籤：<b>【${tag}】</b>\n\n` +
      `請直接回覆您想要綁定的<b>信箱前綴</b>（例如 <code>vip</code> 或 <code>support</code>）：\n` +
      `<i>（💡 如需同時指定專屬轉發目標，請回覆: 前綴 信箱，例如: vip user@example.com）</i>`,
    routesAddSuccess: (prefix: string, tag: string, forward: string) =>
      `✅ <b>分流規則新增成功！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• 匹配前綴: <code>${prefix}</code>\n` +
      `• 業務畫像: <b>${tag}</b>\n` +
      `• 遞送目標: <code>${forward}</code>`,
    routesDeletedSuccess: (prefix: string) => `✅ 已成功刪除前綴為 <code>${prefix}</code> 的分流規則！`,
    routesCustomHeader: '<b>自訂業務規則 (優先匹配):</b>',
    routesBaselineHeader: '<b>系統預設基準:</b>',
    routesBaselineLines: [
      '• <code>support/help/service</code> ➜ <b>客服</b>',
      '• <code>sales/billing/business</code> ➜ <b>商務</b>',
      '• <code>admin/me/i/hi/blog</code> ➜ <b>個人</b>',
      '• <code>product/feedback/app</code> ➜ <b>產品</b>',
      '• <i>其他未定義前綴</i> ➜ <b>通用</b>',
    ],
    routesTip: '<i>💡 點擊【➕ 新增分流規則】或下方【🗑️ 刪除】按鈕快捷管理：</i>',
    routesDefaultTarget: '預設備份',
    routesAddStep1Title: '➕ <b>【 新增分流規則 (1/2) · 選標籤 】</b>',
    routesAddStep2Title: '➕ <b>【 新增分流規則 (2/2) · 設前綴 】</b>',
    routesTagSelectedToast: (tag: string) => `已選分類: ${tag}`,
    tagsTitle: '🏷️ <b>【 分類標籤管理 】</b>',
    tagsPrompt: '在此管理您的自訂業務分類標籤。這些標籤可在新增前綴分流規則時使用：',
    tagsEmpty: '暫無自訂標籤，目前使用系統預設分類（個人、客服、商務、產品、通用）。',
    tagsDefaultBaseline: '• <b>系統預設基準:</b> <code>個人</code> · <code>客服</code> · <code>商務</code> · <code>產品</code> · <code>通用</code>',
    tagsTip: '<i>💡 點擊【➕ 新增標籤】加入專屬標籤，或點擊下方【🗑️ 刪除】移除自訂標籤：</i>',
    tagsAddSuccess: (tag: string) => `✅ 成功新增自訂標籤: <b>【${tag}】</b>！`,
    tagsDeleteSuccess: (tag: string) => `✅ 已刪除自訂標籤: <b>【${tag}】</b>！`,
    tagsDeleteToast: (tag: string) => `已刪除標籤: ${tag}`,
    tagsAddPrompt:
      '🏷️ <b>【 新增自訂標籤 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '請直接回覆您想要建立的業務標籤名稱（例如：<code>財務</code>、<code>監控</code>、<code>內部</code>，10字以內）：',
    tagsInvalid: '❌ 標籤名稱無效或已存在（必須為1-10個字元且不含空格）。',
    btnAddCustomTag: '➕ 自訂新標籤',
    btnAddNewTag: '➕ 新增標籤',
    btnDeleteItem: (label: string) => `🗑️ 刪除 ${label}`,
    kwTitle: '🚫 <b>【 垃圾攔截關鍵字庫 】</b>',
    kwPreviewHeader: '<b>詞庫預覽 (前15個):</b>',
    kwAddTip: '<i>💡 發送 <code>/addkw 詞1 詞2</code> 可追加新詞；或點擊下方按鈕重設：</i>',
    kwFullViewTitle: (count: number) => `📋 <b>【 完整攔截詞庫 (共 ${count} 個) 】</b>`,
    kwResetToast: '已恢復系統預設詞庫',
    kwResetSuccess: '✅ <b>已重設為預設攔截詞庫！</b>',
    kwAddPrompt: '🚫 <b>【 新增攔截詞 】</b>\n━━━━━━━━━━━━━━━━━━\n請直接回覆您想要追加的關鍵字（一行一個，或以逗號/空格分隔）：',
    btnViewAllKw: '📋 查看全部關鍵字',
    btnResetDefaultKw: '🔄 重設為預設詞庫',
    fwdTitle: '📬 <b>【 備份信箱與轉發設定 】</b>',
    fwdTargetLabel: '備份轉發目標',
    fwdPureTg: '⚪ 純TG模式 (未設定)',
    fwdAliasLabel: 'Gmail 別名路由 (+tag)',
    fwdAliasOn: '🟢 已啟用',
    fwdAliasOff: '⚪ 已停用',
    fwdTip: '<i>💡 如需修改轉發信箱，可發送 <code>/setkey forward &lt;email&gt;</code>；輕觸下方按鈕可直接切換 Gmail 別名：</i>',
    btnToggleAliasOn: '🔄 開啟 Gmail 別名 (+tag)',
    btnToggleAliasOff: '🔄 停用 Gmail 別名 (+tag)',
    fwdAliasOnToast: '已開啟 Gmail 別名 (+tag)',
    fwdAliasOffToast: '已停用 Gmail 別名',
    fwdSetPrompt: '📬 <b>【 修改備份轉發信箱 】</b>\n━━━━━━━━━━━━━━━━━━\n請直接回覆您的新目標信箱（例如: <code>yourname@gmail.com</code>）：\n<i>（⚠️ 注意: 請確保該信箱已在 Cloudflare Email Routing 中完成驗證）</i>',
    fwdSetSuccess: (email: string) => `✅ <b>備份轉發信箱設定成功！</b>\n━━━━━━━━━━━━━━━━━━\n目標地址: <code>${email}</code>\n來信將自動透過保底軌雙軌轉遞。`,
    fwdResetToast: '已清除備份信箱，已回退為單軌純TG模式',
    fwdResetDone: '✅ <b>已清除自訂備份信箱！</b>',
    toastUpdated: '已更新設定！',
    toastCancelled: '已取消目前操作',
    statusEngineLabel: 'AI 審信引擎',
    statusKeyLabel: '金鑰狀態',
    statusKeyReady: '🟢 已就緒',
    statusKeyNone: '⚪ 未綁定',
    statusForwardLabel: '備份信箱',
    statusForwardNone: '⚪ 未設定 (純TG)',
    statusAliasLabel: 'Gmail 別名',
    statusAliasOn: '🟢 已開啟 (+tag)',
    statusAliasOff: '⚪ 已停用',
    statusRulesLabel: '自訂規則',
    statusRulesUnit: '條',
    statusKeywordsLabel: '垃圾攔截詞',
    statusKeywordsUnit: '個',
    statusLangLabel: '顯示語言',
    tipTapButtons: '點擊下方按鈕進行操作',
  },

  replyKeyboard: {
    send: '✉️ 寫郵件',
    recent: '📬 最近郵件',
    menu: '🎛️ 控制台',
    status: '📊 狀態',
    routes: '📂 路由',
    more: '⚙️ 更多設定',
  },

  providerCommand: {
    title: '🏢 <b>【 選擇 AI 廠商 】</b>',
    current: (provider: string, model: string) => `目前廠商: <b>${provider}</b> (模型: <code>${model}</code>)`,
    prompt: '請直接回覆對應序號進行切換（5分鐘內有效）：',
    success: (provider: string, model: string, note: string) =>
      `✅ <b>API 廠商切換成功！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• 目前廠商: <b>${provider}</b>\n` +
      `• 執行模型: <code>${model}</code>\n` +
      `${note}`,
    invalidOption: '❌ 無效的序號，請輸入 1 到 9 之間的數字。如需退出請發送 /cancel。',
    kvError: '❌ 無法儲存設定，未偵測到綁定的 MAIL_ROUTES_KV 資料庫。',
    tipSetKey: '💡 提示: 若該廠商需要 API Key，可發送 <code>/setkey ai &lt;你的Key&gt;</code> 進行綁定。如需更換模型，可發送 <code>/model</code>。',
  },

  modelCommand: {
    title: (provider: string) => `🧠 <b>【 請選擇 ${provider} 執行模型 】</b>`,
    current: (model: string) => `目前執行模型: <code>${model}</code>`,
    prompt: '請直接回覆對應序號完成切換，或直接回覆自訂模型名稱（5分鐘内有效）：',
    success: (model: string) =>
      `✅ <b>執行模型更新成功！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `目前生效模型: <code>${model}</code>`,
    invalidOption: '❌ 無效的模型序號或名稱。如需退出請發送 /cancel。',
    kvError: '❌ 無法儲存設定，未偵測到綁定的 MAIL_ROUTES_KV 資料庫。',
  },

  langCommand: {
    selectPrompt:
      '🌐 <b>【 語言偏好設定 / Language Settings 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '請選擇 Telegram 訊息卡片與指令的顯示語言：\n' +
      'Please select your preferred language for notifications and commands:',
    currentLang: (name: string) => `\n📌 目前生效語言: <b>${name}</b>`,
    successAlert: (name: string) => `語言已成功切換為 ${name}！`,
    successCard: (name: string) =>
      `✅ <b>語言偏好已更新！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `目前系統語言已設定為: <b>${name}</b>\n` +
      `後續收到的新郵件推播卡片、安全性警報與指令面板將即刻以此語言呈現。\n\n` +
      `💡 <i>發送 /help 可查看目前語言的完整指令字典。</i>`,
    invalidArg:
      '❌ <b>無效的語言代碼！</b>\n' +
      '可用語言選項: <code>zh-CN</code> (简体中文), <code>en-US</code> (English), <code>zh-TW</code> (繁體中文), <code>ja-JP</code> (日本語), <code>ko-KR</code> (한국어), <code>pt-BR</code> (Português), <code>ru-RU</code> (Русский), <code>es-ES</code> (Español), <code>fr-FR</code> (Français), <code>de-DE</code> (Deutsch)\n' +
      '範例: <code>/lang tw</code> 或直接發送 <code>/lang</code> 開啟互動式選單。',
  },

  startCommand: {
    title: '👋 <b>cf-mail2tg-aibot 郵件閘道</b>',
    subtitle: '郵件轉推與 AI 審信閘道已就緒。',
    statusSectionTitle: '📊 <b>運作狀態:</b>',
    statusRunningLabel: '運作狀態',
    statusRunningValue: '線上',
    statusEngineLabel: '審信引擎',
    statusForwardLabel: '備份轉發',
    statusNoForward: '未設定 (純TG)',
    statusAliasOn: 'Gmail 別名已啟用',
    statusAliasOff: '直轉模式',
    statusDefenseLabel: '安全策略',
    statusDefenseValue: '攔截附件 (550) · 上限 5MB',
    guideTip: '點擊下方按鈕進入控制台或查看教學。',
    btnOpenMenu: '🎛️ 控制台',
    btnGuide: '📖 使用指南',
  },

  usageGuide: {
    title: '📖 <b>【 cf-mail2tg-aibot 使用指南 】</b>',
    subtitle: '閘道基礎功能與設定說明：',
    principlesTitle: '⚙️ <b>1. 工作流程</b>',
    principlesContent:
      '• <b>郵件接收</b>: 網域信箱接收來信，由 Worker 腳本進行過濾與結構化解析。\n' +
      '• <b>基礎防護</b>: 攔截超大郵件 (預設 5MB) 與危險格式附件，防止垃圾郵件衝擊。\n' +
      '• <b>雙軌投遞</b>: 提取內文文字與驗證碼推送至 Telegram，同時原樣轉發至備份信箱。',
    tagsTitle: '🏷️ <b>2. 郵件分類與驗證碼</b>',
    tagsContent:
      '• <b>意圖類型</b>: <code>驗證</code> · <code>行銷</code> · <code>告警</code> · <code>帳單</code> · <code>業務</code> · <code>通知</code>\n' +
      '• <b>驗證碼提取</b>: 識別到登入與註冊驗證碼時置頂顯示，支援直接點擊複製。\n' +
      '• <b>安全校驗</b>: 校驗寄件人 SPF / DKIM 簽名狀態以標識寄件來源可信度。',
    antiSpamTitle: '🛡️ <b>3. 垃圾攔截與靜默推送</b>',
    antiSpamContent:
      '• <b>規則過濾</b>: 識別含退訂標頭 (RFC 8058) 或命中攔截詞庫的郵件，自動歸為行銷分類。\n' +
      '• <b>靜默通知</b>: 行銷郵件預設啟用靜音推送，且不觸發 AI 模型調用以節約算力。\n' +
      '• <b>詞庫匹配</b>: 根據系統語言自動匹配詞庫，支援使用 <code>/addkeywords</code> 自行擴充。',
    routesTitle: '📂 <b>4. 前綴路由與別名</b>',
    routesContent:
      '• <b>前綴分流</b>: 根據收信前綴歸類業務畫像（如 <code>support@</code> 歸為客服，<code>admin@</code> 归为個人）。\n' +
      '• <b>信箱別名</b>: 啟用後轉發時自動追加 <code>+tag</code> 別名（如 <code>user+support@gmail.com</code>），便於在信箱內分類歸檔。',
    commandsTitle: '⚡ <b>5. 常用指令速查</b>',
    commandsContent:
      '• <code>/start</code> - 🚀 概覽\n' +
      '• <code>/menu</code> - 🎛️ 控制台\n' +
      '• <code>/send</code> - ✉️ 寫郵件\n' +
      '• <code>/status</code> - 📊 狀態\n' +
      '• <code>/routes</code> - 📂 路由\n' +
      '• <code>/keywords</code> - 🚫 攔截詞\n' +
      '• <code>/export</code> - 📦 匯出\n' +
      '• <code>/lang</code> - 🌐 語言',
    footerTip: '輕觸訊息下方按鈕即可快捷操作，無需手動輸入指令。',
    btnBackStart: '🔙 返回總覽',
    btnBackDashboard: '🎛️ 控制台',
    btnViewDocs: '🌐 查看 GitHub 詳細文件',
    hubTitle: '📖 <b>使用指南</b>',
    hubSubtitle: '選一個想看的功能，或點「新手引導」手把手寄出第一封郵件：',
    btnTour: '🎮 新手引導',
    btnCatRead: '📬 收信與看信',
    btnCatSend: '✉️ 寫信與回信',
    btnCatRoutes: '📂 路由與轉發',
    btnCatSpam: '🚫 攔截與白名單',
    btnCatAi: '🤖 AI 與常用工具',
    btnCatAll: '📋 全流程總覽',
    btnBackGuide: '🔙 返回指南',
    btnPrevStep: '⬅️ 上一步',
    btnNextStep: '下一步 ➡️',
    btnTrySend: '✉️ 立即寫第一封郵件',
    catRead:
      '📬 <b>收信與看信</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>自動收信</b>：別人寄到你網域信箱的信，會自動推送到這裡。\n' +
      '• <b>驗證碼置頂</b>：登入/註冊驗證碼會單獨放在最上方，點一下即可複製。\n' +
      '• <b>卡片按鈕</b>：每封信下方都有按鈕：\n' +
      '  - <code>↩️ 回覆</code>：直接回信給寄件人\n' +
      '  - <code>✨ AI 總結 / AI 翻譯</code>：一鍵看重點或翻譯\n' +
      '  - <code>📋 複製內文</code> / <code>📖 全文</code>：查看或複製完整內容\n' +
      '  - <code>🔎 搜原件</code>：產生 Gmail 搜尋詞，快速找回原郵件\n' +
      '• <b>查歷史郵件</b>：點底部「📬 最近郵件」或發 <code>/recent</code>，支援依時間、寄件人、關鍵字篩選。',
    catSend:
      '✉️ <b>寫信與回信</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>發起新郵件</b>：點「✉️ 寫郵件」或發 <code>/send</code>，按提示 3 步完成：\n' +
      '  1️⃣ 選寄件信箱（也可點自訂前綴臨時起名）\n' +
      '  2️⃣ 輸收件人信箱（支援直接點常用聯絡人）\n' +
      '  3️⃣ 輸主旨和內文\n' +
      '• <b>帶圖片或檔案</b>：輸入內文時，直接傳圖片或檔案過來即可自動附帶。\n' +
      '• <b>發信名片</b>：在控制台可設定寄件人署名、問候語與落款簽名，寄出前可一鍵開關。\n' +
      '• <b>二次確認</b>：寄出前會顯示完整預覽，確認無誤再點「🚀 傳送」。\n' +
      '• <b>直接回信</b>：點任意郵件下方的「↩️ 回覆」，傳文字或圖片即可。',
    catRoutes:
      '📂 <b>路由與轉發</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>依前綴自動分類</b>：寄到不同前綴的郵件會自動打標籤（如 <code>support@</code> 歸為客服，<code>admin@</code> 歸為個人）。\n' +
      '• <b>自訂規則</b>：在控制台「📂 業務路由」點新增，或發 <code>/add 標籤 前綴</code>；刪除用 <code>/del 前綴</code>。\n' +
      '• <b>備份轉發</b>：在「📬 信箱轉發」綁定你的常用信箱（如 Gmail），收信時會自動備份一份過去。\n' +
      '• <b>Gmail 別名</b>：開啟後轉發地址會自動帶上 <code>+標籤</code>（如 <code>name+support@gmail.com</code>），方便信箱自動歸檔。',
    catSpam:
      '🚫 <b>攔截與白名單</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>廣告自動靜音</b>：帶退訂連結或命中攔截詞的推廣郵件，會靜音推送，不打擾你。\n' +
      '• <b>管理攔截詞</b>：發 <code>/keywords</code> 查看全部詞庫，直接回覆訊息即可修改；發 <code>/addkeywords 詞</code> 追加新詞。\n' +
      '• <b>信任白名單</b>：發 <code>/whitelist</code> 查看或修改白名單。白名單寄件人永不靜音、直接響鈴。\n' +
      '• <b>安全攔截</b>：超過 5MB 的超大郵件和危險附件會自動拒收。',
    catAi:
      '🤖 <b>AI 與常用工具</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>AI 開關與切換</b>：在「⚙️ 更多設定 → 🤖 AI 模型」可切換廠商、模型與逾時上限；也可用 <code>/provider</code>、<code>/model</code>。\n' +
      '• <b>更新金鑰</b>：用 <code>/setkey ai 你的Key</code> 或 <code>/setkey forward 信箱</code> 隨時修改。\n' +
      '• <b>匯出備份</b>：點「📦 資料匯出」或發 <code>/export</code>，匯出歷史郵件記錄。\n' +
      '• <b>其他工具</b>：<code>/status</code> 看運作狀態、<code>/lang</code> 換語言、<code>/setup</code> 跑設定精靈、<code>/cancel</code> 隨時取消目前操作。',
    catAll:
      '📋 <b>全流程總覽</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>1️⃣ 收到郵件</b>\n' +
      '別人寄信到你的網域信箱 → 自動分類（驗證碼/帳單/工作/廣告）→ 廣告靜音、重要郵件響鈴，同時轉發備份信箱。\n\n' +
      '<b>2️⃣ 看信與處理</b>\n' +
      '點開置頂驗證碼即可複製；點郵件下方按鈕可 AI 總結、翻譯、看全文或翻看「📬 最近郵件」。\n\n' +
      '<b>3️⃣ 寫信與回信</b>\n' +
      '點「✉️ 寫郵件」或郵件下方「↩️ 回覆」→ 填好內容和附件 → 二次確認後點「🚀 傳送」。\n\n' +
      '<b>4️⃣ 管理設定</b>\n' +
      '在「🎛️ 控制台」管理路由、攔截詞、白名單、AI 模型、發信名片和語言。\n\n' +
      '⚡ <b>常用指令</b>：<code>/send</code> 寫信 · <code>/recent</code> 最近郵件 · <code>/menu</code> 控制台 · <code>/status</code> 狀態 · <code>/cancel</code> 取消',
    tour1:
      '🎮 <b>新手引導 (1/4) · 找到寫郵件</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '歡迎！只需 4 步，帶你寄出一封完整的郵件。\n\n' +
      '<b>第一步：開啟寫信功能</b>\n' +
      '你可以用任意一種方式開始：\n' +
      '• 點擊底部快捷鍵盤裡的「✉️ 寫郵件」\n' +
      '• 或直接發送指令 <code>/send</code>\n\n' +
      '<i>點擊「下一步」看看怎麼選寄件人與收件人。</i>',
    tour2:
      '🎮 <b>新手引導 (2/4) · 選寄件人與收件人</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>第二步：選寄誰、寄給誰</b>\n' +
      '1. 點一個你要用的<b>寄件信箱</b>（也可以點「✍️ 自訂前綴」臨時起一個前綴）。\n' +
      '2. 輸入對方的<b>收件人信箱</b>（例如 <code>alice@example.com</code>），若下方有常用聯絡人按鈕，直接點一下即可選中。\n\n' +
      '<i>隨時發 <code>/cancel</code> 或點「❌ 取消」都能退出。</i>',
    tour3:
      '🎮 <b>新手引導 (3/4) · 填主旨、內文與附件</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>第三步：寫內容（可帶圖/檔案）</b>\n' +
      '1. 按提示輸入<b>郵件主旨</b>（例如：你好）。\n' +
      '2. 直接發送<b>內文</b>（支援多行文字）。\n' +
      '💡 <i>如果要寄圖片或檔案，不用打字，直接把圖片/檔案傳過來，系統會自動作為附件帶上。</i>',
    tour4:
      '🎮 <b>新手引導 (4/4) · 確認並寄出</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>第四步：檢查並點傳送</b>\n' +
      '送出內文後，你會看到一張<b>二次確認卡片</b>：\n' +
      '• 核對寄件人、收件人、主旨、內文和附件數量。\n' +
      '• 若有設定發信名片，還能點按鈕開關署名或落款。\n' +
      '• 沒問題就點「🚀 傳送」，郵件立刻寄出！\n\n' +
      '👇 <b>準備好了嗎？點下面按鈕直接實戰一次：</b>',
  },

  helpCommand: {
    title: '📖 <b>【 cf-mail2tg-aibot 指令幫助 】</b>',
    menuHint: '您可直接點選左下角 <b>[Menu]</b> 按鈕或發送以下指令：',
    keysSectionTitle: '🔑 <b>狀態與配置指令:</b>',
    configDesc: '• <code>/config</code> - 查看運作狀態與金鑰詳情 (附遮罩)',
    providerDesc: '• <code>/provider</code> - 互動式切換 AI 廠商',
    modelDesc: '• <code>/model</code> - 互動式切換運行模型版本',
    setkeyAiDesc: '• <code>/setkey ai &lt;key&gt;</code> - 手機端熱更新通用 AI API Key',
    setkeyMinimaxDesc: '• <code>/setkey minimax &lt;key&gt;</code> - 手機端熱更新大模型金鑰',
    setkeyForwardDesc: '• <code>/setkey forward &lt;email&gt;</code> - 手機端熱更新備份信箱',
    resetkeyDesc: '• <code>/resetkey &lt;minimax|forward&gt;</code> - 重設動態覆蓋回退預設值',
    keywordsSectionTitle: '📋 <b>行銷關鍵字與防垃圾指令:</b>',
    keywordsDesc: '• <code>/keywords</code> - 查看並一鍵複製全部行銷關鍵字',
    addkeywordsDesc: '• <code>/addkeywords</code> - 增量安全追加關鍵字（絕不覆蓋現有詞）',
    resetkeywordsDesc: '• <code>/resetkeywords</code> - 還原系統預設基準關鍵字',
    routesSectionTitle: '🔀 <b>網域名稱路由與分流指令:</b>',
    routesDesc: '• <code>/routes</code> - 查看所有已生效的內建與 KV 路由規則',
    addDesc: '• <code>/add 標籤 前綴 [目標]</code> - 新增信箱地址分流規則',
    delDesc: '• <code>/del 前綴</code> - 刪除自訂路由規則（附二次確認）',
    langSectionTitle: '🌐 <b>國際化與多語言:</b>',
    langDesc: '• <code>/lang [語言代碼]</code> - 切換 Bot 與郵件卡片的顯示語言',
    setupSectionTitle: '🛠️ <b>配置精靈與對話:</b>',
    setupDesc: '• <code>/setup</code> - 啟動互動式 2 步配置精靈',
    cancelDesc: '• <code>/cancel</code> - 隨時取消目前進行中的精靈對話',
    footerTip: '💡 <i>提示: 您也可以隨時直接回覆 Bot 發送的任何關鍵字清單訊息進行快速修改。</i>',
  },

  configCommand: {
    title: '📊 <b>【 系統運行狀態 】</b>',
    llmTitle: '🤖 <b>大模型審信 (LLM):</b>',
    llmProvider: (provider: string) => `  • 模型廠商: <b>${provider}</b>`,
    llmReady: (source: string) => `  • 綁定狀態: ✅ 已就緒 ${source}`,
    llmNotConfigured: '  • 綁定狀態: ⚪ 未配置 (目前使用本機正則特徵嗅探)',
    llmMaskedKey: (key: string) => `  • 金鑰脫敏: <code>${key}</code>`,
    llmModel: (model: string) => `  • 運行模型: <code>${model}</code>`,
    forwardTitle: '📥 <b>備份轉發:</b>',
    forwardTarget: (target: string, source: string) => `  • 目標信箱: <code>${target}</code> ${source}`,
    forwardNotConfigured: '  • 目標信箱: ⚪ 未設定 (純TG模式)',
    forwardAliasesActive: '  • 別名分流: ✅ 已啟用 (+tag)',
    forwardAliasesDisabled: '  • 別名分流: ⚪ 已停用',
    kvTitle: '🗄️ <b>KV 資料庫 (MAIL_ROUTES_KV):</b>',
    kvConnected: '  • 連線狀態: ✅ 已連線',
    kvNotConnected: '  • 連線狀態: ❌ 未連線',
    kvKeywordsCount: (count: number) => `  • 攔截關鍵字: <b>${count}</b> 個`,
    kvCustomRulesCount: (count: number) => `  • 自訂路由: <b>${count}</b> 條`,
    securityTitle: '🛡️ <b>安全策略:</b>',
    securityBlockAll: '  • 附件攔截: 🔴 全量拒信 (SMTP 550)',
    securityHighRiskOnly: '  • 附件攔截: 🟢 僅攔截高風險格式',
    securityMaxCap: (size: string) => `  • 體積上限: <b>${size}</b> (SMTP 552)`,
    securityMarketingPolicy: (policy: string) =>
      `  • 行銷推播策略: <code>${policy === 'mute' ? '完全不推TG (mute)' : '靜音不響鈴 (silent)'}</code>`,
    systemLangTitle: '🌐 <b>系統顯示語言:</b>',
    systemLangDesc: (name: string, source: string) => `  • 目前語言: <b>${name}</b> ${source}`,
    shortcutsTitle: '💡 <b>快捷更新指令:</b>',
    shortcutProvider: '• <code>/provider</code> - 互動式切換 AI 廠商',
    shortcutModel: '• <code>/model</code> - 互動式切換模型版本',
    shortcutSetkeyAi: '• <code>/setkey ai &lt;API_KEY&gt;</code> - 熱更新目前大模型金鑰',
    shortcutSetkeyMinimax: '• <code>/setkey minimax &lt;API_KEY&gt;</code> - 熱更新大模型金鑰',
    shortcutSetkeyForward: '• <code>/setkey forward &lt;信箱地址&gt;</code> - 熱更新備份信箱',
    shortcutSetkeyResend: '• <code>/setkey resend re_...</code> - 綁定 Resend 發信金鑰',
    shortcutResetkeyMinimax: '• <code>/resetkey minimax</code> - 清除金鑰動態覆蓋並回退',
    shortcutResetkeyForward: '• <code>/resetkey forward</code> - 清除備份信箱動態覆蓋',
    shortcutResetkeyResend: '• <code>/resetkey resend</code> - 重設 Resend 發信金鑰',
    shortcutLang: '• <code>/lang</code> - 切換系統顯示語言 (支援10種主流語言)',
    llmFreeReady: '(邊緣免密·就緒)',
    resendTitle: '📤 <b>【 快捷回覆通道 (Resend) 】</b>',
    resendReady: (maskedKey: string, source: string) => `  • 發信狀態: 🟢 已就緒 <code>${maskedKey}</code> ${source}`,
    resendNotBound: '  • 發信狀態: ⚪ 未綁定 (發送 <code>/setkey resend re_...</code> 開啟回覆)',
  },

  setkeyCommand: {
    helpTitle: '💡 <b>【 金鑰設定說明 】</b>',
    helpUsage: '<b>格式:</b> <code>/setkey &lt;類型&gt; &lt;值&gt;</code>',
    helpAi: '• <b>更新通用 AI 金鑰:</b>\n  <code>/setkey ai sk-your-api-key</code>',
    helpResend: '• <b>更新 Resend 郵件回覆發信金鑰:</b>\n  <code>/setkey resend re_your-api-key</code>',
    helpMinimax: '• <b>更新大模型金鑰:</b>\n  <code>/setkey minimax sk-your-api-key</code>',
    helpForward: '• <b>更新備份信箱:</b>\n  <code>/setkey forward your-inbox@gmail.com</code>',
    helpTip: '💡 <i>更新後即刻儲存在 KV 並在邊緣端即時生效。</i>',
    kvError: '❌ <b>系統錯誤:</b> 未綁定 MAIL_ROUTES_KV 資料庫。',
    successAi: (maskedKey: string) =>
      `✅ <b>AI 金鑰已更新</b>\n` +
      `遮罩預覽: <code>${maskedKey}</code>`,
    successResend: (maskedKey: string) =>
      `✅ <b>Resend API Key 綁定成功！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `已持久化儲存至 KV，遮罩預覽: <code>${maskedKey}</code>\n` +
      `後續點擊郵件卡片下方的【↩️ 回覆郵件】即可自動向外寄信。`,
    resendKeyEmpty: '❌ Key 不能為空，請提供有效的 Resend API Key:',
    successMinimax: (maskedKey: string) =>
      `✅ <b>AI 金鑰已更新</b>\n` +
      `遮罩預覽: <code>${maskedKey}</code>`,
    successForward: (email: string) =>
      `✅ <b>備份信箱已更新</b>\n` +
      `目標地址: <code>${email}</code>\n` +
      `⚠️ <i>請確認該信箱已在 Cloudflare Email Routing 完成驗證。</i>`,
    invalidForwardEmail: (input: string) => `❌ 信箱格式不合法: <code>${input}</code>`,
    unsupportedType: (type: string) =>
      `❌ <b>不支援的配置類型:</b> 「<code>${type}</code>」\n目前支援 <code>ai</code>、<code>resend</code>、<code>minimax</code> 或 <code>forward</code>。`,
  },

  resetkeyCommand: {
    helpTitle: '💡 <b>【 金鑰重設說明 】</b>',
    helpUsage: '<b>格式:</b> <code>/resetkey &lt;minimax|forward&gt;</code>',
    helpDesc: '刪除 KV 中的動態覆蓋項，恢復使用環境變數中的初始預設值。',
    kvError: '❌ <b>系統錯誤:</b> 未綁定 MAIL_ROUTES_KV 資料庫。',
    successReset: (subType: string) =>
      `🔄 <b>已重設 ${subType} 動態配置！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `已清除 KV 動態覆蓋，系統已自動回退至環境變數中的初始預設配置。`,
  },

  keywordsCommand: {
    title: '📋 <b>【 目前垃圾攔截關鍵字庫 】</b>',
    countDesc: (count: number) => `目前生效關鍵字共 <b>${count}</b> 個。`,
    instructions:
      '💡 <b>修改方式（複製修改後【直接回覆本則訊息】）：</b>\n' +
      '1. 按一下下方灰色代碼塊，在手機或電腦上一鍵複製全部內容；\n' +
      '2. 選擇<b>「回覆 (Reply)」本則訊息</b>（或直接發送 <code>setkeywords ...</code>），貼上並視需求增刪關鍵字（<b>一行一個關鍵字</b>）；\n' +
      '3. 發送後閘道將自動全量更新並即刻在邊緣生效！',
    emptyError:
      '❌ <b>更新失敗:</b> 未偵測到任何有效關鍵字。\n請輸入至少一個關鍵字（每行一個），支援直接回覆修改。',
    kvError: '❌ <b>系統錯誤:</b> 未綁定 MAIL_ROUTES_KV 資料庫。',
    successUpdate: (count: number, preview: string, moreCount: string) =>
      `✅ <b>已更新 ${count} 個攔截詞</b>\n\n` +
      `<code>${preview}${moreCount}</code>`,
    moreItemsCount: (count: number) => ` 等共 ${count} 個`,
    updateError: '❌ <b>更新失敗:</b> 儲存至資料庫時出現異常。',
    addHelpTitle: '💡 <b>【 新增關鍵字說明 】</b>',
    addHelpUsage: '<b>格式:</b> <code>/addkeywords 關鍵字1\n關鍵字2</code>',
    addHelpDesc: '系統將自動去重並安全合併至現有詞庫，<b>絕不會覆蓋原有的關鍵字</b>。',
    successAppend: (addedCount: number, totalCount: number, preview: string) =>
      `✅ <b>已新增 ${addedCount} 個攔截詞</b>（共 ${totalCount} 個）\n\n` +
      `<code>${preview}</code>`,
    appendError: '❌ <b>新增失敗:</b> 儲存至資料庫時出現異常。',
    resetSuccess: (count: number) =>
      `🔄 <b>【行銷關鍵字已重設為預設基準】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `已還原系統預設的 <b>${count}</b> 個中英文標準行銷關鍵字。`,
  },

  whitelistCommand: {
    title: '⭐ <b>【 郵件信任白名單庫 】</b>',
    countDesc: (count: number) => `目前生效白名單條目共 <b>${count}</b> 條。`,
    instructions:
      '💡 <b>修改方式（複製修改後【直接回覆本則訊息】）：</b>\n' +
      '1. 點擊下方灰色程式碼區塊，一鍵複製全部內容；\n' +
      '2. 選擇<b>「回覆 (Reply)」本則訊息</b>（或發送 <code>setwhitelist ...</code>），貼上並增刪信箱或網域（<b>一行一個信箱或 @網域</b>）；\n' +
      '3. 白名單寄件者將<b>永不被判定為行銷郵件</b>，且免調 AI 節省額度！',
    emptyError:
      '❌ <b>更新失敗:</b> 未偵測到任何有效白名單條目。\n請輸入至少一個信箱或網域（每行一個）。',
    kvError: '❌ <b>系統錯誤:</b> 未綁定 MAIL_ROUTES_KV 資料庫。',
    successUpdate: (count: number, preview: string, moreCount: string) =>
      `✅ <b>已更新 ${count} 條白名單</b>\n\n` +
      `<code>${preview}${moreCount}</code>`,
    moreItemsCount: (count: number) => ` 等共 ${count} 條`,
    updateError: '❌ <b>更新失敗:</b> 儲存至資料庫時發生異常。',
    addHelpTitle: '💡 <b>【 新增白名單說明 】</b>',
    addHelpUsage: '<b>格式:</b> <code>/addwhitelist 信箱1\n信箱2</code> 或 <code>/addwhitelist @domain.com</code>',
    addHelpDesc: '系統將自動去重並安全合併至現有白名單，<b>絕不會覆蓋原有條目</b>。',
    successAppend: (addedCount: number, totalCount: number, preview: string) =>
      `✅ <b>已新增 ${addedCount} 條白名單</b>（共 ${totalCount} 條）\n\n` +
      `<code>${preview}</code>`,
    appendError: '❌ <b>新增失敗:</b> 儲存至資料庫時發生異常。',
    resetSuccess: (count: number) =>
      `🔄 <b>【信任白名單已重設為預設基準】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `已還原預設設定，管理員信箱已自動納入信任基準。`,
  },

  routesCommand: {
    title: '📋 <b>【 目前分流規則庫 】</b>',
    presetBaselineTitle: '🔹 <b>系統預設基準畫像:</b>',
    fallbackGeneric: '• <i>(其餘未匹配地址)</i> ➔ 🏷️ <b>通用</b>',
    customRulesTitle: '🔸 <b>動態自訂規則 (KV 儲存):</b>',
    noCustomRules: '<i>(暫無自訂規則，可使用 add 個人 xxx 快速新增)</i>',
    addHelpTitle: '💡 <b>【 新增規則說明 】</b>',
    addHelpUsage:
      '<b>格式:</b> <code>add &lt;標籤&gt; &lt;前綴&gt; [轉發信箱]</code>\n\n' +
      '• <b>標籤限定:</b> <code>個人</code>、<code>通用</code>、<code>免費產品</code>、<code>付費產品</code>、<code>商業支援</code>\n' +
      '• <b>前綴說明:</b> 例如輸入 <code>support</code> 對應 <code>support@你的網域</code>\n' +
      '• <b>轉發信箱:</b> 可選，未提供時預設使用主轉發信箱\n\n' +
      '<b>範例:</b>\n' +
      '• <code>add 個人 blog</code>\n' +
      '• <code>add 商業支援 help user@domain.com</code>',
    addMissingPrefix:
      '❌ <b>新增失敗:</b> 缺少前綴參數。\n正確格式: <code>add &lt;標籤&gt; &lt;前綴&gt; [轉發信箱]</code>',
    addInvalidTag: (allowed: string, input: string) =>
      `❌ <b>新增失敗:</b> 標籤必須為 [${allowed}] 之一。\n您輸入的標籤為「<code>${input}</code>」，請檢查後重試。`,
    addInvalidPrefix: (prefix: string) =>
      `❌ <b>新增失敗:</b> 信箱前綴「<code>${prefix}</code>」格式不合法，僅支援英數字、點及減號。`,
    addSuccess: (prefix: string, tag: string, forward: string) =>
      `✅ <b>新路由規則新增成功！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `📬 <b>目標前綴:</b> <code>${prefix}</code>\n` +
      `🏷️ <b>歸屬標籤:</b> ${tag}\n` +
      `📥 <b>轉發目標:</b> <code>${forward || '(未配置獨立轉發，純TG通知)'}</code>\n\n` +
      `💡 <i>Catch-all 開啟後，發往該前綴的郵件將即刻按此規則分流。</i>`,
    delHelpTitle: '💡 <b>【刪除規則命令說明】</b>',
    delHelpUsage: '<b>格式:</b> <code>del &lt;前綴&gt;</code>\n<b>範例:</b> <code>del blog</code>',
    delNotFound: (prefix: string) =>
      `⚠️ <b>未找到規則:</b> 資料庫中未找到前綴為 <code>${prefix}</code> 的自訂規則。`,
    delConfirmPrompt: (prefix: string, tag: string, forward: string) =>
      `⚠️ <b>請二次確認是否刪除規則？</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `📬 <b>目標前綴:</b> <code>${prefix}</code>\n` +
      `🏷️ <b>目前標籤:</b> ${tag}\n` +
      `📥 <b>轉發目標:</b> <code>${forward || '(無獨立轉發)'}</code>\n\n` +
      `⚠️ <i>請點選下方按鈕確認，點選後將從資料庫徹底抹除！</i>`,
    delBtnConfirm: '🔴 確認刪除',
    delBtnCancel: '⚪ 取消',
    delAlertDeleted: '已從資料庫徹底刪除',
    delAlertNotFound: '未找到該規則',
    delSuccessText: (prefix: string) =>
      `🗑️ <b>已徹底刪除規則！</b>\n━━━━━━━━━━━━━━━━━━\n前綴 <code>${prefix}</code> 相關的路由與分流配置已完全從資料庫抹除。`,
    delNotFoundText: (prefix: string) =>
      `⚠️ <b>刪除失敗:</b> 未在資料庫中找到 <code>${prefix}</code>，可能已被刪除。`,
    delAlertCancelled: '操作已取消',
    delCancelledText: (prefix: string) =>
      `❌ 已取消，<code>${prefix}</code> 規則保持不變。`,
  },

  setupCommand: {
    startWizardText:
      `🚀 <b>【 快速配置精靈 (1/2) · 備份信箱 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `歡迎使用極速配置精靈！本精靈將分 2 步帶您完成核心憑證綁定。\n` +
      `💡 <i>輸入 <code>skip</code> 可跳過目前步驟，隨時發送 <code>/cancel</code> 可退出精靈。</i>\n\n` +
      `<b>第 1 步: 配置備份轉發信箱 (Forward Email)</b>\n` +
      `用於將入站郵件無損雙軌轉發至您的主力信箱（如 Gmail）。\n` +
      `⚠️ <i>注意: 請確保該信箱已在 Cloudflare 儀表板的「Email Routing ➔ Destination addresses」中完成驗證！</i>\n\n` +
      `👉 <b>請直接回覆您的目標接收信箱</b> (如 <code>yourname@gmail.com</code>)，或發送 <code>skip</code> 跳過:`,
    cancelSuccess:
      `❌ <b>已退出配置精靈</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `目前精靈會話已重設，未完成的配置保持原狀。您可隨時發送 <code>/setup</code> 重新開始。`,
    skipStep1Text:
      `⏭️ <b>已跳過備份信箱配置。</b>\n\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `🚀 <b>【 快速配置精靈 (2/2) · 選擇 AI 廠商 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>第 2 步：選擇 AI 廠商與金鑰（選填）</b>\n` +
      `用於智慧分類郵件、提取驗證碼、摘要與翻譯。\n` +
      `• 選 <b>Workers AI</b>：完全免費、免填 Key，點擊即完成！\n` +
      `• 選其他廠商：點擊下方廠商後輸入對應 API Key（之後也可用 <code>/provider</code> 隨時切換）。\n\n` +
      `👉 請點擊下方按鈕選擇 AI 廠商，或傳送 <code>skip</code> 使用本機規則完成配置：`,
    formatErrorStep1: (input: string) =>
      `❌ <b>信箱格式不合法！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `您輸入的內容為: <code>${input}</code>\n` +
      `請輸入合法的信箱格式（例如: <code>mymail@gmail.com</code>），或發送 <code>skip</code> 跳過目前步驟:`,
    successStep1Text: (email: string) =>
      `✅ <b>備份信箱綁定成功！</b>\n` +
      `已儲存目標地址: <code>${email}</code>\n\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `🚀 <b>【 快速配置精靈 (2/2) · 選擇 AI 廠商 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>第 2 步：選擇 AI 廠商與金鑰（選填）</b>\n` +
      `用於智慧分類郵件、提取驗證碼、摘要與翻譯。\n` +
      `• 選 <b>Workers AI</b>：完全免費、免填 Key，點擊即完成！\n` +
      `• 選其他廠商：點擊下方廠商後輸入對應 API Key（之後也可用 <code>/provider</code> 隨時切換）。\n\n` +
      `👉 請點擊下方按鈕選擇 AI 廠商，或傳送 <code>skip</code> 使用本機規則完成配置：`,
    step2Card:
      `🚀 <b>【 快速配置精靈 (2/2) · 選擇 AI 廠商 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>第 2 步：選擇 AI 廠商與金鑰（選填）</b>\n` +
      `用於智慧分類郵件、提取驗證碼、摘要與翻譯。\n` +
      `• 選 <b>Workers AI</b>：完全免費、免填 Key，點擊即完成！\n` +
      `• 選其他廠商：點擊下方廠商後輸入對應 API Key（之後也可用 <code>/provider</code> 隨時切換）。\n\n` +
      `👉 請點擊下方按鈕選擇 AI 廠商，或傳送 <code>skip</code> 使用本機規則完成配置：`,
    skipStep2Text: (fwdText: string, mmxText: string) =>
      `⏭️ <b>已跳過 AI 配置。</b>\n\n` +
      `🎉 <b>【 配置完成 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• 備份信箱: ${fwdText}\n` +
      `• AI 分類: ${mmxText}\n\n` +
      `💡 <i>之後可隨時發送 <code>/provider</code> 切換 AI 廠商，或點擊下方按鈕進控制台、看指南。</i>`,
    keyEmptyError:
      `❌ <b>API Key 不能為空</b>\n請回覆有效 Key，或傳送 <code>skip</code> 跳過：`,
    successStep2Text: (maskedKey: string, fwdText: string) =>
      `✅ <b>已儲存 AI 金鑰：</b><code>${maskedKey}</code>\n\n` +
      `🎉 <b>【 配置完成 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• 備份信箱: ${fwdText}\n` +
      `• AI 分類: ✅ 已就緒 (<code>${maskedKey}</code>)\n\n` +
      `💡 <i>現在可以點下方按鈕進控制台、看指南，或直接體驗寄第一封郵件。</i>`,
    kvRequiredError: `⚠️ <b>系統錯誤:</b> 未綁定 MAIL_ROUTES_KV 資料庫，無法啟動精靈。`,
    notConfiguredPureTg: '⚪ 未配置 (純TG單軌模式)',
    notConfiguredRegexFallback: '⚪ 未配置 (本機正則保底)',
    readyWithMask: (masked: string) => `✅ 已就緒 (<code>${masked}</code>)`,
    btnWorkersAiFree: '⚡ Workers AI (免費免 Key)',
    btnSkipStep: '⏭️ 跳過此步',
    step2FreeCompleteText: (providerName: string, model: string, fwdText: string) =>
      `✅ <b>已啟用免費邊緣 AI：</b><b>${providerName}</b>\n\n` +
      `🎉 <b>【 配置完成 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• 備份信箱: ${fwdText}\n` +
      `• AI 廠商: <b>${providerName}</b> (<code>${model}</code>)\n` +
      `• 金鑰狀態: 🟢 免 Key 原生就緒\n\n` +
      `💡 <i>之後隨時可用 <code>/provider</code> 切換其他廠商，現在可以點下方按鈕體驗全部功能！</i>`,
    step3KeyPrompt: (providerName: string, model: string) =>
      `🔑 <b>【 快速配置精靈 (2/2) · 填寫 API Key 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• 已選廠商: <b>${providerName}</b>\n` +
      `• 預設模型: <code>${model}</code>\n\n` +
      `👉 請直接回覆該廠商的 <b>API Key</b>（訊息將自動撤回以保護隱私），或點擊/傳送 <code>skip</code> 稍後再設定：`,
    successStep3Text: (providerName: string, model: string, maskedKey: string, fwdText: string) =>
      `✅ <b>已儲存 AI 金鑰：</b><code>${maskedKey}</code>\n\n` +
      `🎉 <b>【 配置完成 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• 備份信箱: ${fwdText}\n` +
      `• AI 廠商: <b>${providerName}</b> (<code>${model}</code>)\n` +
      `• AI 狀態: ✅ 已就緒 (<code>${maskedKey}</code>)\n\n` +
      `💡 <i>現在可以點下方按鈕進控制台、看指南，或直接體驗寄第一封郵件。</i>`,
    step2InvalidProvider: '⚠️ 請點擊上方按鈕選擇 AI 廠商，或傳送 <code>1~9</code> / 廠商名稱，或傳送 <code>skip</code> 跳過：',
    freeNoKeyStatus: '🟢 免 Key 運行 (已就緒)',
  },

  emailCard: {
    intentTags: {
      验证: '驗證',
      营销: '行銷',
      告警: '告警',
      账单: '帳單',
      工作: '工作',
      日常: '日常',
      业务: '業務',
      通知: '通知',
    },
    personaTags: {
      个人: '個人',
      客服: '客服',
      商务: '商務',
      产品: '產品',
      通用: '通用',
      免费产品: '免費產品',
      付费产品: '付費產品',
      商业支持: '商業支援',
    },
    newEmailTitle: (intentTag: string, targetName: string) =>
      `<b>【新郵件 · ${intentTag} · ${targetName}】</b>`,
    verificationCode: '驗證碼',
    copyHint: '輕觸直接複製',
    businessType: '收信身分',
    recipientDomain: '收信網站',
    targetEmail: '目標信箱',
    senderFrom: '發件來源',
    authSPFDKIMPass: '🛡️ <b>鑑真:</b> <code>SPF/DKIM 通過</code>',
    authSPFOnly: '🛡️ <b>鑑真:</b> <code>SPF 通過 · DKIM 未校驗</code>',
    authDKIMOnly: '🛡️ <b>鑑真:</b> <code>SPF 未校驗 · DKIM 通過</code>',
    authFailed: '🚨 <b>鑑真:</b> <code>SPF/DKIM 未通過 (疑似冒名)</code>',
    authUnknown: '🛡️ <b>鑑真:</b> <code>未知簽章</code>',
    aiRfcUnsubShortCircuit: '🏷️ <b>規則:</b> <code>退訂標頭命中 (免AI)</code>',
    aiWhitelistShortCircuit: '⭐ <b>白名單:</b> <code>直通 (免AI)</code>',
    aiKeywordShortCircuit: (keyword: string) =>
      `🏷️ <b>規則:</b> <code>關鍵字 [${keyword}] (免AI)</code>`,
    aiMarketing: '🤖 <b>分類:</b> <code>行銷推廣 (靜默)</code>',
    aiVerification: '🤖 <b>分類:</b> <code>驗證碼 (強提醒)</code>',
    aiSecurity: '🤖 <b>分類:</b> <code>安全告警 (緊急)</code>',
    aiBilling: '🤖 <b>分類:</b> <code>財務帳單 (響鈴)</code>',
    aiNotification: '🤖 <b>分類:</b> <code>系統通知 (靜默)</code>',
    aiWork: '🤖 <b>分類:</b> <code>工作往來 (響鈴)</code>',
    aiDaily: '🤖 <b>分類:</b> <code>日常溝通 (響鈴)</code>',
    aiImportant: '🤖 <b>分類:</b> <code>重要信件 (響鈴)</code>',
    aiErrorFallback: (detail: string) =>
      `🤖 <b>AI 狀態:</b> <code>⚠️ 呼叫失敗: ${detail} (保底響鈴)</code>`,
    aiRegexVerification: '🏷️ <b>規則:</b> <code>特徵匹配驗證碼 (響鈴)</code>',
    subjectLabel: '主　　題',
    noSubject: '(無主題)',
    unknownSender: '未知寄件者',
    attachmentsLabel: '附　　件',
    attachmentsSynced: '已同步至信箱',
    attachmentsUnit: (count: number) => ` 等共 ${count} 個檔案`,
    unnamedAttachment: '未命名附件',
    snippetLabel: '郵件摘要',
    noTextContent: '(無純文字內文內容)',
    snippetFolded: (max: number) => `... (僅展示前 ${max} 字)`,
    backupStatusLabel: '備份狀態',
    backupSynced: (base: string, alias?: string) =>
      `<code>已轉發 ${base}${alias ? ` · ${alias}` : ''}</code>`,
    backupFailed: (error: string) => `<code>⚠️ 轉發失敗 (${error})</code>`,
    backupPureTG: '<code>純 TG 模式</code>',
    replyContactLabel: '回覆聯絡',
    btnReply: '↩️ 回覆',
    btnViewFull: '📖 全文',
    btnLocateKeywords: '🔎 搜原件',
    locateTitle: '🔎 <b>【 備份信箱定位關鍵字 】</b>',
    locateTip: '輕觸下方程式碼區塊即可一鍵複製，貼到 Gmail 搜尋框即可秒定位原郵件：',
    locateExactLabel: '精確唯一匹配 (推薦)',
    locateFallbackLabel: '寄件人 + 主旨匹配',
    btnOpenGmailSearch: '🌐 在 Gmail 網頁版中搜尋',
  },

  securityAlerts: {
    reasonLabel: '攔截原因',
    actionLabel: '防禦動作',
    triggerLabel: '觸發原因',
    defenseStatusLabel: '防禦狀態',
    sizeCapTitle: '郵件轉發 · 超大容量熔斷攔截',
    sizeCapReason: (size: string, cap: string) =>
      `郵件大小為 <b>${size}</b>，超出閘道安全性上限 (${cap})`,
    sizeCapAction: '已向寄件者傳回 SMTP 552 退信，<b>未轉入備份信箱 (0 空間消耗)</b>。',
    sizeCapTip: '建議寄件者透過雲端硬碟或 GitHub 連結分享超大檔案。',
    attachmentTitle: '郵件轉發 · 附件安全策略攔截',
    attachmentReason: '觸發附件防禦策略',
    attachmentDetected: '偵測到附件',
    attachmentAction: '已向寄件者傳回 SMTP 550 退信，<b>未轉入備份信箱 (0 空間消耗)</b>。',
    rateLimitTitle: '郵件轉發 · 頻寬流量控管警報',
    rateLimitHighFreqSender: '高頻發信',
    rateLimitReason: '短時間內來信頻率超出上限',
    rateLimitStatusForwarded: (base: string, alias?: string) =>
      `該郵件已安全直轉備份信箱 (<code>${base}</code>${alias ? ` · 別名 <code>${alias}</code>` : ''})`,
    rateLimitStatusFailed: (error: string) => `⚠️ 轉發失敗: ${error}`,
    rateLimitStatusPureTG: '純TG通知模式 (無轉發信箱)',
    rateLimitTip: '為免打擾與防範 TG 429 頻控，本週期內已暫停此來源推播，請移至備份信箱查閱。',
  },

  replyCard: {
    promptTitle: '✉️ <b>回覆郵件</b>',
    successTitle: '✅ <b>回覆已傳送</b>',
    errorTitle: '❌ <b>回覆傳送失敗</b>',
    labelFrom: '寄件身份',
    labelTo: '回覆對象',
    labelSubject: '郵件主旨',
    labelCert: '發信憑證',
    labelSummary: '回覆內容',
    inputPrompt: '💬 <i>請直接傳送回覆內容（支援文字、圖片、檔案或貼圖）：</i>',
    cancelTip: '',
    footerNote: '',
    toastActivated: '已啟用郵件回覆，請輸入內容',
    emptyBodyError: '❌ 回覆內容不能為空，請重新傳送文字內文:',
    noKeySessionTerminated: '❌ 未偵測到 Resend API Key，回覆會話已終止。',
    noKeyCard:
      `⚠️ <b>【 未設定發信金鑰 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `系統偵測到您尚未綁定 Resend API Key，無法向外回覆郵件。\n\n` +
      `💡 <b>快捷設定:</b>\n` +
      `1. 前往 resend.com 取得 API Key\n` +
      `2. 直接向機器人傳送: <code>/setkey resend re_xxxxxx</code>\n` +
      `設定完成後即可隨時一鍵回覆！`,
    replyFailedCard: (error: string) =>
      `❌ <b>【 郵件回覆傳送失敗 】</b>\n• <b>錯誤詳情:</b> <code>${error}</code>`,
    sessionExpiredToast: '❌ 回覆會話已失效，請重新點擊回覆',
  },

  composeCard: {
    selectSenderTitle: '✉️ <b>寫郵件 · 選擇寄件人</b>',
    selectSenderPrompt: '請選擇發信路由身份，或點擊自訂前綴：',
    selectSenderTip: '<i>💡 點擊下方按鈕直接選擇：</i>',
    stepToTitle: '✉️ <b>寫郵件 (1/3) 收件人</b>',
    stepToPrompt: '💬 <i>請輸入收件人信箱（如 alice@example.com）：</i>',
    stepToSuggestPrompt: '💡 <i>點擊下方按鈕選擇聯絡人，或直接回覆新信箱：</i>',
    recipientTagWhitelist: '⭐ 白名單:',
    recipientTagOutbound: '📤 最近寄信:',
    recipientTagInbound: '📥 最近來信:',
    btnWhitelistContacts: (count: number) => `⭐ 白名單 (${count})`,
    btnRecentContacts: (count: number) => `🕒 最近聯絡人 (${count})`,
    btnBackSuggested: '⬅️ 返回推薦',
    btnPagePrev: '⬅️ 上一頁',
    btnPageNext: '下一頁 ➡️',
    toViewWhitelistHeader: (count: number, page: number, totalPages: number) =>
      `• <b>⭐ 白名單聯絡人：</b> 共 ${count} 個（第 ${page}/${totalPages} 頁）`,
    toViewRecentHeader: (count: number, page: number, totalPages: number) =>
      `• <b>🕒 最近聯絡人：</b> 共 ${count} 個（第 ${page}/${totalPages} 頁）`,
    toViewEmptyWhitelist: '尚無白名單信箱聯絡人',
    toViewEmptyRecent: '尚無最近聯絡人紀錄',
    stepSubjectTitle: '✉️ <b>寫郵件 (2/3) 主旨</b>',
    stepSubjectPrompt: '💬 <i>請輸入郵件主旨：</i>',
    stepBodyTitle: '✉️ <b>寫郵件 (3/3) 內文</b>',
    stepBodyPrompt: '💬 <i>請輸入郵件內文（支援文字、圖片、檔案或貼圖）：</i>',
    confirmTitle: '🚀 <b>【 傳送郵件二次確認 】</b>',
    confirmPrompt: '<i>可繼續傳送圖片/檔案/貼圖追加附件，或確認無誤後點擊傳送</i>',
    confirmCountdownPrompt: (seconds: number) =>
      `⏳ <b>將於 ${seconds} 秒後自動傳送</b>\n<i>可點擊下方按鈕立即傳送、暫停或取消</i>`,
    confirmCountdownPausedPrompt: '⏸ <b>自動傳送已暫停</b>\n<i>確認無誤後請手動點擊傳送或取消</i>',
    btnPauseAutoSend: '⏸ 暫停自動傳送',
    toastAutoSendPaused: '⏸ 已暫停自動傳送，請手動確認',
    unconfirmedReminderCard: (to: string, subject: string, seconds: number) =>
      `⏰ <b>【 待確認傳送提醒 】</b>\n━━━━━━━━━━━━━━━━━━\n您有一封郵件已等待 <code>${seconds}</code> 秒尚未確認傳送：\n• <b>收件人：</b> <code>${to}</code>\n• <b>主旨：</b> <b>${subject}</b>\n━━━━━━━━━━━━━━━━━━\n<i>可直接點擊下方按鈕確認傳送或取消</i>`,
    successTitle: '✅ <b>郵件已傳送</b>',
    errorTitle: '❌ <b>郵件傳送失敗</b>',
    btnConfirmSend: '🚀 傳送',
    btnCancel: '❌ 取消',
    btnCustomPrefix: '✍️ 自訂前綴',
    customPrefixTitle: '✍️ <b>【 撰寫新郵件 · 輸入自訂寄件前綴 】</b>',
    customPrefixPrompt: '💬 <i>請輸入寄件人前綴（例如：hello 或 dev）：\n發信地址將自動組合為 <code>&lt;前綴&gt;@domain</code></i>',
    customPrefixDomainLabel: (domain: string) => `🌐 <b>發信網域:</b> <code>@${domain}</code>`,
    customPrefixBody: (domain: string) =>
      `💬 <i>請輸入您希望使用的發信前綴（例如：hello 或 dev）：</i>\n` +
      `寄件地址將自動組合為 <code>&lt;前綴&gt;@${domain}</code>。\n\n` +
      `<i>（傳送 /cancel 或點擊下方按鈕可隨時取消）</i>`,
    invalidEmailAlert: '❌ 郵件地址格式無效，請重新輸入（如 alice@example.com），或發送 /cancel 取消。',
    invalidPrefixAlert: '❌ 前綴格式無效（僅支援英文字母、數字及點、減號、底線），請重新輸入，或發送 /cancel 取消。',
    noApiKeyAlert: '⚠️ 尚未設定 Resend API Key，無法主動外發郵件。',
    noKeyCard:
      `⚠️ <b>【 未設定 Resend 發信服務金鑰 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `系統偵測到您尚未設定 <code>RESEND_API_KEY</code>，暫時無法主動外發郵件。\n\n` +
      `💡 <b>設定指引:</b>\n` +
      `1. 前往 <a href="https://resend.com/api-keys">Resend 控制台</a> 取得發信 API Key；\n` +
      `2. 直接發送指令: <code>/setkey resend re_xxxxxx</code> 即可秒級熱更新生效；\n` +
      `3. 或在 Cloudflare Workers 後台綁定 <code>RESEND_API_KEY</code> 環境變數。`,
    senderPickedToast: (sender: string) => `已選定身份: ${sender}`,
    recipientPickedToast: (recipient: string) => `已選收件人: ${recipient}`,
    sessionExpiredToast: '⚠️ 發信會話已失效，請重新發起',
    invalidRecipientToast: '⚠️ 無效的收件人地址',
    sameAddressToast: '⚠️ 寄件人和收件人不能完全相同',
    emptyBodyPrompt: '❌ 郵件內文不能為空，請輸入內容或直接傳送圖片/檔案，或發送 /cancel 取消。',
    attachmentSummaryLine: (count: number, names: string, size: string) =>
      `• <b>含 ${count} 個附件:</b> ${names} (${size})`,
    bodyPreviewLabel: '📝 <b>內文預覽:</b>',
    summaryLabel: '📝 <b>郵件摘要:</b>',
    errorDetailLabel: '錯誤詳情',
    resendErrorTip: '💡 <i>請檢查 Resend 控制台是否已完成發信網域解析驗證，或發送 /setkey resend 檢查發信金鑰。</i>',
    resendSetKeyPrompt:
      '🔑 <b>【 綁定 Resend 發信 API Key 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '💬 <i>請直接在輸入框傳送您的 Resend API Key（格式如 <code>re_123456789...</code>）：</i>\n\n' +
      '<i>（傳送 /cancel 可隨時取消操作）</i>',
    resendKeyEmptyError: '❌ Key 不能為空，請重新傳送有效的 API Key:',
    resendKeyBound: (maskedKey: string) =>
      `✅ <b>Resend API Key 綁定成功！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `已持久化儲存至 KV，遮罩預覽: <code>${maskedKey}</code>\n` +
      `後續即可隨時使用 <code>/send</code> 主動發信或一鍵回覆。\n`,
    resendSetCmdHelp:
      '🔑 <b>【 設定 Resend 發信金鑰 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '用法: <code>/setresend re_your-api-key</code>\n\n' +
      '或直接點擊選單中的設定綁定。',
    resendSetCmdSuccess: (maskedKey: string) =>
      `✅ <b>Resend API Key 設定成功！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `遮罩預覽: <code>${maskedKey}</code>\n` +
      `現在您可以隨時使用 <code>/send</code> 發起新郵件或點擊通知卡片一鍵回覆！\n`,
  },

  senderProfile: {
    btnManageProfiles: '🪪 發信名片設定',
    menuTitle: '🪪 <b>【 發信名片與預設管理 】</b>',
    menuDesc: '可為每個寄件路由獨立設定寄件人署名、落款、職稱、聯絡方式、頁尾註腳及預設回信/密件副本地址；未設定的路由將繼承全域預設名片。',
    menuNotConfigured: '未設定',
    menuCustomConfigured: '✅ 已獨立設定',
    menuInheritDefault: '繼承預設',
    statusLabel: '狀態',
    btnGlobalDefault: '🌐 全域預設名片',
    detailTitle: (target: string) => `🪪 <b>【 發信名片 · ${target} 】</b>`,
    sourceCustom: '獨立設定',
    sourceDefault: '繼承全域預設',
    sourceEmpty: '未設定',
    labelDisplayName: '寄件署名',
    labelClosing: '落款致意',
    labelSignOff: '落款人',
    labelTitleOrOrg: '職稱/團隊',
    labelContact: '聯絡方式',
    labelFooter: '底部註腳',
    labelGreeting: '開場白',
    labelReplyTo: '回信地址 (Reply-To)',
    labelBcc: '預設密送 (BCC)',
    notSet: '<i>未設定</i>',
    btnEditDisplayName: '✏️ 設寄件署名',
    btnEditSignature: '✍️ 設致意與落款',
    btnEditTitle: '🏷️ 設職稱/團隊',
    btnEditContact: '🔗 設聯絡方式',
    btnEditFooter: '📌 設底部註腳',
    btnEditGreeting: '👋 設開場白',
    btnEditHeaders: '↩️ 設回信/密送',
    btnBulkTemplate: '📝 批次範本設定',
    btnApplyPreset: '🎭 套用內建預設',
    btnResetProfile: '🗑️ 清空/恢復預設',
    btnBackProfiles: '🔙 返回名片列表',
    presetTitle: (target: string) => `🎭 <b>【 選擇內建預設 · ${target} 】</b>`,
    presetPersonal: '👤 個人隨性',
    presetSupport: '🎧 產品客服',
    presetBusiness: '💼 商務合作',
    presetMinimal: '✨ 極簡純信',
    presetApplied: (name: string) => `✅ 已套用預設：${name}`,
    resetSuccess: '✅ 已清空該路由獨立名片，恢復預設繼承。',
    editFieldPrompt: (fieldLabel: string, currentVal: string) =>
      `✏️ 請回覆新的 <b>${fieldLabel}</b>：\n目前值: <code>${currentVal || '未設定'}</code>\n\n<i>💡 傳送 <code>無</code> 或 <code>clear</code> 可清空該項，傳送 /cancel 取消。</i>`,
    editHeadersPrompt: (replyTo: string, bcc: string) =>
      `↩️ 請回覆 <b>Reply-To 與預設密送 (BCC)</b>：\n<code>回信: ${replyTo || ''}</code>\n<code>密送: ${bcc || ''}</code>\n\n<i>💡 留空代表清除；多個 BCC 可用英文逗號分隔；傳送 /cancel 取消。</i>`,
    editSignaturePrompt: (closing: string, signOff: string) =>
      `✍️ 請依範本回覆 <b>落款致意語與落款人</b>：\n<code>致意: ${closing || ''}</code>\n<code>落款: ${signOff || ''}</code>\n\n<i>💡 留空代表清除；落款人留空時自動回退使用寄件署名；傳送 /cancel 取消。</i>`,
    bulkPromptTitle: (target: string) => `📝 <b>【 批次多行範本設定 · ${target} 】</b>`,
    bulkPromptHint: '請複製下方範本修改後直接回覆（保留鍵名，冒號後留空或填 <code>無</code> 代表清空該項；傳送 /cancel 取消）：',
    bulkSuccess: (target: string) => `✅ <b>${target}</b> 發信名片已批次更新！`,
    bulkInvalidEmail: (field: string, val: string) => `❌ <b>${field}</b> 信箱格式無效：<code>${val}</code>，請修正後重新回覆範本。`,
    editSuccess: (fieldLabel: string) => `✅ <b>${fieldLabel}</b> 已更新！`,
    invalidEmailError: '❌ 信箱格式無效，請檢查後重新輸入：',
    togDisplayName: '署名',
    togSignature: '落款',
    togFooter: '註腳',
    togGreeting: '開場',
    togReplyTo: '回信',
    togBcc: '密送',
    unconfiguredSuffix: '(未設)',
    alertUnconfigured: (part: string) => `⚠️ 該路由尚未設定「${part}」，請先到發信名片中設定`,
    alertSessionExpired: '⚠️ 此確認卡片已過期，請使用最新發信視窗或重新發起',
    previewFrom: '寄件署名',
    previewReplyTo: '回信地址',
    previewBcc: '預設密送',
    previewSignature: '落款預覽',
    previewGreeting: '開場白',
    previewFooter: '註腳預覽',
    replyConfirmTitle: '📨 <b>【 郵件回覆二次確認 】</b>',
  },

  inbox: {
    title: (page) => `📬 <b>【 最近郵件索引 · 第 ${page} 頁 】</b>`,
    filterSummary: (dirLabel, timeLabel, mktLabel, count) =>
      `🔎 <b>檢視:</b> ${dirLabel} · ${timeLabel} · ${mktLabel} (共 <b>${count}</b> 封)`,
    dirInbound: '僅收件',
    dirAll: '收+發',
    dirOutbound: '僅寄信',
    timeAll: '全部時間',
    timeToday: '今天',
    time7d: '近7天',
    time30d: '近30天',
    mktAll: '含行銷',
    mktNonMkt: '已隱藏行銷',
    mktOnly: '僅行銷',
    btnHideMkt: '🚫 隱藏行銷',
    btnShowMkt: '📢 顯示行銷',
    btnPageSize: (size) => `📄 ${size}筆`,
    btnPrev: '⬅️ 上一頁',
    btnNext: '下一頁 ➡️',
    btnRefresh: '🔄 重新整理',
    btnExportFiltered: '📦 匯出篩選',
    emptyList: '📭 <i>目前篩選條件下暫無郵件記錄。</i>',
    emptyPreview: '(無內文預覽)',
    dbNotReady: '⚠️ <b>D1 資料庫未綁定:</b> 目前尚未綁定 Cloudflare D1 (<code>env.DB</code>)，無法查詢歷史郵件索引。',
    footerTip: '點擊郵件查看詳情：',
    toastSentCard: '📨 已發送郵件詳情卡片',
    toastNotFound: '❌ 找不到該郵件歸檔記錄',
    toastSessionExpired: '⏳ 索引工作階段已過期，正在重新整理...',
    toastRefreshed: '🔄 已更新最新郵件',
    replayArchiveBadge: (timeStr) => `🕰️ <b>歸檔重放:</b> <code>${timeStr}</code>`,
    time90d: '近90天',
    authAll: '不限',
    authVerified: 'SPF+DKIM雙過',
    authUnverified: '認證異常',
    btnFilterPanel: '🔍 篩選',
    btnClearFilters: '🧹 清空篩選',
    btnBackFilter: '🔙 返回篩選面板',
    btnFilterTime: '時間',
    btnFilterRoute: '路由',
    btnFilterIntent: '分類',
    btnFilterAttr: '屬性/方向',
    btnFilterSender: '寄件人',
    btnFilterKeyword: '關鍵字',
    btnApplyFilters: (count) => `✅ 查看結果 (${count})`,
    filterPanelTitle: '🔍 <b>郵件篩選</b>',
    filterMatchedCount: (count) => `📊 <b>目前命中:</b> <b>${count.toLocaleString('en-US')}</b> 封郵件`,
    filterAllRoutes: '全部路由',
    filterAllIntents: '全部分類',
    filterUnlimited: '不限',
    filterNone: '無',
    badgeAll: '全部',
    badgeSet: '已設',
    badgeUnlimited: '不限',
    badgeNone: '無',
    labelTime: '時間範圍',
    labelDirection: '收發方向',
    labelRoutes: '收信路由',
    labelSender: '寄件人/網域',
    labelIntents: '郵件分類',
    labelAttributes: '行銷/鑑真',
    labelKeyword: '關鍵字',
    subMenuTimePrompt: '📅 <b>【 選擇索引時間範圍 】</b>\n━━━━━━━━━━━━━━━━━━\n請選擇預設時間視窗或自訂 UTC 日期區間：',
    subMenuRoutePrompt: '🔀 <b>【 按收信路由篩選 (支援多選) 】</b>\n━━━━━━━━━━━━━━━━━━\n輕觸勾選路由前綴，或手動輸入完整信箱：',
    subMenuSenderPrompt: '👤 <b>【 按寄件人篩選 (支援多選) 】</b>\n━━━━━━━━━━━━━━━━━━\n🕒 最近來信 / 🔥 歷史高頻寄件人（點擊勾選，或手動輸入任意信箱/@網域）：',
    subMenuIntentPrompt: '🏷️ <b>【 按郵件分類篩選 (支援多選) 】</b>\n━━━━━━━━━━━━━━━━━━\n勾選需要查看的郵件類型（全部未選表示不限）：',
    btnManualSenderInput: '✏️ 手動輸入信箱/@網域',
    btnClearSender: '🧹 清空寄件人',
    noSenderSuggestions: '暫無歷史寄件人記錄，可直接點擊下方按鈕手動輸入。',
    subMenuAttrPrompt: '🛡️ <b>【 屬性、安全認證與收發方向篩選 】</b>\n━━━━━━━━━━━━━━━━━━\n輕觸下方按鈕可循環切換各維度條件：',
    inputPromptDate: '📅 <b>【 輸入自訂時間區間 (UTC) 】</b>\n━━━━━━━━━━━━━━━━━━\n請回覆日期範圍，例如：\n• <code>2026-11-01 ~ 2026-12-09</code>\n• <code>2026-12-01</code> <i>(僅單日)</i>\n發送 <code>clear</code> 恢復全部時間，發送 <code>/cancel</code> 取消。',
    inputPromptSender: '👤 <b>【 輸入寄件人 / 網域篩選 】</b>\n━━━━━━━━━━━━━━━━━━\n支援輸入完整信箱、網域或 <code>@網域</code>（可用逗號分隔多個），例如：\n• <code>@github.com</code>\n• <code>billing@stripe.com, noreply@vercel.com</code>\n發送 <code>clear</code> 清空條件，發送 <code>/cancel</code> 取消。',
    inputPromptKeyword: '🔍 <b>【 輸入主旨 / 內文 / 摘要關鍵字 】</b>\n━━━━━━━━━━━━━━━━━━\n請直接回覆要搜尋的關鍵字：\n發送 <code>clear</code> 清空關鍵字，發送 <code>/cancel</code> 取消。',
    inputPromptRoute: '🔀 <b>【 手動輸入收信路由前綴或完整信箱 】</b>\n━━━━━━━━━━━━━━━━━━\n多個條件可用逗號分隔，例如：\n• <code>support, billing</code>\n• <code>vip@example.com</code>\n發送 <code>clear</code> 清空路由篩選，發送 <code>/cancel</code> 取消。',
    btnCancelInput: '❌ 取消輸入',
    toastFiltersCleared: '🧹 已清空全部篩選條件',
    btnViewInbox: '📬 最近郵件',
  },

  attachments: {
    unsupportedType: (ext: string) =>
      `不支援的檔案類型 (.${ext || '無副檔名'})。允許: 圖片、PDF、TXT/MD/CSV/JSON、ZIP、Office 文件`,
    fileTooLarge: (sizeMb: string, maxMb: number) =>
      `檔案過大 (${sizeMb}MB)，單個附件上限 ${maxMb}MB`,
    magicMismatchPhoto: '圖片內容校驗失敗',
    magicMismatchExt: (ext: string) => `檔案內容與副檔名 .${ext} 不符，已拒絕`,
    telegramTooBig: '檔案超過 Telegram Bot 20MB 下載上限',
    telegramFetchFailed: '無法從 Telegram 取得檔案，請重新傳送',
    exceedsLimit: (limitMb: string) => `檔案過大，超過 ${limitMb}MB 上限`,
    downloadFailed: '下載檔案失敗，請重新傳送',
    emptyFile: '檔案內容為空',
    downloadTimeout: '下載附件逾時或網路異常，請重試',
    dbNotBound: '❌ 資料庫 (D1) 未綁定，無法暫存附件。',
    outboundDisabled: '出站附件功能已被管理員關閉',
    tooManyAttachments: (max: number) => `❌ 最多支援 ${max} 個附件，請先確認傳送或清空。`,
    retryOrCancel: '請重新傳送，或點擊取消。',
    clearedPrompt: '🗑 附件已清空，請重新傳送內文或圖片/檔案。',
    emptyBodyAndAttachments: '❌ 內文與附件均為空，請重新點擊回覆',
    inboundPhotoLabel: '附件圖片',
    inboundDocLabel: '郵件附件',
    inboundEmailSubjectLabel: '所屬郵件:',
    inboundAlbumHeader: (count: number) => `🖼️ <b>郵件圖片附件 (${count} 張)</b>`,
    inboundPushReport: (delivered: number, total: number, skipped: number) =>
      `📎 附件推送: 成功 ${delivered}/${total}${skipped > 0 ? `，${skipped} 個過大或超出數量上限未推送（完整附件已隨郵件轉發至備份信箱）` : ''}`,
    archiveTag: '[附件]',
  },

  common: {
    kvNotReady: '⚠️ KV 資料庫未就緒',
    sessionExpired: '❌ 會話已失效',
    contextExpired: '❌ 該郵件上下文已過期或未找到',
    sendingEmail: '🚀 正在投遞郵件...',
    resendNotSet: '⚠️ 尚未設定 Resend API Key',
    aiNotConfigured: '⚠️ 尚未設定 AI 模型或 API Key',
    btnRetry: '🔁 重試',
    btnRetrySend: '🔁 重試傳送',
    btnResendCompose: '✉️ 重新發信',
    btnBindResendKey: '🔑 綁定 Resend Key',
    btnNewEmail: '✉️ 發起新郵件',
    btnClearAttachments: '🗑 清空附件',
    toastAttachmentsCleared: '🗑 已清空附件',
    unknownError: '未知錯誤',
    noSubject: '(無主旨)',
    noBody: '(無內文)',
    idleTextPrompt: '💡 <b>提示:</b> 未偵測到進行中的發信或設定會話（可能已逾時退出或已完成）。\n\n如需發送新郵件，請直接點擊下方按鈕或發送 <code>/send</code>：',
    attachmentFailedTitle: '❌ <b>附件處理失敗</b>',
    defaultForwardTarget: '預設備份信箱',
    routeNotFoundToast: '❌ 路由不存在',
  },

  emailActions: {
    btnAiSummary: '🤖 AI 總結',
    btnAiTranslate: '🌐 AI 翻譯',
    btnCopyBody: '📋 複製內文',
    toastCachedSummary: '⚡ 已調取快取速讀總結',
    toastSummarizing: '🤖 AI 深度提煉總結中，請稍候...',
    cacheSummaryProvider: 'AI速讀 (快取)',
    toastCachedTranslation: '⚡ 已調取快取精準翻譯',
    toastTranslating: '🌐 AI 翻譯轉換中，請稍候...',
    cacheTranslationProvider: 'AI精準翻譯 (快取)',
    summaryCardTitle: '🤖 <b>【 AI 智慧速讀總結 】</b>',
    summaryCardFooter: (provider: string) => `⚡ <i>由 ${provider} 大模型深度提煉（Humanizer 實用主義風格）</i>`,
    summaryFailedCard: (error: string, timeoutSec: number, maxChars: string, maxTokens: number) =>
      `❌ <b>【 AI 總結失敗 】</b>\n━━━━━━━━━━━━━━━━━━\n原因: <code>${error}</code>\n目前上限: <code>${timeoutSec}秒 / ${maxChars}字 / ${maxTokens} tokens</code>\n建議稍後重試或點擊下方按鈕調高逾時/上下文上限。`,
    translateCardTitle: '🌐 <b>【 郵件全文精準翻譯 】</b>',
    translateCardPagedTitle: (page: number, total: number) => `🌐 <b>【 郵件全文精準翻譯 (${page}/${total}) 】</b>`,
    translateOrigSubject: '📌 <b>原題:</b>',
    translateTransSubject: '✨ <b>譯題:</b>',
    translateTruncatedNote: '\n\n...(全文過長，餘下內容已分段推送)',
    translateCardFooter: (provider: string) => `⚡ <i>由 ${provider} 大模型翻譯（已自然去除機械翻譯感）</i>`,
    translateFailedCard: (error: string, timeoutSec: number, maxChars: string, maxTokens: number) =>
      `❌ <b>【 AI 翻譯失敗 】</b>\n━━━━━━━━━━━━━━━━━━\n原因: <code>${error}</code>\n目前上限: <code>${timeoutSec}秒 / ${maxChars}字 / ${maxTokens} tokens</code>\n建議稍後重試或點擊下方按鈕調高逾時/上下文上限。`,
    aiNotConfiguredSummaryCard:
      `⚠️ <b>【 未設定 AI 模型或 API Key 】</b>\n━━━━━━━━━━━━━━━━━━\n目前無法執行 AI 智慧速讀總結。\n\n💡 <b>快捷設定:</b>\n1. 可使用 Workers AI（免費免 Key）\n2. 或透過選單 <code>/start</code> -> <b>🤖 AI 研判</b> 綁定 DeepSeek / MiniMax / OpenAI 金鑰！`,
    aiNotConfiguredTranslateCard:
      `⚠️ <b>【 未設定 AI 模型或 API Key 】</b>\n━━━━━━━━━━━━━━━━━━\n目前無法執行 AI 全文精準翻譯。\n\n💡 <b>快捷設定:</b>\n1. 可使用 Workers AI（免費免 Key）\n2. 或透過選單 <code>/start</code> -> <b>🤖 AI 研判</b> 綁定 DeepSeek / MiniMax / OpenAI 金鑰！`,
    toastCopyReady: '📋 點擊下方程式碼區塊即可一鍵複製內文！',
    copyTitle: '📋 <b>【 郵件內文拷貝板 】</b>',
    copyHint: '💡 <i>在 Telegram 中輕觸或點擊下方文字框即可快速複製全文：</i>',
    copyTruncatedNote: '\n\n... (內文過長已截斷，如需查看完整全文請點擊【查看完整原文】)',
    emptyBodyText: '(郵件無內文內容)',
    toastDeliveringDoc: '🔒 正在安全投遞完整原文文件...',
    docCaptionTitle: '📄 <b>【 郵件完整原文 (端對端加密交付) 】</b>',
    docCharCount: (count: number) => `📊 <b>內文長度:</b> 約 ${count} 字元`,
    docSecurityNote: '🔒 <i>該檔案已由安全閘道透過 Telegram 專屬受控通道直傳，零公網暴露。點擊即可在本機離線沙盒中完整檢視排版與樣式。</i>',
    fallbackReaderTitle: '📖 <b>【 郵件完整原文閱讀器 (零公網安全模式) 】</b>',
    fallbackReaderNote: '💡 <i>公網 Web 閱讀器已永久下線以保護資料安全。請使用下方按鈕進行對話內安全分頁速讀或複製內文：</i>',
    btnInChatRead: '📖 對話內分頁速讀',
    btnInChatReadPage1: '📖 對話內分頁速讀 (第 1 頁)',
    btnExtractPlain: '📋 快速提取純文字',
    btnSendFullHtml: '📥 傳送完整 HTML 原文檔案',
    toastLoadingPage: (page: number, total: number) => `📄 正在載入第 ${page}/${total} 頁...`,
    pageReaderTitle: (page: number, total: number) => `📖 <b>【 對話內長文閱讀器 · 第 ${page}/${total} 頁 】</b>`,
    pageReaderStats: (start: number, end: number, total: number) =>
      `📊 <i>目前展示第 ${start} ~ ${end} 字 (全文共 ${total} 字) · 零公網暴露</i>`,
    btnPrevPage: '⬅️ 上一頁',
    btnNextPage: '下一頁 ➡️',
    webPageTitleSuffix: '完整郵件原文',
    webPageBanner: '<b>端對端安全檢視</b> · 零公網暴露 · 本機離線沙盒運行 · 外部追蹤已被 CSP 攔截',
    webPageToLabel: '收件人',
    webPageAttachmentsTitle: (count: number) => `📎 郵件附件 (${count})`,
    webPageFooter: 'cf-mail2tg-aibot · 端對端安全檢視 · Telegram 加密受控直傳',
    webPageCopyBtn: '複製全文文字',
    webPageCopiedBtn: '已複製 ✓',
  },

  aiMenu: {
    title: '🤖 <b>【 AI 審信模型 】</b>',
    labelProvider: '目前廠商',
    labelModel: '執行模型',
    labelKeyStatus: '金鑰狀態',
    labelLimits: '上限配額',
    labelFeatures: '廠商特性',
    keyReady: '🟢 已設定',
    keyFree: '🟢 免密運行',
    keyUnbound: '⚪ 未綁定',
    limitsSummary: (sec: number, chars: string, tokens: string) => `${sec}秒 · ${chars}字 · ${tokens} tokens`,
    menuTip: '💡 <i>輕觸下方廠商按鈕立即秒切，或點擊【切換具體模型】/【AI 逾時與上限設定】進行精細調節：</i>',
    toastSwitchedProvider: (name: string) => `已切換至 ${name}`,
    providerSwitchedSuccess: '✅ <b>廠商切換成功！</b>',
    modelMenuTip: '<i>💡 輕觸下方按鈕直接切換至推薦模型：</i>',
    toastSwitchedModel: (model: string) => `已切換為 ${model}`,
    modelUpdated: (model: string) => `✅ <b>模型已更新為:</b> <code>${model}</code>`,
    modelMenuMoreTip: '<i>💡 輕觸下方按鈕可繼續挑選其他推薦模型：</i>',
    setAiKeyPrompt: (provider: string) =>
      `🔑 <b>【 綁定 API Key 】</b>\n━━━━━━━━━━━━━━━━━━\n目前廠商: <b>${provider}</b>\n\n請直接回覆您的 API Key（如 <code>sk-...</code>）：\n<i>（註：Workers AI 免密運行，無需設定 Key）</i>`,
    toastKeyCleared: '已清除自訂 API Key',
    keyClearedNote: '✅ <b>已清除自訂 API Key，已恢復初始設定！</b>',
    keyEmptyError: '❌ Key 不能為空，請重新回覆有效的 API Key:',
    keySavedSuccess: (masked: string) =>
      `✅ <b>大模型 API Key 綁定成功！</b>\n━━━━━━━━━━━━━━━━━━\n已持久化儲存至 KV，遮罩預覽: <code>${masked}</code>\n後續審信將即刻使用新金鑰。`,
    providerFreeReady: '• 執行狀態: 🟢 原生免金鑰就緒 (完全免費)',
    providerReplyTip: '💡 <i>直接回覆數字 <b>1~9</b> 即可完成切換，發送 /cancel 退出。</i>',
    providerActiveMark: ' ✓ [目前]',
    modelRecommendedMark: ' ⭐ [推薦]',
    modelEmptyList: '(暫無預設列表，請直接回覆模型名稱)',
    modelReplyTip: (count: number) => `💡 <i>直接回覆數字 <b>1~${count}</b> 或輸入自訂模型名，發送 /cancel 退出。</i>`,
    limitsTitle: '⚙️ <b>【 AI 逾時與上下文上限設定 】</b>',
    limitsTimeoutLabel: '等待逾時 (Timeout)',
    limitsContextLabel: '上下文輸入上限',
    limitsTokensLabel: '最大輸出額度',
    limitsSourceCustom: '自訂',
    limitsSourceEnv: '環境變數',
    limitsSourceDefault: '預設滿配',
    limitsSecUnit: (sec: number) => `${sec} 秒`,
    limitsCharUnit: (chars: string) => `${chars} 字元`,
    limitsTip: '💡 <i>預設已給足高額度（120秒 / 5萬字 / 8192 tokens），可依需求微調或一鍵拉滿至極限模式：</i>',
    btnTimeout: '⏱️ 等待逾時',
    btnContext: '📏 上下文長度',
    btnTokens: '📤 輸出 Token 上限',
    btnMaxMode: '🚀 一鍵拉滿 (極限)',
    btnResetDefault: '🔄 恢復預設',
    btnBackLimits: '🔙 返回上限設定',
    timeoutSubTitle: '⏱️ <b>【 設定 AI 等待逾時時間 】</b>',
    contextSubTitle: '📏 <b>【 設定 AI 上下文輸入長度上限 】</b>',
    tokensSubTitle: '📤 <b>【 設定 AI 最大輸出 Token 上限 】</b>',
    currentValLabel: '目前值',
    presetOrCustomTip: '💡 <i>請直接點擊下方預設檔位，或點擊【自訂】手動輸入數值：</i>',
    btnCustomTimeout: '✏️ 自訂秒數 (10~600秒)',
    btnCustomContext: '✏️ 自訂字數 (1千~50萬)',
    btnCustomTokens: '✏️ 自訂 Token (512~65536)',
    presetTimeoutLabel: (sec: number, isDefault?: boolean, mins?: number) =>
      `${sec} 秒${isDefault ? ' (預設)' : mins ? ` (${mins}分鐘)` : ''}`,
    presetContextLabel: (chars: string, isDefault?: boolean) =>
      `${chars} 字${isDefault ? ' (預設)' : ''}`,
    presetTokenLabel: (tokens: string, isDefault?: boolean) =>
      isDefault ? `${tokens} (預設)` : `${tokens} tokens`,
    toastSetTimeout: (sec: number) => `已設定等待逾時為 ${sec} 秒`,
    toastSetContext: (chars: string) => `已設定上下文上限為 ${chars} 字元`,
    toastSetTokens: (tokens: string) => `已設定輸出上限為 ${tokens} tokens`,
    toastMaxMode: '🚀 已一鍵拉滿至極限模式',
    toastResetDefaults: '🔄 已恢復預設滿配上限',
    noticeLimitsUpdated: '✅ <b>AI 上限參數已更新並立即生效！</b>',
    noticeMaxMode: '🚀 <b>已一鍵拉滿至極限模式（300秒 / 20萬字 / 32,768 tokens）！</b>',
    noticeResetDefaults: '🔄 <b>已恢復預設滿配上限（120秒 / 5萬字 / 8,192 tokens）！</b>',
    noticeCustomSaved: '✅ <b>自訂 AI 上限已儲存並立即生效！</b>',
    customTimeoutPrompt: '⏱️ <b>【 自訂 AI 等待逾時時間 】</b>\n━━━━━━━━━━━━━━━━━━\n請直接回覆等待秒數（範圍 <code>10</code> ~ <code>600</code>，例如回覆 <code>180</code> 表示 180 秒）：',
    customContextPrompt: '📏 <b>【 自訂 AI 上下文輸入上限 】</b>\n━━━━━━━━━━━━━━━━━━\n請直接回覆最大輸入字元數（範圍 <code>1000</code> ~ <code>500000</code>，例如回覆 <code>100000</code>）：',
    customTokensPrompt: '📤 <b>【 自訂 AI 最大輸出 Token 】</b>\n━━━━━━━━━━━━━━━━━━\n請直接回覆最大輸出 Token 數（範圍 <code>512</code> ~ <code>65536</code>，例如回覆 <code>16384</code>）：',
    customTimeoutError: (minSec: number, maxSec: number) => `❌ 輸入無效，請輸入 <code>${minSec}</code> ~ <code>${maxSec}</code> 之間的秒數（例如 <code>180</code>）：`,
    customContextError: (min: number, max: number) => `❌ 輸入無效，請輸入 <code>${min}</code> ~ <code>${max}</code> 之間的字元數（例如 <code>100000</code>）：`,
    customTokensError: (min: number, max: number) => `❌ 輸入無效，請輸入 <code>${min}</code> ~ <code>${max}</code> 之間的 Token 數（例如 <code>16384</code>）：`,
  },

  exportPanel: {
    title: '📦 <b>【 安全郵件歸檔與多維資料匯出 】</b>',
    securityNotReadyBanner:
      '🛑 <b>安全攔截:</b> 偵測到未設定 <code>TELEGRAM_WEBHOOK_SECRET</code>。為確保絕對安全、防止 Webhook 偽造匯出，目前己鎖定匯出功能。請先執行 <code>wrangler secret put TELEGRAM_WEBHOOK_SECRET</code> 後再使用。',
    dbNotReadyBanner: '⚠️ <b>D1 資料庫未綁定:</b> 目前尚未綁定 Cloudflare D1 (<code>env.DB</code>)，無法查詢歷史歸檔。',
    dbMigrateHint: '💡 請確認 <code>wrangler.jsonc</code> 中已設定 <code>d1_databases</code> 並執行 <code>npx wrangler d1 migrations apply personal --remote</code>。',
    labelPartition: '歸檔分區',
    labelTime: '時間範圍',
    labelDirection: '郵件方向',
    labelRoutes: '路由篩選',
    labelIntents: '意圖分類',
    labelAttributes: '屬性狀態',
    labelSender: '寄件人/網域',
    labelKeyword: '關鍵字搜尋',
    labelFormat: '匯出格式',
    labelScope: '內容粒度',
    matchedSummary: (count: string, size: string) => `📊 <b>目前命中:</b> <b>${count}</b> 封郵件 <i>(預估約 ${size})</i>`,
    securityFooter: '🔒 <i>零公網暴露：匯出檔案僅透過目前加密私聊直傳，單卷上限 15MB 自動分卷，並已啟用 CSV 公式注入與 Markdown 圍欄防禦。</i>',
    timeAll: '全部',
    timeToday: '今天',
    time7d: '近7天',
    time30d: '近30天',
    time90d: '近90天',
    dirInbound: '僅入站收信',
    dirOutbound: '僅出站發信',
    dirAll: '全部 (收信 + 發信)',
    allRoutes: '全部路由',
    allIntents: '全部意圖',
    mktExclude: '排除行銷',
    mktOnly: '僅行銷郵件',
    mktAll: '不限',
    authVerified: 'SPF+DKIM 雙過',
    authUnverified: '認證異常/未雙過',
    authAll: '不限',
    fwdForwarded: '已轉發',
    fwdFailed: '轉發失敗',
    fwdNone: '未設定轉發',
    fwdAll: '不限',
    unlimited: '不限',
    none: '無',
    scopeMetadata: '輕量索引 (僅中繼資料+AI摘要)',
    scopeFull: '完整內容 (含內文與AI摘要)',
    formatAllLabel: '三格式全匯出',
    badgeItems: (count: number) => `${count}項`,
    badgeAll: '全部',
    badgeSet: '已設',
    badgeMetadata: '僅中繼資料',
    badgeFull: '完整內文',
    btnTime: (label: string) => `📅 時間: ${label}`,
    btnRoute: (badge: string) => `🔀 路由: ${badge}`,
    btnIntent: (badge: string) => `🏷️ 意圖: ${badge}`,
    btnAttr: '🛡️ 屬性/方向篩選',
    btnSender: (badge: string) => `👤 寄件人: ${badge}`,
    btnKeyword: (badge: string) => `🔍 關鍵字: ${badge}`,
    btnFormat: (label: string) => `📄 格式: ${label}`,
    btnScope: (badge: string) => `📐 粒度: ${badge}`,
    btnRunFiltered: (count: number) => `🚀 匯出目前篩選 (${count})`,
    btnAllConfirm: '⚡ 一鍵全量匯出',
    btnReset: '🔄 重設篩選',
    btnBackPanel: '🔙 返回匯出面板',
    btnTimeAll: '♾️ 全部時間',
    btnTimeToday: '📆 今天 (UTC)',
    btnTime7d: '🕒 近 7 天',
    btnTime30d: '🗓️ 近 30 天',
    btnTime90d: '📚 近 90 天',
    btnTimeCustom: '✏️ 自訂日期區間',
    btnManualRoute: '✏️ 手動輸入路由/信箱',
    btnClearRoute: '🧹 清空路由篩選',
    btnClearIntent: '🧹 清空意圖篩選',
    attrMktExclude: '🚫 排除行銷',
    attrMktOnly: '📢 僅看行銷',
    attrMktAll: '♾️ 行銷: 不限',
    attrAuthVerified: '🛡️ 僅 SPF+DKIM 雙過',
    attrAuthUnverified: '⚠️ 僅認證異常',
    attrAuthAll: '♾️ 認證: 不限',
    attrFwdForwarded: '✅ 僅轉發成功',
    attrFwdFailed: '❌ 僅轉發失敗',
    attrFwdNone: '⚪ 僅未轉發',
    attrFwdAll: '♾️ 轉發: 不限',
    attrDirInbound: '📥 僅入站收信',
    attrDirOutbound: '📤 僅出站發信',
    attrDirAll: '♾️ 方向: 全部',
    btnFmtAll: '📦 三格式全匯出',
    btnAllCsv: '📊 全量 CSV',
    btnAllJson: '🧬 全量 JSON',
    btnAllMd: '📝 全量 Markdown',
    btnAllThree: '📦 全量三格式',
    btnCancelBack: '❌ 取消返回面板',
    btnResumeExport: '▶️ 繼續匯出剩餘郵件',
    btnReturnPanel: '📦 返回匯出面板',
    btnCancelInput: '❌ 取消輸入',
    errDateFormat: '日期格式無效。請輸入 <code>YYYY-MM-DD</code> 或 <code>YYYY-MM-DD ~ YYYY-MM-DD</code>。',
    errCalendarDate: '包含無效的日曆日期，請檢查月份與天數。',
    errDateOrder: '起始日期不能晚於結束日期。',
    errSecurityBlocked: '🛑 <b>安全拒絕匯出：</b> 未設定 <code>TELEGRAM_WEBHOOK_SECRET</code>。為防止 Webhook 偽造攻擊，請先設定 Secret 後再執行匯出。',
    errDbNotReady: '⚠️ <b>無法匯出：</b> 目前尚未綁定 Cloudflare D1 資料庫 (<code>env.DB</code>)。請先建立 D1 並執行遷移腳本。',
    errLocked: (sec: number) => `⏳ 已有匯出任務正在執行中，請約 ${sec} 秒後再試。`,
    errCooldown: (sec: number) => `🕒 匯出操作冷卻中，請 ${sec} 秒後再試。`,
    docTitle: (part: number) => `📦 <b>郵件資料安全匯出</b> (Part ${part})`,
    docMeta: (fmt: string, count: number, size: string) => `• 格式: <code>${fmt}</code> | 本卷: <b>${count}</b> 封 | 大小: <code>${size}</code>`,
    docFilter: (summary: string) => `• 篩選: <i>${summary}</i>`,
    emptyMatched: '📭 <b>沒有符合目前篩選條件的歸檔郵件</b>，請調整篩選條件後再試。',
    receiptTitle: (icon: string) => `${icon} <b>【 郵件匯出稽核回執 】</b>`,
    receiptCount: (count: number) => `• <b>匯出郵件數:</b> <b>${count}</b> 封`,
    receiptFiles: (files: number, parts: number) => `• <b>產生檔案數:</b> <code>${files}</code> 個 (${parts} 卷)`,
    receiptFilter: (summary: string) => `• <b>篩選條件:</b> <i>${summary}</i>`,
    receiptElapsed: (ms: number) => `• <b>耗時:</b> <code>${ms} ms</code>`,
    receiptWarn: (failures: number) => `• <b>⚠️ 投遞警告:</b> 有 <code>${failures}</code> 個分卷上傳 Telegram 失敗，請縮小篩選範圍後重試。`,
    receiptSafe: '• <b>安全狀態:</b> <i>全量分卷已透過私聊加密通道直傳完畢，零公網暴露。</i>',
    receiptResumeTip: '⏭️ <i>單次安全分卷已達上限，剩餘郵件已儲存斷點游標，點擊下方按鈕可繼續匯出。</i>',
    quickUsageHint: '💡 <b>快捷匯出用法:</b> <code>/export [all|today|7d|30d|90d] [csv|json|md|all]</code>\n例如: <code>/export 7d json</code> 或直接點擊下方多維篩選面板：',
    quickStarting: (timeArg: string, fmtArg: string) => `⏳ 正在按快捷條件 (<code>${timeArg} / ${fmtArg}</code>) 安全打包匯出...`,
    toastSecurityLocked: '🛑 未設定 Webhook Secret，已鎖定匯出',
    toastReset: '已重設全部篩選條件',
    toastScopeMetadata: '已切換為輕量索引匯出',
    toastScopeFull: '已切換為完整內文匯出',
    subMenuTimePrompt: '📅 <b>【 選擇匯出時間範圍 】</b>\n━━━━━━━━━━━━━━━━━━\n請選擇預設時間視窗或自訂 UTC 日期區間：',
    toastInvalidTime: '無效的時間選項',
    toastTimeUpdated: '已更新時間範圍',
    subMenuRoutePrompt: '🔀 <b>【 按路由 / 收件箱篩選 (支援多選) 】</b>\n━━━━━━━━━━━━━━━━━━\n輕觸勾選需要匯出的路由前綴，或手動輸入完整信箱：',
    toastRouteCleared: '已清空路由篩選',
    subMenuIntentPrompt: '🏷️ <b>【 按 AI 意圖分類篩選 (支援多選) 】</b>\n━━━━━━━━━━━━━━━━━━\n勾選需要包含的意圖標籤（全部未選表示不限）：',
    toastInvalidIntent: '無效意圖標籤',
    toastIntentCleared: '已清空意圖篩選',
    subMenuAttrPrompt: '🛡️ <b>【 屬性、安全認證與收發方向篩選 】</b>\n━━━━━━━━━━━━━━━━━━\n輕觸下方按鈕可循環切換各維度條件：',
    subMenuFmtPrompt: '📄 <b>【 選擇匯出檔案格式 】</b>\n━━━━━━━━━━━━━━━━━━\n支援單獨匯出 CSV / JSON / Markdown，或一次打包輸出三種格式：',
    toastInvalidFmt: '無效格式',
    toastFmtSelected: (fmt: string) => `已選定匯出格式: ${fmt}`,
    toastKvSessionNeeded: '⚠️ 需要 KV 會話支援',
    inputPromptDate: '📅 <b>【 輸入自訂時間區間 (UTC) 】</b>\n━━━━━━━━━━━━━━━━━━\n請回覆日期範圍，例如：\n• <code>2026-11-01 ~ 2026-12-09</code>\n• <code>2026-12-01</code> <i>(僅單日)</i>\n傳送 <code>clear</code> 恢復全部時間，傳送 <code>/cancel</code> 取消。',
    inputPromptSender: '👤 <b>【 輸入寄件人 / 網域篩選 】</b>\n━━━━━━━━━━━━━━━━━━\n支援輸入完整信箱、網域或 <code>@網域</code>（可用逗號分隔多個），例如：\n• <code>@github.com</code>\n• <code>billing@stripe.com, noreply@vercel.com</code>\n傳送 <code>clear</code> 清空條件，傳送 <code>/cancel</code> 取消。',
    inputPromptKeyword: '🔍 <b>【 輸入主旨 / 內文 / 摘要關鍵字 】</b>\n━━━━━━━━━━━━━━━━━━\n請直接回覆要搜尋的關鍵字（精確字面匹配，自動防禦 SQL 萬用字元）：\n傳送 <code>clear</code> 清空關鍵字，傳送 <code>/cancel</code> 取消。',
    inputPromptRoute: '🔀 <b>【 手動輸入路由前綴或完整收件信箱 】</b>\n━━━━━━━━━━━━━━━━━━\n多個條件可用逗號分隔，例如：\n• <code>support, billing</code>\n• <code>vip@example.com</code>\n傳送 <code>clear</code> 清空路由篩選，傳送 <code>/cancel</code> 取消。',
    allConfirmPrompt: (count: string, size: string) =>
      `⚡ <b>【 確認一鍵全量匯出 】</b>\n━━━━━━━━━━━━━━━━━━\n將匯出資料庫中的<b>全部歷史郵件</b>（目前共 <b>${count}</b> 封，約 <code>${size}</code>）。\n\n請選擇全量匯出的檔案格式（建議優先選 CSV 或 JSON 以便後續分析）：`,
    toastStartingAll: '⚡ 正在啟動全量安全匯出...',
    toastStartingRun: '🚀 正在查詢並產生匯出檔案...',
    toastKvUnavailable: '⚠️ KV 不可用',
    toastResumeExpired: '❌ 續傳游標已過期，請重新發起匯出',
    toastResuming: '▶️ 正在繼續匯出剩餘部分...',
    toastResumeReadError: '❌ 續傳游標讀取失敗',
  },

  sources: {
    kvOverride: '(動態KV覆蓋)',
    envDefault: '(環境預設)',
  },
};
