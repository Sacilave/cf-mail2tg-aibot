import type { TranslationDict } from '../types';

export const ruRU: TranslationDict = {
  langCode: 'ru-RU',
  langName: 'Русский',
  flag: '🇷🇺',

  commandDesc: {
    start: '🚀 Обзор',
    menu: '🎛️ Панель',
    settings: '🎛️ Панель',
    send: '✉️ Написать',
    recent: '📬 Недавние письма и индекс',
    status: '📊 Статус',
    config: '📊 Статус',
    guide: '📖 Гид',
    setup: '⚡ Мастер',
    lang: '🌐 Язык',
    provider: '🤖 Провайдер ИИ',
    model: '🧠 Модель ИИ',
    routes: '📂 Маршруты',
    keywords: '🚫 Антиспам',
    addkeywords: '➕ Стоп-слова',
    resetkeywords: '🔄 Сброс слов',
    add: '➕ Маршрут',
    del: '➖ Удалить',
    setkey: '🔑 Задать ключ',
    resetkey: '🔄 Сброс ключа',
    cancel: '❌ Отмена',
    export: '📦 Экспорт',
    help: '❓ Помощь',
  },

  dashboard: {
    title: '🎛️ <b>Панель управления</b>',
    desc: 'Управление ИИ, маршрутами, антиспамом и настройками:',
    btnAi: '🤖 Модели ИИ',
    btnRoutes: '📂 Маршруты',
    btnKeywords: '🚫 Антиспам',
    btnForward: '📬 Пересылка',
    btnLang: '🌐 Язык / Language',
    btnRefresh: '🔄 Обновить',
    btnBackMain: '🔙 Главное меню',
    btnBackAi: '🔙 Назад к ИИ',
    btnBackRoutes: '🔙 Назад к маршрутам',
    btnManageModels: '🎯 Сменить модель',
    btnAiLimits: '⚙️ Лимиты и таймаут ИИ',
    btnSetKey: '🔑 Установить API-ключ',
    btnSetAiKey: '🔑 Привязать ключ',
    btnResetAiKey: '🔄 Сбросить ключ',
    btnAddRoute: '➕ Добавить маршрут',
    btnTags: '🏷️ Управление тегами',
    btnAddKw: '➕ Добавить слова',
    btnSetForward: '📬 Изменить почту',
    btnResetForward: '🗑️ Удалить почту',
    btnSetup: '⚡ Мастер настройки',
    btnExport: '📦 Экспорт данных',
    btnInbox: '📬 Недавние',
    btnNewEmail: '✉️ Написать письмо',
    btnMoreSettings: '⚙️ Ещё настройки',
    moreSettingsTitle: '⚙️ <b>Ещё настройки</b>',
    moreSettingsDesc: 'Управление ИИ, пересылкой, языком и быстрой панелью:',
    btnKeyboardOn: '⌨️ Быстрая панель: ВКЛ',
    btnKeyboardOff: '⌨️ Быстрая панель: ВЫКЛ',
    toastKeyboardShown: '✅ Быстрая панель включена',
    toastKeyboardHidden: '✅ Быстрая панель скрыта',
    btnSendMode: '📤 Режим отправки',
    sendModeTitle: '📤 <b>【 Режим подтверждения отправки 】</b>',
    sendModeDesc: (currentLabel: string, reminderSec: number, countdownSec: number) =>
      `Текущий режим: <b>${currentLabel}</b>\n\n• <b>Ручное подтверждение (по умолчанию)</b>: Показывает карточку и присылает напоминание, если не подтвердить за <code>${reminderSec}</code>с.\n• <b>Автоотправка по таймеру</b>: Та же карточка и кнопки, но письмо уйдёт автоматически через <code>${countdownSec}</code>с (можно отправить сразу, поставить на паузу или отменить).`,
    sendModeManualLabel: (reminderSec: number) => `🖐️ Ручной (напоминание ${reminderSec}с)`,
    sendModeAutoLabel: (countdownSec: number) => `⏳ Автоотправка (${countdownSec}с)`,
    btnSendModeManual: '🖐️ Ручное подтверждение (по умолчанию)',
    btnSendModeAuto: (countdownSec: number) => `⏳ Автоотправка (${countdownSec}с)`,
    btnBackMore: '⬅️ Назад к настройкам',
    toastSendModeManual: (reminderSec: number) => `✅ Включён ручной режим (напоминание ${reminderSec}с)`,
    toastSendModeAuto: (countdownSec: number) => `✅ Включена автоотправка (${countdownSec}с)`,
    btnCancel: '❌ Отмена',
    routesTitle: '📂 <b>【 Правила маршрутизации почты 】</b>',
    routesSelectTagPrompt: 'Выберите <b>категорию</b> для нового маршрута (нажмите кнопку):',
    routesInputPrefixPrompt: (tag: string) =>
      `Выбрана категория: <b>【${tag}】</b>\n\n` +
      `Отправьте в ответ <b>префикс ящика</b> (например <code>vip</code> или <code>support</code>):\n` +
      `<i>(💡 Для отдельной пересылки укажите: префикс почта, например: vip user@example.com)</i>`,
    routesAddSuccess: (prefix: string, tag: string, forward: string) =>
      `✅ <b>Маршрут успешно добавлен!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Префикс: <code>${prefix}</code>\n` +
      `• Категория: <b>${tag}</b>\n` +
      `• Назначение: <code>${forward}</code>`,
    routesDeletedSuccess: (prefix: string) => `✅ Маршрут для префикса <code>${prefix}</code> успешно удален!`,
    routesCustomHeader: '<b>📌 Пользовательские правила:</b>',
    routesBaselineHeader: '<b>🧭 Базовые системные правила:</b>',
    routesBaselineLines: [
      '• Префикс <code>shop* / order* / pay*</code> ➔ Покупки и счета',
      '• Префикс <code>dev* / alert* / git*</code> ➔ Уведомления и алерты',
      '• Префикс <code>work* / hr* / office*</code> ➔ Работа и дела',
      '• Префикс <code>admin* / security* / root*</code> ➔ Безопасность',
      '• Префикс <code>vip* / personal* / me*</code> ➔ Личные письма',
    ],
    routesTip: '💡 <i>Подсказка: вставьте ваш адрес или <b>префикс</b> для создания маршрута (напр. shop123@domain.com), или удалите правила ниже.</i>',
    routesDefaultTarget: 'По умолчанию',
    routesAddStep1Title: '➕ <b>【 Новый маршрут (1/2): Выберите тег 】</b>',
    routesAddStep2Title: '➕ <b>【 Новый маршрут (2/2): Введите префикс 】</b>',
    routesTagSelectedToast: (tag: string) => `Выбран тег: ${tag}`,
    tagsTitle: '🏷️ <b>【 Теги категорий 】</b>',
    tagsPrompt: 'Здесь вы можете управлять своими тегами категорий для создания правил маршрутизации:',
    tagsEmpty: 'Нет пользовательских тегов. Используются стандартные категории (Личное, Поддержка, Бизнес, Продукт, Общее).',
    tagsDefaultBaseline: '• <i>Стандартные категории: Личное, Поддержка, Бизнес, Продукт, Общее</i>',
    tagsTip: '💡 <i>Нажмите кнопку ниже для создания тега или выберите тег для удаления.</i>',
    tagsAddSuccess: (tag: string) => `✅ Добавлен пользовательский тег: <b>【${tag}】</b>!`,
    tagsDeleteSuccess: (tag: string) => `✅ Удален пользовательский тег: <b>【${tag}】</b>!`,
    tagsDeleteToast: (tag: string) => `🗑 Тег «${tag}» удален`,
    tagsAddPrompt:
      '🏷️ <b>【 Добавление нового тега 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'Отправьте название нового тега (например <code>Финансы</code>, <code>Мониторинг</code>, до 10 символов):',
    tagsInvalid: '❌ Недопустимое или повторяющееся имя тега (1-10 символов без пробелов).',
    btnAddCustomTag: '✍️ Свой тег',
    btnAddNewTag: '➕ Добавить тег',
    btnDeleteItem: (label: string) => `🗑 Удалить ${label}`,
    kwTitle: '🚫 <b>【 Фильтр спам-слов 】</b>',
    kwPreviewHeader: '<b>📋 Превью текущих стоп-слов:</b>',
    kwAddTip: '💡 <i>Подсказка: для добавления отправьте слова через запятую или пробел, или просмотрите весь список ниже.</i>',
    kwFullViewTitle: (count: number) => `🚫 <b>【 Все стоп-слова фильтрации (${count}) 】</b>`,
    kwResetToast: '🔄 Сброшено до системного списка по умолчанию',
    kwResetSuccess: '✅ <b>Сброс выполнен!</b> Список стоп-слов восстановлен к стандартному системному пресету.',
    kwAddPrompt:
      '➕ <b>【 Добавление стоп-слов 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'Отправьте новые стоп-слова в ответ (через запятую или пробел):\n' +
      'Пример: <code>казино, розыгрыш, быстрый заработок</code>',
    btnViewAllKw: '📋 Показать весь список',
    btnResetDefaultKw: '🔄 Сбросить по умолчанию',
    fwdTitle: '📬 <b>【 Настройки пересылки почты 】</b>',
    fwdTargetLabel: '<b>📬 Резервный адрес:</b>',
    fwdPureTg: '⚪ Только уведомления Telegram (пересылка выкл.)',
    fwdAliasLabel: '<b>🔀 Подадрес (+tag):</b>',
    fwdAliasOn: '🟢 Вкл. (+тег добавляется к адресу)',
    fwdAliasOff: '⚪ Выкл. (пересылка на исходный адрес)',
    fwdTip: '💡 <i>Подсказка: отправьте email для смены резервного адреса или переключите подадрес ниже.</i>',
    btnToggleAliasOn: '🔀 Включить подадрес (+тег)',
    btnToggleAliasOff: '🔀 Выключить подадрес (+тег)',
    fwdAliasOnToast: '🔀 Подадресация с тегом включена',
    fwdAliasOffToast: '⚪ Подадресация с тегом выключена',
    fwdSetPrompt:
      '📬 <b>【 Указать резервную почту 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'Отправьте email для пересылки (напр. <code>backup@gmail.com</code>):\n\n' +
      '⚠️ <i>Убедитесь, что адрес подтвержден в Cloudflare Email Routing.</i>',
    fwdSetSuccess: (email: string) => `✅ <b>Резервная почта обновлена:</b> <code>${email}</code>`,
    fwdResetToast: '✅ Резервная почта сброшена',
    fwdResetDone: '✅ <b>Резервная почта удалена.</b> Теперь используется режим только Telegram.',
    toastUpdated: 'Настройки обновлены!',
    toastCancelled: 'Действие отменено',
    statusEngineLabel: 'AI-движок',
    statusKeyLabel: 'Статус ключа',
    statusKeyReady: '🟢 Готов',
    statusKeyNone: '⚪ Не задан',
    statusForwardLabel: 'Резервный ящик',
    statusForwardNone: '⚪ Не задан (Только TG)',
    statusAliasLabel: 'Алиасы Gmail',
    statusAliasOn: '🟢 Включены (+tag)',
    statusAliasOff: '⚪ Отключены',
    statusRulesLabel: 'Свои правила',
    statusRulesUnit: 'шт.',
    statusKeywordsLabel: 'Спам-слова',
    statusKeywordsUnit: 'шт.',
    statusLangLabel: 'Язык',
    tipTapButtons: 'Нажмите ниже для перехода',
  },

  replyKeyboard: {
    send: '✉️ Написать',
    recent: '📬 Недавние',
    menu: '🎛️ Панель',
    status: '📊 Статус',
    routes: '📂 Маршруты',
    more: '⚙️ Ещё настройки',
  },

  providerCommand: {
    title: '🏢 <b>【 Выбор провайдера ИИ 】</b>',
    current: (provider: string, model: string) => `Текущий провайдер: <b>${provider}</b> (Модель: <code>${model}</code>)`,
    prompt: 'Отправьте номер в ответном сообщении (действует 5 минут):',
    success: (provider: string, model: string, note: string) =>
      `✅ <b>Провайдер ИИ успешно переключен!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Активный провайдер: <b>${provider}</b>\n` +
      `• Модель: <code>${model}</code>\n` +
      `${note}`,
    invalidOption: '❌ Неверный номер. Введите число от 1 до 9. Для отмены отправьте /cancel.',
    kvError: '❌ Ошибка сохранения: база данных MAIL_ROUTES_KV не подключена.',
    tipSetKey: '💡 Подсказка: если требуется API ключ, отправьте <code>/setkey ai &lt;ключ&gt;</code>. Для смены модели отправьте <code>/model</code>.',
  },

  modelCommand: {
    title: (provider: string) => `🧠 <b>【 Выбор модели для ${provider} 】</b>`,
    current: (model: string) => `Текущая модель: <code>${model}</code>`,
    prompt: 'Отправьте номер или имя модели (действует 5 минут):',
    success: (model: string) =>
      `✅ <b>Модель успешно обновлена!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Активная модель: <code>${model}</code>`,
    invalidOption: '❌ Неверный вариант. Для выхода отправьте /cancel.',
    kvError: '❌ Ошибка сохранения: база данных MAIL_ROUTES_KV не подключена.',
  },

  langCommand: {
    selectPrompt:
      '🌐 <b>【 Настройки языка / Language Settings 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'Выберите предпочитаемый язык для сообщений и команд Telegram:\n' +
      'Please select your preferred language for notifications and commands:',
    currentLang: (name: string) => `\n📌 Текущий активный язык: <b>${name}</b>`,
    successAlert: (name: string) => `Язык успешно изменен на ${name}!`,
    successCard: (name: string) =>
      `✅ <b>Настройки языка обновлены!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Текущий язык системы: <b>${name}</b>\n` +
      `Все последующие карточки входящих писем, оповещения безопасности и панели команд будут отображаться на этом языке.\n\n` +
      `💡 <i>Отправьте /help, чтобы просмотреть команды на выбранном языке.</i>`,
    invalidArg:
      '❌ <b>Неверный код языка!</b>\n' +
      'Доступные языки: <code>zh-CN</code> (简体中文), <code>en-US</code> (English), <code>zh-TW</code> (繁體中文), <code>ja-JP</code> (日本語), <code>ko-KR</code> (한국어), <code>pt-BR</code> (Português), <code>ru-RU</code> (Русский), <code>es-ES</code> (Español), <code>fr-FR</code> (Français), <code>de-DE</code> (Deutsch)\n' +
      'Пример: <code>/lang ru</code> или просто <code>/lang</code> для интерактивного меню.',
  },

  startCommand: {
    title: '👋 <b>Шлюз cf-mail2tg-aibot</b>',
    subtitle: 'Пересылка почты и ИИ-сортировка готовы.',
    statusSectionTitle: '📊 <b>Статус:</b>',
    statusRunningLabel: 'Статус',
    statusRunningValue: 'Онлайн',
    statusEngineLabel: 'Движок ИИ',
    statusForwardLabel: 'Пересылка',
    statusNoForward: 'Не задан (Только TG)',
    statusAliasOn: 'Алиасы Gmail включены',
    statusAliasOff: 'Прямая пересылка',
    statusDefenseLabel: 'Защита',
    statusDefenseValue: 'Блок вложений (550) · Лимит 5 МБ',
    guideTip: 'Нажмите ниже для открытия Панели или Руководства.',
    btnOpenMenu: '🎛️ Панель',
    btnGuide: '📖 Руководство',
  },

  usageGuide: {
    title: '📖 <b>【 Руководство cf-mail2tg-aibot 】</b>',
    subtitle: 'Базовые функции и настройка шлюза:',
    principlesTitle: '⚙️ <b>1. Процесс работы</b>',
    principlesContent:
      '• <b>Прием почты</b>: Входящие письма на домен обрабатываются и структурируются скриптом Worker.\n' +
      '• <b>Базовая защита</b>: Блокировка писем более 5 МБ и опасных вложений для защиты от спама.\n' +
      '• <b>Двойная доставка</b>: Отправка текста и кодов в Telegram с одновременной пересылкой на резервный ящик.',
    tagsTitle: '🏷️ <b>2. Категории и коды подтверждения</b>',
    tagsContent:
      '• <b>Типы писем</b>: <code>Верификация</code> · <code>Маркетинг</code> · <code>Тревога</code> · <code>Счета</code> · <code>Бизнес</code> · <code>Уведомления</code>\n' +
      '• <b>Коды из писем</b>: Автоматическое извлечение кодов авторизации с закреплением наверху для копирования.\n' +
      '• <b>Проверка SPF/DKIM</b>: Проверка записей подлинности отправителя для защиты от фишинга.',
    antiSpamTitle: '🛡️ <b>3. Фильтрация спама и тихий режим</b>',
    antiSpamContent:
      '• <b>По правилам</b>: Письма с заголовками отписки (RFC 8058) или спам-словами помечаются как маркетинг.\n' +
      '• <b>Без звука</b>: Маркетинговые письма доставляются тихо и не расходуют лимиты модели ИИ.\n' +
      '• <b>Стоп-слова</b>: Автоподбор словаря под язык системы, расширяемый командой <code>/addkeywords</code>.',
    routesTitle: '📂 <b>4. Префиксы ящиков и алиасы</b>',
    routesContent:
      '• <b>Сортировка</b>: Категоризация по префиксу адреса (например, <code>support@</code> ➜ Поддержка, <code>admin@</code> ➜ Личное).\n' +
      '• <b>Алиасы</b>: Автоматическое добавление тега <code>+tag</code> при пересылке для удобной фильтрации в почте.',
    commandsTitle: '⚡ <b>5. Список команд</b>',
    commandsContent:
      '• <code>/start</code> - 🚀 Обзор\n' +
      '• <code>/menu</code> - 🎛️ Панель\n' +
      '• <code>/send</code> - ✉️ Написать\n' +
      '• <code>/status</code> - 📊 Статус\n' +
      '• <code>/routes</code> - 📂 Маршруты\n' +
      '• <code>/keywords</code> - 🚫 Антиспам\n' +
      '• <code>/export</code> - 📦 Экспорт\n' +
      '• <code>/lang</code> - 🌐 Язык',
    footerTip: 'Большинство действий можно выполнить кнопками под сообщениями без ввода команд.',
    btnBackStart: '🔙 К обзору',
    btnBackDashboard: '🎛️ Панель',
    btnViewDocs: '🌐 Подробная документация на GitHub',
    hubTitle: '📖 <b>Руководство</b>',
    hubSubtitle: 'Выберите раздел или пройдите обучение, чтобы отправить первое письмо:',
    btnTour: '🎮 Обучение',
    btnCatRead: '📬 Чтение писем',
    btnCatSend: '✉️ Отправка и ответ',
    btnCatRoutes: '📂 Маршруты и пересылка',
    btnCatSpam: '🚫 Спам и белый список',
    btnCatAi: '🤖 ИИ и инструменты',
    btnCatAll: '📋 Весь процесс',
    btnBackGuide: '🔙 К руководству',
    btnPrevStep: '⬅️ Назад',
    btnNextStep: 'Далее ➡️',
    btnTrySend: '✉️ Написать 1-е письмо',
    catRead:
      '📬 <b>Чтение писем</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Автоприём</b>: Письма на ваш домен приходят прямо сюда.\n' +
      '• <b>Коды</b>: Коды входа закреплены сверху — нажмите для копирования.\n' +
      '• <b>Кнопки под письмом</b>:\n' +
      '  - <code>↩️ Ответить</code>: Быстрый ответ отправителю\n' +
      '  - <code>✨ ИИ-сводка / Перевод</code>: Суть или перевод в 1 клик\n' +
      '  - <code>📋 Копировать</code> / <code>📖 Полный текст</code>: Копия или весь текст\n' +
      '  - <code>🔎 Найти оригинал</code>: Запрос для поиска в Gmail\n' +
      '• <b>История</b>: 「📬 Недавние」 или <code>/recent</code> для поиска и фильтров.',
    catSend:
      '✉️ <b>Отправка и ответ</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Новое письмо</b>: 「✉️ Написать」 или <code>/send</code> в 3 шага:\n' +
      '  1️⃣ Выберите адрес отправителя (или свой префикс)\n' +
      '  2️⃣ Введите получателя (или выберите контакт)\n' +
      '  3️⃣ Введите тему и текст\n' +
      '• <b>Вложения</b>: Отправьте фото или файл на шаге ввода текста.\n' +
      '• <b>Профили</b>: Настройте имя и подпись в Панели управления.\n' +
      '• <b>Подтверждение</b>: Проверьте превью и нажмите 「🚀 Отправить」.\n' +
      '• <b>Ответ</b>: Нажмите 「↩️ Ответить」 под любым письмом.',
    catRoutes:
      '📂 <b>Маршруты и пересылка</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Автотеги</b>: Сортировка по префиксу (напр. <code>support@</code> → Поддержка, <code>admin@</code> → Личное).\n' +
      '• <b>Правила</b>: В 「📂 Маршруты」 или через <code>/add</code> и <code>/del</code>.\n' +
      '• <b>Резервная копия</b>: Привяжите Gmail в 「📬 Пересылка」.\n' +
      '• <b>Алиасы Gmail</b>: Добавляют <code>+tag</code> для удобных папок в почте.',
    catSpam:
      '🚫 <b>Спам и белый список</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Тихие рассылки</b>: Промо-письма приходят без звука.\n' +
      '• <b>Стоп-слова</b>: <code>/keywords</code> (ответьте для правки) и <code>/addkeywords</code>.\n' +
      '• <b>Белый список</b>: <code>/whitelist</code> — письма всегда со звуком и без ИИ.\n' +
      '• <b>Защита</b>: Письма >5 МБ и опасные вложения блокируются.',
    catAi:
      '🤖 <b>ИИ и инструменты</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Настройки ИИ</b>: Провайдер, модель и лимиты в 「⚙️ Ещё настройки → 🤖 Модели ИИ」 или <code>/provider</code>, <code>/model</code>.\n' +
      '• <b>Ключи</b>: Обновить через <code>/setkey ai &lt;ключ&gt;</code> или <code>/setkey forward &lt;email&gt;</code>.\n' +
      '• <b>Экспорт</b>: 「📦 Экспорт данных」 или <code>/export</code>.\n' +
      '• <b>Ещё</b>: <code>/status</code>, <code>/lang</code>, <code>/setup</code>, <code>/cancel</code>.',
    catAll:
      '📋 <b>Весь процесс</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>1️⃣ Приём</b>: Письмо приходит → автосортировка → промо тихо, важное со звуком + копия в резерв.\n\n' +
      '<b>2️⃣ Чтение</b>: Коды копируются нажатием, кнопки ИИ/текста или <code>/recent</code>.\n\n' +
      '<b>3️⃣ Отправка</b>: 「✉️ Написать」 или 「↩️ Ответить」 → текст/файлы → 「🚀 Отправить」.\n\n' +
      '<b>4️⃣ Управление</b>: В 「🎛️ Панель управления」: маршруты, фильтры, белый список, ИИ и профили.\n\n' +
      '⚡ <b>Команды</b>: <code>/send</code> · <code>/recent</code> · <code>/menu</code> · <code>/status</code> · <code>/cancel</code>',
    tour1:
      '🎮 <b>Обучение (1/4) · Открыть отправку</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'Отправьте первое письмо за 4 простых шага!\n\n' +
      '<b>Шаг 1: Начало</b>\n' +
      '• Нажмите 「✉️ Написать」 внизу\n' +
      '• Или отправьте <code>/send</code>\n\n' +
      '<i>Нажмите Далее, чтобы выбрать адреса.</i>',
    tour2:
      '🎮 <b>Обучение (2/4) · От кого и Кому</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>Шаг 2: Адреса</b>\n' +
      '1. Выберите <b>адрес отправителя</b> (или 「✍️ Свой префикс」).\n' +
      '2. Введите <b>email получателя</b> (напр. <code>alice@example.com</code>) или выберите контакт.\n\n' +
      '<i>Для выхода в любой момент отправьте <code>/cancel</code> или 「❌ Отмена」.</i>',
    tour3:
      '🎮 <b>Обучение (3/4) · Тема, текст и файлы</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>Шаг 3: Содержимое</b>\n' +
      '1. Введите <b>тему</b>.\n' +
      '2. Отправьте <b>текст письма</b>.\n' +
      '💡 <i>Нужно прикрепить фото или файл? Просто отправьте его в чат — он прикрепится сам.</i>',
    tour4:
      '🎮 <b>Обучение (4/4) · Проверка и отправка</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>Шаг 4: Подтверждение</b>\n' +
      'Появится <b>карточка подтверждения</b>:\n' +
      '• Проверьте отправителя, получателя, тему, текст и вложения.\n' +
      '• При желании включите/выключите подпись.\n' +
      '• Нажмите 「🚀 Отправить»!\n\n' +
      '👇 <b>Готовы? Попробуйте прямо сейчас:</b>',
  },

  helpCommand: {
    title: '📖 <b>【 cf-mail2tg-aibot Справка по командам 】</b>',
    menuHint: 'Нажмите кнопку <b>[Menu]</b> слева внизу или отправьте команду:',
    keysSectionTitle: '🔑 <b>Статус и команды настройки:</b>',
    configDesc: '• <code>/config</code> - Статус шлюза и сведения о ключах (с маскированием)',
    providerDesc: '• <code>/provider</code> - Интерактивный выбор AI-провайдера',
    modelDesc: '• <code>/model</code> - Интерактивный выбор модели AI',
    setkeyAiDesc: '• <code>/setkey ai &lt;key&gt;</code> - Обновить универсальный ключ AI',
    setkeyMinimaxDesc: '• <code>/setkey minimax &lt;key&gt;</code> - Обновить API-ключ AI прямо с телефона',
    setkeyForwardDesc: '• <code>/setkey forward &lt;email&gt;</code> - Обновить почту для пересылки',
    resetkeyDesc: '• <code>/resetkey &lt;minimax|forward&gt;</code> - Сбросить перезапись ключей в KV',
    keywordsSectionTitle: '📋 <b>Антиспам и маркетинговые фильтры:</b>',
    keywordsDesc: '• <code>/keywords</code> - Просмотреть и скопировать все стоп-слова',
    addkeywordsDesc: '• <code>/addkeywords</code> - Добавить новые слова без перезаписи существующих',
    resetkeywordsDesc: '• <code>/resetkeywords</code> - Вернуть базовый список стоп-слов',
    routesSectionTitle: '🔀 <b>Маршрутизация и персоны:</b>',
    routesDesc: '• <code>/routes</code> - Показать все активные базовые и KV правила',
    addDesc: '• <code>/add Тег Префикс [Почта]</code> - Добавить правило маршрутизации',
    delDesc: '• <code>/del Префикс</code> - Удалить правило (с подтверждением)',
    langSectionTitle: '🌐 <b>Интернационализация (i18n):</b>',
    langDesc: '• <code>/lang [код]</code> - Переключить язык сообщений бота и карточек писем',
    setupSectionTitle: '🛠️ <b>Мастер настройки:</b>',
    setupDesc: '• <code>/setup</code> - Запустить пошаговый интерактивный мастер настройки',
    cancelDesc: '• <code>/cancel</code> - Прервать текущую сессию настройки',
    footerTip: '💡 <i>Совет: Вы можете ответить (Reply) на список ключевых слов от бота, чтобы изменить их.</i>',
  },

  configCommand: {
    title: '📊 <b>【 Состояние системы и ключей 】</b>',
    llmTitle: '🤖 <b>AI-классификация писем (MiniMax):</b>',
    llmProvider: (provider: string) => `  • AI-провайдер: <b>${provider}</b>`,
    llmReady: (source: string) => `  • Статус: ✅ Готов ${source}`,
    llmNotConfigured: '  • Статус: ⚪ Не настроен (работает локальный поиск регулярными выражениями)',
    llmMaskedKey: (key: string) => `  • API-ключ: <code>${key}</code>`,
    llmModel: (model: string) => `  • Модель: <code>${model}</code>`,
    forwardTitle: '📥 <b>Резервная пересылка:</b>',
    forwardTarget: (target: string, source: string) => `  • Почта назначения: <code>${target}</code> ${source}`,
    forwardNotConfigured: '  • Почта назначения: ⚪ Не настроена (Только TG)',
    forwardAliasesActive: '  • Алиасы Gmail: ✅ Включены (+tag)',
    forwardAliasesDisabled: '  • Алиасы Gmail: ⚪ Отключены',
    kvTitle: '🗄️ <b>База данных KV (MAIL_ROUTES_KV):</b>',
    kvConnected: '  • Подключение: ✅ Подключено',
    kvNotConnected: '  • Подключение: ❌ Не привязано',
    kvKeywordsCount: (count: number) => `  • Стоп-слова: <b>${count}</b>`,
    kvCustomRulesCount: (count: number) => `  • Свои правила: <b>${count}</b>`,
    securityTitle: '🛡️ <b>Политики безопасности:</b>',
    securityBlockAll: '  • Вложения: 🔴 Блокировать все (SMTP 550)',
    securityHighRiskOnly: '  • Вложения: 🟢 Блокировать только опасные',
    securityMaxCap: (size: string) => `  • Лимит размера: <b>${size}</b> (SMTP 552)`,
    securityMarketingPolicy: (policy: string) =>
      `  • Политика для рассылок: <code>${policy === 'mute' ? 'Не отправлять в TG (mute)' : 'Без звука (silent)'}</code>`,
    systemLangTitle: '🌐 <b>Язык системы:</b>',
    systemLangDesc: (name: string, source: string) => `  • Текущий язык: <b>${name}</b> ${source}`,
    shortcutsTitle: '💡 <b>Команды быстрого обновления:</b>',
    shortcutProvider: '• <code>/provider</code> - Сменить AI-провайдера',
    shortcutModel: '• <code>/model</code> - Сменить модель AI',
    shortcutSetkeyAi: '• <code>/setkey ai &lt;API_KEY&gt;</code> - Обновить ключ AI',
    shortcutSetkeyMinimax: '• <code>/setkey minimax &lt;API_KEY&gt;</code> - Обновить ключ MiniMax',
    shortcutSetkeyForward: '• <code>/setkey forward &lt;email&gt;</code> - Обновить резервную почту',
    shortcutSetkeyResend: '• <code>/setkey resend &lt;re_API_KEY&gt;</code> - Привязать ключ Resend для отправки',
    shortcutResetkeyMinimax: '• <code>/resetkey minimax</code> - Сбросить ключ AI',
    shortcutResetkeyForward: '• <code>/resetkey forward</code> - Сбросить адрес пересылки',
    shortcutResetkeyResend: '• <code>/resetkey resend</code> - Очистить ключ Resend',
    shortcutLang: '• <code>/lang</code> - Сменить язык (поддерживается 10 языков)',
    llmFreeReady: '🟢 <b>Встроенный бесплатный режим (без ключа)</b>',
    resendTitle: '📤 <b>【 Исходящая почта Resend 】</b>',
    resendReady: (maskedKey: string, source: string) => `✅ <b>Готов (<code>${maskedKey}</code> | ${source})</b>`,
    resendNotBound: '⚪ <b>Не привязан (используйте <code>/setresend</code> для отправки писем)</b>',
  },

  setkeyCommand: {
    helpTitle: '💡 <b>【 Инструкция по обновлению ключей 】</b>',
    helpUsage: '<b>Формат:</b> <code>/setkey &lt;тип&gt; &lt;значение&gt;</code>',
    helpAi: '• <b>Универсальный ключ AI:</b>\n  <code>/setkey ai sk-your-api-key</code>',
    helpResend: '• <b>Привязать ключ отправки Resend:</b>\n  <code>/setkey resend re_your-api-key</code>',
    helpMinimax: '• <b>Обновление ключа AI:</b>\n  <code>/setkey minimax sk-your-api-key</code>',
    helpForward: '• <b>Обновление почты пересылки:</b>\n  <code>/setkey forward your-inbox@gmail.com</code>',
    helpTip: '💡 <i>Изменения сохраняются в KV и вступают в силу мгновенно.</i>',
    kvError: '❌ <b>Системная ошибка:</b> База MAIL_ROUTES_KV не подключена.',
    successAi: (maskedKey: string) =>
      `✅ <b>Ключ ИИ обновлён</b>\n` +
      `Превью: <code>${maskedKey}</code>`,
    successResend: (maskedKey: string) =>
      `✅ <b>Ключ Resend обновлён</b>\n` +
      `Превью: <code>${maskedKey}</code>\n` +
      `📤 <i>Теперь можно отвечать на письма и создавать новые через /send!</i>`,
    resendKeyEmpty: '❌ Ключ Resend API Key не может быть пустым.',
    successMinimax: (maskedKey: string) =>
      `✅ <b>Ключ ИИ обновлён</b>\n` +
      `Превью: <code>${maskedKey}</code>`,
    successForward: (email: string) =>
      `✅ <b>Почта пересылки обновлена</b>\n` +
      `Адрес: <code>${email}</code>\n` +
      `⚠️ <i>Подтвердите адрес в Cloudflare Email Routing.</i>`,
    invalidForwardEmail: (input: string) => `❌ Неверный формат email: <code>${input}</code>`,
    unsupportedType: (type: string) =>
      `❌ <b>Неподдерживаемый тип конфигурации:</b> 「<code>${type}</code>」\nПоддерживается только <code>ai</code>, <code>minimax</code>, <code>resend</code> или <code>forward</code>.`,
  },

  resetkeyCommand: {
    helpTitle: '💡 <b>【 Инструкция по сбросу ключей 】</b>',
    helpUsage: '<b>Формат:</b> <code>/resetkey &lt;minimax|forward&gt;</code>',
    helpDesc: 'Удаляет переопределение из базы KV и возвращает значения из переменных окружения.',
    kvError: '❌ <b>Системная ошибка:</b> База MAIL_ROUTES_KV не подключена.',
    successReset: (subType: string) =>
      `🔄 <b>Сброшена динамическая конфигурация для ${subType}!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Запись в KV удалена. Система переключилась на значения по умолчанию.`,
  },

  keywordsCommand: {
    title: '📋 <b>【 Управление стоп-словами фильтра спама 】</b>',
    countDesc: (count: number) => `Всего активных стоп-слов: <b>${count}</b>.`,
    instructions:
      '💡 <b>Как изменить (Скопируйте, измените и [Ответьте на это сообщение]):</b>\n' +
      '1. Нажмите на блок кода ниже, чтобы скопировать все слова;\n' +
      '2. Выберите <b>«Ответить (Reply)»</b> на это сообщение (или отправьте <code>setkeywords ...</code>), вставьте и отредактируйте (<b>по одному слову на строку</b>);\n' +
      '3. Отправьте сообщение, и изменения мгновенно применятся на всех узлах Cloudflare!',
    emptyError:
      '❌ <b>Ошибка обновления:</b> Не найдено ни одного ключевого слова.\nУкажите как минимум одно слово (по одному на строку).',
    kvError: '❌ <b>Системная ошибка:</b> База MAIL_ROUTES_KV не подключена.',
    successUpdate: (count: number, preview: string, moreCount: string) =>
      `✅ <b>Обновлено ${count} стоп-слов</b>\n\n` +
      `<code>${preview}${moreCount}</code>`,
    moreItemsCount: (count: number) => ` и ещё ${count}`,
    updateError: '❌ <b>Ошибка обновления:</b> Сбой при сохранении в базу данных KV.',
    addHelpTitle: '💡 <b>【 Добавление стоп-слов без перезаписи 】</b>',
    addHelpUsage: '<b>Формат:</b> <code>/addkeywords слово1\nслово2</code>',
    addHelpDesc: 'Слова дедуплицируются и безопасно объединяются. <b>Существующие слова не будут стерты.</b>',
    successAppend: (addedCount: number, totalCount: number, preview: string) =>
      `✅ <b>Добавлено ${addedCount} стоп-слов</b> (всего ${totalCount})\n\n` +
      `<code>${preview}</code>`,
    appendError: '❌ <b>Ошибка добавления:</b> Сбой записи в базу данных.',
    resetSuccess: (count: number) =>
      `🔄 <b>【 Список стоп-слов сброшен к базовому 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Восстановлены стандартные <b>${count}</b> мультиязычных стоп-слов.`,
  },

  whitelistCommand: {
    title: '⭐ <b>【 Белый список отправителей 】</b>',
    countDesc: (count: number) => `Активных записей: <b>${count}</b>.`,
    instructions:
      '💡 <b>Как изменить (Скопируйте и [Ответьте на это сообщение]):</b>\n' +
      '1. Нажмите на блок кода ниже, чтобы скопировать список;\n' +
      '2. Выберите <b>Ответить на сообщение</b> (или отправьте <code>setwhitelist ...</code>) и вставьте обновленный список (<b>по одному адресу или @домену в строке</b>);\n' +
      '3. Отправители из белого списка <b>никогда не помечаются как спам/реклама</b> и не расходуют квоту AI.',
    emptyError:
      '❌ <b>Ошибка обновления:</b> Не найдено корректных записей.\nУкажите хотя бы один адрес или домен.',
    kvError: '❌ <b>Системная ошибка:</b> База MAIL_ROUTES_KV не подключена.',
    successUpdate: (count: number, preview: string, moreCount: string) =>
      `✅ <b>Обновлено ${count} записей белого списка</b>\n\n` +
      `<code>${preview}${moreCount}</code>`,
    moreItemsCount: (count: number) => ` и ещё ${count}`,
    updateError: '❌ <b>Ошибка обновления:</b> Не удалось сохранить в базу данных.',
    addHelpTitle: '💡 <b>【 Добавление в белый список 】</b>',
    addHelpUsage: '<b>Формат:</b> <code>/addwhitelist email1\nemail2</code> или <code>/addwhitelist @domain.com</code>',
    addHelpDesc: 'Дубликаты удаляются, записи безопасно добавляются <b>без перезаписи</b> текущего списка.',
    successAppend: (addedCount: number, totalCount: number, preview: string) =>
      `✅ <b>Добавлено ${addedCount} записей</b> (всего ${totalCount})\n\n` +
      `<code>${preview}</code>`,
    appendError: '❌ <b>Ошибка добавления:</b> Не удалось сохранить в базу данных.',
    resetSuccess: (count: number) =>
      `🔄 <b>【Белый список сброшен к базовому】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Восстановлены значения по умолчанию; адрес администратора сохранен.`,
  },

  routesCommand: {
    title: '📋 <b>【 Действующие правила маршрутизации писем 】</b>',
    presetBaselineTitle: '🔹 <b>Системные базовые персоны:</b>',
    fallbackGeneric: '• <i>(Остальные адреса)</i> ➔ 🏷️ <b>Общие</b>',
    customRulesTitle: '🔸 <b>Пользовательские правила (в KV):</b>',
    noCustomRules: '<i>(Нет правил. Используйте "add personal префикс" для добавления)</i>',
    addHelpTitle: '💡 <b>【 Инструкция по добавлению правила 】</b>',
    addHelpUsage:
      '<b>Формат:</b> <code>add &lt;тег&gt; &lt;префикс&gt; [почта_пересылки]</code>\n\n' +
      '• <b>Допустимые теги:</b> <code>Личное</code>, <code>Общие</code>, <code>Бесплатный продукт</code>, <code>Платный продукт</code>, <code>Техподдержка</code>\n' +
      '• <b>Префикс:</b> например, <code>support</code> для адреса <code>support@ваш-домен.com</code>\n' +
      '• <b>Почта:</b> Опционально. По умолчанию используется основная почта пересылки.\n\n' +
      '<b>Примеры:</b>\n' +
      '• <code>add Личное blog</code>\n' +
      '• <code>add Техподдержка help user@domain.com</code>',
    addMissingPrefix:
      '❌ <b>Ошибка добавления:</b> Не указан префикс адреса.\nФормат: <code>add &lt;тег&gt; &lt;префикс&gt; [почта]</code>',
    addInvalidTag: (allowed: string, input: string) =>
      `❌ <b>Ошибка добавления:</b> Тег должен быть одним из [${allowed}].\nВы указали: 「<code>${input}</code>」.`,
    addInvalidPrefix: (prefix: string) =>
      `❌ <b>Ошибка добавления:</b> Недопустимый формат префикса 「<code>${prefix}</code>」. Разрешены только буквы, цифры, точки и дефисы.`,
    addSuccess: (prefix: string, tag: string, forward: string) =>
      `✅ <b>Правило маршрутизации успешно добавлено!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `📬 <b>Префикс:</b> <code>${prefix}</code>\n` +
      `🏷️ <b>Тег:</b> ${tag}\n` +
      `📥 <b>Пересылка:</b> <code>${forward || '(Только уведомления в TG)'}</code>\n\n` +
      `💡 <i>При включенном Catch-all письма на этот адрес сразу будут маршрутизироваться по правилу.</i>`,
    delHelpTitle: '💡 <b>【 Инструкция по удалению правила 】</b>',
    delHelpUsage: '<b>Формат:</b> <code>del &lt;префикс&gt;</code>\n<b>Пример:</b> <code>del blog</code>',
    delNotFound: (prefix: string) =>
      `⚠️ <b>Правило не найдено:</b> В базе KV нет правила для префикса <code>${prefix}</code>.`,
    delConfirmPrompt: (prefix: string, tag: string, forward: string) =>
      `⚠️ <b>Подтвердите удаление правила:</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `📬 <b>Префикс:</b> <code>${prefix}</code>\n` +
      `🏷️ <b>Текущий тег:</b> ${tag}\n` +
      `📥 <b>Пересылка:</b> <code>${forward || '(Нет)'}</code>\n\n` +
      `⚠️ <i>Нажмите кнопку ниже. Правило будет безвозвратно удалено из базы KV!</i>`,
    delBtnConfirm: '🔴 Удалить',
    delBtnCancel: '⚪ Отмена',
    delAlertDeleted: 'Правило удалено из базы данных',
    delAlertNotFound: 'Правило не найдено',
    delSuccessText: (prefix: string) =>
      `🗑️ <b>Правило успешно удалено!</b>\n━━━━━━━━━━━━━━━━━━\nМаршрут для префикса <code>${prefix}</code> полностью удален из KV.`,
    delNotFoundText: (prefix: string) =>
      `⚠️ <b>Ошибка удаления:</b> <code>${prefix}</code> не найдено в базе данных.`,
    delAlertCancelled: 'Операция отменена',
    delCancelledText: (prefix: string) =>
      `❌ Отменено. Правило для <code>${prefix}</code> не изменено.`,
  },

  setupCommand: {
    startWizardText:
      `🚀 <b>【 cf-mail2tg-aibot Мастер настройки (1/2) 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Добро пожаловать в мастер настройки! Мы привяжем основные данные за 2 шага.\n` +
      `💡 <i>Отправьте <code>skip</code> для пропуска или <code>/cancel</code> для выхода.</i>\n\n` +
      `<b>Шаг 1: Настройка резервной почты (Forward Email)</b>\n` +
      `Для надежной пересылки входящих писем в ваш основной ящик (напр., Gmail).\n` +
      `⚠️ <i>Убедитесь, что адрес подтвержден в Cloudflare Email Routing ➔ Destination addresses!</i>\n\n` +
      `👉 <b>Отправьте в ответ ваш адрес почты</b> (напр., <code>yourname@gmail.com</code>) или <code>skip</code>:`,
    cancelSuccess:
      `❌ <b>Вы вышли из мастера настройки</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Сессия настройки сброшена. Вы можете начать заново в любой момент: <code>/setup</code>.`,
    skipStep1Text:
      `⏭️ <b>Настройка резервной почты пропущена.</b>\n\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `🚀 <b>【 cf-mail2tg-aibot Мастер настройки (2/3) 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>Шаг 2: Выбор провайдера AI</b>\n` +
      `Используется для AI-анализа писем (коды, счета, маркетинг, оповещения), сводок и перевода.\n\n` +
      `👉 <b>Выберите провайдера ниже</b> (можно выбрать бесплатный встроенный режим без ключа или нажать «Пропустить»):`,
    formatErrorStep1: (input: string) =>
      `❌ <b>Некорректный формат почты!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Вы ввели: <code>${input}</code>\n` +
      `Введите правильный адрес (напр.: <code>mymail@gmail.com</code>) или отправьте <code>skip</code>:`,
    successStep1Text: (email: string) =>
      `✅ <b>Резервная почта успешно привязана!</b>\n` +
      `Сохранен адрес: <code>${email}</code>\n\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `🚀 <b>【 cf-mail2tg-aibot Мастер настройки (2/3) 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>Шаг 2: Выбор провайдера AI</b>\n` +
      `Используется для AI-анализа писем (коды, счета, маркетинг, оповещения), сводок и перевода.\n\n` +
      `👉 <b>Выберите провайдера ниже</b> (можно выбрать бесплатный встроенный режим без ключа или нажать «Пропустить»):`,
    step2Card:
      `🚀 <b>【 cf-mail2tg-aibot Мастер настройки (2/3) 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>Шаг 2: Выбор провайдера AI</b>\n` +
      `Используется для AI-анализа писем (коды, счета, маркетинг, оповещения), сводок и перевода.\n\n` +
      `👉 <b>Выберите провайдера ниже</b> (можно выбрать бесплатный встроенный режим без ключа или нажать «Пропустить»):`,
    skipStep2Text: (fwdText: string, mmxText: string) =>
      `⏭️ <b>Настройка API-ключа AI пропущена.</b>\n\n` +
      `🎉 <b>【 Поздравляем! Настройка успешно завершена 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Статус компонентов системы:\n` +
      `• Резервная почта: ${fwdText}\n` +
      `• AI-анализ писем: ${mmxText}\n\n` +
      `💡 <b>Что дальше:</b>\n` +
      `• Отправьте <code>/provider</code> для выбора или смены AI-провайдера\n` +
      `• Отправьте <code>/config</code> для проверки настроек и ключей\n` +
      `• Отправьте <code>/routes</code> для просмотра правил маршрутизации`,
    keyEmptyError:
      `❌ <b>API-ключ не может быть пустым!</b>\nОтправьте правильный ключ или <code>skip</code>:`,
    successStep2Text: (maskedKey: string, fwdText: string) =>
      `✅ <b>API-ключ AI успешно привязан!</b>\n` +
      `Сохранено в KV: <code>${maskedKey}</code>\n\n` +
      `🎉 <b>【 Настройка полностью завершена 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Ваш почтовый шлюз cf-mail2tg-aibot полностью готов к работе!\n` +
      `• Резервная почта: ${fwdText}\n` +
      `• AI-анализ писем: ✅ Готов (<code>${maskedKey}</code>)\n\n` +
      `💡 <b>Что дальше:</b>\n` +
      `• Отправьте <code>/config</code> для проверки центра настроек\n` +
      `• Отправьте <code>/routes</code> для настройки правил доменов\n` +
      `• Все входящие письма будут автоматически анализироваться с помощью AI!`,
    kvRequiredError: `⚠️ <b>Системная ошибка:</b> База данных MAIL_ROUTES_KV не привязана. Невозможно запустить мастер.`,
    notConfiguredPureTg: '⚪ Не настроено (только TG)',
    notConfiguredRegexFallback: '⚪ Не настроено (резерв regex)',
    readyWithMask: (masked: string) => `✅ Готов (<code>${masked}</code>)`,
    btnWorkersAiFree: '🆓 Cloudflare Workers AI (бесплатно, без ключа)',
    btnSkipStep: '⏭️ Пропустить шаг',
    step2FreeCompleteText: (providerName: string, model: string, fwdText: string) =>
      `🎉 <b>【 Поздравляем! Настройка успешно завершена 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Резервная почта: ${fwdText}\n` +
      `• AI-провайдер: <b>${providerName}</b>\n` +
      `• Модель по умолчанию: <code>${model}</code>\n` +
      `• Авторизация: ✅ Встроенная бесплатная квота (ключ не нужен)\n\n` +
      `💡 Вы можете в любой момент сменить провайдера или модель через <code>/provider</code> и <code>/model</code>.`,
    step3KeyPrompt: (providerName: string, model: string) =>
      `🚀 <b>【 cf-mail2tg-aibot Мастер настройки (3/3) 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Выбран провайдер: <b>${providerName}</b> (модель <code>${model}</code>)\n\n` +
      `👉 <b>Отправьте ваш API Key</b>, или отправьте <code>skip</code> для настройки позже через <code>/setkey ai</code>:`,
    successStep3Text: (providerName: string, model: string, maskedKey: string, fwdText: string) =>
      `✅ <b>AI-провайдер и ключ успешно привязаны!</b>\n` +
      `🎉 <b>【 Настройка полностью завершена 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Резервная почта: ${fwdText}\n` +
      `• AI-провайдер: <b>${providerName}</b>\n` +
      `• Модель: <code>${model}</code>\n` +
      `• API-ключ: ✅ Готов (<code>${maskedKey}</code>)\n\n` +
      `💡 Все входящие письма будут анализироваться этим AI-провайдером. Изменить настройки можно через <code>/provider</code> или <code>/model</code>.`,
    step2InvalidProvider: '❌ Нажмите кнопку провайдера ниже (или выберите «Пропустить шаг»).',
    freeNoKeyStatus: '🆓 Встроенный бесплатный режим (без ключа)',
  },

  emailCard: {
    intentTags: {
      验证: 'Верификация',
      营销: 'Маркетинг',
      告警: 'Оповещение',
      账单: 'Счета/Оплата',
      工作: 'Работа',
      日常: 'Личное',
      业务: 'Деловая почта',
      通知: 'Уведомление',
    },
    personaTags: {
      个人: 'Личное',
      客服: 'Поддержка',
      商务: 'Бизнес и продажи',
      产品: 'Продукт',
      通用: 'Общее',
      免费产品: 'Бесплатный продукт',
      付费产品: 'Платный продукт',
      商业支持: 'Техподдержка',
    },
    newEmailTitle: (intentTag: string, targetName: string) =>
      `<b>【Новое письмо · ${intentTag} · ${targetName}】</b>`,
    verificationCode: 'Код подтверждения',
    copyHint: 'Нажмите, чтобы скопировать',
    businessType: 'Профиль адреса',
    recipientDomain: 'Домен получателя',
    targetEmail: 'Ящик получателя',
    senderFrom: 'Отправитель',
    authSPFDKIMPass: '🛡️ <b>Проверка:</b> <code>SPF/DKIM OK</code>',
    authSPFOnly: '🛡️ <b>Проверка:</b> <code>SPF OK · DKIM нет</code>',
    authDKIMOnly: '🛡️ <b>Проверка:</b> <code>SPF нет · DKIM OK</code>',
    authFailed: '🚨 <b>Проверка:</b> <code>SPF/DKIM не пройдены (подделка?)</code>',
    authUnknown: '🛡️ <b>Проверка:</b> <code>Неизвестная подпись</code>',
    aiRfcUnsubShortCircuit: '🏷️ <b>Правило:</b> <code>Отписка (без ИИ)</code>',
    aiWhitelistShortCircuit: '⭐ <b>Белый список:</b> <code>Пропуск (без ИИ)</code>',
    aiKeywordShortCircuit: (keyword: string) =>
      `🏷️ <b>Правило:</b> <code>Слово [${keyword}] (без ИИ)</code>`,
    aiMarketing: '🤖 <b>Категория:</b> <code>Маркетинг (тихо)</code>',
    aiVerification: '🤖 <b>Категория:</b> <code>Код (важно)</code>',
    aiSecurity: '🤖 <b>Категория:</b> <code>Безопасность (срочно)</code>',
    aiBilling: '🤖 <b>Категория:</b> <code>Счета (звук)</code>',
    aiNotification: '🤖 <b>Категория:</b> <code>Уведомление (тихо)</code>',
    aiWork: '🤖 <b>Категория:</b> <code>Работа (звук)</code>',
    aiDaily: '🤖 <b>Категория:</b> <code>Личное (звук)</code>',
    aiImportant: '🤖 <b>Категория:</b> <code>Важное (звук)</code>',
    aiErrorFallback: (detail: string) =>
      `🤖 <b>Статус ИИ:</b> <code>⚠️ Ошибка: ${detail} (звук)</code>`,
    aiRegexVerification: '🏷️ <b>Правило:</b> <code>Найден код (звук)</code>',
    subjectLabel: 'Тема письма',
    noSubject: '(Без темы)',
    unknownSender: 'Неизвестный отправитель',
    attachmentsLabel: 'Вложения',
    attachmentsSynced: 'Синхронизировано в ящик',
    attachmentsUnit: (count: number) => ` и еще ${count} файлов`,
    unnamedAttachment: 'Безымянный файл',
    snippetLabel: 'Текст письма',
    noTextContent: '(Текстовое содержимое отсутствует)',
    snippetFolded: (max: number) => `... (Первые ${max} знаков)`,
    backupStatusLabel: 'Статус резервирования',
    backupSynced: (base: string, alias?: string) =>
      `<code>Переслано на ${base}${alias ? ` · ${alias}` : ''}</code>`,
    backupFailed: (error: string) => `<code>⚠️ Ошибка пересылки (${error})</code>`,
    backupPureTG: '<code>Только TG</code>',
    replyContactLabel: 'Для ответа',
    btnReply: '↩️ Ответить',
    btnViewFull: '📖 Полный текст',
    btnLocateKeywords: '🔎 Найти оригинал',
    locateTitle: '🔎 <b>[ Ключевые слова для Gmail ]</b>',
    locateTip: 'Нажмите на блок ниже, чтобы скопировать и вставить в поиск Gmail:',
    locateExactLabel: 'Точное совпадение (Рекомендуется)',
    locateFallbackLabel: 'Отправитель + Тема',
    btnOpenGmailSearch: '🌐 Искать в Gmail Web',
  },

  securityAlerts: {
    reasonLabel: 'Причина',
    actionLabel: 'Действие защиты',
    triggerLabel: 'Причина срабатывания',
    defenseStatusLabel: 'Статус защиты',
    sizeCapTitle: 'Почтовый шлюз · Превышен лимит размера',
    sizeCapReason: (size: string, cap: string) =>
      `Размер письма <b>${size}</b>, что превышает лимит шлюза (${cap})`,
    sizeCapAction: 'Отправителю возвращена ошибка SMTP 552. <b>В резервную почту не пересылалось (0 МБ занято).</b>',
    sizeCapTip: 'Рекомендуется использовать облачные диски или GitHub для передачи больших файлов.',
    attachmentTitle: 'Почтовый шлюз · Блокировка вложений политикой',
    attachmentReason: 'Нарушение политики безопасности вложений',
    attachmentDetected: 'Обнаруженные вложения',
    attachmentAction: 'Отправителю возвращена ошибка SMTP 550. <b>В резервную почту не пересылалось (0 МБ занято).</b>',
    rateLimitTitle: 'Почтовый шлюз · Предупреждение о частоте писем',
    rateLimitHighFreqSender: 'Частый отправитель',
    rateLimitReason: 'Частота входящих писем превысила порог окна защиты',
    rateLimitStatusForwarded: (base: string, alias?: string) =>
      `Письмо безопасно переслано на резервную почту (<code>${base}</code>${alias ? ` · Алиас <code>${alias}</code>` : ''})`,
    rateLimitStatusFailed: (error: string) => `⚠️ Ошибка пересылки: ${error}`,
    rateLimitStatusPureTG: 'Режим только TG (Резервная почта не настроена)',
    rateLimitTip: 'Для защиты от спама уведомления в Telegram от этого адреса временно заглушены.',
  },

  replyCard: {
    promptTitle: '✉️ <b>Ответить</b>',
    successTitle: '✅ <b>Ответ отправлен</b>',
    errorTitle: '❌ <b>Ошибка отправки</b>',
    labelFrom: 'От',
    labelTo: 'Кому',
    labelSubject: 'Тема',
    labelCert: 'Message-ID',
    labelSummary: 'Ответ',
    inputPrompt: '💬 <i>Отправьте ответ (текст, фото, файл или стикер):</i>',
    cancelTip: '',
    footerNote: '',
    toastActivated: '💬 Режим ответа включён. Отправьте текст в чат.',
    emptyBodyError: '❌ Текст ответа не может быть пустым (без вложений). Повторите или /cancel.',
    noKeySessionTerminated: '⚠️ Не настроен Resend API Key. Сессия завершена.',
    noKeyCard:
      `⚠️ <b>【 Не настроен ключ отправки 】</b>\n━━━━━━━━━━━━━━━━━━\n` +
      `Укажите <b>Resend API Key</b> для ответа с собственного домена:\n` +
      `💡 Способ 1: Отправьте <code>/setresend re_your_key</code>\n` +
      `💡 Способ 2: Нажмите кнопку ниже`,
    replyFailedCard: (error: string) => `❌ <b>Ошибка отправки ответа</b>\nПричина: <code>${error}</code>`,
    sessionExpiredToast: '⏳ Данные контекста ответа истекли. Нажмите «Ответить» на письме ещё раз.',
  },

  composeCard: {
    selectSenderTitle: '✉️ <b>Написать · Отправитель</b>',
    selectSenderPrompt: 'Выберите адрес или введите свой префикс:',
    selectSenderTip: 'Выберите адрес отправки ниже или введите свой префикс:',
    stepToTitle: '✉️ <b>Написать (1/3) Кому</b>',
    stepToPrompt: '💬 <i>Введите email получателя (напр. alice@example.com):</i>',
    stepToSuggestPrompt: '💬 <i>Нажмите на частый адрес ниже или введите новый email:</i>',
    recipientTagWhitelist: '⭐ Белый список:',
    recipientTagOutbound: '📤 Исходящий:',
    recipientTagInbound: '📥 Входящий:',
    btnWhitelistContacts: (count: number) => `⭐ Белый список (${count})`,
    btnRecentContacts: (count: number) => `🕒 Недавние (${count})`,
    btnBackSuggested: '⬅️ Назад',
    btnPagePrev: '⬅️ Пред.',
    btnPageNext: 'След. ➡️',
    toViewWhitelistHeader: (count: number, page: number, totalPages: number) =>
      `• <b>⭐ Белый список:</b> всего ${count} (Стр. ${page}/${totalPages})`,
    toViewRecentHeader: (count: number, page: number, totalPages: number) =>
      `• <b>🕒 Недавние контакты:</b> всего ${count} (Стр. ${page}/${totalPages})`,
    toViewEmptyWhitelist: 'В белом списке нет email-адресов',
    toViewEmptyRecent: 'Недавних контактов пока нет',
    stepSubjectTitle: '✉️ <b>Написать (2/3) Тема</b>',
    stepSubjectPrompt: '💬 <i>Введите тему письма:</i>',
    stepBodyTitle: '✉️ <b>Написать (3/3) Текст</b>',
    stepBodyPrompt: '💬 <i>Введите текст письма (текст, фото, файл или стикер):</i>',
    confirmTitle: '🚀 <b>【 Подтверждение отправки 】</b>',
    confirmPrompt: '<i>Можно дослать фото/файлы/стикеры во вложения или нажать Отправить</i>',
    confirmCountdownPrompt: (seconds: number) =>
      `⏳ <b>Автоотправка через ${seconds}с</b>\n<i>Нажмите ниже, чтобы отправить сразу, поставить на паузу или отменить</i>`,
    confirmCountdownPausedPrompt: '⏸ <b>Автоотправка на паузе</b>\n<i>Подтвердите отправку вручную или отмените</i>',
    btnPauseAutoSend: '⏸ Пауза автоотправки',
    toastAutoSendPaused: '⏸ Автоотправка приостановлена; подтвердите вручную',
    unconfirmedReminderCard: (to: string, subject: string, seconds: number) =>
      `⏰ <b>【 Напоминание о неподтверждённом письме 】</b>\n━━━━━━━━━━━━━━━━━━\nПисьмо ждёт подтверждения уже <code>${seconds}</code>с:\n• <b>Кому:</b> <code>${to}</code>\n• <b>Тема:</b> <b>${subject}</b>\n━━━━━━━━━━━━━━━━━━\n<i>Нажмите ниже, чтобы отправить или отменить</i>`,
    successTitle: '✅ <b>Письмо отправлено</b>',
    errorTitle: '❌ <b>Ошибка отправки</b>',
    btnConfirmSend: '🚀 Отправить',
    btnCancel: '❌ Отмена',
    btnCustomPrefix: '✍️ Свой префикс',
    customPrefixTitle: '✍️ <b>【 Новое письмо · Свой префикс 】</b>',
    customPrefixPrompt: '💬 <i>Введите префикс отправителя (напр. hello или dev):\nАдрес будет <code>&lt;prefix&gt;@domain</code></i>',
    customPrefixDomainLabel: (domain: string) => `Текущий домен: <code>@${domain}</code>`,
    customPrefixBody: (domain: string) =>
      `Отправьте желаемый <b>префикс (Local Part)</b>, например <code>hello</code>, <code>support</code>:\n` +
      `Адрес отправителя будет <code>&lt;prefix&gt;@${domain}</code>`,
    invalidEmailAlert: '❌ Неверный формат email. Попробуйте еще раз (напр. alice@example.com) или /cancel.',
    invalidPrefixAlert: '❌ Неверный префикс (только латиница, цифры, точка, дефис и _). Повторите или /cancel.',
    noApiKeyAlert: '⚠️ Не настроен Resend API Key. Отправка невозможна.',
    noKeyCard:
      `⚠️ <b>【 Не настроен ключ отправки 】</b>\n━━━━━━━━━━━━━━━━━━\n` +
      `Перед отправкой настройте <b>Resend API Key</b>:\n` +
      `💡 Способ 1: Отправьте <code>/setresend re_your_key</code>\n` +
      `💡 Способ 2: Нажмите кнопку ниже`,
    senderPickedToast: (sender: string) => `✅ Отправитель: ${sender}`,
    recipientPickedToast: (recipient: string) => `✅ Получатель: ${recipient}`,
    sessionExpiredToast: '⏳ Сессия создания письма истекла. Отправьте /send заново.',
    invalidRecipientToast: '⚠️ Некорректный адрес получателя',
    sameAddressToast: '⚠️ Отправитель и получатель совпадают',
    emptyBodyPrompt: '❌ Текст письма и вложения пусты! Отправьте текст, файл или /cancel.',
    attachmentSummaryLine: (count: number, names: string, size: string) =>
      `<b>📎 Вложения (${count}):</b> <code>${names}</code> (${size})\n`,
    bodyPreviewLabel: '<b>Превью текста:</b>',
    summaryLabel: '<b>Фрагмент текста:</b>',
    errorDetailLabel: '<b>Ошибка:</b>',
    resendErrorTip: '💡 <i>Проверьте права Resend API Key, статус верификации домена или смените адрес.</i>',
    resendSetKeyPrompt:
      `🔑 <b>【 Привязка Resend API Key 】</b>\n━━━━━━━━━━━━━━━━━━\n` +
      `Отправьте ключ из панели Resend (начинается с <code>re_</code>).\n` +
      `Отправка станет доступна мгновенно, без перезапуска Worker:`,
    resendKeyEmptyError: '❌ Resend API Key не может быть пустым! Отправьте правильный ключ или /cancel.',
    resendKeyBound: (maskedKey: string) =>
      `✅ <b>Resend API Key привязан!</b>\n` +
      `Сохранено в KV: <code>${maskedKey}</code>\n\n` +
      `🚀 Теперь можно нажимать «Ответить» или отправлять <code>/send</code>!`,
    resendSetCmdHelp:
      `🔑 <b>【 Настройка ключа отправки Resend 】</b>\n━━━━━━━━━━━━━━━━━━\n` +
      `Формат: <code>/setresend re_xxxxxxxx</code>\n\n` +
      `💡 Можно также нажать «Настроить ключ» при ответе или отправке писем.`,
    resendSetCmdSuccess: (maskedKey: string) =>
      `✅ <b>Resend API Key успешно привязан!</b>\n` +
      `Сохранено в KV: <code>${maskedKey}</code>\n\n` +
      `🚀 Теперь можно отвечать на письма или писать новые через <code>/send</code>!`,
  },

  senderProfile: {
    btnManageProfiles: '🪪 Профили отправителя',
    menuTitle: '🪪 <b>【 Профили и шаблоны отправки 】</b>',
    menuDesc: 'Настройте отображаемое имя, подпись, должность, контакты, нижний колонтитул, Reply-To и BCC для каждого маршрута. Ненастроенные маршруты наследуют глобальный профиль.',
    menuNotConfigured: 'не задан',
    menuCustomConfigured: 'задан персональный профиль',
    menuInheritDefault: 'наследует глобальный',
    statusLabel: 'Статус',
    btnGlobalDefault: '🌐 Глобальный профиль по умолчанию',
    detailTitle: (target: string) => `🪪 <b>【 Профиль отправителя · ${target} 】</b>`,
    sourceCustom: 'Индивидуальный',
    sourceDefault: 'Наследуется',
    sourceEmpty: 'Не задано',
    labelDisplayName: 'Имя отправителя',
    labelClosing: 'Заключение',
    labelSignOff: 'Имя в подписи',
    labelTitleOrOrg: 'Должность / Команда',
    labelContact: 'Контакты / Сайт',
    labelFooter: 'Нижний колонтитул',
    labelGreeting: 'Приветствие',
    labelReplyTo: 'Reply-To',
    labelBcc: 'BCC по умолчанию',
    notSet: '<i>Не задано</i>',
    btnEditDisplayName: '✏️ Имя отправителя',
    btnEditSignature: '✍️ Заключение и подпись',
    btnEditTitle: '🏷️ Должность / Команда',
    btnEditContact: '🔗 Контакты',
    btnEditFooter: '📌 Колонтитул',
    btnEditGreeting: '👋 Приветствие',
    btnEditHeaders: '↩️ Reply-To / BCC',
    btnBulkTemplate: '📝 Массовый шаблон',
    btnApplyPreset: '🎭 Применить пресет',
    btnResetProfile: '🗑️ Сбросить',
    btnBackProfiles: '🔙 К списку профилей',
    presetTitle: (target: string) => `🎭 <b>【 Выбор пресета · ${target} 】</b>`,
    presetPersonal: '👤 Личный',
    presetSupport: '🎧 Поддержка',
    presetBusiness: '💼 Деловой',
    presetMinimal: '✨ Минимализм',
    presetApplied: (name: string) => `✅ Применён пресет: ${name}`,
    resetSuccess: '✅ Профиль маршрута очищен; восстановлено наследование.',
    editFieldPrompt: (fieldLabel: string, currentVal: string) =>
      `✏️ Отправьте новое значение для <b>${fieldLabel}</b>:\nТекущее: <code>${currentVal || 'Не задано'}</code>\n\n<i>💡 Отправьте <code>clear</code> для очистки или /cancel для отмены.</i>`,
    editHeadersPrompt: (replyTo: string, bcc: string) =>
      `↩️ Отправьте <b>Reply-To и BCC по умолчанию</b>:\n<code>Reply-To: ${replyTo || ''}</code>\n<code>BCC: ${bcc || ''}</code>\n\n<i>💡 Оставьте пустым для очистки; несколько BCC через запятую; /cancel для отмены.</i>`,
    editSignaturePrompt: (closing: string, signOff: string) =>
      `✍️ Отправьте <b>Заключение и имя в подписи</b>:\n<code>Closing: ${closing || ''}</code>\n<code>Sign-off: ${signOff || ''}</code>\n\n<i>💡 Оставьте пустым для очистки; при пустом имени используется имя отправителя.</i>`,
    bulkPromptTitle: (target: string) => `📝 <b>【 Многострочный шаблон · ${target} 】</b>`,
    bulkPromptHint: 'Скопируйте, отредактируйте и отправьте шаблон (пусто или <code>none</code> для очистки; /cancel для отмены):',
    bulkSuccess: (target: string) => `✅ Профиль <b>${target}</b> обновлён!`,
    bulkInvalidEmail: (field: string, val: string) => `❌ Неверный email в <b>${field}</b>: <code>${val}</code>`,
    editSuccess: (fieldLabel: string) => `✅ Поле <b>${fieldLabel}</b> обновлено!`,
    invalidEmailError: '❌ Неверный формат email. Попробуйте ещё раз:',
    togDisplayName: 'Имя',
    togSignature: 'Подпись',
    togFooter: 'Сноска',
    togGreeting: 'Приветствие',
    togReplyTo: 'Reply-To',
    togBcc: 'BCC',
    unconfiguredSuffix: '(Пусто)',
    alertUnconfigured: (part: string) => `⚠️ Поле «${part}» ещё не настроено для этого маршрута.`,
    alertSessionExpired: '⚠️ Карточка подтверждения устарела. Используйте последнее окно.',
    previewFrom: 'Имя отправителя',
    previewReplyTo: 'Reply-To',
    previewBcc: 'BCC по умолчанию',
    previewSignature: 'Предпросмотр подписи',
    previewGreeting: 'Приветствие',
    previewFooter: 'Предпросмотр сноски',
    replyConfirmTitle: '📨 <b>【 Подтверждение ответа 】</b>',
  },

  inbox: {
    title: (page) => `📬 <b>[ Недавние письма · Стр. ${page} ]</b>`,
    filterSummary: (dirLabel, timeLabel, mktLabel, count) =>
      `🔎 <b>Вид:</b> ${dirLabel} · ${timeLabel} · ${mktLabel} (всего <b>${count}</b>)`,
    dirInbound: 'Входящие',
    dirAll: 'Все',
    dirOutbound: 'Исходящие',
    timeAll: 'Всё время',
    timeToday: 'Сегодня',
    time7d: '7 дней',
    time30d: '30 дней',
    mktAll: 'С промо',
    mktNonMkt: 'Без промо',
    mktOnly: 'Только промо',
    btnHideMkt: '🚫 Скрыть промо',
    btnShowMkt: '📢 Показать промо',
    btnPageSize: (size) => `📄 ${size}/стр`,
    btnPrev: '⬅️ Назад',
    btnNext: 'Далее ➡️',
    btnRefresh: '🔄 Обновить',
    btnExportFiltered: '📦 Экспорт вида',
    emptyList: '📭 <i>Писем по заданным фильтрам не найдено.</i>',
    emptyPreview: '(Нет текста)',
    dbNotReady: '⚠️ <b>D1 не подключена:</b> Cloudflare D1 (<code>env.DB</code>) не настроена.',
    footerTip: 'Нажмите на письмо для просмотра:',
    toastSentCard: '📨 Карточка письма отправлена',
    toastNotFound: '❌ Письмо в архиве не найдено',
    toastSessionExpired: '⏳ Сессия истекла, обновление...',
    toastRefreshed: '🔄 Обновлено',
    replayArchiveBadge: (timeStr) => `🕰️ <b>Архив:</b> <code>${timeStr}</code>`,
    time90d: '90 дней',
    authAll: 'Любая',
    authVerified: 'SPF+DKIM OK',
    authUnverified: 'Не пройдена',
    btnFilterPanel: '🔍 Фильтры',
    btnClearFilters: '🧹 Сбросить',
    btnBackFilter: '🔙 К фильтрам',
    btnFilterTime: 'Период',
    btnFilterRoute: 'Маршрут',
    btnFilterIntent: 'Категория',
    btnFilterAttr: 'Свойства',
    btnFilterSender: 'Отправитель',
    btnFilterKeyword: 'Поиск',
    btnApplyFilters: (count) => `✅ Показать (${count})`,
    filterPanelTitle: '🔍 <b>Фильтры писем</b>',
    filterMatchedCount: (count) => `📊 <b>Найдено:</b> <b>${count.toLocaleString('en-US')}</b> писем`,
    filterAllRoutes: 'Все маршруты',
    filterAllIntents: 'Все категории',
    filterUnlimited: 'Не важно',
    filterNone: 'Нет',
    badgeAll: 'Все',
    badgeSet: 'Задан',
    badgeUnlimited: 'Все',
    badgeNone: 'Нет',
    labelTime: 'Период',
    labelDirection: 'Направление',
    labelRoutes: 'Маршрут',
    labelSender: 'Отправитель',
    labelIntents: 'Категория',
    labelAttributes: 'Промо/Auth',
    labelKeyword: 'Ключевое слово',
    subMenuTimePrompt: '📅 <b>[ Выберите период ]</b>\n━━━━━━━━━━━━━━━━━━\nВыберите интервал или введите дату UTC:',
    subMenuRoutePrompt: '🔀 <b>[ Фильтр по маршруту ]</b>\n━━━━━━━━━━━━━━━━━━\nОтметьте префиксы или введите адрес:',
    subMenuSenderPrompt: '👤 <b>[ Фильтр по отправителю ]</b>\n━━━━━━━━━━━━━━━━━━\n🕒 Недавние / 🔥 Частые (нажмите для выбора или введите вручную):',
    subMenuIntentPrompt: '🏷️ <b>[ Фильтр по категории писем ]</b>\n━━━━━━━━━━━━━━━━━━\nВыберите категории (пусто = все):',
    btnManualSenderInput: '✏️ Ввести email/@домен',
    btnClearSender: '🧹 Очистить',
    noSenderSuggestions: 'История пока пуста; нажмите ниже для ввода.',
    subMenuAttrPrompt: '🛡️ <b>[ Свойства, Auth и направление ]</b>\n━━━━━━━━━━━━━━━━━━\nНажимайте кнопки для переключения:',
    inputPromptDate: '📅 <b>[ Свой интервал дат (UTC) ]</b>\n━━━━━━━━━━━━━━━━━━\nНапр.: <code>2026-11-01 ~ 2026-12-09</code> или <code>2026-12-01</code>\n<code>clear</code> — сброс, <code>/cancel</code> — отмена.',
    inputPromptSender: '👤 <b>[ Отправитель / Домен ]</b>\n━━━━━━━━━━━━━━━━━━\nНапр.: <code>@github.com</code> или <code>billing@stripe.com</code>\n<code>clear</code> — сброс, <code>/cancel</code> — отмена.',
    inputPromptKeyword: '🔍 <b>[ Ключевое слово ]</b>\n━━━━━━━━━━━━━━━━━━\nПоиск по теме, тексту и ИИ-сводке:\n<code>clear</code> — сброс, <code>/cancel</code> — отмена.',
    inputPromptRoute: '🔀 <b>[ Маршрут или адрес получателя ]</b>\n━━━━━━━━━━━━━━━━━━\nНапр.: <code>support, billing</code> или <code>vip@example.com</code>\n<code>clear</code> — сброс, <code>/cancel</code> — отмена.',
    btnCancelInput: '❌ Отмена ввода',
    toastFiltersCleared: '🧹 Фильтры сброшены',
    btnViewInbox: '📬 Недавние',
  },

  attachments: {
    unsupportedType: (ext: string) =>
      `Неподдерживаемый тип файла (.${ext || 'нет'}). Разрешены: изображения, PDF, TXT/MD/CSV/JSON, ZIP, Office`,
    fileTooLarge: (sizeMb: string, maxMb: number) =>
      `Файл слишком большой (${sizeMb}МБ). Лимит на вложение: ${maxMb}МБ`,
    magicMismatchPhoto: 'Ошибка проверки содержимого изображения',
    magicMismatchExt: (ext: string) => `Содержимое файла не соответствует расширению .${ext}`,
    telegramTooBig: 'Файл превышает лимит загрузки Telegram Bot 20МБ',
    telegramFetchFailed: 'Не удалось получить файл из Telegram, отправьте снова',
    exceedsLimit: (limitMb: string) => `Файл слишком большой, превышен лимит ${limitMb}МБ`,
    downloadFailed: 'Не удалось скачать файл, отправьте снова',
    emptyFile: 'Файл пуст',
    downloadTimeout: 'Таймаут загрузки вложения или ошибка сети, повторите попытку',
    dbNotBound: '❌ База D1 не подключена; невозможно сохранить вложения.',
    outboundDisabled: 'Исходящие вложения отключены администратором',
    tooManyAttachments: (max: number) => `❌ Максимум ${max} вложений. Сначала отправьте или очистите.`,
    retryOrCancel: 'Отправьте снова или нажмите Отмена.',
    clearedPrompt: '🗑 Вложения очищены. Отправьте текст или новые файлы.',
    emptyBodyAndAttachments: '❌ Текст и вложения пусты. Нажмите «Ответить» снова.',
    inboundPhotoLabel: 'Вложенное фото',
    inboundDocLabel: 'Вложение письма',
    inboundEmailSubjectLabel: 'Письмо:',
    inboundAlbumHeader: (count: number) => `🖼️ <b>Фотографии из письма (${count})</b>`,
    inboundPushReport: (delivered: number, total: number, skipped: number) =>
      `📎 Отправлено вложений в чат: ${delivered}/${total}${skipped > 0 ? ` (${skipped} не удалось загрузить)` : ''}`,
    archiveTag: 'Архив',
  },

  common: {
    kvNotReady: '⚠️ База KV не готова',
    sessionExpired: '❌ Сессия истекла или устарела',
    contextExpired: '❌ Контекст письма истёк',
    sendingEmail: '🚀 Отправка письма...',
    resendNotSet: '⚠️ Не настроен Resend API Key',
    aiNotConfigured: '⚪ Не настроен',
    btnRetry: '🔄 Повторить',
    btnRetrySend: '🔄 Повторить отправку',
    btnResendCompose: '✍️ Написать снова',
    btnBindResendKey: '🔑 Привязать ключ Resend',
    btnNewEmail: '✍️ Написать ещё',
    btnClearAttachments: '🗑 Очистить вложения',
    toastAttachmentsCleared: '🗑 Вложения очищены',
    unknownError: 'Неизвестная ошибка',
    noSubject: '(Без темы)',
    noBody: '(Без текста)',
    idleTextPrompt: '💡 <i>Чтобы управлять правилами, отправьте <code>/menu</code> для панели, <code>/send</code> для нового письма или <code>/help</code>.</i>',
    attachmentFailedTitle: '⚠️ <b>Ошибка обработки вложения</b>',
    defaultForwardTarget: 'По умолчанию',
    routeNotFoundToast: '⚠️ Маршрут не найден или удалён',
  },

  emailActions: {
    btnAiSummary: '✨ AI Сводка',
    btnAiTranslate: '🌐 AI Перевод',
    btnCopyBody: '📋 Копировать текст',
    toastCachedSummary: '⚡ Загружена кэшированная AI-сводка',
    toastSummarizing: '🧠 Генерирую AI-сводку...',
    cacheSummaryProvider: 'Кэш сводки',
    toastCachedTranslation: '⚡ Загружен кэшированный перевод',
    toastTranslating: '🌐 Перевожу письмо через AI...',
    cacheTranslationProvider: 'Кэш перевода',
    summaryCardTitle: '✨ <b>【 AI Сводка письма 】</b>',
    summaryCardFooter: (provider: string) => `🤖 AI Движок: ${provider} · Только на этом устройстве`,
    summaryFailedCard: (error: string, timeoutSec: number, maxChars: string, maxTokens: number) =>
      `⚠️ <b>AI-сводка не удалась:</b> <code>${error}</code>\n\n💡 <i>Лимиты: тайм-аут ${timeoutSec}с / ${maxChars} симв. / ${maxTokens} токенов</i>\n<i>Проверьте провайдера (/provider) или /ailimits.</i>`,
    translateCardTitle: '🌐 <b>【 AI Перевод письма 】</b>',
    translateCardPagedTitle: (page: number, total: number) => `🌐 <b>【 AI Перевод письма (Стр. ${page}/${total}) 】</b>`,
    translateOrigSubject: '📌 <b>Оригинал темы:</b>',
    translateTransSubject: '🎯 <b>Перевод темы:</b>',
    translateTruncatedNote: '⚠️ <i>Письмо длинное — перевод усечён по лимитам контекста или токенов. Увеличьте в «Лимитах AI» и очистите кэш.</i>',
    translateCardFooter: (provider: string) => `🌐 Перевод: ${provider} · Локальный кэш`,
    translateFailedCard: (error: string, timeoutSec: number, maxChars: string, maxTokens: number) =>
      `⚠️ <b>AI-перевод не удался:</b> <code>${error}</code>\n\n💡 <i>Лимиты: тайм-аут ${timeoutSec}с / ${maxChars} симв. / ${maxTokens} токенов</i>\n<i>Проверьте настройки AI или /ailimits.</i>`,
    aiNotConfiguredSummaryCard:
      '⚠️ <b>AI-движок не настроен.</b>\nПерейдите в <code>/provider</code> для настройки AI-провайдера или воспользуйтесь встроенным Workers AI.',
    aiNotConfiguredTranslateCard:
      '⚠️ <b>AI-движок не настроен.</b>\nПерейдите в <code>/provider</code> для настройки AI-провайдера и запуска перевода.',
    toastCopyReady: '📋 Чистый текст подготовлен в сообщении ниже',
    copyTitle: '📋 <b>【 Копирование текста письма 】</b>',
    copyHint: '💡 <i>Нажмите или выделите блок ниже для копирования текста целиком:</i>',
    copyTruncatedNote: '...(Письмо слишком длинное; используйте кнопку «Полный текст» для всей HTML-версии)',
    emptyBodyText: '(Письмо не содержит текста)',
    toastDeliveringDoc: '📄 Генерирую изолированный HTML-документ...',
    docCaptionTitle: '📄 <b>Безопасный автономный HTML-просмотр</b>',
    docCharCount: (count: number) => `Размер оригинала: <b>${count}</b> симв.`,
    docSecurityNote: '🔒 <i>Защита песочницей (Content-Security-Policy) без внешних скриптов. Откройте локально.</i>',
    fallbackReaderTitle: '📖 <b>【 Резервный просмотр письма 】</b>',
    fallbackReaderNote: '⚠️ <i>Прямая отправка документа в Telegram не удалась (сеть/лимит). Выберите чтение в чате:</i>',
    btnInChatRead: '📖 Читать по страницам',
    btnInChatReadPage1: '📖 Читать в чате (Стр. 1)',
    btnExtractPlain: '📋 Текст без разметки',
    btnSendFullHtml: '📄 Отправить весь HTML',
    toastLoadingPage: (page: number, total: number) => `📖 Загрузка стр. ${page}/${total}...`,
    pageReaderTitle: (page: number, total: number) => `📖 <b>【 Чтение письма в чате (Стр. ${page}/${total}) 】</b>`,
    pageReaderStats: (start: number, end: number, total: number) => `<i>Символы ${start}-${end} из ${total}</i>`,
    btnPrevPage: '⬅️ Назад',
    btnNextPage: 'Далее ➡️',
    webPageTitleSuffix: 'Полный текст письма',
    webPageBanner: 'Сквозной защищённый просмотр',
    webPageToLabel: 'Кому',
    webPageAttachmentsTitle: (count: number) => `Вложения (${count})`,
    webPageFooter: 'Создано шлюзом cf-mail2tg-aibot в Worker · Полностью автономно',
    webPageCopyBtn: '📋 Копировать весь текст',
    webPageCopiedBtn: '✅ Весь текст скопирован',
  },

  aiMenu: {
    title: '🧠 <b>【 Настройка AI-провайдера и модели 】</b>',
    labelProvider: '<b>Текущий провайдер:</b>',
    labelModel: '<b>Активная модель:</b>',
    labelKeyStatus: '<b>Ключ API:</b>',
    labelLimits: '<b>Лимиты генерации:</b>',
    labelFeatures: '<b>Функции:</b> AI-классификация писем, коды, сводка и перевод',
    keyReady: '✅ Подключён',
    keyFree: '🆓 Встроенный (ключ не нужен)',
    keyUnbound: '❌ Не привязан',
    limitsSummary: (sec: number, chars: string, tokens: string) => `тайм-аут ${sec}с / контекст ${chars} / вывод ${tokens}`,
    menuTip: '💡 <i>Отправьте команду /provider или нажмите на провайдера ниже для смены:</i>',
    toastSwitchedProvider: (name: string) => `✅ Провайдер: ${name}`,
    providerSwitchedSuccess: '✅ Провайдер AI переключён! Ключ API обновлён:',
    modelMenuTip: '💡 <i>Нажмите модель ниже для переключения или отправьте название модели в ответ:</i>',
    toastSwitchedModel: (model: string) => `✅ Модель: ${model}`,
    modelUpdated: (model: string) => `✅ Модель обновлена на <code>${model}</code>!`,
    modelMenuMoreTip: '💡 <i>Не видите нужную? Отправьте ID модели в чат или нажмите «Выбрать модель» в меню.</i>',
    setAiKeyPrompt: (provider: string) =>
      `🔑 <b>【 Привязка ключа AI (${provider}) 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Отправьте ваш API Key в ответ (поддерживает префиксы <code>sk-</code>, <code>AIza</code> и др.):`,
    toastKeyCleared: '✅ Ключ AI очищен',
    keyClearedNote: '✅ <b>Ключ AI удалён из KV.</b> Используются переменные окружения (env) или режим по умолчанию.',
    keyEmptyError: '❌ Ключ API не может быть пустым.',
    keySavedSuccess: (masked: string) => `✅ Ключ API сохранён (<code>${masked}</code>)! Все вызовы AI теперь используют его.`,
    providerFreeReady: '🆓 <b>Бесплатная квота активна (API Key не требуется)</b>',
    providerReplyTip: '💡 <i>Отправьте ID провайдера (напр. deepseek, groq) или нажмите «Сменить провайдера» в /menu.</i>',
    providerActiveMark: ' ✅ (Активен)',
    modelRecommendedMark: ' ⭐️ (Рекомендуемая)',
    modelEmptyList: '<i>У этого провайдера нет предустановленного списка моделей.</i>',
    modelReplyTip: (count: number) =>
      `💡 <i>Отправьте ID модели (напр. deepseek-reasoner) или введите номер <code>1-${count}</code>.</i>`,
    limitsTitle: '⏱️ <b>【 Лимиты AI-генерации 】</b>',
    limitsTimeoutLabel: '<b>⏱️ Тайм-аут запроса:</b>',
    limitsContextLabel: '<b>📄 Макс. символов контекста:</b>',
    limitsTokensLabel: '<b>🧮 Макс. токенов ответа:</b>',
    limitsSourceCustom: 'Пользовательские в KV',
    limitsSourceEnv: 'Переменные окружения',
    limitsSourceDefault: 'Стандартный пресет',
    limitsSecUnit: (sec: number) => `${sec} сек`,
    limitsCharUnit: (chars: string) => `${chars} симв.`,
    limitsTip: '💡 <i>Увеличение лимитов снижает усечение и тайм-ауты на длинных письмах (учитывайте лимиты провайдера).</i>',
    btnTimeout: '⏱️ Настроить тайм-аут',
    btnContext: '📄 Лимит контекста',
    btnTokens: '🧮 Лимит токенов',
    btnMaxMode: '🚀 Макс. режим (длинные письма)',
    btnResetDefault: '🔄 Сброс по умолчанию',
    btnBackLimits: '⬅️ Назад к лимитам AI',
    timeoutSubTitle: '⏱️ <b>【 Тайм-аут AI-запроса 】</b>',
    contextSubTitle: '📄 <b>【 Макс. длина входного контекста 】</b>',
    tokensSubTitle: '🧮 <b>【 Макс. длина ответа (Max Tokens) 】</b>',
    currentValLabel: 'Текущее значение:',
    presetOrCustomTip: 'Выберите пресет или введите значение вручную:',
    btnCustomTimeout: '✍️ Свой (30-600 с)',
    btnCustomContext: '✍️ Свой (2k-500k)',
    btnCustomTokens: '✍️ Свой (512-65536)',
    presetTimeoutLabel: (sec: number, isDefault?: boolean, mins?: number) =>
      `${sec} сек${mins ? ` (${mins} мин)` : ''}${isDefault ? ' · По умолч.' : ''}`,
    presetContextLabel: (chars: string, isDefault?: boolean) =>
      `${chars} симв.${isDefault ? ' · По умолч.' : ''}`,
    presetTokenLabel: (tokens: string, isDefault?: boolean) =>
      `${tokens} tokens${isDefault ? ' · По умолч.' : ''}`,
    toastSetTimeout: (sec: number) => `✅ Тайм-аут: ${sec} сек`,
    toastSetContext: (chars: string) => `✅ Контекст: ${chars} симв.`,
    toastSetTokens: (tokens: string) => `✅ Макс. токенов: ${tokens}`,
    toastMaxMode: '🚀 Включён максимальный режим',
    toastResetDefaults: '🔄 Лимиты сброшены к стандартным',
    noticeLimitsUpdated: '✅ Параметры AI обновлены',
    noticeMaxMode: '🚀 Включён <b>Макс. режим</b> (300с / 200k симв. / 32768 токенов)!',
    noticeResetDefaults: '🔄 Лимиты сброшены на стандартные (120с / 50k симв. / 8192 токенов)!',
    noticeCustomSaved: '✅ Пользовательский лимит сохранён',
    customTimeoutPrompt: '⏱️ <b>Введите тайм-аут в секундах (30 ~ 600):</b>\nНапр. <code>180</code> (или /cancel)',
    customContextPrompt: '📄 <b>Введите макс. число символов текста (2000 ~ 500000):</b>\nНапр. <code>100000</code> (или /cancel)',
    customTokensPrompt: '🧮 <b>Введите макс. число выходных токенов (512 ~ 65536):</b>\nНапр. <code>16384</code> (или /cancel)',
    customTimeoutError: (minSec: number, maxSec: number) => `❌ Введите целое число от ${minSec} до ${maxSec} секунд.`,
    customContextError: (min: number, max: number) => `❌ Введите целое число от ${min} до ${max} символов.`,
    customTokensError: (min: number, max: number) => `❌ Введите целое число от ${min} до ${max} токенов.`,
  },

  exportPanel: {
    title: '📦 <b>【 Панель экспорта архива 】</b>',
    securityNotReadyBanner: '🚨 <b>Блокировка безопасности (не настроено):</b> установите <code>EXPORT_SIGNING_SECRET</code> и разрешите D1.',
    dbNotReadyBanner: '⚠️ <b>База архива (D1) не готова:</b> выполните SQL-миграцию перед экспортом.',
    dbMigrateHint: '<i>Подсказка: см. раздел миграции в docs/DEPLOYMENT.md.</i>',
    labelPartition: '<b>📚 Раздел:</b>',
    labelTime: '<b>📅 Период:</b>',
    labelDirection: '<b>✉️ Направление:</b>',
    labelRoutes: '<b>🗂️ Маршруты:</b>',
    labelIntents: '<b>🎯 Категории:</b>',
    labelAttributes: '<b>🛡️ Атрибуты:</b>',
    labelSender: '<b>👤 Отправитель:</b>',
    labelKeyword: '<b>🔍 Ключевое слово:</b>',
    labelFormat: '<b>📑 Формат:</b>',
    labelScope: '<b>📄 Полнота:</b>',
    matchedSummary: (count: string, size: string) => `📊 <b>Найдено:</b> ${count} писем (ориентировочно ${size})`,
    securityFooter: '🔒 <i>Только в приватном чате админа · Защита подписью HMAC и санитизация CSV</i>',
    timeAll: 'За всё время',
    timeToday: 'Сегодня',
    time7d: '7 дней',
    time30d: '30 дней',
    time90d: '90 дней',
    dirInbound: 'Только входящие',
    dirOutbound: 'Только исходящие',
    dirAll: 'Входящие + исходящие',
    allRoutes: 'Все маршруты',
    allIntents: 'Все категории',
    mktExclude: 'Без маркетинга',
    mktOnly: 'Только маркетинг',
    mktAll: 'Без фильтра маркетинга',
    authVerified: 'Только SPF/DKIM',
    authUnverified: 'Непроверенные',
    authAll: 'Любой статус',
    fwdForwarded: 'Переслано',
    fwdFailed: 'Ошибка пересылки',
    fwdNone: 'Без пересылки',
    fwdAll: 'Любой статус',
    unlimited: 'Не ограничено',
    none: 'Нет',
    scopeMetadata: 'Метаданные и фрагмент',
    scopeFull: 'Полный текст и заголовки',
    formatAllLabel: 'Все форматы (CSV+JSON+MD)',
    badgeItems: (count: number) => `${count} шт.`,
    badgeAll: 'Все',
    badgeSet: 'Задано',
    badgeMetadata: 'Сниппет',
    badgeFull: 'Полный',
    btnTime: (label: string) => `📅 Период: ${label}`,
    btnRoute: (badge: string) => `🗂️ Маршрут: ${badge}`,
    btnIntent: (badge: string) => `🎯 Тема: ${badge}`,
    btnAttr: '🛡️ Атрибуты и поиск',
    btnSender: (badge: string) => `👤 Отправитель: ${badge}`,
    btnKeyword: (badge: string) => `🔍 Поиск: ${badge}`,
    btnFormat: (label: string) => `📑 Формат: ${label}`,
    btnScope: (badge: string) => `📄 Объём: ${badge}`,
    btnRunFiltered: (count: number) => `🚀 Экспортировать выбранные (${count})`,
    btnAllConfirm: '📦 Экспортировать всё (подтв.)',
    btnReset: '🔄 Сбросить',
    btnBackPanel: '⬅️ Назад к панели',
    btnTimeAll: 'За всё время',
    btnTimeToday: 'Сегодня',
    btnTime7d: 'За 7 дней',
    btnTime30d: 'За 30 дней',
    btnTime90d: 'За 90 дней',
    btnTimeCustom: '✍️ Свой период',
    btnManualRoute: '✍️ Ввести префикс вручную',
    btnClearRoute: '🗑 Сбросить фильтр маршрута',
    btnClearIntent: '🗑 Сбросить категории',
    attrMktExclude: '🚫 Исключить спам/маркетинг',
    attrMktOnly: '📢 Только маркетинг',
    attrMktAll: '📬 Все (включая спам)',
    attrAuthVerified: '🛡️ Только проверенные',
    attrAuthUnverified: '⚠️ Без SPF/DKIM',
    attrAuthAll: '🔓 Любая проверка',
    attrFwdForwarded: '📬 Переслано',
    attrFwdFailed: '❌ Сбой пересылки',
    attrFwdNone: '⚪ Не пересылалось',
    attrFwdAll: '📮 Любая пересылка',
    attrDirInbound: '📥 Входящие',
    attrDirOutbound: '📤 Исходящие',
    attrDirAll: '📬 Все направления',
    btnFmtAll: '📦 Все форматы (CSV+JSON+MD)',
    btnAllCsv: '📊 Экспорт всего в CSV',
    btnAllJson: '🧬 Экспорт всего в JSON',
    btnAllMd: '📝 Экспорт всего в MD',
    btnAllThree: '📦 Все 3 формата сразу',
    btnCancelBack: '❌ Отмена',
    btnResumeExport: '▶️ Продолжить экспорт',
    btnReturnPanel: '⬅️ Вернуться к панели',
    btnCancelInput: '❌ Отменить ввод',
    errDateFormat: '❌ Используйте формат `YYYY-MM-DD..YYYY-MM-DD`, напр. `2026-04-01..2026-04-14` (или `clear`).',
    errCalendarDate: '❌ Некорректная календарная дата. Проверьте число и месяц.',
    errDateOrder: '❌ Дата начала не может быть позже даты окончания.',
    errSecurityBlocked: '🚨 Заблокировано безопасностью: задайте `EXPORT_SIGNING_SECRET`.',
    errDbNotReady: '⚠️ Таблицы D1 не готовы. Выполните миграцию.',
    errLocked: (sec: number) => `⏳ Выполняется другой экспорт. Повторите через ${sec} сек.`,
    errCooldown: (sec: number) => `⏳ Пауза между экспортами: подождите ${sec} сек.`,
    docTitle: (part: number) => `Архив почты (Часть ${part})`,
    docMeta: (fmt: string, count: number, size: string) => `Формат: ${fmt} | Писем: ${count} | Объём: ${size}`,
    docFilter: (summary: string) => `Фильтр: ${summary}`,
    emptyMatched: '📭 По текущим фильтрам писем не найдено.',
    receiptTitle: (icon: string) => `${icon} <b>【 Отчёт об экспорте завершён 】</b>`,
    receiptCount: (count: number) => `• <b>Экспортировано писем:</b> ${count}`,
    receiptFiles: (files: number, parts: number) => `• <b>Отправлено файлов:</b> ${files} (${parts} част.)`,
    receiptFilter: (summary: string) => `• <b>Фильтр:</b> ${summary}`,
    receiptElapsed: (ms: number) => `• <b>Затрачено времени:</b> ${ms} мс`,
    receiptWarn: (failures: number) => `⚠️ <i>Примечание: не удалось отправить ${failures} файлов (проверьте логи или повторите).</i>`,
    receiptSafe: '🔒 <i>Формулы CSV санитизированы. При желании удалите это сообщение после скачивания.</i>',
    receiptResumeTip: '⚠️ <i>Достигнут лимит файлов за один запуск — нажмите «Продолжить экспорт» для следующей партии.</i>',
    quickUsageHint: '💡 <i>Использование: <code>/export 7d csv</code> или <code>/export 30d json</code> (или отправьте <code>/export</code> без аргументов).</i>',
    quickStarting: (timeArg: string, fmtArg: string) => `📦 Запуск быстрого экспорта (<b>${timeArg}</b> · <b>${fmtArg}</b>)...`,
    toastSecurityLocked: '🚨 Экспорт заблокирован безопасностью',
    toastReset: '🔄 Фильтры сброшены',
    toastScopeMetadata: '📄 Выбран компактный режим (метаданные и фрагмент)',
    toastScopeFull: '📄 Выбран полный режим (весь текст и заголовки)',
    subMenuTimePrompt: '📅 <b>Выберите период или введите диапазон дат вручную:</b>',
    toastInvalidTime: '⚠️ Некорректный период',
    toastTimeUpdated: '📅 Период обновлён',
    subMenuRoutePrompt: '🗂️ <b>Выберите или введите префикс маршрута (мультивыбор):</b>',
    toastRouteCleared: '🗑 Фильтр маршрутов очищен',
    subMenuIntentPrompt: '🎯 <b>Выберите категории писем (мультивыбор):</b>',
    toastInvalidIntent: '⚠️ Неизвестная категория',
    toastIntentCleared: '🗑 Фильтр категорий очищен',
    subMenuAttrPrompt: '🛡️ <b>Настройте фильтры направления, маркетинга, SPF/DKIM и пересылки:</b>',
    subMenuFmtPrompt: '📑 <b>Выберите формат выгрузки архива:</b>',
    toastInvalidFmt: '⚠️ Неподдерживаемый формат',
    toastFmtSelected: (fmt: string) => `📑 Формат: ${fmt}`,
    toastKvSessionNeeded: '⚠️ Для текстового ввода требуется привязанный KV',
    inputPromptDate: '📅 <b>Введите свой период дат:</b>\n\nОтправьте в формате <code>YYYY-MM-DD..YYYY-MM-DD</code> (напр. <code>2026-04-01..2026-04-14</code>) или отправьте <code>clear</code>:',
    inputPromptSender: '👤 <b>Введите email или домен отправителя (напр. github.com):</b>\nОтправьте <code>clear</code> для сброса.',
    inputPromptKeyword: '🔍 <b>Введите слово для поиска по теме и тексту:</b>\nОтправьте <code>clear</code> для сброса.',
    inputPromptRoute: '🗂️ <b>Введите префикс маршрута (напр. shop, dev):</b>\nОтправьте <code>clear</code> для очистки.',
    allConfirmPrompt: (count: string, size: string) => `📦 <b>【 Подтверждение полного экспорта 】</b>\n\nНайдено писем: <b>${count}</b> (примерно ${size}).\nВыберите формат выгрузки:`,
    toastStartingAll: '📦 Запуск полного экспорта...',
    toastStartingRun: '🚀 Формирование экспорта...',
    toastKvUnavailable: '⚠️ Хранилище KV недоступно',
    toastResumeExpired: '⏳ Ссылка продолжения истекла или уже использована',
    toastResuming: '▶️ Продолжаю экспорт следующей партии...',
    toastResumeReadError: '⚠️ Не удалось прочитать состояние экспорта',
  },

  sources: {
    kvOverride: '(Переопределение KV)',
    envDefault: '(По умолчанию)',
  },
};
