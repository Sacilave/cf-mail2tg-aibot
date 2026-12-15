/**
 * =============================================================================
 * Module: src/i18n/types.ts
 * Description: Strong type definitions and schemas for internationalization.
 * Supports 10 mainstream languages: zh-CN, en-US, zh-TW, ja-JP, ko-KR, pt-BR, ru-RU, es-ES, fr-FR, de-DE.
 * =============================================================================
 */

export type SupportedLang =
  | 'zh-CN'
  | 'en-US'
  | 'zh-TW'
  | 'ja-JP'
  | 'ko-KR'
  | 'pt-BR'
  | 'ru-RU'
  | 'es-ES'
  | 'fr-FR'
  | 'de-DE';

export interface LanguageMeta {
  code: SupportedLang;
  name: string;
  nativeName: string;
  flag: string;
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  { code: 'zh-CN', name: 'Simplified Chinese', nativeName: '简体中文', flag: '🇨🇳' },
  { code: 'en-US', name: 'English', nativeName: 'English', flag: '🇺🇸' },
  { code: 'zh-TW', name: 'Traditional Chinese', nativeName: '繁體中文', flag: '🇭🇰' },
  { code: 'ja-JP', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵' },
  { code: 'ko-KR', name: 'Korean', nativeName: '한국어', flag: '🇰🇷' },
  { code: 'pt-BR', name: 'Portuguese', nativeName: 'Português', flag: '🇧🇷' },
  { code: 'ru-RU', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺' },
  { code: 'es-ES', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
  { code: 'fr-FR', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
  { code: 'de-DE', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
];

export interface TranslationDict {
  langCode: SupportedLang;
  langName: string;
  flag: string;

  // Bot Menu Commands description
  commandDesc: {
    start: string;
    menu: string;
    settings?: string;
    send: string;
    recent?: string;
    status: string;
    config?: string;
    guide: string;
    setup: string;
    lang: string;
    provider: string;
    model: string;
    routes: string;
    keywords: string;
    addkeywords: string;
    resetkeywords: string;
    add: string;
    del: string;
    setkey: string;
    resetkey: string;
    cancel: string;
    export: string;
    help: string;
  };

  // Interactive Dashboard & Button Menus
  dashboard: {
    title: string;
    aiTitle?: string;
    desc: string;
    btnAi: string;
    btnRoutes: string;
    btnKeywords: string;
    btnForward: string;
    btnLang: string;
    btnRefresh: string;
    btnBackMain: string;
    btnBackAi: string;
    btnBackRoutes: string;
    btnManageModels: string;
    btnAiLimits?: string;
    btnSetKey: string;
    btnSetAiKey?: string;
    btnResetAiKey?: string;
    btnAddRoute: string;
    btnTags?: string;
    btnAddKw?: string;
    btnSetForward?: string;
    btnResetForward?: string;
    btnSetup: string;
    btnExport?: string;
    btnInbox?: string;
    btnNewEmail?: string;
    btnMoreSettings: string;
    moreSettingsTitle: string;
    moreSettingsDesc: string;
    btnKeyboardOn: string;
    btnKeyboardOff: string;
    toastKeyboardShown: string;
    toastKeyboardHidden: string;
    btnSendMode: string;
    sendModeTitle: string;
    sendModeDesc: (currentLabel: string, reminderSec: number, countdownSec: number) => string;
    sendModeManualLabel: (reminderSec: number) => string;
    sendModeAutoLabel: (countdownSec: number) => string;
    btnSendModeManual: string;
    btnSendModeAuto: (countdownSec: number) => string;
    btnBackMore: string;
    toastSendModeManual: (reminderSec: number) => string;
    toastSendModeAuto: (countdownSec: number) => string;
    btnCancel: string;
    routesTitle: string;
    routesSelectTagPrompt: string;
    routesInputPrefixPrompt: (tag: string) => string;
    routesAddSuccess: (prefix: string, tag: string, forward: string) => string;
    routesDeletedSuccess: (prefix: string) => string;
    routesCustomHeader?: string;
    routesBaselineHeader?: string;
    routesBaselineLines?: string[];
    routesTip?: string;
    routesDefaultTarget?: string;
    routesAddStep1Title?: string;
    routesAddStep2Title?: string;
    routesTagSelectedToast?: (tag: string) => string;
    tagsTitle?: string;
    tagsPrompt?: string;
    tagsEmpty?: string;
    tagsDefaultBaseline?: string;
    tagsTip?: string;
    tagsAddSuccess?: (tag: string) => string;
    tagsDeleteSuccess?: (tag: string) => string;
    tagsDeleteToast?: (tag: string) => string;
    tagsAddPrompt?: string;
    tagsInvalid?: string;
    btnAddCustomTag?: string;
    btnAddNewTag?: string;
    btnDeleteItem?: (label: string) => string;
    kwTitle: string;
    kwPreviewHeader?: string;
    kwAddTip?: string;
    kwFullViewTitle?: (count: number) => string;
    kwResetToast?: string;
    kwResetSuccess?: string;
    kwAddPrompt?: string;
    btnViewAllKw?: string;
    btnResetDefaultKw?: string;
    fwdTitle: string;
    fwdTargetLabel?: string;
    fwdPureTg?: string;
    fwdAliasLabel?: string;
    fwdAliasOn?: string;
    fwdAliasOff?: string;
    fwdTip?: string;
    btnToggleAliasOn?: string;
    btnToggleAliasOff?: string;
    fwdAliasOnToast?: string;
    fwdAliasOffToast?: string;
    fwdSetPrompt?: string;
    fwdSetSuccess?: (email: string) => string;
    fwdResetToast?: string;
    fwdResetDone?: string;
    toastUpdated: string;
    toastCancelled: string;
    statusEngineLabel?: string;
    statusKeyLabel?: string;
    statusKeyReady?: string;
    statusKeyNone?: string;
    statusForwardLabel?: string;
    statusForwardNone?: string;
    statusAliasLabel?: string;
    statusAliasOn?: string;
    statusAliasOff?: string;
    statusRulesLabel?: string;
    statusRulesUnit?: string;
    statusKeywordsLabel?: string;
    statusKeywordsUnit?: string;
    statusLangLabel?: string;
    tipTapButtons?: string;
  };

  // Persistent bottom reply keyboard labels
  replyKeyboard: {
    send: string;
    recent: string;
    menu: string;
    status: string;
    routes: string;
    more: string;
  };

  // /lang command
  langCommand: {
    selectPrompt: string;
    currentLang: (name: string) => string;
    successAlert: (name: string) => string;
    successCard: (name: string) => string;
    invalidArg: string;
  };

  // /provider command
  providerCommand: {
    title: string;
    current: (provider: string, model: string) => string;
    prompt: string;
    success: (provider: string, model: string, note: string) => string;
    invalidOption: string;
    kvError: string;
    tipSetKey: string;
  };

  // /model command
  modelCommand: {
    title: (provider: string) => string;
    current: (model: string) => string;
    prompt: string;
    success: (model: string) => string;
    invalidOption: string;
    kvError: string;
  };

  // /start command
  startCommand: {
    title: string;
    subtitle: string;
    statusSectionTitle: string;
    statusRunningLabel: string;
    statusRunningValue: string;
    statusEngineLabel: string;
    statusForwardLabel: string;
    statusNoForward: string;
    statusAliasOn: string;
    statusAliasOff: string;
    statusDefenseLabel: string;
    statusDefenseValue: string;
    guideTip: string;
    btnOpenMenu: string;
    btnGuide: string;
  };

  // Usage Guide Card
  usageGuide: {
    title: string;
    subtitle: string;
    principlesTitle: string;
    principlesContent: string;
    tagsTitle: string;
    tagsContent: string;
    antiSpamTitle: string;
    antiSpamContent: string;
    routesTitle: string;
    routesContent: string;
    commandsTitle: string;
    commandsContent: string;
    footerTip: string;
    btnBackStart: string;
    btnBackDashboard: string;
    btnViewDocs?: string;
    hubTitle?: string;
    hubSubtitle?: string;
    btnTour?: string;
    btnCatRead?: string;
    btnCatSend?: string;
    btnCatRoutes?: string;
    btnCatSpam?: string;
    btnCatAi?: string;
    btnCatAll?: string;
    btnBackGuide?: string;
    btnPrevStep?: string;
    btnNextStep?: string;
    btnTrySend?: string;
    catRead?: string;
    catSend?: string;
    catRoutes?: string;
    catSpam?: string;
    catAi?: string;
    catAll?: string;
    tour1?: string;
    tour2?: string;
    tour3?: string;
    tour4?: string;
  };

  // /help or /menu command
  helpCommand: {
    title: string;
    menuHint: string;
    keysSectionTitle: string;
    settingsDesc?: string;
    configDesc: string;
    providerDesc?: string;
    modelDesc?: string;
    setkeyAiDesc?: string;
    setkeyMinimaxDesc: string;
    setkeyForwardDesc: string;
    resetkeyDesc: string;
    keywordsSectionTitle: string;
    keywordsDesc: string;
    addkeywordsDesc: string;
    resetkeywordsDesc: string;
    routesSectionTitle: string;
    routesDesc: string;
    addDesc: string;
    delDesc: string;
    langSectionTitle: string;
    langDesc: string;
    setupSectionTitle: string;
    setupDesc: string;
    cancelDesc: string;
    footerTip: string;
  };

  // /config command
  configCommand: {
    title: string;
    llmTitle: string;
    llmProvider?: (provider: string) => string;
    llmReady: (source: string) => string;
    llmNotConfigured: string;
    llmMaskedKey: (key: string) => string;
    llmModel: (model: string) => string;
    forwardTitle: string;
    forwardTarget: (target: string, source: string) => string;
    forwardNotConfigured: string;
    forwardAliasesActive: string;
    forwardAliasesDisabled: string;
    kvTitle: string;
    kvConnected: string;
    kvNotConnected: string;
    kvKeywordsCount: (count: number) => string;
    kvCustomRulesCount: (count: number) => string;
    securityTitle: string;
    securityBlockAll: string;
    securityHighRiskOnly: string;
    securityMaxCap: (size: string) => string;
    securityMarketingPolicy: (policy: string) => string;
    systemLangTitle: string;
    systemLangDesc: (name: string, source: string) => string;
    shortcutsTitle: string;
    shortcutProvider?: string;
    shortcutModel?: string;
    shortcutSetkeyAi?: string;
    shortcutSetkeyMinimax: string;
    shortcutSetkeyForward: string;
    shortcutSetkeyResend?: string;
    shortcutResetkeyMinimax: string;
    shortcutResetkeyForward: string;
    shortcutResetkeyResend?: string;
    shortcutLang: string;
    llmFreeReady?: string;
    resendTitle?: string;
    resendReady?: (maskedKey: string, source: string) => string;
    resendNotBound?: string;
  };

  // /setkey command
  setkeyCommand: {
    helpTitle: string;
    helpUsage: string;
    helpAi?: string;
    helpResend?: string;
    helpMinimax: string;
    helpForward: string;
    helpTip: string;
    kvError: string;
    successAi?: (maskedKey: string) => string;
    successResend?: (maskedKey: string) => string;
    resendKeyEmpty?: string;
    successMinimax: (maskedKey: string) => string;
    successForward: (email: string) => string;
    invalidForwardEmail?: (input: string) => string;
    unsupportedType: (type: string) => string;
  };

  // /resetkey command
  resetkeyCommand: {
    helpTitle: string;
    helpUsage: string;
    helpDesc: string;
    kvError: string;
    successReset: (subType: string) => string;
  };

  // /keywords & /setkeywords & /addkeywords & /resetkeywords commands
  keywordsCommand: {
    title: string;
    countDesc: (count: number) => string;
    instructions: string;
    emptyError: string;
    kvError: string;
    successUpdate: (count: number, preview: string, moreCount: string) => string;
    moreItemsCount?: (count: number) => string;
    updateError: string;
    addHelpTitle: string;
    addHelpUsage: string;
    addHelpDesc: string;
    successAppend: (addedCount: number, totalCount: number, preview: string) => string;
    appendError: string;
    resetSuccess: (count: number) => string;
  };

  // /whitelist & /setwhitelist & /addwhitelist & /resetwhitelist commands
  whitelistCommand?: {
    title: string;
    countDesc: (count: number) => string;
    instructions: string;
    emptyError: string;
    kvError: string;
    successUpdate: (count: number, preview: string, moreCount: string) => string;
    moreItemsCount?: (count: number) => string;
    updateError: string;
    addHelpTitle: string;
    addHelpUsage: string;
    addHelpDesc: string;
    successAppend: (addedCount: number, totalCount: number, preview: string) => string;
    appendError: string;
    resetSuccess: (count: number) => string;
  };

  // /routes, /add, /del commands
  routesCommand: {
    title: string;
    presetBaselineTitle: string;
    fallbackGeneric: string;
    customRulesTitle: string;
    noCustomRules: string;
    addHelpTitle: string;
    addHelpUsage: string;
    addMissingPrefix: string;
    addInvalidTag: (allowed: string, input: string) => string;
    addInvalidPrefix: (prefix: string) => string;
    addSuccess: (prefix: string, tag: string, forward: string) => string;
    delHelpTitle: string;
    delHelpUsage: string;
    delNotFound: (prefix: string) => string;
    delConfirmPrompt: (prefix: string, tag: string, forward: string) => string;
    delBtnConfirm: string;
    delBtnCancel: string;
    delAlertDeleted: string;
    delAlertNotFound: string;
    delSuccessText: (prefix: string) => string;
    delNotFoundText: (prefix: string) => string;
    delAlertCancelled: string;
    delCancelledText: (prefix: string) => string;
  };

  // /setup & /cancel wizard commands
  setupCommand: {
    startWizardText: string;
    cancelSuccess: string;
    skipStep1Text: string;
    formatErrorStep1: (input: string) => string;
    successStep1Text: (email: string) => string;
    step2Card: string;
    skipStep2Text: (fwdText: string, mmxText: string) => string;
    keyEmptyError: string;
    successStep2Text: (maskedKey: string, fwdText: string) => string;
    kvRequiredError: string;
    notConfiguredPureTg: string;
    notConfiguredRegexFallback: string;
    readyWithMask: (masked: string) => string;
    btnWorkersAiFree?: string;
    btnSkipStep?: string;
    step2FreeCompleteText?: (providerName: string, model: string, fwdText: string) => string;
    step3KeyPrompt?: (providerName: string, model: string) => string;
    successStep3Text?: (providerName: string, model: string, maskedKey: string, fwdText: string) => string;
    step2InvalidProvider?: string;
    freeNoKeyStatus?: string;
  };

  // Inbound Email Card Push
  emailCard: {
    intentTags: Record<string, string>;
    personaTags: Record<string, string>;
    newEmailTitle: (intentTag: string, targetName: string) => string;
    verificationCode: string;
    copyHint: string;
    businessType: string;
    recipientDomain: string;
    targetEmail: string;
    senderFrom: string;
    authSPFDKIMPass: string;
    authSPFOnly: string;
    authDKIMOnly: string;
    authFailed: string;
    authUnknown: string;
    aiRfcUnsubShortCircuit: string;
    aiWhitelistShortCircuit?: string;
    aiKeywordShortCircuit: (keyword: string) => string;
    aiMarketing: string;
    aiVerification: string;
    aiSecurity: string;
    aiBilling: string;
    aiNotification: string;
    aiWork?: string;
    aiDaily?: string;
    aiImportant: string;
    aiErrorFallback: (detail: string) => string;
    aiRegexVerification: string;
    subjectLabel: string;
    noSubject: string;
    unknownSender: string;
    attachmentsLabel: string;
    attachmentsSynced: string;
    attachmentsUnit: (count: number) => string;
    unnamedAttachment: string;
    snippetLabel: string;
    noTextContent: string;
    snippetFolded: (max: number) => string;
    backupStatusLabel: string;
    backupSynced: (base: string, alias?: string) => string;
    backupFailed: (error: string) => string;
    backupPureTG: string;
    replyContactLabel: string;
    btnReply?: string;
    btnViewFull?: string;
    btnLocateKeywords?: string;
    locateTitle?: string;
    locateTip?: string;
    locateExactLabel?: string;
    locateFallbackLabel?: string;
    btnOpenGmailSearch?: string;
  };

  // Security & Circuit Breaker Alerts
  securityAlerts: {
    reasonLabel: string;
    actionLabel: string;
    triggerLabel: string;
    defenseStatusLabel: string;
    sizeCapTitle: string;
    sizeCapReason: (size: string, cap: string) => string;
    sizeCapAction: string;
    sizeCapTip: string;
    attachmentTitle: string;
    attachmentReason: string;
    attachmentDetected: string;
    attachmentAction: string;
    rateLimitTitle: string;
    rateLimitHighFreqSender: string;
    rateLimitReason: string;
    rateLimitStatusForwarded: (base: string, alias?: string) => string;
    rateLimitStatusFailed: (error: string) => string;
    rateLimitStatusPureTG: string;
    rateLimitTip: string;
  };

  replyCard?: {
    promptTitle?: string;
    successTitle?: string;
    errorTitle?: string;
    labelFrom?: string;
    labelTo?: string;
    labelSubject?: string;
    labelCert?: string;
    labelSummary?: string;
    inputPrompt?: string;
    cancelTip?: string;
    footerNote?: string;
    toastActivated?: string;
    emptyBodyError?: string;
    noKeySessionTerminated?: string;
    noKeyCard?: string;
    replyFailedCard?: (error: string) => string;
    sessionExpiredToast?: string;
  };

  composeCard?: {
    selectSenderTitle?: string;
    selectSenderPrompt?: string;
    selectSenderTip?: string;
    stepToTitle?: string;
    stepToPrompt?: string;
    stepToSuggestPrompt?: string;
    recipientTagWhitelist?: string;
    recipientTagOutbound?: string;
    recipientTagInbound?: string;
    btnWhitelistContacts?: (count: number) => string;
    btnRecentContacts?: (count: number) => string;
    btnBackSuggested?: string;
    btnPagePrev?: string;
    btnPageNext?: string;
    toViewWhitelistHeader?: (count: number, page: number, totalPages: number) => string;
    toViewRecentHeader?: (count: number, page: number, totalPages: number) => string;
    toViewEmptyWhitelist?: string;
    toViewEmptyRecent?: string;
    stepSubjectTitle?: string;
    stepSubjectPrompt?: string;
    stepBodyTitle?: string;
    stepBodyPrompt?: string;
    confirmTitle?: string;
    confirmPrompt?: string;
    confirmCountdownPrompt?: (seconds: number) => string;
    confirmCountdownPausedPrompt?: string;
    btnPauseAutoSend?: string;
    toastAutoSendPaused?: string;
    unconfirmedReminderCard?: (to: string, subject: string, seconds: number) => string;
    successTitle?: string;
    errorTitle?: string;
    btnConfirmSend?: string;
    btnCancel?: string;
    btnCustomPrefix?: string;
    customPrefixTitle?: string;
    customPrefixPrompt?: string;
    customPrefixDomainLabel?: (domain: string) => string;
    customPrefixBody?: (domain: string) => string;
    invalidEmailAlert?: string;
    invalidPrefixAlert?: string;
    noApiKeyAlert?: string;
    noKeyCard?: string;
    senderPickedToast?: (sender: string) => string;
    recipientPickedToast?: (recipient: string) => string;
    sessionExpiredToast?: string;
    invalidRecipientToast?: string;
    sameAddressToast?: string;
    emptyBodyPrompt?: string;
    attachmentSummaryLine?: (count: number, names: string, size: string) => string;
    bodyPreviewLabel?: string;
    summaryLabel?: string;
    errorDetailLabel?: string;
    resendErrorTip?: string;
    resendSetKeyPrompt?: string;
    resendKeyEmptyError?: string;
    resendKeyBound?: (maskedKey: string) => string;
    resendSetCmdHelp?: string;
    resendSetCmdSuccess?: (maskedKey: string) => string;
  };

  senderProfile?: {
    btnManageProfiles: string;
    menuTitle: string;
    menuDesc: string;
    menuNotConfigured?: string;
    menuCustomConfigured?: string;
    menuInheritDefault?: string;
    statusLabel?: string;
    btnGlobalDefault: string;
    detailTitle: (target: string) => string;
    sourceCustom: string;
    sourceDefault: string;
    sourceEmpty: string;
    labelDisplayName: string;
    labelClosing: string;
    labelSignOff: string;
    labelTitleOrOrg: string;
    labelContact: string;
    labelFooter: string;
    labelGreeting: string;
    labelReplyTo: string;
    labelBcc: string;
    notSet: string;
    btnEditDisplayName: string;
    btnEditSignature: string;
    btnEditTitle: string;
    btnEditContact: string;
    btnEditFooter: string;
    btnEditGreeting: string;
    btnEditHeaders: string;
    btnBulkTemplate: string;
    btnApplyPreset: string;
    btnResetProfile: string;
    btnBackProfiles: string;
    presetTitle: (target: string) => string;
    presetPersonal: string;
    presetSupport: string;
    presetBusiness: string;
    presetMinimal: string;
    presetApplied: (name: string) => string;
    resetSuccess: string;
    editFieldPrompt: (fieldLabel: string, currentVal: string) => string;
    editHeadersPrompt: (replyTo: string, bcc: string) => string;
    editSignaturePrompt: (closing: string, signOff: string) => string;
    bulkPromptTitle: (target: string) => string;
    bulkPromptHint: string;
    bulkSuccess: (target: string) => string;
    bulkInvalidEmail: (field: string, val: string) => string;
    editSuccess: (fieldLabel: string) => string;
    invalidEmailError: string;
    togDisplayName: string;
    togSignature: string;
    togFooter: string;
    togGreeting: string;
    togReplyTo: string;
    togBcc: string;
    unconfiguredSuffix: string;
    alertUnconfigured: (part: string) => string;
    alertSessionExpired: string;
    previewFrom: string;
    previewReplyTo: string;
    previewBcc: string;
    previewSignature: string;
    previewGreeting: string;
    previewFooter: string;
    replyConfirmTitle: string;
  };

  inbox?: {
    title: (page: number) => string;
    filterSummary: (dirLabel: string, timeLabel: string, mktLabel: string, count: number) => string;
    dirInbound: string;
    dirAll: string;
    dirOutbound: string;
    timeAll: string;
    timeToday: string;
    time7d: string;
    time30d: string;
    time90d?: string;
    mktAll: string;
    mktNonMkt: string;
    mktOnly: string;
    authAll?: string;
    authVerified?: string;
    authUnverified?: string;
    btnHideMkt: string;
    btnShowMkt: string;
    btnPageSize: (size: number) => string;
    btnPrev: string;
    btnNext: string;
    btnRefresh: string;
    btnExportFiltered: string;
    btnFilterPanel?: string;
    btnClearFilters?: string;
    btnBackFilter?: string;
    btnFilterTime?: string;
    btnFilterRoute?: string;
    btnFilterIntent?: string;
    btnFilterAttr?: string;
    btnFilterSender?: string;
    btnFilterKeyword?: string;
    btnApplyFilters?: (count: number) => string;
    filterPanelTitle?: string;
    filterMatchedCount?: (count: number) => string;
    filterAllRoutes?: string;
    filterAllIntents?: string;
    filterUnlimited?: string;
    filterNone?: string;
    badgeAll?: string;
    badgeSet?: string;
    badgeUnlimited?: string;
    badgeNone?: string;
    labelTime?: string;
    labelDirection?: string;
    labelRoutes?: string;
    labelSender?: string;
    labelIntents?: string;
    labelAttributes?: string;
    labelKeyword?: string;
    subMenuTimePrompt?: string;
    subMenuRoutePrompt?: string;
    subMenuSenderPrompt?: string;
    subMenuIntentPrompt?: string;
    subMenuAttrPrompt?: string;
    btnManualSenderInput?: string;
    btnClearSender?: string;
    noSenderSuggestions?: string;
    inputPromptDate?: string;
    inputPromptSender?: string;
    inputPromptKeyword?: string;
    inputPromptRoute?: string;
    btnCancelInput?: string;
    toastFiltersCleared?: string;
    emptyList: string;
    emptyPreview: string;
    dbNotReady: string;
    footerTip: string;
    toastSentCard: string;
    toastNotFound: string;
    toastSessionExpired: string;
    toastRefreshed: string;
    replayArchiveBadge: (timeStr: string) => string;
    btnViewInbox: string;
  };

  attachments?: {
    unsupportedType: (ext: string) => string;
    fileTooLarge: (sizeMb: string, maxMb: number) => string;
    magicMismatchPhoto: string;
    magicMismatchExt: (ext: string) => string;
    telegramTooBig: string;
    telegramFetchFailed: string;
    exceedsLimit: (limitMb: string) => string;
    downloadFailed: string;
    emptyFile: string;
    downloadTimeout: string;
    dbNotBound: string;
    outboundDisabled: string;
    tooManyAttachments: (max: number) => string;
    retryOrCancel: string;
    clearedPrompt: string;
    emptyBodyAndAttachments: string;
    inboundPhotoLabel: string;
    inboundDocLabel: string;
    inboundEmailSubjectLabel: string;
    inboundAlbumHeader: (count: number) => string;
    inboundPushReport?: (delivered: number, total: number, skipped: number) => string;
    archiveTag?: string;
  };

  common?: {
    kvNotReady: string;
    sessionExpired: string;
    contextExpired: string;
    sendingEmail: string;
    resendNotSet: string;
    aiNotConfigured: string;
    btnRetry: string;
    btnRetrySend: string;
    btnResendCompose: string;
    btnBindResendKey: string;
    btnNewEmail: string;
    btnClearAttachments: string;
    toastAttachmentsCleared: string;
    unknownError: string;
    noSubject: string;
    noBody: string;
    idleTextPrompt: string;
    attachmentFailedTitle: string;
    defaultForwardTarget: string;
    routeNotFoundToast: string;
  };

  emailActions?: {
    btnAiSummary: string;
    btnAiTranslate: string;
    btnCopyBody: string;
    toastCachedSummary: string;
    toastSummarizing: string;
    cacheSummaryProvider: string;
    toastCachedTranslation: string;
    toastTranslating: string;
    cacheTranslationProvider: string;
    summaryCardTitle: string;
    summaryCardFooter: (provider: string) => string;
    summaryFailedCard: (error: string, timeoutSec: number, maxChars: string, maxTokens: number) => string;
    translateCardTitle: string;
    translateCardPagedTitle: (page: number, total: number) => string;
    translateOrigSubject: string;
    translateTransSubject: string;
    translateTruncatedNote: string;
    translateCardFooter: (provider: string) => string;
    translateFailedCard: (error: string, timeoutSec: number, maxChars: string, maxTokens: number) => string;
    aiNotConfiguredSummaryCard: string;
    aiNotConfiguredTranslateCard: string;
    toastCopyReady: string;
    copyTitle: string;
    copyHint: string;
    copyTruncatedNote: string;
    emptyBodyText: string;
    toastDeliveringDoc: string;
    docCaptionTitle: string;
    docCharCount: (count: number) => string;
    docSecurityNote: string;
    fallbackReaderTitle: string;
    fallbackReaderNote: string;
    btnInChatRead: string;
    btnInChatReadPage1: string;
    btnExtractPlain: string;
    btnSendFullHtml: string;
    toastLoadingPage: (page: number, total: number) => string;
    pageReaderTitle: (page: number, total: number) => string;
    pageReaderStats: (start: number, end: number, total: number) => string;
    btnPrevPage: string;
    btnNextPage: string;
    webPageTitleSuffix: string;
    webPageBanner: string;
    webPageToLabel: string;
    webPageAttachmentsTitle: (count: number) => string;
    webPageFooter: string;
    webPageCopyBtn: string;
    webPageCopiedBtn: string;
  };

  aiMenu?: {
    title: string;
    labelProvider: string;
    labelModel: string;
    labelKeyStatus: string;
    labelLimits: string;
    labelFeatures: string;
    keyReady: string;
    keyFree: string;
    keyUnbound: string;
    limitsSummary: (sec: number, chars: string, tokens: string) => string;
    menuTip: string;
    toastSwitchedProvider: (name: string) => string;
    providerSwitchedSuccess: string;
    modelMenuTip: string;
    toastSwitchedModel: (model: string) => string;
    modelUpdated: (model: string) => string;
    modelMenuMoreTip: string;
    setAiKeyPrompt: (provider: string) => string;
    toastKeyCleared: string;
    keyClearedNote: string;
    keyEmptyError: string;
    keySavedSuccess: (masked: string) => string;
    providerFreeReady: string;
    providerReplyTip: string;
    providerActiveMark: string;
    modelRecommendedMark: string;
    modelEmptyList: string;
    modelReplyTip: (count: number) => string;
    limitsTitle: string;
    limitsTimeoutLabel: string;
    limitsContextLabel: string;
    limitsTokensLabel: string;
    limitsSourceCustom: string;
    limitsSourceEnv: string;
    limitsSourceDefault: string;
    limitsSecUnit: (sec: number) => string;
    limitsCharUnit: (chars: string) => string;
    limitsTip: string;
    btnTimeout: string;
    btnContext: string;
    btnTokens: string;
    btnMaxMode: string;
    btnResetDefault: string;
    btnBackLimits: string;
    timeoutSubTitle: string;
    contextSubTitle: string;
    tokensSubTitle: string;
    currentValLabel: string;
    presetOrCustomTip: string;
    btnCustomTimeout: string;
    btnCustomContext: string;
    btnCustomTokens: string;
    presetTimeoutLabel: (sec: number, isDefault?: boolean, mins?: number) => string;
    presetContextLabel: (chars: string, isDefault?: boolean) => string;
    presetTokenLabel: (tokens: string, isDefault?: boolean) => string;
    toastSetTimeout: (sec: number) => string;
    toastSetContext: (chars: string) => string;
    toastSetTokens: (tokens: string) => string;
    toastMaxMode: string;
    toastResetDefaults: string;
    noticeLimitsUpdated: string;
    noticeMaxMode: string;
    noticeResetDefaults: string;
    noticeCustomSaved: string;
    customTimeoutPrompt: string;
    customContextPrompt: string;
    customTokensPrompt: string;
    customTimeoutError: (minSec: number, maxSec: number) => string;
    customContextError: (min: number, max: number) => string;
    customTokensError: (min: number, max: number) => string;
  };

  exportPanel?: {
    title: string;
    securityNotReadyBanner: string;
    dbNotReadyBanner: string;
    dbMigrateHint: string;
    labelPartition: string;
    labelTime: string;
    labelDirection: string;
    labelRoutes: string;
    labelIntents: string;
    labelAttributes: string;
    labelSender: string;
    labelKeyword: string;
    labelFormat: string;
    labelScope: string;
    matchedSummary: (count: string, size: string) => string;
    securityFooter: string;
    timeAll: string;
    timeToday: string;
    time7d: string;
    time30d: string;
    time90d: string;
    dirInbound: string;
    dirOutbound: string;
    dirAll: string;
    allRoutes: string;
    allIntents: string;
    mktExclude: string;
    mktOnly: string;
    mktAll: string;
    authVerified: string;
    authUnverified: string;
    authAll: string;
    fwdForwarded: string;
    fwdFailed: string;
    fwdNone: string;
    fwdAll: string;
    unlimited: string;
    none: string;
    scopeMetadata: string;
    scopeFull: string;
    formatAllLabel: string;
    badgeItems: (count: number) => string;
    badgeAll: string;
    badgeSet: string;
    badgeMetadata: string;
    badgeFull: string;
    btnTime: (label: string) => string;
    btnRoute: (badge: string) => string;
    btnIntent: (badge: string) => string;
    btnAttr: string;
    btnSender: (badge: string) => string;
    btnKeyword: (badge: string) => string;
    btnFormat: (label: string) => string;
    btnScope: (badge: string) => string;
    btnRunFiltered: (count: number) => string;
    btnAllConfirm: string;
    btnReset: string;
    btnBackPanel: string;
    btnTimeAll: string;
    btnTimeToday: string;
    btnTime7d: string;
    btnTime30d: string;
    btnTime90d: string;
    btnTimeCustom: string;
    btnManualRoute: string;
    btnClearRoute: string;
    btnClearIntent: string;
    attrMktExclude: string;
    attrMktOnly: string;
    attrMktAll: string;
    attrAuthVerified: string;
    attrAuthUnverified: string;
    attrAuthAll: string;
    attrFwdForwarded: string;
    attrFwdFailed: string;
    attrFwdNone: string;
    attrFwdAll: string;
    attrDirInbound: string;
    attrDirOutbound: string;
    attrDirAll: string;
    btnFmtAll: string;
    btnAllCsv: string;
    btnAllJson: string;
    btnAllMd: string;
    btnAllThree: string;
    btnCancelBack: string;
    btnResumeExport: string;
    btnReturnPanel: string;
    btnCancelInput: string;
    errDateFormat: string;
    errCalendarDate: string;
    errDateOrder: string;
    errSecurityBlocked: string;
    errDbNotReady: string;
    errLocked: (sec: number) => string;
    errCooldown: (sec: number) => string;
    docTitle: (part: number) => string;
    docMeta: (fmt: string, count: number, size: string) => string;
    docFilter: (summary: string) => string;
    emptyMatched: string;
    receiptTitle: (icon: string) => string;
    receiptCount: (count: number) => string;
    receiptFiles: (files: number, parts: number) => string;
    receiptFilter: (summary: string) => string;
    receiptElapsed: (ms: number) => string;
    receiptWarn: (failures: number) => string;
    receiptSafe: string;
    receiptResumeTip: string;
    quickUsageHint: string;
    quickStarting: (timeArg: string, fmtArg: string) => string;
    toastSecurityLocked: string;
    toastReset: string;
    toastScopeMetadata: string;
    toastScopeFull: string;
    subMenuTimePrompt: string;
    toastInvalidTime: string;
    toastTimeUpdated: string;
    subMenuRoutePrompt: string;
    toastRouteCleared: string;
    subMenuIntentPrompt: string;
    toastInvalidIntent: string;
    toastIntentCleared: string;
    subMenuAttrPrompt: string;
    subMenuFmtPrompt: string;
    toastInvalidFmt: string;
    toastFmtSelected: (fmt: string) => string;
    toastKvSessionNeeded: string;
    inputPromptDate: string;
    inputPromptSender: string;
    inputPromptKeyword: string;
    inputPromptRoute: string;
    allConfirmPrompt: (count: string, size: string) => string;
    toastStartingAll: string;
    toastStartingRun: string;
    toastKvUnavailable: string;
    toastResumeExpired: string;
    toastResuming: string;
    toastResumeReadError: string;
  };

  sources: {
    kvOverride: string;
    envDefault: string;
  };
}
