import type { TranslationDict } from '../types';

export const frFR: TranslationDict = {
  langCode: 'fr-FR',
  langName: 'Français',
  flag: '🇫🇷',

  commandDesc: {
    start: '🚀 Aperçu',
    menu: '🎛️ Panneau',
    settings: '🎛️ Panneau',
    send: '✉️ Rédiger',
    recent: '📬 E-mails récents et index',
    status: '📊 Statut',
    config: '📊 Statut',
    guide: '📖 Guide',
    setup: '⚡ Assistant',
    lang: '🌐 Langue',
    provider: '🤖 Fournisseur IA',
    model: '🧠 Modèle IA',
    routes: '📂 Routage',
    keywords: '🚫 Antispam',
    addkeywords: '➕ Ajouter Mots',
    resetkeywords: '🔄 Reset Mots',
    add: '➕ Ajouter Route',
    del: '➖ Suppr. Route',
    setkey: '🔑 Définir Clé',
    resetkey: '🔄 Reset Clé',
    cancel: '❌ Annuler',
    export: '📦 Exporter',
    help: '❓ Aide',
  },

  dashboard: {
    title: '🎛️ <b>Panneau de Contrôle</b>',
    desc: 'Gérer les modèles IA, routes, antispam et paramètres :',
    btnAi: '🤖 Modèles IA',
    btnRoutes: '📂 Routage',
    btnKeywords: '🚫 Filtre Spam',
    btnForward: '📬 Redirection',
    btnLang: '🌐 Langue / Language',
    btnRefresh: '🔄 Actualiser',
    btnBackMain: '🔙 Menu Principal',
    btnBackAi: '🔙 Retour à l’IA',
    btnBackRoutes: '🔙 Retour au Routage',
    btnManageModels: '🎯 Changer de Modèle',
    btnAiLimits: '⚙️ Limites & Délai IA',
    btnSetKey: '🔑 Définir Clé API',
    btnSetAiKey: '🔑 Associer clé API',
    btnResetAiKey: '🔄 Effacer clé API',
    btnAddRoute: '➕ Ajouter Règle',
    btnTags: '🏷️ Gestion des Balises',
    btnAddKw: '➕ Ajouter mots-clés',
    btnSetForward: '📬 Modifier l\'e-mail',
    btnResetForward: '🗑️ Effacer l\'e-mail',
    btnSetup: '⚡ Assistant de config.',
    btnExport: '📦 Exporter données',
    btnInbox: '📬 Récents',
    btnNewEmail: '✉️ Nouvel e-mail',
    btnMoreSettings: '⚙️ Plus d’options',
    moreSettingsTitle: '⚙️ <b>Plus d’options</b>',
    moreSettingsDesc: 'Gérer IA, transfert, langue et barre rapide :',
    btnKeyboardOn: '⌨️ Barre Rapide : ON',
    btnKeyboardOff: '⌨️ Barre Rapide : OFF',
    toastKeyboardShown: '✅ Barre rapide activée',
    toastKeyboardHidden: '✅ Barre rapide masquée',
    btnSendMode: '📤 Mode d’envoi',
    sendModeTitle: '📤 <b>[ Mode de confirmation d’envoi ]</b>',
    sendModeDesc: (currentLabel: string, reminderSec: number, countdownSec: number) =>
      `Mode actuel : <b>${currentLabel}</b>\n\n• <b>Confirmation manuelle (par défaut)</b> : Affiche la carte de confirmation et envoie un rappel après <code>${reminderSec}</code>s sans action.\n• <b>Envoi auto par compte à rebours</b> : Même carte et mêmes boutons, avec envoi automatique après <code>${countdownSec}</code>s (envoi immédiat, pause ou annulation possible).`,
    sendModeManualLabel: (reminderSec: number) => `🖐️ Manuel (rappel ${reminderSec}s)`,
    sendModeAutoLabel: (countdownSec: number) => `⏳ Compte à rebours (${countdownSec}s)`,
    btnSendModeManual: '🖐️ Confirmation manuelle (par défaut)',
    btnSendModeAuto: (countdownSec: number) => `⏳ Envoi auto (${countdownSec}s)`,
    btnBackMore: '⬅️ Retour aux paramètres',
    toastSendModeManual: (reminderSec: number) => `✅ Mode manuel activé (rappel ${reminderSec}s)`,
    toastSendModeAuto: (countdownSec: number) => `✅ Envoi automatique activé (${countdownSec}s)`,
    btnCancel: '❌ Annuler',
    routesTitle: '📂 <b>【 Règles de Routage des E-mails 】</b>',
    routesSelectTagPrompt: 'Sélectionnez une <b>catégorie</b> pour la nouvelle règle (appuyez sur le bouton) :',
    routesInputPrefixPrompt: (tag: string) =>
      `Catégorie sélectionnée : <b>【${tag}】</b>\n\n` +
      `Veuillez répondre avec le <b>préfixe d'adresse</b> à lier (ex. <code>vip</code> ou <code>support</code>) :\n` +
      `<i>(💡 Pour spécifier une redirection dédiée : préfixe e-mail, ex. : vip user@example.com)</i>`,
    routesAddSuccess: (prefix: string, tag: string, forward: string) =>
      `✅ <b>Règle de routage ajoutée avec succès !</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Préfixe : <code>${prefix}</code>\n` +
      `• Catégorie : <b>${tag}</b>\n` +
      `• Destination : <code>${forward}</code>`,
    routesDeletedSuccess: (prefix: string) => `✅ Règle pour le préfixe <code>${prefix}</code> supprimée avec succès !`,
    routesCustomHeader: '<b>Règles personnalisées (Priorité) :</b>',
    routesBaselineHeader: '<b>Règles par défaut du système :</b>',
    routesBaselineLines: [
      '• <code>support/help/service</code> ➜ <b>Support</b>',
      '• <code>sales/billing/business</code> ➜ <b>Business</b>',
      '• <code>admin/me/i/hi/blog</code> ➜ <b>Personnel</b>',
      '• <code>product/feedback/app</code> ➜ <b>Produit</b>',
      '• <i>Autres préfixes</i> ➜ <b>Générique</b>',
    ],
    routesTip: '<i>💡 Touchez 【➕ Ajouter Route】 ou 【🗑️ Supprimer】 ci-dessous pour gérer :</i>',
    routesDefaultTarget: 'Transfert par défaut',
    routesAddStep1Title: '➕ <b>【 Nouvelle Route (1/2) · Choisir une Balise 】</b>',
    routesAddStep2Title: '➕ <b>【 Nouvelle Route (2/2) · Préfixe 】</b>',
    routesTagSelectedToast: (tag: string) => `Balise choisie : ${tag}`,
    tagsTitle: '🏷️ <b>【 Balises de Catégorie 】</b>',
    tagsPrompt: 'Gérez vos balises de catégorie ici pour les utiliser lors de la création de règles :',
    tagsEmpty: 'Aucune balise personnalisée. Les catégories par défaut sont utilisées (Personnel, Support, Business, Produit, Générique).',
    tagsDefaultBaseline: '• <b>Base système :</b> <code>Personnel</code> · <code>Support</code> · <code>Business</code> · <code>Produit</code> · <code>Générique</code>',
    tagsTip: '<i>💡 Touchez 【➕ Nouvelle Balise】 pour ajouter ou 【🗑️ Supprimer】 pour retirer :</i>',
    tagsAddSuccess: (tag: string) => `✅ Balise personnalisée ajoutée : <b>【${tag}】</b> !`,
    tagsDeleteSuccess: (tag: string) => `✅ Balise supprimée : <b>【${tag}】</b> !`,
    tagsDeleteToast: (tag: string) => `Balise supprimée : ${tag}`,
    tagsAddPrompt:
      '🏷️ <b>【 Ajouter une nouvelle balise 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'Répondez avec le nom de la balise (ex. <code>Finance</code>, <code>Monitoring</code>, max 10 lettres) :',
    tagsInvalid: '❌ Nom de balise invalide ou déjà existant (1-10 caractères sans espaces).',
    btnAddCustomTag: '➕ Balise personnalisée',
    btnAddNewTag: '➕ Nouvelle balise',
    btnDeleteItem: (label: string) => `🗑️ Supprimer ${label}`,
    kwTitle: '🚫 <b>【 Mots-clés Anti-Spam 】</b>',
    kwPreviewHeader: '<b>Aperçu (15 premiers) :</b>',
    kwAddTip: '<i>💡 Envoyez <code>/addkw mot1 mot2</code> pour ajouter ou touchez ci-dessous pour réinitialiser :</i>',
    kwFullViewTitle: (count: number) => `📋 <b>【 Liste complète de filtrage (${count} au total) 】</b>`,
    kwResetToast: 'Mots-clés par défaut restaurés',
    kwResetSuccess: '✅ <b>Mots-clés anti-spam réinitialisés !</b>',
    kwAddPrompt: '🚫 <b>【 Ajouter des mots-clés 】</b>\n━━━━━━━━━━━━━━━━━━\nRépondez avec les mots-clés à ajouter (un par ligne ou séparés par virgule/espace) :',
    btnViewAllKw: '📋 Voir tous les mots-clés',
    btnResetDefaultKw: '🔄 Réinitialiser par défaut',
    fwdTitle: '📬 <b>【 Configuration de Redirection et Copie 】</b>',
    fwdTargetLabel: 'Boîte de secours',
    fwdPureTg: '⚪ Mode TG seul (Non défini)',
    fwdAliasLabel: 'Alias Gmail (+tag)',
    fwdAliasOn: '🟢 Activé',
    fwdAliasOff: '⚪ Désactivé',
    fwdTip: '<i>💡 Pour modifier l’adresse envoyez <code>/setkey forward &lt;email&gt;</code> ; touchez ci-dessous pour les alias Gmail :</i>',
    btnToggleAliasOn: '🔄 Activer alias Gmail (+tag)',
    btnToggleAliasOff: '🔄 Désactiver alias Gmail (+tag)',
    fwdAliasOnToast: 'Alias Gmail (+tag) activés',
    fwdAliasOffToast: 'Alias Gmail désactivés',
    fwdSetPrompt: '📬 <b>【 Mettre à jour l’e-mail de secours 】</b>\n━━━━━━━━━━━━━━━━━━\nRépondez avec votre adresse cible (ex. <code>yourname@gmail.com</code>) :\n<i>(⚠️ Vérifiez cette adresse dans Cloudflare Email Routing)</i>',
    fwdSetSuccess: (email: string) => `✅ <b>E-mail de secours mis à jour !</b>\n━━━━━━━━━━━━━━━━━━\nCible : <code>${email}</code>\nLes e-mails entrants y seront transférés automatiquement.`,
    fwdResetToast: 'E-mail de secours supprimé ; mode TG seul actif',
    fwdResetDone: '✅ <b>E-mail de secours personnalisé supprimé !</b>',
    toastUpdated: 'Paramètres mis à jour !',
    toastCancelled: 'Opération annulée',
    statusEngineLabel: 'Moteur IA',
    statusKeyLabel: 'Clé API',
    statusKeyReady: '🟢 Prête',
    statusKeyNone: '⚪ Non définie',
    statusForwardLabel: 'Secours',
    statusForwardNone: '⚪ Non défini (TG seul)',
    statusAliasLabel: 'Alias Gmail',
    statusAliasOn: '🟢 Activés (+tag)',
    statusAliasOff: '⚪ Désactivés',
    statusRulesLabel: 'Règles perso',
    statusRulesUnit: 'règle(s)',
    statusKeywordsLabel: 'Mots-clés spam',
    statusKeywordsUnit: 'terme(s)',
    statusLangLabel: 'Langue',
    tipTapButtons: 'Appuyez ci-dessous pour ouvrir',
  },

  replyKeyboard: {
    send: '✉️ Rédiger',
    recent: '📬 Récents',
    menu: '🎛️ Panneau',
    status: '📊 Statut',
    routes: '📂 Routage',
    more: '⚙️ Plus d’options',
  },

  providerCommand: {
    title: '🏢 <b>【 Sélectionner le fournisseur d’IA 】</b>',
    current: (provider: string, model: string) => `Fournisseur actuel : <b>${provider}</b> (Modèle : <code>${model}</code>)`,
    prompt: 'Répondez avec le numéro correspondant (valable 5 minutes) :',
    success: (provider: string, model: string, note: string) =>
      `✅ <b>Fournisseur d’IA modifié avec succès !</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Fournisseur actif : <b>${provider}</b>\n` +
      `• Modèle en cours : <code>${model}</code>\n` +
      `${note}`,
    invalidOption: '❌ Sélection invalide. Entrez un numéro entre 1 et 9. Envoyez /cancel pour quitter.',
    kvError: '❌ Impossible d’enregistrer : liaison MAIL_ROUTES_KV introuvable.',
    tipSetKey: '💡 Conseil : Si ce fournisseur nécessite une clé API, envoyez <code>/setkey ai &lt;votre-clé&gt;</code>. Pour changer de modèle, envoyez <code>/model</code>.',
  },

  modelCommand: {
    title: (provider: string) => `🧠 <b>【 Sélectionner le modèle pour ${provider} 】</b>`,
    current: (model: string) => `Modèle actuel : <code>${model}</code>`,
    prompt: 'Répondez avec un numéro ou un nom de modèle personnalisé (valable 5 minutes) :',
    success: (model: string) =>
      `✅ <b>Modèle mis à jour avec succès !</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Modèle actif : <code>${model}</code>`,
    invalidOption: '❌ Option invalide. Envoyez /cancel pour quitter.',
    kvError: '❌ Impossible d’enregistrer : liaison MAIL_ROUTES_KV introuvable.',
  },

  langCommand: {
    selectPrompt:
      '🌐 <b>【 Paramètres de langue / Language Settings 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'Veuillez sélectionner votre langue préférée pour Telegram :\n' +
      'Please select your preferred language for notifications and commands:',
    currentLang: (name: string) => `\n📌 Langue actuellement active : <b>${name}</b>`,
    successAlert: (name: string) => `Langue changée avec succès en ${name} !`,
    successCard: (name: string) =>
      `✅ <b>Préférence de langue mise à jour !</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `La langue du système est désormais : <b>${name}</b>\n` +
      `Toutes les futures notifications d'e-mails, alertes de sécurité et commandes seront affichées dans cette langue.\n\n` +
      `💡 <i>Envoyez /help pour découvrir toutes les commandes disponibles.</i>`,
    invalidArg:
      '❌ <b>Code de langue non valide !</b>\n' +
      'Langues disponibles : <code>zh-CN</code> (简体中文), <code>en-US</code> (English), <code>zh-TW</code> (繁體中文), <code>ja-JP</code> (日本語), <code>ko-KR</code> (한국어), <code>pt-BR</code> (Português), <code>ru-RU</code> (Русский), <code>es-ES</code> (Español), <code>fr-FR</code> (Français), <code>de-DE</code> (Deutsch)\n' +
      'Exemple : <code>/lang fr</code> ou envoyez <code>/lang</code> pour ouvrir le menu interactif.',
  },

  startCommand: {
    title: '👋 <b>Passerelle cf-mail2tg-aibot</b>',
    subtitle: 'Routage e-mail et tri IA prêts.',
    statusSectionTitle: '📊 <b>Statut :</b>',
    statusRunningLabel: 'Statut',
    statusRunningValue: 'En ligne',
    statusEngineLabel: 'Moteur IA',
    statusForwardLabel: 'Redirection',
    statusNoForward: 'Non défini (TG seul)',
    statusAliasOn: 'Alias Gmail activés',
    statusAliasOff: 'Redirection directe',
    statusDefenseLabel: 'Sécurité',
    statusDefenseValue: 'Sans pièces jointes (550) · Max 5 Mo',
    guideTip: 'Appuyez ci-dessous pour ouvrir le Panneau ou le Guide.',
    btnOpenMenu: '🎛️ Panneau',
    btnGuide: '📖 Guide d\'utilisation',
  },

  usageGuide: {
    title: '📖 <b>【 Guide d\'utilisation cf-mail2tg-aibot 】</b>',
    subtitle: 'Fonctions de base et instructions de configuration :',
    principlesTitle: '⚙️ <b>1. Fonctionnement</b>',
    principlesContent:
      '• <b>Réception</b>: Les e-mails adressés à votre domaine sont filtrés et structurés par le script Worker.\n' +
      '• <b>Sécurité</b>: Rejet des e-mails &gt; 5 Mo et pièces jointes à risque pour bloquer les attaques de spam.\n' +
      '• <b>Double Distribution</b>: Envoi du texte et des codes sur Telegram avec copie vers votre boîte de secours.',
    tagsTitle: '🏷️ <b>2. Tri et codes de vérification OTP</b>',
    tagsContent:
      '• <b>Types d\'e-mails</b>: <code>Vérification</code> · <code>Marketing</code> · <code>Alerte</code> · <code>Facturation</code> · <code>Direct</code> · <code>Notification</code>\n' +
      '• <b>Codes OTP</b>: Détection des codes de connexion affichés en haut pour une copie instantanée.\n' +
      '• <b>Authentification</b>: Vérification des enregistrements SPF / DKIM / DMARC de l\'expéditeur.',
    antiSpamTitle: '🛡️ <b>3. Filtrage Anti-Spam et Mode Silencieux</b>',
    antiSpamContent:
      '• <b>Filtrage par Règles</b>: Les e-mails avec en-têtes de désinscription (RFC 8058) ou mots-clés sont classés en marketing.\n' +
      '• <b>Distribution Silencieuse</b>: Les messages marketing n\'émettent aucun son et n\'appellent pas l\'IA afin d\'économiser les quotas.\n' +
      '• <b>Dictionnaire</b>: Adapté à la langue du système et extensible via <code>/addkeywords</code>.',
    routesTitle: '📂 <b>4. Routage par Préfixe et Alias</b>',
    routesContent:
      '• <b>Tri par Préfixe</b>: Classement selon le préfixe (ex. <code>support@</code> ➜ Support, <code>admin@</code> ➜ Personnel).\n' +
      '• <b>Alias d\'e-mail</b>: Ajout automatique de <code>+tag</code> lors du transfert pour faciliter les filtres de messagerie.',
    commandsTitle: '⚡ <b>5. Liste des Commandes</b>',
    commandsContent:
      '• <code>/start</code> - 🚀 Aperçu\n' +
      '• <code>/menu</code> - 🎛️ Panneau\n' +
      '• <code>/send</code> - ✉️ Rédiger\n' +
      '• <code>/status</code> - 📊 Statut\n' +
      '• <code>/routes</code> - 📂 Routage\n' +
      '• <code>/keywords</code> - 🚫 Antispam\n' +
      '• <code>/export</code> - 📦 Exporter\n' +
      '• <code>/lang</code> - 🌐 Langue',
    footerTip: 'La plupart des actions s\'effectuent en un clic sur les boutons ci-dessous.',
    btnBackStart: '🔙 Revenir au Résumé',
    btnBackDashboard: '🎛️ Panneau',
    btnViewDocs: '🌐 Voir la Documentation Complète sur GitHub',
    hubTitle: '📖 <b>Guide d’utilisation</b>',
    hubSubtitle: 'Choisissez un sujet ou lancez le tutoriel pas à pas pour envoyer votre premier e-mail :',
    btnTour: '🎮 Tutoriel',
    btnCatRead: '📬 Lire les e-mails',
    btnCatSend: '✉️ Envoyer & Répondre',
    btnCatRoutes: '📂 Routes & Transfert',
    btnCatSpam: '🚫 Spam & Liste blanche',
    btnCatAi: '🤖 IA & Outils',
    btnCatAll: '📋 Vue d’ensemble',
    btnBackGuide: '🔙 Retour au guide',
    btnPrevStep: '⬅️ Préc.',
    btnNextStep: 'Suivant ➡️',
    btnTrySend: '✉️ Écrire mon 1er e-mail',
    catRead:
      '📬 <b>Lire les e-mails</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Réception auto</b> : Les e-mails de votre domaine arrivent directement ici.\n' +
      '• <b>Codes OTP</b> : Affichés tout en haut — touchez pour copier.\n' +
      '• <b>Boutons sous chaque e-mail</b> :\n' +
      '  - <code>↩️ Répondre</code> : Répondre directement\n' +
      '  - <code>✨ Résumé IA / Traduire</code> : Résumer ou traduire en 1 clic\n' +
      '  - <code>📋 Copier</code> / <code>📖 Texte complet</code> : Copier ou tout lire\n' +
      '  - <code>🔎 Trouver l’original</code> : Requête prête pour Gmail\n' +
      '• <b>Historique</b> : 「📬 Récents」 ou <code>/recent</code> pour filtrer.',
    catSend:
      '✉️ <b>Envoyer & Répondre</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Nouvel e-mail</b> : 「✉️ Rédiger」 ou <code>/send</code> en 3 étapes :\n' +
      '  1️⃣ Choisir l’expéditeur (ou préfixe perso)\n' +
      '  2️⃣ Saisir le destinataire (ou toucher un contact)\n' +
      '  3️⃣ Saisir l’objet et le message\n' +
      '• <b>Pièces jointes</b> : Envoyez des photos ou fichiers à l’étape du message.\n' +
      '• <b>Profils</b> : Réglez nom et signature dans le Panneau de Contrôle.\n' +
      '• <b>Confirmation</b> : Vérifiez l’aperçu puis touchez 「🚀 Envoyer」.\n' +
      '• <b>Répondre</b> : Touchez 「↩️ Répondre」 sous un e-mail.',
    catRoutes:
      '📂 <b>Routes & Transfert</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Tri auto</b> : Classement par préfixe (ex : <code>support@</code> → Support, <code>admin@</code> → Personnel).\n' +
      '• <b>Règles</b> : Gérez dans 「📂 Routage」 ou via <code>/add</code> et <code>/del</code>.\n' +
      '• <b>Boîte de secours</b> : Liez Gmail dans 「📬 Redirection」 pour garder une copie.\n' +
      '• <b>Alias Gmail</b> : Ajoute <code>+tag</code> pour trier automatiquement vos e-mails.',
    catSpam:
      '🚫 <b>Spam & Liste blanche</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Pub silencieuse</b> : Les newsletters arrivent sans sonnerie.\n' +
      '• <b>Mots-clés</b> : Envoyez <code>/keywords</code> et répondez pour modifier ; <code>/addkeywords</code> ajoute.\n' +
      '• <b>Liste blanche</b> : Avec <code>/whitelist</code>, ces contacts sonnent toujours sans utiliser l’IA.\n' +
      '• <b>Sécurité</b> : E-mails >5 Mo et pièces jointes à risque bloqués.',
    catAi:
      '🤖 <b>IA & Outils</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Options IA</b> : Changez fournisseur, modèle ou limites dans 「⚙️ Plus d’options → 🤖 Modèles IA」 ou <code>/provider</code>, <code>/model</code>.\n' +
      '• <b>Clés</b> : Modifiez via <code>/setkey ai &lt;clé&gt;</code> ou <code>/setkey forward &lt;e-mail&gt;</code>.\n' +
      '• <b>Export</b> : 「📦 Exporter données」 ou <code>/export</code>.\n' +
      '• <b>Autres</b> : <code>/status</code>, <code>/lang</code>, <code>/setup</code>, <code>/cancel</code>.',
    catAll:
      '📋 <b>Vue d’ensemble</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>1️⃣ Recevoir</b> : E-mail reçu → tri auto → pub silencieuse, important avec son + copie de secours.\n\n' +
      '<b>2️⃣ Lire</b> : Touchez les codes pour copier, boutons IA/texte complet ou <code>/recent</code>.\n\n' +
      '<b>3️⃣ Envoyer</b> : 「✉️ Rédiger」 ou 「↩️ Répondre」 → texte/fichiers → 「🚀 Envoyer」.\n\n' +
      '<b>4️⃣ Gérer</b> : Dans 「🎛️ Panneau de Contrôle」 : routes, filtres, liste blanche, IA et profils.\n\n' +
      '⚡ <b>Commandes</b> : <code>/send</code> · <code>/recent</code> · <code>/menu</code> · <code>/status</code> · <code>/cancel</code>',
    tour1:
      '🎮 <b>Tutoriel (1/4) · Ouvrir Rédiger</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'Envoyez votre premier e-mail en 4 étapes !\n\n' +
      '<b>Étape 1 : Démarrer</b>\n' +
      '• Touchez 「✉️ Rédiger」 en bas\n' +
      '• Ou envoyez <code>/send</code>\n\n' +
      '<i>Touchez Suivant pour choisir expéditeur et destinataire.</i>',
    tour2:
      '🎮 <b>Tutoriel (2/4) · Expéditeur & Destinataire</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>Étape 2 : De et À</b>\n' +
      '1. Touchez votre <b>adresse d’envoi</b> (ou 「✍️ Préfixe Personnalisé」).\n' +
      '2. Saisissez l’<b>e-mail destinataire</b> (ex : <code>alice@example.com</code>) ou un contact.\n\n' +
      '<i>Envoyez <code>/cancel</code> ou 「❌ Annuler」 à tout moment.</i>',
    tour3:
      '🎮 <b>Tutoriel (3/4) · Objet, Texte & Fichiers</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>Étape 3 : Rédiger le message</b>\n' +
      '1. Saisissez l’<b>objet</b>.\n' +
      '2. Envoyez le <b>texte</b>.\n' +
      '💡 <i>Besoin de joindre une photo ou un fichier ? Envoyez-le directement dans le chat.</i>',
    tour4:
      '🎮 <b>Tutoriel (4/4) · Vérifier & Envoyer</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>Étape 4 : Confirmer</b>\n' +
      'Vous verrez une <b>carte de confirmation</b> :\n' +
      '• Vérifiez expéditeur, destinataire, objet, texte et pièces jointes.\n' +
      '• Activez/désactivez votre signature si configurée.\n' +
      '• Touchez 「🚀 Envoyer」 !\n\n' +
      '👇 <b>Prêt ? Essayez maintenant :</b>',
  },

  helpCommand: {
    title: '📖 <b>【 cf-mail2tg-aibot Aide des commandes 】</b>',
    menuHint: 'Appuyez sur le bouton <b>[Menu]</b> ou envoyez l’une des commandes ci-dessous :',
    keysSectionTitle: '🔑 <b>Commandes d\'état et de configuration :</b>',
    configDesc: '• <code>/config</code> - Voir l\'état du système et les identifiants (masqué)',
    providerDesc: '• <code>/provider</code> - Changer de fournisseur IA de manière interactive',
    modelDesc: '• <code>/model</code> - Changer de modèle IA actif',
    setkeyAiDesc: '• <code>/setkey ai &lt;key&gt;</code> - Mettre à jour la clé API IA universelle',
    setkeyMinimaxDesc: '• <code>/setkey minimax &lt;key&gt;</code> - Mettre à jour la clé IA sur mobile',
    setkeyForwardDesc: '• <code>/setkey forward &lt;email&gt;</code> - Mettre à jour l’e-mail de transfert',
    resetkeyDesc: '• <code>/resetkey &lt;minimax|forward&gt;</code> - Réinitialiser les clés dynamiques',
    keywordsSectionTitle: '📋 <b>Mots-clés marketing et anti-spam :</b>',
    keywordsDesc: '• <code>/keywords</code> - Voir et copier tous les mots-clés marketing',
    addkeywordsDesc: '• <code>/addkeywords</code> - Ajouter des mots-clés en toute sécurité sans écraser',
    resetkeywordsDesc: '• <code>/resetkeywords</code> - Rétablir les mots-clés par défaut du système',
    routesSectionTitle: '🔀 <b>Routage de domaine et profils :</b>',
    routesDesc: '• <code>/routes</code> - Voir toutes les règles de routage actives (base et KV)',
    addDesc: '• <code>/add Étiquette Préfixe [Cible]</code> - Ajouter une règle de routage',
    delDesc: '• <code>/del Préfixe</code> - Supprimer une règle personnalisée (avec confirmation)',
    langSectionTitle: '🌐 <b>Internationalisation (i18n) :</b>',
    langDesc: '• <code>/lang [code]</code> - Changer la langue des messages et des cartes d’e-mails',
    setupSectionTitle: '🛠️ <b>Assistant de configuration :</b>',
    setupDesc: '• <code>/setup</code> - Lancer l’assistant de configuration interactif en 2 étapes',
    cancelDesc: '• <code>/cancel</code> - Quitter la session de configuration à tout moment',
    footerTip: '💡 <i>Astuce : Vous pouvez répondre directement à un message de mots-clés du Bot pour le modifier.</i>',
  },

  configCommand: {
    title: '📊 <b>【 État du Système et Configuration 】</b>',
    llmTitle: '🤖 <b>Classification des e-mails par IA (MiniMax) :</b>',
    llmProvider: (provider: string) => `  • Fournisseur IA : <b>${provider}</b>`,
    llmReady: (source: string) => `  • État : ✅ Prêt ${source}`,
    llmNotConfigured: '  • État : ⚪ Non configuré (Détection locale par regex active)',
    llmMaskedKey: (key: string) => `  • Clé API masquée : <code>${key}</code>`,
    llmModel: (model: string) => `  • Modèle : <code>${model}</code>`,
    forwardTitle: '📥 <b>Transfert de secours :</b>',
    forwardTarget: (target: string, source: string) => `  • Boîte de secours : <code>${target}</code> ${source}`,
    forwardNotConfigured: '  • Boîte de secours : ⚪ Non configurée (TG seul)',
    forwardAliasesActive: '  • Alias Gmail : ✅ Actifs (+tag)',
    forwardAliasesDisabled: '  • Alias Gmail : ⚪ Désactivés',
    kvTitle: '🗄️ <b>Base de données KV (MAIL_ROUTES_KV) :</b>',
    kvConnected: '  • Connexion : ✅ Connectée',
    kvNotConnected: '  • Connexion : ❌ Non liée',
    kvKeywordsCount: (count: number) => `  • Mots-clés spam : <b>${count}</b>`,
    kvCustomRulesCount: (count: number) => `  • Règles personnalisées : <b>${count}</b>`,
    securityTitle: '🛡️ <b>Politiques de sécurité :</b>',
    securityBlockAll: '  • Pièces jointes : 🔴 Tout bloquer (SMTP 550)',
    securityHighRiskOnly: '  • Pièces jointes : 🟢 Formats risqués uniquement',
    securityMaxCap: (size: string) => `  • Limite de taille : <b>${size}</b> (SMTP 552)`,
    securityMarketingPolicy: (policy: string) =>
      `  • Politique marketing : <code>${policy === 'mute' ? 'Pas d’envoi TG (mute)' : 'Notification silencieuse (silent)'}</code>`,
    systemLangTitle: '🌐 <b>Langue d’affichage du système :</b>',
    systemLangDesc: (name: string, source: string) => `  • Langue actuelle : <b>${name}</b> ${source}`,
    shortcutsTitle: '💡 <b>Commandes de mise à jour rapide :</b>',
    shortcutProvider: '• <code>/provider</code> - Changer de fournisseur IA',
    shortcutModel: '• <code>/model</code> - Changer de modèle IA',
    shortcutSetkeyAi: '• <code>/setkey ai &lt;API_KEY&gt;</code> - Clé IA universelle',
    shortcutSetkeyMinimax: '• <code>/setkey minimax &lt;API_KEY&gt;</code> - Mettre à jour la clé IA',
    shortcutSetkeyForward: '• <code>/setkey forward &lt;email&gt;</code> - Mettre à jour la boîte de secours',
    shortcutSetkeyResend: '• <code>/setkey resend re_...</code> - Clé d’envoi Resend',
    shortcutResetkeyMinimax: '• <code>/resetkey minimax</code> - Effacer la clé IA dynamique',
    shortcutResetkeyForward: '• <code>/resetkey forward</code> - Effacer l’e-mail de secours dynamique',
    shortcutResetkeyResend: '• <code>/resetkey resend</code> - Réinitialiser la clé Resend',
    shortcutLang: '• <code>/lang</code> - Changer de langue (10 langues supportées)',
    llmFreeReady: '(Edge sans clé · Prêt)',
    resendTitle: '📤 <b>【 Canal d’envoi et réponse (Resend) 】</b>',
    resendReady: (maskedKey: string, source: string) => `  • Statut d’envoi : 🟢 Prêt <code>${maskedKey}</code> ${source}`,
    resendNotBound: '  • Statut d’envoi : ⚪ Non défini (envoyez <code>/setkey resend re_...</code>)',
  },

  setkeyCommand: {
    helpTitle: '💡 <b>【 Guide de mise à jour des identifiants 】</b>',
    helpUsage: '<b>Format :</b> <code>/setkey &lt;type&gt; &lt;valeur&gt;</code>',
    helpAi: '• <b>Clé IA universelle :</b>\n  <code>/setkey ai sk-your-api-key</code>',
    helpResend: '• <b>Clé d’envoi Resend :</b>\n  <code>/setkey resend re_your-api-key</code>',
    helpMinimax: '• <b>Clé API IA :</b>\n  <code>/setkey minimax sk-your-api-key</code>',
    helpForward: '• <b>E-mail de transfert de secours :</b>\n  <code>/setkey forward your-inbox@gmail.com</code>',
    helpTip: '💡 <i>Les modifications sont enregistrées dans KV et appliquées immédiatement en périphérie.</i>',
    kvError: '❌ <b>Erreur système :</b> MAIL_ROUTES_KV n’est pas lié.',
    successAi: (maskedKey: string) =>
      `✅ <b>Clé IA mise à jour</b>\n` +
      `Aperçu : <code>${maskedKey}</code>`,
    successResend: (maskedKey: string) =>
      `✅ <b>Clé API Resend enregistrée !</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Sauvegardée dans KV. Aperçu : <code>${maskedKey}</code>\n` +
      `Vous pouvez désormais répondre aux cartes ou rédiger avec <code>/send</code>.`,
    resendKeyEmpty: '❌ La clé ne peut pas être vide. Fournissez une clé Resend valide :',
    successMinimax: (maskedKey: string) =>
      `✅ <b>Clé IA mise à jour</b>\n` +
      `Aperçu : <code>${maskedKey}</code>`,
    successForward: (email: string) =>
      `✅ <b>E-mail de secours mis à jour</b>\n` +
      `Cible : <code>${email}</code>\n` +
      `⚠️ <i>Vérifiez cette adresse dans Cloudflare Email Routing.</i>`,
    invalidForwardEmail: (input: string) => `❌ Format d’e-mail invalide : <code>${input}</code>`,
    unsupportedType: (type: string) =>
      `❌ <b>Type de configuration non pris en charge :</b> 「<code>${type}</code>」\nTypes valides : <code>ai</code>, <code>resend</code>, <code>minimax</code> ou <code>forward</code>.`,
  },

  resetkeyCommand: {
    helpTitle: '💡 <b>【 Guide de réinitialisation des clés 】</b>',
    helpUsage: '<b>Format :</b> <code>/resetkey &lt;minimax|forward&gt;</code>',
    helpDesc: 'Supprime la configuration dynamique dans KV et rétablit les variables d’environnement.',
    kvError: '❌ <b>Erreur système :</b> MAIL_ROUTES_KV n’est pas lié.',
    successReset: (subType: string) =>
      `🔄 <b>Configuration dynamique de ${subType} réinitialisée !</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Clé KV supprimée. Le système revient aux valeurs par défaut de l’environnement.`,
  },

  keywordsCommand: {
    title: '📋 <b>【 Gestion des mots-clés de filtrage publicitaire 】</b>',
    countDesc: (count: number) => `Nombre total de mots-clés actifs : <b>${count}</b>.`,
    instructions:
      '💡 <b>Comment modifier (Copiez, ajustez et [Répondez à ce message]) :</b>\n' +
      '1. Touchez le bloc de code ci-dessous pour copier tous les mots-clés ;\n' +
      '2. Choisissez <b>« Répondre (Reply) »</b> à ce message (ou envoyez <code>setkeywords ...</code>), collez et ajustez (<b>un mot-clé par ligne</b>) ;\n' +
      '3. Envoyez votre réponse pour appliquer instantanément les modifications !',
    emptyError:
      '❌ <b>Échec de la mise à jour :</b> Aucun mot-clé valide détecté.\nVeuillez fournir au moins un mot-clé (un par ligne).',
    kvError: '❌ <b>Erreur système :</b> MAIL_ROUTES_KV n’est pas lié.',
    successUpdate: (count: number, preview: string, moreCount: string) =>
      `✅ <b>${count} mots-clés spam mis à jour</b>\n\n` +
      `<code>${preview}${moreCount}</code>`,
    moreItemsCount: (count: number) => ` (${count} au total)`,
    updateError: '❌ <b>Échec de la mise à jour :</b> Erreur lors de l’écriture dans la base KV.',
    addHelpTitle: '💡 <b>【 Ajout de mots-clés sans écrasement 】</b>',
    addHelpUsage: '<b>Format :</b> <code>/addkeywords mot1\nmot2</code>',
    addHelpDesc: 'Les mots sont dédoublonnés et fusionnés en toute sécurité. <b>Les mots existants ne seront pas écrasés.</b>',
    successAppend: (addedCount: number, totalCount: number, preview: string) =>
      `✅ <b>${addedCount} mots-clés ajoutés</b> (${totalCount} au total)\n\n` +
      `<code>${preview}</code>`,
    appendError: '❌ <b>Échec de l’ajout :</b> Erreur d’écriture dans la base de données.',
    resetSuccess: (count: number) =>
      `🔄 <b>【 Mots-clés restaurés aux valeurs d’origine 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Les <b>${count}</b> mots-clés standard bilingues du système ont été rétablis.`,
  },

  whitelistCommand: {
    title: '⭐ <b>【 Liste Blanche d’Expéditeurs 】</b>',
    countDesc: (count: number) => `Entrées actives : <b>${count}</b>.`,
    instructions:
      '💡 <b>Comment modifier (Copiez, modifiez et [Répondez à ce message]) :</b>\n' +
      '1. Touchez le bloc de code ci-dessous pour tout copier ;\n' +
      '2. Sélectionnez <b>Répondre à ce message</b> (ou envoyez <code>setwhitelist ...</code>) et collez votre liste (<b>une adresse ou @domaine par ligne</b>) ;\n' +
      '3. Ces expéditeurs ne seront <b>jamais classés comme publicité</b> et contournent l’IA !',
    emptyError:
      '❌ <b>Échec de mise à jour :</b> Aucune entrée valide détectée.\nVeuillez saisir au moins une adresse ou un domaine.',
    kvError: '❌ <b>Erreur système :</b> MAIL_ROUTES_KV n’est pas lié.',
    successUpdate: (count: number, preview: string, moreCount: string) =>
      `✅ <b>${count} entrées de liste blanche mises à jour</b>\n\n` +
      `<code>${preview}${moreCount}</code>`,
    moreItemsCount: (count: number) => ` (${count} au total)`,
    updateError: '❌ <b>Échec de mise à jour :</b> Impossible d’enregistrer dans la base.',
    addHelpTitle: '💡 <b>【 Ajouter à la Liste Blanche 】</b>',
    addHelpUsage: '<b>Format :</b> <code>/addwhitelist email1\nemail2</code> ou <code>/addwhitelist @domain.com</code>',
    addHelpDesc: 'Les entrées sont dédupliquées et fusionnées <b>sans écraser</b> la liste existante.',
    successAppend: (addedCount: number, totalCount: number, preview: string) =>
      `✅ <b>${addedCount} entrées ajoutées</b> (${totalCount} au total)\n\n` +
      `<code>${preview}</code>`,
    appendError: '❌ <b>Échec d’ajout :</b> Impossible d’enregistrer dans la base.',
    resetSuccess: (count: number) =>
      `🔄 <b>【Liste blanche réinitialisée】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Valeurs par défaut rétablies ; l’e-mail administrateur reste protégé.`,
  },

  routesCommand: {
    title: '📋 <b>【 Règles de routage d’e-mails actives 】</b>',
    presetBaselineTitle: '🔹 <b>Profils de base du système :</b>',
    fallbackGeneric: '• <i>(Adresses non associées)</i> ➔ 🏷️ <b>Général</b>',
    customRulesTitle: '🔸 <b>Règles personnalisées dynamiques (dans KV) :</b>',
    noCustomRules: '<i>(Aucune règle pour le moment. Utilisez "add Personnel xxx" pour en créer une)</i>',
    addHelpTitle: '💡 <b>【 Guide d’ajout d’une règle de routage 】</b>',
    addHelpUsage:
      '<b>Format :</b> <code>add &lt;étiquette&gt; &lt;préfixe&gt; [e-mail_secours]</code>\n\n' +
      '• <b>Étiquettes :</b> <code>Personnel</code>, <code>Général</code>, <code>Produit gratuit</code>, <code>Produit payant</code>, <code>Support commercial</code>\n' +
      '• <b>Préfixe :</b> ex. <code>support</code> correspond à <code>support@votre-domaine.com</code>\n' +
      '• <b>E-mail :</b> Facultatif. Par défaut, utilise la boîte principale.\n\n' +
      '<b>Exemples :</b>\n' +
      '• <code>add Personnel blog</code>\n' +
      '• <code>add Support help user@domain.com</code>',
    addMissingPrefix:
      '❌ <b>Échec de l’ajout :</b> Préfixe manquant.\nFormat : <code>add &lt;étiquette&gt; &lt;préfixe&gt; [e-mail]</code>',
    addInvalidTag: (allowed: string, input: string) =>
      `❌ <b>Échec de l’ajout :</b> L’étiquette doit faire partie de [${allowed}].\nValeur saisie : 「<code>${input}</code>」.`,
    addInvalidPrefix: (prefix: string) =>
      `❌ <b>Échec de l’ajout :</b> Le préfixe 「<code>${prefix}</code>」 n’est pas valide. Lettres, chiffres, points et tirets autorisés uniquement.`,
    addSuccess: (prefix: string, tag: string, forward: string) =>
      `✅ <b>Nouvelle règle de routage ajoutée avec succès !</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `📬 <b>Préfixe cible :</b> <code>${prefix}</code>\n` +
      `🏷️ <b>Étiquette :</b> ${tag}\n` +
      `📥 <b>Boîte de transfert :</b> <code>${forward || '(Notification TG seule)'}</code>\n\n` +
      `💡 <i>Si le Catch-all est activé, les e-mails envoyés à ce préfixe suivront immédiatement cette règle.</i>`,
    delHelpTitle: '💡 <b>【 Guide de suppression d’une règle 】</b>',
    delHelpUsage: '<b>Format :</b> <code>del &lt;préfixe&gt;</code>\n<b>Exemple :</b> <code>del blog</code>',
    delNotFound: (prefix: string) =>
      `⚠️ <b>Règle introuvable :</b> Aucune règle trouvée pour le préfixe <code>${prefix}</code> dans KV.`,
    delConfirmPrompt: (prefix: string, tag: string, forward: string) =>
      `⚠️ <b>Confirmez-vous la suppression de cette règle ?</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `📬 <b>Préfixe :</b> <code>${prefix}</code>\n` +
      `🏷️ <b>Étiquette actuelle :</b> ${tag}\n` +
      `📥 <b>Boîte de transfert :</b> <code>${forward || '(Aucune)'}</code>\n\n` +
      `⚠️ <i>Appuyez sur le bouton ci-dessous pour confirmer. La règle sera définitivement supprimée de KV !</i>`,
    delBtnConfirm: '🔴 Confirmer la suppression',
    delBtnCancel: '⚪ Annuler',
    delAlertDeleted: 'Supprimé définitivement de la base de données',
    delAlertNotFound: 'Règle introuvable',
    delSuccessText: (prefix: string) =>
      `🗑️ <b>Règle supprimée avec succès !</b>\n━━━━━━━━━━━━━━━━━━\nLa configuration du préfixe <code>${prefix}</code> a été effacée de KV.`,
    delNotFoundText: (prefix: string) =>
      `⚠️ <b>Échec de la suppression :</b> <code>${prefix}</code> introuvable dans la base de données.`,
    delAlertCancelled: 'Action annulée',
    delCancelledText: (prefix: string) =>
      `❌ Annulé. La règle pour <code>${prefix}</code> reste inchangée.`,
  },

  setupCommand: {
    startWizardText:
      `🚀 <b>【 cf-mail2tg-aibot Assistant de configuration (1/2) 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Bienvenue dans l’assistant de configuration ! Nous allons lier vos paramètres en 2 étapes.\n` +
      `💡 <i>Tapez <code>skip</code> pour passer l’étape ou <code>/cancel</code> pour quitter.</i>\n\n` +
      `<b>Étape 1 : Configurer l’e-mail de secours (Forward Email)</b>\n` +
      `Permet de transférer les e-mails sans perte vers votre boîte principale (ex. Gmail).\n` +
      `⚠️ <i>Assurez-vous que l’adresse est validée dans Cloudflare Email Routing ➔ Destination addresses !</i>\n\n` +
      `👉 <b>Veuillez répondre directement avec votre e-mail</b> (ex. <code>yourname@gmail.com</code>), ou tapez <code>skip</code> :`,
    cancelSuccess:
      `❌ <b>Vous avez quitté l’assistant de configuration</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `La session a été réinitialisée. Vous pouvez recommencer à tout moment avec <code>/setup</code>.`,
    skipStep1Text:
      `⏭️ <b>Configuration de l’e-mail de secours ignorée.</b>\n\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `🚀 <b>【 Assistant (2/2) · Fournisseur IA 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>Étape 2 : Choisir le fournisseur IA et la clé (Optionnel)</b>\n` +
      `Pour le tri intelligent, l’extraction de codes OTP, les résumés et la traduction.\n` +
      `• <b>Workers AI</b> : Gratuit en périphérie et sans clé (appuyez pour terminer !)\n` +
      `• <b>Autres fournisseurs</b> : Choisissez ci-dessous puis saisissez votre clé API (modifiable via <code>/provider</code>).\n\n` +
      `👉 Choisissez un fournisseur ci-dessous ou tapez <code>skip</code> pour utiliser les règles locales :`,
    formatErrorStep1: (input: string) =>
      `❌ <b>Format d’e-mail invalide !</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Vous avez saisi : <code>${input}</code>\n` +
      `Veuillez entrer une adresse valide (ex. : <code>mymail@gmail.com</code>), ou tapez <code>skip</code> :`,
    successStep1Text: (email: string) =>
      `✅ <b>E-mail de secours enregistré avec succès !</b>\n` +
      `Adresse enregistrée : <code>${email}</code>\n\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `🚀 <b>【 Assistant (2/2) · Fournisseur IA 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>Étape 2 : Choisir le fournisseur IA et la clé (Optionnel)</b>\n` +
      `Pour le tri intelligent, l’extraction de codes OTP, les résumés et la traduction.\n` +
      `• <b>Workers AI</b> : Gratuit en périphérie et sans clé (appuyez pour terminer !)\n` +
      `• <b>Autres fournisseurs</b> : Choisissez ci-dessous puis saisissez votre clé API (modifiable via <code>/provider</code>).\n\n` +
      `👉 Choisissez un fournisseur ci-dessous ou tapez <code>skip</code> pour utiliser les règles locales :`,
    step2Card:
      `🚀 <b>【 Assistant (2/2) · Fournisseur IA 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>Étape 2 : Choisir le fournisseur IA et la clé (Optionnel)</b>\n` +
      `Pour le tri intelligent, l’extraction de codes OTP, les résumés et la traduction.\n` +
      `• <b>Workers AI</b> : Gratuit en périphérie et sans clé (appuyez pour terminer !)\n` +
      `• <b>Autres fournisseurs</b> : Choisissez ci-dessous puis saisissez votre clé API (modifiable via <code>/provider</code>).\n\n` +
      `👉 Choisissez un fournisseur ci-dessous ou tapez <code>skip</code> pour utiliser les règles locales :`,
    skipStep2Text: (fwdText: string, mmxText: string) =>
      `⏭️ <b>Configuration de l’IA ignorée.</b>\n\n` +
      `🎉 <b>【 Configuration terminée ! 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• E-mail de transfert : ${fwdText}\n` +
      `• Analyse IA des e-mails : ${mmxText}\n\n` +
      `💡 <i>Utilisez <code>/provider</code> à tout moment pour changer de fournisseur IA.</i>`,
    keyEmptyError:
      `❌ <b>La clé API ne peut pas être vide !</b>\nVeuillez répondre avec une clé valide, ou tapez <code>skip</code> :`,
    successStep2Text: (maskedKey: string, fwdText: string) =>
      `✅ <b>Clé API IA enregistrée avec succès !</b>\n` +
      `Enregistrée dans KV : <code>${maskedKey}</code>\n\n` +
      `🎉 <b>【 Configuration terminée ! 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• E-mail de transfert : ${fwdText}\n` +
      `• Analyse IA : ✅ Prêt (<code>${maskedKey}</code>)\n\n` +
      `💡 <i>Appuyez ci-dessous pour ouvrir le tableau de bord ou le guide.</i>`,
    kvRequiredError: `⚠️ <b>Erreur système :</b> La base de données MAIL_ROUTES_KV n'est pas liée. Impossible de démarrer l'assistant.`,
    notConfiguredPureTg: '⚪ Non configuré (mode TG seul)',
    notConfiguredRegexFallback: '⚪ Non configuré (secours regex)',
    readyWithMask: (masked: string) => `✅ Prêt (<code>${masked}</code>)`,
    btnWorkersAiFree: '⚡ Workers AI (Gratuit · Sans clé)',
    btnSkipStep: '⏭️ Passer cette étape',
    step2FreeCompleteText: (providerName: string, model: string, fwdText: string) =>
      `✅ <b>IA gratuite activée :</b> <b>${providerName}</b>\n\n` +
      `🎉 <b>【 Configuration terminée ! 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• E-mail de transfert : ${fwdText}\n` +
      `• Fournisseur IA : <b>${providerName}</b> (<code>${model}</code>)\n` +
      `• Statut clé : 🟢 Gratuit et prêt (Sans clé)\n\n` +
      `💡 <i>Changez de fournisseur à tout moment avec <code>/provider</code>.</i>`,
    step3KeyPrompt: (providerName: string, model: string) =>
      `🔑 <b>【 Assistant (2/2) · Saisir la clé API 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Fournisseur choisi : <b>${providerName}</b>\n` +
      `• Modèle par défaut : <code>${model}</code>\n\n` +
      `👉 Répondez avec votre <b>clé API</b> (le message sera supprimé par sécurité) ou tapez <code>skip</code> pour plus tard :`,
    successStep3Text: (providerName: string, model: string, maskedKey: string, fwdText: string) =>
      `✅ <b>Clé API IA enregistrée :</b> <code>${maskedKey}</code>\n\n` +
      `🎉 <b>【 Configuration terminée ! 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• E-mail de transfert : ${fwdText}\n` +
      `• Fournisseur IA : <b>${providerName}</b> (<code>${model}</code>)\n` +
      `• Statut IA : ✅ Prêt (<code>${maskedKey}</code>)\n\n` +
      `💡 <i>Appuyez ci-dessous pour ouvrir le tableau de bord ou le guide.</i>`,
    step2InvalidProvider: '⚠️ Choisissez un fournisseur ci-dessus, répondez avec <code>1~9</code> / nom, ou tapez <code>skip</code> :',
    freeNoKeyStatus: '🟢 Gratuit · Sans clé (Prêt)',
  },

  emailCard: {
    intentTags: {
      验证: 'Vérification',
      营销: 'Marketing',
      告警: 'Alerte Sécurité',
      账单: 'Facturation',
      工作: 'Travail',
      日常: 'Personnel',
      业务: 'Affaires',
      通知: 'Notification',
    },
    personaTags: {
      个人: 'Personnel',
      客服: 'Support Client',
      商务: 'Affaires & Ventes',
      产品: 'Produit',
      通用: 'Général',
      免费产品: 'Produit Gratuit',
      付费产品: 'Produit Payant',
      商业支持: 'Support Commercial',
    },
    newEmailTitle: (intentTag: string, targetName: string) =>
      `<b>【Nouvel e-mail · ${intentTag} · ${targetName}】</b>`,
    verificationCode: 'Code de vérification',
    copyHint: 'Appuyez pour copier',
    businessType: 'Identité de route',
    recipientDomain: 'Domaine récepteur',
    targetEmail: 'Boîte de réception',
    senderFrom: 'Expéditeur',
    authSPFDKIMPass: '🛡️ <b>Auth :</b> <code>SPF/DKIM Valide</code>',
    authSPFOnly: '🛡️ <b>Auth :</b> <code>SPF Valide · DKIM Non vérifié</code>',
    authDKIMOnly: '🛡️ <b>Auth :</b> <code>SPF Non vérifié · DKIM Valide</code>',
    authFailed: '🚨 <b>Auth :</b> <code>SPF/DKIM Échoué (Usurpation possible)</code>',
    authUnknown: '🛡️ <b>Auth :</b> <code>Signature inconnue</code>',
    aiRfcUnsubShortCircuit: '🏷️ <b>Règle :</b> <code>Désinscription (Sans IA)</code>',
    aiWhitelistShortCircuit: '⭐ <b>Liste blanche :</b> <code>Autorisé (Sans IA)</code>',
    aiKeywordShortCircuit: (keyword: string) =>
      `🏷️ <b>Règle :</b> <code>Mot-clé [${keyword}] (Sans IA)</code>`,
    aiMarketing: '🤖 <b>Catégorie :</b> <code>Marketing (Silencieux)</code>',
    aiVerification: '🤖 <b>Catégorie :</b> <code>Vérification (Prioritaire)</code>',
    aiSecurity: '🤖 <b>Catégorie :</b> <code>Sécurité (Urgent)</code>',
    aiBilling: '🤖 <b>Catégorie :</b> <code>Facturation (Sonore)</code>',
    aiNotification: '🤖 <b>Catégorie :</b> <code>Notification (Silencieux)</code>',
    aiWork: '🤖 <b>Catégorie :</b> <code>Travail (Sonore)</code>',
    aiDaily: '🤖 <b>Catégorie :</b> <code>Personnel (Sonore)</code>',
    aiImportant: '🤖 <b>Catégorie :</b> <code>Important (Sonore)</code>',
    aiErrorFallback: (detail: string) =>
      `🤖 <b>État IA :</b> <code>⚠️ Erreur : ${detail} (Alerte sonore)</code>`,
    aiRegexVerification: '🏷️ <b>Règle :</b> <code>Code détecté (Sonore)</code>',
    subjectLabel: 'Objet',
    noSubject: '(Sans objet)',
    unknownSender: 'Expéditeur inconnu',
    attachmentsLabel: 'Pièces jointes',
    attachmentsSynced: 'Synchronisé avec la boîte e-mail',
    attachmentsUnit: (count: number) => ` et d’autres (${count} fichiers au total)`,
    unnamedAttachment: 'Fichier sans nom',
    snippetLabel: 'Extrait de l’e-mail',
    noTextContent: '(Aucun contenu en texte brut)',
    snippetFolded: (max: number) => `... (${max} premiers caractères)`,
    backupStatusLabel: 'Statut du transfert',
    backupSynced: (base: string, alias?: string) =>
      `<code>Transféré vers ${base}${alias ? ` · ${alias}` : ''}</code>`,
    backupFailed: (error: string) => `<code>⚠️ Échec du transfert (${error})</code>`,
    backupPureTG: '<code>Mode TG seul</code>',
    replyContactLabel: 'Répondre à',
    btnReply: '↩️ Répondre',
    btnViewFull: '📖 Texte complet',
    btnLocateKeywords: '🔎 Trouver l’original',
    locateTitle: '🔎 <b>[ Mots-clés de recherche Gmail ]</b>',
    locateTip: 'Touchez un bloc ci-dessous pour le copier et collez-le dans la recherche Gmail :',
    locateExactLabel: 'Correspondance exacte (Recommandé)',
    locateFallbackLabel: 'Expéditeur + Objet',
    btnOpenGmailSearch: '🌐 Rechercher dans Gmail Web',
  },

  securityAlerts: {
    reasonLabel: 'Motif',
    actionLabel: 'Action de défense',
    triggerLabel: 'Motif du déclenchement',
    defenseStatusLabel: 'Statut de défense',
    sizeCapTitle: 'Passerelle e-mail · Dépassement de la taille limite',
    sizeCapReason: (size: string, cap: string) =>
      `Taille de l’e-mail : <b>${size}</b>, dépassant le plafond de sécurité (${cap})`,
    sizeCapAction: 'Rejeté avec le code SMTP 552. <b>Non transféré (0 Mo de stockage consommé).</b>',
    sizeCapTip: 'Il est conseillé à l’expéditeur de partager les fichiers volumineux via un cloud ou GitHub.',
    attachmentTitle: 'Passerelle e-mail · Blocage par politique de pièces jointes',
    attachmentReason: 'Violation de la politique de sécurité des pièces jointes',
    attachmentDetected: 'Pièces jointes détectées',
    attachmentAction: 'Rejeté avec le code SMTP 550. <b>Non transféré (0 Mo de stockage consommé).</b>',
    rateLimitTitle: 'Passerelle e-mail · Avertissement de limite de fréquence',
    rateLimitHighFreqSender: 'Expéditeur haute fréquence',
    rateLimitReason: 'La fréquence d’e-mails entrants a dépassé le seuil de tolérance',
    rateLimitStatusForwarded: (base: string, alias?: string) =>
      `E-mail transféré en toute sécurité (<code>${base}</code>${alias ? ` · Alias <code>${alias}</code>` : ''})`,
    rateLimitStatusFailed: (error: string) => `⚠️ Échec du transfert : ${error}`,
    rateLimitStatusPureTG: 'Mode notification TG seule (Aucune boîte de secours)',
    rateLimitTip: 'Les notifications Telegram pour cet expéditeur sont temporairement coupées pour éviter les spams.',
  },

  replyCard: {
    promptTitle: '✉️ <b>Répondre</b>',
    successTitle: '✅ <b>Réponse envoyée</b>',
    errorTitle: '❌ <b>Échec d’envoi</b>',
    labelFrom: 'De',
    labelTo: 'À',
    labelSubject: 'Objet',
    labelCert: 'Message-ID',
    labelSummary: 'Réponse',
    inputPrompt: '💬 <i>Envoyez votre réponse (texte, photo, fichier ou autocollant) :</i>',
    cancelTip: '',
    footerNote: '',
    toastActivated: 'Mode réponse activé. Envoyez votre message.',
    emptyBodyError: '❌ Le texte de réponse ne peut pas être vide :',
    noKeySessionTerminated: '❌ Clé API Resend introuvable. Session terminée.',
    noKeyCard:
      `⚠️ <b>【 Clé d’envoi non configurée 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `La clé API Resend n’est pas encore définie.\n\n` +
      `💡 <b>Configuration rapide :</b>\n` +
      `1. Obtenez une clé sur resend.com\n` +
      `2. Envoyez : <code>/setkey resend re_xxxxxx</code>\n` +
      `Vous pourrez ensuite répondre en 1 clic !`,
    replyFailedCard: (error: string) =>
      `❌ <b>【 Échec d’envoi de la réponse 】</b>\n• <b>Détails :</b> <code>${error}</code>`,
    sessionExpiredToast: '❌ Session expirée. Appuyez de nouveau sur Répondre',
  },

  composeCard: {
    selectSenderTitle: '✉️ <b>Rédiger · Choisir l’expéditeur</b>',
    selectSenderPrompt: 'Choisissez une identité ou saisissez un préfixe :',
    selectSenderTip: '<i>💡 Touchez un bouton ci-dessous pour choisir :</i>',
    stepToTitle: '✉️ <b>Rédiger (1/3) Destinataire</b>',
    stepToPrompt: '💬 <i>E-mail du destinataire (ex : alice@example.com) :</i>',
    stepToSuggestPrompt: '💡 <i>Touchez un contact ou répondez avec une adresse e-mail :</i>',
    recipientTagWhitelist: '⭐ Liste blanche :',
    recipientTagOutbound: '📤 Envoyé :',
    recipientTagInbound: '📥 Reçu :',
    btnWhitelistContacts: (count: number) => `⭐ Liste blanche (${count})`,
    btnRecentContacts: (count: number) => `🕒 Récents (${count})`,
    btnBackSuggested: '⬅️ Retour',
    btnPagePrev: '⬅️ Précédent',
    btnPageNext: 'Suivant ➡️',
    toViewWhitelistHeader: (count: number, page: number, totalPages: number) =>
      `• <b>⭐ Liste blanche :</b> ${count} au total (Page ${page}/${totalPages})`,
    toViewRecentHeader: (count: number, page: number, totalPages: number) =>
      `• <b>🕒 Contacts récents :</b> ${count} au total (Page ${page}/${totalPages})`,
    toViewEmptyWhitelist: 'Aucune adresse dans la liste blanche',
    toViewEmptyRecent: 'Aucun contact récent pour le moment',
    stepSubjectTitle: '✉️ <b>Rédiger (2/3) Objet</b>',
    stepSubjectPrompt: '💬 <i>Objet de l’e-mail :</i>',
    stepBodyTitle: '✉️ <b>Rédiger (3/3) Contenu</b>',
    stepBodyPrompt: '💬 <i>Contenu du message (texte, photo, fichier ou autocollant) :</i>',
    confirmTitle: '🚀 <b>【 Confirmer l’envoi 】</b>',
    confirmPrompt: '<i>Envoyez d’autres photos/fichiers/autocollants en pièce jointe ou appuyez sur Envoyer</i>',
    confirmCountdownPrompt: (seconds: number) =>
      `⏳ <b>Envoi automatique dans ${seconds}s</b>\n<i>Appuyez ci-dessous pour envoyer maintenant, mettre en pause ou annuler</i>`,
    confirmCountdownPausedPrompt: '⏸ <b>Envoi automatique en pause</b>\n<i>Confirmez manuellement l’envoi ou annulez</i>',
    btnPauseAutoSend: '⏸ Mettre en pause',
    toastAutoSendPaused: '⏸ Envoi automatique en pause ; confirmez manuellement',
    unconfirmedReminderCard: (to: string, subject: string, seconds: number) =>
      `⏰ <b>[ Rappel d’envoi en attente ]</b>\n━━━━━━━━━━━━━━━━━━\nUn e-mail attend votre confirmation depuis <code>${seconds}</code>s :\n• <b>À :</b> <code>${to}</code>\n• <b>Objet :</b> <b>${subject}</b>\n━━━━━━━━━━━━━━━━━━\n<i>Appuyez ci-dessous pour envoyer ou annuler</i>`,
    successTitle: '✅ <b>E-mail envoyé</b>',
    errorTitle: '❌ <b>Échec de l’envoi</b>',
    btnConfirmSend: '🚀 Envoyer',
    btnCancel: '❌ Annuler',
    btnCustomPrefix: '✍️ Préfixe Personnalisé',
    customPrefixTitle: '✍️ <b>【 Nouvel E-mail · Préfixe Personnalisé 】</b>',
    customPrefixPrompt: '💬 <i>Saisissez le préfixe souhaité (ex : hello ou dev) :\nL’adresse sera <code>&lt;prefix&gt;@domain</code></i>',
    customPrefixDomainLabel: (domain: string) => `🌐 <b>Domaine d’envoi :</b> <code>@${domain}</code>`,
    customPrefixBody: (domain: string) =>
      `💬 <i>Saisissez le préfixe souhaité (ex : hello ou dev) :</i>\n` +
      `L’adresse sera <code>&lt;prefix&gt;@${domain}</code>.\n\n` +
      `<i>(Envoyez /cancel ou touchez Annuler pour quitter)</i>`,
    invalidEmailAlert: '❌ Format d’e-mail invalide. Réessayez (ex : alice@example.com) ou envoyez /cancel.',
    invalidPrefixAlert: '❌ Préfixe invalide (lettres, chiffres, points, tirets et underscores uniquement). Réessayez ou /cancel.',
    noApiKeyAlert: '⚠️ Clé API Resend non configurée. Envoi impossible.',
    noKeyCard:
      `⚠️ <b>【 Clé API Resend Non Configurée 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<code>RESEND_API_KEY</code> n’est pas configurée ; envoi impossible.\n\n` +
      `💡 <b>Configuration :</b>\n` +
      `1. Obtenez votre clé sur <a href="https://resend.com/api-keys">Resend Dashboard</a> ;\n` +
      `2. Envoyez : <code>/setkey resend re_xxxxxx</code> ;\n` +
      `3. Ou définissez <code>RESEND_API_KEY</code> dans Cloudflare Workers.`,
    senderPickedToast: (sender: string) => `Expéditeur choisi : ${sender}`,
    recipientPickedToast: (recipient: string) => `Destinataire choisi : ${recipient}`,
    sessionExpiredToast: '⚠️ Session expirée. Veuillez recommencer',
    invalidRecipientToast: '⚠️ Adresse destinataire invalide',
    sameAddressToast: '⚠️ Expéditeur et destinataire doivent être différents',
    emptyBodyPrompt: '❌ Le message ne peut pas être vide. Envoyez du texte ou un fichier, ou /cancel.',
    attachmentSummaryLine: (count: number, names: string, size: string) =>
      `• <b>${count} pièce(s) jointe(s) :</b> ${names} (${size})`,
    bodyPreviewLabel: '📝 <b>Aperçu du message :</b>',
    summaryLabel: '📝 <b>Résumé :</b>',
    errorDetailLabel: 'Détails de l’erreur',
    resendErrorTip: '💡 <i>Vérifiez votre domaine dans Resend ou vérifiez la clé avec /setkey resend.</i>',
    resendSetKeyPrompt:
      '🔑 <b>【 Définir la clé API Resend 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '💬 <i>Envoyez votre clé API Resend (ex : <code>re_123456789...</code>) :</i>\n\n' +
      '<i>(/cancel pour annuler)</i>',
    resendKeyEmptyError: '❌ La clé ne peut pas être vide. Envoyez une clé valide :',
    resendKeyBound: (maskedKey: string) =>
      `✅ <b>Clé API Resend enregistrée !</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Sauvegardée dans KV. Aperçu : <code>${maskedKey}</code>\n` +
      `Utilisez <code>/send</code> ou répondez directement.\n`,
    resendSetCmdHelp:
      '🔑 <b>【 Configurer la clé Resend 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'Usage : <code>/setresend re_your-api-key</code>\n\n' +
      'Ou configurez-la via le menu.',
    resendSetCmdSuccess: (maskedKey: string) =>
      `✅ <b>Clé API Resend configurée !</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Aperçu : <code>${maskedKey}</code>\n` +
      `Vous pouvez utiliser <code>/send</code> ou répondre aux cartes !\n`,
  },

  senderProfile: {
    btnManageProfiles: '🪪 Profils d’expéditeur',
    menuTitle: '🪪 <b>【 Profils et modèles d’envoi 】</b>',
    menuDesc: 'Configurez nom affiché, formule de politesse, titre, contact, pied de page, Reply-To et BCC par route. Les routes non configurées héritent du profil global.',
    menuNotConfigured: 'Non défini',
    menuCustomConfigured: '✅ Configuré',
    menuInheritDefault: 'Hériter par défaut',
    statusLabel: 'Statut',
    btnGlobalDefault: '🌐 Profil global par défaut',
    detailTitle: (target: string) => `🪪 <b>【 Profil d’expéditeur · ${target} 】</b>`,
    sourceCustom: 'Personnalisé',
    sourceDefault: 'Hérité du global',
    sourceEmpty: 'Non configuré',
    labelDisplayName: 'Nom affiché',
    labelClosing: 'Formule de fin',
    labelSignOff: 'Signature',
    labelTitleOrOrg: 'Titre / Équipe',
    labelContact: 'Contact / URL',
    labelFooter: 'Pied de page',
    labelGreeting: 'Salutation',
    labelReplyTo: 'Reply-To',
    labelBcc: 'BCC par défaut',
    notSet: '<i>Non défini</i>',
    btnEditDisplayName: '✏️ Nom affiché',
    btnEditSignature: '✍️ Formule & Signature',
    btnEditTitle: '🏷️ Titre / Équipe',
    btnEditContact: '🔗 Contact / URL',
    btnEditFooter: '📌 Pied de page',
    btnEditGreeting: '👋 Salutation',
    btnEditHeaders: '↩️ Reply-To / BCC',
    btnBulkTemplate: '📝 Modèle en masse',
    btnApplyPreset: '🎭 Appliquer un modèle',
    btnResetProfile: '🗑️ Réinitialiser',
    btnBackProfiles: '🔙 Retour aux profils',
    presetTitle: (target: string) => `🎭 <b>【 Choisir un modèle · ${target} 】</b>`,
    presetPersonal: '👤 Personnel',
    presetSupport: '🎧 Support',
    presetBusiness: '💼 Professionnel',
    presetMinimal: '✨ Minimal',
    presetApplied: (name: string) => `✅ Modèle appliqué : ${name}`,
    resetSuccess: '✅ Profil de route effacé ; héritage par défaut rétabli.',
    editFieldPrompt: (fieldLabel: string, currentVal: string) =>
      `✏️ Répondez avec la nouvelle valeur pour <b>${fieldLabel}</b> :\nActuel : <code>${currentVal || 'Non défini'}</code>\n\n<i>💡 Envoyez <code>clear</code> pour effacer ou /cancel pour annuler.</i>`,
    editHeadersPrompt: (replyTo: string, bcc: string) =>
      `↩️ Répondez avec <b>Reply-To et BCC par défaut</b> :\n<code>Reply-To: ${replyTo || ''}</code>\n<code>BCC: ${bcc || ''}</code>\n\n<i>💡 Laissez vide pour effacer ; séparez les BCC par des virgules ; /cancel pour annuler.</i>`,
    editSignaturePrompt: (closing: string, signOff: string) =>
      `✍️ Répondez avec <b>Formule de fin & Signature</b> :\n<code>Closing: ${closing || ''}</code>\n<code>Sign-off: ${signOff || ''}</code>\n\n<i>💡 Laissez vide pour effacer ; une signature vide utilise le nom affiché.</i>`,
    bulkPromptTitle: (target: string) => `📝 <b>【 Modèle multiligne · ${target} 】</b>`,
    bulkPromptHint: 'Copiez, modifiez et répondez avec le modèle (vide ou <code>none</code> pour effacer ; /cancel pour annuler) :',
    bulkSuccess: (target: string) => `✅ Profil d’expéditeur de <b>${target}</b> mis à jour !`,
    bulkInvalidEmail: (field: string, val: string) => `❌ E-mail invalide dans <b>${field}</b> : <code>${val}</code>`,
    editSuccess: (fieldLabel: string) => `✅ <b>${fieldLabel}</b> mis à jour !`,
    invalidEmailError: '❌ Format d’e-mail invalide. Veuillez réessayer :',
    togDisplayName: 'Nom',
    togSignature: 'Signature',
    togFooter: 'Pied',
    togGreeting: 'Salutation',
    togReplyTo: 'Reply-To',
    togBcc: 'BCC',
    unconfiguredSuffix: '(Vide)',
    alertUnconfigured: (part: string) => `⚠️ « ${part} » n’est pas encore configuré pour cette route.`,
    alertSessionExpired: '⚠️ Cette carte de confirmation a expiré. Utilisez la fenêtre la plus récente.',
    previewFrom: 'Nom d’expéditeur',
    previewReplyTo: 'Reply-To',
    previewBcc: 'BCC par défaut',
    previewSignature: 'Aperçu signature',
    previewGreeting: 'Salutation',
    previewFooter: 'Aperçu pied de page',
    replyConfirmTitle: '📨 <b>【 Confirmer la réponse 】</b>',
  },

  inbox: {
    title: (page) => `📬 <b>[ E-mails récents · Page ${page} ]</b>`,
    filterSummary: (dirLabel, timeLabel, mktLabel, count) =>
      `🔎 <b>Vue :</b> ${dirLabel} · ${timeLabel} · ${mktLabel} (<b>${count}</b> au total)`,
    dirInbound: 'Reçus',
    dirAll: 'Tous',
    dirOutbound: 'Envoyés',
    timeAll: 'Tout',
    timeToday: "Aujourd'hui",
    time7d: '7 jours',
    time30d: '30 jours',
    mktAll: 'Avec pub',
    mktNonMkt: 'Sans pub',
    mktOnly: 'Pub seule',
    btnHideMkt: '🚫 Masquer pub',
    btnShowMkt: '📢 Voir pub',
    btnPageSize: (size) => `📄 ${size}/p.`,
    btnPrev: '⬅️ Préc.',
    btnNext: 'Suiv. ➡️',
    btnRefresh: '🔄 Actualiser',
    btnExportFiltered: '📦 Exporter vue',
    emptyList: '📭 <i>Aucun e-mail pour ces filtres.</i>',
    emptyPreview: '(Aucun aperçu)',
    dbNotReady: '⚠️ <b>D1 non liée :</b> Cloudflare D1 (<code>env.DB</code>) non configurée.',
    footerTip: 'Appuyez sur un e-mail pour voir les détails :',
    toastSentCard: '📨 Fiche e-mail envoyée',
    toastNotFound: '❌ E-mail archivé introuvable',
    toastSessionExpired: '⏳ Session expirée, actualisation...',
    toastRefreshed: '🔄 Actualisé',
    replayArchiveBadge: (timeStr) => `🕰️ <b>Archivé :</b> <code>${timeStr}</code>`,
    time90d: '90 jours',
    authAll: 'Tous',
    authVerified: 'SPF+DKIM OK',
    authUnverified: 'Non vérifié',
    btnFilterPanel: '🔍 Filtres',
    btnClearFilters: '🧹 Réinitialiser',
    btnBackFilter: '🔙 Retour filtres',
    btnFilterTime: 'Période',
    btnFilterRoute: 'Route',
    btnFilterIntent: 'Catégorie',
    btnFilterAttr: 'Attr. / Sens',
    btnFilterSender: 'Expéditeur',
    btnFilterKeyword: 'Mot-clé',
    btnApplyFilters: (count) => `✅ Voir résultats (${count})`,
    filterPanelTitle: '🔍 <b>Filtres e-mail</b>',
    filterMatchedCount: (count) => `📊 <b>Résultats :</b> <b>${count.toLocaleString('en-US')}</b> e-mails`,
    filterAllRoutes: 'Toutes routes',
    filterAllIntents: 'Toutes',
    filterUnlimited: 'Indifférent',
    filterNone: 'Aucun',
    badgeAll: 'Tout',
    badgeSet: 'Défini',
    badgeUnlimited: 'Tout',
    badgeNone: 'Non',
    labelTime: 'Période',
    labelDirection: 'Direction',
    labelRoutes: 'Route cible',
    labelSender: 'Expéditeur/Domaine',
    labelIntents: 'Catégorie',
    labelAttributes: 'Pub/Auth',
    labelKeyword: 'Mot-clé',
    subMenuTimePrompt: '📅 <b>[ Choisir la période ]</b>\n━━━━━━━━━━━━━━━━━━\nSélectionnez une période ou date UTC :',
    subMenuRoutePrompt: '🔀 <b>[ Filtrer par route (multi-choix) ]</b>\n━━━━━━━━━━━━━━━━━━\nCochez des préfixes ou saisissez un e-mail :',
    subMenuSenderPrompt: '👤 <b>[ Filtrer par expéditeur (multi-choix) ]</b>\n━━━━━━━━━━━━━━━━━━\n🕒 Récents / 🔥 Fréquents (appuyez pour choisir ou saisissez) :',
    subMenuIntentPrompt: '🏷️ <b>[ Filtrer par catégorie (multi-choix) ]</b>\n━━━━━━━━━━━━━━━━━━\nCochez les catégories souhaitées (aucune = toutes) :',
    btnManualSenderInput: '✏️ Saisir e-mail/@domaine',
    btnClearSender: '🧹 Effacer expéditeur',
    noSenderSuggestions: 'Aucun historique ; saisissez manuellement ci-dessous.',
    subMenuAttrPrompt: '🛡️ <b>[ Attributs, Auth et Direction ]</b>\n━━━━━━━━━━━━━━━━━━\nAppuyez ci-dessous pour basculer :',
    inputPromptDate: '📅 <b>[ Période UTC personnalisée ]</b>\n━━━━━━━━━━━━━━━━━━\nEx. : <code>2026-11-01 ~ 2026-12-09</code> ou <code>2026-12-01</code>\n<code>clear</code> pour effacer, <code>/cancel</code> pour annuler.',
    inputPromptSender: '👤 <b>[ Expéditeur / Domaine ]</b>\n━━━━━━━━━━━━━━━━━━\nEx. : <code>@github.com</code> ou <code>billing@stripe.com</code>\n<code>clear</code> pour effacer, <code>/cancel</code> pour annuler.',
    inputPromptKeyword: '🔍 <b>[ Mot-clé à rechercher ]</b>\n━━━━━━━━━━━━━━━━━━\nRecherche dans objet, corps et résumé IA :\n<code>clear</code> pour effacer, <code>/cancel</code> pour annuler.',
    inputPromptRoute: '🔀 <b>[ Préfixe de route ou destinataire ]</b>\n━━━━━━━━━━━━━━━━━━\nEx. : <code>support, billing</code> ou <code>vip@example.com</code>\n<code>clear</code> pour effacer, <code>/cancel</code> pour annuler.',
    btnCancelInput: '❌ Annuler saisie',
    toastFiltersCleared: '🧹 Filtres réinitialisés',
    btnViewInbox: '📬 Récents',
  },

  attachments: {
    unsupportedType: (ext: string) =>
      `Type de fichier non pris en charge (.${ext || 'aucun'}). Autorisés : Images, PDF, TXT/MD/CSV/JSON, ZIP, Office`,
    fileTooLarge: (sizeMb: string, maxMb: number) =>
      `Fichier trop volumineux (${sizeMb}Mo). Maximum par pièce jointe : ${maxMb}Mo`,
    magicMismatchPhoto: 'Échec de la vérification du contenu de l’image',
    magicMismatchExt: (ext: string) => `Le contenu du fichier ne correspond pas à l’extension .${ext}`,
    telegramTooBig: 'Le fichier dépasse la limite de téléchargement de 20Mo de Telegram Bot',
    telegramFetchFailed: 'Impossible de récupérer le fichier depuis Telegram, veuillez renvoyer',
    exceedsLimit: (limitMb: string) => `Fichier trop volumineux, dépasse la limite de ${limitMb}Mo`,
    downloadFailed: 'Échec du téléchargement, veuillez renvoyer',
    emptyFile: 'Le fichier est vide',
    downloadTimeout: 'Délai dépassé ou erreur réseau lors du téléchargement, veuillez réessayer',
    dbNotBound: '❌ Base D1 non liée ; impossible de préparer les pièces jointes.',
    outboundDisabled: 'Les pièces jointes sortantes sont désactivées par l’administrateur',
    tooManyAttachments: (max: number) => `❌ Maximum ${max} pièces jointes. Envoyez ou videz d’abord.`,
    retryOrCancel: 'Veuillez renvoyer ou appuyer sur Annuler.',
    clearedPrompt: '🗑 Pièces jointes effacées. Envoyez le texte ou de nouveaux fichiers.',
    emptyBodyAndAttachments: '❌ Corps et pièces jointes vides. Appuyez à nouveau sur Répondre.',
    inboundPhotoLabel: 'Photo Jointe',
    inboundDocLabel: 'Pièce Jointe',
    inboundEmailSubjectLabel: 'E-mail :',
    inboundAlbumHeader: (count: number) => `🖼️ <b>Photos Jointes (${count})</b>`,
    inboundPushReport: (delivered: number, total: number, skipped: number) =>
      `📎 Pièces jointes envoyées : ${delivered}/${total}${skipped > 0 ? ` (${skipped} ignorées pour taille/limite ; copie complète envoyée vers la boîte de secours)` : ''}`,
    archiveTag: '[Pièce jointe]',
  },

  common: {
    kvNotReady: '⚠️ Base KV non prête',
    sessionExpired: '❌ Session expirée',
    contextExpired: '❌ Contexte de l’e-mail expiré ou introuvable',
    sendingEmail: '🚀 Envoi de l’e-mail...',
    resendNotSet: '⚠️ Clé API Resend non configurée',
    aiNotConfigured: '⚠️ Modèle IA ou clé API non configuré',
    btnRetry: '🔁 Réessayer',
    btnRetrySend: '🔁 Renvoyer',
    btnResendCompose: '✉️ Réécrire',
    btnBindResendKey: '🔑 Configurer Resend',
    btnNewEmail: '✉️ Nouvel E-mail',
    btnClearAttachments: '🗑 Vider pièces jointes',
    toastAttachmentsCleared: '🗑 Pièces jointes vidées',
    unknownError: 'Erreur inconnue',
    noSubject: '(Sans objet)',
    noBody: '(Sans contenu)',
    idleTextPrompt: '💡 <b>Info :</b> Aucune session active (expirée ou terminée).\n\nAppuyez ci-dessous ou envoyez <code>/send</code> pour écrire un e-mail :',
    attachmentFailedTitle: '❌ <b>Erreur de pièce jointe</b>',
    defaultForwardTarget: 'Transfert par défaut',
    routeNotFoundToast: '❌ Route introuvable',
  },

  emailActions: {
    btnAiSummary: '🤖 Résumé IA',
    btnAiTranslate: '🌐 Traduire IA',
    btnCopyBody: '📋 Copier texte',
    toastCachedSummary: '⚡ Résumé IA en cache chargé',
    toastSummarizing: '🤖 Génération du résumé IA, patientez...',
    cacheSummaryProvider: 'Résumé IA (Cache)',
    toastCachedTranslation: '⚡ Traduction en cache chargée',
    toastTranslating: '🌐 Traduction par IA en cours...',
    cacheTranslationProvider: 'Traduction IA (Cache)',
    summaryCardTitle: '🤖 <b>【 Résumé Intelligent IA 】</b>',
    summaryCardFooter: (provider: string) => `⚡ <i>Résumés par ${provider}</i>`,
    summaryFailedCard: (error: string, timeoutSec: number, maxChars: string, maxTokens: number) =>
      `❌ <b>【 Échec du résumé IA 】</b>\n━━━━━━━━━━━━━━━━━━\nMotif : <code>${error}</code>\nLimites : <code>${timeoutSec}s / ${maxChars} car. / ${maxTokens} tokens</code>\nRéessayez ou augmentez les limites ci-dessous.`,
    translateCardTitle: '🌐 <b>【 Traduction Complète IA 】</b>',
    translateCardPagedTitle: (page: number, total: number) => `🌐 <b>【 Traduction (${page}/${total}) 】</b>`,
    translateOrigSubject: '📌 <b>Original :</b>',
    translateTransSubject: '✨ <b>Traduit :</b>',
    translateTruncatedNote: '\n\n...(Texte tronqué ; suite envoyée séparément)',
    translateCardFooter: (provider: string) => `⚡ <i>Traduit par ${provider}</i>`,
    translateFailedCard: (error: string, timeoutSec: number, maxChars: string, maxTokens: number) =>
      `❌ <b>【 Échec de la traduction IA 】</b>\n━━━━━━━━━━━━━━━━━━\nMotif : <code>${error}</code>\nLimites : <code>${timeoutSec}s / ${maxChars} car. / ${maxTokens} tokens</code>\nRéessayez ou augmentez les limites ci-dessous.`,
    aiNotConfiguredSummaryCard:
      `⚠️ <b>【 Modèle ou Clé IA Non Configuré 】</b>\n━━━━━━━━━━━━━━━━━━\nImpossible de résumer.\n\n💡 <b>Configuration rapide :</b>\n1. Activez Workers AI gratuit (sans clé)\n2. Ou via <code>/start</code> ➔ <b>🤖 Modèle IA</b> pour ajouter une clé.`,
    aiNotConfiguredTranslateCard:
      `⚠️ <b>【 Modèle ou Clé IA Non Configuré 】</b>\n━━━━━━━━━━━━━━━━━━\nImpossible de traduire.\n\n💡 <b>Configuration rapide :</b>\n1. Activez Workers AI gratuit (sans clé)\n2. Ou via <code>/start</code> ➔ <b>🤖 Modèle IA</b> pour ajouter une clé.`,
    toastCopyReady: '📋 Touchez le bloc de code ci-dessous pour copier !',
    copyTitle: '📋 <b>【 Presse-papiers du message 】</b>',
    copyHint: '💡 <i>Touchez le bloc ci-dessous dans Telegram pour copier tout le texte :</i>',
    copyTruncatedNote: '\n\n... (Tronqué ; touchez Voir Tout pour lire l’intégralité)',
    emptyBodyText: '(Aucun contenu texte)',
    toastDeliveringDoc: '🔒 Envoi du document HTML complet...',
    docCaptionTitle: '📄 <b>【 E-mail Complet (Livraison Sécurisée E2E) 】</b>',
    docCharCount: (count: number) => `📊 <b>Longueur :</b> ~${count} caractères`,
    docSecurityNote: '🔒 <i>Livré directement via Telegram sans exposition publique. Ouvrez-le localement hors ligne.</i>',
    fallbackReaderTitle: '📖 <b>【 Lecteur dans le Chat (Zéro Exposition) 】</b>',
    fallbackReaderNote: '💡 <i>Le lecteur web public est désactivé par sécurité. Utilisez les boutons ci-dessous :</i>',
    btnInChatRead: '📖 Lire dans le chat',
    btnInChatReadPage1: '📖 Lire dans le chat (Page 1)',
    btnExtractPlain: '📋 Extraire texte brut',
    btnSendFullHtml: '📥 Envoyer HTML complet',
    toastLoadingPage: (page: number, total: number) => `📄 Chargement page ${page}/${total}...`,
    pageReaderTitle: (page: number, total: number) => `📖 <b>【 Lecteur · Page ${page}/${total} 】</b>`,
    pageReaderStats: (start: number, end: number, total: number) =>
      `📊 <i>Caractères ${start}–${end} sur ${total} · Zéro exposition publique</i>`,
    btnPrevPage: '⬅️ Préc.',
    btnNextPage: 'Suiv. ➡️',
    webPageTitleSuffix: 'E-mail Complet',
    webPageBanner: '<b>Vue Sécurisée E2E</b> · Zéro Exposition Publique · Sandbox Hors-ligne · Traqueurs bloqués par CSP',
    webPageToLabel: 'À',
    webPageAttachmentsTitle: (count: number) => `📎 Pièces jointes (${count})`,
    webPageFooter: 'cf-mail2tg-aibot · Vue Sécurisée E2E · Livraison directe Telegram',
    webPageCopyBtn: 'Copier tout le texte',
    webPageCopiedBtn: 'Copié ✓',
  },

  aiMenu: {
    title: '🤖 <b>【 Moteur de Tri IA 】</b>',
    labelProvider: 'Fournisseur',
    labelModel: 'Modèle actif',
    labelKeyStatus: 'Statut clé',
    labelLimits: 'Limites',
    labelFeatures: 'Points forts',
    keyReady: '🟢 Configurée',
    keyFree: '🟢 Gratuit (Sans clé)',
    keyUnbound: '⚪ Non définie',
    limitsSummary: (sec: number, chars: string, tokens: string) => `${sec}s · ${chars} car. · ${tokens} tokens`,
    menuTip: '💡 <i>Touchez un fournisseur pour basculer, ou réglez modèles et limites :</i>',
    toastSwitchedProvider: (name: string) => `Basculé vers ${name}`,
    providerSwitchedSuccess: '✅ <b>Fournisseur modifié avec succès !</b>',
    modelMenuTip: '<i>💡 Touchez un modèle recommandé pour basculer :</i>',
    toastSwitchedModel: (model: string) => `Modèle réglé sur ${model}`,
    modelUpdated: (model: string) => `✅ <b>Modèle mis à jour :</b> <code>${model}</code>`,
    modelMenuMoreTip: '<i>💡 Sélectionnez un autre modèle si besoin :</i>',
    setAiKeyPrompt: (provider: string) =>
      `🔑 <b>【 Définir la Clé API 】</b>\n━━━━━━━━━━━━━━━━━━\nFournisseur actuel : <b>${provider}</b>\n\nRépondez avec votre clé API (ex. <code>sk-...</code>) :\n<i>(Note : Workers AI est gratuit sans clé)</i>`,
    toastKeyCleared: 'Clé API personnalisée effacée',
    keyClearedNote: '✅ <b>Clé personnalisée effacée ; paramètres par défaut restaurés.</b>',
    keyEmptyError: '❌ La clé ne peut pas être vide. Envoyez une clé valide :',
    keySavedSuccess: (masked: string) =>
      `✅ <b>Clé API IA enregistrée !</b>\n━━━━━━━━━━━━━━━━━━\nSauvegardée dans KV. Aperçu : <code>${masked}</code>\nActive immédiatement.`,
    providerFreeReady: '• Statut : 🟢 Mode edge gratuit prêt (Sans clé)',
    providerReplyTip: '💡 <i>Répondez par un chiffre <b>1~9</b> pour changer ou /cancel pour quitter.</i>',
    providerActiveMark: ' ✓ [Actif]',
    modelRecommendedMark: ' ⭐ [Recommandé]',
    modelEmptyList: '(Aucun préréglage ; saisissez le nom du modèle)',
    modelReplyTip: (count: number) => `💡 <i>Répondez avec <b>1~${count}</b> ou un ID de modèle, ou /cancel.</i>`,
    limitsTitle: '⚙️ <b>【 Limites de Délai & Contexte IA 】</b>',
    limitsTimeoutLabel: 'Délai (Timeout)',
    limitsContextLabel: 'Longueur max contexte',
    limitsTokensLabel: 'Tokens max sortie',
    limitsSourceCustom: 'Personnalisé',
    limitsSourceEnv: 'Env',
    limitsSourceDefault: 'Défaut',
    limitsSecUnit: (sec: number) => `${sec}s`,
    limitsCharUnit: (chars: string) => `${chars} car.`,
    limitsTip: '💡 <i>Limites généreuses actives (120s / 50k car. / 8 192 tokens). Ajustez ou passez au maximum :</i>',
    btnTimeout: '⏱️ Délai',
    btnContext: '📏 Contexte',
    btnTokens: '📤 Tokens sortie',
    btnMaxMode: '🚀 Mode Max',
    btnResetDefault: '🔄 Réinitialiser',
    btnBackLimits: '🔙 Retour Limites',
    timeoutSubTitle: '⏱️ <b>【 Régler le Délai IA 】</b>',
    contextSubTitle: '📏 <b>【 Régler la Longueur de Contexte IA 】</b>',
    tokensSubTitle: '📤 <b>【 Régler les Tokens Max de Sortie 】</b>',
    currentValLabel: 'Valeur actuelle',
    presetOrCustomTip: '💡 <i>Choisissez un préréglage ou touchez Personnalisé :</i>',
    btnCustomTimeout: '✏️ Secondes (10~600s)',
    btnCustomContext: '✏️ Caractères (1k~500k)',
    btnCustomTokens: '✏️ Tokens (512~65536)',
    presetTimeoutLabel: (sec: number, isDefault?: boolean, mins?: number) =>
      `${sec}s${isDefault ? ' (Défaut)' : mins ? ` (${mins}m)` : ''}`,
    presetContextLabel: (chars: string, isDefault?: boolean) =>
      `${chars} car.${isDefault ? ' (Défaut)' : ''}`,
    presetTokenLabel: (tokens: string, isDefault?: boolean) =>
      isDefault ? `${tokens} (Défaut)` : `${tokens} tokens`,
    toastSetTimeout: (sec: number) => `Délai réglé sur ${sec}s`,
    toastSetContext: (chars: string) => `Contexte réglé sur ${chars} car.`,
    toastSetTokens: (tokens: string) => `Sortie réglée sur ${tokens} tokens`,
    toastMaxMode: '🚀 Mode Max activé',
    toastResetDefaults: '🔄 Limites par défaut restaurées',
    noticeLimitsUpdated: '✅ <b>Limites IA mises à jour et actives !</b>',
    noticeMaxMode: '🚀 <b>Mode Max activé (300s / 200k car. / 32 768 tokens) !</b>',
    noticeResetDefaults: '🔄 <b>Limites par défaut restaurées (120s / 50k car. / 8 192 tokens) !</b>',
    noticeCustomSaved: '✅ <b>Limite personnalisée enregistrée !</b>',
    customTimeoutPrompt: '⏱️ <b>【 Délai IA Personnalisé 】</b>\n━━━━━━━━━━━━━━━━━━\nSaisissez les secondes (<code>10</code> ~ <code>600</code>, ex. <code>180</code>) :',
    customContextPrompt: '📏 <b>【 Contexte Max Personnalisé 】</b>\n━━━━━━━━━━━━━━━━━━\nSaisissez les caractères max (<code>1000</code> ~ <code>500000</code>, ex. <code>100000</code>) :',
    customTokensPrompt: '📤 <b>【 Tokens Max Personnalisés 】</b>\n━━━━━━━━━━━━━━━━━━\nSaisissez les tokens max (<code>512</code> ~ <code>65536</code>, ex. <code>16384</code>) :',
    customTimeoutError: (minSec: number, maxSec: number) => `❌ Invalide. Saisissez des secondes entre <code>${minSec}</code> et <code>${maxSec}</code> :`,
    customContextError: (min: number, max: number) => `❌ Invalide. Saisissez des caractères entre <code>${min}</code> et <code>${max}</code> :`,
    customTokensError: (min: number, max: number) => `❌ Invalide. Saisissez des tokens entre <code>${min}</code> et <code>${max}</code> :`,
  },

  exportPanel: {
    title: '📦 <b>【 Archive Sécurisée & Export de Données 】</b>',
    securityNotReadyBanner:
      '🛑 <b>Verrouillage de sécurité :</b> <code>TELEGRAM_WEBHOOK_SECRET</code> est manquant. Export bloqué.',
    dbNotReadyBanner: '⚠️ <b>D1 non liée :</b> Cloudflare D1 (<code>env.DB</code>) n’est pas configurée.',
    dbMigrateHint: '💡 Configurez <code>d1_databases</code> dans <code>wrangler.jsonc</code> et appliquez les migrations.',
    labelPartition: 'Partition',
    labelTime: 'Période',
    labelDirection: 'Direction',
    labelRoutes: 'Routes',
    labelIntents: 'Catégories',
    labelAttributes: 'Attributs',
    labelSender: 'Expéditeur/Domaine',
    labelKeyword: 'Mot-clé',
    labelFormat: 'Format',
    labelScope: 'Contenu',
    matchedSummary: (count: string, size: string) => `📊 <b>Correspondances :</b> <b>${count}</b> e-mails <i>(env. ${size})</i>`,
    securityFooter: '🔒 <i>Zéro exposition publique : envoi direct par chat privé chiffré, découpage auto à 15 Mo.</i>',
    timeAll: 'Tout',
    timeToday: 'Aujourd’hui',
    time7d: '7 jours',
    time30d: '30 jours',
    time90d: '90 jours',
    dirInbound: 'Entrants seuls',
    dirOutbound: 'Sortants seuls',
    dirAll: 'Tous (Entr. + Sort.)',
    allRoutes: 'Toutes les routes',
    allIntents: 'Toutes',
    mktExclude: 'Sans Pub',
    mktOnly: 'Pub seule',
    mktAll: 'Tous',
    authVerified: 'SPF+DKIM OK',
    authUnverified: 'Non vérifié',
    authAll: 'Tous',
    fwdForwarded: 'Transféré',
    fwdFailed: 'Échoué',
    fwdNone: 'Non transféré',
    fwdAll: 'Tous',
    unlimited: 'Tous',
    none: 'Aucun',
    scopeMetadata: 'Métadonnées seules (En-têtes + Résumé IA)',
    scopeFull: 'Contenu complet (Corps + Résumé IA)',
    formatAllLabel: 'Les 3 formats',
    badgeItems: (count: number) => `${count} sél.`,
    badgeAll: 'Tous',
    badgeSet: 'Défini',
    badgeMetadata: 'Métadonnées',
    badgeFull: 'Complet',
    btnTime: (label: string) => `📅 Période : ${label}`,
    btnRoute: (badge: string) => `🔀 Route : ${badge}`,
    btnIntent: (badge: string) => `🏷️ Catégorie : ${badge}`,
    btnAttr: '🛡️ Attrib. / Dir.',
    btnSender: (badge: string) => `👤 Expéditeur : ${badge}`,
    btnKeyword: (badge: string) => `🔍 Mot-clé : ${badge}`,
    btnFormat: (label: string) => `📄 Format : ${label}`,
    btnScope: (badge: string) => `📐 Contenu : ${badge}`,
    btnRunFiltered: (count: number) => `🚀 Exporter sélection (${count})`,
    btnAllConfirm: '⚡ Tout exporter',
    btnReset: '🔄 Réinitialiser',
    btnBackPanel: '🔙 Retour au panneau',
    btnTimeAll: '♾️ Toute la période',
    btnTimeToday: '📆 Aujourd’hui (UTC)',
    btnTime7d: '🕒 7 derniers jours',
    btnTime30d: '🗓️ 30 derniers jours',
    btnTime90d: '📚 90 derniers jours',
    btnTimeCustom: '✏️ Plage personnalisée',
    btnManualRoute: '✏️ Saisir route/e-mail',
    btnClearRoute: '🧹 Vider routes',
    btnClearIntent: '🧹 Vider catégories',
    attrMktExclude: '🚫 Sans Pub',
    attrMktOnly: '📢 Pub seule',
    attrMktAll: '♾️ Pub : Tous',
    attrAuthVerified: '🛡️ SPF+DKIM OK seuls',
    attrAuthUnverified: '⚠️ Non vérifiés seuls',
    attrAuthAll: '♾️ Auth : Tous',
    attrFwdForwarded: '✅ Transférés seuls',
    attrFwdFailed: '❌ Échoués seuls',
    attrFwdNone: '⚪ Non transférés',
    attrFwdAll: '♾️ Transfert : Tous',
    attrDirInbound: '📥 Entrants seuls',
    attrDirOutbound: '📤 Sortants seuls',
    attrDirAll: '♾️ Direction : Tous',
    btnFmtAll: '📦 Les 3 formats',
    btnAllCsv: '📊 Tout CSV',
    btnAllJson: '🧬 Tout JSON',
    btnAllMd: '📝 Tout Markdown',
    btnAllThree: '📦 Tout (3 formats)',
    btnCancelBack: '❌ Annuler',
    btnResumeExport: '▶️ Reprendre l’export',
    btnReturnPanel: '📦 Retour au panneau',
    btnCancelInput: '❌ Annuler saisie',
    errDateFormat: 'Format invalide. Utilisez <code>YYYY-MM-DD</code> ou <code>YYYY-MM-DD ~ YYYY-MM-DD</code>.',
    errCalendarDate: 'Date de calendrier invalide.',
    errDateOrder: 'La date de début doit précéder la date de fin.',
    errSecurityBlocked: '🛑 <b>Export bloqué :</b> <code>TELEGRAM_WEBHOOK_SECRET</code> manquant.',
    errDbNotReady: '⚠️ <b>Export impossible :</b> Cloudflare D1 (<code>env.DB</code>) non liée.',
    errLocked: (sec: number) => `⏳ Un autre export est en cours. Réessayez dans ~${sec}s.`,
    errCooldown: (sec: number) => `🕒 Export en pause. Réessayez dans ${sec}s.`,
    docTitle: (part: number) => `📦 <b>Export Sécurisé</b> (Partie ${part})`,
    docMeta: (fmt: string, count: number, size: string) => `• Format : <code>${fmt}</code> | E-mails : <b>${count}</b> | Taille : <code>${size}</code>`,
    docFilter: (summary: string) => `• Filtre : <i>${summary}</i>`,
    emptyMatched: '📭 <b>Aucun e-mail correspondant.</b> Ajustez les filtres.',
    receiptTitle: (icon: string) => `${icon} <b>【 Reçu d’Audit d’Export 】</b>`,
    receiptCount: (count: number) => `• <b>E-mails exportés :</b> <b>${count}</b>`,
    receiptFiles: (files: number, parts: number) => `• <b>Fichiers générés :</b> <code>${files}</code> (${parts} partie(s))`,
    receiptFilter: (summary: string) => `• <b>Filtres :</b> <i>${summary}</i>`,
    receiptElapsed: (ms: number) => `• <b>Durée :</b> <code>${ms} ms</code>`,
    receiptWarn: (failures: number) => `• <b>⚠️ Alerte :</b> <code>${failures}</code> partie(s) ont échoué lors de l’envoi Telegram.`,
    receiptSafe: '• <b>Sécurité :</b> <i>Tout envoyé par chat privé sans exposition publique.</i>',
    receiptResumeTip: '⏭️ <i>Limite de lot atteinte. Appuyez ci-dessous pour continuer.</i>',
    quickUsageHint: '💡 <b>Export rapide :</b> <code>/export [all|today|7d|30d|90d] [csv|json|md|all]</code>\nExemple : <code>/export 7d json</code> ou via le panneau :',
    quickStarting: (timeArg: string, fmtArg: string) => `⏳ Préparation de l’export (<code>${timeArg} / ${fmtArg}</code>)...`,
    toastSecurityLocked: '🛑 Webhook Secret manquant ; export bloqué',
    toastReset: 'Filtres réinitialisés',
    toastScopeMetadata: 'Passé en mode Métadonnées seules',
    toastScopeFull: 'Passé en mode Contenu complet',
    subMenuTimePrompt: '📅 <b>【 Choisir la Période d’Export 】</b>\n━━━━━━━━━━━━━━━━━━\nChoisissez une période ou une plage UTC :',
    toastInvalidTime: 'Période invalide',
    toastTimeUpdated: 'Période mise à jour',
    subMenuRoutePrompt: '🔀 <b>【 Filtrer par Route / Destinataire 】</b>\n━━━━━━━━━━━━━━━━━━\nTouchez les préfixes ou saisissez un e-mail :',
    toastRouteCleared: 'Filtre de route vidé',
    subMenuIntentPrompt: '🏷️ <b>【 Filtrer par Catégorie IA 】</b>\n━━━━━━━━━━━━━━━━━━\nChoisissez les catégories (aucune = toutes) :',
    toastInvalidIntent: 'Catégorie invalide',
    toastIntentCleared: 'Catégories vidées',
    subMenuAttrPrompt: '🛡️ <b>【 Attributs, Auth et Direction 】</b>\n━━━━━━━━━━━━━━━━━━\nTouchez les boutons pour basculer chaque filtre :',
    subMenuFmtPrompt: '📄 <b>【 Choisir le Format d’Export 】</b>\n━━━━━━━━━━━━━━━━━━\nCSV / JSON / Markdown séparés ou les 3 ensemble :',
    toastInvalidFmt: 'Format invalide',
    toastFmtSelected: (fmt: string) => `Format choisi : ${fmt}`,
    toastKvSessionNeeded: '⚠️ Session KV requise',
    inputPromptDate: '📅 <b>【 Saisir la Plage UTC 】</b>\n━━━━━━━━━━━━━━━━━━\nExemple :\n• <code>2026-11-01 ~ 2026-12-09</code>\n• <code>2026-12-01</code> <i>(un jour)</i>\n<code>clear</code> pour vider, <code>/cancel</code> pour annuler.',
    inputPromptSender: '👤 <b>【 Saisir Expéditeur / Domaine 】</b>\n━━━━━━━━━━━━━━━━━━\nE-mail, domaine ou <code>@domaine</code> (séparés par virgule) :\n• <code>@github.com</code>\n<code>clear</code> pour vider, <code>/cancel</code> pour annuler.',
    inputPromptKeyword: '🔍 <b>【 Saisir Mot-Clé 】</b>\n━━━━━━━━━━━━━━━━━━\nMot-clé à chercher dans objet, corps ou résumé :\n<code>clear</code> pour vider, <code>/cancel</code> pour annuler.',
    inputPromptRoute: '🔀 <b>【 Saisir Préfixe ou E-mail 】</b>\n━━━━━━━━━━━━━━━━━━\nSéparez par des virgules :\n• <code>support, billing</code>\n<code>clear</code> pour vider, <code>/cancel</code> pour annuler.',
    allConfirmPrompt: (count: string, size: string) =>
      `⚡ <b>【 Confirmer l’Export Complet 】</b>\n━━━━━━━━━━━━━━━━━━\nExportera <b>tous les e-mails archivés</b> (<b>${count}</b>, ~<code>${size}</code>).\n\nChoisissez le format :`,
    toastStartingAll: '⚡ Démarrage de l’export complet...',
    toastStartingRun: '🚀 Requête et création en cours...',
    toastKvUnavailable: '⚠️ KV indisponible',
    toastResumeExpired: '❌ Curseur expiré. Relancez un export',
    toastResuming: '▶️ Reprise de l’export...',
    toastResumeReadError: '❌ Erreur de lecture du curseur',
  },

  sources: {
    kvOverride: '(Remplacement KV)',
    envDefault: '(Valeur par défaut Env)',
  },
};
