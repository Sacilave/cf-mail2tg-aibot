import type { TranslationDict } from '../types';

export const jaJP: TranslationDict = {
  langCode: 'ja-JP',
  langName: '日本語',
  flag: '🇯🇵',

  commandDesc: {
    start: '🚀 概要',
    menu: '🎛️ パネル',
    settings: '🎛️ パネル',
    send: '✉️ 作成',
    recent: '📬 最近のメール一覧',
    status: '📊 状態',
    config: '📊 状態',
    guide: '📖 ガイド',
    setup: '⚡ 初期設定',
    lang: '🌐 言語',
    provider: '🤖 AI プロバイダー',
    model: '🧠 モデル切替',
    routes: '📂 ルート',
    keywords: '🚫 遮断語',
    addkeywords: '➕ 遮断語追加',
    resetkeywords: '🔄 遮断語リセット',
    add: '➕ ルート追加',
    del: '➖ ルート削除',
    setkey: '🔑 キー設定',
    resetkey: '🔄 キー初期化',
    cancel: '❌ キャンセル',
    export: '📦 出力',
    help: '❓ ヘルプ',
  },

  dashboard: {
    title: '🎛️ <b>コントロールパネル</b>',
    desc: 'AIモデル、ルーティング、スパム対策、設定を管理：',
    btnAi: '🤖 AI モデル',
    btnRoutes: '📂 ルーティング',
    btnKeywords: '🚫 スパム対策',
    btnForward: '📬 メール転送',
    btnLang: '🌐 言語 / Language',
    btnRefresh: '🔄 最新情報に更新',
    btnBackMain: '🔙 メインメニュー',
    btnBackAi: '🔙 AI設定に戻る',
    btnBackRoutes: '🔙 ルーティングに戻る',
    btnManageModels: '🎯 モデル切り替え',
    btnAiLimits: '⚙️ AI 上限・タイムアウト設定',
    btnSetKey: '🔑 APIキー設定',
    btnSetAiKey: '🔑 APIキー設定',
    btnResetAiKey: '🔄 APIキー初期化',
    btnAddRoute: '➕ ルール追加',
    btnTags: '🏷️ タグ管理',
    btnAddKw: '➕ 単語を追加',
    btnSetForward: '📬 転送先を変更',
    btnResetForward: '🗑️ 転送先を解除',
    btnSetup: '⚡ 初期設定ウィザード',
    btnExport: '📦 データ出力',
    btnInbox: '📬 最近のメール',
    btnNewEmail: '✉️ 新規作成',
    btnMoreSettings: '⚙️ 詳細設定',
    moreSettingsTitle: '⚙️ <b>詳細設定</b>',
    moreSettingsDesc: 'AIモデル、転送先、言語、クイックバーを管理：',
    btnKeyboardOn: '⌨️ クイックバー: ON',
    btnKeyboardOff: '⌨️ クイックバー: OFF',
    toastKeyboardShown: '✅ クイックバーを表示しました',
    toastKeyboardHidden: '✅ クイックバーを非表示にしました',
    btnSendMode: '📤 送信モード',
    sendModeTitle: '📤 <b>【 送信確認モード設定 】</b>',
    sendModeDesc: (currentLabel: string, reminderSec: number, countdownSec: number) =>
      `現在のモード：<b>${currentLabel}</b>\n\n• <b>手動確認（デフォルト）</b>：確認カードを表示し、<code>${reminderSec}</code>秒間未操作の場合はリマインド通知を送ります。\n• <b>カウントダウン自動送信</b>：同じ確認カードとボタンを表示し、<code>${countdownSec}</code>秒後に自動送信します（即時送信・一時停止・キャンセル可）。`,
    sendModeManualLabel: (reminderSec: number) => `🖐️ 手動確認（${reminderSec}秒リマインド）`,
    sendModeAutoLabel: (countdownSec: number) => `⏳ カウントダウン自動送信（${countdownSec}秒）`,
    btnSendModeManual: '🖐️ 手動確認（デフォルト）',
    btnSendModeAuto: (countdownSec: number) => `⏳ カウントダウン自動送信 (${countdownSec}s)`,
    btnBackMore: '⬅️ その他設定へ戻る',
    toastSendModeManual: (reminderSec: number) => `✅ 手動確認に切替（${reminderSec}秒リマインド）`,
    toastSendModeAuto: (countdownSec: number) => `✅ 自動送信に切替（${countdownSec}秒カウントダウン）`,
    btnCancel: '❌ キャンセル',
    routesTitle: '📂 <b>【 メール振り分けルール 】</b>',
    routesSelectTagPrompt: '新しいルールの<b>ビジネス分類タグ</b>を選択してください（ボタンをタップ）：',
    routesInputPrefixPrompt: (tag: string) =>
      `選択されたタグ：<b>【${tag}】</b>\n\n` +
      `紐付ける<b>メール接頭辞</b>を返信してください（例: <code>vip</code> または <code>support</code>）：\n` +
      `<i>（💡 個別の転送先を指定する場合は: 接頭辞 メールアドレス、例: vip user@example.com）</i>`,
    routesAddSuccess: (prefix: string, tag: string, forward: string) =>
      `✅ <b>ルーティングルールを追加しました！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• 接頭辞: <code>${prefix}</code>\n` +
      `• ペルソナ: <b>${tag}</b>\n` +
      `• 転送先: <code>${forward}</code>`,
    routesDeletedSuccess: (prefix: string) => `✅ 接頭辞 <code>${prefix}</code> のルールを削除しました！`,
    routesCustomHeader: '<b>カスタムルール (優先一致):</b>',
    routesBaselineHeader: '<b>システム既定ベースライン:</b>',
    routesBaselineLines: [
      '• <code>support/help/service</code> ➜ <b>サポート</b>',
      '• <code>sales/billing/business</code> ➜ <b>ビジネス</b>',
      '• <code>admin/me/i/hi/blog</code> ➜ <b>個人</b>',
      '• <code>product/feedback/app</code> ➜ <b>プロダクト</b>',
      '• <i>その他の未定義接頭辞</i> ➜ <b>汎用</b>',
    ],
    routesTip: '<i>💡 下の【➕ ルール追加】や【🗑️ 削除】ボタンで簡単に管理できます：</i>',
    routesDefaultTarget: '既定の転送先',
    routesAddStep1Title: '➕ <b>【 ルール追加 (1/2) · タグ選択 】</b>',
    routesAddStep2Title: '➕ <b>【 ルール追加 (2/2) · 接頭辞入力 】</b>',
    routesTagSelectedToast: (tag: string) => `タグ選択: ${tag}`,
    tagsTitle: '🏷️ <b>【 分類タグ管理 】</b>',
    tagsPrompt: 'カスタムタグを管理します。これらのタグはルーティングルールの作成時に選択できます：',
    tagsEmpty: 'カスタムタグはありません。現在デフォルト分類（個人、サポート、ビジネス、プロダクト、汎用）を使用しています。',
    tagsDefaultBaseline: '• <b>システム既定:</b> <code>個人</code> · <code>サポート</code> · <code>ビジネス</code> · <code>プロダクト</code> · <code>汎用</code>',
    tagsTip: '<i>💡 【➕ 新規タグ】で追加、または下の【🗑️ 削除】でカスタムタグを削除できます：</i>',
    tagsAddSuccess: (tag: string) => `✅ カスタムタグを追加しました: <b>【${tag}】</b>！`,
    tagsDeleteSuccess: (tag: string) => `✅ カスタムタグを削除しました: <b>【${tag}】</b>！`,
    tagsDeleteToast: (tag: string) => `タグ削除: ${tag}`,
    tagsAddPrompt:
      '🏷️ <b>【 カスタムタグの追加 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '作成するタグ名を返信してください（例: <code>財務</code>、<code>監視</code>、<code>開発</code>、10文字以内）：',
    tagsInvalid: '❌ タグ名が無効または既に存在します（1〜10文字、スペース不可）。',
    btnAddCustomTag: '➕ カスタムタグ',
    btnAddNewTag: '➕ 新規タグ',
    btnDeleteItem: (label: string) => `🗑️ 削除 ${label}`,
    kwTitle: '🚫 <b>【 迷惑メール遮断ワード 】</b>',
    kwPreviewHeader: '<b>キーワードプレビュー (先頭15件):</b>',
    kwAddTip: '<i>💡 <code>/addkw 語1 語2</code> で追加、または下のボタンでリセットできます：</i>',
    kwFullViewTitle: (count: number) => `📋 <b>【 全遮断キーワード一覧 (計 ${count} 件) 】</b>`,
    kwResetToast: '既定のキーワードに戻しました',
    kwResetSuccess: '✅ <b>既定の遮断キーワードにリセットしました！</b>',
    kwAddPrompt: '🚫 <b>【 遮断キーワードの追加 】</b>\n━━━━━━━━━━━━━━━━━━\n追加したいキーワードを返信してください（1行1件、またはカンマ・スペース区切り）：',
    btnViewAllKw: '📋 全キーワードを表示',
    btnResetDefaultKw: '🔄 既定に戻す',
    fwdTitle: '📬 <b>【 バックアップ転送設定 】</b>',
    fwdTargetLabel: '転送先アドレス',
    fwdPureTg: '⚪ TGのみモード (未設定)',
    fwdAliasLabel: 'Gmail エイリアス (+tag)',
    fwdAliasOn: '🟢 有効',
    fwdAliasOff: '⚪ 無効',
    fwdTip: '<i>💡 転送先を変更するには <code>/setkey forward &lt;email&gt;</code> を送信、下のボタンで Gmail エイリアスを切替できます：</i>',
    btnToggleAliasOn: '🔄 Gmail エイリアス有効化 (+tag)',
    btnToggleAliasOff: '🔄 Gmail エイリアス無効化 (+tag)',
    fwdAliasOnToast: 'Gmail エイリアス (+tag) を有効にしました',
    fwdAliasOffToast: 'Gmail エイリアスを無効にしました',
    fwdSetPrompt: '📬 <b>【 バックアップ転送先の変更 】</b>\n━━━━━━━━━━━━━━━━━━\n新しい転送先メールアドレスを返信してください（例: <code>yourname@gmail.com</code>）：\n<i>（⚠️ Cloudflare Email Routing で認証済みのアドレスを指定してください）</i>',
    fwdSetSuccess: (email: string) => `✅ <b>バックアップ転送先を設定しました！</b>\n━━━━━━━━━━━━━━━━━━\n転送先: <code>${email}</code>\n受信メールは自動的にここへ転送されます。`,
    fwdResetToast: 'バックアップ先を解除し TG のみモードに戻しました',
    fwdResetDone: '✅ <b>カスタム転送先を解除しました！</b>',
    toastUpdated: '設定を更新しました！',
    toastCancelled: '操作をキャンセルしました',
    statusEngineLabel: 'AIエンジン',
    statusKeyLabel: 'APIキー状態',
    statusKeyReady: '🟢 設定済み',
    statusKeyNone: '⚪ 未設定',
    statusForwardLabel: 'バックアップ転送',
    statusForwardNone: '⚪ 未設定 (TGのみ)',
    statusAliasLabel: 'Gmailエイリアス',
    statusAliasOn: '🟢 有効 (+tag)',
    statusAliasOff: '⚪ 無効',
    statusRulesLabel: 'カスタムルール',
    statusRulesUnit: '件',
    statusKeywordsLabel: '遮断キーワード',
    statusKeywordsUnit: '件',
    statusLangLabel: '表示言語',
    tipTapButtons: '下のボタンをタップして操作',
  },

  replyKeyboard: {
    send: '✉️ 作成',
    recent: '📬 最近のメール',
    menu: '🎛️ パネル',
    status: '📊 状態',
    routes: '📂 ルート',
    more: '⚙️ 詳細設定',
  },

  providerCommand: {
    title: '🏢 <b>【 AIプロバイダーの選択 】</b>',
    current: (provider: string, model: string) => `現在のプロバイダー: <b>${provider}</b> (モデル: <code>${model}</code>)`,
    prompt: '対応する番号を返信してください（5分間有効）：',
    success: (provider: string, model: string, note: string) =>
      `✅ <b>AIプロバイダーの切り替えが完了しました！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• 現在のプロバイダー: <b>${provider}</b>\n` +
      `• 実行モデル: <code>${model}</code>\n` +
      `${note}`,
    invalidOption: '❌ 無効な番号です。1から9の数字を入力してください。キャンセルは /cancel です。',
    kvError: '❌ 設定を保存できません: MAIL_ROUTES_KV がバインドされていません。',
    tipSetKey: '💡 ヒント: APIキーが必要な場合は <code>/setkey ai &lt;キー&gt;</code> を送信してください。モデルの変更は <code>/model</code> です。',
  },

  modelCommand: {
    title: (provider: string) => `🧠 <b>【 ${provider} のモデル選択 】</b>`,
    current: (model: string) => `現在のモデル: <code>${model}</code>`,
    prompt: '番号またはカスタムモデル名を入力してください（5分間有効）：',
    success: (model: string) =>
      `✅ <b>モデルが正常に更新されました！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `現在の有効モデル: <code>${model}</code>`,
    invalidOption: '❌ 無効なモデル指定です。終了するには /cancel を送信してください。',
    kvError: '❌ 設定を保存できません: MAIL_ROUTES_KV がバインドされていません。',
  },

  langCommand: {
    selectPrompt:
      '🌐 <b>【 言語設定 / Language Settings 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'Telegramの通知メッセージおよびコマンドの表示言語を選択してください：\n' +
      'Please select your preferred language for notifications and commands:',
    currentLang: (name: string) => `\n📌 現在の適用言語: <b>${name}</b>`,
    successAlert: (name: string) => `言語を ${name} に切り替えました！`,
    successCard: (name: string) =>
      `✅ <b>言語設定を更新しました！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `現在のシステム言語: <b>${name}</b>\n` +
      `今後受信するメール通知、セキュリティ警告、コマンド画面はすべてこの言語で表示されます。\n\n` +
      `💡 <i>/help を送信すると、コマンド一覧を確認できます。</i>`,
    invalidArg:
      '❌ <b>無効な言語コードです！</b>\n' +
      '利用可能な言語: <code>zh-CN</code> (简体中文), <code>en-US</code> (English), <code>zh-TW</code> (繁體中文), <code>ja-JP</code> (日本語), <code>ko-KR</code> (한국어), <code>pt-BR</code> (Português), <code>ru-RU</code> (Русский), <code>es-ES</code> (Español), <code>fr-FR</code> (Français), <code>de-DE</code> (Deutsch)\n' +
      '例: <code>/lang ja</code> または <code>/lang</code> で選択メニューを開きます。',
  },

  startCommand: {
    title: '👋 <b>cf-mail2tg-aibot ゲートウェイ</b>',
    subtitle: 'メール転送＆AI判定ゲートウェイが稼働中です。',
    statusSectionTitle: '📊 <b>稼働状況:</b>',
    statusRunningLabel: 'ステータス',
    statusRunningValue: 'オンライン',
    statusEngineLabel: 'AIエンジン',
    statusForwardLabel: 'バックアップ転送',
    statusNoForward: '未設定 (TGのみ)',
    statusAliasOn: 'Gmail エイリアス有効',
    statusAliasOff: 'ダイレクト転送',
    statusDefenseLabel: 'セキュリティ',
    statusDefenseValue: '添付遮断 (550) · 上限 5MB',
    guideTip: '下のボタンからパネルやガイドを開けます。',
    btnOpenMenu: '🎛️ パネル',
    btnGuide: '📖 利用ガイド',
  },

  usageGuide: {
    title: '📖 <b>【 cf-mail2tg-aibot 利用ガイド 】</b>',
    subtitle: 'ゲートウェイの基本機能と設定手順：',
    principlesTitle: '⚙️ <b>1. 処理フロー</b>',
    principlesContent:
      '• <b>メール受信</b>: ドメインメールを受信し、Worker スクリプトでフィルタリングと構造化解析を行います。\n' +
      '• <b>基本防御</b>: 5MB超過メールや危険な添付ファイルを遮断し、スパムの流入を防ぎます。\n' +
      '• <b>デュアル配送</b>: 本文テキストと認証コードを Telegram へ転送し、同時にバックアップ受信箱へ転送します。',
    tagsTitle: '🏷️ <b>2. メール分類と認証コード</b>',
    tagsContent:
      '• <b>意図タイプ</b>: <code>認証</code> · <code>プロモ</code> · <code>警告</code> · <code>請求</code> · <code>業務</code> · <code>通知</code>\n' +
      '• <b>認証コード</b>: ログインや登録コードを上部に表示し、タップでコピーできます。\n' +
      '• <b>送信元検証</b>: SPF / DKIM / DMARC 認証状態を確認し、なりすましを識別します。',
    antiSpamTitle: '🛡️ <b>3. スパム遮断と通知消音</b>',
    antiSpamContent:
      '• <b>ルール判定</b>: RFC 8058 配信停止ヘッダーや遮断キーワードに一致したメールをプロモとして処理します。\n' +
      '• <b>消音配信</b>: プロモメールは通知音を鳴らさず、AI モデルの消費を抑えます。\n' +
      '• <b>キーワード</b>: システム言語に応じた辞書を読み込み、<code>/addkeywords</code> で拡張可能です。',
    routesTitle: '📂 <b>4. 接頭辞ルーティングとエイリアス</b>',
    routesContent:
      '• <b>アドレス仕分け</b>: メール接頭辞に応じて分類（例: <code>support@</code> ➜ サポート、<code>admin@</code> ➜ 個人）。\n' +
      '• <b>エイリアス</b>: 転送時に <code>+tag</code> エイリアスを自動付与し、受信トレイでの仕分けを容易にします。',
    commandsTitle: '⚡ <b>5. コマンド一覧</b>',
    commandsContent:
      '• <code>/start</code> - 🚀 概要\n' +
      '• <code>/menu</code> - 🎛️ パネル\n' +
      '• <code>/send</code> - ✉️ 作成\n' +
      '• <code>/status</code> - 📊 状態\n' +
      '• <code>/routes</code> - 📂 ルート\n' +
      '• <code>/keywords</code> - 🚫 遮断語\n' +
      '• <code>/export</code> - 📦 出力\n' +
      '• <code>/lang</code> - 🌐 言語',
    footerTip: '画面下のインラインボタンで各操作を直感的に実行できます。',
    btnBackStart: '🔙 概要に戻る',
    btnBackDashboard: '🎛️ パネル',
    btnViewDocs: '🌐 GitHub で詳細ドキュメントを見る',
    hubTitle: '📖 <b>利用ガイド</b>',
    hubSubtitle: '知りたい機能を選ぶか、「初心者ガイド」で最初のメールを送信してみましょう：',
    btnTour: '🎮 初心者ガイド',
    btnCatRead: '📬 受信・閲覧',
    btnCatSend: '✉️ 作成・返信',
    btnCatRoutes: '📂 振り分け・転送',
    btnCatSpam: '🚫 迷惑対策・許可リスト',
    btnCatAi: '🤖 AI・便利ツール',
    btnCatAll: '📋 全体フロー',
    btnBackGuide: '🔙 ガイドに戻る',
    btnPrevStep: '⬅️ 前へ',
    btnNextStep: '次へ ➡️',
    btnTrySend: '✉️ 今すぐメールを書く',
    catRead:
      '📬 <b>受信・閲覧</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>自動受信</b>：独自ドメイン宛てのメールが自動でここに届きます。\n' +
      '• <b>認証コード固定</b>：ログイン等のコードは最上部に表示され、タップでコピーできます。\n' +
      '• <b>メール下のボタン</b>：\n' +
      '  - <code>↩️ 返信</code>：送信者にすぐ返信\n' +
      '  - <code>✨ AI 要約 / 翻訳</code>：要点まとめや翻訳\n' +
      '  - <code>📋 コピー</code> / <code>📖 全文</code>：本文のコピーや全文表示\n' +
      '  - <code>🔎 原文検索</code>：Gmail で元メールを探す検索語を表示\n' +
      '• <b>履歴検索</b>：「📬 最近のメール」または <code>/recent</code> で期間や送信元で絞り込めます。',
    catSend:
      '✉️ <b>作成・返信</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>新規作成</b>：「✉️ 作成」または <code>/send</code> から 3 ステップ：\n' +
      '  1️⃣ 送信元を選択（カスタム接頭辞も可）\n' +
      '  2️⃣ 宛先を入力（履歴からワンタップ選択も可）\n' +
      '  3️⃣ 件名と本文を入力\n' +
      '• <b>画像・ファイル添付</b>：本文入力時に画像やファイルを送ると自動で添付されます。\n' +
      '• <b>送信プロフィール</b>：パネルで署名や挨拶文を設定し、送信前にオン/オフできます。\n' +
      '• <b>最終確認</b>：プレビューを確認して「🚀 送信」を押します。\n' +
      '• <b>返信</b>：受信メール下の「↩️ 返信」を押して返信を送ります。',
    catRoutes:
      '📂 <b>振り分け・転送</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>接頭辞で自動分類</b>：宛先に応じてタグ付け（例：<code>support@</code> → サポート、<code>admin@</code> → 個人）。\n' +
      '• <b>ルール管理</b>：「📂 ルーティング」または <code>/add</code>・<code>/del</code> で追加・削除できます。\n' +
      '• <b>バックアップ転送</b>：「📬 メール転送」に Gmail 等を設定すると控えも自動転送されます。\n' +
      '• <b>Gmail エイリアス</b>：有効にすると <code>+tag</code> が自動で付き、受信箱で自動整理しやすくなります。',
    catSpam:
      '🚫 <b>迷惑対策・許可リスト</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>広告の消音</b>：配信停止リンクや遮断ワードを含む宣伝メールは通知音なしで届きます。\n' +
      '• <b>遮断ワード</b>：<code>/keywords</code> に返信して編集、<code>/addkeywords 語</code> で追加できます。\n' +
      '• <b>ホワイトリスト</b>：<code>/whitelist</code> で登録した送信者は常に通知され、AI 消費をスキップします。\n' +
      '• <b>安全ブロック</b>：5MB 超や危険な添付ファイルは自動で拒否されます。',
    catAi:
      '🤖 <b>AI・便利ツール</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>AI 設定</b>：「⚙️ 詳細設定 → 🤖 AI モデル」または <code>/provider</code>・<code>/model</code> で変更できます。\n' +
      '• <b>キー更新</b>：<code>/setkey ai キー</code> や <code>/setkey forward メール</code> でいつでも更新可能。\n' +
      '• <b>データ出力</b>：「📦 データ出力」または <code>/export</code> で履歴を書き出せます。\n' +
      '• <b>その他</b>：<code>/status</code>（状態）、<code>/lang</code>（言語）、<code>/setup</code>（初期設定）、<code>/cancel</code>（中止）。',
    catAll:
      '📋 <b>全体フロー</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>1️⃣ 受信</b>：ドメイン宛てメールを受信 → 自動分類（認証/請求/仕事/広告）→ 広告は消音・重要は通知し、バックアップ転送。\n\n' +
      '<b>2️⃣ 確認</b>：認証コードをタップでコピー。ボタンで AI 要約・翻訳・全文表示、<code>/recent</code> で履歴検索。\n\n' +
      '<b>3️⃣ 送信・返信</b>：「✉️ 作成」または「↩️ 返信」→ 内容・添付を入力 → 確認して「🚀 送信」。\n\n' +
      '<b>4️⃣ 管理</b>：「🎛️ パネル」からルート・遮断語・許可リスト・AI・プロフィール・言語を設定。\n\n' +
      '⚡ <b>主要コマンド</b>：<code>/send</code> · <code>/recent</code> · <code>/menu</code> · <code>/status</code> · <code>/cancel</code>',
    tour1:
      '🎮 <b>初心者ガイド (1/4) · 作成画面を開く</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '4 ステップで最初のメールを送信しましょう！\n\n' +
      '<b>ステップ 1：作成を始める</b>\n' +
      '• 下のバーの「✉️ 作成」をタップ\n' +
      '• または <code>/send</code> を送信\n\n' +
      '<i>「次へ」を押して送信元と宛先の選び方を見ましょう。</i>',
    tour2:
      '🎮 <b>初心者ガイド (2/4) · 送信元と宛先</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>ステップ 2：From と To を選ぶ</b>\n' +
      '1. 使いたい<b>送信元アドレス</b>をタップ（「✍️ カスタム接頭辞」も可）。\n' +
      '2. 相手の<b>宛先メールアドレス</b>を入力（例：<code>alice@example.com</code>）。候補ボタンがあればタップで選べます。\n\n' +
      '<i>いつでも <code>/cancel</code> または「❌ キャンセル」で中止できます。</i>',
    tour3:
      '🎮 <b>初心者ガイド (3/4) · 件名・本文・添付</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>ステップ 3：メッセージを書く</b>\n' +
      '1. <b>件名</b>を入力します。\n' +
      '2. <b>本文</b>を送信します（複数行対応）。\n' +
      '💡 <i>画像やファイルを送りたい場合は、チャットにそのまま送信すれば自動で添付されます。</i>',
    tour4:
      '🎮 <b>初心者ガイド (4/4) · 確認して送信</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>ステップ 4：最終確認</b>\n' +
      '<b>確認カード</b>が表示されます：\n' +
      '• 送信元・宛先・件名・本文・添付数を確認。\n' +
      '• プロフィール設定済みなら署名や表示名のオン/オフも可能。\n' +
      '• 問題なければ「🚀 送信」で完了です！\n\n' +
      '👇 <b>さっそく下のボタンから試してみましょう：</b>',
  },

  helpCommand: {
    title: '📖 <b>【 cf-mail2tg-aibot コマンドヘルプ 】</b>',
    menuHint: '左下の <b>[Menu]</b> を押すか、以下のコマンドを送信してください：',
    keysSectionTitle: '🔑 <b>状態と設定コマンド:</b>',
    configDesc: '• <code>/config</code> - 稼働状況と認証情報の詳細確認 (マスキング済み)',
    providerDesc: '• <code>/provider</code> - AIプロバイダーを対話形式で切替',
    modelDesc: '• <code>/model</code> - 実行中のモデルバージョンを切替',
    setkeyAiDesc: '• <code>/setkey ai &lt;key&gt;</code> - 汎用AI APIキーをオンライン更新',
    setkeyMinimaxDesc: '• <code>/setkey minimax &lt;key&gt;</code> - AIのAPIキーをオンライン更新',
    setkeyForwardDesc: '• <code>/setkey forward &lt;email&gt;</code> - 転送先メールアドレスを更新',
    resetkeyDesc: '• <code>/resetkey &lt;minimax|forward&gt;</code> - 設定をリセットして環境変数に戻す',
    keywordsSectionTitle: '📋 <b>プロモーション遮断とスパム対策:</b>',
    keywordsDesc: '• <code>/keywords</code> - 全ての遮断キーワードを表示・コピー',
    addkeywordsDesc: '• <code>/addkeywords</code> - キーワードを安全に追加 (上書き防止)',
    resetkeywordsDesc: '• <code>/resetkeywords</code> - キーワードをシステムの初期状態に復元',
    routesSectionTitle: '🔀 <b>ドメインルーティングとペルソナ:</b>',
    routesDesc: '• <code>/routes</code> - 有効なルーティングルール一覧を表示',
    addDesc: '• <code>/add タグ 接頭辞 [転送先]</code> - メールアドレス振り分けルールを追加',
    delDesc: '• <code>/del 接頭辞</code> - ルールを削除 (確認画面あり)',
    langSectionTitle: '🌐 <b>多言語対応 (i18n):</b>',
    langDesc: '• <code>/lang [言語コード]</code> - 表示言語を切り替える',
    setupSectionTitle: '🛠️ <b>セットアップウィザード:</b>',
    setupDesc: '• <code>/setup</code> - 2ステップの対話型セットアップを開始',
    cancelDesc: '• <code>/cancel</code> - 実行中のウィザードをいつでも終了',
    footerTip: '💡 <i>ヒント: Botが送信したキーワード一覧に直接返信 (Reply) しても編集できます。</i>',
  },

  configCommand: {
    title: '📊 <b>【 システム稼働状況 】</b>',
    llmTitle: '🤖 <b>AIメール自動判定 (LLM):</b>',
    llmProvider: (provider: string) => `  • AIプロバイダー: <b>${provider}</b>`,
    llmReady: (source: string) => `  • 状態: ✅ 準備完了 ${source}`,
    llmNotConfigured: '  • 状態: ⚪ 未設定 (ローカル正規表現スニッファーで動作中)',
    llmMaskedKey: (key: string) => `  • APIキー: <code>${key}</code>`,
    llmModel: (model: string) => `  • モデル: <code>${model}</code>`,
    forwardTitle: '📥 <b>バックアップ転送:</b>',
    forwardTarget: (target: string, source: string) => `  • 転送先: <code>${target}</code> ${source}`,
    forwardNotConfigured: '  • 転送先: ⚪ 未設定 (TGのみ)',
    forwardAliasesActive: '  • Gmailエイリアス: ✅ 有効 (+tag)',
    forwardAliasesDisabled: '  • Gmailエイリアス: ⚪ 無効',
    kvTitle: '🗄️ <b>KV データベース (MAIL_ROUTES_KV):</b>',
    kvConnected: '  • 接続状態: ✅ 接続済み',
    kvNotConnected: '  • 接続状態: ❌ 未接続',
    kvKeywordsCount: (count: number) => `  • 遮断キーワード: <b>${count}</b> 件`,
    kvCustomRulesCount: (count: number) => `  • カスタムルール: <b>${count}</b> 件`,
    securityTitle: '🛡️ <b>セキュリティポリシー:</b>',
    securityBlockAll: '  • 添付ファイル: 🔴 すべて拒否 (SMTP 550)',
    securityHighRiskOnly: '  • 添付ファイル: 🟢 危険な形式のみ拒否',
    securityMaxCap: (size: string) => `  • 容量上限: <b>${size}</b> (SMTP 552)`,
    securityMarketingPolicy: (policy: string) =>
      `  • プロモーション通知ポリシー: <code>${policy === 'mute' ? 'TG通知なし (mute)' : 'サイレント通知 (silent)'}</code>`,
    systemLangTitle: '🌐 <b>表示言語:</b>',
    systemLangDesc: (name: string, source: string) => `  • 現在の言語: <b>${name}</b> ${source}`,
    shortcutsTitle: '💡 <b>クイック操作コマンド:</b>',
    shortcutProvider: '• <code>/provider</code> - AIプロバイダーを切替',
    shortcutModel: '• <code>/model</code> - 使用モデルを切替',
    shortcutSetkeyAi: '• <code>/setkey ai &lt;API_KEY&gt;</code> - 汎用AIキーを更新',
    shortcutSetkeyMinimax: '• <code>/setkey minimax &lt;API_KEY&gt;</code> - APIキーを更新',
    shortcutSetkeyForward: '• <code>/setkey forward &lt;email&gt;</code> - 転送先アドレスを更新',
    shortcutSetkeyResend: '• <code>/setkey resend re_...</code> - Resend 送信キーを設定',
    shortcutResetkeyMinimax: '• <code>/resetkey minimax</code> - APIキーの上書きを解除',
    shortcutResetkeyForward: '• <code>/resetkey forward</code> - 転送先の上書きを解除',
    shortcutResetkeyResend: '• <code>/resetkey resend</code> - Resend 送信キーをリセット',
    shortcutLang: '• <code>/lang</code> - 言語を切り替える (全10言語対応)',
    llmFreeReady: '(エッジ無料・キー不要)',
    resendTitle: '📤 <b>【 クイック返信チャネル (Resend) 】</b>',
    resendReady: (maskedKey: string, source: string) => `  • 送信状態: 🟢 準備完了 <code>${maskedKey}</code> ${source}`,
    resendNotBound: '  • 送信状態: ⚪ 未設定 (<code>/setkey resend re_...</code> で有効化)',
  },

  setkeyCommand: {
    helpTitle: '💡 <b>【 設定・APIキー更新ガイド 】</b>',
    helpUsage: '<b>形式:</b> <code>/setkey &lt;種類&gt; &lt;値&gt;</code>',
    helpAi: '• <b>汎用AIキーの更新:</b>\n  <code>/setkey ai sk-your-api-key</code>',
    helpResend: '• <b>Resend 送信・返信キーの更新:</b>\n  <code>/setkey resend re_your-api-key</code>',
    helpMinimax: '• <b>AI APIキーの更新:</b>\n  <code>/setkey minimax sk-your-api-key</code>',
    helpForward: '• <b>転送先アドレスの更新:</b>\n  <code>/setkey forward your-inbox@gmail.com</code>',
    helpTip: '💡 <i>更新はKVに即座に保存され、エッジ全体に反映されます。</i>',
    kvError: '❌ <b>システムエラー:</b> MAIL_ROUTES_KV がバインドされていません。',
    successAi: (maskedKey: string) =>
      `✅ <b>AI APIキーを更新しました</b>\n` +
      `プレビュー: <code>${maskedKey}</code>`,
    successResend: (maskedKey: string) =>
      `✅ <b>Resend API Key を登録しました！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `KVに保存済み、プレビュー: <code>${maskedKey}</code>\n` +
      `メールカードの【↩️ 返信】ボタンや <code>/send</code> から送信できます。`,
    resendKeyEmpty: '❌ キーが空です。有効な Resend API Key を指定してください:',
    successMinimax: (maskedKey: string) =>
      `✅ <b>AI APIキーを更新しました</b>\n` +
      `プレビュー: <code>${maskedKey}</code>`,
    successForward: (email: string) =>
      `✅ <b>転送先アドレスを更新しました</b>\n` +
      `転送先: <code>${email}</code>\n` +
      `⚠️ <i>Cloudflare Email Routing で認証済みか確認してください。</i>`,
    invalidForwardEmail: (input: string) => `❌ メールアドレスの形式が不正です: <code>${input}</code>`,
    unsupportedType: (type: string) =>
      `❌ <b>サポートされていない種類です:</b> 「<code>${type}</code>」\n利用可能: <code>ai</code>、<code>resend</code>、<code>minimax</code> または <code>forward</code>。`,
  },

  resetkeyCommand: {
    helpTitle: '💡 <b>【 キーリセットコマンドの案内 】</b>',
    helpUsage: '<b>形式:</b> <code>/resetkey &lt;minimax|forward&gt;</code>',
    helpDesc: 'KVの動的設定を削除し、環境変数の初期デフォルト値に戻します。',
    kvError: '❌ <b>システムエラー:</b> MAIL_ROUTES_KV がバインドされていません。',
    successReset: (subType: string) =>
      `🔄 <b>${subType} の動的設定をリセットしました！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `KVの上書きが削除され、環境変数の初期値にフォールバックしました。`,
  },

  keywordsCommand: {
    title: '📋 <b>【 プロモーション・迷惑メール遮断キーワード管理 】</b>',
    countDesc: (count: number) => `現在有効なキーワード数: <b>${count}</b> 件。`,
    instructions:
      '💡 <b>編集方法（コピーして変更後、【このメッセージに直接返信】）：</b>\n' +
      '1. 下のコードブロックをタップして全キーワードをコピーします；\n' +
      '2. <b>このメッセージに「返信 (Reply)」</b>を選択（または <code>setkeywords ...</code> を送信）し、編集します（<b>1行に1キーワード</b>）；\n' +
      '3. 送信すると、エッジ全体で即座に反映されます！',
    emptyError:
      '❌ <b>更新失敗:</b> 有効なキーワードが見つかりませんでした。\n少なくとも1つのキーワード（1行1件）を入力してください。',
    kvError: '❌ <b>システムエラー:</b> MAIL_ROUTES_KV がバインドされていません。',
    successUpdate: (count: number, preview: string, moreCount: string) =>
      `✅ <b>${count} 件の遮断ワードを更新しました</b>\n\n` +
      `<code>${preview}${moreCount}</code>`,
    moreItemsCount: (count: number) => ` ほか計 ${count} 件`,
    updateError: '❌ <b>更新失敗:</b> データベース保存中にエラーが発生しました。',
    addHelpTitle: '💡 <b>【 追加キーワード登録ガイド 】</b>',
    addHelpUsage: '<b>形式:</b> <code>/addkeywords キーワード1\nキーワード2</code>',
    addHelpDesc: '重複を排除して安全に既存リストに追加されます。<b>既存のキーワードが消えることはありません。</b>',
    successAppend: (addedCount: number, totalCount: number, preview: string) =>
      `✅ <b>${addedCount} 件の遮断ワードを追加</b>（計 ${totalCount} 件）\n\n` +
      `<code>${preview}</code>`,
    appendError: '❌ <b>追加失敗:</b> データベースエラーが発生しました。',
    resetSuccess: (count: number) =>
      `🔄 <b>【 キーワードをシステムの初期状態に復元しました 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `システム標準の <b>${count}</b> 件の日英中標準キーワードに戻りました。`,
  },

  whitelistCommand: {
    title: '⭐ <b>【 信頼済み送信者ホワイトリスト 】</b>',
    countDesc: (count: number) => `有効な登録数: <b>${count}</b> 件`,
    instructions:
      '💡 <b>編集方法（コピー後に【このメッセージへ返信】）：</b>\n' +
      '1. 下のコードブロックをタップして全件コピーします；\n' +
      '2. <b>このメッセージに返信</b>（または <code>setwhitelist ...</code> を送信）し、編集して貼り付けます（<b>1行に1アドレスまたは @ドメイン</b>）；\n' +
      '3. 登録済み送信者は<b>マーケティング判定を回避</b>し、AIクォータを消費せず即時通知されます。',
    emptyError:
      '❌ <b>更新失敗:</b> 有効なアドレスまたはドメインが見つかりません。\n1行に1件以上入力してください。',
    kvError: '❌ <b>システムエラー:</b> MAIL_ROUTES_KV がバインドされていません。',
    successUpdate: (count: number, preview: string, moreCount: string) =>
      `✅ <b>${count} 件のホワイトリストを更新しました</b>\n\n` +
      `<code>${preview}${moreCount}</code>`,
    moreItemsCount: (count: number) => ` ほか計 ${count} 件`,
    updateError: '❌ <b>更新失敗:</b> データベースへの保存に失敗しました。',
    addHelpTitle: '💡 <b>【 ホワイトリスト追加方法 】</b>',
    addHelpUsage: '<b>形式:</b> <code>/addwhitelist email1\nemail2</code> または <code>/addwhitelist @domain.com</code>',
    addHelpDesc: '重複は自動で除外され、<b>既存リストを上書きせず</b>安全に追加されます。',
    successAppend: (addedCount: number, totalCount: number, preview: string) =>
      `✅ <b>${addedCount} 件のホワイトリストを追加</b>（計 ${totalCount} 件）\n\n` +
      `<code>${preview}</code>`,
    appendError: '❌ <b>追加失敗:</b> データベースへの保存に失敗しました。',
    resetSuccess: (count: number) =>
      `🔄 <b>【ホワイトリストを初期状態に戻しました】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `デフォルト設定を復元しました（管理者アドレスは保護されています）。`,
  },

  routesCommand: {
    title: '📋 <b>【 現在有効なメールルーティングルール一覧 】</b>',
    presetBaselineTitle: '🔹 <b>システム既定の基本ペルソナ:</b>',
    fallbackGeneric: '• <i>(未一致のアドレス)</i> ➔ 🏷️ <b>汎用 (General)</b>',
    customRulesTitle: '🔸 <b>動的カスタムルール (KV保存):</b>',
    noCustomRules: '<i>(カスタムルールはまだありません。"add 个人 xxx" で追加可能)</i>',
    addHelpTitle: '💡 <b>【 ルール追加ガイド 】</b>',
    addHelpUsage:
      '<b>形式:</b> <code>add &lt;タグ&gt; &lt;接頭辞&gt; [転送先メール]</code>\n\n' +
      '• <b>指定可能タグ:</b> <code>個人</code>、<code>通用</code>、<code>免費產品</code>、<code>付費產品</code>、<code>商業支援</code>\n' +
      '• <b>接頭辞:</b> 例: <code>support</code> は <code>support@あなたのドメイン</code> に対応\n' +
      '• <b>転送先メール:</b> 任意。省略時はメイン転送先を使用\n\n' +
      '<b>例:</b>\n' +
      '• <code>add 个人 blog</code>\n' +
      '• <code>add 商业支持 help user@domain.com</code>',
    addMissingPrefix:
      '❌ <b>追加失敗:</b> 接頭辞が指定されていません。\n形式: <code>add &lt;タグ&gt; &lt;接頭辞&gt; [転送先]</code>',
    addInvalidTag: (allowed: string, input: string) =>
      `❌ <b>追加失敗:</b> タグは [${allowed}] のいずれかである必要があります。\n入力された値: 「<code>${input}</code>」`,
    addInvalidPrefix: (prefix: string) =>
      `❌ <b>追加失敗:</b> 接頭辞「<code>${prefix}</code>」が無効です。半角英数字、ドット、ハイフンのみ使用できます。`,
    addSuccess: (prefix: string, tag: string, forward: string) =>
      `✅ <b>ルーティングルールを追加しました！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `📬 <b>対象接頭辞:</b> <code>${prefix}</code>\n` +
      `🏷️ <b>割り当てタグ:</b> ${tag}\n` +
      `📥 <b>転送先:</b> <code>${forward || '(単一TG通知モード)'}</code>\n\n` +
      `💡 <i>Catch-allが有効な場合、このアドレスへのメールは直ちに本ルールで振り分けられます。</i>`,
    delHelpTitle: '💡 <b>【 ルール削除ガイド 】</b>',
    delHelpUsage: '<b>形式:</b> <code>del &lt;接頭辞&gt;</code>\n<b>例:</b> <code>del blog</code>',
    delNotFound: (prefix: string) =>
      `⚠️ <b>見つかりません:</b> 接頭辞 <code>${prefix}</code> のカスタムルールが見つかりません。`,
    delConfirmPrompt: (prefix: string, tag: string, forward: string) =>
      `⚠️ <b>本当にこのルールを削除しますか？</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `📬 <b>対象接頭辞:</b> <code>${prefix}</code>\n` +
      `🏷️ <b>現在のタグ:</b> ${tag}\n` +
      `📥 <b>転送先:</b> <code>${forward || '(なし)'}</code>\n\n` +
      `⚠️ <i>下のボタンを押すとKVデータベースから完全に削除されます！</i>`,
    delBtnConfirm: '🔴 削除を確定',
    delBtnCancel: '⚪ キャンセル',
    delAlertDeleted: 'データベースから完全に削除しました',
    delAlertNotFound: 'ルールが見つかりませんでした',
    delSuccessText: (prefix: string) =>
      `🗑️ <b>ルールを完全に削除しました！</b>\n━━━━━━━━━━━━━━━━━━\n接頭辞 <code>${prefix}</code> の設定はKVから抹消されました。`,
    delNotFoundText: (prefix: string) =>
      `⚠️ <b>削除失敗:</b> <code>${prefix}</code> は既に存在しないか削除されています。`,
    delAlertCancelled: '操作をキャンセルしました',
    delCancelledText: (prefix: string) =>
      `❌ キャンセルしました。<code>${prefix}</code> のルールは維持されます。`,
  },

  setupCommand: {
    startWizardText:
      `🚀 <b>【 cf-mail2tg-aibot セットアップウィザード (1/2) 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `クイック初期設定ウィザードへようこそ！2ステップでコア設定を完了します。\n` +
      `💡 <i><code>skip</code> でスキップ、<code>/cancel</code> でいつでも終了できます。</i>\n\n` +
      `<b>ステップ 1: バックアップ転送先メールアドレスの設定</b>\n` +
      `受信メールを受信箱 (Gmail等) に無損失で転送します。\n` +
      `⚠️ <i>Cloudflareの Email Routing ➔ Destination addresses で認証済みか確認してください！</i>\n\n` +
      `👉 <b>転送先メールアドレスを直接返信してください</b> (例: <code>yourname@gmail.com</code>)、または <code>skip</code>:`,
    cancelSuccess:
      `❌ <b>セットアップウィザードを終了しました</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `セッションをリセットしました。<code>/setup</code> でいつでも再開できます。`,
    skipStep1Text:
      `⏭️ <b>バックアップ転送先の設定をスキップしました。</b>\n\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `🚀 <b>【 セットアップウィザード (2/2) · AIプロバイダー 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>ステップ 2: AIプロバイダーとキーの設定（任意）</b>\n` +
      `自動分類・認証コード抽出・要約・翻訳に利用します。\n` +
      `• <b>Workers AI</b>：完全無料・キー不要（タップで即完了！）\n` +
      `• <b>その他</b>：プロバイダーを選択後、APIキーを入力（後から <code>/provider</code> で変更可）\n\n` +
      `👉 下のボタンからプロバイダーを選択するか、<code>skip</code> でローカルルールのみで完了します:`,
    formatErrorStep1: (input: string) =>
      `❌ <b>メールアドレスの形式が不正です！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `入力内容: <code>${input}</code>\n` +
      `有効なアドレスを入力するか、<code>skip</code> でスキップしてください:`,
    successStep1Text: (email: string) =>
      `✅ <b>バックアップ転送先を登録しました！</b>\n` +
      `保存アドレス: <code>${email}</code>\n\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `🚀 <b>【 セットアップウィザード (2/2) · AIプロバイダー 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>ステップ 2: AIプロバイダーとキーの設定（任意）</b>\n` +
      `自動分類・認証コード抽出・要約・翻訳に利用します。\n` +
      `• <b>Workers AI</b>：完全無料・キー不要（タップで即完了！）\n` +
      `• <b>その他</b>：プロバイダーを選択後、APIキーを入力（後から <code>/provider</code> で変更可）\n\n` +
      `👉 下のボタンからプロバイダーを選択するか、<code>skip</code> でローカルルールのみで完了します:`,
    step2Card:
      `🚀 <b>【 セットアップウィザード (2/2) · AIプロバイダー 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>ステップ 2: AIプロバイダーとキーの設定（任意）</b>\n` +
      `自動分類・認証コード抽出・要約・翻訳に利用します。\n` +
      `• <b>Workers AI</b>：完全無料・キー不要（タップで即完了！）\n` +
      `• <b>その他</b>：プロバイダーを選択後、APIキーを入力（後から <code>/provider</code> で変更可）\n\n` +
      `👉 下のボタンからプロバイダーを選択するか、<code>skip</code> でローカルルールのみで完了します:`,
    skipStep2Text: (fwdText: string, mmxText: string) =>
      `⏭️ <b>AI設定をスキップしました。</b>\n\n` +
      `🎉 <b>【 設定が完了しました 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• バックアップ転送先: ${fwdText}\n` +
      `• AIメール解析: ${mmxText}\n\n` +
      `💡 <i>後から <code>/provider</code> でAIプロバイダーをいつでも変更できます。</i>`,
    keyEmptyError:
      `❌ <b>APIキーを入力してください！</b>\n有効なキーを返信するか、<code>skip</code> でスキップしてください:`,
    successStep2Text: (maskedKey: string, fwdText: string) =>
      `✅ <b>AI APIキーが正常に登録されました！</b>\n` +
      `KVに保存完了: <code>${maskedKey}</code>\n\n` +
      `🎉 <b>【 セットアップが完了しました 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• バックアップ転送先: ${fwdText}\n` +
      `• AIメール解析: ✅ 準備完了 (<code>${maskedKey}</code>)\n\n` +
      `💡 <i>下のボタンからコントロールパネルやガイドを開けます。</i>`,
    kvRequiredError: `⚠️ <b>システムエラー:</b> MAIL_ROUTES_KV データベースがバインドされていません。ウィザードを開始できません。`,
    notConfiguredPureTg: '⚪ 未設定 (純TG単一モード)',
    notConfiguredRegexFallback: '⚪ 未設定 (ローカル正規表現フォールバック)',
    readyWithMask: (masked: string) => `✅ 準備完了 (<code>${masked}</code>)`,
    btnWorkersAiFree: '⚡ Workers AI (無料・キー不要)',
    btnSkipStep: '⏭️ このステップをスキップ',
    step2FreeCompleteText: (providerName: string, model: string, fwdText: string) =>
      `✅ <b>無料エッジAIを有効化しました:</b> <b>${providerName}</b>\n\n` +
      `🎉 <b>【 セットアップ完了 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• バックアップ転送先: ${fwdText}\n` +
      `• AIプロバイダー: <b>${providerName}</b> (<code>${model}</code>)\n` +
      `• キー状態: 🟢 キー不要・準備完了\n\n` +
      `💡 <i>後から <code>/provider</code> で他社AIにも切り替えられます。</i>`,
    step3KeyPrompt: (providerName: string, model: string) =>
      `🔑 <b>【 セットアップ (2/2) · APIキー入力 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• 選択したプロバイダー: <b>${providerName}</b>\n` +
      `• 既定モデル: <code>${model}</code>\n\n` +
      `👉 このプロバイダーの <b>APIキー</b> を返信してください（送信後、セキュリティ保護のためメッセージは削除されます）。後で設定する場合は <code>skip</code>:`,
    successStep3Text: (providerName: string, model: string, maskedKey: string, fwdText: string) =>
      `✅ <b>AI APIキーを保存しました:</b> <code>${maskedKey}</code>\n\n` +
      `🎉 <b>【 セットアップ完了 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• バックアップ転送先: ${fwdText}\n` +
      `• AIプロバイダー: <b>${providerName}</b> (<code>${model}</code>)\n` +
      `• AI状態: ✅ 準備完了 (<code>${maskedKey}</code>)\n\n` +
      `💡 <i>下のボタンからコントロールパネルやガイドを開けます。</i>`,
    step2InvalidProvider: '⚠️ 上のボタンからプロバイダーを選択するか、<code>1〜9</code>・プロバイダー名、または <code>skip</code> を送信してください:',
    freeNoKeyStatus: '🟢 無料・キー不要 (準備完了)',
  },

  emailCard: {
    intentTags: {
      验证: '認証コード',
      营销: 'プロモーション',
      告警: 'セキュリティ警告',
      账单: '請求書・決済',
      工作: '仕事',
      日常: '日常',
      业务: '一般・ビジネス',
      通知: 'システム通知',
    },
    personaTags: {
      个人: '個人',
      客服: 'カスタマーサポート',
      商务: 'ビジネス・営業',
      产品: 'プロダクト',
      通用: '汎用',
      免费产品: '無料プロダクト',
      付费产品: '有料プロダクト',
      商业支持: '商用サポート',
    },
    newEmailTitle: (intentTag: string, targetName: string) =>
      `<b>【新着メール · ${intentTag} · ${targetName}】</b>`,
    verificationCode: '認証コード',
    copyHint: 'タップしてコピー',
    businessType: '受信ID',
    recipientDomain: '受信ドメイン',
    targetEmail: '受信先アドレス',
    senderFrom: '送信元',
    authSPFDKIMPass: '🛡️ <b>認証:</b> <code>SPF/DKIM 合格</code>',
    authSPFOnly: '🛡️ <b>認証:</b> <code>SPF 合格 · DKIM 未検証</code>',
    authDKIMOnly: '🛡️ <b>認証:</b> <code>SPF 未検証 · DKIM 合格</code>',
    authFailed: '🚨 <b>認証:</b> <code>SPF/DKIM 不合格 (なりすましの疑い)</code>',
    authUnknown: '🛡️ <b>認証:</b> <code>署名不明</code>',
    aiRfcUnsubShortCircuit: '🏷️ <b>ルール:</b> <code>配信停止ヘッダー (AIなし)</code>',
    aiWhitelistShortCircuit: '⭐ <b>ホワイトリスト:</b> <code>通過 (AIなし)</code>',
    aiKeywordShortCircuit: (keyword: string) =>
      `🏷️ <b>ルール:</b> <code>キーワード [${keyword}] (AIなし)</code>`,
    aiMarketing: '🤖 <b>分類:</b> <code>プロモーション (消音)</code>',
    aiVerification: '🤖 <b>分類:</b> <code>認証コード (優先)</code>',
    aiSecurity: '🤖 <b>分類:</b> <code>セキュリティ警告 (緊急)</code>',
    aiBilling: '🤖 <b>分類:</b> <code>請求・決済 (通知)</code>',
    aiNotification: '🤖 <b>分類:</b> <code>システム通知 (消音)</code>',
    aiWork: '🤖 <b>分類:</b> <code>仕事・ビジネス (通知)</code>',
    aiDaily: '🤖 <b>分類:</b> <code>日常・個人 (通知)</code>',
    aiImportant: '🤖 <b>分類:</b> <code>重要メール (通知)</code>',
    aiErrorFallback: (detail: string) =>
      `🤖 <b>AI 状態:</b> <code>⚠️ エラー: ${detail} (通常通知)</code>`,
    aiRegexVerification: '🏷️ <b>ルール:</b> <code>認証コード一致 (通知)</code>',
    subjectLabel: '件　　名',
    noSubject: '(件名なし)',
    unknownSender: '不明な送信元',
    attachmentsLabel: '添付ファイル',
    attachmentsSynced: 'メールボックスに同期済み',
    attachmentsUnit: (count: number) => ` 等 計 ${count} 件`,
    unnamedAttachment: '名称未設定ファイル',
    snippetLabel: '本文プレビュー',
    noTextContent: '(テキスト本文なし)',
    snippetFolded: (max: number) => `... (先頭 ${max} 文字のみ表示)`,
    backupStatusLabel: '転送ステータス',
    backupSynced: (base: string, alias?: string) =>
      `<code>転送済み ${base}${alias ? ` · ${alias}` : ''}</code>`,
    backupFailed: (error: string) => `<code>⚠️ 転送失敗 (${error})</code>`,
    backupPureTG: '<code>TG通知のみ</code>',
    replyContactLabel: '返信先アドレス',
    btnReply: '↩️ 返信',
    btnViewFull: '📖 全文',
    btnLocateKeywords: '🔎 原文検索',
    locateTitle: '🔎 <b>【 転送先メール検索キーワード 】</b>',
    locateTip: '下のコードをタップしてコピーし、Gmail の検索欄に貼り付けると元メールを即座に特定できます：',
    locateExactLabel: '完全一致 (推奨)',
    locateFallbackLabel: '送信元 + 件名',
    btnOpenGmailSearch: '🌐 Gmail Web で検索',
  },

  securityAlerts: {
    reasonLabel: '遮断理由',
    actionLabel: '防御アクション',
    triggerLabel: 'トリガー理由',
    defenseStatusLabel: '防御ステータス',
    sizeCapTitle: 'メールゲートウェイ · 容量超過遮断',
    sizeCapReason: (size: string, cap: string) =>
      `メール容量が <b>${size}</b> であり、上限値 (${cap}) を超過しました`,
    sizeCapAction: '送信者に SMTP 552 で拒否通知を返送しました。<b>バックアップ転送は行われません (容量消費 0)。</b>',
    sizeCapTip: '送信者にクラウドストレージやGitHubリンクの利用を案内してください。',
    attachmentTitle: 'メールゲートウェイ · 添付ファイル防御ポリシー遮断',
    attachmentReason: '添付ファイルポリシー違反',
    attachmentDetected: '検出された添付ファイル',
    attachmentAction: '送信者に SMTP 550 で拒否通知を返送しました。<b>バックアップ転送は行われません (容量消費 0)。</b>',
    rateLimitTitle: 'メールゲートウェイ · レート制限警告',
    rateLimitHighFreqSender: '頻回送信元',
    rateLimitReason: '短時間内の受信頻度が閾値を超過しました',
    rateLimitStatusForwarded: (base: string, alias?: string) =>
      `バックアップ転送先に安全に転送済み (<code>${base}</code>${alias ? ` · エイリアス <code>${alias}</code>` : ''})`,
    rateLimitStatusFailed: (error: string) => `⚠️ 転送失敗: ${error}`,
    rateLimitStatusPureTG: 'TG通知のみモード (転送先なし)',
    rateLimitTip: 'スパム防止およびTG API制限保護のため、この送信元からの通知は一時的に抑制されています。',
  },

  replyCard: {
    promptTitle: '✉️ <b>メール返信</b>',
    successTitle: '✅ <b>返信を送信しました</b>',
    errorTitle: '❌ <b>返信の送信に失敗しました</b>',
    labelFrom: '送信元',
    labelTo: '返信先',
    labelSubject: '件名',
    labelCert: 'Message-ID',
    labelSummary: '返信内容',
    inputPrompt: '💬 <i>返信内容を送信してください（テキスト・画像・ファイル・スタンプ対応）：</i>',
    cancelTip: '',
    footerNote: '',
    toastActivated: '返信モードを開始しました。本文を入力してください',
    emptyBodyError: '❌ 返信内容が空です。テキストを入力してください:',
    noKeySessionTerminated: '❌ Resend API Key が未設定のため、返信セッションを終了しました。',
    noKeyCard:
      `⚠️ <b>【 送信APIキー未設定 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Resend API Key が設定されていないため、返信メールを送信できません。\n\n` +
      `💡 <b>クイック設定:</b>\n` +
      `1. resend.com で API Key を取得\n` +
      `2. Bot に送信: <code>/setkey resend re_xxxxxx</code>\n` +
      `設定後すぐに1タップで返信できます！`,
    replyFailedCard: (error: string) =>
      `❌ <b>【 返信の送信に失敗しました 】</b>\n• <b>エラー詳細:</b> <code>${error}</code>`,
    sessionExpiredToast: '❌ 返信セッションが期限切れです。もう一度返信をタップしてください',
  },

  composeCard: {
    selectSenderTitle: '✉️ <b>新規作成 · 送信元を選択</b>',
    selectSenderPrompt: '送信元を選択するか、カスタム接頭辞を入力してください：',
    selectSenderTip: '<i>💡 下のボタンをタップして選択してください：</i>',
    stepToTitle: '✉️ <b>新規作成 (1/3) 宛先</b>',
    stepToPrompt: '💬 <i>宛先メールアドレスを入力（例: alice@example.com）：</i>',
    stepToSuggestPrompt: '💡 <i>連絡先をタップするか、メールアドレスを返信してください：</i>',
    recipientTagWhitelist: '⭐ ホワイトリスト:',
    recipientTagOutbound: '📤 送信済:',
    recipientTagInbound: '📥 受信済:',
    btnWhitelistContacts: (count: number) => `⭐ ホワイトリスト (${count})`,
    btnRecentContacts: (count: number) => `🕒 最近の連絡先 (${count})`,
    btnBackSuggested: '⬅️ おすすめに戻る',
    btnPagePrev: '⬅️ 前へ',
    btnPageNext: '次へ ➡️',
    toViewWhitelistHeader: (count: number, page: number, totalPages: number) =>
      `• <b>⭐ ホワイトリスト：</b> 計 ${count} 件（${page}/${totalPages} ページ）`,
    toViewRecentHeader: (count: number, page: number, totalPages: number) =>
      `• <b>🕒 最近の連絡先：</b> 計 ${count} 件（${page}/${totalPages} ページ）`,
    toViewEmptyWhitelist: 'ホワイトリストにメールアドレスがありません',
    toViewEmptyRecent: '最近の連絡先がありません',
    stepSubjectTitle: '✉️ <b>新規作成 (2/3) 件名</b>',
    stepSubjectPrompt: '💬 <i>メールの件名を入力：</i>',
    stepBodyTitle: '✉️ <b>新規作成 (3/3) 本文</b>',
    stepBodyPrompt: '💬 <i>メール本文を入力してください（テキスト・画像・ファイル・スタンプ対応）：</i>',
    confirmTitle: '🚀 <b>【 送信の最終確認 】</b>',
    confirmPrompt: '<i>画像・ファイル・スタンプを追加送信して添付できます。確認後に送信を押してください</i>',
    confirmCountdownPrompt: (seconds: number) =>
      `⏳ <b>${seconds}秒後に自動送信されます</b>\n<i>下のボタンで即時送信・一時停止・キャンセルできます</i>`,
    confirmCountdownPausedPrompt: '⏸ <b>自動送信を一時停止中</b>\n<i>確認後に手動で送信またはキャンセルしてください</i>',
    btnPauseAutoSend: '⏸ 自動送信を一時停止',
    toastAutoSendPaused: '⏸ 自動送信を一時停止しました',
    unconfirmedReminderCard: (to: string, subject: string, seconds: number) =>
      `⏰ <b>【 未送信メールのリマインド 】</b>\n━━━━━━━━━━━━━━━━━━\n確認待ちのメールが <code>${seconds}</code> 秒経過しました：\n• <b>宛先：</b> <code>${to}</code>\n• <b>件名：</b> <b>${subject}</b>\n━━━━━━━━━━━━━━━━━━\n<i>下のボタンから送信またはキャンセルできます</i>`,
    successTitle: '✅ <b>メールを送信しました</b>',
    errorTitle: '❌ <b>送信に失敗しました</b>',
    btnConfirmSend: '🚀 送信',
    btnCancel: '❌ キャンセル',
    btnCustomPrefix: '✍️ カスタム接頭辞',
    customPrefixTitle: '✍️ <b>【 新規作成 · カスタム送信元接頭辞 】</b>',
    customPrefixPrompt: '💬 <i>送信元の接頭辞を入力してください（例: hello, dev）：\n送信元は <code>&lt;prefix&gt;@domain</code> になります</i>',
    customPrefixDomainLabel: (domain: string) => `🌐 <b>送信ドメイン:</b> <code>@${domain}</code>`,
    customPrefixBody: (domain: string) =>
      `💬 <i>送信元の接頭辞を入力してください（例: hello, dev）：</i>\n` +
      `送信元アドレスは <code>&lt;prefix&gt;@${domain}</code> になります。\n\n` +
      `<i>（/cancel または下のボタンでいつでも中止できます）</i>`,
    invalidEmailAlert: '❌ メールアドレスの形式が無効です。再入力（例: alice@example.com）するか /cancel で中止してください。',
    invalidPrefixAlert: '❌ 接頭辞の形式が無効です（英数字、ドット、ハイフン、アンダースコアのみ）。再入力または /cancel で中止してください。',
    noApiKeyAlert: '⚠️ Resend API Key が未設定のため、メールを送信できません。',
    noKeyCard:
      `⚠️ <b>【 Resend 送信キー未設定 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<code>RESEND_API_KEY</code> が設定されていないため、メールを送信できません。\n\n` +
      `💡 <b>設定手順:</b>\n` +
      `1. <a href="https://resend.com/api-keys">Resend ダッシュボード</a> で API Key を取得；\n` +
      `2. コマンドを送信: <code>/setkey resend re_xxxxxx</code> で即時反映；\n` +
      `3. または Cloudflare Workers で <code>RESEND_API_KEY</code> を設定。`,
    senderPickedToast: (sender: string) => `送信元を選択: ${sender}`,
    recipientPickedToast: (recipient: string) => `宛先を選択: ${recipient}`,
    sessionExpiredToast: '⚠️ 作成セッションが期限切れです。もう一度開始してください',
    invalidRecipientToast: '⚠️ 無効な宛先メールアドレスです',
    sameAddressToast: '⚠️ 送信元と宛先に同じアドレスは指定できません',
    emptyBodyPrompt: '❌ 本文が空です。テキストを入力するか、画像・ファイルを送信してください（/cancel で中止）。',
    attachmentSummaryLine: (count: number, names: string, size: string) =>
      `• <b>添付 ${count} 件:</b> ${names} (${size})`,
    bodyPreviewLabel: '📝 <b>本文プレビュー:</b>',
    summaryLabel: '📝 <b>メール概要:</b>',
    errorDetailLabel: 'エラー詳細',
    resendErrorTip: '💡 <i>Resend ダッシュボードで送信ドメインの検証を確認するか、/setkey resend を確認してください。</i>',
    resendSetKeyPrompt:
      '🔑 <b>【 Resend API Key の設定 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '💬 <i>Resend API Key（例: <code>re_123456789...</code>）を送信してください：</i>\n\n' +
      '<i>（/cancel でいつでも中止できます）</i>',
    resendKeyEmptyError: '❌ キーが空です。有効な API Key を送信してください:',
    resendKeyBound: (maskedKey: string) =>
      `✅ <b>Resend API Key を保存しました！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `KVに保存済み、プレビュー: <code>${maskedKey}</code>\n` +
      `<code>/send</code> での新規送信やカードからの返信が利用できます。\n`,
    resendSetCmdHelp:
      '🔑 <b>【 Resend 送信キー設定 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '使い方: <code>/setresend re_your-api-key</code>\n\n' +
      'またはメニューから設定してください。',
    resendSetCmdSuccess: (maskedKey: string) =>
      `✅ <b>Resend API Key を設定しました！</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `プレビュー: <code>${maskedKey}</code>\n` +
      `<code>/send</code> での新規作成や通知カードからの返信が可能です！\n`,
  },

  senderProfile: {
    btnManageProfiles: '🪪 送信プロフィール',
    menuTitle: '🪪 <b>【 送信プロフィール・プリセット 】</b>',
    menuDesc: 'ルートごとに送信者名、署名、役職、連絡先、フッター、Reply-To、BCCを設定できます。未設定のルートはグローバル既定を継承します。',
    menuNotConfigured: '未設定',
    menuCustomConfigured: '✅ 個別設定済み',
    menuInheritDefault: '既定を継承',
    statusLabel: '状態',
    btnGlobalDefault: '🌐 グローバル既定',
    detailTitle: (target: string) => `🪪 <b>【 送信プロフィール · ${target} 】</b>`,
    sourceCustom: '個別設定',
    sourceDefault: '既定を継承',
    sourceEmpty: '未設定',
    labelDisplayName: '表示名',
    labelClosing: '結びの言葉',
    labelSignOff: '署名者名',
    labelTitleOrOrg: '役職・組織',
    labelContact: '連絡先・URL',
    labelFooter: 'フッター',
    labelGreeting: '挨拶文',
    labelReplyTo: 'Reply-To',
    labelBcc: '既定 BCC',
    notSet: '<i>未設定</i>',
    btnEditDisplayName: '✏️ 表示名',
    btnEditSignature: '✍️ 結び・署名',
    btnEditTitle: '🏷️ 役職・組織',
    btnEditContact: '🔗 連絡先',
    btnEditFooter: '📌 フッター',
    btnEditGreeting: '👋 挨拶文',
    btnEditHeaders: '↩️ Reply-To / BCC',
    btnBulkTemplate: '📝 一括テンプレート',
    btnApplyPreset: '🎭 プリセット適用',
    btnResetProfile: '🗑️ リセット',
    btnBackProfiles: '🔙 一覧に戻る',
    presetTitle: (target: string) => `🎭 <b>【 プリセット選択 · ${target} 】</b>`,
    presetPersonal: '👤 個人',
    presetSupport: '🎧 サポート',
    presetBusiness: '💼 ビジネス',
    presetMinimal: '✨ ミニマル',
    presetApplied: (name: string) => `✅ プリセットを適用しました: ${name}`,
    resetSuccess: '✅ 個別設定をクリアし、既定の継承に戻しました。',
    editFieldPrompt: (fieldLabel: string, currentVal: string) =>
      `✏️ 新しい <b>${fieldLabel}</b> を返信してください:\n現在値: <code>${currentVal || '未設定'}</code>\n\n<i>💡 <code>clear</code> で消去、/cancel で中止します。</i>`,
    editHeadersPrompt: (replyTo: string, bcc: string) =>
      `↩️ <b>Reply-To と既定 BCC</b> を返信してください:\n<code>Reply-To: ${replyTo || ''}</code>\n<code>BCC: ${bcc || ''}</code>\n\n<i>💡 空欄で消去、複数BCCはカンマ区切り、/cancel で中止。</i>`,
    editSignaturePrompt: (closing: string, signOff: string) =>
      `✍️ <b>結びの言葉と署名者名</b> を返信してください:\n<code>Closing: ${closing || ''}</code>\n<code>Sign-off: ${signOff || ''}</code>\n\n<i>💡 空欄で消去、署名者名が空の場合は表示名を使用します。</i>`,
    bulkPromptTitle: (target: string) => `📝 <b>【 一括テンプレート設定 · ${target} 】</b>`,
    bulkPromptHint: '以下のテンプレートを編集して返信してください（空欄または <code>none</code> で消去、/cancel で中止）:',
    bulkSuccess: (target: string) => `✅ <b>${target}</b> の送信プロフィールを更新しました！`,
    bulkInvalidEmail: (field: string, val: string) => `❌ <b>${field}</b> のメール形式が無効です: <code>${val}</code>`,
    editSuccess: (fieldLabel: string) => `✅ <b>${fieldLabel}</b> を更新しました！`,
    invalidEmailError: '❌ メールアドレスの形式が無効です。もう一度入力してください:',
    togDisplayName: '表示名',
    togSignature: '署名',
    togFooter: 'フッター',
    togGreeting: '挨拶',
    togReplyTo: 'Reply-To',
    togBcc: 'BCC',
    unconfiguredSuffix: '(未設定)',
    alertUnconfigured: (part: string) => `⚠️ このルートには「${part}」が設定されていません。先にプロフィールで設定してください。`,
    alertSessionExpired: '⚠️ この確認カードは期限切れです。最新のウィンドウを使用してください。',
    previewFrom: '送信者名',
    previewReplyTo: 'Reply-To',
    previewBcc: '既定 BCC',
    previewSignature: '署名プレビュー',
    previewGreeting: '挨拶文',
    previewFooter: 'フッタープレビュー',
    replyConfirmTitle: '📨 <b>【 返信の最終確認 】</b>',
  },

  inbox: {
    title: (page) => `📬 <b>【 最近のメール索引 · ${page} ページ 】</b>`,
    filterSummary: (dirLabel, timeLabel, mktLabel, count) =>
      `🔎 <b>表示:</b> ${dirLabel} · ${timeLabel} · ${mktLabel} (計 <b>${count}</b> 件)`,
    dirInbound: '受信のみ',
    dirAll: '送受信',
    dirOutbound: '送信のみ',
    timeAll: '全期間',
    timeToday: '今日',
    time7d: '直近7日',
    time30d: '直近30日',
    mktAll: '宣伝含む',
    mktNonMkt: '宣伝除外',
    mktOnly: '宣伝のみ',
    btnHideMkt: '🚫 宣伝を隠す',
    btnShowMkt: '📢 宣伝も表示',
    btnPageSize: (size) => `📄 ${size}件`,
    btnPrev: '⬅️ 前へ',
    btnNext: '次へ ➡️',
    btnRefresh: '🔄 更新',
    btnExportFiltered: '📦 この条件で出力',
    emptyList: '📭 <i>条件に一致するメールはありません。</i>',
    emptyPreview: '(本文プレビューなし)',
    dbNotReady: '⚠️ <b>D1 未接続:</b> Cloudflare D1 (<code>env.DB</code>) が未設定のため履歴を検索できません。',
    footerTip: 'メールをタップして詳細を表示：',
    toastSentCard: '📨 メール詳細カードを送信しました',
    toastNotFound: '❌ メール記録が見つかりません',
    toastSessionExpired: '⏳ セッション期限切れのため更新中...',
    toastRefreshed: '🔄 最新に更新しました',
    replayArchiveBadge: (timeStr) => `🕰️ <b>アーカイブ:</b> <code>${timeStr}</code>`,
    time90d: '直近90日',
    authAll: '指定なし',
    authVerified: 'SPF+DKIM認証済',
    authUnverified: '未認証',
    btnFilterPanel: '🔍 絞り込み',
    btnClearFilters: '🧹 条件クリア',
    btnBackFilter: '🔙 絞り込みに戻る',
    btnFilterTime: '期間',
    btnFilterRoute: 'ルート',
    btnFilterIntent: '種別',
    btnFilterAttr: '属性/方向',
    btnFilterSender: '送信元',
    btnFilterKeyword: '検索語',
    btnApplyFilters: (count) => `✅ 結果を表示 (${count})`,
    filterPanelTitle: '🔍 <b>メール絞り込み</b>',
    filterMatchedCount: (count) => `📊 <b>該当件数:</b> <b>${count.toLocaleString('en-US')}</b> 件`,
    filterAllRoutes: '全ルート',
    filterAllIntents: '全種別',
    filterUnlimited: '指定なし',
    filterNone: 'なし',
    badgeAll: '全て',
    badgeSet: '設定済',
    badgeUnlimited: '不問',
    badgeNone: 'なし',
    labelTime: '期間',
    labelDirection: '送受信',
    labelRoutes: '受信ルート',
    labelSender: '送信元/ドメイン',
    labelIntents: 'メール種別',
    labelAttributes: '宣伝/認証',
    labelKeyword: 'キーワード',
    subMenuTimePrompt: '📅 <b>【 期間を選択 】</b>\n━━━━━━━━━━━━━━━━━━\n期間プリセットまたはUTC日付範囲を指定してください：',
    subMenuRoutePrompt: '🔀 <b>【 受信ルートで絞り込み (複数可) 】</b>\n━━━━━━━━━━━━━━━━━━\nルートを選択するかメールアドレスを入力してください：',
    subMenuSenderPrompt: '👤 <b>【 送信元で絞り込み (複数可) 】</b>\n━━━━━━━━━━━━━━━━━━\n🕒 最近の受信 / 🔥 頻出の送信元（タップで選択、または手入力）：',
    subMenuIntentPrompt: '🏷️ <b>【 メール種別で絞り込み (複数可) 】</b>\n━━━━━━━━━━━━━━━━━━\n表示するメール種別を選択してください（未選択＝全て）：',
    btnManualSenderInput: '✏️ メール/@ドメイン手入力',
    btnClearSender: '🧹 送信元クリア',
    noSenderSuggestions: '送信元履歴がありません。下のボタンから直接入力できます。',
    subMenuAttrPrompt: '🛡️ <b>【 属性・認証・送受信方向 】</b>\n━━━━━━━━━━━━━━━━━━\nボタンをタップして条件を切り替えます：',
    inputPromptDate: '📅 <b>【 カスタム期間 (UTC) 】</b>\n━━━━━━━━━━━━━━━━━━\n例: <code>2026-11-01 ~ 2026-12-09</code> または <code>2026-12-01</code>\n<code>clear</code> で解除、<code>/cancel</code> で中止。',
    inputPromptSender: '👤 <b>【 送信元 / ドメイン指定 】</b>\n━━━━━━━━━━━━━━━━━━\n例: <code>@github.com</code> や <code>billing@stripe.com</code>（カンマ区切り可）\n<code>clear</code> で解除、<code>/cancel</code> で中止。',
    inputPromptKeyword: '🔍 <b>【 キーワード検索 】</b>\n━━━━━━━━━━━━━━━━━━\n件名・本文・AI要約から検索する語句を送信してください：\n<code>clear</code> で解除、<code>/cancel</code> で中止。',
    inputPromptRoute: '🔀 <b>【 ルートまたは受信アドレス入力 】</b>\n━━━━━━━━━━━━━━━━━━\n例: <code>support, billing</code> または <code>vip@example.com</code>\n<code>clear</code> で解除、<code>/cancel</code> で中止。',
    btnCancelInput: '❌ 入力をキャンセル',
    toastFiltersCleared: '🧹 フィルタをすべて解除しました',
    btnViewInbox: '📬 最近のメール',
  },

  attachments: {
    unsupportedType: (ext: string) =>
      `未対応のファイル形式 (.${ext || '拡張子なし'})。画像・PDF・TXT/MD/CSV/JSON・ZIP・Office文書に対応`,
    fileTooLarge: (sizeMb: string, maxMb: number) =>
      `ファイルが大きすぎます (${sizeMb}MB)。上限は ${maxMb}MB です`,
    magicMismatchPhoto: '画像データの検証に失敗しました',
    magicMismatchExt: (ext: string) => `ファイル内容が拡張子 .${ext} と一致しません`,
    telegramTooBig: 'Telegram Bot の 20MB ダウンロード上限を超えています',
    telegramFetchFailed: 'Telegram からファイルを取得できませんでした。再送してください',
    exceedsLimit: (limitMb: string) => `ファイルが ${limitMb}MB の上限を超えています`,
    downloadFailed: 'ファイルのダウンロードに失敗しました。再送してください',
    emptyFile: 'ファイルが空です',
    downloadTimeout: 'ダウンロードがタイムアウトしたか通信エラーが発生しました',
    dbNotBound: '❌ D1 データベース未接続のため添付ファイルを一時保存できません。',
    outboundDisabled: '送信添付ファイル機能は管理者により無効化されています',
    tooManyAttachments: (max: number) => `❌ 添付ファイルは最大 ${max} 件です。送信またはクリアしてください。`,
    retryOrCancel: '再送するか、キャンセルを押してください。',
    clearedPrompt: '🗑 添付ファイルをクリアしました。本文またはファイルを再送してください。',
    emptyBodyAndAttachments: '❌ 本文と添付ファイルがどちらも空です。もう一度返信を押してください。',
    inboundPhotoLabel: '添付画像',
    inboundDocLabel: 'メール添付',
    inboundEmailSubjectLabel: '対象メール:',
    inboundAlbumHeader: (count: number) => `🖼️ <b>メール画像添付 (${count} 件)</b>`,
    inboundPushReport: (delivered: number, total: number, skipped: number) =>
      `📎 添付ファイル送信: ${delivered}/${total}${skipped > 0 ? `（${skipped} 件は容量/上限超過のためスキップ。完全版はバックアップメールへ転送済み）` : ''}`,
    archiveTag: '[添付]',
  },

  common: {
    kvNotReady: '⚠️ KV データベースが未接続です',
    sessionExpired: '❌ セッションが期限切れです',
    contextExpired: '❌ メールコンテキストが期限切れまたは見つかりません',
    sendingEmail: '🚀 メールを送信しています...',
    resendNotSet: '⚠️ Resend API Key が未設定です',
    aiNotConfigured: '⚠️ AI モデルまたは API Key が未設定です',
    btnRetry: '🔁 再試行',
    btnRetrySend: '🔁 再送信',
    btnResendCompose: '✉️ やり直す',
    btnBindResendKey: '🔑 Resend Key 設定',
    btnNewEmail: '✉️ 新規メール作成',
    btnClearAttachments: '🗑 添付クリア',
    toastAttachmentsCleared: '🗑 添付ファイルをクリアしました',
    unknownError: '不明なエラー',
    noSubject: '(件名なし)',
    noBody: '(本文なし)',
    idleTextPrompt: '💡 <b>ヒント:</b> 進行中のメール作成や設定セッションがありません（期限切れまたは完了済み）。\n\n新規メールを作成するには下のボタンを押すか <code>/send</code> を送信してください：',
    attachmentFailedTitle: '❌ <b>添付ファイル処理エラー</b>',
    defaultForwardTarget: '既定の転送先',
    routeNotFoundToast: '❌ ルートが見つかりません',
  },

  emailActions: {
    btnAiSummary: '🤖 AI 要約',
    btnAiTranslate: '🌐 AI 翻訳',
    btnCopyBody: '📋 本文コピー',
    toastCachedSummary: '⚡ キャッシュ済み要約を読み込みました',
    toastSummarizing: '🤖 AI が要約を生成中、しばらくお待ちください...',
    cacheSummaryProvider: 'AI要約 (キャッシュ)',
    toastCachedTranslation: '⚡ キャッシュ済み翻訳を読み込みました',
    toastTranslating: '🌐 AI が翻訳中、しばらくお待ちください...',
    cacheTranslationProvider: 'AI翻訳 (キャッシュ)',
    summaryCardTitle: '🤖 <b>【 AI スマート要約 】</b>',
    summaryCardFooter: (provider: string) => `⚡ <i>${provider} により要約</i>`,
    summaryFailedCard: (error: string, timeoutSec: number, maxChars: string, maxTokens: number) =>
      `❌ <b>【 AI 要約に失敗しました 】</b>\n━━━━━━━━━━━━━━━━━━\n原因: <code>${error}</code>\n現在の上限: <code>${timeoutSec}秒 / ${maxChars}文字 / ${maxTokens} tokens</code>\n時間を置いて再試行するか、下のボタンで上限を引き上げてください。`,
    translateCardTitle: '🌐 <b>【 メール全文翻訳 】</b>',
    translateCardPagedTitle: (page: number, total: number) => `🌐 <b>【 メール全文翻訳 (${page}/${total}) 】</b>`,
    translateOrigSubject: '📌 <b>原文件名:</b>',
    translateTransSubject: '✨ <b>翻訳件名:</b>',
    translateTruncatedNote: '\n\n...(長文のため残りは分割して送信されました)',
    translateCardFooter: (provider: string) => `⚡ <i>${provider} により自然翻訳</i>`,
    translateFailedCard: (error: string, timeoutSec: number, maxChars: string, maxTokens: number) =>
      `❌ <b>【 AI 翻訳に失敗しました 】</b>\n━━━━━━━━━━━━━━━━━━\n原因: <code>${error}</code>\n現在の上限: <code>${timeoutSec}秒 / ${maxChars}文字 / ${maxTokens} tokens</code>\n時間を置いて再試行するか、下のボタンで上限を引き上げてください。`,
    aiNotConfiguredSummaryCard:
      `⚠️ <b>【 AI モデルまたは API Key 未設定 】</b>\n━━━━━━━━━━━━━━━━━━\nAI 要約を実行できません。\n\n💡 <b>クイック設定:</b>\n1. 無料の Workers AI（キー不要）を有効化\n2. または <code>/start</code> ➔ <b>🤖 AIモデル</b> から DeepSeek / OpenAI / MiniMax キーを設定してください。`,
    aiNotConfiguredTranslateCard:
      `⚠️ <b>【 AI モデルまたは API Key 未設定 】</b>\n━━━━━━━━━━━━━━━━━━\nAI 翻訳を実行できません。\n\n💡 <b>クイック設定:</b>\n1. 無料の Workers AI（キー不要）を有効化\n2. または <code>/start</code> ➔ <b>🤖 AIモデル</b> から DeepSeek / OpenAI / MiniMax キーを設定してください。`,
    toastCopyReady: '📋 下のコードブロックをタップして本文をコピーできます！',
    copyTitle: '📋 <b>【 メール本文コピーボード 】</b>',
    copyHint: '💡 <i>Telegram で下のテキストボックスをタップすると全文をコピーできます：</i>',
    copyTruncatedNote: '\n\n... (長文のため省略されました。全文を見るには【全文表示】をタップしてください)',
    emptyBodyText: '(メール本文なし)',
    toastDeliveringDoc: '🔒 完全版 HTML ドキュメントを安全に送信中...',
    docCaptionTitle: '📄 <b>【 メール完全原文 (E2E セキュア配信) 】</b>',
    docCharCount: (count: number) => `📊 <b>本文文字数:</b> 約 ${count} 文字`,
    docSecurityNote: '🔒 <i>公開 URL を一切生成せず Telegram 経由で直接配信しました。ローカルのオフラインサンドボックスで安全に閲覧できます。</i>',
    fallbackReaderTitle: '📖 <b>【 チャット内メールリーダー (公開ゼロモード) 】</b>',
    fallbackReaderNote: '💡 <i>セキュリティ保護のため公開 Web ビューアは廃止されました。下のボタンでページ送りや本文コピーをご利用ください：</i>',
    btnInChatRead: '📖 チャット内で読む',
    btnInChatReadPage1: '📖 チャット内で読む (1ページ目)',
    btnExtractPlain: '📋 テキスト抽出',
    btnSendFullHtml: '📥 完全版 HTML ファイルを送信',
    toastLoadingPage: (page: number, total: number) => `📄 ${page}/${total} ページを読み込み中...`,
    pageReaderTitle: (page: number, total: number) => `📖 <b>【 チャット内リーダー · ${page}/${total} ページ 】</b>`,
    pageReaderStats: (start: number, end: number, total: number) =>
      `📊 <i>${start} 〜 ${end} 文字目を表示中 (全 ${total} 文字) · 公開アクセスゼロ</i>`,
    btnPrevPage: '⬅️ 前へ',
    btnNextPage: '次へ ➡️',
    webPageTitleSuffix: 'メール原文',
    webPageBanner: '<b>E2E セキュアビュー</b> · 公開アクセスゼロ · オフラインサンドボックス · 外部トラッカーは CSP により遮断',
    webPageToLabel: '宛先',
    webPageAttachmentsTitle: (count: number) => `📎 添付ファイル (${count})`,
    webPageFooter: 'cf-mail2tg-aibot · E2E セキュアビュー · Telegram 直接暗号配信',
    webPageCopyBtn: '全文テキストをコピー',
    webPageCopiedBtn: 'コピー済み ✓',
  },

  aiMenu: {
    title: '🤖 <b>【 AI 判定エンジン 】</b>',
    labelProvider: '現在のプロバイダー',
    labelModel: '実行モデル',
    labelKeyStatus: 'キー状態',
    labelLimits: '上限設定',
    labelFeatures: '特徴',
    keyReady: '🟢 設定済み',
    keyFree: '🟢 キー不要 (無料)',
    keyUnbound: '⚪ 未設定',
    limitsSummary: (sec: number, chars: string, tokens: string) => `${sec}秒 · ${chars}文字 · ${tokens} tokens`,
    menuTip: '💡 <i>下のプロバイダーをタップして即時切替、またはモデル・上限を細かく調整できます：</i>',
    toastSwitchedProvider: (name: string) => `${name} に切り替えました`,
    providerSwitchedSuccess: '✅ <b>プロバイダーを切り替えました！</b>',
    modelMenuTip: '<i>💡 下の推奨モデルをタップして切り替え：</i>',
    toastSwitchedModel: (model: string) => `${model} に切り替えました`,
    modelUpdated: (model: string) => `✅ <b>モデルを更新しました:</b> <code>${model}</code>`,
    modelMenuMoreTip: '<i>💡 他の推奨モデルも選択できます：</i>',
    setAiKeyPrompt: (provider: string) =>
      `🔑 <b>【 API Key の設定 】</b>\n━━━━━━━━━━━━━━━━━━\n現在のプロバイダー: <b>${provider}</b>\n\nAPI Key（例: <code>sk-...</code>）を直接返信してください：\n<i>（注: Workers AI はキー不要で無料利用できます）</i>`,
    toastKeyCleared: 'カスタム API Key を削除しました',
    keyClearedNote: '✅ <b>カスタム API Key を削除し、初期設定に戻しました！</b>',
    keyEmptyError: '❌ キーが空です。有効な API Key を返信してください:',
    keySavedSuccess: (masked: string) =>
      `✅ <b>AI API Key を保存しました！</b>\n━━━━━━━━━━━━━━━━━━\nKVに保存済み、プレビュー: <code>${masked}</code>\n次回から即座に適用されます。`,
    providerFreeReady: '• ステータス: 🟢 無料エッジネイティブ実行可能 (キー不要)',
    providerReplyTip: '💡 <i>数字 <b>1〜9</b> を返信して切り替え、/cancel で終了します。</i>',
    providerActiveMark: ' ✓ [現在]',
    modelRecommendedMark: ' ⭐ [推奨]',
    modelEmptyList: '(プリセットなし。モデル名を直接返信してください)',
    modelReplyTip: (count: number) => `💡 <i><b>1〜${count}</b> またはカスタムモデル名を返信、/cancel で終了。</i>`,
    limitsTitle: '⚙️ <b>【 AI タイムアウト・コンテキスト上限 】</b>',
    limitsTimeoutLabel: 'タイムアウト',
    limitsContextLabel: 'コンテキスト入力上限',
    limitsTokensLabel: '最大出力トークン',
    limitsSourceCustom: 'カスタム',
    limitsSourceEnv: '環境変数',
    limitsSourceDefault: '既定',
    limitsSecUnit: (sec: number) => `${sec} 秒`,
    limitsCharUnit: (chars: string) => `${chars} 文字`,
    limitsTip: '💡 <i>余裕のある既定値（120秒 / 5万文字 / 8,192 tokens）が適用中。個別調整または最大モードへ切替できます：</i>',
    btnTimeout: '⏱️ タイムアウト',
    btnContext: '📏 コンテキスト長',
    btnTokens: '📤 出力トークン',
    btnMaxMode: '🚀 最大モード',
    btnResetDefault: '🔄 既定に戻す',
    btnBackLimits: '🔙 上限設定に戻る',
    timeoutSubTitle: '⏱️ <b>【 AI タイムアウト設定 】</b>',
    contextSubTitle: '📏 <b>【 AI コンテキスト入力上限設定 】</b>',
    tokensSubTitle: '📤 <b>【 AI 最大出力トークン設定 】</b>',
    currentValLabel: '現在値',
    presetOrCustomTip: '💡 <i>下のプリセットを選択するか、カスタム入力を押してください：</i>',
    btnCustomTimeout: '✏️ 秒数を指定 (10〜600秒)',
    btnCustomContext: '✏️ 文字数を指定 (1千〜50万)',
    btnCustomTokens: '✏️ トークン数を指定 (512〜65536)',
    presetTimeoutLabel: (sec: number, isDefault?: boolean, mins?: number) =>
      `${sec} 秒${isDefault ? ' (既定)' : mins ? ` (${mins}分)` : ''}`,
    presetContextLabel: (chars: string, isDefault?: boolean) =>
      `${chars} 文字${isDefault ? ' (既定)' : ''}`,
    presetTokenLabel: (tokens: string, isDefault?: boolean) =>
      isDefault ? `${tokens} (既定)` : `${tokens} tokens`,
    toastSetTimeout: (sec: number) => `タイムアウトを ${sec} 秒に設定しました`,
    toastSetContext: (chars: string) => `コンテキスト上限を ${chars} 文字に設定しました`,
    toastSetTokens: (tokens: string) => `出力上限を ${tokens} tokens に設定しました`,
    toastMaxMode: '🚀 最大モードに切り替えました',
    toastResetDefaults: '🔄 既定の上限に戻しました',
    noticeLimitsUpdated: '✅ <b>AI 上限パラメータを更新し、即時適用しました！</b>',
    noticeMaxMode: '🚀 <b>最大モード（300秒 / 20万文字 / 32,768 tokens）を適用しました！</b>',
    noticeResetDefaults: '🔄 <b>既定の上限（120秒 / 5万文字 / 8,192 tokens）に戻しました！</b>',
    noticeCustomSaved: '✅ <b>カスタム AI 上限を保存し、即時適用しました！</b>',
    customTimeoutPrompt: '⏱️ <b>【 カスタム AI タイムアウト 】</b>\n━━━━━━━━━━━━━━━━━━\n秒数（<code>10</code> 〜 <code>600</code>、例: <code>180</code>）を返信してください：',
    customContextPrompt: '📏 <b>【 カスタム AI コンテキスト上限 】</b>\n━━━━━━━━━━━━━━━━━━\n最大文字数（<code>1000</code> 〜 <code>500000</code>、例: <code>100000</code>）を返信してください：',
    customTokensPrompt: '📤 <b>【 カスタム AI 最大出力トークン 】</b>\n━━━━━━━━━━━━━━━━━━\n最大トークン数（<code>512</code> 〜 <code>65536</code>、例: <code>16384</code>）を返信してください：',
    customTimeoutError: (minSec: number, maxSec: number) => `❌ 入力が無効です。<code>${minSec}</code> 〜 <code>${maxSec}</code> の秒数を入力してください：`,
    customContextError: (min: number, max: number) => `❌ 入力が無効です。<code>${min}</code> 〜 <code>${max}</code> の文字数を入力してください：`,
    customTokensError: (min: number, max: number) => `❌ 入力が無効です。<code>${min}</code> 〜 <code>${max}</code> のトークン数を入力してください：`,
  },

  exportPanel: {
    title: '📦 <b>【 セキュアメールアーカイブ・データエクスポート 】</b>',
    securityNotReadyBanner:
      '🛑 <b>セキュリティロック:</b> <code>TELEGRAM_WEBHOOK_SECRET</code> が未設定のためエクスポートは無効化されています。<code>wrangler secret put TELEGRAM_WEBHOOK_SECRET</code> を設定してください。',
    dbNotReadyBanner: '⚠️ <b>D1 未接続:</b> Cloudflare D1 (<code>env.DB</code>) がバインドされていないためアーカイブを検索できません。',
    dbMigrateHint: '💡 <code>wrangler.jsonc</code> の <code>d1_databases</code> 設定とマイグレーション適用を確認してください。',
    labelPartition: 'パーティション',
    labelTime: '期間',
    labelDirection: '送受信方向',
    labelRoutes: 'ルートフィルタ',
    labelIntents: 'カテゴリ',
    labelAttributes: '属性ステータス',
    labelSender: '送信者/ドメイン',
    labelKeyword: 'キーワード',
    labelFormat: '出力形式',
    labelScope: 'データ粒度',
    matchedSummary: (count: string, size: string) => `📊 <b>一致件数:</b> <b>${count}</b> 件 <i>(推定約 ${size})</i>`,
    securityFooter: '🔒 <i>公開露出ゼロ：暗号化されたプライベートチャット経由で直接送信（15MB自動分割・CSV/Markdown防御付き）。</i>',
    timeAll: '全期間',
    timeToday: '今日',
    time7d: '過去7日',
    time30d: '過去30日',
    time90d: '過去90日',
    dirInbound: '受信のみ',
    dirOutbound: '送信のみ',
    dirAll: 'すべて (受信 + 送信)',
    allRoutes: '全ルート',
    allIntents: '全カテゴリ',
    mktExclude: 'プロモ除外',
    mktOnly: 'プロモのみ',
    mktAll: '指定なし',
    authVerified: 'SPF+DKIM 合格',
    authUnverified: '認証異常',
    authAll: '指定なし',
    fwdForwarded: '転送済み',
    fwdFailed: '転送失敗',
    fwdNone: '転送なし',
    fwdAll: '指定なし',
    unlimited: '指定なし',
    none: 'なし',
    scopeMetadata: '軽量インデックス (メタデータ+AI要約)',
    scopeFull: '完全版 (本文+AI要約)',
    formatAllLabel: '3形式一括',
    badgeItems: (count: number) => `${count}件`,
    badgeAll: 'すべて',
    badgeSet: '設定済',
    badgeMetadata: 'メタのみ',
    badgeFull: '本文あり',
    btnTime: (label: string) => `📅 期間: ${label}`,
    btnRoute: (badge: string) => `🔀 ルート: ${badge}`,
    btnIntent: (badge: string) => `🏷️ 分類: ${badge}`,
    btnAttr: '🛡️ 属性・方向',
    btnSender: (badge: string) => `👤 送信者: ${badge}`,
    btnKeyword: (badge: string) => `🔍 キーワード: ${badge}`,
    btnFormat: (label: string) => `📄 形式: ${label}`,
    btnScope: (badge: string) => `📐 粒度: ${badge}`,
    btnRunFiltered: (count: number) => `🚀 絞り込みエクスポート (${count})`,
    btnAllConfirm: '⚡ 全件エクスポート',
    btnReset: '🔄 条件リセット',
    btnBackPanel: '🔙 エクスポートパネルへ戻る',
    btnTimeAll: '♾️ 全期間',
    btnTimeToday: '📆 今日 (UTC)',
    btnTime7d: '🕒 過去7日',
    btnTime30d: '🗓️ 過去30日',
    btnTime90d: '📚 過去90日',
    btnTimeCustom: '✏️ カスタム日付範囲',
    btnManualRoute: '✏️ ルート/メール手入力',
    btnClearRoute: '🧹 ルート解除',
    btnClearIntent: '🧹 分類解除',
    attrMktExclude: '🚫 プロモ除外',
    attrMktOnly: '📢 プロモのみ',
    attrMktAll: '♾️ プロモ: 指定なし',
    attrAuthVerified: '🛡️ SPF+DKIM 合格のみ',
    attrAuthUnverified: '⚠️ 認証異常のみ',
    attrAuthAll: '♾️ 認証: 指定なし',
    attrFwdForwarded: '✅ 転送成功のみ',
    attrFwdFailed: '❌ 転送失敗のみ',
    attrFwdNone: '⚪ 未転送のみ',
    attrFwdAll: '♾️ 転送: 指定なし',
    attrDirInbound: '📥 受信のみ',
    attrDirOutbound: '📤 送信のみ',
    attrDirAll: '♾️ 方向: すべて',
    btnFmtAll: '📦 3形式すべて',
    btnAllCsv: '📊 全件 CSV',
    btnAllJson: '🧬 全件 JSON',
    btnAllMd: '📝 全件 Markdown',
    btnAllThree: '📦 全件 3形式',
    btnCancelBack: '❌ キャンセル',
    btnResumeExport: '▶️ 残りを続行',
    btnReturnPanel: '📦 パネルに戻る',
    btnCancelInput: '❌ 入力キャンセル',
    errDateFormat: '日付形式が無効です。<code>YYYY-MM-DD</code> または <code>YYYY-MM-DD ~ YYYY-MM-DD</code> を入力してください。',
    errCalendarDate: '無効なカレンダー日付です。月と日を確認してください。',
    errDateOrder: '開始日は終了日より後にできません。',
    errSecurityBlocked: '🛑 <b>エクスポート拒否:</b> <code>TELEGRAM_WEBHOOK_SECRET</code> が未設定です。',
    errDbNotReady: '⚠️ <b>エクスポート不可:</b> Cloudflare D1 (<code>env.DB</code>) が未接続です。',
    errLocked: (sec: number) => `⏳ 別のエクスポートが実行中です。約 ${sec} 秒後に再試行してください。`,
    errCooldown: (sec: number) => `🕒 クールダウン中です。${sec} 秒後に再試行してください。`,
    docTitle: (part: number) => `📦 <b>セキュアメールエクスポート</b> (Part ${part})`,
    docMeta: (fmt: string, count: number, size: string) => `• 形式: <code>${fmt}</code> | 件数: <b>${count}</b> | サイズ: <code>${size}</code>`,
    docFilter: (summary: string) => `• フィルタ: <i>${summary}</i>`,
    emptyMatched: '📭 <b>条件に一致するメールはありません。</b>条件を変更してお試しください。',
    receiptTitle: (icon: string) => `${icon} <b>【 エクスポート監査レポート 】</b>`,
    receiptCount: (count: number) => `• <b>エクスポート件数:</b> <b>${count}</b> 件`,
    receiptFiles: (files: number, parts: number) => `• <b>生成ファイル数:</b> <code>${files}</code> 件 (${parts} パート)`,
    receiptFilter: (summary: string) => `• <b>条件:</b> <i>${summary}</i>`,
    receiptElapsed: (ms: number) => `• <b>所要時間:</b> <code>${ms} ms</code>`,
    receiptWarn: (failures: number) => `• <b>⚠️ 警告:</b> <code>${failures}</code> パートの送信に失敗しました。条件を絞って再試行してください。`,
    receiptSafe: '• <b>セキュリティ:</b> <i>すべてのファイルをプライベートチャットへ直接暗号送信しました。</i>',
    receiptResumeTip: '⏭️ <i>1回の上限に達しました。下のボタンから残りのエクスポートを再開できます。</i>',
    quickUsageHint: '💡 <b>クイックエクスポート:</b> <code>/export [all|today|7d|30d|90d] [csv|json|md|all]</code>\n例: <code>/export 7d json</code>、または下のパネルから選択：',
    quickStarting: (timeArg: string, fmtArg: string) => `⏳ (<code>${timeArg} / ${fmtArg}</code>) のエクスポートを作成中...`,
    toastSecurityLocked: '🛑 Webhook Secret 未設定のためロック中',
    toastReset: 'すべてのフィルタをリセットしました',
    toastScopeMetadata: 'メタデータのみ出力に切り替えました',
    toastScopeFull: '全文出力に切り替えました',
    subMenuTimePrompt: '📅 <b>【 エクスポート期間を選択 】</b>\n━━━━━━━━━━━━━━━━━━\n期間プリセットまたはカスタム UTC 日付を選択してください：',
    toastInvalidTime: '無効な期間オプション',
    toastTimeUpdated: '期間を更新しました',
    subMenuRoutePrompt: '🔀 <b>【 ルート / 受信先フィルタ (複数選択可) 】</b>\n━━━━━━━━━━━━━━━━━━\n接頭辞をタップするか、完全なメールアドレスを入力してください：',
    toastRouteCleared: 'ルートフィルタを解除しました',
    subMenuIntentPrompt: '🏷️ <b>【 AI カテゴリフィルタ (複数選択可) 】</b>\n━━━━━━━━━━━━━━━━━━\n含めるカテゴリを選択してください（未選択=すべて）：',
    toastInvalidIntent: '無効なカテゴリ',
    toastIntentCleared: 'カテゴリフィルタを解除しました',
    subMenuAttrPrompt: '🛡️ <b>【 属性・認証・送受信方向フィルタ 】</b>\n━━━━━━━━━━━━━━━━━━\n下のボタンをタップして条件を切り替えてください：',
    subMenuFmtPrompt: '📄 <b>【 エクスポート形式を選択 】</b>\n━━━━━━━━━━━━━━━━━━\nCSV / JSON / Markdown 個別または3形式一括を選択できます：',
    toastInvalidFmt: '無効な形式',
    toastFmtSelected: (fmt: string) => `形式を選択: ${fmt}`,
    toastKvSessionNeeded: '⚠️ KV セッションが必要です',
    inputPromptDate: '📅 <b>【 カスタム UTC 日付範囲を入力 】</b>\n━━━━━━━━━━━━━━━━━━\n例：\n• <code>2026-11-01 ~ 2026-12-09</code>\n• <code>2026-12-01</code> <i>(単日)</i>\n<code>clear</code> で解除、<code>/cancel</code> で中止。',
    inputPromptSender: '👤 <b>【 送信者 / ドメインフィルタ入力 】</b>\n━━━━━━━━━━━━━━━━━━\nメール、ドメイン、または <code>@domain</code>（カンマ区切り可）を入力：\n• <code>@github.com</code>\n<code>clear</code> で解除、<code>/cancel</code> で中止。',
    inputPromptKeyword: '🔍 <b>【 件名 / 本文 / 要約キーワード入力 】</b>\n━━━━━━━━━━━━━━━━━━\n検索したいキーワードを入力してください：\n<code>clear</code> で解除、<code>/cancel</code> で中止。',
    inputPromptRoute: '🔀 <b>【 ルート接頭辞または受信メールアドレス入力 】</b>\n━━━━━━━━━━━━━━━━━━\nカンマ区切りで複数指定可：\n• <code>support, billing</code>\n<code>clear</code> で解除、<code>/cancel</code> で中止。',
    allConfirmPrompt: (count: string, size: string) =>
      `⚡ <b>【 全件エクスポートの確認 】</b>\n━━━━━━━━━━━━━━━━━━\nアーカイブ内の<b>全メール</b>（現在 <b>${count}</b> 件、約 <code>${size}</code>）をエクスポートします。\n\n出力形式を選択してください：`,
    toastStartingAll: '⚡ 全件エクスポートを開始中...',
    toastStartingRun: '🚀 検索してファイルを作成中...',
    toastKvUnavailable: '⚠️ KV が利用できません',
    toastResumeExpired: '❌ 再開カーソルが期限切れです。最初からやり直してください',
    toastResuming: '▶️ 残りのエクスポートを再開中...',
    toastResumeReadError: '❌ 再開カーソルの読み込みに失敗しました',
  },

  sources: {
    kvOverride: '(動的KV優先)',
    envDefault: '(環境変数初期値)',
  },
};
