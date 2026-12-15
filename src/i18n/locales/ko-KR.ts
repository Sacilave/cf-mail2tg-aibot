import type { TranslationDict } from '../types';

export const koKR: TranslationDict = {
  langCode: 'ko-KR',
  langName: '한국어',
  flag: '🇰🇷',

  commandDesc: {
    start: '🚀 개요',
    menu: '🎛️ 제어판',
    settings: '🎛️ 제어판',
    send: '✉️ 메일 쓰기',
    recent: '📬 최근 메일 및 색인',
    status: '📊 상태',
    config: '📊 상태',
    guide: '📖 가이드',
    setup: '⚡ 설정 마법사',
    lang: '🌐 언어',
    provider: '🤖 AI 공급자',
    model: '🧠 모델 변경',
    routes: '📂 라우팅',
    keywords: '🚫 차단어',
    addkeywords: '➕ 차단어 추가',
    resetkeywords: '🔄 차단어 초기화',
    add: '➕ 규칙 추가',
    del: '➖ 규칙 삭제',
    setkey: '🔑 키 설정',
    resetkey: '🔄 키 초기화',
    cancel: '❌ 취소',
    export: '📦 내보내기',
    help: '❓ 도움말',
  },

  dashboard: {
    title: '🎛️ <b>제어판</b>',
    desc: 'AI 모델, 라우팅, 스팸 필터 및 설정 관리:',
    btnAi: '🤖 AI 모델 설정',
    btnRoutes: '📂 라우팅 규칙',
    btnKeywords: '🚫 스팸 방어',
    btnForward: '📬 백업 전달',
    btnLang: '🌐 언어 / Language',
    btnRefresh: '🔄 새로고침',
    btnBackMain: '🔙 메인 메뉴',
    btnBackAi: '🔙 AI 설정',
    btnBackRoutes: '🔙 라우팅 설정',
    btnManageModels: '🎯 모델 변경',
    btnAiLimits: '⚙️ AI 제한 및 시간 초과 설정',
    btnSetKey: '🔑 API 키 설정',
    btnSetAiKey: '🔑 API 키 설정',
    btnResetAiKey: '🔄 커스텀 키 초기화',
    btnAddRoute: '➕ 라우팅 추가',
    btnTags: '🏷️ 태그 관리',
    btnAddKw: '➕ 키워드 추가',
    btnSetForward: '📬 백업 이메일 수정',
    btnResetForward: '🗑️ 백업 이메일 제거',
    btnSetup: '⚡ 설정 마법사',
    btnExport: '📦 데이터 내보내기',
    btnInbox: '📬 최근 메일',
    btnNewEmail: '✉️ 새 메일 작성',
    btnMoreSettings: '⚙️ 추가 설정',
    moreSettingsTitle: '⚙️ <b>추가 설정</b>',
    moreSettingsDesc: 'AI 엔진, 전달, 언어 및 빠른 키보드 관리:',
    btnKeyboardOn: '⌨️ 빠른 키보드: ON',
    btnKeyboardOff: '⌨️ 빠른 키보드: OFF',
    toastKeyboardShown: '✅ 하단 빠른 키보드가 켜졌습니다',
    toastKeyboardHidden: '✅ 하단 빠른 키보드가 숨겨졌습니다',
    btnSendMode: '📤 발송 모드',
    sendModeTitle: '📤 <b>【 발송 확인 모드 설정 】</b>',
    sendModeDesc: (currentLabel: string, reminderSec: number, countdownSec: number) =>
      `현재 모드: <b>${currentLabel}</b>\n\n• <b>수동 확인 (기본)</b>: 확인 카드를 표시하며 <code>${reminderSec}</code>초 동안 미확인 시 알림 메시지를 보냅니다.\n• <b>카운트다운 자동 발송</b>: 동일한 확인 카드와 버튼을 유지하며 <code>${countdownSec}</code>초 후 자동 발송합니다(즉시 발송·일시정지·취소 가능).`,
    sendModeManualLabel: (reminderSec: number) => `🖐️ 수동 확인 (${reminderSec}초 알림)`,
    sendModeAutoLabel: (countdownSec: number) => `⏳ 카운트다운 자동 발송 (${countdownSec}초)`,
    btnSendModeManual: '🖐️ 수동 확인 (기본)',
    btnSendModeAuto: (countdownSec: number) => `⏳ 카운트다운 자동 발송 (${countdownSec}s)`,
    btnBackMore: '⬅️ 추가 설정으로 돌아가기',
    toastSendModeManual: (reminderSec: number) => `✅ 수동 확인 모드로 전환됨 (${reminderSec}초 알림)`,
    toastSendModeAuto: (countdownSec: number) => `✅ 자동 발송 모드로 전환됨 (${countdownSec}초)`,
    btnCancel: '❌ 취소',
    routesTitle: '📂 <b>【 메일 분류 규칙 】</b>',
    routesSelectTagPrompt: '새 라우팅 규칙에 바인딩할 <b>비즈니스 카테고리 태그</b>를 선택하세요 (버튼 터치):',
    routesInputPrefixPrompt: (tag: string) =>
      `선택된 카테고리 태그: <b>【${tag}】</b>\n\n` +
      `바인딩할 <b>이메일 접두사</b>를 답장으로 입력하세요 (예: <code>vip</code> 또는 <code>support</code>):\n` +
      `<i>(💡 전용 전달 대상을 지정하려면 접두사 이메일 형식으로 답장하세요. 예: vip user@example.com)</i>`,
    routesAddSuccess: (prefix: string, tag: string, forward: string) =>
      `✅ <b>라우팅 규칙이 성공적으로 추가되었습니다!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• 매칭 접두사: <code>${prefix}</code>\n` +
      `• 페르소나 태그: <b>${tag}</b>\n` +
      `• 전달 대상: <code>${forward}</code>`,
    routesDeletedSuccess: (prefix: string) => `✅ 접두사 <code>${prefix}</code>의 라우팅 규칙이 성공적으로 삭제되었습니다!`,
    routesCustomHeader: '<b>사용자 지정 규칙 (우선 일치):</b>',
    routesBaselineHeader: '<b>시스템 기본 기준:</b>',
    routesBaselineLines: [
      '• <code>support/help/service</code> ➜ <b>고객지원</b>',
      '• <code>sales/billing/business</code> ➜ <b>비즈니스</b>',
      '• <code>admin/me/i/hi/blog</code> ➜ <b>개인</b>',
      '• <code>product/feedback/app</code> ➜ <b>제품</b>',
      '• <i>기타 미정의 접두사</i> ➜ <b>일반</b>',
    ],
    routesTip: '<i>💡 아래 【➕ 규칙 추가】 또는 【🗑️ 삭제】 버튼으로 빠르게 관리하세요:</i>',
    routesDefaultTarget: '기본 백업',
    routesAddStep1Title: '➕ <b>【 라우팅 규칙 추가 (1/2) · 태그 선택 】</b>',
    routesAddStep2Title: '➕ <b>【 라우팅 규칙 추가 (2/2) · 접두사 설정 】</b>',
    routesTagSelectedToast: (tag: string) => `선택된 태그: ${tag}`,
    tagsTitle: '🏷️ <b>【 분류 태그 관리 】</b>',
    tagsPrompt: '커스텀 비즈니스 카테고리 태그를 관리합니다. 이 태그들은 라우팅 규칙에 지정할 수 있습니다:',
    tagsEmpty: '등록된 커스텀 태그가 없습니다. 시스템 기본 카테고리가 사용 중입니다 (개인, 고객지원, 비즈니스, 제품, 일반).',
    tagsDefaultBaseline: '• <b>시스템 기본:</b> <code>개인</code> · <code>고객지원</code> · <code>비즈니스</code> · <code>제품</code> · <code>일반</code>',
    tagsTip: '<i>💡 【➕ 새 태그】로 추가하거나 아래 【🗑️ 삭제】로 커스텀 태그를 제거하세요:</i>',
    tagsAddSuccess: (tag: string) => `✅ 커스텀 태그가 성공적으로 추가되었습니다: <b>【${tag}】</b>!`,
    tagsDeleteSuccess: (tag: string) => `✅ 커스텀 태그가 삭제되었습니다: <b>【${tag}】</b>!`,
    tagsDeleteToast: (tag: string) => `태그 삭제됨: ${tag}`,
    tagsAddPrompt:
      '🏷️ <b>【 새 태그 생성 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '생성할 태그 이름을 입력하세요 (예: <code>재무</code>, <code>모니터링</code>, <code>개발</code>, 최대 10자):',
    tagsInvalid: '❌ 유효하지 않거나 중복된 태그 이름입니다 (공백 없는 1~10자 이내여야 합니다).',
    btnAddCustomTag: '➕ 커스텀 태그',
    btnAddNewTag: '➕ 새 태그',
    btnDeleteItem: (label: string) => `🗑️ 삭제 ${label}`,
    kwTitle: '🚫 <b>【 스팸 필터 키워드 】</b>',
    kwPreviewHeader: '<b>키워드 미리보기 (상위 15개):</b>',
    kwAddTip: '<i>💡 <code>/addkw 단어1 단어2</code>로 추가하거나 아래 버튼으로 초기화하세요:</i>',
    kwFullViewTitle: (count: number) => `📋 <b>【 전체 차단 키워드 (총 ${count}개) 】</b>`,
    kwResetToast: '기본 키워드 목록으로 복원됨',
    kwResetSuccess: '✅ <b>기본 차단 키워드로 초기화되었습니다!</b>',
    kwAddPrompt: '🚫 <b>【 차단 키워드 추가 】</b>\n━━━━━━━━━━━━━━━━━━\n추가할 키워드를 답장으로 입력하세요 (한 줄에 하나 또는 쉼표/공백 구분):',
    btnViewAllKw: '📋 전체 키워드 보기',
    btnResetDefaultKw: '🔄 기본값으로 초기화',
    fwdTitle: '📬 <b>【 전달 및 백업 사서함 】</b>',
    fwdTargetLabel: '백업 전달 대상',
    fwdPureTg: '⚪ TG 전용 모드 (미설정)',
    fwdAliasLabel: 'Gmail 별칭 라우팅 (+tag)',
    fwdAliasOn: '🟢 활성화됨',
    fwdAliasOff: '⚪ 비활성화됨',
    fwdTip: '<i>💡 전달 주소를 변경하려면 <code>/setkey forward &lt;email&gt;</code>을 보내거나 아래 버튼으로 Gmail 별칭을 전환하세요:</i>',
    btnToggleAliasOn: '🔄 Gmail 별칭 켜기 (+tag)',
    btnToggleAliasOff: '🔄 Gmail 별칭 끄기 (+tag)',
    fwdAliasOnToast: 'Gmail 별칭 (+tag) 활성화됨',
    fwdAliasOffToast: 'Gmail 별칭 비활성화됨',
    fwdSetPrompt: '📬 <b>【 백업 전달 이메일 변경 】</b>\n━━━━━━━━━━━━━━━━━━\n새 대상 이메일을 입력하세요 (예: <code>yourname@gmail.com</code>):\n<i>(⚠️ Cloudflare Email Routing에서 인증된 주소여야 합니다)</i>',
    fwdSetSuccess: (email: string) => `✅ <b>백업 전달 이메일이 설정되었습니다!</b>\n━━━━━━━━━━━━━━━━━━\n대상 주소: <code>${email}</code>\n수신 메일이 자동으로 이 주소로 전달됩니다.`,
    fwdResetToast: '백업 이메일이 삭제되어 TG 전용 모드로 전환됨',
    fwdResetDone: '✅ <b>사용자 지정 백업 이메일이 삭제되었습니다!</b>',
    toastUpdated: '설정이 업데이트되었습니다!',
    toastCancelled: '작업이 취소되었습니다.',
    statusEngineLabel: 'AI 엔진',
    statusKeyLabel: 'API 키 상태',
    statusKeyReady: '🟢 준비됨',
    statusKeyNone: '⚪ 미설정',
    statusForwardLabel: '백업 전달',
    statusForwardNone: '⚪ 미설정 (TG 전용)',
    statusAliasLabel: 'Gmail 별칭',
    statusAliasOn: '🟢 활성화 (+tag)',
    statusAliasOff: '⚪ 비활성화',
    statusRulesLabel: '커스텀 규칙',
    statusRulesUnit: '개',
    statusKeywordsLabel: '스팸 키워드',
    statusKeywordsUnit: '개',
    statusLangLabel: '표시 언어',
    tipTapButtons: '아래 버튼을 눌러 이동하세요',
  },

  replyKeyboard: {
    send: '✉️ 메일 쓰기',
    recent: '📬 최근 메일',
    menu: '🎛️ 제어판',
    status: '📊 상태',
    routes: '📂 라우팅',
    more: '⚙️ 추가 설정',
  },

  providerCommand: {
    title: '🏢 <b>【 AI 모델 공급업체 선택 】</b>',
    current: (provider: string, model: string) => `현재 공급업체: <b>${provider}</b> (모델: <code>${model}</code>)`,
    prompt: '원하는 번호를 답장으로 입력하세요 (5분간 유효):',
    success: (provider: string, model: string, note: string) =>
      `✅ <b>AI 공급업체가 성공적으로 전환되었습니다!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• 활성 공급업체: <b>${provider}</b>\n` +
      `• 실행 모델: <code>${model}</code>\n` +
      `${note}`,
    invalidOption: '❌ 올바르지 않은 선택입니다. 1에서 9 사이의 숫자를 입력하세요. 취소하려면 /cancel을 보내세요.',
    kvError: '❌ 설정을 저장할 수 없습니다: MAIL_ROUTES_KV 네임스페이스 바인딩을 찾을 수 없습니다.',
    tipSetKey: '💡 팁: 해당 공급업체에 API 키가 필요한 경우 <code>/setkey ai &lt;키&gt;</code>를 보내세요. 모델을 변경하려면 <code>/model</code>을 보내세요.',
  },

  modelCommand: {
    title: (provider: string) => `🧠 <b>【 ${provider} 모델 선택 】</b>`,
    current: (model: string) => `현재 모델: <code>${model}</code>`,
    prompt: '번호를 입력하거나 커스텀 모델명을 직접 입력하세요 (5분간 유효):',
    success: (model: string) =>
      `✅ <b>모델이 성공적으로 업데이트되었습니다!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `활성 모델: <code>${model}</code>`,
    invalidOption: '❌ 유효하지 않은 모델 옵션입니다. 취소하려면 /cancel을 보내세요.',
    kvError: '❌ 설정을 저장할 수 없습니다: MAIL_ROUTES_KV 네임스페이스 바인딩을 찾을 수 없습니다.',
  },

  langCommand: {
    selectPrompt:
      '🌐 <b>【 언어 설정 / Language Settings 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '알림 메시지와 대화형 명령어에 사용할 언어를 선택하세요:\n' +
      'Please select your preferred language for notifications and commands:',
    currentLang: (name: string) => `\n📌 현재 적용된 언어: <b>${name}</b>`,
    successAlert: (name: string) => `언어가 ${name}(으)로 성공적으로 변경되었습니다!`,
    successCard: (name: string) =>
      `✅ <b>언어 설정이 업데이트되었습니다!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `시스템 언어가 <b>${name}</b>(으)로 설정되었습니다.\n` +
      `이후 수신되는 이메일 알림 카드, 보안 경고 및 제어 패널이 이 언어로 표시됩니다.\n\n` +
      `💡 <i>선택한 언어로 전체 명령어 목록을 보려면 /help를 입력하세요.</i>`,
    invalidArg:
      '❌ <b>유효하지 않은 언어 코드입니다!</b>\n' +
      '사용 가능한 옵션: <code>zh-CN</code> (简体中文), <code>en-US</code> (English), <code>zh-TW</code> (繁體中文), <code>ja-JP</code> (日本語), <code>ko-KR</code> (한국어), <code>pt-BR</code> (Português), <code>ru-RU</code> (Русский), <code>es-ES</code> (Español), <code>fr-FR</code> (Français), <code>de-DE</code> (Deutsch)\n' +
      '예시: <code>/lang ko</code> 또는 <code>/lang</code> 명령어로 대화형 메뉴를 여세요.',
  },

  startCommand: {
    title: '👋 <b>cf-mail2tg-aibot 게이트웨이</b>',
    subtitle: '이메일 전달 및 AI 분류 게이트웨이가 준비되었습니다.',
    statusSectionTitle: '📊 <b>상태:</b>',
    statusRunningLabel: '상태',
    statusRunningValue: '온라인',
    statusEngineLabel: 'AI 엔진',
    statusForwardLabel: '백업 전달',
    statusNoForward: '미설정 (TG 전용)',
    statusAliasOn: 'Gmail 별칭 활성',
    statusAliasOff: '직접 전달',
    statusDefenseLabel: '보안 정책',
    statusDefenseValue: '첨부 차단 (550) · 5MB 제한',
    guideTip: '아래 버튼으로 제어판이나 안내서를 열 수 있습니다.',
    btnOpenMenu: '🎛️ 제어판',
    btnGuide: '📖 사용 안내서',
  },

  usageGuide: {
    title: '📖 <b>【 cf-mail2tg-aibot 사용 안내서 】</b>',
    subtitle: '게이트웨이 아키텍처 및 구성 가이드:',
    principlesTitle: '⚙️ <b>1. 동작 워크플로</b>',
    principlesContent:
      '• <b>인바운드 처리</b>: 도메인 사서함으로 수신된 메일을 Worker 스크립트가 파싱하고 처리합니다.\n' +
      '• <b>기본 보호막</b>: 대용량 메일(기본 5MB)과 위험한 형식의 첨부파일을 즉시 거부하여 스팸 공격을 방어합니다.\n' +
      '• <b>이중 전달 경로</b>: 텍스트 본문과 인증번호를 추출하여 Telegram으로 푸시함과 동시에 원본 메일을 백업 사서함으로 안전하게 전달합니다.',
    tagsTitle: '🏷️ <b>2. 이메일 분류 및 인증번호</b>',
    tagsContent:
      '• <b>의도 유형</b>: <code>인증</code> · <code>마케팅</code> · <code>보안 경고</code> · <code>청구/결제</code> · <code>업무</code> · <code>알림</code>\n' +
      '• <b>인증번호 자동 추출</b>: 로그인 및 가입용 인증번호를 감지하여 최상단에 원터치 복사 가능한 형태로 표시합니다.\n' +
      '• <b>발신자 인증</b>: SPF / DKIM / DMARC 레코드를 검증하여 발신처의 신뢰 수준을 명확히 표시합니다.',
    antiSpamTitle: '🛡️ <b>3. 스팸 필터링 및 무음 알림</b>',
    antiSpamContent:
      '• <b>규칙 필터링</b>: 수신거부 헤더(RFC 8058)가 포함되어 있거나 필터 키워드와 일치하는 메일을 마케팅으로 자동 분류합니다.\n' +
      '• <b>무음 알림</b>: 마케팅 메일은 기본적으로 소리 없이 무음 전송되며 불필요한 AI 호출을 건너뛰어 할당량을 절약합니다.\n' +
      '• <b>사전 동기화</b>: 시스템 언어에 맞춰 지역별 마케팅 키워드를 자동 매칭하며, <code>/addkeywords</code>로 자유롭게 확장 가능합니다.',
    routesTitle: '📂 <b>4. 접두사 라우팅 및 별칭</b>',
    routesContent:
      '• <b>접두사 분류</b>: 수신 사서함 접두사에 따라 메일을 비즈니스 페르소나별로 분류합니다(예: <code>support@</code>는 고객지원, <code>admin@</code>은 개인).\n' +
      '• <b>사서함 별칭</b>: 전달 시 <code>+tag</code> 형태의 별칭(예: <code>user+support@gmail.com</code>)을 추가하여 수신함 내 필터링과 자동 정리를 지원합니다.',
    commandsTitle: '⚡ <b>5. 주요 명령어 빠른 참조</b>',
    commandsContent:
      '• <code>/start</code> - 🚀 개요\n' +
      '• <code>/menu</code> - 🎛️ 제어판\n' +
      '• <code>/send</code> - ✉️ 메일 쓰기\n' +
      '• <code>/status</code> - 📊 상태\n' +
      '• <code>/routes</code> - 📂 라우팅\n' +
      '• <code>/keywords</code> - 🚫 차단어\n' +
      '• <code>/export</code> - 📦 내보내기\n' +
      '• <code>/lang</code> - 🌐 언어',
    footerTip: '명령어를 직접 입력하지 않아도 아래 인라인 버튼을 통해 대부분의 작업을 간편하게 수행할 수 있습니다.',
    btnBackStart: '🔙 개요로 돌아가기',
    btnBackDashboard: '🎛️ 제어판',
    btnViewDocs: '🌐 GitHub에서 상세 문서 확인',
    hubTitle: '📖 <b>사용 안내서</b>',
    hubSubtitle: '원하는 기능을 선택하거나 「초보자 가이드」로 첫 메일을 보내보세요:',
    btnTour: '🎮 초보자 가이드',
    btnCatRead: '📬 메일 수신/읽기',
    btnCatSend: '✉️ 메일 쓰기/답장',
    btnCatRoutes: '📂 라우팅/전달',
    btnCatSpam: '🚫 스팸 차단/화이트리스트',
    btnCatAi: '🤖 AI/유용한 도구',
    btnCatAll: '📋 전체 흐름 요약',
    btnBackGuide: '🔙 안내서로',
    btnPrevStep: '⬅️ 이전',
    btnNextStep: '다음 ➡️',
    btnTrySend: '✉️ 지금 첫 메일 쓰기',
    catRead:
      '📬 <b>메일 수신/읽기</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>자동 수신</b>: 내 도메인으로 온 메일이 이곳으로 바로 전달됩니다.\n' +
      '• <b>인증번호 고정</b>: 로그인/가입 코드는 맨 위에 표시되어 터치 한 번으로 복사됩니다.\n' +
      '• <b>메일 아래 버튼</b>:\n' +
      '  - <code>↩️ 답장</code>: 발신자에게 바로 답장\n' +
      '  - <code>✨ AI 요약 / 번역</code>: 핵심 요약 또는 번역\n' +
      '  - <code>📋 복사</code> / <code>📖 전체</code>: 본문 복사 및 전체 보기\n' +
      '  - <code>🔎 원본 검색</code>: Gmail에서 원본을 찾는 검색어 생성\n' +
      '• <b>지난 메일</b>: 「📬 최근 메일」 또는 <code>/recent</code>에서 기간/발신자별 검색 가능.',
    catSend:
      '✉️ <b>메일 쓰기/답장</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>새 메일</b>: 「✉️ 메일 쓰기」 또는 <code>/send</code> 후 3단계 진행:\n' +
      '  1️⃣ 발신 주소 선택 (커스텀 접두사 입력 가능)\n' +
      '  2️⃣ 받는 사람 입력 (자주 쓰는 연락처 버튼 지원)\n' +
      '  3️⃣ 제목과 본문 입력\n' +
      '• <b>사진/파일 첨부</b>: 본문 입력 시 사진이나 파일을 보내면 자동 첨부됩니다.\n' +
      '• <b>발신 프로필</b>: 제어판에서 이름, 인사말, 서명을 설정하고 발송 전 켜고 끌 수 있습니다.\n' +
      '• <b>최종 확인</b>: 미리보기를 확인한 뒤 「🚀 발송」을 누르세요.\n' +
      '• <b>답장</b>: 메일 아래 「↩️ 답장」을 누르고 내용을 보내면 됩니다.',
    catRoutes:
      '📂 <b>라우팅/전달</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>접두사 자동 분류</b>: 주소 앞부분에 따라 자동 분류됩니다 (예: <code>support@</code> → 고객지원, <code>admin@</code> → 개인).\n' +
      '• <b>규칙 관리</b>: 「📂 라우팅 규칙」 또는 <code>/add</code>, <code>/del</code>로 추가/삭제.\n' +
      '• <b>백업 전달</b>: 「📬 백업 전달」에 Gmail 등을 연결하면 사본이 자동 보관됩니다.\n' +
      '• <b>Gmail 별칭</b>: 켜두면 전달 시 <code>+tag</code>가 붙어 메일함에서 자동 정리하기 쉽습니다.',
    catSpam:
      '🚫 <b>스팸 차단/화이트리스트</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>광고 무음</b>: 수신거부 링크나 차단 키워드가 있는 홍보 메일은 무음으로 조용히 옵니다.\n' +
      '• <b>차단 키워드</b>: <code>/keywords</code>에 답장해 수정하거나 <code>/addkeywords 단어</code>로 추가.\n' +
      '• <b>화이트리스트</b>: <code>/whitelist</code>에 등록된 발신자는 AI 호출 없이 항상 알림이 울립니다.\n' +
      '• <b>안전 차단</b>: 5MB 초과 메일과 위험한 첨부파일은 자동 거부됩니다.',
    catAi:
      '🤖 <b>AI/유용한 도구</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>AI 설정</b>: 「⚙️ 추가 설정 → 🤖 AI 모델 설정」 또는 <code>/provider</code>, <code>/model</code>.\n' +
      '• <b>키 변경</b>: <code>/setkey ai 키</code> 또는 <code>/setkey forward 이메일</code>.\n' +
      '• <b>내보내기</b>: 「📦 데이터 내보내기」 또는 <code>/export</code>로 기록 다운로드.\n' +
      '• <b>기타</b>: <code>/status</code>(상태), <code>/lang</code>(언어), <code>/setup</code>(초기 설정), <code>/cancel</code>(취소).',
    catAll:
      '📋 <b>전체 흐름 요약</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>1️⃣ 수신</b>: 도메인 메일 도착 → 자동 분류(인증/청구/업무/광고) → 광고는 무음, 중요 메일은 알림 + 백업 전달.\n\n' +
      '<b>2️⃣ 확인</b>: 인증번호 터치 복사, 버튼으로 AI 요약/번역/전체 보기, <code>/recent</code>로 검색.\n\n' +
      '<b>3️⃣ 쓰기/답장</b>: 「✉️ 메일 쓰기」 또는 「↩️ 답장」 → 내용/첨부 입력 → 확인 후 「🚀 발송」.\n\n' +
      '<b>4️⃣ 관리</b>: 「🎛️ 제어판」에서 라우팅, 키워드, 화이트리스트, AI, 발신 프로필, 언어 설정.\n\n' +
      '⚡ <b>주요 명령</b>: <code>/send</code> · <code>/recent</code> · <code>/menu</code> · <code>/status</code> · <code>/cancel</code>',
    tour1:
      '🎮 <b>초보자 가이드 (1/4) · 메일 쓰기 열기</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '4단계만 따라하면 첫 메일을 보낼 수 있습니다!\n\n' +
      '<b>1단계: 시작하기</b>\n' +
      '• 하단 바의 「✉️ 메일 쓰기」 터치\n' +
      '• 또는 <code>/send</code> 명령어 전송\n\n' +
      '<i>「다음」을 눌러 발신자/수신자 선택 방법을 확인하세요.</i>',
    tour2:
      '🎮 <b>초보자 가이드 (2/4) · 발신자 및 수신자</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>2단계: 보내는 사람과 받는 사람</b>\n' +
      '1. 사용할 <b>발신 주소</b>를 선택하세요 (「✍️ 커스텀 접두사」 가능).\n' +
      '2. <b>받는 사람 이메일</b>을 입력하세요 (예: <code>alice@example.com</code>). 추천 연락처 버튼이 있다면 터치로 바로 선택됩니다.\n\n' +
      '<i>언제든 <code>/cancel</code> 또는 「❌ 취소」로 나갈 수 있습니다.</i>',
    tour3:
      '🎮 <b>초보자 가이드 (3/4) · 제목, 본문, 첨부</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>3단계: 내용 작성</b>\n' +
      '1. <b>제목</b>을 입력합니다.\n' +
      '2. <b>본문 내용</b>을 보냅니다 (여러 줄 가능).\n' +
      '💡 <i>사진이나 파일을 붙이려면 채팅창에 바로 전송하면 자동으로 첨부됩니다.</i>',
    tour4:
      '🎮 <b>초보자 가이드 (4/4) · 확인 및 발송</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>4단계: 최종 확인 후 발송</b>\n' +
      '<b>확인 카드</b>가 표시됩니다:\n' +
      '• 발신자, 수신자, 제목, 본문, 첨부파일 수를 확인하세요.\n' +
      '• 발신 프로필이 있다면 이름/서명 버튼으로 켜고 끌 수 있습니다.\n' +
      '• 이상 없으면 「🚀 발송」을 누르세요!\n\n' +
      '👇 <b>준비되셨나요? 아래 버튼을 눌러 바로 시작해 보세요:</b>',
  },

  helpCommand: {
    title: '📖 <b>【 cf-mail2tg-aibot 명령어 도움말 】</b>',
    menuHint: '왼쪽 하단의 <b>[메뉴]</b> 버튼을 누르거나 아래 명령어를 전송하세요:',
    keysSectionTitle: '🔑 <b>상태 및 설정 명령어:</b>',
    configDesc: '• <code>/config</code> - 실행 상태 및 마스킹된 자격 증명 정보 확인',
    providerDesc: '• <code>/provider</code> - 대화형 AI 공급업체 전환',
    modelDesc: '• <code>/model</code> - 현재 공급업체의 실행 모델 버전 전환',
    setkeyAiDesc: '• <code>/setkey ai &lt;키&gt;</code> - 범용 AI API 키 핫 업데이트',
    setkeyMinimaxDesc: '• <code>/setkey minimax &lt;키&gt;</code> - MiniMax API 키 핫 업데이트',
    setkeyForwardDesc: '• <code>/setkey forward &lt;이메일&gt;</code> - 백업 전달 사서함 핫 업데이트',
    resetkeyDesc: '• <code>/resetkey &lt;minimax|forward&gt;</code> - 동적 설정을 초기화하고 기본값으로 복원',
    keywordsSectionTitle: '📋 <b>마케팅 키워드 및 스팸 방어:</b>',
    keywordsDesc: '• <code>/keywords</code> - 등록된 모든 마케팅 키워드 확인 및 원터치 복사',
    addkeywordsDesc: '• <code>/addkeywords</code> - 기존 키워드를 보존하며 안전하게 키워드 추가',
    resetkeywordsDesc: '• <code>/resetkeywords</code> - 시스템 기본 마케팅 키워드로 복원',
    routesSectionTitle: '🔀 <b>도메인 라우팅 및 페르소나 규칙:</b>',
    routesDesc: '• <code>/routes</code> - 활성화된 기본 및 KV 커스텀 라우팅 규칙 확인',
    addDesc: '• <code>/add 태그 접두사 [전달대상]</code> - 새 이메일 라우팅 규칙 추가',
    delDesc: '• <code>/del 접두사</code> - 커스텀 라우팅 규칙 삭제 (확인 대화상자 포함)',
    langSectionTitle: '🌐 <b>국제화 및 다국어 (i18n):</b>',
    langDesc: '• <code>/lang [언어코드]</code> - 봇 메시지 및 이메일 카드 표시 언어 전환',
    setupSectionTitle: '🛠️ <b>대화형 설정 마법사:</b>',
    setupDesc: '• <code>/setup</code> - 2단계 대화형 빠른 설정 마법사 시작',
    cancelDesc: '• <code>/cancel</code> - 진행 중인 설정 또는 대화형 세션 즉시 취소',
    footerTip: '💡 <i>팁: 봇이 전송한 키워드 메시지에 직접 답장하여 실시간으로 편집할 수도 있습니다.</i>',
  },

  configCommand: {
    title: '📊 <b>【 시스템 운영 상태 】</b>',
    llmTitle: '🤖 <b>LLM 이메일 인텔리전트 분류 (AI):</b>',
    llmProvider: (provider: string) => `  • AI 공급업체: <b>${provider}</b>`,
    llmReady: (source: string) => `  • 바인딩 상태: ✅ 준비 완료 ${source}`,
    llmNotConfigured: '  • 바인딩 상태: ⚪ 미구성 (로컬 정규식 탐지기 사용 중)',
    llmMaskedKey: (key: string) => `  • 마스킹된 키: <code>${key}</code>`,
    llmModel: (model: string) => `  • 실행 모델: <code>${model}</code>`,
    forwardTitle: '📥 <b>백업 전달:</b>',
    forwardTarget: (target: string, source: string) => `  • 대상 사서함: <code>${target}</code> ${source}`,
    forwardNotConfigured: '  • 대상 사서함: ⚪ 미설정 (TG 전용)',
    forwardAliasesActive: '  • Gmail 별칭: ✅ 활성화 (+tag)',
    forwardAliasesDisabled: '  • Gmail 별칭: ⚪ 비활성화',
    kvTitle: '🗄️ <b>KV 데이터베이스 (MAIL_ROUTES_KV):</b>',
    kvConnected: '  • 연결 상태: ✅ 연결됨',
    kvNotConnected: '  • 연결 상태: ❌ 미연결',
    kvKeywordsCount: (count: number) => `  • 차단 키워드: <b>${count}</b>개`,
    kvCustomRulesCount: (count: number) => `  • 커스텀 라우팅: <b>${count}</b>개`,
    securityTitle: '🛡️ <b>보안 정책:</b>',
    securityBlockAll: '  • 첨부파일: 🔴 전체 차단 (SMTP 550)',
    securityHighRiskOnly: '  • 첨부파일: 🟢 고위험 형식만 차단',
    securityMaxCap: (size: string) => `  • 용량 제한: <b>${size}</b> (SMTP 552)`,
    securityMarketingPolicy: (policy: string) =>
      `  • 마케팅 정책: <code>${policy === 'mute' ? 'TG 푸시 억제 (mute)' : '무음 알림 (silent)'}</code>`,
    systemLangTitle: '🌐 <b>시스템 표시 언어:</b>',
    systemLangDesc: (name: string, source: string) => `  • 현재 언어: <b>${name}</b> ${source}`,
    shortcutsTitle: '💡 <b>빠른 설정 명령어:</b>',
    shortcutProvider: '• <code>/provider</code> - 대화형 AI 공급업체 전환',
    shortcutModel: '• <code>/model</code> - 대화형 실행 모델 전환',
    shortcutSetkeyAi: '• <code>/setkey ai &lt;API_KEY&gt;</code> - 범용 AI 키 핫 업데이트',
    shortcutSetkeyMinimax: '• <code>/setkey minimax &lt;API_KEY&gt;</code> - LLM 키 핫 업데이트',
    shortcutSetkeyForward: '• <code>/setkey forward &lt;이메일&gt;</code> - 백업 사서함 핫 업데이트',
    shortcutSetkeyResend: '• <code>/setkey resend re_...</code> - Resend 발신 키 설정',
    shortcutResetkeyMinimax: '• <code>/resetkey minimax</code> - LLM 키 오버라이드 제거',
    shortcutResetkeyForward: '• <code>/resetkey forward</code> - 백업 사서함 오버라이드 제거',
    shortcutResetkeyResend: '• <code>/resetkey resend</code> - Resend 발신 키 초기화',
    shortcutLang: '• <code>/lang</code> - 표시 언어 전환 (10개 언어 지원)',
    llmFreeReady: '(에지 무료·키 불필요)',
    resendTitle: '📤 <b>【 빠른 답장 채널 (Resend) 】</b>',
    resendReady: (maskedKey: string, source: string) => `  • 발신 상태: 🟢 준비됨 <code>${maskedKey}</code> ${source}`,
    resendNotBound: '  • 발신 상태: ⚪ 미설정 (<code>/setkey resend re_...</code> 전송하여 활성화)',
  },

  setkeyCommand: {
    helpTitle: '💡 <b>【 자격 증명 핫 업데이트 가이드 】</b>',
    helpUsage: '<b>사용법:</b> <code>/setkey &lt;유형&gt; &lt;값&gt;</code>',
    helpAi: '• <b>범용 AI 키 업데이트:</b>\n  <code>/setkey ai sk-your-api-key</code>',
    helpResend: '• <b>Resend 발신/답장 키 업데이트:</b>\n  <code>/setkey resend re_your-api-key</code>',
    helpMinimax: '• <b>MiniMax API 키 업데이트:</b>\n  <code>/setkey minimax sk-your-api-key</code>',
    helpForward: '• <b>백업 전달 사서함 업데이트:</b>\n  <code>/setkey forward your-inbox@gmail.com</code>',
    helpTip: '💡 <i>변경 사항은 Cloudflare 에지에 즉시 적용됩니다.</i>',
    kvError: '❌ <b>시스템 오류:</b> MAIL_ROUTES_KV가 바인딩되지 않았습니다.',
    successAi: (maskedKey: string) =>
      `✅ <b>AI API 키 업데이트됨</b>\n` +
      `미리보기: <code>${maskedKey}</code>`,
    successResend: (maskedKey: string) =>
      `✅ <b>Resend API Key 저장 완료!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `KV에 저장됨, 미리보기: <code>${maskedKey}</code>\n` +
      `이제 메일 카드의 【↩️ 답장】 또는 <code>/send</code>로 발신할 수 있습니다.`,
    resendKeyEmpty: '❌ 키는 비어 있을 수 없습니다. 유효한 Resend API Key를 입력하세요:',
    successMinimax: (maskedKey: string) =>
      `✅ <b>AI API 키 업데이트됨</b>\n` +
      `미리보기: <code>${maskedKey}</code>`,
    successForward: (email: string) =>
      `✅ <b>백업 사서함 업데이트됨</b>\n` +
      `대상: <code>${email}</code>\n` +
      `⚠️ <i>Cloudflare Email Routing에서 인증되었는지 확인하세요.</i>`,
    invalidForwardEmail: (input: string) => `❌ 올바르지 않은 이메일 형식: <code>${input}</code>`,
    unsupportedType: (type: string) =>
      `❌ <b>지원하지 않는 설정 유형입니다:</b> 「<code>${type}</code>」\n지원 유형: <code>ai</code>, <code>resend</code>, <code>minimax</code>, <code>forward</code>.`,
  },

  resetkeyCommand: {
    helpTitle: '💡 <b>【 설정 초기화 명령어 안내 】</b>',
    helpUsage: '<b>사용법:</b> <code>/resetkey &lt;minimax|forward&gt;</code>',
    helpDesc: 'KV에 저장된 동적 오버라이드를 삭제하고 기본 환경변수 설정으로 복원합니다.',
    kvError: '❌ <b>시스템 오류:</b> MAIL_ROUTES_KV가 바인딩되지 않았습니다.',
    successReset: (subType: string) =>
      `🔄 <b>${subType} 동적 설정이 초기화되었습니다!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `KV 오버라이드가 제거되었습니다. 시스템이 환경변수 기본값으로 복원되었습니다.`,
  },

  keywordsCommand: {
    title: '📋 <b>【 활성 스팸 키워드 】</b>',
    countDesc: (count: number) => `현재 활성 키워드: <b>${count}</b>개.`,
    instructions:
      '💡 <b>수정 방법 (복사 후 수정하여 [이 메시지에 답장]):</b>\n' +
      '1. 아래 코드 블록을 터치하여 전체 키워드를 복사하세요.\n' +
      '2. <b>이 메시지에 답장</b>을 선택하고(또는 <code>setkeywords ...</code> 전송), 내용을 붙여넣고 수정하세요(<b>한 줄에 하나씩</b>).\n' +
      '3. 답장을 전송하면 에지 데이터베이스에 실시간으로 즉시 반영됩니다!',
    emptyError:
      '❌ <b>업데이트 실패:</b> 유효한 키워드가 감지되지 않았습니다.\n최소 하나의 키워드를 제공해 주세요(한 줄에 하나씩).',
    kvError: '❌ <b>시스템 오류:</b> MAIL_ROUTES_KV가 바인딩되지 않았습니다.',
    successUpdate: (count: number, preview: string, moreCount: string) =>
      `✅ <b>차단 키워드 ${count}개 업데이트됨</b>\n\n` +
      `<code>${preview}${moreCount}</code>`,
    moreItemsCount: (count: number) => ` 외 총 ${count}개`,
    updateError: '❌ <b>업데이트 실패:</b> KV 데이터베이스에 기록하는 도중 오류가 발생했습니다.',
    addHelpTitle: '💡 <b>【 증분 키워드 추가 안내 】</b>',
    addHelpUsage: '<b>사용법:</b> <code>/addkeywords 키워드1\n키워드2</code>',
    addHelpDesc: '중복 항목은 자동으로 제거되고 안전하게 병합됩니다. <b>기존 키워드는 절대 덮어씌워지지 않습니다.</b>',
    successAppend: (addedCount: number, totalCount: number, preview: string) =>
      `✅ <b>차단 키워드 ${addedCount}개 추가됨</b> (총 ${totalCount}개)\n\n` +
      `<code>${preview}</code>`,
    appendError: '❌ <b>추가 실패:</b> 데이터베이스 저장 오류.',
    resetSuccess: (count: number) =>
      `🔄 <b>【 마케팅 키워드가 기본값으로 복원되었습니다 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `시스템 기본 <b>${count}</b>개의 표준 마케팅 키워드로 복원되었습니다.`,
  },

  whitelistCommand: {
    title: '⭐ <b>【 신뢰할 수 있는 발신자 화이트리스트 】</b>',
    countDesc: (count: number) => `활성 화이트리스트 항목: <b>${count}</b>개.`,
    instructions:
      '💡 <b>편집 방법 (복사 후 [이 메시지에 답장]):</b>\n' +
      '1. 아래 코드 블록을 눌러 전체 내용을 복사하세요;\n' +
      '2. <b>이 메시지에 답장</b>(또는 <code>setwhitelist ...</code> 전송)을 선택해 수정 후 붙여넣으세요 (<b>줄당 하나의 주소 또는 @도메인</b>);\n' +
      '3. 화이트리스트 발신자는 <b>마케팅 메일로 분류되지 않으며</b>, AI 호출 없이 즉시 알림이 전송됩니다!',
    emptyError:
      '❌ <b>업데이트 실패:</b> 유효한 화이트리스트 항목이 없습니다.\n최소 하나의 이메일 주소 또는 도메인을 입력하세요.',
    kvError: '❌ <b>시스템 오류:</b> MAIL_ROUTES_KV 데이터베이스가 바인딩되지 않았습니다.',
    successUpdate: (count: number, preview: string, moreCount: string) =>
      `✅ <b>화이트리스트 ${count}개 업데이트됨</b>\n\n` +
      `<code>${preview}${moreCount}</code>`,
    moreItemsCount: (count: number) => ` 외 총 ${count}개`,
    updateError: '❌ <b>업데이트 실패:</b> 데이터베이스 저장에 실패했습니다.',
    addHelpTitle: '💡 <b>【 화이트리스트 추가 안내 】</b>',
    addHelpUsage: '<b>형식:</b> <code>/addwhitelist email1\nemail2</code> 또는 <code>/addwhitelist @domain.com</code>',
    addHelpDesc: '중복 항목은 자동 제거되며 <b>기존 목록을 덮어쓰지 않고</b> 안전하게 병합됩니다.',
    successAppend: (addedCount: number, totalCount: number, preview: string) =>
      `✅ <b>화이트리스트 ${addedCount}개 추가됨</b> (총 ${totalCount}개)\n\n` +
      `<code>${preview}</code>`,
    appendError: '❌ <b>추가 실패:</b> 데이터베이스 저장에 실패했습니다.',
    resetSuccess: (count: number) =>
      `🔄 <b>【화이트리스트가 기본값으로 초기화되었습니다】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `기본 설정이 복원되었으며 관리자 이메일은 안전 기준선으로 유지됩니다.`,
  },

  routesCommand: {
    title: '📋 <b>【 활성 분류 규칙 】</b>',
    presetBaselineTitle: '🔹 <b>시스템 기본 프리셋 페르소나:</b>',
    fallbackGeneric: '• <i>(미일치 주소)</i> ➔ 🏷️ <b>일반</b>',
    customRulesTitle: '🔸 <b>동적 커스텀 규칙 (KV 스토리지):</b>',
    noCustomRules: '<i>(등록된 커스텀 규칙이 없습니다. "add 개인 접두사" 명령어로 추가하세요)</i>',
    addHelpTitle: '💡 <b>【 라우팅 규칙 추가 안내 】</b>',
    addHelpUsage:
      '<b>사용법:</b> <code>add &lt;태그&gt; &lt;접두사&gt; [전달대상_이메일]</code>\n\n' +
      '• <b>허용 태그:</b> <code>개인</code>, <code>일반</code>, <code>무료 제품</code>, <code>유료 제품</code>, <code>상용 기술지원</code>\n' +
      '• <b>접두사:</b> 예: <code>support</code>는 <code>support@your-domain.com</code>에 매칭됩니다.\n' +
      '• <b>전달대상 이메일:</b> 선택 사항. 생략 시 기본 백업 전달 이메일이 사용됩니다.\n\n' +
      '<b>예시:</b>\n' +
      '• <code>add 개인 blog</code>\n' +
      '• <code>add 비즈니스 help user@domain.com</code>',
    addMissingPrefix:
      '❌ <b>추가 실패:</b> 접두사 매개변수가 누락되었습니다.\n사용법: <code>add &lt;태그&gt; &lt;접두사&gt; [전달대상_이메일]</code>',
    addInvalidTag: (allowed: string, input: string) =>
      `❌ <b>추가 실패:</b> 태그는 다음 중 하나여야 합니다: [${allowed}].\n입력한 값: 「<code>${input}</code>」.`,
    addInvalidPrefix: (prefix: string) =>
      `❌ <b>추가 실패:</b> 접두사 「<code>${prefix}</code>」이(가) 유효하지 않습니다. 영문, 숫자, 마침표(.), 하이픈(-)만 허용됩니다.`,
    addSuccess: (prefix: string, tag: string, forward: string) =>
      `✅ <b>새 라우팅 규칙이 성공적으로 추가되었습니다!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `📬 <b>대상 접두사:</b> <code>${prefix}</code>\n` +
      `🏷️ <b>페르소나 태그:</b> ${tag}\n` +
      `📥 <b>전달 대상:</b> <code>${forward || '(TG 단독 푸시)'}</code>\n\n` +
      `💡 <i>Catch-all 라우팅이 이 접두사로 들어오는 이메일을 규칙에 따라 즉시 분류합니다.</i>`,
    delHelpTitle: '💡 <b>【 라우팅 규칙 삭제 안내 】</b>',
    delHelpUsage: '<b>사용법:</b> <code>del &lt;접두사&gt;</code>\n<b>예시:</b> <code>del blog</code>',
    delNotFound: (prefix: string) =>
      `⚠️ <b>규칙 없음:</b> KV에서 접두사 <code>${prefix}</code>에 해당하는 규칙을 찾을 수 없습니다.`,
    delConfirmPrompt: (prefix: string, tag: string, forward: string) =>
      `⚠️ <b>라우팅 규칙을 삭제하시겠습니까?</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `📬 <b>접두사:</b> <code>${prefix}</code>\n` +
      `🏷️ <b>현재 태그:</b> ${tag}\n` +
      `📥 <b>전달 대상:</b> <code>${forward || '(없음)'}</code>\n\n` +
      `⚠️ <i>삭제를 확정하려면 아래 버튼을 터치하세요. KV에서 영구 삭제됩니다!</i>`,
    delBtnConfirm: '🔴 삭제 확인',
    delBtnCancel: '⚪ 취소',
    delAlertDeleted: '데이터베이스에서 영구 삭제되었습니다',
    delAlertNotFound: '규칙을 찾을 수 없습니다',
    delSuccessText: (prefix: string) =>
      `🗑️ <b>규칙이 성공적으로 삭제되었습니다!</b>\n━━━━━━━━━━━━━━━━━━\n접두사 <code>${prefix}</code>의 라우팅 규칙이 KV에서 완전히 제거되었습니다.`,
    delNotFoundText: (prefix: string) =>
      `⚠️ <b>삭제 실패:</b> 데이터베이스에서 <code>${prefix}</code>을(를) 찾을 수 없습니다.`,
    delAlertCancelled: '작업이 취소되었습니다',
    delCancelledText: (prefix: string) =>
      `❌ 취소됨. <code>${prefix}</code> 규칙은 유지됩니다.`,
  },

  setupCommand: {
    startWizardText:
      `🚀 <b>【 cf-mail2tg-aibot 빠른 설정 마법사 (1/2) 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `빠른 설정 마법사에 오신 것을 환영합니다! 2단계에 걸쳐 핵심 설정을 구성합니다.\n` +
      `💡 <i>단계를 건너뛰려면 <code>skip</code>을 입력하고, 언제든지 종료하려면 <code>/cancel</code>을 보내세요.</i>\n\n` +
      `<b>1단계: 백업 전달 이메일 구성</b>\n` +
      `수신된 이메일을 기본 사서함(예: Gmail)으로 안정적으로 전달합니다.\n` +
      `⚠️ <i>해당 주소가 Cloudflare Email Routing ➔ Destination addresses에 등록 및 인증되어 있는지 확인하세요!</i>\n\n` +
      `👉 <b>목적지 이메일 주소를 직접 답장으로 입력하거나</b>(예: <code>yourname@gmail.com</code>), <code>skip</code>을 보내세요:`,
    cancelSuccess:
      `❌ <b>설정 마법사를 종료했습니다</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `진행 중이던 설정 세션이 초기화되었습니다. 언제든지 <code>/setup</code>으로 다시 시작할 수 있습니다.`,
    skipStep1Text:
      `⏭️ <b>백업 전달 이메일 설정을 건너뛰었습니다.</b>\n\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `🚀 <b>【 빠른 설정 마법사 (2/2) · AI 공급업체 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>2단계: AI 공급업체 및 API 키 선택 (선택 사항)</b>\n` +
      `스마트 분류, 인증번호 추출, 요약 및 번역에 사용됩니다.\n` +
      `• <b>Workers AI</b>: 완전 무료 · 키 불필요 (탭하여 즉시 완료!)\n` +
      `• <b>기타 공급업체</b>: 아래에서 선택 후 API 키 입력 (언제든지 <code>/provider</code>로 변경 가능)\n\n` +
      `👉 아래에서 AI 공급업체를 선택하거나, 로컬 규칙만 사용하려면 <code>skip</code>을 보내세요:`,
    formatErrorStep1: (input: string) =>
      `❌ <b>유효하지 않은 이메일 주소 형식입니다!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `입력한 값: <code>${input}</code>\n` +
      `올바른 이메일 형식을 입력하거나(예: <code>mymail@gmail.com</code>), <code>skip</code>을 보내세요:`,
    successStep1Text: (email: string) =>
      `✅ <b>백업 전달 이메일이 성공적으로 바인딩되었습니다!</b>\n` +
      `저장된 대상 주소: <code>${email}</code>\n\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `🚀 <b>【 빠른 설정 마법사 (2/2) · AI 공급업체 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>2단계: AI 공급업체 및 API 키 선택 (선택 사항)</b>\n` +
      `스마트 분류, 인증번호 추출, 요약 및 번역에 사용됩니다.\n` +
      `• <b>Workers AI</b>: 완전 무료 · 키 불필요 (탭하여 즉시 완료!)\n` +
      `• <b>기타 공급업체</b>: 아래에서 선택 후 API 키 입력 (언제든지 <code>/provider</code>로 변경 가능)\n\n` +
      `👉 아래에서 AI 공급업체를 선택하거나, 로컬 규칙만 사용하려면 <code>skip</code>을 보내세요:`,
    step2Card:
      `🚀 <b>【 빠른 설정 마법사 (2/2) · AI 공급업체 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>2단계: AI 공급업체 및 API 키 선택 (선택 사항)</b>\n` +
      `스마트 분류, 인증번호 추출, 요약 및 번역에 사용됩니다.\n` +
      `• <b>Workers AI</b>: 완전 무료 · 키 불필요 (탭하여 즉시 완료!)\n` +
      `• <b>기타 공급업체</b>: 아래에서 선택 후 API 키 입력 (언제든지 <code>/provider</code>로 변경 가능)\n\n` +
      `👉 아래에서 AI 공급업체를 선택하거나, 로컬 규칙만 사용하려면 <code>skip</code>을 보내세요:`,
    skipStep2Text: (fwdText: string, mmxText: string) =>
      `⏭️ <b>AI 설정을 건너뛰었습니다.</b>\n\n` +
      `🎉 <b>【 설정 완료 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• 백업 전달 이메일: ${fwdText}\n` +
      `• AI 이메일 분석: ${mmxText}\n\n` +
      `💡 <i>언제든지 <code>/provider</code>로 AI 공급업체를 전환할 수 있습니다.</i>`,
    keyEmptyError:
      `❌ <b>API 키는 비어 있을 수 없습니다!</b>\n올바른 API 키를 답장으로 입력하거나 <code>skip</code>을 보내세요:`,
    successStep2Text: (maskedKey: string, fwdText: string) =>
      `✅ <b>AI API 키가 저장되었습니다:</b> <code>${maskedKey}</code>\n\n` +
      `🎉 <b>【 설정 완료 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• 백업 전달 이메일: ${fwdText}\n` +
      `• AI 이메일 분석: ✅ 준비 완료 (<code>${maskedKey}</code>)\n\n` +
      `💡 <i>아래 버튼을 눌러 제어판이나 사용 가이드를 열어보세요.</i>`,
    kvRequiredError: `⚠️ <b>시스템 오류:</b> MAIL_ROUTES_KV 데이터베이스가 바인딩되지 않았습니다. 마법사를 시작할 수 없습니다.`,
    notConfiguredPureTg: '⚪ 미구성 (순수 TG 단일 트랙)',
    notConfiguredRegexFallback: '⚪ 미구성 (로컬 정규식 폴백)',
    readyWithMask: (masked: string) => `✅ 준비 완료 (<code>${masked}</code>)`,
    btnWorkersAiFree: '⚡ Workers AI (무료·키 불필요)',
    btnSkipStep: '⏭️ 이 단계 건너뛰기',
    step2FreeCompleteText: (providerName: string, model: string, fwdText: string) =>
      `✅ <b>무료 에지 AI가 활성화되었습니다:</b> <b>${providerName}</b>\n\n` +
      `🎉 <b>【 설정 완료 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• 백업 전달 이메일: ${fwdText}\n` +
      `• AI 공급업체: <b>${providerName}</b> (<code>${model}</code>)\n` +
      `• 키 상태: 🟢 키 불필요 · 준비 완료\n\n` +
      `💡 <i>언제든지 <code>/provider</code>로 다른 공급업체로 전환할 수 있습니다.</i>`,
    step3KeyPrompt: (providerName: string, model: string) =>
      `🔑 <b>【 빠른 설정 (2/2) · API 키 입력 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• 선택한 공급업체: <b>${providerName}</b>\n` +
      `• 기본 모델: <code>${model}</code>\n\n` +
      `👉 이 공급업체의 <b>API 키</b>를 답장으로 입력하세요(보안을 위해 메시지는 자동 삭제됩니다). 나중에 설정하려면 <code>skip</code>:`,
    successStep3Text: (providerName: string, model: string, maskedKey: string, fwdText: string) =>
      `✅ <b>AI API 키가 저장되었습니다:</b> <code>${maskedKey}</code>\n\n` +
      `🎉 <b>【 설정 완료 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• 백업 전달 이메일: ${fwdText}\n` +
      `• AI 공급업체: <b>${providerName}</b> (<code>${model}</code>)\n` +
      `• AI 상태: ✅ 준비 완료 (<code>${maskedKey}</code>)\n\n` +
      `💡 <i>아래 버튼을 눌러 제어판이나 사용 가이드를 열어보세요.</i>`,
    step2InvalidProvider: '⚠️ 위 버튼을 눌러 AI 공급업체를 선택하거나 <code>1~9</code> / 공급업체명 또는 <code>skip</code>을 입력하세요:',
    freeNoKeyStatus: '🟢 무료 · 키 불필요 (준비 완료)',
  },

  emailCard: {
    intentTags: {
      验证: '인증',
      营销: '마케팅',
      告警: '보안 경고',
      账单: '청구/결제',
      工作: '업무',
      日常: '일상',
      业务: '업무',
      通知: '알림',
    },
    personaTags: {
      个人: '개인',
      客服: '고객지원',
      商务: '비즈니스',
      产品: '제품',
      通用: '일반',
      免费产品: '무료 제품',
      付费产品: '유료 제품',
      商业支持: '상용 기술지원',
    },
    newEmailTitle: (intentTag: string, targetName: string) =>
      `<b>【새 이메일 · ${intentTag} · ${targetName}】</b>`,
    verificationCode: '인증번호',
    copyHint: '터치하여 복사',
    businessType: '수신 신원',
    recipientDomain: '수신 도메인',
    targetEmail: '수신 사서함',
    senderFrom: '발신자',
    authSPFDKIMPass: '🛡️ <b>인증:</b> <code>SPF/DKIM 통과</code>',
    authSPFOnly: '🛡️ <b>인증:</b> <code>SPF 통과 · DKIM 누락</code>',
    authDKIMOnly: '🛡️ <b>인증:</b> <code>SPF 누락 · DKIM 통과</code>',
    authFailed: '🚨 <b>인증:</b> <code>SPF/DKIM 실패 (스푸핑 의심)</code>',
    authUnknown: '🛡️ <b>인증:</b> <code>알 수 없는 서명</code>',
    aiRfcUnsubShortCircuit: '🏷️ <b>규칙:</b> <code>수신거부 헤더 (AI 생략)</code>',
    aiWhitelistShortCircuit: '⭐ <b>화이트리스트:</b> <code>통과 (AI 생략)</code>',
    aiKeywordShortCircuit: (keyword: string) =>
      `🏷️ <b>규칙:</b> <code>키워드 [${keyword}] (AI 생략)</code>`,
    aiMarketing: '🤖 <b>분류:</b> <code>마케팅 (무음)</code>',
    aiVerification: '🤖 <b>분류:</b> <code>인증번호 (우선)</code>',
    aiSecurity: '🤖 <b>분류:</b> <code>보안 경고 (긴급)</code>',
    aiBilling: '🤖 <b>분류:</b> <code>청구/결제 (알림)</code>',
    aiNotification: '🤖 <b>분류:</b> <code>시스템 알림 (무음)</code>',
    aiWork: '🤖 <b>분류:</b> <code>업무 (알림)</code>',
    aiDaily: '🤖 <b>분류:</b> <code>일상 (알림)</code>',
    aiImportant: '🤖 <b>분류:</b> <code>중요 (알림)</code>',
    aiErrorFallback: (detail: string) =>
      `🤖 <b>AI 상태:</b> <code>⚠️ 오류: ${detail} (기본 알림)</code>`,
    aiRegexVerification: '🏷️ <b>규칙:</b> <code>인증번호 일치 (알림)</code>',
    subjectLabel: '제목',
    noSubject: '(제목 없음)',
    unknownSender: '알 수 없는 발신자',
    attachmentsLabel: '첨부파일',
    attachmentsSynced: '백업 사서함 동기화 완료',
    attachmentsUnit: (count: number) => ` 등 (총 ${count}개 파일)`,
    unnamedAttachment: '이름 없는 파일',
    snippetLabel: '본문 미리보기',
    noTextContent: '(텍스트 본문 내용 없음)',
    snippetFolded: (max: number) => `... (앞 ${max}자만 표시)`,
    backupStatusLabel: '전달 상태',
    backupSynced: (base: string, alias?: string) =>
      `<code>전달됨 ${base}${alias ? ` · ${alias}` : ''}</code>`,
    backupFailed: (error: string) => `<code>⚠️ 전달 실패 (${error})</code>`,
    backupPureTG: '<code>TG 전용 모드</code>',
    replyContactLabel: '답장 대상',
    btnReply: '↩️ 답장',
    btnViewFull: '📖 전체',
    btnLocateKeywords: '🔎 원본 검색',
    locateTitle: '🔎 <b>【 백업 메일 검색 키워드 】</b>',
    locateTip: '아래 코드를 눌러 복사한 뒤 Gmail 검색창에 붙여넣으면 원본 메일을 바로 찾을 수 있습니다:',
    locateExactLabel: '정확히 일치 (추천)',
    locateFallbackLabel: '발신자 + 제목',
    btnOpenGmailSearch: '🌐 Gmail 웹에서 검색',
  },

  securityAlerts: {
    reasonLabel: '사유',
    actionLabel: '방어 조치',
    triggerLabel: '차단 사유',
    defenseStatusLabel: '방어 상태',
    sizeCapTitle: '이메일 게이트웨이 · 용량 제한 초과 차단',
    sizeCapReason: (size: string, cap: string) =>
      `이메일 크기가 <b>${size}</b>(으)로 게이트웨이 상한선(${cap})을 초과했습니다.`,
    sizeCapAction:
      'SMTP 552 코드로 거부되었습니다. <b>백업 사서함으로 전달되지 않음 (저장 공간 0 소모).</b>',
    sizeCapTip: '팁: 대용량 첨부파일 전송 시 클라우드 드라이브 또는 GitHub 릴리스 링크 사용을 권장합니다.',
    attachmentTitle: '이메일 게이트웨이 · 첨부파일 보안 방어 차단',
    attachmentReason: '첨부파일 보안 정책 위반',
    attachmentDetected: '감지된 첨부파일',
    attachmentAction:
      'SMTP 550 코드로 거부되었습니다. <b>백업 사서함으로 전달되지 않음 (저장 공간 0 소모).</b>',
    rateLimitTitle: '이메일 게이트웨이 · 수신 빈도 제한 경고',
    rateLimitHighFreqSender: '고빈도 발신자',
    rateLimitReason: '단위 시간당 수신 빈도가 임계값을 초과했습니다.',
    rateLimitStatusForwarded: (base: string, alias?: string) =>
      `이메일이 백업 사서함으로 안전하게 전달되었습니다 (<code>${base}</code>${alias ? ` · 별칭 <code>${alias}</code>` : ''})`,
    rateLimitStatusFailed: (error: string) => `⚠️ 전달 실패: ${error}`,
    rateLimitStatusPureTG: '순수 TG 알림 모드 (백업 사서함 미구성)',
    rateLimitTip: '스팸 홍수 및 TG 429 에러 방지를 위해 해당 발신자의 Telegram 푸시가 일시적으로 무음 처리됩니다.',
  },

  replyCard: {
    promptTitle: '✉️ <b>이메일 답장</b>',
    successTitle: '✅ <b>답장 발송됨</b>',
    errorTitle: '❌ <b>답장 실패</b>',
    labelFrom: '보낸 사람',
    labelTo: '받는 사람',
    labelSubject: '제목',
    labelCert: 'Message-ID',
    labelSummary: '답장 내용',
    inputPrompt: '💬 <i>답장 내용을 보내세요 (텍스트, 사진, 파일, 스티커 지원):</i>',
    cancelTip: '',
    footerNote: '',
    toastActivated: '답장 모드가 활성화되었습니다. 내용을 입력하세요',
    emptyBodyError: '❌ 답장 본문은 비어 있을 수 없습니다. 텍스트를 입력하세요:',
    noKeySessionTerminated: '❌ Resend API Key가 없어 답장 세션이 종료되었습니다.',
    noKeyCard:
      `⚠️ <b>【 발신 키 미설정 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Resend API Key가 설정되지 않아 답장을 보낼 수 없습니다.\n\n` +
      `💡 <b>빠른 설정:</b>\n` +
      `1. resend.com에서 API Key 발급\n` +
      `2. 봇에 전송: <code>/setkey resend re_xxxxxx</code>\n` +
      `설정 후 원터치 답장이 가능합니다!`,
    replyFailedCard: (error: string) =>
      `❌ <b>【 답장 발송 실패 】</b>\n• <b>오류 상세:</b> <code>${error}</code>`,
    sessionExpiredToast: '❌ 답장 세션이 만료되었습니다. 답장을 다시 눌러주세요',
  },

  composeCard: {
    selectSenderTitle: '✉️ <b>메일 쓰기 · 발신자 선택</b>',
    selectSenderPrompt: '발신 계정을 선택하거나 커스텀 접두사를 입력하세요:',
    selectSenderTip: '<i>💡 아래 버튼을 탭하여 선택하세요:</i>',
    stepToTitle: '✉️ <b>메일 쓰기 (1/3) 받는 사람</b>',
    stepToPrompt: '💬 <i>받는 사람 이메일 입력 (예: alice@example.com):</i>',
    stepToSuggestPrompt: '💡 <i>연락처를 탭하거나 새 이메일 주소를 입력하세요:</i>',
    recipientTagWhitelist: '⭐ 화이트리스트:',
    recipientTagOutbound: '📤 최근 발신:',
    recipientTagInbound: '📥 최근 수신:',
    btnWhitelistContacts: (count: number) => `⭐ 화이트리스트 (${count})`,
    btnRecentContacts: (count: number) => `🕒 최근 연락처 (${count})`,
    btnBackSuggested: '⬅️ 추천으로',
    btnPagePrev: '⬅️ 이전',
    btnPageNext: '다음 ➡️',
    toViewWhitelistHeader: (count: number, page: number, totalPages: number) =>
      `• <b>⭐ 화이트리스트 연락처:</b> 총 ${count}개 (${page}/${totalPages}페이지)`,
    toViewRecentHeader: (count: number, page: number, totalPages: number) =>
      `• <b>🕒 최근 연락처:</b> 총 ${count}개 (${page}/${totalPages}페이지)`,
    toViewEmptyWhitelist: '화이트리스트 이메일 연락처가 없습니다',
    toViewEmptyRecent: '최근 연락처 기록이 없습니다',
    stepSubjectTitle: '✉️ <b>메일 쓰기 (2/3) 제목</b>',
    stepSubjectPrompt: '💬 <i>이메일 제목 입력:</i>',
    stepBodyTitle: '✉️ <b>메일 쓰기 (3/3) 본문</b>',
    stepBodyPrompt: '💬 <i>이메일 본문을 입력하세요 (텍스트, 사진, 파일, 스티커 지원):</i>',
    confirmTitle: '🚀 <b>【 메일 발송 최종 확인 】</b>',
    confirmPrompt: '<i>사진/파일/스티커를 추가로 보내 첨부하거나, 확인 후 발송을 누르세요</i>',
    confirmCountdownPrompt: (seconds: number) =>
      `⏳ <b>${seconds}초 후 자동 발송됩니다</b>\n<i>아래 버튼으로 즉시 발송, 일시정지 또는 취소할 수 있습니다</i>`,
    confirmCountdownPausedPrompt: '⏸ <b>자동 발송이 일시정지됨</b>\n<i>확인 후 수동으로 발송하거나 취소하세요</i>',
    btnPauseAutoSend: '⏸ 자동 발송 일시정지',
    toastAutoSendPaused: '⏸ 자동 발송이 일시정지되었습니다',
    unconfirmedReminderCard: (to: string, subject: string, seconds: number) =>
      `⏰ <b>【 발송 확인 알림 】</b>\n━━━━━━━━━━━━━━━━━━\n확인 대기 중인 메일이 <code>${seconds}</code>초 경과했습니다:\n• <b>받는 사람:</b> <code>${to}</code>\n• <b>제목:</b> <b>${subject}</b>\n━━━━━━━━━━━━━━━━━━\n<i>아래 버튼으로 바로 발송하거나 취소할 수 있습니다</i>`,
    successTitle: '✅ <b>메일 발송됨</b>',
    errorTitle: '❌ <b>발송 실패</b>',
    btnConfirmSend: '🚀 발송',
    btnCancel: '❌ 취소',
    btnCustomPrefix: '✍️ 커스텀 접두사',
    customPrefixTitle: '✍️ <b>【 새 메일 작성 · 커스텀 발신 접두사 】</b>',
    customPrefixPrompt: '💬 <i>사용할 발신자 접두사를 입력하세요 (예: hello, dev):\n발신 주소는 <code>&lt;prefix&gt;@domain</code> 형식이 됩니다</i>',
    customPrefixDomainLabel: (domain: string) => `🌐 <b>발신 도메인:</b> <code>@${domain}</code>`,
    customPrefixBody: (domain: string) =>
      `💬 <i>사용할 발신자 접두사를 입력하세요 (예: hello, dev):</i>\n` +
      `발신 주소는 <code>&lt;prefix&gt;@${domain}</code>로 조합됩니다.\n\n` +
      `<i>(/cancel 또는 아래 버튼으로 언제든지 취소)</i>`,
    invalidEmailAlert: '❌ 이메일 주소 형식이 올바르지 않습니다. 다시 입력(예: alice@example.com)하거나 /cancel로 취소하세요.',
    invalidPrefixAlert: '❌ 접두사 형식이 올바르지 않습니다 (영문, 숫자, 점, 하이픈, 밑줄만 가능). 다시 입력하거나 /cancel로 취소하세요.',
    noApiKeyAlert: '⚠️ Resend API Key가 설정되지 않아 메일을 발송할 수 없습니다.',
    noKeyCard:
      `⚠️ <b>【 Resend API Key 미설정 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<code>RESEND_API_KEY</code>가 설정되지 않아 메일을 발송할 수 없습니다.\n\n` +
      `💡 <b>설정 안내:</b>\n` +
      `1. <a href="https://resend.com/api-keys">Resend 콘솔</a>에서 API Key 발급;\n` +
      `2. 명령어 전송: <code>/setkey resend re_xxxxxx</code> 즉시 적용;\n` +
      `3. 또는 Cloudflare Workers 환경 변수로 <code>RESEND_API_KEY</code> 바인딩.`,
    senderPickedToast: (sender: string) => `발신자 선택: ${sender}`,
    recipientPickedToast: (recipient: string) => `받는 사람 선택: ${recipient}`,
    sessionExpiredToast: '⚠️ 작성 세션이 만료되었습니다. 다시 시작해 주세요',
    invalidRecipientToast: '⚠️ 유효하지 않은 수신자 주소입니다',
    sameAddressToast: '⚠️ 발신자와 수신자 주소가 동일할 수 없습니다',
    emptyBodyPrompt: '❌ 본문은 비어 있을 수 없습니다. 내용을 입력하거나 사진/파일을 보내세요 (/cancel 취소).',
    attachmentSummaryLine: (count: number, names: string, size: string) =>
      `• <b>첨부 ${count}개:</b> ${names} (${size})`,
    bodyPreviewLabel: '📝 <b>본문 미리보기:</b>',
    summaryLabel: '📝 <b>메일 요약:</b>',
    errorDetailLabel: '오류 상세',
    resendErrorTip: '💡 <i>Resend 콘솔에서 발신 도메인 인증을 확인하거나 /setkey resend로 키를 확인하세요.</i>',
    resendSetKeyPrompt:
      '🔑 <b>【 Resend API Key 설정 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '💬 <i>Resend API Key(예: <code>re_123456789...</code>)를 전송해 주세요:</i>\n\n' +
      '<i>(/cancel 전송 시 취소)</i>',
    resendKeyEmptyError: '❌ 키는 비어 있을 수 없습니다. 유효한 API Key를 보내주세요:',
    resendKeyBound: (maskedKey: string) =>
      `✅ <b>Resend API Key가 저장되었습니다!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `KV에 저장됨, 미리보기: <code>${maskedKey}</code>\n` +
      `이제 <code>/send</code> 또는 원터치 답장을 사용할 수 있습니다.\n`,
    resendSetCmdHelp:
      '🔑 <b>【 Resend 발신 키 설정 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '사용법: <code>/setresend re_your-api-key</code>\n\n' +
      '또는 메뉴에서 설정할 수 있습니다.',
    resendSetCmdSuccess: (maskedKey: string) =>
      `✅ <b>Resend API Key 설정 완료!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `미리보기: <code>${maskedKey}</code>\n` +
      `이제 <code>/send</code>로 새 메일을 작성하거나 알림 카드에서 바로 답장할 수 있습니다!\n`,
  },

  senderProfile: {
    btnManageProfiles: '🪪 발신 프로필 설정',
    menuTitle: '🪪 <b>【 발신 프로필 및 프리셋 관리 】</b>',
    menuDesc: '라우트별로 발신자 이름, 서명, 직함, 연락처, 바닥글, Reply-To, 기본 BCC를 설정할 수 있습니다. 미설정 라우트는 전역 기본값을 상속합니다.',
    menuNotConfigured: '미설정',
    menuCustomConfigured: '✅ 개별 설정됨',
    menuInheritDefault: '기본값 상속',
    statusLabel: '상태',
    btnGlobalDefault: '🌐 전역 기본 프로필',
    detailTitle: (target: string) => `🪪 <b>【 발신 프로필 · ${target} 】</b>`,
    sourceCustom: '개별 설정',
    sourceDefault: '전역 기본 상속',
    sourceEmpty: '미설정',
    labelDisplayName: '발신자 이름',
    labelClosing: '맺음말',
    labelSignOff: '서명자 이름',
    labelTitleOrOrg: '직함 / 팀',
    labelContact: '연락처 / URL',
    labelFooter: '바닥글',
    labelGreeting: '인사말',
    labelReplyTo: 'Reply-To',
    labelBcc: '기본 BCC',
    notSet: '<i>미설정</i>',
    btnEditDisplayName: '✏️ 발신자 이름',
    btnEditSignature: '✍️ 맺음말/서명',
    btnEditTitle: '🏷️ 직함/팀',
    btnEditContact: '🔗 연락처',
    btnEditFooter: '📌 바닥글',
    btnEditGreeting: '👋 인사말',
    btnEditHeaders: '↩️ Reply-To / BCC',
    btnBulkTemplate: '📝 일괄 템플릿',
    btnApplyPreset: '🎭 프리셋 적용',
    btnResetProfile: '🗑️ 초기화',
    btnBackProfiles: '🔙 목록으로',
    presetTitle: (target: string) => `🎭 <b>【 프리셋 선택 · ${target} 】</b>`,
    presetPersonal: '👤 개인',
    presetSupport: '🎧 고객지원',
    presetBusiness: '💼 비즈니스',
    presetMinimal: '✨ 미니멀',
    presetApplied: (name: string) => `✅ 프리셋 적용됨: ${name}`,
    resetSuccess: '✅ 개별 프로필을 지우고 기본 상속으로 복원했습니다.',
    editFieldPrompt: (fieldLabel: string, currentVal: string) =>
      `✏️ 새 <b>${fieldLabel}</b> 내용을 입력하세요:\n현재 값: <code>${currentVal || '미설정'}</code>\n\n<i>💡 비우려면 <code>clear</code>, 취소하려면 /cancel 을 입력하세요.</i>`,
    editHeadersPrompt: (replyTo: string, bcc: string) =>
      `↩️ <b>Reply-To 및 기본 BCC</b>를 입력하세요:\n<code>Reply-To: ${replyTo || ''}</code>\n<code>BCC: ${bcc || ''}</code>\n\n<i>💡 비워 두면 삭제되며, 여러 BCC는 쉼표로 구분하세요. /cancel 취소.</i>`,
    editSignaturePrompt: (closing: string, signOff: string) =>
      `✍️ <b>맺음말과 서명자 이름</b>을 입력하세요:\n<code>Closing: ${closing || ''}</code>\n<code>Sign-off: ${signOff || ''}</code>\n\n<i>💡 비워 두면 삭제되며, 서명자 이름이 비면 발신자 이름을 사용합니다.</i>`,
    bulkPromptTitle: (target: string) => `📝 <b>【 일괄 템플릿 설정 · ${target} 】</b>`,
    bulkPromptHint: '아래 템플릿을 복사해 수정한 뒤 답장하세요 (비우거나 <code>none</code> 입력 시 삭제, /cancel 취소):',
    bulkSuccess: (target: string) => `✅ <b>${target}</b> 발신 프로필이 업데이트되었습니다!`,
    bulkInvalidEmail: (field: string, val: string) => `❌ <b>${field}</b> 이메일 형식이 잘못되었습니다: <code>${val}</code>`,
    editSuccess: (fieldLabel: string) => `✅ <b>${fieldLabel}</b> 업데이트 완료!`,
    invalidEmailError: '❌ 올바르지 않은 이메일 형식입니다. 다시 입력하세요:',
    togDisplayName: '발신자명',
    togSignature: '서명',
    togFooter: '바닥글',
    togGreeting: '인사말',
    togReplyTo: 'Reply-To',
    togBcc: 'BCC',
    unconfiguredSuffix: '(미설정)',
    alertUnconfigured: (part: string) => `⚠️ 이 라우트에는 "${part}" 항목이 아직 설정되지 않았습니다.`,
    alertSessionExpired: '⚠️ 확인 카드가 만료되었습니다. 최신 창을 사용하거나 다시 시작하세요.',
    previewFrom: '발신자명',
    previewReplyTo: 'Reply-To',
    previewBcc: '기본 BCC',
    previewSignature: '서명 미리보기',
    previewGreeting: '인사말',
    previewFooter: '바닥글 미리보기',
    replyConfirmTitle: '📨 <b>【 답장 최종 확인 】</b>',
  },

  inbox: {
    title: (page) => `📬 <b>【 최근 메일 색인 · ${page} 페이지 】</b>`,
    filterSummary: (dirLabel, timeLabel, mktLabel, count) =>
      `🔎 <b>보기:</b> ${dirLabel} · ${timeLabel} · ${mktLabel} (총 <b>${count}</b>건)`,
    dirInbound: '수신만',
    dirAll: '전체',
    dirOutbound: '발신만',
    timeAll: '전체 기간',
    timeToday: '오늘',
    time7d: '최근 7일',
    time30d: '최근 30일',
    mktAll: '광고 포함',
    mktNonMkt: '광고 제외',
    mktOnly: '광고만',
    btnHideMkt: '🚫 광고 숨기기',
    btnShowMkt: '📢 광고 표시',
    btnPageSize: (size) => `📄 ${size}건`,
    btnPrev: '⬅️ 이전',
    btnNext: '다음 ➡️',
    btnRefresh: '🔄 새로고침',
    btnExportFiltered: '📦 필터 내보내기',
    emptyList: '📭 <i>현재 조건에 맞는 메일이 없습니다.</i>',
    emptyPreview: '(본문 미리보기 없음)',
    dbNotReady: '⚠️ <b>D1 미연결:</b> Cloudflare D1 (<code>env.DB</code>)이 바인딩되지 않아 조회할 수 없습니다.',
    footerTip: '메일을 눌러 상세 보기:',
    toastSentCard: '📨 메일 상세 카드를 전송했습니다',
    toastNotFound: '❌ 메일 기록을 찾을 수 없습니다',
    toastSessionExpired: '⏳ 세션이 만료되어 새로고침 중...',
    toastRefreshed: '🔄 새로고침 완료',
    replayArchiveBadge: (timeStr) => `🕰️ <b>보관함:</b> <code>${timeStr}</code>`,
    time90d: '최근 90일',
    authAll: '전체',
    authVerified: 'SPF+DKIM 통과',
    authUnverified: '인증 오류',
    btnFilterPanel: '🔍 필터',
    btnClearFilters: '🧹 필터 초기화',
    btnBackFilter: '🔙 필터로 돌아가기',
    btnFilterTime: '기간',
    btnFilterRoute: '라우트',
    btnFilterIntent: '분류',
    btnFilterAttr: '속성/방향',
    btnFilterSender: '발신자',
    btnFilterKeyword: '키워드',
    btnApplyFilters: (count) => `✅ 결과 보기 (${count})`,
    filterPanelTitle: '🔍 <b>메일 필터</b>',
    filterMatchedCount: (count) => `📊 <b>일치 건수:</b> <b>${count.toLocaleString('en-US')}</b>건`,
    filterAllRoutes: '전체 라우트',
    filterAllIntents: '전체 분류',
    filterUnlimited: '제한 없음',
    filterNone: '없음',
    badgeAll: '전체',
    badgeSet: '설정됨',
    badgeUnlimited: '무관',
    badgeNone: '없음',
    labelTime: '기간',
    labelDirection: '방향',
    labelRoutes: '수신 라우트',
    labelSender: '발신자/도메인',
    labelIntents: '메일 분류',
    labelAttributes: '광고/인증',
    labelKeyword: '키워드',
    subMenuTimePrompt: '📅 <b>【 기간 선택 】</b>\n━━━━━━━━━━━━━━━━━━\n기간 프리셋을 선택하거나 UTC 날짜를 입력하세요:',
    subMenuRoutePrompt: '🔀 <b>【 수신 라우트 필터 (다중 선택) 】</b>\n━━━━━━━━━━━━━━━━━━\n라우트 접두사를 선택하거나 전체 주소를 입력하세요:',
    subMenuSenderPrompt: '👤 <b>【 발신자별 필터 (다중 선택) 】</b>\n━━━━━━━━━━━━━━━━━━\n🕒 최근 발신자 / 🔥 자주 온 발신자 (눌러서 선택 또는 직접 입력):',
    subMenuIntentPrompt: '🏷️ <b>【 메일 분류별 필터 (다중 선택) 】</b>\n━━━━━━━━━━━━━━━━━━\n포함할 메일 분류를 선택하세요 (미선택 시 전체):',
    btnManualSenderInput: '✏️ 이메일/@도메인 직접 입력',
    btnClearSender: '🧹 발신자 초기화',
    noSenderSuggestions: '발신자 기록이 없습니다. 아래 버튼으로 직접 입력하세요.',
    subMenuAttrPrompt: '🛡️ <b>【 속성, 인증 및 수발신 방향 】</b>\n━━━━━━━━━━━━━━━━━━\n버튼을 눌러 조건을 순환 전환하세요:',
    inputPromptDate: '📅 <b>【 사용자 지정 기간 (UTC) 】</b>\n━━━━━━━━━━━━━━━━━━\n예: <code>2026-11-01 ~ 2026-12-09</code> 또는 <code>2026-12-01</code>\n<code>clear</code> 초기화, <code>/cancel</code> 취소.',
    inputPromptSender: '👤 <b>【 발신자 / 도메인 입력 】</b>\n━━━━━━━━━━━━━━━━━━\n예: <code>@github.com</code> 또는 <code>billing@stripe.com</code> (쉼표 구분)\n<code>clear</code> 초기화, <code>/cancel</code> 취소.',
    inputPromptKeyword: '🔍 <b>【 검색 키워드 입력 】</b>\n━━━━━━━━━━━━━━━━━━\n제목, 본문 또는 AI 요약에서 검색할 단어를 입력하세요:\n<code>clear</code> 초기화, <code>/cancel</code> 취소.',
    inputPromptRoute: '🔀 <b>【 라우트 접두사 또는 수신 주소 입력 】</b>\n━━━━━━━━━━━━━━━━━━\n예: <code>support, billing</code> 또는 <code>vip@example.com</code>\n<code>clear</code> 초기화, <code>/cancel</code> 취소.',
    btnCancelInput: '❌ 입력 취소',
    toastFiltersCleared: '🧹 모든 필터가 초기화되었습니다',
    btnViewInbox: '📬 최근 메일',
  },

  attachments: {
    unsupportedType: (ext: string) =>
      `지원하지 않는 파일 형식 (.${ext || '없음'}). 허용: 이미지, PDF, TXT/MD/CSV/JSON, ZIP, Office 문서`,
    fileTooLarge: (sizeMb: string, maxMb: number) =>
      `파일이 너무 큽니다 (${sizeMb}MB). 첨부당 최대 ${maxMb}MB`,
    magicMismatchPhoto: '이미지 내용 검증에 실패했습니다',
    magicMismatchExt: (ext: string) => `파일 내용이 .${ext} 확장자와 일치하지 않습니다`,
    telegramTooBig: 'Telegram Bot 20MB 다운로드 한도를 초과했습니다',
    telegramFetchFailed: 'Telegram에서 파일을 가져올 수 없습니다. 다시 보내주세요',
    exceedsLimit: (limitMb: string) => `파일이 ${limitMb}MB 한도를 초과했습니다`,
    downloadFailed: '파일 다운로드에 실패했습니다. 다시 보내주세요',
    emptyFile: '파일이 비어 있습니다',
    downloadTimeout: '첨부파일 다운로드 시간 초과 또는 네트워크 오류입니다',
    dbNotBound: '❌ D1 데이터베이스가 연결되지 않아 첨부파일을 임시 저장할 수 없습니다.',
    outboundDisabled: '발신 첨부파일 기능이 관리자에 의해 비활성화되었습니다',
    tooManyAttachments: (max: number) => `❌ 최대 ${max}개의 첨부파일만 지원됩니다. 먼저 전송하거나 비워주세요.`,
    retryOrCancel: '다시 보내거나 취소를 눌러주세요.',
    clearedPrompt: '🗑 첨부파일을 비웠습니다. 본문이나 파일을 다시 보내주세요.',
    emptyBodyAndAttachments: '❌ 본문과 첨부파일이 모두 비어 있습니다. 답장을 다시 눌러주세요.',
    inboundPhotoLabel: '첨부 이미지',
    inboundDocLabel: '이메일 첨부',
    inboundEmailSubjectLabel: '해당 메일:',
    inboundAlbumHeader: (count: number) => `🖼️ <b>이메일 이미지 첨부 (${count}개)</b>`,
    inboundPushReport: (delivered: number, total: number, skipped: number) =>
      `📎 첨부파일 전송: ${delivered}/${total}${skipped > 0 ? ` (${skipped}개는 용량/개수 제한으로 건너뜀; 전체 첨부파일은 백업 사서함으로 전달됨)` : ''}`,
    archiveTag: '[첨부]',
  },

  common: {
    kvNotReady: '⚠️ KV 데이터베이스가 준비되지 않았습니다',
    sessionExpired: '❌ 세션이 만료되었습니다',
    contextExpired: '❌ 메일 컨텍스트가 만료되었거나 찾을 수 없습니다',
    sendingEmail: '🚀 메일 발송 중...',
    resendNotSet: '⚠️ Resend API Key가 설정되지 않았습니다',
    aiNotConfigured: '⚠️ AI 모델 또는 API Key가 설정되지 않았습니다',
    btnRetry: '🔁 다시 시도',
    btnRetrySend: '🔁 재전송',
    btnResendCompose: '✉️ 다시 작성',
    btnBindResendKey: '🔑 Resend Key 설정',
    btnNewEmail: '✉️ 새 메일 작성',
    btnClearAttachments: '🗑 첨부 비우기',
    toastAttachmentsCleared: '🗑 첨부파일을 비웠습니다',
    unknownError: '알 수 없는 오류',
    noSubject: '(제목 없음)',
    noBody: '(본문 없음)',
    idleTextPrompt: '💡 <b>안내:</b> 진행 중인 메일 작성 또는 설정 세션이 없습니다(만료되었거나 완료됨).\n\n새 메일을 보내려면 아래 버튼을 누르거나 <code>/send</code>를 입력하세요:',
    attachmentFailedTitle: '❌ <b>첨부파일 처리 실패</b>',
    defaultForwardTarget: '기본 백업',
    routeNotFoundToast: '❌ 라우트를 찾을 수 없습니다',
  },

  emailActions: {
    btnAiSummary: '🤖 AI 요약',
    btnAiTranslate: '🌐 AI 번역',
    btnCopyBody: '📋 본문 복사',
    toastCachedSummary: '⚡ 캐시된 AI 요약을 불러왔습니다',
    toastSummarizing: '🤖 AI 요약 생성 중, 잠시 기다려 주세요...',
    cacheSummaryProvider: 'AI 요약 (캐시)',
    toastCachedTranslation: '⚡ 캐시된 번역을 불러왔습니다',
    toastTranslating: '🌐 AI 번역 중, 잠시 기다려 주세요...',
    cacheTranslationProvider: 'AI 번역 (캐시)',
    summaryCardTitle: '🤖 <b>【 AI 스마트 요약 】</b>',
    summaryCardFooter: (provider: string) => `⚡ <i>${provider} 요약</i>`,
    summaryFailedCard: (error: string, timeoutSec: number, maxChars: string, maxTokens: number) =>
      `❌ <b>【 AI 요약 실패 】</b>\n━━━━━━━━━━━━━━━━━━\n원인: <code>${error}</code>\n현재 제한: <code>${timeoutSec}초 / ${maxChars}자 / ${maxTokens} tokens</code>\n잠시 후 다시 시도하거나 아래 버튼으로 제한을 높이세요.`,
    translateCardTitle: '🌐 <b>【 메일 전체 번역 】</b>',
    translateCardPagedTitle: (page: number, total: number) => `🌐 <b>【 메일 전체 번역 (${page}/${total}) 】</b>`,
    translateOrigSubject: '📌 <b>원문 제목:</b>',
    translateTransSubject: '✨ <b>번역 제목:</b>',
    translateTruncatedNote: '\n\n...(본문이 길어 나머지 내용은 분할 전송되었습니다)',
    translateCardFooter: (provider: string) => `⚡ <i>${provider} 번역</i>`,
    translateFailedCard: (error: string, timeoutSec: number, maxChars: string, maxTokens: number) =>
      `❌ <b>【 AI 번역 실패 】</b>\n━━━━━━━━━━━━━━━━━━\n원인: <code>${error}</code>\n현재 제한: <code>${timeoutSec}초 / ${maxChars}자 / ${maxTokens} tokens</code>\n잠시 후 다시 시도하거나 아래 버튼으로 제한을 높이세요.`,
    aiNotConfiguredSummaryCard:
      `⚠️ <b>【 AI 모델 또는 API Key 미설정 】</b>\n━━━━━━━━━━━━━━━━━━\nAI 요약을 실행할 수 없습니다.\n\n💡 <b>빠른 설정:</b>\n1. 무료 Workers AI(키 불필요) 사용\n2. 또는 <code>/start</code> ➔ <b>🤖 AI 모델</b>에서 DeepSeek / OpenAI / MiniMax 키를 등록하세요.`,
    aiNotConfiguredTranslateCard:
      `⚠️ <b>【 AI 모델 또는 API Key 미설정 】</b>\n━━━━━━━━━━━━━━━━━━\nAI 번역을 실행할 수 없습니다.\n\n💡 <b>빠른 설정:</b>\n1. 무료 Workers AI(키 불필요) 사용\n2. 또는 <code>/start</code> ➔ <b>🤖 AI 모델</b>에서 DeepSeek / OpenAI / MiniMax 키를 등록하세요.`,
    toastCopyReady: '📋 아래 코드 블록을 탭하여 본문을 복사하세요!',
    copyTitle: '📋 <b>【 메일 본문 복사판 】</b>',
    copyHint: '💡 <i>Telegram에서 아래 텍스트 상자를 탭하면 전체 본문을 복사할 수 있습니다:</i>',
    copyTruncatedNote: '\n\n... (길어서 잘렸습니다. 전체를 보려면 【전체 보기】를 탭하세요)',
    emptyBodyText: '(본문 내용 없음)',
    toastDeliveringDoc: '🔒 전체 HTML 문서를 안전하게 전송 중...',
    docCaptionTitle: '📄 <b>【 메일 전체 원문 (E2E 암호화 전달) 】</b>',
    docCharCount: (count: number) => `📊 <b>본문 길이:</b> 약 ${count}자`,
    docSecurityNote: '🔒 <i>공개 웹 노출 없이 Telegram으로 직접 전송되었습니다. 로컬 오프라인 샌드박스에서 안전하게 확인하세요.</i>',
    fallbackReaderTitle: '📖 <b>【 채팅 내 메일 리더 (공개 노출 제로) 】</b>',
    fallbackReaderNote: '💡 <i>보안을 위해 공개 웹 뷰어는 영구 중단되었습니다. 아래 버튼으로 페이지별 읽기 또는 복사를 이용하세요:</i>',
    btnInChatRead: '📖 채팅 내 읽기',
    btnInChatReadPage1: '📖 채팅 내 읽기 (1페이지)',
    btnExtractPlain: '📋 텍스트만 추출',
    btnSendFullHtml: '📥 전체 HTML 파일 전송',
    toastLoadingPage: (page: number, total: number) => `📄 ${page}/${total} 페이지 불러오는 중...`,
    pageReaderTitle: (page: number, total: number) => `📖 <b>【 채팅 내 리더 · ${page}/${total} 페이지 】</b>`,
    pageReaderStats: (start: number, end: number, total: number) =>
      `📊 <i>${start}~${end}자 표시 중 (전체 ${total}자) · 공개 노출 없음</i>`,
    btnPrevPage: '⬅️ 이전',
    btnNextPage: '다음 ➡️',
    webPageTitleSuffix: '메일 원문',
    webPageBanner: '<b>E2E 보안 뷰</b> · 공개 노출 제로 · 오프라인 샌드박스 · CSP로 외부 추적 차단',
    webPageToLabel: '받는 사람',
    webPageAttachmentsTitle: (count: number) => `📎 첨부파일 (${count})`,
    webPageFooter: 'cf-mail2tg-aibot · E2E 보안 뷰 · Telegram 직접 전송',
    webPageCopyBtn: '전체 텍스트 복사',
    webPageCopiedBtn: '복사됨 ✓',
  },

  aiMenu: {
    title: '🤖 <b>【 AI 분류 엔진 】</b>',
    labelProvider: '현재 공급업체',
    labelModel: '실행 모델',
    labelKeyStatus: '키 상태',
    labelLimits: '제한 한도',
    labelFeatures: '특징',
    keyReady: '🟢 설정됨',
    keyFree: '🟢 무료 (키 불필요)',
    keyUnbound: '⚪ 미설정',
    limitsSummary: (sec: number, chars: string, tokens: string) => `${sec}초 · ${chars}자 · ${tokens} tokens`,
    menuTip: '💡 <i>아래 공급업체를 탭하여 즉시 전환하거나 모델 및 한도를 세부 조정하세요:</i>',
    toastSwitchedProvider: (name: string) => `${name}(으)로 전환되었습니다`,
    providerSwitchedSuccess: '✅ <b>공급업체가 전환되었습니다!</b>',
    modelMenuTip: '<i>💡 아래 추천 모델을 탭하여 전환하세요:</i>',
    toastSwitchedModel: (model: string) => `${model}(으)로 전환되었습니다`,
    modelUpdated: (model: string) => `✅ <b>모델이 업데이트되었습니다:</b> <code>${model}</code>`,
    modelMenuMoreTip: '<i>💡 다른 추천 모델도 선택할 수 있습니다:</i>',
    setAiKeyPrompt: (provider: string) =>
      `🔑 <b>【 API Key 설정 】</b>\n━━━━━━━━━━━━━━━━━━\n현재 공급업체: <b>${provider}</b>\n\nAPI Key(예: <code>sk-...</code>)를 답장으로 입력하세요:\n<i>(참고: Workers AI는 키 없이 무료 실행됩니다)</i>`,
    toastKeyCleared: '커스텀 API Key 삭제됨',
    keyClearedNote: '✅ <b>커스텀 API Key가 삭제되어 기본 설정으로 복원되었습니다!</b>',
    keyEmptyError: '❌ 키는 비어 있을 수 없습니다. 유효한 API Key를 입력하세요:',
    keySavedSuccess: (masked: string) =>
      `✅ <b>AI API Key 저장 완료!</b>\n━━━━━━━━━━━━━━━━━━\nKV에 저장됨, 미리보기: <code>${masked}</code>\n즉시 적용됩니다.`,
    providerFreeReady: '• 상태: 🟢 무료 에지 실행 준비 완료 (키 불필요)',
    providerReplyTip: '💡 <i>숫자 <b>1~9</b>를 입력하여 전환하거나 /cancel로 종료하세요.</i>',
    providerActiveMark: ' ✓ [현재]',
    modelRecommendedMark: ' ⭐ [추천]',
    modelEmptyList: '(프리셋 없음. 모델명을 직접 입력하세요)',
    modelReplyTip: (count: number) => `💡 <i><b>1~${count}</b> 또는 커스텀 모델명을 입력하거나 /cancel로 종료하세요.</i>`,
    limitsTitle: '⚙️ <b>【 AI 시간 제한 및 컨텍스트 한도 】</b>',
    limitsTimeoutLabel: '요청 시간 제한',
    limitsContextLabel: '최대 컨텍스트 길이',
    limitsTokensLabel: '최대 출력 토큰',
    limitsSourceCustom: '사용자 지정',
    limitsSourceEnv: '환경 변수',
    limitsSourceDefault: '기본값',
    limitsSecUnit: (sec: number) => `${sec}초`,
    limitsCharUnit: (chars: string) => `${chars}자`,
    limitsTip: '💡 <i>넉넉한 기본값(120초 / 5만자 / 8,192 tokens)이 적용되어 있습니다. 개별 조정하거나 최대 모드로 전환할 수 있습니다:</i>',
    btnTimeout: '⏱️ 시간 제한',
    btnContext: '📏 컨텍스트 길이',
    btnTokens: '📤 출력 토큰',
    btnMaxMode: '🚀 최대 모드',
    btnResetDefault: '🔄 기본값 복원',
    btnBackLimits: '🔙 한도 설정으로',
    timeoutSubTitle: '⏱️ <b>【 AI 요청 시간 제한 설정 】</b>',
    contextSubTitle: '📏 <b>【 AI 컨텍스트 입력 한도 설정 】</b>',
    tokensSubTitle: '📤 <b>【 AI 최대 출력 토큰 설정 】</b>',
    currentValLabel: '현재 값',
    presetOrCustomTip: '💡 <i>아래 프리셋을 선택하거나 직접 입력을 탭하세요:</i>',
    btnCustomTimeout: '✏️ 초 직접 입력 (10~600초)',
    btnCustomContext: '✏️ 글자 수 직접 입력 (1천~50만)',
    btnCustomTokens: '✏️ 토큰 직접 입력 (512~65536)',
    presetTimeoutLabel: (sec: number, isDefault?: boolean, mins?: number) =>
      `${sec}초${isDefault ? ' (기본)' : mins ? ` (${mins}분)` : ''}`,
    presetContextLabel: (chars: string, isDefault?: boolean) =>
      `${chars}자${isDefault ? ' (기본)' : ''}`,
    presetTokenLabel: (tokens: string, isDefault?: boolean) =>
      isDefault ? `${tokens} (기본)` : `${tokens} tokens`,
    toastSetTimeout: (sec: number) => `시간 제한을 ${sec}초로 설정했습니다`,
    toastSetContext: (chars: string) => `컨텍스트 한도를 ${chars}자로 설정했습니다`,
    toastSetTokens: (tokens: string) => `출력 한도를 ${tokens} tokens로 설정했습니다`,
    toastMaxMode: '🚀 최대 모드로 전환했습니다',
    toastResetDefaults: '🔄 기본 한도로 복원했습니다',
    noticeLimitsUpdated: '✅ <b>AI 한도 설정이 업데이트되어 즉시 적용됩니다!</b>',
    noticeMaxMode: '🚀 <b>최대 모드(300초 / 20만자 / 32,768 tokens) 적용됨!</b>',
    noticeResetDefaults: '🔄 <b>기본 한도(120초 / 5만자 / 8,192 tokens)로 복원됨!</b>',
    noticeCustomSaved: '✅ <b>사용자 지정 AI 한도가 저장되어 즉시 적용됩니다!</b>',
    customTimeoutPrompt: '⏱️ <b>【 사용자 지정 AI 시간 제한 】</b>\n━━━━━━━━━━━━━━━━━━\n초 단위 숫자를 입력하세요 (<code>10</code> ~ <code>600</code>, 예: <code>180</code>):',
    customContextPrompt: '📏 <b>【 사용자 지정 AI 컨텍스트 한도 】</b>\n━━━━━━━━━━━━━━━━━━\n최대 글자 수를 입력하세요 (<code>1000</code> ~ <code>500000</code>, 예: <code>100000</code>):',
    customTokensPrompt: '📤 <b>【 사용자 지정 AI 최대 출력 토큰 】</b>\n━━━━━━━━━━━━━━━━━━\n최대 토큰 수를 입력하세요 (<code>512</code> ~ <code>65536</code>, 예: <code>16384</code>):',
    customTimeoutError: (minSec: number, maxSec: number) => `❌ 잘못된 입력입니다. <code>${minSec}</code> ~ <code>${maxSec}</code> 사이의 초를 입력하세요:`,
    customContextError: (min: number, max: number) => `❌ 잘못된 입력입니다. <code>${min}</code> ~ <code>${max}</code> 사이의 글자 수를 입력하세요:`,
    customTokensError: (min: number, max: number) => `❌ 잘못된 입력입니다. <code>${min}</code> ~ <code>${max}</code> 사이의 토큰 수를 입력하세요:`,
  },

  exportPanel: {
    title: '📦 <b>【 보안 메일 아카이브 및 데이터 내보내기 】</b>',
    securityNotReadyBanner:
      '🛑 <b>보안 잠금:</b> <code>TELEGRAM_WEBHOOK_SECRET</code>가 설정되지 않아 내보내기가 잠겨 있습니다. 먼저 Secret을 설정해 주세요.',
    dbNotReadyBanner: '⚠️ <b>D1 미연결:</b> Cloudflare D1(<code>env.DB</code>)이 바인딩되지 않아 아카이브를 조회할 수 없습니다.',
    dbMigrateHint: '💡 <code>wrangler.jsonc</code>의 <code>d1_databases</code> 설정과 마이그레이션 적용을 확인하세요.',
    labelPartition: '파티션',
    labelTime: '기간',
    labelDirection: '방향',
    labelRoutes: '라우트 필터',
    labelIntents: '카테고리',
    labelAttributes: '속성 상태',
    labelSender: '발신자/도메인',
    labelKeyword: '키워드',
    labelFormat: '파일 형식',
    labelScope: '내용 범위',
    matchedSummary: (count: string, size: string) => `📊 <b>일치 항목:</b> <b>${count}</b>건 <i>(예상 ${size})</i>`,
    securityFooter: '🔒 <i>공개 노출 제로: 비공개 암호화 채팅으로만 직접 전송되며 15MB 단위로 자동 분할됩니다.</i>',
    timeAll: '전체',
    timeToday: '오늘',
    time7d: '최근 7일',
    time30d: '최근 30일',
    time90d: '최근 90일',
    dirInbound: '수신만',
    dirOutbound: '발신만',
    dirAll: '전체 (수신 + 발신)',
    allRoutes: '전체 라우트',
    allIntents: '전체 카테고리',
    mktExclude: '마케팅 제외',
    mktOnly: '마케팅만',
    mktAll: '제한 없음',
    authVerified: 'SPF+DKIM 통과',
    authUnverified: '인증 이상',
    authAll: '제한 없음',
    fwdForwarded: '전달됨',
    fwdFailed: '전달 실패',
    fwdNone: '전달 안 함',
    fwdAll: '제한 없음',
    unlimited: '제한 없음',
    none: '없음',
    scopeMetadata: '경량 인덱스 (메타+AI요약)',
    scopeFull: '전체 내용 (본문+AI요약)',
    formatAllLabel: '3종 일괄',
    badgeItems: (count: number) => `${count}개`,
    badgeAll: '전체',
    badgeSet: '설정됨',
    badgeMetadata: '메타만',
    badgeFull: '전체 본문',
    btnTime: (label: string) => `📅 기간: ${label}`,
    btnRoute: (badge: string) => `🔀 라우트: ${badge}`,
    btnIntent: (badge: string) => `🏷️ 분류: ${badge}`,
    btnAttr: '🛡️ 속성/방향',
    btnSender: (badge: string) => `👤 발신자: ${badge}`,
    btnKeyword: (badge: string) => `🔍 키워드: ${badge}`,
    btnFormat: (label: string) => `📄 형식: ${label}`,
    btnScope: (badge: string) => `📐 범위: ${badge}`,
    btnRunFiltered: (count: number) => `🚀 선택 조건 내보내기 (${count})`,
    btnAllConfirm: '⚡ 전체 내보내기',
    btnReset: '🔄 필터 초기화',
    btnBackPanel: '🔙 내보내기 패널로',
    btnTimeAll: '♾️ 전체 기간',
    btnTimeToday: '📆 오늘 (UTC)',
    btnTime7d: '🕒 최근 7일',
    btnTime30d: '🗓️ 최근 30일',
    btnTime90d: '📚 최근 90일',
    btnTimeCustom: '✏️ 사용자 지정 날짜',
    btnManualRoute: '✏️ 라우트/이메일 직접 입력',
    btnClearRoute: '🧹 라우트 초기화',
    btnClearIntent: '🧹 분류 초기화',
    attrMktExclude: '🚫 마케팅 제외',
    attrMktOnly: '📢 마케팅만',
    attrMktAll: '♾️ 마케팅: 제한 없음',
    attrAuthVerified: '🛡️ SPF+DKIM 통과만',
    attrAuthUnverified: '⚠️ 인증 이상만',
    attrAuthAll: '♾️ 인증: 제한 없음',
    attrFwdForwarded: '✅ 전달 성공만',
    attrFwdFailed: '❌ 전달 실패만',
    attrFwdNone: '⚪ 미전달만',
    attrFwdAll: '♾️ 전달: 제한 없음',
    attrDirInbound: '📥 수신만',
    attrDirOutbound: '📤 발신만',
    attrDirAll: '♾️ 방향: 전체',
    btnFmtAll: '📦 3종 모두',
    btnAllCsv: '📊 전체 CSV',
    btnAllJson: '🧬 전체 JSON',
    btnAllMd: '📝 전체 Markdown',
    btnAllThree: '📦 전체 3종',
    btnCancelBack: '❌ 취소',
    btnResumeExport: '▶️ 이어서 내보내기',
    btnReturnPanel: '📦 패널로 돌아가기',
    btnCancelInput: '❌ 입력 취소',
    errDateFormat: '날짜 형식이 잘못되었습니다. <code>YYYY-MM-DD</code> 또는 <code>YYYY-MM-DD ~ YYYY-MM-DD</code>를 입력하세요.',
    errCalendarDate: '유효하지 않은 날짜입니다. 월과 일을 확인하세요.',
    errDateOrder: '시작 날짜가 종료 날짜보다 늦을 수 없습니다.',
    errSecurityBlocked: '🛑 <b>내보내기 차단:</b> <code>TELEGRAM_WEBHOOK_SECRET</code>가 설정되지 않았습니다.',
    errDbNotReady: '⚠️ <b>내보내기 불가:</b> Cloudflare D1(<code>env.DB</code>)이 바인딩되지 않았습니다.',
    errLocked: (sec: number) => `⏳ 다른 내보내기가 진행 중입니다. 약 ${sec}초 후 다시 시도하세요.`,
    errCooldown: (sec: number) => `🕒 내보내기 대기 중입니다. ${sec}초 후 다시 시도하세요.`,
    docTitle: (part: number) => `📦 <b>보안 메일 내보내기</b> (Part ${part})`,
    docMeta: (fmt: string, count: number, size: string) => `• 형식: <code>${fmt}</code> | 건수: <b>${count}</b> | 크기: <code>${size}</code>`,
    docFilter: (summary: string) => `• 필터: <i>${summary}</i>`,
    emptyMatched: '📭 <b>현재 필터와 일치하는 메일이 없습니다.</b> 조건을 조정해 보세요.',
    receiptTitle: (icon: string) => `${icon} <b>【 내보내기 감사 영수증 】</b>`,
    receiptCount: (count: number) => `• <b>내보낸 메일 수:</b> <b>${count}</b>건`,
    receiptFiles: (files: number, parts: number) => `• <b>생성된 파일:</b> <code>${files}</code>개 (${parts}파트)`,
    receiptFilter: (summary: string) => `• <b>필터 조건:</b> <i>${summary}</i>`,
    receiptElapsed: (ms: number) => `• <b>소요 시간:</b> <code>${ms} ms</code>`,
    receiptWarn: (failures: number) => `• <b>⚠️ 경고:</b> <code>${failures}</code>개 파트 업로드에 실패했습니다. 범위를 좁혀 다시 시도하세요.`,
    receiptSafe: '• <b>보안 상태:</b> <i>모든 파일이 비공개 암호화 채팅으로 직접 전송되었습니다.</i>',
    receiptResumeTip: '⏭️ <i>단일 배치 한도에 도달했습니다. 아래 버튼을 눌러 나머지를 이어서 내보내세요.</i>',
    quickUsageHint: '💡 <b>빠른 내보내기:</b> <code>/export [all|today|7d|30d|90d] [csv|json|md|all]</code>\n예: <code>/export 7d json</code> 또는 아래 패널을 사용하세요:',
    quickStarting: (timeArg: string, fmtArg: string) => `⏳ (<code>${timeArg} / ${fmtArg}</code>) 내보내기 생성 중...`,
    toastSecurityLocked: '🛑 Webhook Secret 미설정으로 잠김',
    toastReset: '모든 필터가 초기화되었습니다',
    toastScopeMetadata: '메타데이터만 내보내기로 전환됨',
    toastScopeFull: '전체 본문 내보내기로 전환됨',
    subMenuTimePrompt: '📅 <b>【 내보내기 기간 선택 】</b>\n━━━━━━━━━━━━━━━━━━\n기간 프리셋 또는 사용자 지정 UTC 날짜를 선택하세요:',
    toastInvalidTime: '잘못된 기간 옵션',
    toastTimeUpdated: '기간이 업데이트되었습니다',
    subMenuRoutePrompt: '🔀 <b>【 라우트 / 수신자 필터 (다중 선택) 】</b>\n━━━━━━━━━━━━━━━━━━\n접두사를 탭하거나 전체 이메일 주소를 입력하세요:',
    toastRouteCleared: '라우트 필터가 초기화되었습니다',
    subMenuIntentPrompt: '🏷️ <b>【 AI 카테고리 필터 (다중 선택) 】</b>\n━━━━━━━━━━━━━━━━━━\n포함할 카테고리를 선택하세요 (미선택 = 전체):',
    toastInvalidIntent: '잘못된 카테고리',
    toastIntentCleared: '카테고리 필터가 초기화되었습니다',
    subMenuAttrPrompt: '🛡️ <b>【 속성, 인증 및 방향 필터 】</b>\n━━━━━━━━━━━━━━━━━━\n아래 버튼을 탭하여 조건을 순환 전환하세요:',
    subMenuFmtPrompt: '📄 <b>【 내보내기 파일 형식 선택 】</b>\n━━━━━━━━━━━━━━━━━━\nCSV / JSON / Markdown 개별 또는 3종 일괄 선택:',
    toastInvalidFmt: '잘못된 형식',
    toastFmtSelected: (fmt: string) => `선택된 형식: ${fmt}`,
    toastKvSessionNeeded: '⚠️ KV 세션 지원이 필요합니다',
    inputPromptDate: '📅 <b>【 사용자 지정 UTC 날짜 입력 】</b>\n━━━━━━━━━━━━━━━━━━\n예:\n• <code>2026-11-01 ~ 2026-12-09</code>\n• <code>2026-12-01</code> <i>(하루)</i>\n<code>clear</code> 초기화, <code>/cancel</code> 취소.',
    inputPromptSender: '👤 <b>【 발신자 / 도메인 필터 입력 】</b>\n━━━━━━━━━━━━━━━━━━\n이메일, 도메인 또는 <code>@domain</code> (쉼표 구분 가능):\n• <code>@github.com</code>\n<code>clear</code> 초기화, <code>/cancel</code> 취소.',
    inputPromptKeyword: '🔍 <b>【 제목 / 본문 / 요약 키워드 입력 】</b>\n━━━━━━━━━━━━━━━━━━\n검색할 키워드를 입력하세요:\n<code>clear</code> 초기화, <code>/cancel</code> 취소.',
    inputPromptRoute: '🔀 <b>【 라우트 접두사 또는 수신 이메일 입력 】</b>\n━━━━━━━━━━━━━━━━━━\n쉼표로 구분하여 여러 개 입력 가능:\n• <code>support, billing</code>\n<code>clear</code> 초기화, <code>/cancel</code> 취소.',
    allConfirmPrompt: (count: string, size: string) =>
      `⚡ <b>【 전체 메일 내보내기 확인 】</b>\n━━━━━━━━━━━━━━━━━━\n보관 중인 <b>모든 메일</b>(총 <b>${count}</b>건, 약 <code>${size}</code>)을 내보냅니다.\n\n파일 형식을 선택하세요:`,
    toastStartingAll: '⚡ 전체 내보내기 시작 중...',
    toastStartingRun: '🚀 조회 및 파일 생성 중...',
    toastKvUnavailable: '⚠️ KV를 사용할 수 없습니다',
    toastResumeExpired: '❌ 이어하기 커서가 만료되었습니다. 새로 시작하세요',
    toastResuming: '▶️ 나머지 내보내기 재개 중...',
    toastResumeReadError: '❌ 커서 읽기 실패',
  },

  sources: {
    kvOverride: '(KV 설정값)',
    envDefault: '(기본 환경변수)',
  },
};
