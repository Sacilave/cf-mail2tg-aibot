import type { TranslationDict } from '../types';

export const deDE: TranslationDict = {
  langCode: 'de-DE',
  langName: 'Deutsch',
  flag: '🇩🇪',

  commandDesc: {
    start: '🚀 Übersicht',
    menu: '🎛️ Kontrollzentrum',
    settings: '🎛️ Kontrollzentrum',
    send: '✉️ Verfassen',
    recent: '📬 Letzte E-Mails & Archivindex',
    status: '📊 Status',
    config: '📊 Status',
    guide: '📖 Anleitung',
    setup: '⚡ Assistent',
    lang: '🌐 Sprache',
    provider: '🤖 KI-Anbieter',
    model: '🧠 KI-Modell',
    routes: '📂 Routen',
    keywords: '🚫 Spamfilter',
    addkeywords: '➕ Keywords +',
    resetkeywords: '🔄 Keywords Reset',
    add: '➕ Route +',
    del: '➖ Route -',
    setkey: '🔑 Key setzen',
    resetkey: '🔄 Key Reset',
    cancel: '❌ Abbrechen',
    export: '📦 Export',
    help: '❓ Hilfe',
  },

  dashboard: {
    title: '🎛️ <b>Kontrollzentrum</b>',
    desc: 'KI-Modelle, Routing, Spamfilter & Einstellungen:',
    btnAi: '🤖 KI-Modelle',
    btnRoutes: '📂 Routing',
    btnKeywords: '🚫 Spamfilter',
    btnForward: '📬 Weiterleitung',
    btnLang: '🌐 Sprache / Language',
    btnRefresh: '🔄 Aktualisieren',
    btnBackMain: '🔙 Hauptmenü',
    btnBackAi: '🔙 Zurück zu KI',
    btnBackRoutes: '🔙 Zurück zu Routing',
    btnManageModels: '🎯 Modell wechseln',
    btnAiLimits: '⚙️ KI-Limits & Timeout',
    btnSetKey: '🔑 API-Key setzen',
    btnSetAiKey: '🔑 API-Key setzen',
    btnResetAiKey: '🔄 API-Key löschen',
    btnAddRoute: '➕ Regel hinzufügen',
    btnTags: '🏷️ Tag-Verwaltung',
    btnAddKw: '➕ Wörter hinzufügen',
    btnSetForward: '📬 Postfach ändern',
    btnResetForward: '🗑️ Postfach löschen',
    btnSetup: '⚡ Einrichtungsassistent',
    btnExport: '📦 Datenexport',
    btnInbox: '📬 Letzte Mails',
    btnNewEmail: '✉️ E-Mail schreiben',
    btnMoreSettings: '⚙️ Mehr Optionen',
    moreSettingsTitle: '⚙️ <b>Weitere Einstellungen</b>',
    moreSettingsDesc: 'KI, Weiterleitung, Sprache & Schnellleiste verwalten:',
    btnKeyboardOn: '⌨️ Schnellleiste: AN',
    btnKeyboardOff: '⌨️ Schnellleiste: AUS',
    toastKeyboardShown: '✅ Schnellleiste aktiviert',
    toastKeyboardHidden: '✅ Schnellleiste ausgeblendet',
    btnSendMode: '📤 Versandmodus',
    sendModeTitle: '📤 <b>[ Versandbestätigung ]</b>',
    sendModeDesc: (currentLabel: string, reminderSec: number, countdownSec: number) =>
      `Aktueller Modus: <b>${currentLabel}</b>\n\n• <b>Manuelle Bestätigung (Standard)</b>: Zeigt die Bestätigungskarte und erinnert nach <code>${reminderSec}</code>s bei ausstehender Bestätigung.\n• <b>Countdown-Autoversand</b>: Gleiche Bestätigungskarte mit automatischem Versand nach <code>${countdownSec}</code>s (sofort senden, pausieren oder abbrechen möglich).`,
    sendModeManualLabel: (reminderSec: number) => `🖐️ Manuell (${reminderSec}s Erinnerung)`,
    sendModeAutoLabel: (countdownSec: number) => `⏳ Countdown-Autoversand (${countdownSec}s)`,
    btnSendModeManual: '🖐️ Manuelle Bestätigung (Standard)',
    btnSendModeAuto: (countdownSec: number) => `⏳ Countdown-Autoversand (${countdownSec}s)`,
    btnBackMore: '⬅️ Zurück zu Weitere Einstellungen',
    toastSendModeManual: (reminderSec: number) => `✅ Manuelle Bestätigung aktiv (${reminderSec}s Erinnerung)`,
    toastSendModeAuto: (countdownSec: number) => `✅ Countdown-Autoversand aktiv (${countdownSec}s)`,
    btnCancel: '❌ Abbrechen',
    routesTitle: '📂 <b>【 E-Mail-Routing-Regeln 】</b>',
    routesSelectTagPrompt: 'Wählen Sie ein <b>Kategorie-Tag</b> für die neue Regel (Button antippen):',
    routesInputPrefixPrompt: (tag: string) =>
      `Ausgewähltes Kategorie-Tag: <b>【${tag}】</b>\n\n` +
      `Bitte antworten Sie mit dem <b>E-Mail-Präfix</b> (z. B. <code>vip</code> oder <code>support</code>):\n` +
      `<i>(💡 Für eine eigene Weiterleitung: Präfix E-Mail, z. B.: vip user@example.com)</i>`,
    routesAddSuccess: (prefix: string, tag: string, forward: string) =>
      `✅ <b>Routing-Regel erfolgreich hinzugefügt!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Präfix: <code>${prefix}</code>\n` +
      `• Kategorie: <b>${tag}</b>\n` +
      `• Ziel: <code>${forward}</code>`,
    routesDeletedSuccess: (prefix: string) => `✅ Routing-Regel für Präfix <code>${prefix}</code> erfolgreich gelöscht!`,
    routesCustomHeader: '<b>Benutzerdefinierte Regeln (Priorität):</b>',
    routesBaselineHeader: '<b>Systemstandard:</b>',
    routesBaselineLines: [
      '• <code>support/help/service</code> ➜ <b>Support</b>',
      '• <code>sales/billing/business</code> ➜ <b>Business</b>',
      '• <code>admin/me/i/hi/blog</code> ➜ <b>Privat</b>',
      '• <code>product/feedback/app</code> ➜ <b>Produkt</b>',
      '• <i>Andere Präfixe</i> ➜ <b>Allgemein</b>',
    ],
    routesTip: '<i>💡 Tippe unten auf 【➕ Regel hinzufügen】 oder 【🗑️ Löschen】 zur Verwaltung:</i>',
    routesDefaultTarget: 'Standard-Ziel',
    routesAddStep1Title: '➕ <b>【 Neue Regel (1/2) · Tag wählen 】</b>',
    routesAddStep2Title: '➕ <b>【 Neue Regel (2/2) · Präfix eingeben 】</b>',
    routesTagSelectedToast: (tag: string) => `Tag gewählt: ${tag}`,
    tagsTitle: '🏷️ <b>【 Kategorie-Tags verwalten 】</b>',
    tagsPrompt: 'Verwalten Sie hier eigene Kategorie-Tags für neue Routing-Regeln:',
    tagsEmpty: 'Keine benutzerdefinierten Tags vorhanden. Standard-Kategorien aktiv (Privat, Support, Business, Produkt, Allgemein).',
    tagsDefaultBaseline: '• <b>Systemstandard:</b> <code>Privat</code> · <code>Support</code> · <code>Business</code> · <code>Produkt</code> · <code>Allgemein</code>',
    tagsTip: '<i>💡 Tippe auf 【➕ Neues Tag】 zum Hinzufügen oder 【🗑️ Löschen】 zum Entfernen:</i>',
    tagsAddSuccess: (tag: string) => `✅ Tag hinzugefügt: <b>【${tag}】</b>!`,
    tagsDeleteSuccess: (tag: string) => `✅ Tag gelöscht: <b>【${tag}】</b>!`,
    tagsDeleteToast: (tag: string) => `Tag gelöscht: ${tag}`,
    tagsAddPrompt:
      '🏷️ <b>【 Neues Kategorie-Tag 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'Senden Sie den gewünschten Tag-Namen (z. B. <code>Finanzen</code>, <code>Monitoring</code>, max. 10 Zeichen):',
    tagsInvalid: '❌ Ungültiger oder doppelter Tag-Name (1-10 Zeichen ohne Leerzeichen).',
    btnAddCustomTag: '➕ Eigenes Tag',
    btnAddNewTag: '➕ Neues Tag',
    btnDeleteItem: (label: string) => `🗑️ Löschen ${label}`,
    kwTitle: '🚫 <b>【 Spam-Filter-Keywords 】</b>',
    kwPreviewHeader: '<b>Vorschau (erste 15):</b>',
    kwAddTip: '<i>💡 Sende <code>/addkw Wort1 Wort2</code> zum Ergänzen oder tippe unten zum Zurücksetzen:</i>',
    kwFullViewTitle: (count: number) => `📋 <b>【 Alle Filter-Keywords (${count} gesamt) 】</b>`,
    kwResetToast: 'Standard-Keywords wiederhergestellt',
    kwResetSuccess: '✅ <b>Filter-Keywords auf Standard zurückgesetzt!</b>',
    kwAddPrompt: '🚫 <b>【 Filter-Keywords hinzufügen 】</b>\n━━━━━━━━━━━━━━━━━━\nAntworte mit den gewünschten Keywords (eines pro Zeile oder mit Komma/Leerzeichen getrennt):',
    btnViewAllKw: '📋 Alle Keywords anzeigen',
    btnResetDefaultKw: '🔄 Auf Standard zurücksetzen',
    fwdTitle: '📬 <b>【 Backup und Weiterleitung 】</b>',
    fwdTargetLabel: 'Backup-Ziel',
    fwdPureTg: '⚪ Nur TG-Modus (Nicht gesetzt)',
    fwdAliasLabel: 'Gmail-Aliase (+tag)',
    fwdAliasOn: '🟢 Aktiviert',
    fwdAliasOff: '⚪ Deaktiviert',
    fwdTip: '<i>💡 Zum Ändern der E-Mail sende <code>/setkey forward &lt;email&gt;</code>; unten tippen für Gmail-Aliase:</i>',
    btnToggleAliasOn: '🔄 Gmail-Aliase aktivieren (+tag)',
    btnToggleAliasOff: '🔄 Gmail-Aliase deaktivieren (+tag)',
    fwdAliasOnToast: 'Gmail-Aliase (+tag) aktiviert',
    fwdAliasOffToast: 'Gmail-Aliase deaktiviert',
    fwdSetPrompt: '📬 <b>【 Backup-Postfach aktualisieren 】</b>\n━━━━━━━━━━━━━━━━━━\nAntworte mit der Zieladresse (z. B. <code>yourname@gmail.com</code>):\n<i>(⚠️ Adresse muss in Cloudflare Email Routing verifiziert sein)</i>',
    fwdSetSuccess: (email: string) => `✅ <b>Backup-Postfach aktualisiert!</b>\n━━━━━━━━━━━━━━━━━━\nZiel: <code>${email}</code>\nEingehende E-Mails werden automatisch hierher weitergeleitet.`,
    fwdResetToast: 'Backup-Postfach gelöscht; reiner TG-Modus aktiv',
    fwdResetDone: '✅ <b>Benutzerdefiniertes Backup-Postfach gelöscht!</b>',
    toastUpdated: 'Einstellungen aktualisiert!',
    toastCancelled: 'Vorgang abgebrochen',
    statusEngineLabel: 'KI-Engine',
    statusKeyLabel: 'API-Schlüssel',
    statusKeyReady: '🟢 Bereit',
    statusKeyNone: '⚪ Nicht gesetzt',
    statusForwardLabel: 'Backup-Ziel',
    statusForwardNone: '⚪ Nicht gesetzt (Nur TG)',
    statusAliasLabel: 'Gmail-Aliasse',
    statusAliasOn: '🟢 Aktiv (+tag)',
    statusAliasOff: '⚪ Deaktiviert',
    statusRulesLabel: 'Eigene Regeln',
    statusRulesUnit: 'Regel(n)',
    statusKeywordsLabel: 'Spam-Keywords',
    statusKeywordsUnit: 'Wort/Wörter',
    statusLangLabel: 'Anzeigesprache',
    tipTapButtons: 'Unten tippen zum Öffnen',
  },

  replyKeyboard: {
    send: '✉️ Verfassen',
    recent: '📬 Letzte Mails',
    menu: '🎛️ Kontrollzentrum',
    status: '📊 Status',
    routes: '📂 Routen',
    more: '⚙️ Mehr Optionen',
  },

  providerCommand: {
    title: '🏢 <b>【 KI-Anbieter wählen 】</b>',
    current: (provider: string, model: string) => `Aktueller Anbieter: <b>${provider}</b> (Modell: <code>${model}</code>)`,
    prompt: 'Antworten Sie mit der entsprechenden Ziffer (5 Minuten gültig):',
    success: (provider: string, model: string, note: string) =>
      `✅ <b>KI-Anbieter erfolgreich gewechselt!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Aktiver Anbieter: <b>${provider}</b>\n` +
      `• Ausgeführtes Modell: <code>${model}</code>\n` +
      `${note}`,
    invalidOption: '❌ Ungültige Auswahl. Bitte geben Sie eine Zahl zwischen 1 und 9 ein. Mit /cancel abbrechen.',
    kvError: '❌ Speichern fehlgeschlagen: MAIL_ROUTES_KV Namespace nicht gefunden.',
    tipSetKey: '💡 Tipp: Wenn dieser Anbieter einen API-Schlüssel benötigt, senden Sie <code>/setkey ai &lt;Schlüssel&gt;</code>. Zum Modellwechsel senden Sie <code>/model</code>.',
  },

  modelCommand: {
    title: (provider: string) => `🧠 <b>【 Modell für ${provider} wählen 】</b>`,
    current: (model: string) => `Aktuelles Modell: <code>${model}</code>`,
    prompt: 'Antworten Sie mit einer Ziffer oder einem benutzerdefinierten Modellnamen (5 Minuten gültig):',
    success: (model: string) =>
      `✅ <b>Modell erfolgreich aktualisiert!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Aktives Modell: <code>${model}</code>`,
    invalidOption: '❌ Ungültige Option. Senden Sie /cancel zum Abbrechen.',
    kvError: '❌ Speichern fehlgeschlagen: MAIL_ROUTES_KV Namespace nicht gefunden.',
  },

  langCommand: {
    selectPrompt:
      '🌐 <b>【 Spracheinstellungen / Language Settings 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'Bitte wählen Sie Ihre bevorzugte Sprache für Benachrichtigungen und Befehle:\n' +
      'Please select your preferred language for notifications and commands:',
    currentLang: (name: string) => `\n📌 Aktuell aktive Sprache: <b>${name}</b>`,
    successAlert: (name: string) => `Sprache erfolgreich auf ${name} umgestellt!`,
    successCard: (name: string) =>
      `✅ <b>Spracheinstellung aktualisiert!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Die Systemsprache ist jetzt auf: <b>${name}</b> eingestellt.\n` +
      `Künftige E-Mail-Karten, Sicherheitswarnungen und Befehle werden in dieser Sprache dargestellt.\n\n` +
      `💡 <i>Senden Sie /help, um alle Befehle in der gewählten Sprache zu erkunden.</i>`,
    invalidArg:
      '❌ <b>Ungültiger Sprachcode!</b>\n' +
      'Verfügbare Sprachen: <code>zh-CN</code> (简体中文), <code>en-US</code> (English), <code>zh-TW</code> (繁體中文), <code>ja-JP</code> (日本語), <code>ko-KR</code> (한국어), <code>pt-BR</code> (Português), <code>ru-RU</code> (Русский), <code>es-ES</code> (Español), <code>fr-FR</code> (Français), <code>de-DE</code> (Deutsch)\n' +
      'Beispiel: <code>/lang de</code> oder senden Sie <code>/lang</code> für das Menü.',
  },

  startCommand: {
    title: '👋 <b>cf-mail2tg-aibot Gateway</b>',
    subtitle: 'E-Mail-Routing & KI-Analyse sind aktiv.',
    statusSectionTitle: '📊 <b>Status:</b>',
    statusRunningLabel: 'Status',
    statusRunningValue: 'Online',
    statusEngineLabel: 'KI-Engine',
    statusForwardLabel: 'Weiterleitung',
    statusNoForward: 'Nicht gesetzt (Nur TG)',
    statusAliasOn: 'Gmail-Aliase aktiv',
    statusAliasOff: 'Direktweiterleitung',
    statusDefenseLabel: 'Sicherheit',
    statusDefenseValue: 'Keine Anhänge (550) · 5MB Limit',
    guideTip: 'Unten tippen für Kontrollzentrum oder Anleitung.',
    btnOpenMenu: '🎛️ Kontrollzentrum',
    btnGuide: '📖 Anleitung',
  },

  usageGuide: {
    title: '📖 <b>【 cf-mail2tg-aibot Benutzerhandbuch 】</b>',
    subtitle: 'Grundlegende Funktionen und Konfiguration:',
    principlesTitle: '⚙️ <b>1. Funktionsablauf</b>',
    principlesContent:
      '• <b>E-Mail-Eingang</b>: E-Mails an Ihre Domain werden vom Worker-Skript empfangen und strukturiert verarbeitet.\n' +
      '• <b>Basisschutz</b>: Weist E-Mails &gt; 5 MB und riskante Dateianhänge ab, um Spamfluten zu verhindern.\n' +
      '• <b>Duale Zustellung</b>: Sendet Text und Codes an Telegram und leitet die Originalnachricht an das Backup-Postfach weiter.',
    tagsTitle: '🏷️ <b>2. E-Mail-Kategorien & OTP-Codes</b>',
    tagsContent:
      '• <b>Kategorietypen</b>: <code>Verifizierung</code> · <code>Marketing</code> · <code>Sicherheit</code> · <code>Rechnung</code> · <code>Direkt</code> · <code>Benachrichtigung</code>\n' +
      '• <b>Code-Erkennung</b>: Erkennt Anmeldecodes automatisch und platziert sie zum einfachen Kopieren ganz oben.\n' +
      '• <b>Absenderprüfung</b>: Prüft SPF / DKIM / DMARC-Einträge zur Feststellung der Absender-Authentizität.',
    antiSpamTitle: '🛡️ <b>3. Spamfilterung & Stumme Zustellung</b>',
    antiSpamContent:
      '• <b>Regelbasierte Filterung</b>: E-Mails mit Abmelde-Header (RFC 8058) oder Schlüsselwort-Treffern werden als Marketing eingestuft.\n' +
      '• <b>Stumme Benachrichtigung</b>: Marketing-Mails erfolgen ohne Ton und rufen kein KI-Modell auf, um Kontingente zu schonen.\n' +
      '• <b>Wortliste</b>: Entspricht der eingestellten Systemsprache und kann via <code>/addkeywords</code> erweitert werden.',
    routesTitle: '📂 <b>4. Präfix-Routing & Aliase</b>',
    routesContent:
      '• <b>Präfix-Zuweisung</b>: Sortiert E-Mails nach Absenderadresse (z. B. <code>support@</code> ➜ Support, <code>admin@</code> ➜ Privat).\n' +
      '• <b>Postfach-Aliase</b>: Hängt beim Weiterleiten automatisch <code>+tag</code> an, um Filterregeln im Postfach zu unterstützen.',
    commandsTitle: '⚡ <b>5. Befehlsübersicht</b>',
    commandsContent:
      '• <code>/start</code> - 🚀 Übersicht\n' +
      '• <code>/menu</code> - 🎛️ Kontrollzentrum\n' +
      '• <code>/send</code> - ✉️ Verfassen\n' +
      '• <code>/status</code> - 📊 Status\n' +
      '• <code>/routes</code> - 📂 Routen\n' +
      '• <code>/keywords</code> - 🚫 Spamfilter\n' +
      '• <code>/export</code> - 📦 Export\n' +
      '• <code>/lang</code> - 🌐 Sprache',
    footerTip: 'Die meisten Aktionen können bequem über die Buttons unten ausgeführt werden.',
    btnBackStart: '🔙 Zur Übersicht',
    btnBackDashboard: '🎛️ Kontrollzentrum',
    btnViewDocs: '🌐 Ausführliche Dokumentation auf GitHub',
    hubTitle: '📖 <b>Anleitung</b>',
    hubSubtitle: 'Wählen Sie ein Thema oder starten Sie die Schritt-für-Schritt-Tour:',
    btnTour: '🎮 Schnell-Tour',
    btnCatRead: '📬 Lesen & Verwalten',
    btnCatSend: '✉️ Senden & Antworten',
    btnCatRoutes: '📂 Routing & Weiterleitung',
    btnCatSpam: '🚫 Spam & Whitelist',
    btnCatAi: '🤖 KI & Werkzeuge',
    btnCatAll: '📋 Gesamtüberblick',
    btnBackGuide: '🔙 Zur Anleitung',
    btnPrevStep: '⬅️ Zurück',
    btnNextStep: 'Weiter ➡️',
    btnTrySend: '✉️ Erste E-Mail schreiben',
    catRead:
      '📬 <b>Lesen & Verwalten</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Automatischer Empfang</b>: E-Mails an Ihre Domain erscheinen direkt hier.\n' +
      '• <b>OTP-Codes</b>: Bestätigungscodes stehen ganz oben – antippen zum Kopieren.\n' +
      '• <b>Buttons unter jeder Mail</b>:\n' +
      '  - <code>↩️ Antworten</code>: Direkt antworten\n' +
      '  - <code>✨ KI-Zusammenfassung / Übersetzen</code>: Schnellüberblick oder Übersetzung\n' +
      '  - <code>📋 Kopieren</code> / <code>📖 Volltext</code>: Text kopieren oder vollständig lesen\n' +
      '  - <code>🔎 Original suchen</code>: Suchanfrage für Gmail\n' +
      '• <b>Verlauf</b>: Über 「📬 Letzte Mails」 oder <code>/recent</code> filtern & durchsuchen.',
    catSend:
      '✉️ <b>Senden & Antworten</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Neue E-Mail</b>: 「✉️ Verfassen」 oder <code>/send</code> in 3 Schritten:\n' +
      '  1️⃣ Absender wählen (oder eigenes Präfix eingeben)\n' +
      '  2️⃣ Empfänger eingeben (oder Kontakt antippen)\n' +
      '  3️⃣ Betreff und Text eingeben\n' +
      '• <b>Anhänge</b>: Fotos oder Dateien einfach beim Textschritt senden.\n' +
      '• <b>Absenderprofil</b>: Name, Gruß und Signatur im Kontrollzentrum festlegen.\n' +
      '• <b>Bestätigung</b>: Vorschau prüfen und 「🚀 Senden」 tippen.\n' +
      '• <b>Antworten</b>: Unter einer Mail auf 「↩️ Antworten」 tippen.',
    catRoutes:
      '📂 <b>Routing & Weiterleitung</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Auto-Kategorien</b>: Präfixe sortieren automatisch (z. B. <code>support@</code> → Support, <code>admin@</code> → Privat).\n' +
      '• <b>Regeln</b>: Im Menü 「📂 Routing」 oder per <code>/add</code> & <code>/del</code> verwalten.\n' +
      '• <b>Backup-Postfach</b>: Unter 「📬 Weiterleitung」 Gmail o. ä. verknüpfen.\n' +
      '• <b>Gmail-Aliasse</b>: Hängt automatisch <code>+tag</code> an, um Mails im Postfach zu sortieren.',
    catSpam:
      '🚫 <b>Spam & Whitelist</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Stumme Werbung</b>: Newsletter und Werbung kommen lautlos an.\n' +
      '• <b>Spam-Wörter</b>: <code>/keywords</code> senden & zum Bearbeiten antworten; <code>/addkeywords</code> fügt hinzu.\n' +
      '• <b>Whitelist</b>: <code>/whitelist</code> für vertraute Absender – immer mit Ton und ohne KI.\n' +
      '• <b>Schutz</b>: Mails über 5 MB und riskante Anhänge werden automatisch blockiert.',
    catAi:
      '🤖 <b>KI & Werkzeuge</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>KI-Optionen</b>: Anbieter, Modell & Limits unter 「⚙️ Weitere Einstellungen → 🤖 KI-Modelle」 oder <code>/provider</code>, <code>/model</code>.\n' +
      '• <b>Schlüssel</b>: Jederzeit ändern mit <code>/setkey ai &lt;key&gt;</code> oder <code>/setkey forward &lt;mail&gt;</code>.\n' +
      '• <b>Export</b>: 「📦 Datenexport」 oder <code>/export</code> für den Mail-Verlauf.\n' +
      '• <b>Mehr</b>: <code>/status</code>, <code>/lang</code>, <code>/setup</code>, <code>/cancel</code>.',
    catAll:
      '📋 <b>Gesamtüberblick</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>1️⃣ Empfang</b>: Mail kommt an → Auto-Sortierung → Werbung stumm, Wichtiges mit Ton + Backup-Kopie.\n\n' +
      '<b>2️⃣ Lesen</b>: Codes antippen zum Kopieren, Buttons für KI/Volltext oder <code>/recent</code> nutzen.\n\n' +
      '<b>3️⃣ Senden</b>: 「✉️ Verfassen」 oder 「↩️ Antworten」 → Inhalt/Dateien senden → 「🚀 Senden」.\n\n' +
      '<b>4️⃣ Verwalten</b>: Im 「🎛️ Kontrollzentrum」 Routen, Filter, Whitelist, KI, Profile & Sprache anpassen.\n\n' +
      '⚡ <b>Befehle</b>: <code>/send</code> · <code>/recent</code> · <code>/menu</code> · <code>/status</code> · <code>/cancel</code>',
    tour1:
      '🎮 <b>Schnell-Tour (1/4) · Verfassen öffnen</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'In 4 einfachen Schritten zur ersten E-Mail!\n\n' +
      '<b>Schritt 1: Starten</b>\n' +
      '• Unten auf 「✉️ Verfassen」 tippen\n' +
      '• Oder <code>/send</code> senden\n\n' +
      '<i>Tippen Sie auf Weiter für Absender & Empfänger.</i>',
    tour2:
      '🎮 <b>Schnell-Tour (2/4) · Absender & Empfänger</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>Schritt 2: Von & An wählen</b>\n' +
      '1. Gewünschte <b>Absenderadresse</b> antippen (oder 「✍️ Eigenes Präfix」).\n' +
      '2. <b>Empfänger-E-Mail</b> eingeben (z. B. <code>alice@example.com</code>) oder Kontakt wählen.\n\n' +
      '<i>Mit <code>/cancel</code> oder 「❌ Abbrechen」 jederzeit beenden.</i>',
    tour3:
      '🎮 <b>Schnell-Tour (3/4) · Betreff, Text & Dateien</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>Schritt 3: Nachricht schreiben</b>\n' +
      '1. <b>Betreff</b> eingeben.\n' +
      '2. <b>Nachrichtentext</b> senden (mehrzeilig möglich).\n' +
      '💡 <i>Fotos oder Dateien einfach direkt in den Chat senden – sie werden automatisch angehängt.</i>',
    tour4:
      '🎮 <b>Schnell-Tour (4/4) · Prüfen & Senden</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>Schritt 4: Bestätigen</b>\n' +
      'Sie sehen eine <b>Bestätigungskarte</b>:\n' +
      '• Absender, Empfänger, Betreff, Text & Anhänge prüfen.\n' +
      '• Bei Bedarf Name/Signatur per Button ein- oder ausschalten.\n' +
      '• Auf 「🚀 Senden」 tippen – fertig!\n\n' +
      '👇 <b>Bereit? Jetzt direkt ausprobieren:</b>',
  },

  helpCommand: {
    title: '📖 <b>【 cf-mail2tg-aibot Befehlshilfe 】</b>',
    menuHint: 'Tippen Sie auf <b>[Menu]</b> unten links oder senden Sie einen Befehl:',
    keysSectionTitle: '🔑 <b>Status- und Konfigurationsbefehle:</b>',
    configDesc: '• <code>/config</code> - Systemstatus und Schlüsseldetails anzeigen (maskiert)',
    providerDesc: '• <code>/provider</code> - KI-Anbieter interaktiv wechseln',
    modelDesc: '• <code>/model</code> - Aktives KI-Modell wechseln',
    setkeyAiDesc: '• <code>/setkey ai &lt;key&gt;</code> - Universellen KI-Schlüssel aktualisieren',
    setkeyMinimaxDesc: '• <code>/setkey minimax &lt;key&gt;</code> - KI-Schlüssel am Smartphone aktualisieren',
    setkeyForwardDesc: '• <code>/setkey forward &lt;email&gt;</code> - Weiterleitungspostfach aktualisieren',
    resetkeyDesc: '• <code>/resetkey &lt;minimax|forward&gt;</code> - Dynamische Schlüssel überschreiben und zurücksetzen',
    keywordsSectionTitle: '📋 <b>Marketing-Schlüsselwörter und Spam-Schutz:</b>',
    keywordsDesc: '• <code>/keywords</code> - Alle Marketing-Filterwörter anzeigen und kopieren',
    addkeywordsDesc: '• <code>/addkeywords</code> - Schlüsselwörter sicher anhängen ohne Überschreiben',
    resetkeywordsDesc: '• <code>/resetkeywords</code> - Standardmäßige System-Schlüsselwörter wiederherstellen',
    routesSectionTitle: '🔀 <b>Domain-Routing und Persona-Regeln:</b>',
    routesDesc: '• <code>/routes</code> - Alle aktiven Basis- und KV-Routing-Regeln anzeigen',
    addDesc: '• <code>/add Tag Präfix [Ziel]</code> - E-Mail-Adressen-Routing-Regel hinzufügen',
    delDesc: '• <code>/del Präfix</code> - Benutzerdefinierte Regel löschen (mit Bestätigung)',
    langSectionTitle: '🌐 <b>Internationalisierung (i18n):</b>',
    langDesc: '• <code>/lang [Code]</code> - Sprache für Bot-Nachrichten und E-Mail-Karten umschalten',
    setupSectionTitle: '🛠️ <b>Konfigurations-Assistent:</b>',
    setupDesc: '• <code>/setup</code> - Interaktiven 2-Schritt-Einrichtungsassistenten starten',
    cancelDesc: '• <code>/cancel</code> - Aktive Sitzung oder Assistenten jederzeit beenden',
    footerTip: '💡 <i>Tipp: Sie können direkt auf Schlüsselwort-Nachrichten des Bots antworten, um sie zu bearbeiten.</i>',
  },

  configCommand: {
    title: '📊 <b>【 System- und Betriebsstatus 】</b>',
    llmTitle: '🤖 <b>KI-E-Mail-Klassifizierung (MiniMax):</b>',
    llmProvider: (provider: string) => `  • KI-Anbieter: <b>${provider}</b>`,
    llmReady: (source: string) => `  • Status: ✅ Bereit ${source}`,
    llmNotConfigured: '  • Status: ⚪ Nicht konfiguriert (Lokale Regex-Erkennung aktiv)',
    llmMaskedKey: (key: string) => `  • Maskierter Schlüssel: <code>${key}</code>`,
    llmModel: (model: string) => `  • Modell: <code>${model}</code>`,
    forwardTitle: '📥 <b>Weiterleitung:</b>',
    forwardTarget: (target: string, source: string) => `  • Ziel-Postfach: <code>${target}</code> ${source}`,
    forwardNotConfigured: '  • Ziel-Postfach: ⚪ Nicht konfiguriert (Nur TG)',
    forwardAliasesActive: '  • Gmail-Aliasse: ✅ Aktiv (+tag)',
    forwardAliasesDisabled: '  • Gmail-Aliasse: ⚪ Deaktiviert',
    kvTitle: '🗄️ <b>KV-Datenbank (MAIL_ROUTES_KV):</b>',
    kvConnected: '  • Verbindung: ✅ Verbunden',
    kvNotConnected: '  • Verbindung: ❌ Nicht gebunden',
    kvKeywordsCount: (count: number) => `  • Spam-Keywords: <b>${count}</b>`,
    kvCustomRulesCount: (count: number) => `  • Eigene Regeln: <b>${count}</b>`,
    securityTitle: '🛡️ <b>Sicherheitsrichtlinien:</b>',
    securityBlockAll: '  • Anhänge: 🔴 Alle blockieren (SMTP 550)',
    securityHighRiskOnly: '  • Anhänge: 🟢 Nur riskante Formate blockieren',
    securityMaxCap: (size: string) => `  • Größenlimit: <b>${size}</b> (SMTP 552)`,
    securityMarketingPolicy: (policy: string) =>
      `  • Marketing-Richtlinie: <code>${policy === 'mute' ? 'Nicht an TG senden (mute)' : 'Stumm schalten (silent)'}</code>`,
    systemLangTitle: '🌐 <b>Systemsprache:</b>',
    systemLangDesc: (name: string, source: string) => `  • Aktuelle Sprache: <b>${name}</b> ${source}`,
    shortcutsTitle: '💡 <b>Schnellbefehle:</b>',
    shortcutProvider: '• <code>/provider</code> - KI-Anbieter wechseln',
    shortcutModel: '• <code>/model</code> - KI-Modell wechseln',
    shortcutSetkeyAi: '• <code>/setkey ai &lt;API_KEY&gt;</code> - Universellen KI-Schlüssel setzen',
    shortcutSetkeyMinimax: '• <code>/setkey minimax &lt;API_KEY&gt;</code> - KI-Schlüssel aktualisieren',
    shortcutSetkeyForward: '• <code>/setkey forward &lt;email&gt;</code> - Backup-Postfach aktualisieren',
    shortcutSetkeyResend: '• <code>/setkey resend re_...</code> - Resend-Schlüssel setzen',
    shortcutResetkeyMinimax: '• <code>/resetkey minimax</code> - KI-Schlüssel-Überschreibung löschen',
    shortcutResetkeyForward: '• <code>/resetkey forward</code> - Postfach-Überschreibung löschen',
    shortcutResetkeyResend: '• <code>/resetkey resend</code> - Resend-Schlüssel zurücksetzen',
    shortcutLang: '• <code>/lang</code> - Sprache wechseln (10 Sprachen unterstützt)',
    llmFreeReady: '(Edge ohne Key · Bereit)',
    resendTitle: '📤 <b>【 Versandkanal (Resend) 】</b>',
    resendReady: (maskedKey: string, source: string) => `  • Versandstatus: 🟢 Bereit <code>${maskedKey}</code> ${source}`,
    resendNotBound: '  • Versandstatus: ⚪ Nicht gesetzt (sende <code>/setkey resend re_...</code>)',
  },

  setkeyCommand: {
    helpTitle: '💡 <b>【 Anleitung zur Schlüssel-Aktualisierung 】</b>',
    helpUsage: '<b>Format:</b> <code>/setkey &lt;Typ&gt; &lt;Wert&gt;</code>',
    helpAi: '• <b>Universellen KI-Schlüssel aktualisieren:</b>\n  <code>/setkey ai sk-your-api-key</code>',
    helpResend: '• <b>Resend-Versandschlüssel aktualisieren:</b>\n  <code>/setkey resend re_your-api-key</code>',
    helpMinimax: '• <b>KI-API-Schlüssel aktualisieren:</b>\n  <code>/setkey minimax sk-your-api-key</code>',
    helpForward: '• <b>Backup-Weiterleitungspostfach aktualisieren:</b>\n  <code>/setkey forward your-inbox@gmail.com</code>',
    helpTip: '💡 <i>Änderungen werden sofort in KV gespeichert und am Edge wirksam.</i>',
    kvError: '❌ <b>Systemfehler:</b> MAIL_ROUTES_KV ist nicht gebunden.',
    successAi: (maskedKey: string) =>
      `✅ <b>KI-Schlüssel aktualisiert</b>\n` +
      `Vorschau: <code>${maskedKey}</code>`,
    successResend: (maskedKey: string) =>
      `✅ <b>Resend API Key gespeichert!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `In KV gespeichert. Vorschau: <code>${maskedKey}</code>\n` +
      `Du kannst jetzt direkt auf E-Mail-Karten antworten oder <code>/send</code> nutzen.`,
    resendKeyEmpty: '❌ Schlüssel darf nicht leer sein. Bitte gültigen Resend API Key angeben:',
    successMinimax: (maskedKey: string) =>
      `✅ <b>KI-Schlüssel aktualisiert</b>\n` +
      `Vorschau: <code>${maskedKey}</code>`,
    successForward: (email: string) =>
      `✅ <b>Backup-Postfach aktualisiert</b>\n` +
      `Ziel: <code>${email}</code>\n` +
      `⚠️ <i>In Cloudflare Email Routing verifizieren.</i>`,
    invalidForwardEmail: (input: string) => `❌ Ungültiges E-Mail-Format: <code>${input}</code>`,
    unsupportedType: (type: string) =>
      `❌ <b>Nicht unterstützter Typ:</b> 「<code>${type}</code>」\nGültig: <code>ai</code>, <code>resend</code>, <code>minimax</code> oder <code>forward</code>.`,
  },

  resetkeyCommand: {
    helpTitle: '💡 <b>【 Schlüssel zurücksetzen 】</b>',
    helpUsage: '<b>Format:</b> <code>/resetkey &lt;minimax|forward&gt;</code>',
    helpDesc: 'Löscht die dynamische KV-Überschreibung und fällt auf die Umgebungsvariablen zurück.',
    kvError: '❌ <b>Systemfehler:</b> MAIL_ROUTES_KV ist nicht gebunden.',
    successReset: (subType: string) =>
      `🔄 <b>Dynamische Konfiguration für ${subType} zurückgesetzt!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `KV-Eintrag gelöscht. Das System nutzt wieder die Standardwerte der Umgebungsvariablen.`,
  },

  keywordsCommand: {
    title: '📋 <b>【 Verwaltung von Marketing-Schlüsselwörtern 】</b>',
    countDesc: (count: number) => `Aktuell aktive Schlüsselwörter: <b>${count}</b>.`,
    instructions:
      '💡 <b>Bearbeitung (Kopieren, anpassen und [Auf diese Nachricht antworten]):</b>\n' +
      '1. Auf den Codeblock unten tippen, um alle Wörter zu kopieren;\n' +
      '2. <b>«Antworten (Reply)»</b> auf diese Nachricht wählen (oder <code>setkeywords ...</code> senden), einfügen und anpassen (<b>ein Wort pro Zeile</b>);\n' +
      '3. Antwort senden – Änderungen sind weltweit in Echtzeit aktiv!',
    emptyError:
      '❌ <b>Aktualisierung fehlgeschlagen:</b> Keine gültigen Schlüsselwörter gefunden.\nBitte mindestens ein Wort angeben (eines pro Zeile).',
    kvError: '❌ <b>Systemfehler:</b> MAIL_ROUTES_KV ist nicht gebunden.',
    successUpdate: (count: number, preview: string, moreCount: string) =>
      `✅ <b>${count} Spam-Keywords aktualisiert</b>\n\n` +
      `<code>${preview}${moreCount}</code>`,
    moreItemsCount: (count: number) => ` (${count} gesamt)`,
    updateError: '❌ <b>Aktualisierung fehlgeschlagen:</b> Fehler beim Speichern in KV.',
    addHelpTitle: '💡 <b>【 Schlüsselwörter sicher anhängen 】</b>',
    addHelpUsage: '<b>Format:</b> <code>/addkeywords wort1\nwort2</code>',
    addHelpDesc: 'Wörter werden dedupliziert und sicher zusammengeführt. <b>Bestehende Wörter werden nicht überschrieben.</b>',
    successAppend: (addedCount: number, totalCount: number, preview: string) =>
      `✅ <b>${addedCount} Keywords hinzugefügt</b> (${totalCount} gesamt)\n\n` +
      `<code>${preview}</code>`,
    appendError: '❌ <b>Hinzufügen fehlgeschlagen:</b> Fehler beim Schreiben in die Datenbank.',
    resetSuccess: (count: number) =>
      `🔄 <b>【 Schlüsselwörter auf Standardwerte zurückgesetzt 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Die <b>${count}</b> standardmäßigen zweisprachigen Filterwörter wurden wiederhergestellt.`,
  },

  whitelistCommand: {
    title: '⭐ <b>【 Vertrauenswürdige Absender (Whitelist) 】</b>',
    countDesc: (count: number) => `Aktive Einträge: <b>${count}</b>.`,
    instructions:
      '💡 <b>Bearbeiten (Kopieren, anpassen & [Auf diese Nachricht antworten]):</b>\n' +
      '1. Codeblock unten antippen, um alles zu kopieren;\n' +
      '2. <b>Auf diese Nachricht antworten</b> (oder <code>setwhitelist ...</code> senden) und bearbeitet einfügen (<b>eine Adresse oder @Domain pro Zeile</b>);\n' +
      '3. Whitelist-Absender werden <b>nie als Werbung markiert</b> und sparen KI-Kontingent!',
    emptyError:
      '❌ <b>Aktualisierung fehlgeschlagen:</b> Keine gültigen Einträge erkannt.\nBitte mindestens eine Adresse oder Domain angeben.',
    kvError: '❌ <b>Systemfehler:</b> MAIL_ROUTES_KV ist nicht gebunden.',
    successUpdate: (count: number, preview: string, moreCount: string) =>
      `✅ <b>${count} Whitelist-Einträge aktualisiert</b>\n\n` +
      `<code>${preview}${moreCount}</code>`,
    moreItemsCount: (count: number) => ` (${count} gesamt)`,
    updateError: '❌ <b>Aktualisierung fehlgeschlagen:</b> Speichern fehlgeschlagen.',
    addHelpTitle: '💡 <b>【 Zur Whitelist hinzufügen 】</b>',
    addHelpUsage: '<b>Format:</b> <code>/addwhitelist email1\nemail2</code> oder <code>/addwhitelist @domain.com</code>',
    addHelpDesc: 'Einträge werden dedupliziert und sicher ergänzt, <b>ohne Bestehendes zu überschreiben</b>.',
    successAppend: (addedCount: number, totalCount: number, preview: string) =>
      `✅ <b>${addedCount} Whitelist-Einträge hinzugefügt</b> (${totalCount} gesamt)\n\n` +
      `<code>${preview}</code>`,
    appendError: '❌ <b>Hinzufügen fehlgeschlagen:</b> Speichern fehlgeschlagen.',
    resetSuccess: (count: number) =>
      `🔄 <b>【Whitelist auf Standard zurückgesetzt】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Standardwerte wiederhergestellt; die Admin-Adresse bleibt geschützt.`,
  },

  routesCommand: {
    title: '📋 <b>【 Aktive E-Mail-Routing-Regeln 】</b>',
    presetBaselineTitle: '🔹 <b>Standardmäßige System-Personas:</b>',
    fallbackGeneric: '• <i>(Nicht zugeordnete Adressen)</i> ➔ 🏷️ <b>Allgemein</b>',
    customRulesTitle: '🔸 <b>Dynamische benutzerdefinierte Regeln (in KV):</b>',
    noCustomRules: '<i>(Noch keine Regeln vorhanden. Verwenden Sie "add Persönlich xxx" zum Hinzufügen)</i>',
    addHelpTitle: '💡 <b>【 Anleitung zum Hinzufügen einer Routing-Regel 】</b>',
    addHelpUsage:
      '<b>Format:</b> <code>add &lt;Tag&gt; &lt;Präfix&gt; [Ziel_E-Mail]</code>\n\n' +
      '• <b>Erlaubte Tags:</b> <code>Persönlich</code>, <code>Allgemein</code>, <code>Kostenloses Produkt</code>, <code>Kostenpflichtiges Produkt</code>, <code>Kommerzieller Support</code>\n' +
      '• <b>Präfix:</b> z. B. <code>support</code> für <code>support@ihre-domain.de</code>\n' +
      '• <b>Ziel-E-Mail:</b> Optional. Nutzt standardmäßig das Hauptpostfach.\n\n' +
      '<b>Beispiele:</b>\n' +
      '• <code>add Persönlich blog</code>\n' +
      '• <code>add Support help user@domain.com</code>',
    addMissingPrefix:
      '❌ <b>Fehler beim Hinzufügen:</b> Präfix-Parameter fehlt.\nFormat: <code>add &lt;Tag&gt; &lt;Präfix&gt; [E-Mail]</code>',
    addInvalidTag: (allowed: string, input: string) =>
      `❌ <b>Fehler beim Hinzufügen:</b> Tag muss eines von [${allowed}] sein.\nEingegeben: 「<code>${input}</code>」.`,
    addInvalidPrefix: (prefix: string) =>
      `❌ <b>Fehler beim Hinzufügen:</b> Präfix 「<code>${prefix}</code>」 ist ungültig. Nur Buchstaben, Ziffern, Punkte und Bindestriche erlaubt.`,
    addSuccess: (prefix: string, tag: string, forward: string) =>
      `✅ <b>Neue Routing-Regel erfolgreich hinzugefügt!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `📬 <b>Ziel-Präfix:</b> <code>${prefix}</code>\n` +
      `🏷️ <b>Tag:</b> ${tag}\n` +
      `📥 <b>Weiterleitungsziel:</b> <code>${forward || '(Reiner TG-Modus)'}</code>\n\n` +
      `💡 <i>Bei aktivem Catch-all werden E-Mails an dieses Präfix ab sofort nach dieser Regel zugestellt.</i>`,
    delHelpTitle: '💡 <b>【 Anleitung zum Löschen einer Regel 】</b>',
    delHelpUsage: '<b>Format:</b> <code>del &lt;Präfix&gt;</code>\n<b>Beispiel:</b> <code>del blog</code>',
    delNotFound: (prefix: string) =>
      `⚠️ <b>Regel nicht gefunden:</b> Keine Regel für Präfix <code>${prefix}</code> in KV gefunden.`,
    delConfirmPrompt: (prefix: string, tag: string, forward: string) =>
      `⚠️ <b>Möchten Sie diese Regel wirklich löschen?</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `📬 <b>Präfix:</b> <code>${prefix}</code>\n` +
      `🏷️ <b>Aktueller Tag:</b> ${tag}\n` +
      `📥 <b>Ziel:</b> <code>${forward || '(Keines)'}</code>\n\n` +
      `⚠️ <i>Tippen Sie unten auf Bestätigen. Die Regel wird endgültig aus KV entfernt!</i>`,
    delBtnConfirm: '🔴 Löschen bestätigen',
    delBtnCancel: '⚪ Abbrechen',
    delAlertDeleted: 'Dauerhaft aus der Datenbank gelöscht',
    delAlertNotFound: 'Regel nicht gefunden',
    delSuccessText: (prefix: string) =>
      `🗑️ <b>Regel erfolgreich gelöscht!</b>\n━━━━━━━━━━━━━━━━━━\nDie Routing-Regel für <code>${prefix}</code> wurde vollständig aus KV entfernt.`,
    delNotFoundText: (prefix: string) =>
      `⚠️ <b>Löschen fehlgeschlagen:</b> <code>${prefix}</code> nicht in der Datenbank gefunden.`,
    delAlertCancelled: 'Aktion abgebrochen',
    delCancelledText: (prefix: string) =>
      `❌ Abgebrochen. Regel für <code>${prefix}</code> unverändert.`,
  },

  setupCommand: {
    startWizardText:
      `🚀 <b>【 cf-mail2tg-aibot Einrichtungsassistent (1/2) 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Willkommen beim Einrichtungsassistenten! Wir richten Ihre Daten in 2 Schritten ein.\n` +
      `💡 <i>Geben Sie <code>skip</code> ein zum Überspringen oder <code>/cancel</code> zum Beenden.</i>\n\n` +
      `<b>Schritt 1: Backup-Weiterleitungspostfach konfigurieren (Forward Email)</b>\n` +
      `Leitet eingehende E-Mails verlustfrei an Ihr primäres Postfach (z. B. Gmail) weiter.\n` +
      `⚠️ <i>Stellen Sie sicher, dass die Adresse unter Cloudflare Email Routing ➔ Destination addresses verifiziert ist!</i>\n\n` +
      `👉 <b>Bitte antworten Sie direkt mit Ihrer E-Mail-Adresse</b> (z. B. <code>yourname@gmail.com</code>), oder <code>skip</code>:`,
    cancelSuccess:
      `❌ <b>Einrichtungsassistent beendet</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Die Sitzung wurde zurückgesetzt. Sie können jederzeit mit <code>/setup</code> neu beginnen.`,
    skipStep1Text:
      `⏭️ <b>Konfiguration des Backup-Postfachs übersprungen.</b>\n\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `🚀 <b>【 Einrichtungsassistent (2/2) · KI-Anbieter 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>Schritt 2: KI-Anbieter & Schlüssel wählen (Optional)</b>\n` +
      `Für smarte Sortierung, Code-Extraktion, Zusammenfassungen & Übersetzung.\n` +
      `• <b>Workers AI</b>: Kostenlos & ohne Key (tippen und fertig!)\n` +
      `• <b>Andere Anbieter</b>: Unten wählen und API-Key eingeben (jederzeit mit <code>/provider</code> wechselbar).\n\n` +
      `👉 Unten KI-Anbieter wählen oder <code>skip</code> für lokale Regeln senden:`,
    formatErrorStep1: (input: string) =>
      `❌ <b>Ungültiges E-Mail-Format!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Eingegeben: <code>${input}</code>\n` +
      `Bitte ein gültiges E-Mail-Format eingeben (z. B.: <code>mymail@gmail.com</code>), oder <code>skip</code>:`,
    successStep1Text: (email: string) =>
      `✅ <b>Backup-Postfach erfolgreich verknüpft!</b>\n` +
      `Gespeicherte Adresse: <code>${email}</code>\n\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `🚀 <b>【 Einrichtungsassistent (2/2) · KI-Anbieter 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>Schritt 2: KI-Anbieter & Schlüssel wählen (Optional)</b>\n` +
      `Für smarte Sortierung, Code-Extraktion, Zusammenfassungen & Übersetzung.\n` +
      `• <b>Workers AI</b>: Kostenlos & ohne Key (tippen und fertig!)\n` +
      `• <b>Andere Anbieter</b>: Unten wählen und API-Key eingeben (jederzeit mit <code>/provider</code> wechselbar).\n\n` +
      `👉 Unten KI-Anbieter wählen oder <code>skip</code> für lokale Regeln senden:`,
    step2Card:
      `🚀 <b>【 Einrichtungsassistent (2/2) · KI-Anbieter 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>Schritt 2: KI-Anbieter & Schlüssel wählen (Optional)</b>\n` +
      `Für smarte Sortierung, Code-Extraktion, Zusammenfassungen & Übersetzung.\n` +
      `• <b>Workers AI</b>: Kostenlos & ohne Key (tippen und fertig!)\n` +
      `• <b>Andere Anbieter</b>: Unten wählen und API-Key eingeben (jederzeit mit <code>/provider</code> wechselbar).\n\n` +
      `👉 Unten KI-Anbieter wählen oder <code>skip</code> für lokale Regeln senden:`,
    skipStep2Text: (fwdText: string, mmxText: string) =>
      `⏭️ <b>KI-Einrichtung übersprungen.</b>\n\n` +
      `🎉 <b>【 Einrichtung abgeschlossen! 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Backup-Postfach: ${fwdText}\n` +
      `• KI-E-Mail-Analyse: ${mmxText}\n\n` +
      `💡 <i>Sie können jederzeit <code>/provider</code> nutzen, um den KI-Anbieter zu wechseln.</i>`,
    keyEmptyError:
      `❌ <b>API-Schlüssel darf nicht leer sein!</b>\nBitte mit einem gültigen Schlüssel antworten oder <code>skip</code> senden:`,
    successStep2Text: (maskedKey: string, fwdText: string) =>
      `✅ <b>KI-API-Schlüssel erfolgreich gespeichert!</b>\n` +
      `In KV gesichert: <code>${maskedKey}</code>\n\n` +
      `🎉 <b>【 Einrichtung vollständig abgeschlossen! 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Backup-Postfach: ${fwdText}\n` +
      `• KI-E-Mail-Analyse: ✅ Bereit (<code>${maskedKey}</code>)\n\n` +
      `💡 <i>Öffnen Sie unten das Kontrollzentrum oder den Leitfaden.</i>`,
    kvRequiredError: `⚠️ <b>Systemfehler:</b> Die Datenbank MAIL_ROUTES_KV ist nicht gebunden. Assistent kann nicht gestartet werden.`,
    notConfiguredPureTg: '⚪ Nicht konfiguriert (reiner TG-Modus)',
    notConfiguredRegexFallback: '⚪ Nicht konfiguriert (Regex-Fallback)',
    readyWithMask: (masked: string) => `✅ Bereit (<code>${masked}</code>)`,
    btnWorkersAiFree: '⚡ Workers AI (Gratis · Ohne Key)',
    btnSkipStep: '⏭️ Schritt überspringen',
    step2FreeCompleteText: (providerName: string, model: string, fwdText: string) =>
      `✅ <b>Kostenlose Edge-KI aktiviert:</b> <b>${providerName}</b>\n\n` +
      `🎉 <b>【 Einrichtung abgeschlossen! 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Backup-Postfach: ${fwdText}\n` +
      `• KI-Anbieter: <b>${providerName}</b> (<code>${model}</code>)\n` +
      `• Schlüsselstatus: 🟢 Gratis & Bereit (Ohne Key)\n\n` +
      `💡 <i>Mit <code>/provider</code> können Sie jederzeit wechseln.</i>`,
    step3KeyPrompt: (providerName: string, model: string) =>
      `🔑 <b>【 Einrichtung (2/2) · API-Key eingeben 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Gewählter Anbieter: <b>${providerName}</b>\n` +
      `• Standardmodell: <code>${model}</code>\n\n` +
      `👉 Antworten Sie mit Ihrem <b>API-Schlüssel</b> (Nachricht wird aus Sicherheitsgründen gelöscht), oder senden Sie <code>skip</code>:`,
    successStep3Text: (providerName: string, model: string, maskedKey: string, fwdText: string) =>
      `✅ <b>KI-API-Schlüssel gespeichert:</b> <code>${maskedKey}</code>\n\n` +
      `🎉 <b>【 Einrichtung abgeschlossen! 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Backup-Postfach: ${fwdText}\n` +
      `• KI-Anbieter: <b>${providerName}</b> (<code>${model}</code>)\n` +
      `• KI-Status: ✅ Bereit (<code>${maskedKey}</code>)\n\n` +
      `💡 <i>Öffnen Sie unten das Kontrollzentrum oder den Leitfaden.</i>`,
    step2InvalidProvider: '⚠️ Bitte wählen Sie oben einen Anbieter, antworten Sie mit <code>1~9</code> / Anbietername oder senden Sie <code>skip</code>:',
    freeNoKeyStatus: '🟢 Gratis · Ohne Key (Bereit)',
  },

  emailCard: {
    intentTags: {
      验证: 'Verifizierung',
      营销: 'Marketing',
      告警: 'Sicherheitswarnung',
      账单: 'Rechnung/Zahlung',
      工作: 'Arbeit',
      日常: 'Privat',
      业务: 'Geschäftlich',
      通知: 'Benachrichtigung',
    },
    personaTags: {
      个人: 'Persönlich',
      客服: 'Kundenservice',
      商务: 'Geschäft & Vertrieb',
      产品: 'Produkt',
      通用: 'Allgemein',
      免费产品: 'Kostenloses Produkt',
      付费产品: 'Kostenpflichtiges Produkt',
      商业支持: 'Kommerzieller Support',
    },
    newEmailTitle: (intentTag: string, targetName: string) =>
      `<b>【Neue E-Mail · ${intentTag} · ${targetName}】</b>`,
    verificationCode: 'Bestätigungscode',
    copyHint: 'Tippen zum Kopieren',
    businessType: 'Empfangsprofil',
    recipientDomain: 'Empfänger-Domain',
    targetEmail: 'Ziel-Postfach',
    senderFrom: 'Absender',
    authSPFDKIMPass: '🛡️ <b>Auth:</b> <code>SPF/DKIM OK</code>',
    authSPFOnly: '🛡️ <b>Auth:</b> <code>SPF OK · DKIM fehlt</code>',
    authDKIMOnly: '🛡️ <b>Auth:</b> <code>SPF fehlt · DKIM OK</code>',
    authFailed: '🚨 <b>Auth:</b> <code>SPF/DKIM fehlgeschlagen (Verdacht)</code>',
    authUnknown: '🛡️ <b>Auth:</b> <code>Unbekannte Signatur</code>',
    aiRfcUnsubShortCircuit: '🏷️ <b>Regel:</b> <code>Abmelde-Header (Ohne KI)</code>',
    aiWhitelistShortCircuit: '⭐ <b>Whitelist:</b> <code>Durchgelassen (Ohne KI)</code>',
    aiKeywordShortCircuit: (keyword: string) =>
      `🏷️ <b>Regel:</b> <code>Keyword [${keyword}] (Ohne KI)</code>`,
    aiMarketing: '🤖 <b>Kategorie:</b> <code>Werbung (Lautlos)</code>',
    aiVerification: '🤖 <b>Kategorie:</b> <code>Verifizierung (Priorität)</code>',
    aiSecurity: '🤖 <b>Kategorie:</b> <code>Sicherheit (Dringend)</code>',
    aiBilling: '🤖 <b>Kategorie:</b> <code>Rechnung (Ton)</code>',
    aiNotification: '🤖 <b>Kategorie:</b> <code>Benachrichtigung (Lautlos)</code>',
    aiWork: '🤖 <b>Kategorie:</b> <code>Geschäftlich (Ton)</code>',
    aiDaily: '🤖 <b>Kategorie:</b> <code>Privat (Ton)</code>',
    aiImportant: '🤖 <b>Kategorie:</b> <code>Wichtig (Ton)</code>',
    aiErrorFallback: (detail: string) =>
      `🤖 <b>KI-Status:</b> <code>⚠️ Fehler: ${detail} (Ton-Fallback)</code>`,
    aiRegexVerification: '🏷️ <b>Regel:</b> <code>Code erkannt (Ton)</code>',
    subjectLabel: 'Betreff',
    noSubject: '(Kein Betreff)',
    unknownSender: 'Unbekannter Absender',
    attachmentsLabel: 'Anhänge',
    attachmentsSynced: 'Mit Postfach synchronisiert',
    attachmentsUnit: (count: number) => ` u. a. (${count} Dateien insgesamt)`,
    unnamedAttachment: 'Unbenannte Datei',
    snippetLabel: 'E-Mail-Auszug',
    noTextContent: '(Kein reiner Textinhalt)',
    snippetFolded: (max: number) => `... (Erste ${max} Zeichen)`,
    backupStatusLabel: 'Weiterleitungsstatus',
    backupSynced: (base: string, alias?: string) =>
      `<code>Weitergeleitet an ${base}${alias ? ` · ${alias}` : ''}</code>`,
    backupFailed: (error: string) => `<code>⚠️ Weiterleitung fehlgeschlagen (${error})</code>`,
    backupPureTG: '<code>Nur TG-Modus</code>',
    replyContactLabel: 'Antwort an',
    btnReply: '↩️ Antworten',
    btnViewFull: '📖 Volltext',
    btnLocateKeywords: '🔎 Original suchen',
    locateTitle: '🔎 <b>[ Backup-Postfach Suchbegriffe ]</b>',
    locateTip: 'Tippen Sie unten zum Kopieren und fügen Sie es in die Gmail-Suche ein:',
    locateExactLabel: 'Exakter Treffer (Empfohlen)',
    locateFallbackLabel: 'Absender + Betreff',
    btnOpenGmailSearch: '🌐 In Gmail Web suchen',
  },

  securityAlerts: {
    reasonLabel: 'Grund',
    actionLabel: 'Abwehrmaßnahme',
    triggerLabel: 'Auslösegrund',
    defenseStatusLabel: 'Abwehrstatus',
    sizeCapTitle: 'E-Mail-Gateway · Maximale Größe überschritten',
    sizeCapReason: (size: string, cap: string) =>
      `E-Mail-Größe beträgt <b>${size}</b> und überschreitet das Limit (${cap})`,
    sizeCapAction: 'Mit SMTP 552 abgewiesen. <b>Nicht ins Backup-Postfach weitergeleitet (0 Speicher verbraucht).</b>',
    sizeCapTip: 'Empfehlen Sie dem Absender die Nutzung von Cloud-Speichern oder GitHub-Links.',
    attachmentTitle: 'E-Mail-Gateway · Durch Anhangsrichtlinie blockiert',
    attachmentReason: 'Verstoß gegen die Sicherheitsrichtlinie für Dateianhänge',
    attachmentDetected: 'Erkannte Anhänge',
    attachmentAction: 'Mit SMTP 550 abgewiesen. <b>Nicht ins Backup-Postfach weitergeleitet (0 Speicher verbraucht).</b>',
    rateLimitTitle: 'E-Mail-Gateway · Ratenbegrenzungswarnung',
    rateLimitHighFreqSender: 'Hochfrequenter Absender',
    rateLimitReason: 'Häufigkeit eingehender E-Mails hat das Zeitfenster-Limit überschritten',
    rateLimitStatusForwarded: (base: string, alias?: string) =>
      `E-Mail sicher ins Backup-Postfach weitergeleitet (<code>${base}</code>${alias ? ` · Alias <code>${alias}</code>` : ''})`,
    rateLimitStatusFailed: (error: string) => `⚠️ Weiterleitung fehlgeschlagen: ${error}`,
    rateLimitStatusPureTG: 'Reiner TG-Benachrichtigungsmodus (Kein Backup-Postfach)',
    rateLimitTip: 'Telegram-Benachrichtigungen für diesen Absender wurden vorübergehend stummgeschaltet.',
  },

  replyCard: {
    promptTitle: '✉️ <b>Antworten</b>',
    successTitle: '✅ <b>Antwort gesendet</b>',
    errorTitle: '❌ <b>Senden fehlgeschlagen</b>',
    labelFrom: 'Von',
    labelTo: 'An',
    labelSubject: 'Betreff',
    labelCert: 'Message-ID',
    labelSummary: 'Antworttext',
    inputPrompt: '💬 <i>Antwort senden (Text, Foto, Datei oder Sticker):</i>',
    cancelTip: '',
    footerNote: '',
    toastActivated: 'Antwortmodus aktiviert. Bitte Text senden.',
    emptyBodyError: '❌ Antworttext darf nicht leer sein. Bitte Text eingeben:',
    noKeySessionTerminated: '❌ Resend API Key nicht gefunden. Antwortsitzung beendet.',
    noKeyCard:
      `⚠️ <b>【 Versandschlüssel nicht konfiguriert 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Resend API Key ist noch nicht gebunden.\n\n` +
      `💡 <b>Schnelleinrichtung:</b>\n` +
      `1. API Key auf resend.com erstellen\n` +
      `2. An den Bot senden: <code>/setkey resend re_xxxxxx</code>\n` +
      `Danach können Sie mit einem Tipp antworten!`,
    replyFailedCard: (error: string) =>
      `❌ <b>【 Antwort fehlgeschlagen 】</b>\n• <b>Fehlerdetails:</b> <code>${error}</code>`,
    sessionExpiredToast: '❌ Antwortsitzung abgelaufen. Bitte erneut auf Antworten tippen',
  },

  composeCard: {
    selectSenderTitle: '✉️ <b>Verfassen · Absender wählen</b>',
    selectSenderPrompt: 'Absender wählen oder eigenes Präfix eingeben:',
    selectSenderTip: '<i>💡 Unten tippen zum Auswählen:</i>',
    stepToTitle: '✉️ <b>Verfassen (1/3) Empfänger</b>',
    stepToPrompt: '💬 <i>Empfänger-E-Mail eingeben (z. B. alice@example.com):</i>',
    stepToSuggestPrompt: '💡 <i>Kontakt antippen oder neue E-Mail-Adresse eingeben:</i>',
    recipientTagWhitelist: '⭐ Whitelist:',
    recipientTagOutbound: '📤 Gesendet:',
    recipientTagInbound: '📥 Empfangen:',
    btnWhitelistContacts: (count: number) => `⭐ Whitelist (${count})`,
    btnRecentContacts: (count: number) => `🕒 Zuletzt (${count})`,
    btnBackSuggested: '⬅️ Zurück',
    btnPagePrev: '⬅️ Zurück',
    btnPageNext: 'Weiter ➡️',
    toViewWhitelistHeader: (count: number, page: number, totalPages: number) =>
      `• <b>⭐ Whitelist-Kontakte:</b> ${count} gesamt (Seite ${page}/${totalPages})`,
    toViewRecentHeader: (count: number, page: number, totalPages: number) =>
      `• <b>🕒 Letzte Kontakte:</b> ${count} gesamt (Seite ${page}/${totalPages})`,
    toViewEmptyWhitelist: 'Keine E-Mail-Kontakte in der Whitelist',
    toViewEmptyRecent: 'Noch keine letzten Kontakte',
    stepSubjectTitle: '✉️ <b>Verfassen (2/3) Betreff</b>',
    stepSubjectPrompt: '💬 <i>Betreff eingeben:</i>',
    stepBodyTitle: '✉️ <b>Verfassen (3/3) Inhalt</b>',
    stepBodyPrompt: '💬 <i>Nachrichtentext eingeben (Text, Foto, Datei oder Sticker):</i>',
    confirmTitle: '🚀 <b>【 Senden bestätigen 】</b>',
    confirmPrompt: '<i>Weitere Fotos/Dateien/Sticker als Anhang senden oder zum Senden unten tippen</i>',
    confirmCountdownPrompt: (seconds: number) =>
      `⏳ <b>Automatischer Versand in ${seconds}s</b>\n<i>Unten tippen zum sofortigen Senden, Pausieren oder Abbrechen</i>`,
    confirmCountdownPausedPrompt: '⏸ <b>Autoversand pausiert</b>\n<i>Bitte manuell senden oder abbrechen</i>',
    btnPauseAutoSend: '⏸ Autoversand pausieren',
    toastAutoSendPaused: '⏸ Autoversand pausiert; bitte manuell bestätigen',
    unconfirmedReminderCard: (to: string, subject: string, seconds: number) =>
      `⏰ <b>[ Ausstehende Versandbestätigung ]</b>\n━━━━━━━━━━━━━━━━━━\nEine E-Mail wartet seit <code>${seconds}</code>s auf Bestätigung:\n• <b>An:</b> <code>${to}</code>\n• <b>Betreff:</b> <b>${subject}</b>\n━━━━━━━━━━━━━━━━━━\n<i>Unten direkt senden oder abbrechen</i>`,
    successTitle: '✅ <b>E-Mail gesendet</b>',
    errorTitle: '❌ <b>Senden fehlgeschlagen</b>',
    btnConfirmSend: '🚀 Senden',
    btnCancel: '❌ Abbrechen',
    btnCustomPrefix: '✍️ Eigenes Präfix',
    customPrefixTitle: '✍️ <b>【 Neue E-Mail · Eigenes Absender-Präfix 】</b>',
    customPrefixPrompt: '💬 <i>Gewünschtes Präfix eingeben (z. B. hello oder dev):\nAbsender wird <code>&lt;prefix&gt;@domain</code></i>',
    customPrefixDomainLabel: (domain: string) => `🌐 <b>Absender-Domain:</b> <code>@${domain}</code>`,
    customPrefixBody: (domain: string) =>
      `💬 <i>Gewünschtes Präfix eingeben (z. B. hello oder dev):</i>\n` +
      `Absenderadresse wird <code>&lt;prefix&gt;@${domain}</code>.\n\n` +
      `<i>(/cancel senden oder Abbrechen tippen zum Beenden)</i>`,
    invalidEmailAlert: '❌ Ungültiges E-Mail-Format. Bitte erneut eingeben (z. B. alice@example.com) oder /cancel senden.',
    invalidPrefixAlert: '❌ Ungültiges Präfix (nur Buchstaben, Ziffern, Punkt, Bindestrich, Unterstrich). Erneut versuchen oder /cancel.',
    noApiKeyAlert: '⚠️ Resend API Key nicht konfiguriert. Versand nicht möglich.',
    noKeyCard:
      `⚠️ <b>【 Resend API Key nicht konfiguriert 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<code>RESEND_API_KEY</code> fehlt; ausgehende E-Mails sind nicht möglich.\n\n` +
      `💡 <b>Einrichtung:</b>\n` +
      `1. Key im <a href="https://resend.com/api-keys">Resend Dashboard</a> abrufen;\n` +
      `2. Befehl senden: <code>/setkey resend re_xxxxxx</code>;\n` +
      `3. Oder <code>RESEND_API_KEY</code> in Cloudflare Workers binden.`,
    senderPickedToast: (sender: string) => `Absender gewählt: ${sender}`,
    recipientPickedToast: (recipient: string) => `Empfänger gewählt: ${recipient}`,
    sessionExpiredToast: '⚠️ Sitzung abgelaufen. Bitte neu starten',
    invalidRecipientToast: '⚠️ Ungültige Empfängeradresse',
    sameAddressToast: '⚠️ Absender und Empfänger dürfen nicht identisch sein',
    emptyBodyPrompt: '❌ E-Mail-Text darf nicht leer sein. Text oder Foto/Datei senden (oder /cancel).',
    attachmentSummaryLine: (count: number, names: string, size: string) =>
      `• <b>${count} Anhang/Anhänge:</b> ${names} (${size})`,
    bodyPreviewLabel: '📝 <b>Textvorschau:</b>',
    summaryLabel: '📝 <b>Zusammenfassung:</b>',
    errorDetailLabel: 'Fehlerdetails',
    resendErrorTip: '💡 <i>Absender-Domain im Resend Dashboard prüfen oder /setkey resend ausführen.</i>',
    resendSetKeyPrompt:
      '🔑 <b>【 Resend API Key setzen 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '💬 <i>Senden Sie Ihren Resend API Key (z. B. <code>re_123456789...</code>):</i>\n\n' +
      '<i>(/cancel zum Abbrechen)</i>',
    resendKeyEmptyError: '❌ Schlüssel darf nicht leer sein. Bitte gültigen Key senden:',
    resendKeyBound: (maskedKey: string) =>
      `✅ <b>Resend API Key gespeichert!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `In KV gespeichert. Vorschau: <code>${maskedKey}</code>\n` +
      `Sie können nun mit <code>/send</code> schreiben oder direkt antworten.\n`,
    resendSetCmdHelp:
      '🔑 <b>【 Resend API Key einrichten 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'Verwendung: <code>/setresend re_your-api-key</code>\n\n' +
      'Oder direkt über das Menü einrichten.',
    resendSetCmdSuccess: (maskedKey: string) =>
      `✅ <b>Resend API Key konfiguriert!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Vorschau: <code>${maskedKey}</code>\n` +
      `Sie können nun <code>/send</code> nutzen oder direkt auf Karten antworten!\n`,
  },

  senderProfile: {
    btnManageProfiles: '🪪 Absenderprofile',
    menuTitle: '🪪 <b>【 Absenderprofile & Vorlagen 】</b>',
    menuDesc: 'Konfigurieren Sie Anzeigename, Grußformel, Titel, Kontakt, Fußzeile, Reply-To und Standard-BCC pro Route. Unkonfigurierte Routen erben das globale Standardprofil.',
    menuNotConfigured: 'Nicht gesetzt',
    menuCustomConfigured: '✅ Konfiguriert',
    menuInheritDefault: 'Standard erben',
    statusLabel: 'Status',
    btnGlobalDefault: '🌐 Globales Standardprofil',
    detailTitle: (target: string) => `🪪 <b>【 Absenderprofil · ${target} 】</b>`,
    sourceCustom: 'Benutzerdefiniert',
    sourceDefault: 'Geerbter Standard',
    sourceEmpty: 'Nicht konfiguriert',
    labelDisplayName: 'Anzeigename',
    labelClosing: 'Grußformel',
    labelSignOff: 'Signatur-Name',
    labelTitleOrOrg: 'Titel / Team',
    labelContact: 'Kontakt / URL',
    labelFooter: 'Fußzeile',
    labelGreeting: 'Begrüßung',
    labelReplyTo: 'Reply-To',
    labelBcc: 'Standard-BCC',
    notSet: '<i>Nicht festgelegt</i>',
    btnEditDisplayName: '✏️ Anzeigename',
    btnEditSignature: '✍️ Gruß & Signatur',
    btnEditTitle: '🏷️ Titel / Team',
    btnEditContact: '🔗 Kontakt / URL',
    btnEditFooter: '📌 Fußzeile',
    btnEditGreeting: '👋 Begrüßung',
    btnEditHeaders: '↩️ Reply-To / BCC',
    btnBulkTemplate: '📝 Vorlagen-Editor',
    btnApplyPreset: '🎭 Vorlage anwenden',
    btnResetProfile: '🗑️ Zurücksetzen',
    btnBackProfiles: '🔙 Zurück zur Liste',
    presetTitle: (target: string) => `🎭 <b>【 Vorlage wählen · ${target} 】</b>`,
    presetPersonal: '👤 Persönlich',
    presetSupport: '🎧 Support',
    presetBusiness: '💼 Geschäftlich',
    presetMinimal: '✨ Minimal',
    presetApplied: (name: string) => `✅ Vorlage angewendet: ${name}`,
    resetSuccess: '✅ Routenprofil gelöscht; Standardvererbung wiederhergestellt.',
    editFieldPrompt: (fieldLabel: string, currentVal: string) =>
      `✏️ Senden Sie den neuen Wert für <b>${fieldLabel}</b>:\nAktuell: <code>${currentVal || 'Nicht festgelegt'}</code>\n\n<i>💡 Senden Sie <code>clear</code> zum Löschen oder /cancel zum Abbrechen.</i>`,
    editHeadersPrompt: (replyTo: string, bcc: string) =>
      `↩️ Antworten Sie mit <b>Reply-To & Standard-BCC</b>:\n<code>Reply-To: ${replyTo || ''}</code>\n<code>BCC: ${bcc || ''}</code>\n\n<i>💡 Leer lassen zum Löschen; mehrere BCCs mit Komma trennen; /cancel zum Abbrechen.</i>`,
    editSignaturePrompt: (closing: string, signOff: string) =>
      `✍️ Antworten Sie mit <b>Grußformel & Signatur-Name</b>:\n<code>Closing: ${closing || ''}</code>\n<code>Sign-off: ${signOff || ''}</code>\n\n<i>💡 Leer lassen zum Löschen; leerer Signatur-Name nutzt den Anzeigenamen.</i>`,
    bulkPromptTitle: (target: string) => `📝 <b>【 Mehrzeilige Vorlage · ${target} 】</b>`,
    bulkPromptHint: 'Kopieren, bearbeiten und antworten Sie mit der Vorlage (leer oder <code>none</code> löscht das Feld; /cancel zum Abbrechen):',
    bulkSuccess: (target: string) => `✅ Absenderprofil für <b>${target}</b> aktualisiert!`,
    bulkInvalidEmail: (field: string, val: string) => `❌ Ungültige E-Mail in <b>${field}</b>: <code>${val}</code>`,
    editSuccess: (fieldLabel: string) => `✅ <b>${fieldLabel}</b> aktualisiert!`,
    invalidEmailError: '❌ Ungültiges E-Mail-Format. Bitte erneut versuchen:',
    togDisplayName: 'Name',
    togSignature: 'Signatur',
    togFooter: 'Fußzeile',
    togGreeting: 'Begrüßung',
    togReplyTo: 'Reply-To',
    togBcc: 'BCC',
    unconfiguredSuffix: '(Leer)',
    alertUnconfigured: (part: string) => `⚠️ „${part}“ ist für diese Route noch nicht konfiguriert.`,
    alertSessionExpired: '⚠️ Diese Bestätigungskarte ist abgelaufen. Bitte verwenden Sie das neueste Fenster.',
    previewFrom: 'Absendername',
    previewReplyTo: 'Reply-To',
    previewBcc: 'Standard-BCC',
    previewSignature: 'Signaturvorschau',
    previewGreeting: 'Begrüßung',
    previewFooter: 'Fußzeilenvorschau',
    replyConfirmTitle: '📨 <b>【 Antwort bestätigen 】</b>',
  },

  inbox: {
    title: (page) => `📬 <b>[ Letzte E-Mails · Seite ${page} ]</b>`,
    filterSummary: (dirLabel, timeLabel, mktLabel, count) =>
      `🔎 <b>Ansicht:</b> ${dirLabel} · ${timeLabel} · ${mktLabel} (<b>${count}</b> gesamt)`,
    dirInbound: 'Nur Eingang',
    dirAll: 'Alle Mails',
    dirOutbound: 'Nur Ausgang',
    timeAll: 'Alle Zeit',
    timeToday: 'Heute',
    time7d: '7 Tage',
    time30d: '30 Tage',
    mktAll: 'Alle',
    mktNonMkt: 'Ohne Werbung',
    mktOnly: 'Nur Werbung',
    btnHideMkt: '🚫 Werbung aus',
    btnShowMkt: '📢 Werbung ein',
    btnPageSize: (size) => `📄 ${size}/S.`,
    btnPrev: '⬅️ Zurück',
    btnNext: 'Weiter ➡️',
    btnRefresh: '🔄 Aktualisieren',
    btnExportFiltered: '📦 Exportieren',
    emptyList: '📭 <i>Keine E-Mails für diesen Filter gefunden.</i>',
    emptyPreview: '(Keine Textvorschau)',
    dbNotReady: '⚠️ <b>D1 nicht verbunden:</b> Cloudflare D1 (<code>env.DB</code>) ist nicht konfiguriert.',
    footerTip: 'E-Mail antippen für Details:',
    toastSentCard: '📨 E-Mail-Karte gesendet',
    toastNotFound: '❌ Archivierte E-Mail nicht gefunden',
    toastSessionExpired: '⏳ Sitzung abgelaufen, aktualisiere...',
    toastRefreshed: '🔄 Aktualisiert',
    replayArchiveBadge: (timeStr) => `🕰️ <b>Archiviert:</b> <code>${timeStr}</code>`,
    time90d: '90 Tage',
    authAll: 'Alle',
    authVerified: 'SPF+DKIM OK',
    authUnverified: 'Ungeprüft',
    btnFilterPanel: '🔍 Filter',
    btnClearFilters: '🧹 Zurücksetzen',
    btnBackFilter: '🔙 Zum Filter',
    btnFilterTime: 'Zeit',
    btnFilterRoute: 'Route',
    btnFilterIntent: 'Kategorie',
    btnFilterAttr: 'Attr. / Richt.',
    btnFilterSender: 'Absender',
    btnFilterKeyword: 'Suchwort',
    btnApplyFilters: (count) => `✅ Ergebnisse (${count})`,
    filterPanelTitle: '🔍 <b>Mail-Filter</b>',
    filterMatchedCount: (count) => `📊 <b>Treffer:</b> <b>${count.toLocaleString('en-US')}</b> E-Mails`,
    filterAllRoutes: 'Alle Routen',
    filterAllIntents: 'Alle Kategorien',
    filterUnlimited: 'Beliebig',
    filterNone: 'Keine',
    badgeAll: 'Alle',
    badgeSet: 'Aktiv',
    badgeUnlimited: 'Alle',
    badgeNone: 'Aus',
    labelTime: 'Zeitraum',
    labelDirection: 'Richtung',
    labelRoutes: 'Ziel-Route',
    labelSender: 'Absender/Domain',
    labelIntents: 'Kategorie',
    labelAttributes: 'Werbung/Auth',
    labelKeyword: 'Stichwort',
    subMenuTimePrompt: '📅 <b>[ Zeitraum wählen ]</b>\n━━━━━━━━━━━━━━━━━━\nVorgabe wählen oder UTC-Datum eingeben:',
    subMenuRoutePrompt: '🔀 <b>[ Nach Route filtern (Mehrfachauswahl) ]</b>\n━━━━━━━━━━━━━━━━━━\nPräfix antippen oder Adresse eingeben:',
    subMenuSenderPrompt: '👤 <b>[ Nach Absender filtern (Mehrfachauswahl) ]</b>\n━━━━━━━━━━━━━━━━━━\n🕒 Kürzlich / 🔥 Häufige Absender (antippen oder manuell eingeben):',
    subMenuIntentPrompt: '🏷️ <b>[ Nach E-Mail-Kategorie filtern ]</b>\n━━━━━━━━━━━━━━━━━━\nKategorien wählen (leer = alle):',
    btnManualSenderInput: '✏️ E-Mail/@Domain eingeben',
    btnClearSender: '🧹 Absender leeren',
    noSenderSuggestions: 'Noch kein Verlauf; unten manuell eingeben.',
    subMenuAttrPrompt: '🛡️ <b>[ Attribute, Auth & Richtung ]</b>\n━━━━━━━━━━━━━━━━━━\nTippen Sie unten zum Umschalten:',
    inputPromptDate: '📅 <b>[ Eigenes UTC-Datum ]</b>\n━━━━━━━━━━━━━━━━━━\nBsp.: <code>2026-11-01 ~ 2026-12-09</code> oder <code>2026-12-01</code>\n<code>clear</code> zum Löschen, <code>/cancel</code> zum Abbrechen.',
    inputPromptSender: '👤 <b>[ Absender / Domain ]</b>\n━━━━━━━━━━━━━━━━━━\nBsp.: <code>@github.com</code> oder <code>billing@stripe.com</code>\n<code>clear</code> zum Löschen, <code>/cancel</code> zum Abbrechen.',
    inputPromptKeyword: '🔍 <b>[ Suchbegriff eingeben ]</b>\n━━━━━━━━━━━━━━━━━━\nBetreff, Text & KI-Zusammenfassung durchsuchen:\n<code>clear</code> zum Löschen, <code>/cancel</code> zum Abbrechen.',
    inputPromptRoute: '🔀 <b>[ Route / Empfänger eingeben ]</b>\n━━━━━━━━━━━━━━━━━━\nBsp.: <code>support, billing</code> oder <code>vip@example.com</code>\n<code>clear</code> zum Löschen, <code>/cancel</code> zum Abbrechen.',
    btnCancelInput: '❌ Abbrechen',
    toastFiltersCleared: '🧹 Alle Filter zurückgesetzt',
    btnViewInbox: '📬 Letzte Mails',
  },

  attachments: {
    unsupportedType: (ext: string) =>
      `Nicht unterstützter Dateityp (.${ext || 'keiner'}). Erlaubt: Bilder, PDF, TXT/MD/CSV/JSON, ZIP, Office`,
    fileTooLarge: (sizeMb: string, maxMb: number) =>
      `Datei zu groß (${sizeMb}MB). Limit pro Anhang: ${maxMb}MB`,
    magicMismatchPhoto: 'Überprüfung des Bildinhalts fehlgeschlagen',
    magicMismatchExt: (ext: string) => `Dateiinhalt stimmt nicht mit der Endung .${ext} überein`,
    telegramTooBig: 'Datei überschreitet das 20MB-Download-Limit von Telegram Bot',
    telegramFetchFailed: 'Datei konnte nicht von Telegram geladen werden, bitte erneut senden',
    exceedsLimit: (limitMb: string) => `Datei zu groß, überschreitet ${limitMb}MB Limit`,
    downloadFailed: 'Download fehlgeschlagen, bitte erneut senden',
    emptyFile: 'Datei ist leer',
    downloadTimeout: 'Zeitüberschreitung oder Netzwerkfehler beim Download, bitte erneut versuchen',
    dbNotBound: '❌ D1-Datenbank nicht verbunden; Anhänge können nicht zwischengespeichert werden.',
    outboundDisabled: 'Ausgehende Anhänge wurden vom Administrator deaktiviert',
    tooManyAttachments: (max: number) => `❌ Maximal ${max} Anhänge möglich. Bitte zuerst senden oder leeren.`,
    retryOrCancel: 'Bitte erneut senden oder Abbrechen tippen.',
    clearedPrompt: '🗑 Anhänge geleert. Bitte Text oder neue Dateien senden.',
    emptyBodyAndAttachments: '❌ Text und Anhänge sind leer. Bitte erneut auf Antworten tippen.',
    inboundPhotoLabel: 'Angehängtes Foto',
    inboundDocLabel: 'E-Mail-Anhang',
    inboundEmailSubjectLabel: 'E-Mail:',
    inboundAlbumHeader: (count: number) => `🖼️ <b>E-Mail-Bildanhänge (${count})</b>`,
    inboundPushReport: (delivered: number, total: number, skipped: number) =>
      `📎 Anhänge gesendet: ${delivered}/${total}${skipped > 0 ? ` (${skipped} wegen Größe/Limit übersprungen; vollständige Anhänge an Backup-Postfach weitergeleitet)` : ''}`,
    archiveTag: '[Anhang]',
  },

  common: {
    kvNotReady: '⚠️ KV-Datenbank nicht bereit',
    sessionExpired: '❌ Sitzung abgelaufen',
    contextExpired: '❌ E-Mail-Kontext abgelaufen oder nicht gefunden',
    sendingEmail: '🚀 E-Mail wird gesendet...',
    resendNotSet: '⚠️ Resend API Key nicht konfiguriert',
    aiNotConfigured: '⚠️ KI-Modell oder API-Key nicht konfiguriert',
    btnRetry: '🔁 Wiederholen',
    btnRetrySend: '🔁 Erneut senden',
    btnResendCompose: '✉️ Neu verfassen',
    btnBindResendKey: '🔑 Resend Key setzen',
    btnNewEmail: '✉️ Neue E-Mail',
    btnClearAttachments: '🗑 Anhänge leeren',
    toastAttachmentsCleared: '🗑 Anhänge geleert',
    unknownError: 'Unbekannter Fehler',
    noSubject: '(Kein Betreff)',
    noBody: '(Kein Inhalt)',
    idleTextPrompt: '💡 <b>Hinweis:</b> Keine aktive Schreib- oder Einrichtungssitzung gefunden.\n\nTippe unten oder sende <code>/send</code> für eine neue E-Mail:',
    attachmentFailedTitle: '❌ <b>Anhang-Verarbeitung fehlgeschlagen</b>',
    defaultForwardTarget: 'Standard-Ziel',
    routeNotFoundToast: '❌ Route nicht gefunden',
  },

  emailActions: {
    btnAiSummary: '🤖 KI-Zusammenfassung',
    btnAiTranslate: '🌐 KI-Übersetzung',
    btnCopyBody: '📋 Text kopieren',
    toastCachedSummary: '⚡ Zwischengespeicherte Zusammenfassung geladen',
    toastSummarizing: '🤖 KI erstellt Zusammenfassung, bitte warten...',
    cacheSummaryProvider: 'KI-Zusammenfassung (Cache)',
    toastCachedTranslation: '⚡ Zwischengespeicherte Übersetzung geladen',
    toastTranslating: '🌐 KI übersetzt E-Mail, bitte warten...',
    cacheTranslationProvider: 'KI-Übersetzung (Cache)',
    summaryCardTitle: '🤖 <b>【 KI-Zusammenfassung 】</b>',
    summaryCardFooter: (provider: string) => `⚡ <i>Zusammengefasst von ${provider}</i>`,
    summaryFailedCard: (error: string, timeoutSec: number, maxChars: string, maxTokens: number) =>
      `❌ <b>【 KI-Zusammenfassung fehlgeschlagen 】</b>\n━━━━━━━━━━━━━━━━━━\nGrund: <code>${error}</code>\nLimits: <code>${timeoutSec}s / ${maxChars} Zeichen / ${maxTokens} tokens</code>\nSpäter erneut versuchen oder Limits erhöhen.`,
    translateCardTitle: '🌐 <b>【 Vollständige KI-Übersetzung 】</b>',
    translateCardPagedTitle: (page: number, total: number) => `🌐 <b>【 KI-Übersetzung (${page}/${total}) 】</b>`,
    translateOrigSubject: '📌 <b>Original:</b>',
    translateTransSubject: '✨ <b>Übersetzt:</b>',
    translateTruncatedNote: '\n\n...(Text gekürzt; weitere Teile folgen)',
    translateCardFooter: (provider: string) => `⚡ <i>Übersetzt von ${provider}</i>`,
    translateFailedCard: (error: string, timeoutSec: number, maxChars: string, maxTokens: number) =>
      `❌ <b>【 KI-Übersetzung fehlgeschlagen 】</b>\n━━━━━━━━━━━━━━━━━━\nGrund: <code>${error}</code>\nLimits: <code>${timeoutSec}s / ${maxChars} Zeichen / ${maxTokens} tokens</code>\nSpäter erneut versuchen oder Limits erhöhen.`,
    aiNotConfiguredSummaryCard:
      `⚠️ <b>【 KI-Modell oder Key nicht konfiguriert 】</b>\n━━━━━━━━━━━━━━━━━━\nZusammenfassung nicht möglich.\n\n💡 <b>Schnelleinrichtung:</b>\n1. Kostenloses Workers AI aktivieren\n2. Oder unter <code>/start</code> ➔ <b>🤖 KI-Modell</b> einen API-Key hinterlegen.`,
    aiNotConfiguredTranslateCard:
      `⚠️ <b>【 KI-Modell oder Key nicht konfiguriert 】</b>\n━━━━━━━━━━━━━━━━━━\nÜbersetzung nicht möglich.\n\n💡 <b>Schnelleinrichtung:</b>\n1. Kostenloses Workers AI aktivieren\n2. Oder unter <code>/start</code> ➔ <b>🤖 KI-Modell</b> einen API-Key hinterlegen.`,
    toastCopyReady: '📋 Codeblock unten antippen zum Kopieren!',
    copyTitle: '📋 <b>【 E-Mail-Text Kopierfeld 】</b>',
    copyHint: '💡 <i>Tippe auf das Textfeld unten, um den gesamten Text zu kopieren:</i>',
    copyTruncatedNote: '\n\n... (Gekürzt; tippe auf Vollansicht für den kompletten Text)',
    emptyBodyText: '(Kein E-Mail-Text)',
    toastDeliveringDoc: '🔒 Vollständiges HTML-Dokument wird sicher gesendet...',
    docCaptionTitle: '📄 <b>【 Vollständige E-Mail (E2E-geschützt) 】</b>',
    docCharCount: (count: number) => `📊 <b>Textlänge:</b> ca. ${count} Zeichen`,
    docSecurityNote: '🔒 <i>Direkt via Telegram ohne öffentliche URL zugestellt. Sicher in der lokalen Offline-Sandbox öffnen.</i>',
    fallbackReaderTitle: '📖 <b>【 Chat-E-Mail-Reader (Kein Web-Zugriff) 】</b>',
    fallbackReaderNote: '💡 <i>Der öffentliche Web-Viewer ist aus Sicherheitsgründen deaktiviert. Nutze die Buttons unten zum Blättern oder Kopieren:</i>',
    btnInChatRead: '📖 Im Chat lesen',
    btnInChatReadPage1: '📖 Im Chat lesen (Seite 1)',
    btnExtractPlain: '📋 Reintext kopieren',
    btnSendFullHtml: '📥 Vollständiges HTML senden',
    toastLoadingPage: (page: number, total: number) => `📄 Lade Seite ${page}/${total}...`,
    pageReaderTitle: (page: number, total: number) => `📖 <b>【 Chat-Reader · Seite ${page}/${total} 】</b>`,
    pageReaderStats: (start: number, end: number, total: number) =>
      `📊 <i>Zeichen ${start}–${end} von ${total} · Keine öffentliche URL</i>`,
    btnPrevPage: '⬅️ Zurück',
    btnNextPage: 'Weiter ➡️',
    webPageTitleSuffix: 'Vollständige E-Mail',
    webPageBanner: '<b>E2E-Sicherheitsansicht</b> · Keine öffentliche URL · Offline-Sandbox · Tracker per CSP blockiert',
    webPageToLabel: 'An',
    webPageAttachmentsTitle: (count: number) => `📎 Anhänge (${count})`,
    webPageFooter: 'cf-mail2tg-aibot · E2E-Sicherheitsansicht · Direktzustellung via Telegram',
    webPageCopyBtn: 'Gesamten Text kopieren',
    webPageCopiedBtn: 'Kopiert ✓',
  },

  aiMenu: {
    title: '🤖 <b>【 KI-Analyse-Engine 】</b>',
    labelProvider: 'Anbieter',
    labelModel: 'Aktives Modell',
    labelKeyStatus: 'Schlüsselstatus',
    labelLimits: 'Limits',
    labelFeatures: 'Merkmale',
    keyReady: '🟢 Konfiguriert',
    keyFree: '🟢 Kostenlos (Ohne Key)',
    keyUnbound: '⚪ Nicht gesetzt',
    limitsSummary: (sec: number, chars: string, tokens: string) => `${sec}s · ${chars} Zeichen · ${tokens} tokens`,
    menuTip: '💡 <i>Unten tippen zum Wechseln oder Modelle & Limits anpassen:</i>',
    toastSwitchedProvider: (name: string) => `Gewechselt zu ${name}`,
    providerSwitchedSuccess: '✅ <b>Anbieter erfolgreich gewechselt!</b>',
    modelMenuTip: '<i>💡 Empfohlenes Modell antippen zum Wechseln:</i>',
    toastSwitchedModel: (model: string) => `Gewechselt zu ${model}`,
    modelUpdated: (model: string) => `✅ <b>Modell aktualisiert auf:</b> <code>${model}</code>`,
    modelMenuMoreTip: '<i>💡 Weiteres Modell auswählen:</i>',
    setAiKeyPrompt: (provider: string) =>
      `🔑 <b>【 API-Schlüssel setzen 】</b>\n━━━━━━━━━━━━━━━━━━\nAktueller Anbieter: <b>${provider}</b>\n\nAntworte mit deinem API-Key (z. B. <code>sk-...</code>):\n<i>(Hinweis: Workers AI läuft kostenlos ohne Key)</i>`,
    toastKeyCleared: 'Benutzerdefinierter API-Key gelöscht',
    keyClearedNote: '✅ <b>Benutzerdefinierter API-Key gelöscht; Standard wiederhergestellt!</b>',
    keyEmptyError: '❌ Schlüssel darf nicht leer sein. Bitte gültigen Key senden:',
    keySavedSuccess: (masked: string) =>
      `✅ <b>KI-API-Key gespeichert!</b>\n━━━━━━━━━━━━━━━━━━\nIn KV gesichert. Vorschau: <code>${masked}</code>\nWird ab sofort verwendet.`,
    providerFreeReady: '• Status: 🟢 Kostenloser Edge-Modus bereit (kein Key nötig)',
    providerReplyTip: '💡 <i>Mit Zahl <b>1~9</b> antworten zum Wechseln oder /cancel zum Beenden.</i>',
    providerActiveMark: ' ✓ [Aktiv]',
    modelRecommendedMark: ' ⭐ [Empfohlen]',
    modelEmptyList: '(Keine Presets; Modellnamen direkt senden)',
    modelReplyTip: (count: number) => `💡 <i>Mit <b>1~${count}</b> oder Modell-ID antworten, /cancel zum Beenden.</i>`,
    limitsTitle: '⚙️ <b>【 KI-Timeout & Kontext-Limits 】</b>',
    limitsTimeoutLabel: 'Timeout',
    limitsContextLabel: 'Max. Kontextlänge',
    limitsTokensLabel: 'Max. Ausgabe-Tokens',
    limitsSourceCustom: 'Benutzerdefiniert',
    limitsSourceEnv: 'Env',
    limitsSourceDefault: 'Standard',
    limitsSecUnit: (sec: number) => `${sec}s`,
    limitsCharUnit: (chars: string) => `${chars} Zeichen`,
    limitsTip: '💡 <i>Großzügige Standards (120s / 50k Zeichen / 8.192 Tokens) aktiv. Unten anpassen oder auf Maximum setzen:</i>',
    btnTimeout: '⏱️ Timeout',
    btnContext: '📏 Kontextlänge',
    btnTokens: '📤 Ausgabe-Tokens',
    btnMaxMode: '🚀 Max-Modus',
    btnResetDefault: '🔄 Standard',
    btnBackLimits: '🔙 Zurück zu Limits',
    timeoutSubTitle: '⏱️ <b>【 KI-Timeout einstellen 】</b>',
    contextSubTitle: '📏 <b>【 KI-Kontextlänge einstellen 】</b>',
    tokensSubTitle: '📤 <b>【 KI-Ausgabe-Tokens einstellen 】</b>',
    currentValLabel: 'Aktueller Wert',
    presetOrCustomTip: '💡 <i>Vorgabe wählen oder Benutzerdefiniert antippen:</i>',
    btnCustomTimeout: '✏️ Eigene Sekunden (10~600s)',
    btnCustomContext: '✏️ Eigene Zeichen (1k~500k)',
    btnCustomTokens: '✏️ Eigene Tokens (512~65536)',
    presetTimeoutLabel: (sec: number, isDefault?: boolean, mins?: number) =>
      `${sec}s${isDefault ? ' (Standard)' : mins ? ` (${mins} Min.)` : ''}`,
    presetContextLabel: (chars: string, isDefault?: boolean) =>
      `${chars} Zeichen${isDefault ? ' (Standard)' : ''}`,
    presetTokenLabel: (tokens: string, isDefault?: boolean) =>
      isDefault ? `${tokens} (Standard)` : `${tokens} tokens`,
    toastSetTimeout: (sec: number) => `Timeout auf ${sec}s gesetzt`,
    toastSetContext: (chars: string) => `Kontextlimit auf ${chars} Zeichen gesetzt`,
    toastSetTokens: (tokens: string) => `Ausgabelimit auf ${tokens} tokens gesetzt`,
    toastMaxMode: '🚀 Max-Modus aktiviert',
    toastResetDefaults: '🔄 Standardlimits wiederhergestellt',
    noticeLimitsUpdated: '✅ <b>KI-Limits aktualisiert und sofort aktiv!</b>',
    noticeMaxMode: '🚀 <b>Max-Modus aktiv (300s / 200k Zeichen / 32.768 Tokens)!</b>',
    noticeResetDefaults: '🔄 <b>Standardlimits wiederhergestellt (120s / 50k Zeichen / 8.192 Tokens)!</b>',
    noticeCustomSaved: '✅ <b>Benutzerdefiniertes Limit gespeichert!</b>',
    customTimeoutPrompt: '⏱️ <b>【 Benutzerdefiniertes KI-Timeout 】</b>\n━━━━━━━━━━━━━━━━━━\nSekunden eingeben (<code>10</code> ~ <code>600</code>, z. B. <code>180</code>):',
    customContextPrompt: '📏 <b>【 Benutzerdefinierte KI-Kontextlänge 】</b>\n━━━━━━━━━━━━━━━━━━\nMax. Zeichen eingeben (<code>1000</code> ~ <code>500000</code>, z. B. <code>100000</code>):',
    customTokensPrompt: '📤 <b>【 Benutzerdefinierte KI-Ausgabe-Tokens 】</b>\n━━━━━━━━━━━━━━━━━━\nMax. Tokens eingeben (<code>512</code> ~ <code>65536</code>, z. B. <code>16384</code>):',
    customTimeoutError: (minSec: number, maxSec: number) => `❌ Ungültig. Bitte Sekunden zwischen <code>${minSec}</code> und <code>${maxSec}</code> eingeben:`,
    customContextError: (min: number, max: number) => `❌ Ungültig. Bitte Zeichen zwischen <code>${min}</code> und <code>${max}</code> eingeben:`,
    customTokensError: (min: number, max: number) => `❌ Ungültig. Bitte Tokens zwischen <code>${min}</code> und <code>${max}</code> eingeben:`,
  },

  exportPanel: {
    title: '📦 <b>【 Sicheres E-Mail-Archiv & Datenexport 】</b>',
    securityNotReadyBanner:
      '🛑 <b>Sicherheitssperre:</b> <code>TELEGRAM_WEBHOOK_SECRET</code> fehlt. Export ist gesperrt.',
    dbNotReadyBanner: '⚠️ <b>D1 nicht gebunden:</b> Cloudflare D1 (<code>env.DB</code>) ist nicht konfiguriert.',
    dbMigrateHint: '💡 Konfiguriere <code>d1_databases</code> in <code>wrangler.jsonc</code> und führe Migrationen aus.',
    labelPartition: 'Partition',
    labelTime: 'Zeitraum',
    labelDirection: 'Richtung',
    labelRoutes: 'Routen',
    labelIntents: 'Kategorien',
    labelAttributes: 'Attribute',
    labelSender: 'Absender/Domain',
    labelKeyword: 'Suchbegriff',
    labelFormat: 'Format',
    labelScope: 'Umfang',
    matchedSummary: (count: string, size: string) => `📊 <b>Treffer:</b> <b>${count}</b> E-Mails <i>(ca. ${size})</i>`,
    securityFooter: '🔒 <i>Null öffentliche Exposition: direkter verschlüsselter Chat-Versand, Auto-Split bei 15MB.</i>',
    timeAll: 'Alle',
    timeToday: 'Heute',
    time7d: '7 Tage',
    time30d: '30 Tage',
    time90d: '90 Tage',
    dirInbound: 'Nur Eingehend',
    dirOutbound: 'Nur Ausgehend',
    dirAll: 'Alle (Ein + Aus)',
    allRoutes: 'Alle Routen',
    allIntents: 'Alle Kategorien',
    mktExclude: 'Ohne Werbung',
    mktOnly: 'Nur Werbung',
    mktAll: 'Alle',
    authVerified: 'SPF+DKIM OK',
    authUnverified: 'Unverifiziert',
    authAll: 'Alle',
    fwdForwarded: 'Weitergeleitet',
    fwdFailed: 'Fehlgeschlagen',
    fwdNone: 'Nicht weitergeleitet',
    fwdAll: 'Alle',
    unlimited: 'Beliebig',
    none: 'Keine',
    scopeMetadata: 'Nur Metadaten (+KI-Zusammenfassung)',
    scopeFull: 'Vollständiger Inhalt (Text + KI)',
    formatAllLabel: 'Alle 3 Formate',
    badgeItems: (count: number) => `${count} gew.`,
    badgeAll: 'Alle',
    badgeSet: 'Gesetzt',
    badgeMetadata: 'Metadaten',
    badgeFull: 'Volltext',
    btnTime: (label: string) => `📅 Zeit: ${label}`,
    btnRoute: (badge: string) => `🔀 Route: ${badge}`,
    btnIntent: (badge: string) => `🏷️ Kategorie: ${badge}`,
    btnAttr: '🛡️ Attr / Richtung',
    btnSender: (badge: string) => `👤 Absender: ${badge}`,
    btnKeyword: (badge: string) => `🔍 Stichwort: ${badge}`,
    btnFormat: (label: string) => `📄 Format: ${label}`,
    btnScope: (badge: string) => `📐 Umfang: ${badge}`,
    btnRunFiltered: (count: number) => `🚀 Gefiltert exportieren (${count})`,
    btnAllConfirm: '⚡ Alles exportieren',
    btnReset: '🔄 Filter zurücksetzen',
    btnBackPanel: '🔙 Zurück zum Export',
    btnTimeAll: '♾️ Gesamter Zeitraum',
    btnTimeToday: '📆 Heute (UTC)',
    btnTime7d: '🕒 Letzte 7 Tage',
    btnTime30d: '🗓️ Letzte 30 Tage',
    btnTime90d: '📚 Letzte 90 Tage',
    btnTimeCustom: '✏️ Benutzerdefiniert',
    btnManualRoute: '✏️ Route/E-Mail eingeben',
    btnClearRoute: '🧹 Routen leeren',
    btnClearIntent: '🧹 Kategorien leeren',
    attrMktExclude: '🚫 Ohne Werbung',
    attrMktOnly: '📢 Nur Werbung',
    attrMktAll: '♾️ Werbung: Alle',
    attrAuthVerified: '🛡️ Nur SPF+DKIM OK',
    attrAuthUnverified: '⚠️ Nur Unverifiziert',
    attrAuthAll: '♾️ Auth: Alle',
    attrFwdForwarded: '✅ Nur Weitergeleitet',
    attrFwdFailed: '❌ Nur Fehlgeschlagen',
    attrFwdNone: '⚪ Nicht weitergeleitet',
    attrFwdAll: '♾️ Weiterl.: Alle',
    attrDirInbound: '📥 Nur Eingehend',
    attrDirOutbound: '📤 Nur Ausgehend',
    attrDirAll: '♾️ Richtung: Alle',
    btnFmtAll: '📦 Alle 3 Formate',
    btnAllCsv: '📊 Voll CSV',
    btnAllJson: '🧬 Voll JSON',
    btnAllMd: '📝 Voll Markdown',
    btnAllThree: '📦 Voll Alle 3',
    btnCancelBack: '❌ Abbrechen',
    btnResumeExport: '▶️ Export fortsetzen',
    btnReturnPanel: '📦 Zum Export-Panel',
    btnCancelInput: '❌ Eingabe abbrechen',
    errDateFormat: 'Ungültiges Datumsformat. Nutze <code>YYYY-MM-DD</code> oder <code>YYYY-MM-DD ~ YYYY-MM-DD</code>.',
    errCalendarDate: 'Ungültiges Kalenderdatum.',
    errDateOrder: 'Startdatum darf nicht nach dem Enddatum liegen.',
    errSecurityBlocked: '🛑 <b>Export blockiert:</b> <code>TELEGRAM_WEBHOOK_SECRET</code> fehlt.',
    errDbNotReady: '⚠️ <b>Export nicht möglich:</b> Cloudflare D1 (<code>env.DB</code>) nicht verbunden.',
    errLocked: (sec: number) => `⏳ Ein anderer Export läuft bereits. In ca. ${sec}s erneut versuchen.`,
    errCooldown: (sec: number) => `🕒 Export-Abkühlzeit aktiv. Bitte in ${sec}s erneut versuchen.`,
    docTitle: (part: number) => `📦 <b>Sicherer E-Mail-Export</b> (Part ${part})`,
    docMeta: (fmt: string, count: number, size: string) => `• Format: <code>${fmt}</code> | Einträge: <b>${count}</b> | Größe: <code>${size}</code>`,
    docFilter: (summary: string) => `• Filter: <i>${summary}</i>`,
    emptyMatched: '📭 <b>Keine passenden E-Mails gefunden.</b> Filter anpassen und erneut versuchen.',
    receiptTitle: (icon: string) => `${icon} <b>【 Export-Audit-Beleg 】</b>`,
    receiptCount: (count: number) => `• <b>Exportierte E-Mails:</b> <b>${count}</b>`,
    receiptFiles: (files: number, parts: number) => `• <b>Dateien:</b> <code>${files}</code> (${parts} Teil(e))`,
    receiptFilter: (summary: string) => `• <b>Filter:</b> <i>${summary}</i>`,
    receiptElapsed: (ms: number) => `• <b>Dauer:</b> <code>${ms} ms</code>`,
    receiptWarn: (failures: number) => `• <b>⚠️ Warnung:</b> <code>${failures}</code> Teil(e) fehlgeschlagen. Filter eingrenzen.`,
    receiptSafe: '• <b>Sicherheit:</b> <i>Alle Teile direkt im privaten Chat zugestellt.</i>',
    receiptResumeTip: '⏭️ <i>Limit erreicht. Cursor gespeichert — unten tippen zum Fortsetzen.</i>',
    quickUsageHint: '💡 <b>Schnellexport:</b> <code>/export [all|today|7d|30d|90d] [csv|json|md|all]</code>\nBeispiel: <code>/export 7d json</code> oder unten filtern:',
    quickStarting: (timeArg: string, fmtArg: string) => `⏳ Erstelle Export (<code>${timeArg} / ${fmtArg}</code>)...`,
    toastSecurityLocked: '🛑 Webhook Secret fehlt; Export gesperrt',
    toastReset: 'Alle Filter zurückgesetzt',
    toastScopeMetadata: 'Auf Nur-Metadaten umgestellt',
    toastScopeFull: 'Auf Volltext-Export umgestellt',
    subMenuTimePrompt: '📅 <b>【 Export-Zeitraum wählen 】</b>\n━━━━━━━━━━━━━━━━━━\nZeitfenster oder benutzerdefinierte UTC-Daten wählen:',
    toastInvalidTime: 'Ungültige Zeitauswahl',
    toastTimeUpdated: 'Zeitraum aktualisiert',
    subMenuRoutePrompt: '🔀 <b>【 Nach Route / Empfänger filtern 】</b>\n━━━━━━━━━━━━━━━━━━\nPräfixe antippen oder vollständige E-Mail eingeben:',
    toastRouteCleared: 'Routenfilter geleert',
    subMenuIntentPrompt: '🏷️ <b>【 Nach KI-Kategorie filtern 】</b>\n━━━━━━━━━━━━━━━━━━\nKategorien auswählen (keine = alle):',
    toastInvalidIntent: 'Ungültige Kategorie',
    toastIntentCleared: 'Kategoriefilter geleert',
    subMenuAttrPrompt: '🛡️ <b>【 Attribute, Auth & Richtung 】</b>\n━━━━━━━━━━━━━━━━━━\nButtons antippen zum Durchschalten:',
    subMenuFmtPrompt: '📄 <b>【 Export-Dateiformat wählen 】</b>\n━━━━━━━━━━━━━━━━━━\nCSV / JSON / Markdown einzeln oder alle 3 zusammen:',
    toastInvalidFmt: 'Ungültiges Format',
    toastFmtSelected: (fmt: string) => `Format gewählt: ${fmt}`,
    toastKvSessionNeeded: '⚠️ KV-Sitzung erforderlich',
    inputPromptDate: '📅 <b>【 UTC-Datumsbereich eingeben 】</b>\n━━━━━━━━━━━━━━━━━━\nBeispiel:\n• <code>2026-11-01 ~ 2026-12-09</code>\n• <code>2026-12-01</code> <i>(Einzeltag)</i>\n<code>clear</code> zum Leeren, <code>/cancel</code> zum Abbrechen.',
    inputPromptSender: '👤 <b>【 Absender / Domain eingeben 】</b>\n━━━━━━━━━━━━━━━━━━\nE-Mail, Domain oder <code>@domain</code> (kommagetrennt):\n• <code>@github.com</code>\n<code>clear</code> zum Leeren, <code>/cancel</code> zum Abbrechen.',
    inputPromptKeyword: '🔍 <b>【 Suchbegriff eingeben 】</b>\n━━━━━━━━━━━━━━━━━━\nStichwort für Betreff/Text/Zusammenfassung eingeben:\n<code>clear</code> zum Leeren, <code>/cancel</code> zum Abbrechen.',
    inputPromptRoute: '🔀 <b>【 Route-Präfix oder E-Mail eingeben 】</b>\n━━━━━━━━━━━━━━━━━━\nMehrere mit Komma trennen:\n• <code>support, billing</code>\n<code>clear</code> zum Leeren, <code>/cancel</code> zum Abbrechen.',
    allConfirmPrompt: (count: string, size: string) =>
      `⚡ <b>【 Vollständigen Export bestätigen 】</b>\n━━━━━━━━━━━━━━━━━━\nEs werden <b>alle archivierten E-Mails</b> (<b>${count}</b>, ca. <code>${size}</code>) exportiert.\n\nFormat wählen:`,
    toastStartingAll: '⚡ Starte vollständigen Export...',
    toastStartingRun: '🚀 Export wird erstellt...',
    toastKvUnavailable: '⚠️ KV nicht verfügbar',
    toastResumeExpired: '❌ Fortsetzungscursor abgelaufen',
    toastResuming: '▶️ Export wird fortgesetzt...',
    toastResumeReadError: '❌ Cursor konnte nicht gelesen werden',
  },

  sources: {
    kvOverride: '(KV-Überschreibung)',
    envDefault: '(Standardwert)',
  },
};
