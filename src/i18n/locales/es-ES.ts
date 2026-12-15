import type { TranslationDict } from '../types';

export const esES: TranslationDict = {
  langCode: 'es-ES',
  langName: 'Español',
  flag: '🇪🇸',

  commandDesc: {
    start: '🚀 Resumen',
    menu: '🎛️ Panel',
    settings: '🎛️ Panel',
    send: '✉️ Redactar',
    recent: '📬 Correos recientes e índice',
    status: '📊 Estado',
    config: '📊 Estado',
    guide: '📖 Guía',
    setup: '⚡ Asistente',
    lang: '🌐 Idioma',
    provider: '🤖 Proveedor IA',
    model: '🧠 Modelo IA',
    routes: '📂 Rutas',
    keywords: '🚫 Antispam',
    addkeywords: '➕ Añadir Palabras',
    resetkeywords: '🔄 Reset Palabras',
    add: '➕ Añadir Ruta',
    del: '➖ Eliminar Ruta',
    setkey: '🔑 Definir Clave',
    resetkey: '🔄 Reset Clave',
    cancel: '❌ Cancelar',
    export: '📦 Exportar',
    help: '❓ Ayuda',
  },

  dashboard: {
    title: '🎛️ <b>Panel de Control</b>',
    desc: 'Gestiona modelos IA, rutas, antispam y ajustes:',
    btnAi: '🤖 Modelos IA',
    btnRoutes: '📂 Enrutamiento',
    btnKeywords: '🚫 Filtro Spam',
    btnForward: '📬 Reenvío',
    btnLang: '🌐 Idioma / Language',
    btnRefresh: '🔄 Actualizar',
    btnBackMain: '🔙 Menú Principal',
    btnBackAi: '🔙 Volver a IA',
    btnBackRoutes: '🔙 Volver a Rutas',
    btnManageModels: '🎯 Cambiar Modelo',
    btnAiLimits: '⚙️ Límites y Tiempo IA',
    btnSetKey: '🔑 Configurar API Key',
    btnSetAiKey: '🔑 Vincular API Key',
    btnResetAiKey: '🔄 Borrar API Key',
    btnAddRoute: '➕ Añadir Regla',
    btnTags: '🏷️ Gestión de Etiquetas',
    btnAddKw: '➕ Añadir palabras',
    btnSetForward: '📬 Cambiar buzón',
    btnResetForward: '🗑️ Eliminar buzón',
    btnSetup: '⚡ Asistente de config.',
    btnExport: '📦 Exportar datos',
    btnInbox: '📬 Recientes',
    btnNewEmail: '✉️ Redactar correo',
    btnMoreSettings: '⚙️ Más Ajustes',
    moreSettingsTitle: '⚙️ <b>Más Ajustes</b>',
    moreSettingsDesc: 'Gestiona IA, reenvío, idioma y barra rápida:',
    btnKeyboardOn: '⌨️ Barra Rápida: ON',
    btnKeyboardOff: '⌨️ Barra Rápida: OFF',
    toastKeyboardShown: '✅ Barra rápida activada',
    toastKeyboardHidden: '✅ Barra rápida ocultada',
    btnSendMode: '📤 Modo de envío',
    sendModeTitle: '📤 <b>[ Modo de confirmación de envío ]</b>',
    sendModeDesc: (currentLabel: string, reminderSec: number, countdownSec: number) =>
      `Modo actual: <b>${currentLabel}</b>\n\n• <b>Confirmación manual (predeterminado)</b>: Muestra la tarjeta de confirmación y envía un recordatorio tras <code>${reminderSec}</code>s sin confirmar.\n• <b>Envío automático con cuenta atrás</b>: Mantiene la misma tarjeta y botones, enviando automáticamente tras <code>${countdownSec}</code>s (puedes enviar ya, pausar o cancelar).`,
    sendModeManualLabel: (reminderSec: number) => `🖐️ Manual (recordatorio ${reminderSec}s)`,
    sendModeAutoLabel: (countdownSec: number) => `⏳ Cuenta atrás (${countdownSec}s)`,
    btnSendModeManual: '🖐️ Confirmación manual (predeterminado)',
    btnSendModeAuto: (countdownSec: number) => `⏳ Cuenta atrás automática (${countdownSec}s)`,
    btnBackMore: '⬅️ Volver a Más ajustes',
    toastSendModeManual: (reminderSec: number) => `✅ Modo manual activado (recordatorio ${reminderSec}s)`,
    toastSendModeAuto: (countdownSec: number) => `✅ Envío automático activado (${countdownSec}s)`,
    btnCancel: '❌ Cancelar',
    routesTitle: '📂 <b>【 Reglas de Enrutamiento 】</b>',
    routesSelectTagPrompt: 'Seleccione una <b>etiqueta de categoría</b> para la nueva regla (toque el botón):',
    routesInputPrefixPrompt: (tag: string) =>
      `Categoría seleccionada: <b>【${tag}】</b>\n\n` +
      `Por favor responda con el <b>prefijo de correo</b> a vincular (ej. <code>vip</code> o <code>support</code>):\n` +
      `<i>(💡 Para especificar un destino de reenvío: prefijo correo, ej: vip user@example.com)</i>`,
    routesAddSuccess: (prefix: string, tag: string, forward: string) =>
      `✅ <b>¡Regla de enrutamiento añadida con éxito!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Prefijo: <code>${prefix}</code>\n` +
      `• Etiqueta: <b>${tag}</b>\n` +
      `• Destino: <code>${forward}</code>`,
    routesDeletedSuccess: (prefix: string) => `✅ ¡Regla para el prefijo <code>${prefix}</code> eliminada con éxito!`,
    routesCustomHeader: '<b>Reglas personalizadas (Prioridad):</b>',
    routesBaselineHeader: '<b>Base predeterminada del sistema:</b>',
    routesBaselineLines: [
      '• <code>support/help/service</code> ➜ <b>Soporte</b>',
      '• <code>sales/billing/business</code> ➜ <b>Negocios</b>',
      '• <code>admin/me/i/hi/blog</code> ➜ <b>Personal</b>',
      '• <code>product/feedback/app</code> ➜ <b>Producto</b>',
      '• <i>Otros prefijos</i> ➜ <b>General</b>',
    ],
    routesTip: '<i>💡 Pulsa 【➕ Añadir Ruta】 o 【🗑️ Eliminar】 abajo para gestionar reglas:</i>',
    routesDefaultTarget: 'Destino por defecto',
    routesAddStep1Title: '➕ <b>【 Nueva Ruta (1/2) · Elegir Etiqueta 】</b>',
    routesAddStep2Title: '➕ <b>【 Nueva Ruta (2/2) · Prefijo 】</b>',
    routesTagSelectedToast: (tag: string) => `Etiqueta elegida: ${tag}`,
    tagsTitle: '🏷️ <b>【 Etiquetas de Categoría 】</b>',
    tagsPrompt: 'Gestione sus etiquetas de negocio personalizadas. Podrá usarlas al añadir reglas de enrutamiento:',
    tagsEmpty: 'Sin etiquetas personalizadas. Se usan las categorías predeterminadas (Personal, Soporte, Negocios, Producto, General).',
    tagsDefaultBaseline: '• <b>Base del sistema:</b> <code>Personal</code> · <code>Soporte</code> · <code>Negocios</code> · <code>Producto</code> · <code>General</code>',
    tagsTip: '<i>💡 Pulsa 【➕ Nueva Etiqueta】 para añadir o 【🗑️ Eliminar】 abajo para quitar:</i>',
    tagsAddSuccess: (tag: string) => `✅ ¡Etiqueta personalizada añadida: <b>【${tag}】</b>!`,
    tagsDeleteSuccess: (tag: string) => `✅ ¡Etiqueta eliminada: <b>【${tag}】</b>!`,
    tagsDeleteToast: (tag: string) => `Etiqueta eliminada: ${tag}`,
    tagsAddPrompt:
      '🏷️ <b>【 Añadir Nueva Etiqueta 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'Responda con el nombre de la nueva etiqueta (ej: <code>Finanzas</code>, <code>Monitoreo</code>, máx 10 letras):',
    tagsInvalid: '❌ Nombre de etiqueta inválido o duplicado (1-10 caracteres sin espacios).',
    btnAddCustomTag: '➕ Etiqueta Personalizada',
    btnAddNewTag: '➕ Nueva Etiqueta',
    btnDeleteItem: (label: string) => `🗑️ Eliminar ${label}`,
    kwTitle: '🚫 <b>【 Filtro de Palabras Spam 】</b>',
    kwPreviewHeader: '<b>Vista previa (primeras 15):</b>',
    kwAddTip: '<i>💡 Envía <code>/addkw palabra1 palabra2</code> para añadir o pulsa abajo para restablecer:</i>',
    kwFullViewTitle: (count: number) => `📋 <b>【 Lista completa de filtro (${count} en total) 】</b>`,
    kwResetToast: 'Palabras clave restablecidas',
    kwResetSuccess: '✅ <b>¡Palabras clave restablecidas a los valores por defecto!</b>',
    kwAddPrompt: '🚫 <b>【 Añadir Palabras Spam 】</b>\n━━━━━━━━━━━━━━━━━━\nResponde con las palabras a añadir (una por línea o separadas por coma/espacio):',
    btnViewAllKw: '📋 Ver todas las palabras',
    btnResetDefaultKw: '🔄 Restablecer por defecto',
    fwdTitle: '📬 <b>【 Configuración de Reenvío y Copia 】</b>',
    fwdTargetLabel: 'Destino de respaldo',
    fwdPureTg: '⚪ Modo solo TG (Sin configurar)',
    fwdAliasLabel: 'Alias de Gmail (+tag)',
    fwdAliasOn: '🟢 Activado',
    fwdAliasOff: '⚪ Desactivado',
    fwdTip: '<i>💡 Para cambiar el correo de reenvío envía <code>/setkey forward &lt;email&gt;</code>; pulsa abajo para alias de Gmail:</i>',
    btnToggleAliasOn: '🔄 Activar alias Gmail (+tag)',
    btnToggleAliasOff: '🔄 Desactivar alias Gmail (+tag)',
    fwdAliasOnToast: 'Alias de Gmail (+tag) activado',
    fwdAliasOffToast: 'Alias de Gmail desactivado',
    fwdSetPrompt: '📬 <b>【 Actualizar Correo de Respaldo 】</b>\n━━━━━━━━━━━━━━━━━━\nResponde con tu dirección destino (ej: <code>yourname@gmail.com</code>):\n<i>(⚠️ Asegúrate de verificarla en Cloudflare Email Routing)</i>',
    fwdSetSuccess: (email: string) => `✅ <b>¡Correo de respaldo actualizado!</b>\n━━━━━━━━━━━━━━━━━━\nDestino: <code>${email}</code>\nLos correos entrantes se reenviarán aquí automáticamente.`,
    fwdResetToast: 'Correo de respaldo borrado; modo solo TG activo',
    fwdResetDone: '✅ <b>¡Correo de respaldo personalizado eliminado!</b>',
    toastUpdated: '¡Configuración actualizada!',
    toastCancelled: 'Operación cancelada',
    statusEngineLabel: 'Motor de IA',
    statusKeyLabel: 'Clave API',
    statusKeyReady: '🟢 Lista',
    statusKeyNone: '⚪ No configurada',
    statusForwardLabel: 'Respaldo',
    statusForwardNone: '⚪ No configurado (Solo TG)',
    statusAliasLabel: 'Alias de Gmail',
    statusAliasOn: '🟢 Activo (+tag)',
    statusAliasOff: '⚪ Desactivado',
    statusRulesLabel: 'Reglas propias',
    statusRulesUnit: 'regla(s)',
    statusKeywordsLabel: 'Palabras spam',
    statusKeywordsUnit: 'término(s)',
    statusLangLabel: 'Idioma',
    tipTapButtons: 'Pulsa abajo para abrir',
  },

  replyKeyboard: {
    send: '✉️ Redactar',
    recent: '📬 Recientes',
    menu: '🎛️ Panel',
    status: '📊 Estado',
    routes: '📂 Rutas',
    more: '⚙️ Más Ajustes',
  },

  providerCommand: {
    title: '🏢 <b>【 Seleccionar Proveedor IA 】</b>',
    current: (provider: string, model: string) => `Proveedor Actual: <b>${provider}</b> (Modelo: <code>${model}</code>)`,
    prompt: 'Responda con el número correspondiente (válido por 5 minutos):',
    success: (provider: string, model: string, note: string) =>
      `✅ <b>¡Proveedor de IA Cambiado con Éxito!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Proveedor Activo: <b>${provider}</b>\n` +
      `• Modelo en Ejecución: <code>${model}</code>\n` +
      `${note}`,
    invalidOption: '❌ Selección inválida. Introduzca un número entre 1 y 9. Envíe /cancel para salir.',
    kvError: '❌ No se puede guardar la configuración: enlace MAIL_ROUTES_KV no encontrado.',
    tipSetKey: '💡 Consejo: Si este proveedor requiere API Key, envíe <code>/setkey ai &lt;su-clave&gt;</code>. Para cambiar modelo, use <code>/model</code>.',
  },

  modelCommand: {
    title: (provider: string) => `🧠 <b>【 Seleccionar Modelo ${provider} 】</b>`,
    current: (model: string) => `Modelo Actual: <code>${model}</code>`,
    prompt: 'Responda con un número o escriba el nombre del modelo personalizado (válido por 5 minutos):',
    success: (model: string) =>
      `✅ <b>¡Modelo Actualizado con Éxito!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Modelo Activo: <code>${model}</code>`,
    invalidOption: '❌ Opción inválida. Envíe /cancel para salir.',
    kvError: '❌ No se puede guardar la configuración: enlace MAIL_ROUTES_KV no encontrado.',
  },

  langCommand: {
    selectPrompt:
      '🌐 <b>【 Configuración de Idioma / Language Settings 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'Seleccione su idioma preferido para notificaciones y comandos en Telegram:\n' +
      'Please select your preferred language for notifications and commands:',
    currentLang: (name: string) => `\n📌 Idioma activo actualmente: <b>${name}</b>`,
    successAlert: (name: string) => `¡Idioma cambiado exitosamente a ${name}!`,
    successCard: (name: string) =>
      `✅ <b>¡Preferencia de idioma actualizada!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `El idioma del sistema ahora es: <b>${name}</b>\n` +
      `Las futuras tarjetas de correo entrante, alertas de seguridad y paneles de comandos se mostrarán en este idioma.\n\n` +
      `💡 <i>Envía /help para explorar todos los comandos en el idioma seleccionado.</i>`,
    invalidArg:
      '❌ <b>¡Código de idioma no válido!</b>\n' +
      'Idiomas disponibles: <code>zh-CN</code> (简体中文), <code>en-US</code> (English), <code>zh-TW</code> (繁體中文), <code>ja-JP</code> (日本語), <code>ko-KR</code> (한국어), <code>pt-BR</code> (Português), <code>ru-RU</code> (Русский), <code>es-ES</code> (Español), <code>fr-FR</code> (Français), <code>de-DE</code> (Deutsch)\n' +
      'Ejemplo: <code>/lang es</code> o envía <code>/lang</code> para abrir el menú interactivo.',
  },

  startCommand: {
    title: '👋 <b>Pasarela cf-mail2tg-aibot</b>',
    subtitle: 'Enrutamiento de correo y clasificación IA listos.',
    statusSectionTitle: '📊 <b>Estado:</b>',
    statusRunningLabel: 'Estado',
    statusRunningValue: 'En línea',
    statusEngineLabel: 'Motor de IA',
    statusForwardLabel: 'Reenvío',
    statusNoForward: 'No configurado (Solo TG)',
    statusAliasOn: 'Alias Gmail activos',
    statusAliasOff: 'Reenvío directo',
    statusDefenseLabel: 'Seguridad',
    statusDefenseValue: 'Sin adjuntos (550) · Límite 5MB',
    guideTip: 'Pulsa abajo para abrir el Panel o la Guía.',
    btnOpenMenu: '🎛️ Panel',
    btnGuide: '📖 Guía de uso',
  },

  usageGuide: {
    title: '📖 <b>【 Guía de Uso cf-mail2tg-aibot 】</b>',
    subtitle: 'Funciones básicas e instrucciones de configuración:',
    principlesTitle: '⚙️ <b>1. Flujo de Trabajo</b>',
    principlesContent:
      '• <b>Recepción</b>: Los correos al dominio son filtrados y estructurados mediante el script Worker.\n' +
      '• <b>Protección Básica</b>: Rechazo de correos &gt; 5MB y adjuntos de riesgo para frenar el spam.\n' +
      '• <b>Entrega Dual</b>: Envío del texto limpio y códigos a Telegram con reenvío paralelo a su buzón de respaldo.',
    tagsTitle: '🏷️ <b>2. Clasificación y Códigos OTP</b>',
    tagsContent:
      '• <b>Tipos de Correo</b>: <code>Verificación</code> · <code>Marketing</code> · <code>Seguridad</code> · <code>Facturas</code> · <code>Directo</code> · <code>Avisos</code>\n' +
      '• <b>Extracción de Códigos</b>: Identificación de códigos de registro y acceso fijados arriba para copiar al toque.\n' +
      '• <b>Autenticación</b>: Comprobación de registros SPF / DKIM / DMARC para validar el remitente.',
    antiSpamTitle: '🛡️ <b>3. Filtrado de Spam y Entrega Silenciosa</b>',
    antiSpamContent:
      '• <b>Filtrado por Reglas</b>: Correos con cabecera de baja (RFC 8058) o palabras clave pasan a Marketing.\n' +
      '• <b>Notificación Silenciosa</b>: El marketing no genera sonido y omite la llamada a la IA para ahorrar cuota.\n' +
      '• <b>Diccionario</b>: Ajustado al idioma configurado y ampliable con <code>/addkeywords</code>.',
    routesTitle: '📂 <b>4. Enrutamiento por Prefijo y Alias</b>',
    routesContent:
      '• <b>Prefijos</b>: Clasifica por prefijo (ej: <code>support@</code> ➜ Soporte, <code>admin@</code> ➜ Personal).\n' +
      '• <b>Alias de Correo</b>: Añade <code>+tag</code> al reenviar para facilitar filtros y carpetas en su buzón personal.',
    commandsTitle: '⚡ <b>5. Lista de Comandos</b>',
    commandsContent:
      '• <code>/start</code> - 🚀 Resumen\n' +
      '• <code>/menu</code> - 🎛️ Panel\n' +
      '• <code>/send</code> - ✉️ Redactar\n' +
      '• <code>/status</code> - 📊 Estado\n' +
      '• <code>/routes</code> - 📂 Rutas\n' +
      '• <code>/keywords</code> - 🚫 Antispam\n' +
      '• <code>/export</code> - 📦 Exportar\n' +
      '• <code>/lang</code> - 🌐 Idioma',
    footerTip: 'La mayoría de las acciones se realizan pulsando los botones inferiores.',
    btnBackStart: '🔙 Volver al Resumen',
    btnBackDashboard: '🎛️ Panel',
    btnViewDocs: '🌐 Ver Documentación Completa en GitHub',
    hubTitle: '📖 <b>Guía de Uso</b>',
    hubSubtitle: 'Elige una categoría o inicia el tutorial paso a paso para enviar tu primer correo:',
    btnTour: '🎮 Tutorial',
    btnCatRead: '📬 Leer correos',
    btnCatSend: '✉️ Enviar y responder',
    btnCatRoutes: '📂 Rutas y reenvío',
    btnCatSpam: '🚫 Spam y lista blanca',
    btnCatAi: '🤖 IA y herramientas',
    btnCatAll: '📋 Resumen completo',
    btnBackGuide: '🔙 Volver a la guía',
    btnPrevStep: '⬅️ Anterior',
    btnNextStep: 'Siguiente ➡️',
    btnTrySend: '✉️ Escribir primer correo',
    catRead:
      '📬 <b>Leer correos</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Recepción automática</b>: Los correos a tu dominio llegan directo aquí.\n' +
      '• <b>Códigos OTP</b>: Aparecen arriba del todo; toca para copiar.\n' +
      '• <b>Botones en cada correo</b>:\n' +
      '  - <code>↩️ Responder</code>: Responde al remitente\n' +
      '  - <code>✨ Resumen IA / Traducir</code>: Resume o traduce al instante\n' +
      '  - <code>📋 Copiar</code> / <code>📖 Texto completo</code>: Copia o lee todo el mensaje\n' +
      '  - <code>🔎 Buscar original</code>: Genera búsqueda para Gmail\n' +
      '• <b>Historial</b>: Usa 「📬 Recientes」 o <code>/recent</code> para filtrar.',
    catSend:
      '✉️ <b>Enviar y responder</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Nuevo correo</b>: Toca 「✉️ Redactar」 o envía <code>/send</code> en 3 pasos:\n' +
      '  1️⃣ Elige remitente (o prefijo personalizado)\n' +
      '  2️⃣ Escribe el destinatario (o toca un contacto)\n' +
      '  3️⃣ Escribe asunto y mensaje\n' +
      '• <b>Adjuntos</b>: Envía fotos o archivos directamente al escribir el cuerpo.\n' +
      '• <b>Perfiles de envío</b>: Configura nombre y firma en el Panel de Control.\n' +
      '• <b>Confirmación</b>: Revisa la vista previa y toca 「🚀 Enviar」.\n' +
      '• <b>Responder</b>: Toca 「↩️ Responder」 debajo de cualquier correo.',
    catRoutes:
      '📂 <b>Rutas y reenvío</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Etiquetas automáticas</b>: Clasifica por prefijo (ej: <code>support@</code> → Soporte, <code>admin@</code> → Personal).\n' +
      '• <b>Reglas</b>: Gestiona en 「📂 Enrutamiento」 o con <code>/add</code> y <code>/del</code>.\n' +
      '• <b>Reenvío de respaldo</b>: Vincula tu Gmail en 「📬 Reenvío」 para guardar copia.\n' +
      '• <b>Alias Gmail</b>: Añade <code>+tag</code> al reenviar para organizar en carpetas.',
    catSpam:
      '🚫 <b>Spam y lista blanca</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Promo en silencio</b>: Boletines y publicidad llegan sin sonido.\n' +
      '• <b>Palabras clave</b>: Envía <code>/keywords</code> y responde para editar; usa <code>/addkeywords</code> para añadir.\n' +
      '• <b>Lista blanca</b>: Con <code>/whitelist</code>, esos remitentes siempre suenan y omiten la IA.\n' +
      '• <b>Protección</b>: Correos >5 MB o adjuntos peligrosos se bloquean solos.',
    catAi:
      '🤖 <b>IA y herramientas</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Ajustes IA</b>: Cambia proveedor, modelo o límites en 「⚙️ Más Ajustes → 🤖 Modelos IA」 o <code>/provider</code>, <code>/model</code>.\n' +
      '• <b>Claves</b>: Actualiza con <code>/setkey ai &lt;clave&gt;</code> o <code>/setkey forward &lt;correo&gt;</code>.\n' +
      '• <b>Exportar</b>: Usa 「📦 Exportar datos」 o <code>/export</code>.\n' +
      '• <b>Más</b>: <code>/status</code>, <code>/lang</code>, <code>/setup</code>, <code>/cancel</code>.',
    catAll:
      '📋 <b>Resumen completo</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>1️⃣ Recibir</b>: Llega correo → se clasifica solo → promo en silencio, importante con sonido + copia de respaldo.\n\n' +
      '<b>2️⃣ Leer</b>: Toca códigos para copiar, usa botones de IA/texto o <code>/recent</code>.\n\n' +
      '<b>3️⃣ Enviar</b>: 「✉️ Redactar」 o 「↩️ Responder」 → contenido/archivos → 「🚀 Enviar」.\n\n' +
      '<b>4️⃣ Gestionar</b>: En 「🎛️ Panel de Control」 ajusta rutas, filtros, lista blanca, IA y perfiles.\n\n' +
      '⚡ <b>Comandos</b>: <code>/send</code> · <code>/recent</code> · <code>/menu</code> · <code>/status</code> · <code>/cancel</code>',
    tour1:
      '🎮 <b>Tutorial (1/4) · Abrir Redactar</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '¡Envía tu primer correo en 4 simples pasos!\n\n' +
      '<b>Paso 1: Empezar</b>\n' +
      '• Toca 「✉️ Redactar」 abajo\n' +
      '• O envía <code>/send</code>\n\n' +
      '<i>Toca Siguiente para elegir remitente y destinatario.</i>',
    tour2:
      '🎮 <b>Tutorial (2/4) · Remitente y Destinatario</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>Paso 2: De y Para</b>\n' +
      '1. Toca tu <b>dirección de envío</b> (o 「✍️ Prefijo Personalizado」).\n' +
      '2. Escribe el <b>correo destino</b> (ej: <code>alice@example.com</code>) o elige un contacto.\n\n' +
      '<i>Envía <code>/cancel</code> o toca 「❌ Cancelar」 cuando quieras.</i>',
    tour3:
      '🎮 <b>Tutorial (3/4) · Asunto, Texto y Archivos</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>Paso 3: Escribir mensaje</b>\n' +
      '1. Escribe el <b>asunto</b>.\n' +
      '2. Envía el <b>texto del correo</b>.\n' +
      '💡 <i>¿Quieres adjuntar fotos o archivos? Envíalos directo al chat y se adjuntarán solos.</i>',
    tour4:
      '🎮 <b>Tutorial (4/4) · Revisar y Enviar</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>Paso 4: Confirmar</b>\n' +
      'Verás una <b>tarjeta de confirmación</b>:\n' +
      '• Revisa remitente, destinatario, asunto, texto y adjuntos.\n' +
      '• Activa o desactiva tu firma si la configuraste.\n' +
      '• Toca 「🚀 Enviar」 ¡y listo!\n\n' +
      '👇 <b>¿Listo? Pruébalo ahora mismo:</b>',
  },

  helpCommand: {
    title: '📖 <b>【 cf-mail2tg-aibot Ayuda de comandos 】</b>',
    menuHint: 'Toca el botón <b>[Menu]</b> abajo a la izquierda o envía un comando:',
    keysSectionTitle: '🔑 <b>Comandos de estado y configuración:</b>',
    configDesc: '• <code>/config</code> - Ver estado del sistema y credenciales (enmascarado)',
    providerDesc: '• <code>/provider</code> - Cambiar proveedor de IA de forma interactiva',
    modelDesc: '• <code>/model</code> - Cambiar versión del modelo en ejecución',
    setkeyAiDesc: '• <code>/setkey ai &lt;key&gt;</code> - Actualizar clave API de IA universal',
    setkeyMinimaxDesc: '• <code>/setkey minimax &lt;key&gt;</code> - Actualizar clave API de IA desde el móvil',
    setkeyForwardDesc: '• <code>/setkey forward &lt;email&gt;</code> - Actualizar correo de reenvío',
    resetkeyDesc: '• <code>/resetkey &lt;minimax|forward&gt;</code> - Restablecer claves dinámicas a valores por defecto',
    keywordsSectionTitle: '📋 <b>Palabras clave y filtro antispam:</b>',
    keywordsDesc: '• <code>/keywords</code> - Ver y copiar todas las palabras clave publicitarias',
    addkeywordsDesc: '• <code>/addkeywords</code> - Agregar palabras clave sin sobrescribir las existentes',
    resetkeywordsDesc: '• <code>/resetkeywords</code> - Restaurar palabras clave predeterminadas del sistema',
    routesSectionTitle: '🔀 <b>Enrutamiento de dominios y reglas:</b>',
    routesDesc: '• <code>/routes</code> - Ver todas las reglas activas de base y de KV',
    addDesc: '• <code>/add Etiqueta Prefijo [Destino]</code> - Añadir regla de enrutamiento',
    delDesc: '• <code>/del Prefijo</code> - Eliminar regla personalizada (con confirmación)',
    langSectionTitle: '🌐 <b>Internacionalización (i18n):</b>',
    langDesc: '• <code>/lang [código]</code> - Cambiar el idioma de los mensajes y tarjetas',
    setupSectionTitle: '🛠️ <b>Asistente de configuración:</b>',
    setupDesc: '• <code>/setup</code> - Iniciar asistente interactivo de 2 pasos',
    cancelDesc: '• <code>/cancel</code> - Cancelar la sesión interactiva en cualquier momento',
    footerTip: '💡 <i>Consejo: Puedes responder directamente a cualquier mensaje de palabras clave del Bot para editar.</i>',
  },

  configCommand: {
    title: '📊 <b>【 Estado del Sistema 】</b>',
    llmTitle: '🤖 <b>Clasificación de correos por IA (MiniMax):</b>',
    llmProvider: (provider: string) => `  • Proveedor de IA: <b>${provider}</b>`,
    llmReady: (source: string) => `  • Estado: ✅ Listo ${source}`,
    llmNotConfigured: '  • Estado: ⚪ No configurado (Usando detector local de expresiones regulares)',
    llmMaskedKey: (key: string) => `  • Clave API: <code>${key}</code>`,
    llmModel: (model: string) => `  • Modelo: <code>${model}</code>`,
    forwardTitle: '📥 <b>Reenvío de respaldo:</b>',
    forwardTarget: (target: string, source: string) => `  • Buzón de destino: <code>${target}</code> ${source}`,
    forwardNotConfigured: '  • Buzón de destino: ⚪ No configurado (Solo TG)',
    forwardAliasesActive: '  • Alias de Gmail: ✅ Activos (+tag)',
    forwardAliasesDisabled: '  • Alias de Gmail: ⚪ Desactivados',
    kvTitle: '🗄️ <b>Base de datos KV (MAIL_ROUTES_KV):</b>',
    kvConnected: '  • Conexión: ✅ Conectada',
    kvNotConnected: '  • Conexión: ❌ No vinculada',
    kvKeywordsCount: (count: number) => `  • Palabras spam: <b>${count}</b>`,
    kvCustomRulesCount: (count: number) => `  • Reglas personalizadas: <b>${count}</b>`,
    securityTitle: '🛡️ <b>Políticas de seguridad:</b>',
    securityBlockAll: '  • Adjuntos: 🔴 Bloquear todo (SMTP 550)',
    securityHighRiskOnly: '  • Adjuntos: 🟢 Bloquear solo riesgosos',
    securityMaxCap: (size: string) => `  • Límite de tamaño: <b>${size}</b> (SMTP 552)`,
    securityMarketingPolicy: (policy: string) =>
      `  • Política para publicidad: <code>${policy === 'mute' ? 'No enviar a TG (mute)' : 'Notificación silenciosa (silent)'}</code>`,
    systemLangTitle: '🌐 <b>Idioma del sistema:</b>',
    systemLangDesc: (name: string, source: string) => `  • Idioma actual: <b>${name}</b> ${source}`,
    shortcutsTitle: '💡 <b>Comandos de actualización rápida:</b>',
    shortcutProvider: '• <code>/provider</code> - Cambiar proveedor de IA',
    shortcutModel: '• <code>/model</code> - Cambiar modelo de IA',
    shortcutSetkeyAi: '• <code>/setkey ai &lt;API_KEY&gt;</code> - Actualizar clave de IA universal',
    shortcutSetkeyMinimax: '• <code>/setkey minimax &lt;API_KEY&gt;</code> - Actualizar clave de IA',
    shortcutSetkeyForward: '• <code>/setkey forward &lt;correo&gt;</code> - Actualizar correo de respaldo',
    shortcutSetkeyResend: '• <code>/setkey resend re_...</code> - Configurar clave de Resend',
    shortcutResetkeyMinimax: '• <code>/resetkey minimax</code> - Borrar clave de IA en KV',
    shortcutResetkeyForward: '• <code>/resetkey forward</code> - Borrar correo en KV',
    shortcutResetkeyResend: '• <code>/resetkey resend</code> - Restablecer clave de Resend',
    shortcutLang: '• <code>/lang</code> - Cambiar idioma (10 idiomas compatibles)',
    llmFreeReady: '(Edge sin clave · Listo)',
    resendTitle: '📤 <b>【 Canal de Envío y Respuesta (Resend) 】</b>',
    resendReady: (maskedKey: string, source: string) => `  • Estado de envío: 🟢 Listo <code>${maskedKey}</code> ${source}`,
    resendNotBound: '  • Estado de envío: ⚪ No configurado (envía <code>/setkey resend re_...</code>)',
  },

  setkeyCommand: {
    helpTitle: '💡 <b>【 Guía para actualizar credenciales 】</b>',
    helpUsage: '<b>Formato:</b> <code>/setkey &lt;tipo&gt; &lt;valor&gt;</code>',
    helpAi: '• <b>Actualizar clave de IA universal:</b>\n  <code>/setkey ai sk-your-api-key</code>',
    helpResend: '• <b>Actualizar clave de envío Resend:</b>\n  <code>/setkey resend re_your-api-key</code>',
    helpMinimax: '• <b>Actualizar clave de IA:</b>\n  <code>/setkey minimax sk-your-api-key</code>',
    helpForward: '• <b>Actualizar correo de respaldo:</b>\n  <code>/setkey forward your-inbox@gmail.com</code>',
    helpTip: '💡 <i>Los cambios se guardan en KV y se aplican en el edge al instante.</i>',
    kvError: '❌ <b>Error del sistema:</b> MAIL_ROUTES_KV no está vinculado.',
    successAi: (maskedKey: string) =>
      `✅ <b>Clave IA actualizada</b>\n` +
      `Vista previa: <code>${maskedKey}</code>`,
    successResend: (maskedKey: string) =>
      `✅ <b>¡Clave API de Resend guardada!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Guardada en KV. Vista previa: <code>${maskedKey}</code>\n` +
      `Ya puedes responder desde las tarjetas o redactar con <code>/send</code>.`,
    resendKeyEmpty: '❌ La clave no puede estar vacía. Envía una Resend API Key válida:',
    successMinimax: (maskedKey: string) =>
      `✅ <b>Clave IA actualizada</b>\n` +
      `Vista previa: <code>${maskedKey}</code>`,
    successForward: (email: string) =>
      `✅ <b>Buzón de reenvío actualizado</b>\n` +
      `Destino: <code>${email}</code>\n` +
      `⚠️ <i>Verifica esta dirección en Cloudflare Email Routing.</i>`,
    invalidForwardEmail: (input: string) => `❌ Formato de correo no válido: <code>${input}</code>`,
    unsupportedType: (type: string) =>
      `❌ <b>Tipo de configuración no admitido:</b> 「<code>${type}</code>」\nTipos válidos: <code>ai</code>, <code>resend</code>, <code>minimax</code> o <code>forward</code>.`,
  },

  resetkeyCommand: {
    helpTitle: '💡 <b>【 Guía de comando para restablecer claves 】</b>',
    helpUsage: '<b>Formato:</b> <code>/resetkey &lt;minimax|forward&gt;</code>',
    helpDesc: 'Elimina la anulación en KV y vuelve a los valores predeterminados de las variables de entorno.',
    kvError: '❌ <b>Error del sistema:</b> MAIL_ROUTES_KV no está vinculado.',
    successReset: (subType: string) =>
      `🔄 <b>¡Configuración dinámica de ${subType} restablecida!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Se borró la clave en KV. El sistema ha vuelto a los valores por defecto.`,
  },

  keywordsCommand: {
    title: '📋 <b>【 Gestión de palabras clave para filtrar publicidad 】</b>',
    countDesc: (count: number) => `Palabras clave activas actualmente: <b>${count}</b>.`,
    instructions:
      '💡 <b>Cómo editar (Copiar, modificar y [Responder a este mensaje]):</b>\n' +
      '1. Toca el bloque de código abajo para copiar todas las palabras;\n' +
      '2. Selecciona <b>«Responder (Reply)»</b> a este mensaje (o envía <code>setkeywords ...</code>), pega y ajusta (<b>una palabra por línea</b>);\n' +
      '3. ¡Envía tu mensaje y los cambios se aplicarán en tiempo real!',
    emptyError:
      '❌ <b>Error de actualización:</b> No se detectaron palabras clave válidas.\nProporcione al menos una palabra clave (una por línea).',
    kvError: '❌ <b>Error del sistema:</b> MAIL_ROUTES_KV no está vinculado.',
    successUpdate: (count: number, preview: string, moreCount: string) =>
      `✅ <b>${count} palabras spam actualizadas</b>\n\n` +
      `<code>${preview}${moreCount}</code>`,
    moreItemsCount: (count: number) => ` (${count} en total)`,
    updateError: '❌ <b>Error de actualización:</b> Error al escribir en la base de datos KV.',
    addHelpTitle: '💡 <b>【 Agregar palabras clave sin sobrescribir 】</b>',
    addHelpUsage: '<b>Formato:</b> <code>/addkeywords palabra1\npalabra2</code>',
    addHelpDesc: 'Las palabras se desduplican y se combinan de forma segura. <b>Las existentes nunca se borrarán.</b>',
    successAppend: (addedCount: number, totalCount: number, preview: string) =>
      `✅ <b>${addedCount} palabras añadidas</b> (${totalCount} en total)\n\n` +
      `<code>${preview}</code>`,
    appendError: '❌ <b>Error al agregar:</b> Error al escribir en la base de datos.',
    resetSuccess: (count: number) =>
      `🔄 <b>【 Palabras clave restablecidas a los valores de fábrica 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Se restauraron las <b>${count}</b> palabras clave estándar predeterminadas.`,
  },

  whitelistCommand: {
    title: '⭐ <b>【 Lista Blanca de Remitentes 】</b>',
    countDesc: (count: number) => `Entradas activas: <b>${count}</b>.`,
    instructions:
      '💡 <b>Cómo editar (Copia, modifica y [Responde a este mensaje]):</b>\n' +
      '1. Toca el bloque de código para copiar todo;\n' +
      '2. Selecciona <b>Responder a este mensaje</b> (o envía <code>setwhitelist ...</code>) y pega tu lista (<b>un correo o @dominio por línea</b>);\n' +
      '3. Estos remitentes <b>nunca se marcarán como publicidad</b> y omiten la IA para ahorrar cuota.',
    emptyError:
      '❌ <b>Error al actualizar:</b> No se detectaron entradas válidas.\nIntroduce al menos un correo o dominio.',
    kvError: '❌ <b>Error del sistema:</b> MAIL_ROUTES_KV no está vinculado.',
    successUpdate: (count: number, preview: string, moreCount: string) =>
      `✅ <b>${count} entradas de lista blanca actualizadas</b>\n\n` +
      `<code>${preview}${moreCount}</code>`,
    moreItemsCount: (count: number) => ` (${count} en total)`,
    updateError: '❌ <b>Error al actualizar:</b> No se pudo guardar en la base de datos.',
    addHelpTitle: '💡 <b>【 Añadir a la Lista Blanca 】</b>',
    addHelpUsage: '<b>Uso:</b> <code>/addwhitelist email1\nemail2</code> o <code>/addwhitelist @domain.com</code>',
    addHelpDesc: 'Las entradas se deduplican y combinan de forma segura <b>sin sobrescribir</b> las existentes.',
    successAppend: (addedCount: number, totalCount: number, preview: string) =>
      `✅ <b>${addedCount} entradas añadidas</b> (${totalCount} en total)\n\n` +
      `<code>${preview}</code>`,
    appendError: '❌ <b>Error al añadir:</b> No se pudo guardar en la base de datos.',
    resetSuccess: (count: number) =>
      `🔄 <b>【Lista blanca restablecida】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Valores predeterminados restaurados; el correo del administrador se mantiene protegido.`,
  },

  routesCommand: {
    title: '📋 <b>【 Reglas activas de enrutamiento de correo 】</b>',
    presetBaselineTitle: '🔹 <b>Perfiles predeterminados del sistema:</b>',
    fallbackGeneric: '• <i>(Direcciones no coincidentes)</i> ➔ 🏷️ <b>General</b>',
    customRulesTitle: '🔸 <b>Reglas personalizadas dinámicas (en KV):</b>',
    noCustomRules: '<i>(No hay reglas personalizadas aún. Usa "add Personal xxx" para añadir)</i>',
    addHelpTitle: '💡 <b>【 Guía para añadir regla de enrutamiento 】</b>',
    addHelpUsage:
      '<b>Formato:</b> <code>add &lt;etiqueta&gt; &lt;prefijo&gt; [correo_reenvío]</code>\n\n' +
      '• <b>Etiquetas permitidas:</b> <code>Personal</code>, <code>General</code>, <code>Producto gratuito</code>, <code>Producto de pago</code>, <code>Soporte comercial</code>\n' +
      '• <b>Prefijo:</b> ej. <code>support</code> para <code>support@tu-dominio.com</code>\n' +
      '• <b>Correo:</b> Opcional. Por defecto usa el buzón principal.\n\n' +
      '<b>Ejemplos:</b>\n' +
      '• <code>add Personal blog</code>\n' +
      '• <code>add Soporte help user@domain.com</code>',
    addMissingPrefix:
      '❌ <b>Error:</b> Falta el parámetro del prefijo.\nFormato: <code>add &lt;etiqueta&gt; &lt;prefijo&gt; [correo]</code>',
    addInvalidTag: (allowed: string, input: string) =>
      `❌ <b>Error:</b> La etiqueta debe ser una de [${allowed}].\nIngresaste: 「<code>${input}</code>」.`,
    addInvalidPrefix: (prefix: string) =>
      `❌ <b>Error:</b> El prefijo 「<code>${prefix}</code>」 no es válido. Solo se admiten letras, números, puntos y guiones.`,
    addSuccess: (prefix: string, tag: string, forward: string) =>
      `✅ <b>¡Nueva regla de enrutamiento añadida!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `📬 <b>Prefijo destino:</b> <code>${prefix}</code>\n` +
      `🏷️ <b>Etiqueta:</b> ${tag}\n` +
      `📥 <b>Destino de reenvío:</b> <code>${forward || '(Solo notificación en TG)'}</code>\n\n` +
      `💡 <i>Con Catch-all activado, los correos a este prefijo se enrutarán inmediatamente según esta regla.</i>`,
    delHelpTitle: '💡 <b>【 Guía para eliminar regla de enrutamiento 】</b>',
    delHelpUsage: '<b>Formato:</b> <code>del &lt;prefijo&gt;</code>\n<b>Ejemplo:</b> <code>del blog</code>',
    delNotFound: (prefix: string) =>
      `⚠️ <b>Regla no encontrada:</b> No existe ninguna regla para el prefijo <code>${prefix}</code> en KV.`,
    delConfirmPrompt: (prefix: string, tag: string, forward: string) =>
      `⚠️ <b>¿Confirmas la eliminación de esta regla?</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `📬 <b>Prefijo:</b> <code>${prefix}</code>\n` +
      `🏷️ <b>Etiqueta actual:</b> ${tag}\n` +
      `📥 <b>Destino:</b> <code>${forward || '(Ninguno)'}</code>\n\n` +
      `⚠️ <i>¡Toca el botón abajo para confirmar. Se borrará permanentemente de KV!</i>`,
    delBtnConfirm: '🔴 Confirmar eliminación',
    delBtnCancel: '⚪ Cancelar',
    delAlertDeleted: 'Eliminado permanentemente de la base de datos',
    delAlertNotFound: 'Regla no encontrada',
    delSuccessText: (prefix: string) =>
      `🗑️ <b>¡Regla eliminada con éxito!</b>\n━━━━━━━━━━━━━━━━━━\nLa configuración para el prefijo <code>${prefix}</code> se ha borrado de KV.`,
    delNotFoundText: (prefix: string) =>
      `⚠️ <b>Error al eliminar:</b> No se encontró <code>${prefix}</code> en la base de datos.`,
    delAlertCancelled: 'Operación cancelada',
    delCancelledText: (prefix: string) =>
      `❌ Cancelado. La regla de <code>${prefix}</code> sigue igual.`,
  },

  setupCommand: {
    startWizardText:
      `🚀 <b>【 cf-mail2tg-aibot Asistente de Configuración (1/2) 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `¡Bienvenido al asistente rápido! Vincularemos las credenciales clave en 2 pasos.\n` +
      `💡 <i>Envía <code>skip</code> para saltar el paso o <code>/cancel</code> para salir en cualquier momento.</i>\n\n` +
      `<b>Paso 1: Configurar correo de respaldo (Forward Email)</b>\n` +
      `Para reenviar correos entrantes de forma fiable a tu buzón principal (ej. Gmail).\n` +
      `⚠️ <i>¡Asegúrate de que la dirección esté verificada en Cloudflare Email Routing ➔ Destination addresses!</i>\n\n` +
      `👉 <b>Responde directamente con tu correo de destino</b> (ej. <code>yourname@gmail.com</code>), o envía <code>skip</code>:`,
    cancelSuccess:
      `❌ <b>Has salido del asistente de configuración</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `La sesión del asistente se ha restablecido. Puedes reiniciar cuando quieras con <code>/setup</code>.`,
    skipStep1Text:
      `⏭️ <b>Se ha omitido la configuración del correo de respaldo.</b>\n\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `🚀 <b>【 Asistente (2/2) · Proveedor de IA 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>Paso 2: Elegir proveedor de IA y clave (Opcional)</b>\n` +
      `Para clasificación inteligente, códigos OTP, resúmenes y traducción.\n` +
      `• <b>Workers AI</b>: Gratis en el edge y sin clave (¡pulsa para terminar!)\n` +
      `• <b>Otros proveedores</b>: Elige abajo e introduce tu clave API (cámbialo luego con <code>/provider</code>).\n\n` +
      `👉 Pulsa un proveedor abajo o envía <code>skip</code> para usar reglas locales:`,
    formatErrorStep1: (input: string) =>
      `❌ <b>¡Formato de correo no válido!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Ingresaste: <code>${input}</code>\n` +
      `Introduce un formato válido (ejemplo: <code>mymail@gmail.com</code>), o envía <code>skip</code>:`,
    successStep1Text: (email: string) =>
      `✅ <b>¡Correo de respaldo vinculado con éxito!</b>\n` +
      `Dirección guardada: <code>${email}</code>\n\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `🚀 <b>【 Asistente (2/2) · Proveedor de IA 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>Paso 2: Elegir proveedor de IA y clave (Opcional)</b>\n` +
      `Para clasificación inteligente, códigos OTP, resúmenes y traducción.\n` +
      `• <b>Workers AI</b>: Gratis en el edge y sin clave (¡pulsa para terminar!)\n` +
      `• <b>Otros proveedores</b>: Elige abajo e introduce tu clave API (cámbialo luego con <code>/provider</code>).\n\n` +
      `👉 Pulsa un proveedor abajo o envía <code>skip</code> para usar reglas locales:`,
    step2Card:
      `🚀 <b>【 Asistente (2/2) · Proveedor de IA 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>Paso 2: Elegir proveedor de IA y clave (Opcional)</b>\n` +
      `Para clasificación inteligente, códigos OTP, resúmenes y traducción.\n` +
      `• <b>Workers AI</b>: Gratis en el edge y sin clave (¡pulsa para terminar!)\n` +
      `• <b>Otros proveedores</b>: Elige abajo e introduce tu clave API (cámbialo luego con <code>/provider</code>).\n\n` +
      `👉 Pulsa un proveedor abajo o envía <code>skip</code> para usar reglas locales:`,
    skipStep2Text: (fwdText: string, mmxText: string) =>
      `⏭️ <b>Se ha omitido la configuración de IA.</b>\n\n` +
      `🎉 <b>【 ¡Configuración completada! 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Correo de reenvío: ${fwdText}\n` +
      `• Análisis IA: ${mmxText}\n\n` +
      `💡 <i>Puedes usar <code>/provider</code> en cualquier momento para cambiar de proveedor de IA.</i>`,
    keyEmptyError:
      `❌ <b>¡La clave API no puede estar vacía!</b>\nResponde con una clave válida o envía <code>skip</code>:`,
    successStep2Text: (maskedKey: string, fwdText: string) =>
      `✅ <b>¡Clave API de IA guardada!</b>\n` +
      `En KV: <code>${maskedKey}</code>\n\n` +
      `🎉 <b>【 ¡Configuración completada! 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Correo de reenvío: ${fwdText}\n` +
      `• Análisis IA: ✅ Listo (<code>${maskedKey}</code>)\n\n` +
      `💡 <i>Usa los botones de abajo para abrir el panel de control o la guía.</i>`,
    kvRequiredError: `⚠️ <b>Error del sistema:</b> La base de datos MAIL_ROUTES_KV no está vinculada. No se puede iniciar el asistente.`,
    notConfiguredPureTg: '⚪ No configurado (modo solo TG)',
    notConfiguredRegexFallback: '⚪ No configurado (respaldo regex)',
    readyWithMask: (masked: string) => `✅ Listo (<code>${masked}</code>)`,
    btnWorkersAiFree: '⚡ Workers AI (Gratis · Sin clave)',
    btnSkipStep: '⏭️ Omitir paso',
    step2FreeCompleteText: (providerName: string, model: string, fwdText: string) =>
      `✅ <b>IA gratuita activada:</b> <b>${providerName}</b>\n\n` +
      `🎉 <b>【 ¡Configuración completada! 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Correo de reenvío: ${fwdText}\n` +
      `• Proveedor IA: <b>${providerName}</b> (<code>${model}</code>)\n` +
      `• Estado de clave: 🟢 Gratis y listo (Sin clave)\n\n` +
      `💡 <i>Puedes cambiar de proveedor cuando quieras con <code>/provider</code>.</i>`,
    step3KeyPrompt: (providerName: string, model: string) =>
      `🔑 <b>【 Asistente (2/2) · Introducir clave API 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Proveedor elegido: <b>${providerName}</b>\n` +
      `• Modelo por defecto: <code>${model}</code>\n\n` +
      `👉 Responde con tu <b>clave API</b> (se borrará tu mensaje por seguridad) o envía <code>skip</code> para configurarla después:`,
    successStep3Text: (providerName: string, model: string, maskedKey: string, fwdText: string) =>
      `✅ <b>Clave API de IA guardada:</b> <code>${maskedKey}</code>\n\n` +
      `🎉 <b>【 ¡Configuración completada! 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Correo de reenvío: ${fwdText}\n` +
      `• Proveedor IA: <b>${providerName}</b> (<code>${model}</code>)\n` +
      `• Estado IA: ✅ Listo (<code>${maskedKey}</code>)\n\n` +
      `💡 <i>Usa los botones de abajo para abrir el panel de control o la guía.</i>`,
    step2InvalidProvider: '⚠️ Elige un proveedor arriba, responde con <code>1~9</code> / nombre, o envía <code>skip</code>:',
    freeNoKeyStatus: '🟢 Gratis · Sin clave (Listo)',
  },

  emailCard: {
    intentTags: {
      验证: 'Verificación',
      营销: 'Publicidad',
      告警: 'Alerta de Seguridad',
      账单: 'Facturación',
      工作: 'Trabajo',
      日常: 'Personal',
      业务: 'Negocios',
      通知: 'Notificación',
    },
    personaTags: {
      个人: 'Personal',
      客服: 'Atención al Cliente',
      商务: 'Negocios y Ventas',
      产品: 'Producto',
      通用: 'General',
      免费产品: 'Producto Gratuito',
      付费产品: 'Producto de Pago',
      商业支持: 'Soporte Comercial',
    },
    newEmailTitle: (intentTag: string, targetName: string) =>
      `<b>【Nuevo Correo · ${intentTag} · ${targetName}】</b>`,
    verificationCode: 'Código de verificación',
    copyHint: 'Toca para copiar',
    businessType: 'Identidad de ruta',
    recipientDomain: 'Dominio receptor',
    targetEmail: 'Correo destino',
    senderFrom: 'Remitente',
    authSPFDKIMPass: '🛡️ <b>Auth:</b> <code>SPF/DKIM OK</code>',
    authSPFOnly: '🛡️ <b>Auth:</b> <code>SPF OK · DKIM sin verificar</code>',
    authDKIMOnly: '🛡️ <b>Auth:</b> <code>SPF sin verificar · DKIM OK</code>',
    authFailed: '🚨 <b>Auth:</b> <code>SPF/DKIM Fallido (Posible suplantación)</code>',
    authUnknown: '🛡️ <b>Auth:</b> <code>Firma desconocida</code>',
    aiRfcUnsubShortCircuit: '🏷️ <b>Regla:</b> <code>Cabecera de baja (Sin IA)</code>',
    aiWhitelistShortCircuit: '⭐ <b>Lista blanca:</b> <code>Permitido (Sin IA)</code>',
    aiKeywordShortCircuit: (keyword: string) =>
      `🏷️ <b>Regla:</b> <code>Palabra [${keyword}] (Sin IA)</code>`,
    aiMarketing: '🤖 <b>Categoría:</b> <code>Marketing (Silencio)</code>',
    aiVerification: '🤖 <b>Categoría:</b> <code>Verificación (Prioridad)</code>',
    aiSecurity: '🤖 <b>Categoría:</b> <code>Seguridad (Urgente)</code>',
    aiBilling: '🤖 <b>Categoría:</b> <code>Facturación (Sonido)</code>',
    aiNotification: '🤖 <b>Categoría:</b> <code>Aviso (Silencio)</code>',
    aiWork: '🤖 <b>Categoría:</b> <code>Trabajo (Sonido)</code>',
    aiDaily: '🤖 <b>Categoría:</b> <code>Personal (Sonido)</code>',
    aiImportant: '🤖 <b>Categoría:</b> <code>Importante (Sonido)</code>',
    aiErrorFallback: (detail: string) =>
      `🤖 <b>Estado IA:</b> <code>⚠️ Error: ${detail} (Sonido por defecto)</code>`,
    aiRegexVerification: '🏷️ <b>Regla:</b> <code>Código detectado (Sonido)</code>',
    subjectLabel: 'Asunto',
    noSubject: '(Sin asunto)',
    unknownSender: 'Remitente desconocido',
    attachmentsLabel: 'Archivos adjuntos',
    attachmentsSynced: 'Sincronizado al buzón de correo',
    attachmentsUnit: (count: number) => ` y otros (${count} archivos en total)`,
    unnamedAttachment: 'Archivo sin nombre',
    snippetLabel: 'Resumen del correo',
    noTextContent: '(Sin contenido de texto plano)',
    snippetFolded: (max: number) => `... (Primeros ${max} caracteres)`,
    backupStatusLabel: 'Estado del reenvío',
    backupSynced: (base: string, alias?: string) =>
      `<code>Reenviado a ${base}${alias ? ` · ${alias}` : ''}</code>`,
    backupFailed: (error: string) => `<code>⚠️ Error de reenvío (${error})</code>`,
    backupPureTG: '<code>Modo solo TG</code>',
    replyContactLabel: 'Responder a',
    btnReply: '↩️ Responder',
    btnViewFull: '📖 Texto completo',
    btnLocateKeywords: '🔎 Buscar original',
    locateTitle: '🔎 <b>[ Palabras clave para Gmail ]</b>',
    locateTip: 'Toca un bloque abajo para copiarlo y pégalo en el buscador de Gmail:',
    locateExactLabel: 'Coincidencia exacta (Recomendado)',
    locateFallbackLabel: 'Remitente + Asunto',
    btnOpenGmailSearch: '🌐 Buscar en Gmail Web',
  },

  securityAlerts: {
    reasonLabel: 'Motivo',
    actionLabel: 'Acción de defensa',
    triggerLabel: 'Motivo del disparo',
    defenseStatusLabel: 'Estado de defensa',
    sizeCapTitle: 'Pasarela de Correo · Límite de Tamaño Excedido',
    sizeCapReason: (size: string, cap: string) =>
      `El tamaño del correo es <b>${size}</b>, superando el límite (${cap})`,
    sizeCapAction: 'Rechazado con SMTP 552. <b>No reenviado al buzón de respaldo (0 consumo de almacenamiento).</b>',
    sizeCapTip: 'Se recomienda al remitente usar enlaces de almacenamiento en la nube o GitHub.',
    attachmentTitle: 'Pasarela de Correo · Bloqueo por Política de Adjuntos',
    attachmentReason: 'Violación de la política de seguridad de archivos adjuntos',
    attachmentDetected: 'Adjuntos detectados',
    attachmentAction: 'Rechazado con SMTP 550. <b>No reenviado al buzón de respaldo (0 consumo de almacenamiento).</b>',
    rateLimitTitle: 'Pasarela de Correo · Advertencia de Límite de Frecuencia',
    rateLimitHighFreqSender: 'Remitente de alta frecuencia',
    rateLimitReason: 'La frecuencia de correos entrantes superó el umbral permitido',
    rateLimitStatusForwarded: (base: string, alias?: string) =>
      `Correo reenviado de forma segura al respaldo (<code>${base}</code>${alias ? ` · Alias <code>${alias}</code>` : ''})`,
    rateLimitStatusFailed: (error: string) => `⚠️ Error de reenvío: ${error}`,
    rateLimitStatusPureTG: 'Modo solo notificación TG (Sin buzón de respaldo)',
    rateLimitTip: 'Las notificaciones de Telegram para este remitente se han silenciado temporalmente para prevenir spam.',
  },

  replyCard: {
    promptTitle: '✉️ <b>Responder Correo</b>',
    successTitle: '✅ <b>Respuesta Enviada</b>',
    errorTitle: '❌ <b>Error al Enviar</b>',
    labelFrom: 'De',
    labelTo: 'Para',
    labelSubject: 'Asunto',
    labelCert: 'Message-ID',
    labelSummary: 'Respuesta',
    inputPrompt: '💬 <i>Envía tu respuesta (texto, foto, archivo o sticker):</i>',
    cancelTip: '',
    footerNote: '',
    toastActivated: 'Modo respuesta activado. Envía tu texto.',
    emptyBodyError: '❌ El texto de respuesta no puede estar vacío. Envía el contenido:',
    noKeySessionTerminated: '❌ Clave API de Resend no encontrada. Sesión terminada.',
    noKeyCard:
      `⚠️ <b>【 Clave de Envío No Configurada 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `La clave API de Resend aún no está configurada.\n\n` +
      `💡 <b>Configuración rápida:</b>\n` +
      `1. Obtén una API Key en resend.com\n` +
      `2. Envía al bot: <code>/setkey resend re_xxxxxx</code>\n` +
      `¡Una vez lista, podrás responder con 1 toque!`,
    replyFailedCard: (error: string) =>
      `❌ <b>【 Error al Enviar Respuesta 】</b>\n• <b>Detalles:</b> <code>${error}</code>`,
    sessionExpiredToast: '❌ Sesión de respuesta expirada. Pulsa Responder de nuevo',
  },

  composeCard: {
    selectSenderTitle: '✉️ <b>Redactar · Elegir Remitente</b>',
    selectSenderPrompt: 'Elige una identidad o introduce un prefijo:',
    selectSenderTip: '<i>💡 Pulsa un botón abajo para seleccionar:</i>',
    stepToTitle: '✉️ <b>Redactar (1/3) Destinatario</b>',
    stepToPrompt: '💬 <i>Correo del destinatario (ej: alice@example.com):</i>',
    stepToSuggestPrompt: '💡 <i>Pulsa un contacto sugerido o escribe un correo nuevo:</i>',
    recipientTagWhitelist: '⭐ Lista blanca:',
    recipientTagOutbound: '📤 Enviado:',
    recipientTagInbound: '📥 Recibido:',
    btnWhitelistContacts: (count: number) => `⭐ Lista blanca (${count})`,
    btnRecentContacts: (count: number) => `🕒 Recientes (${count})`,
    btnBackSuggested: '⬅️ Volver',
    btnPagePrev: '⬅️ Anterior',
    btnPageNext: 'Siguiente ➡️',
    toViewWhitelistHeader: (count: number, page: number, totalPages: number) =>
      `• <b>⭐ Lista blanca:</b> ${count} en total (Pág. ${page}/${totalPages})`,
    toViewRecentHeader: (count: number, page: number, totalPages: number) =>
      `• <b>🕒 Contactos recientes:</b> ${count} en total (Pág. ${page}/${totalPages})`,
    toViewEmptyWhitelist: 'No hay correos en la lista blanca',
    toViewEmptyRecent: 'Aún no hay contactos recientes',
    stepSubjectTitle: '✉️ <b>Redactar (2/3) Asunto</b>',
    stepSubjectPrompt: '💬 <i>Asunto del correo:</i>',
    stepBodyTitle: '✉️ <b>Redactar (3/3) Contenido</b>',
    stepBodyPrompt: '💬 <i>Cuerpo del mensaje (texto, foto, archivo o sticker):</i>',
    confirmTitle: '🚀 <b>【 Confirmar Envío 】</b>',
    confirmPrompt: '<i>Envía fotos/archivos/stickers para adjuntar más o pulsa Enviar para confirmar</i>',
    confirmCountdownPrompt: (seconds: number) =>
      `⏳ <b>Se enviará automáticamente en ${seconds}s</b>\n<i>Pulsa abajo para enviar ya, pausar o cancelar</i>`,
    confirmCountdownPausedPrompt: '⏸ <b>Envío automático en pausa</b>\n<i>Confirma el envío manualmente o cancela</i>',
    btnPauseAutoSend: '⏸ Pausar envío automático',
    toastAutoSendPaused: '⏸ Envío automático pausado; confirma manualmente',
    unconfirmedReminderCard: (to: string, subject: string, seconds: number) =>
      `⏰ <b>[ Recordatorio de envío pendiente ]</b>\n━━━━━━━━━━━━━━━━━━\nUn correo lleva <code>${seconds}</code>s esperando confirmación:\n• <b>Para:</b> <code>${to}</code>\n• <b>Asunto:</b> <b>${subject}</b>\n━━━━━━━━━━━━━━━━━━\n<i>Pulsa abajo para enviar o cancelar</i>`,
    successTitle: '✅ <b>Correo Enviado</b>',
    errorTitle: '❌ <b>Error al Enviar</b>',
    btnConfirmSend: '🚀 Enviar',
    btnCancel: '❌ Cancelar',
    btnCustomPrefix: '✍️ Prefijo Personalizado',
    customPrefixTitle: '✍️ <b>【 Nuevo Correo · Prefijo Personalizado 】</b>',
    customPrefixPrompt: '💬 <i>Introduce tu prefijo personalizado (ej: hello o dev):\nEl remitente será <code>&lt;prefix&gt;@domain</code></i>',
    customPrefixDomainLabel: (domain: string) => `🌐 <b>Dominio remitente:</b> <code>@${domain}</code>`,
    customPrefixBody: (domain: string) =>
      `💬 <i>Introduce tu prefijo deseado (ej: hello o dev):</i>\n` +
      `La dirección será <code>&lt;prefix&gt;@${domain}</code>.\n\n` +
      `<i>(Envía /cancel o pulsa Cancelar abajo para salir)</i>`,
    invalidEmailAlert: '❌ Formato de correo inválido. Inténtalo de nuevo (ej: alice@example.com) o envía /cancel.',
    invalidPrefixAlert: '❌ Prefijo inválido (solo letras, números, puntos, guiones y guiones bajos). Reintenta o /cancel.',
    noApiKeyAlert: '⚠️ Clave API de Resend no configurada. No se pueden enviar correos.',
    noKeyCard:
      `⚠️ <b>【 Clave API de Resend No Configurada 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<code>RESEND_API_KEY</code> no está configurada; no es posible enviar correos.\n\n` +
      `💡 <b>Guía rápida:</b>\n` +
      `1. Obtén tu clave en <a href="https://resend.com/api-keys">Resend Dashboard</a>;\n` +
      `2. Envía: <code>/setkey resend re_xxxxxx</code>;\n` +
      `3. O configura <code>RESEND_API_KEY</code> en Cloudflare Workers.`,
    senderPickedToast: (sender: string) => `Remitente elegido: ${sender}`,
    recipientPickedToast: (recipient: string) => `Destinatario elegido: ${recipient}`,
    sessionExpiredToast: '⚠️ Sesión expirada. Vuelve a empezar',
    invalidRecipientToast: '⚠️ Dirección de destinatario no válida',
    sameAddressToast: '⚠️ Remitente y destinatario no pueden ser iguales',
    emptyBodyPrompt: '❌ El cuerpo no puede estar vacío. Envía texto o una imagen/archivo, o /cancel.',
    attachmentSummaryLine: (count: number, names: string, size: string) =>
      `• <b>${count} adjunto(s):</b> ${names} (${size})`,
    bodyPreviewLabel: '📝 <b>Vista previa:</b>',
    summaryLabel: '📝 <b>Resumen:</b>',
    errorDetailLabel: 'Detalles del error',
    resendErrorTip: '💡 <i>Verifica tu dominio en Resend o revisa tu clave con /setkey resend.</i>',
    resendSetKeyPrompt:
      '🔑 <b>【 Configurar Clave API de Resend 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '💬 <i>Envía tu clave API de Resend (ej: <code>re_123456789...</code>):</i>\n\n' +
      '<i>(Envía /cancel para cancelar)</i>',
    resendKeyEmptyError: '❌ La clave no puede estar vacía. Envía una clave válida:',
    resendKeyBound: (maskedKey: string) =>
      `✅ <b>¡Clave API de Resend guardada!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Guardada en KV. Vista previa: <code>${maskedKey}</code>\n` +
      `Ya puedes usar <code>/send</code> o responder en 1 toque.\n`,
    resendSetCmdHelp:
      '🔑 <b>【 Configurar Clave de Resend 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'Uso: <code>/setresend re_your-api-key</code>\n\n' +
      'O configúralo desde el menú interactivo.',
    resendSetCmdSuccess: (maskedKey: string) =>
      `✅ <b>¡Clave API de Resend configurada!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Vista previa: <code>${maskedKey}</code>\n` +
      `¡Ahora puedes usar <code>/send</code> o responder desde cualquier tarjeta!\n`,
  },

  senderProfile: {
    btnManageProfiles: '🪪 Perfiles de remitente',
    menuTitle: '🪪 <b>【 Perfiles y plantillas de envío 】</b>',
    menuDesc: 'Configura nombre visible, despedida, cargo, contacto, pie de página, Reply-To y BCC por ruta. Las rutas sin configurar heredan el perfil global.',
    menuNotConfigured: 'Sin configurar',
    menuCustomConfigured: '✅ Configurado',
    menuInheritDefault: 'Heredar global',
    statusLabel: 'Estado',
    btnGlobalDefault: '🌐 Perfil global predeterminado',
    detailTitle: (target: string) => `🪪 <b>【 Perfil de remitente · ${target} 】</b>`,
    sourceCustom: 'Personalizado',
    sourceDefault: 'Heredado global',
    sourceEmpty: 'Sin configurar',
    labelDisplayName: 'Nombre visible',
    labelClosing: 'Despedida',
    labelSignOff: 'Firma',
    labelTitleOrOrg: 'Cargo / Equipo',
    labelContact: 'Contacto / URL',
    labelFooter: 'Pie de página',
    labelGreeting: 'Saludo',
    labelReplyTo: 'Reply-To',
    labelBcc: 'BCC predeterminado',
    notSet: '<i>Sin definir</i>',
    btnEditDisplayName: '✏️ Nombre visible',
    btnEditSignature: '✍️ Despedida y firma',
    btnEditTitle: '🏷️ Cargo / Equipo',
    btnEditContact: '🔗 Contacto / URL',
    btnEditFooter: '📌 Pie de página',
    btnEditGreeting: '👋 Saludo',
    btnEditHeaders: '↩️ Reply-To / BCC',
    btnBulkTemplate: '📝 Plantilla rápida',
    btnApplyPreset: '🎭 Aplicar preajuste',
    btnResetProfile: '🗑️ Restablecer',
    btnBackProfiles: '🔙 Volver a perfiles',
    presetTitle: (target: string) => `🎭 <b>【 Elegir preajuste · ${target} 】</b>`,
    presetPersonal: '👤 Personal',
    presetSupport: '🎧 Soporte',
    presetBusiness: '💼 Negocios',
    presetMinimal: '✨ Mínimo',
    presetApplied: (name: string) => `✅ Preajuste aplicado: ${name}`,
    resetSuccess: '✅ Perfil de ruta borrado; se restauró la herencia global.',
    editFieldPrompt: (fieldLabel: string, currentVal: string) =>
      `✏️ Responde con el nuevo valor para <b>${fieldLabel}</b>:\nActual: <code>${currentVal || 'Sin definir'}</code>\n\n<i>💡 Envía <code>clear</code> para borrar o /cancel para cancelar.</i>`,
    editHeadersPrompt: (replyTo: string, bcc: string) =>
      `↩️ Responde con <b>Reply-To y BCC predeterminado</b>:\n<code>Reply-To: ${replyTo || ''}</code>\n<code>BCC: ${bcc || ''}</code>\n\n<i>💡 Déjalo vacío para borrar; separa varios BCC con comas; /cancel para cancelar.</i>`,
    editSignaturePrompt: (closing: string, signOff: string) =>
      `✍️ Responde con <b>Despedida y Firma</b>:\n<code>Closing: ${closing || ''}</code>\n<code>Sign-off: ${signOff || ''}</code>\n\n<i>💡 Déjalo vacío para borrar; si falta Firma se usa el Nombre visible.</i>`,
    bulkPromptTitle: (target: string) => `📝 <b>【 Plantilla multilínea · ${target} 】</b>`,
    bulkPromptHint: 'Copia, edita y responde con la plantilla (vacío o <code>none</code> para borrar; /cancel para cancelar):',
    bulkSuccess: (target: string) => `✅ ¡Perfil de <b>${target}</b> actualizado!`,
    bulkInvalidEmail: (field: string, val: string) => `❌ Correo inválido en <b>${field}</b>: <code>${val}</code>`,
    editSuccess: (fieldLabel: string) => `✅ ¡<b>${fieldLabel}</b> actualizado!`,
    invalidEmailError: '❌ Formato de correo inválido. Inténtalo de nuevo:',
    togDisplayName: 'Nombre',
    togSignature: 'Firma',
    togFooter: 'Pie',
    togGreeting: 'Saludo',
    togReplyTo: 'Reply-To',
    togBcc: 'BCC',
    unconfiguredSuffix: '(Sin def.)',
    alertUnconfigured: (part: string) => `⚠️ "${part}" aún no está configurado para esta ruta.`,
    alertSessionExpired: '⚠️ Esta tarjeta de confirmación expiró. Usa la ventana más reciente.',
    previewFrom: 'Remitente',
    previewReplyTo: 'Reply-To',
    previewBcc: 'BCC predeterminado',
    previewSignature: 'Vista previa de firma',
    previewGreeting: 'Saludo',
    previewFooter: 'Vista previa del pie',
    replyConfirmTitle: '📨 <b>【 Confirmar Respuesta 】</b>',
  },

  inbox: {
    title: (page) => `📬 <b>[ Correos recientes · Pág. ${page} ]</b>`,
    filterSummary: (dirLabel, timeLabel, mktLabel, count) =>
      `🔎 <b>Vista:</b> ${dirLabel} · ${timeLabel} · ${mktLabel} (<b>${count}</b> total)`,
    dirInbound: 'Solo recibidos',
    dirAll: 'Todos',
    dirOutbound: 'Solo enviados',
    timeAll: 'Todo',
    timeToday: 'Hoy',
    time7d: '7 días',
    time30d: '30 días',
    mktAll: 'Con promo',
    mktNonMkt: 'Sin promo',
    mktOnly: 'Solo promo',
    btnHideMkt: '🚫 Ocultar promo',
    btnShowMkt: '📢 Ver promo',
    btnPageSize: (size) => `📄 ${size}/pág`,
    btnPrev: '⬅️ Anterior',
    btnNext: 'Siguiente ➡️',
    btnRefresh: '🔄 Actualizar',
    btnExportFiltered: '📦 Exportar vista',
    emptyList: '📭 <i>No hay correos para los filtros actuales.</i>',
    emptyPreview: '(Sin vista previa)',
    dbNotReady: '⚠️ <b>D1 no vinculada:</b> Cloudflare D1 (<code>env.DB</code>) no está configurada.',
    footerTip: 'Toca un correo para ver detalles:',
    toastSentCard: '📨 Tarjeta de correo enviada',
    toastNotFound: '❌ Correo archivado no encontrado',
    toastSessionExpired: '⏳ Sesión expirada, actualizando...',
    toastRefreshed: '🔄 Actualizado',
    replayArchiveBadge: (timeStr) => `🕰️ <b>Archivado:</b> <code>${timeStr}</code>`,
    time90d: '90 días',
    authAll: 'Todas',
    authVerified: 'SPF+DKIM OK',
    authUnverified: 'Sin verificar',
    btnFilterPanel: '🔍 Filtros',
    btnClearFilters: '🧹 Limpiar filtros',
    btnBackFilter: '🔙 Volver a filtros',
    btnFilterTime: 'Fecha',
    btnFilterRoute: 'Ruta',
    btnFilterIntent: 'Categoría',
    btnFilterAttr: 'Atrib. / Dir.',
    btnFilterSender: 'Remitente',
    btnFilterKeyword: 'Palabra',
    btnApplyFilters: (count) => `✅ Ver resultados (${count})`,
    filterPanelTitle: '🔍 <b>Filtros de Correo</b>',
    filterMatchedCount: (count) => `📊 <b>Coincidencias:</b> <b>${count.toLocaleString('en-US')}</b> correos`,
    filterAllRoutes: 'Todas las rutas',
    filterAllIntents: 'Todas',
    filterUnlimited: 'Cualquiera',
    filterNone: 'Ninguna',
    badgeAll: 'Todo',
    badgeSet: 'Activo',
    badgeUnlimited: 'Todo',
    badgeNone: 'No',
    labelTime: 'Rango',
    labelDirection: 'Dirección',
    labelRoutes: 'Ruta destino',
    labelSender: 'Remitente/Dominio',
    labelIntents: 'Categoría',
    labelAttributes: 'Promo/Auth',
    labelKeyword: 'Palabra clave',
    subMenuTimePrompt: '📅 <b>[ Seleccionar rango de tiempo ]</b>\n━━━━━━━━━━━━━━━━━━\nElige un rango o fecha UTC:',
    subMenuRoutePrompt: '🔀 <b>[ Filtrar por ruta (multiselección) ]</b>\n━━━━━━━━━━━━━━━━━━\nPulsa un prefijo o escribe un correo:',
    subMenuSenderPrompt: '👤 <b>[ Filtrar por remitente (multiselección) ]</b>\n━━━━━━━━━━━━━━━━━━\n🕒 Recientes / 🔥 Frecuentes (pulsa para elegir o escribe):',
    subMenuIntentPrompt: '🏷️ <b>[ Filtrar por categoría de correo ]</b>\n━━━━━━━━━━━━━━━━━━\nMarca categorías (vacío = todas):',
    btnManualSenderInput: '✏️ Escribir correo/@dominio',
    btnClearSender: '🧹 Limpiar remitente',
    noSenderSuggestions: 'Sin historial; pulsa abajo para escribir.',
    subMenuAttrPrompt: '🛡️ <b>[ Atributos, Auth y Dirección ]</b>\n━━━━━━━━━━━━━━━━━━\nPulsa abajo para alternar:',
    inputPromptDate: '📅 <b>[ Rango de fecha UTC ]</b>\n━━━━━━━━━━━━━━━━━━\nEj.: <code>2026-11-01 ~ 2026-12-09</code> o <code>2026-12-01</code>\n<code>clear</code> para limpiar, <code>/cancel</code> para cancelar.',
    inputPromptSender: '👤 <b>[ Remitente o dominio ]</b>\n━━━━━━━━━━━━━━━━━━\nEj.: <code>@github.com</code> o <code>billing@stripe.com</code>\n<code>clear</code> para limpiar, <code>/cancel</code> para cancelar.',
    inputPromptKeyword: '🔍 <b>[ Palabra clave ]</b>\n━━━━━━━━━━━━━━━━━━\nBusca en asunto, cuerpo y resumen IA:\n<code>clear</code> para limpiar, <code>/cancel</code> para cancelar.',
    inputPromptRoute: '🔀 <b>[ Ruta o correo destino ]</b>\n━━━━━━━━━━━━━━━━━━\nEj.: <code>support, billing</code> o <code>vip@example.com</code>\n<code>clear</code> para limpiar, <code>/cancel</code> para cancelar.',
    btnCancelInput: '❌ Cancelar entrada',
    toastFiltersCleared: '🧹 Filtros limpiados',
    btnViewInbox: '📬 Recientes',
  },

  attachments: {
    unsupportedType: (ext: string) =>
      `Tipo de archivo no admitido (.${ext || 'sin ext.'}). Permitidos: Imágenes, PDF, TXT/MD/CSV/JSON, ZIP, Office`,
    fileTooLarge: (sizeMb: string, maxMb: number) =>
      `Archivo demasiado grande (${sizeMb}MB). Máximo por adjunto: ${maxMb}MB`,
    magicMismatchPhoto: 'Error al verificar el contenido de la imagen',
    magicMismatchExt: (ext: string) => `El contenido del archivo no coincide con la extensión .${ext}`,
    telegramTooBig: 'El archivo supera el límite de descarga de 20MB de Telegram Bot',
    telegramFetchFailed: 'No se pudo obtener el archivo de Telegram, reenvíalo',
    exceedsLimit: (limitMb: string) => `Archivo demasiado grande, supera el límite de ${limitMb}MB`,
    downloadFailed: 'Error al descargar el archivo, reenvíalo',
    emptyFile: 'El archivo está vacío',
    downloadTimeout: 'Tiempo agotado o error de red al descargar adjunto, reintenta',
    dbNotBound: '❌ Base D1 no vinculada; no se pueden almacenar adjuntos.',
    outboundDisabled: 'Los adjuntos salientes están desactivados por el administrador',
    tooManyAttachments: (max: number) => `❌ Máximo ${max} adjuntos admitidos. Envía o limpia primero.`,
    retryOrCancel: 'Reenvía o pulsa Cancelar.',
    clearedPrompt: '🗑 Adjuntos borrados. Envía el cuerpo o nuevos archivos.',
    emptyBodyAndAttachments: '❌ Cuerpo y adjuntos vacíos. Pulsa Responder de nuevo.',
    inboundPhotoLabel: 'Foto Adjunta',
    inboundDocLabel: 'Adjunto del Correo',
    inboundEmailSubjectLabel: 'Correo:',
    inboundAlbumHeader: (count: number) => `🖼️ <b>Imágenes Adjuntas (${count})</b>`,
    inboundPushReport: (delivered: number, total: number, skipped: number) =>
      `📎 Adjuntos enviados: ${delivered}/${total}${skipped > 0 ? ` (${skipped} omitidos por límite; copia completa enviada al buzón de respaldo)` : ''}`,
    archiveTag: '[Adjunto]',
  },

  common: {
    kvNotReady: '⚠️ Base de datos KV no lista',
    sessionExpired: '❌ Sesión expirada',
    contextExpired: '❌ Contexto del correo expirado o no encontrado',
    sendingEmail: '🚀 Enviando correo...',
    resendNotSet: '⚠️ Clave API de Resend no configurada',
    aiNotConfigured: '⚠️ Modelo IA o clave API no configurados',
    btnRetry: '🔁 Reintentar',
    btnRetrySend: '🔁 Reintentar envío',
    btnResendCompose: '✉️ Redactar de nuevo',
    btnBindResendKey: '🔑 Configurar Resend',
    btnNewEmail: '✉️ Nuevo Correo',
    btnClearAttachments: '🗑 Vaciar adjuntos',
    toastAttachmentsCleared: '🗑 Adjuntos vaciados',
    unknownError: 'Error desconocido',
    noSubject: '(Sin asunto)',
    noBody: '(Sin cuerpo)',
    idleTextPrompt: '💡 <b>Nota:</b> No hay ninguna sesión activa (puede haber expirado o finalizado).\n\nPulsa abajo o envía <code>/send</code> para redactar un correo:',
    attachmentFailedTitle: '❌ <b>Error al procesar adjunto</b>',
    defaultForwardTarget: 'Destino por defecto',
    routeNotFoundToast: '❌ Ruta no encontrada',
  },

  emailActions: {
    btnAiSummary: '🤖 Resumen IA',
    btnAiTranslate: '🌐 Traducir IA',
    btnCopyBody: '📋 Copiar texto',
    toastCachedSummary: '⚡ Resumen IA en caché cargado',
    toastSummarizing: '🤖 Generando resumen con IA, espera...',
    cacheSummaryProvider: 'Resumen IA (Caché)',
    toastCachedTranslation: '⚡ Traducción en caché cargada',
    toastTranslating: '🌐 Traduciendo correo con IA, espera...',
    cacheTranslationProvider: 'Traducción IA (Caché)',
    summaryCardTitle: '🤖 <b>【 Resumen Inteligente IA 】</b>',
    summaryCardFooter: (provider: string) => `⚡ <i>Resumido por ${provider}</i>`,
    summaryFailedCard: (error: string, timeoutSec: number, maxChars: string, maxTokens: number) =>
      `❌ <b>【 Error en Resumen IA 】</b>\n━━━━━━━━━━━━━━━━━━\nMotivo: <code>${error}</code>\nLímites: <code>${timeoutSec}s / ${maxChars} car. / ${maxTokens} tokens</code>\nReintenta más tarde o aumenta los límites abajo.`,
    translateCardTitle: '🌐 <b>【 Traducción Completa IA 】</b>',
    translateCardPagedTitle: (page: number, total: number) => `🌐 <b>【 Traducción (${page}/${total}) 】</b>`,
    translateOrigSubject: '📌 <b>Original:</b>',
    translateTransSubject: '✨ <b>Traducido:</b>',
    translateTruncatedNote: '\n\n...(Texto truncado; las partes restantes se envían por separado)',
    translateCardFooter: (provider: string) => `⚡ <i>Traducido por ${provider}</i>`,
    translateFailedCard: (error: string, timeoutSec: number, maxChars: string, maxTokens: number) =>
      `❌ <b>【 Error en Traducción IA 】</b>\n━━━━━━━━━━━━━━━━━━\nMotivo: <code>${error}</code>\nLímites: <code>${timeoutSec}s / ${maxChars} car. / ${maxTokens} tokens</code>\nReintenta más tarde o aumenta los límites abajo.`,
    aiNotConfiguredSummaryCard:
      `⚠️ <b>【 Modelo o Clave IA No Configurados 】</b>\n━━━━━━━━━━━━━━━━━━\nNo se pudo resumir el correo.\n\n💡 <b>Configuración rápida:</b>\n1. Activa Workers AI gratis (sin clave)\n2. O ve a <code>/start</code> ➔ <b>🤖 Modelo IA</b> para añadir tu clave.`,
    aiNotConfiguredTranslateCard:
      `⚠️ <b>【 Modelo o Clave IA No Configurados 】</b>\n━━━━━━━━━━━━━━━━━━\nNo se pudo traducir el correo.\n\n💡 <b>Configuración rápida:</b>\n1. Activa Workers AI gratis (sin clave)\n2. O ve a <code>/start</code> ➔ <b>🤖 Modelo IA</b> para añadir tu clave.`,
    toastCopyReady: '📋 ¡Pulsa el bloque de código abajo para copiar!',
    copyTitle: '📋 <b>【 Portapapeles del Correo 】</b>',
    copyHint: '💡 <i>Toca el bloque de texto abajo para copiarlo en Telegram:</i>',
    copyTruncatedNote: '\n\n... (Truncado; pulsa Ver Completo para leer todo)',
    emptyBodyText: '(Sin texto en el correo)',
    toastDeliveringDoc: '🔒 Enviando documento HTML completo...',
    docCaptionTitle: '📄 <b>【 Correo Completo (Entrega Segura E2E) 】</b>',
    docCharCount: (count: number) => `📊 <b>Longitud:</b> ~${count} caracteres`,
    docSecurityNote: '🔒 <i>Entregado directamente en Telegram sin exposición pública. Ábrelo localmente en modo sin conexión.</i>',
    fallbackReaderTitle: '📖 <b>【 Lector en Chat (Sin Exposición Pública) 】</b>',
    fallbackReaderNote: '💡 <i>El visor web público está desactivado por seguridad. Usa los botones de abajo para paginar o copiar:</i>',
    btnInChatRead: '📖 Leer en el chat',
    btnInChatReadPage1: '📖 Leer en el chat (Pág. 1)',
    btnExtractPlain: '📋 Extraer texto plano',
    btnSendFullHtml: '📥 Enviar HTML completo',
    toastLoadingPage: (page: number, total: number) => `📄 Cargando página ${page}/${total}...`,
    pageReaderTitle: (page: number, total: number) => `📖 <b>【 Lector en Chat · Pág. ${page}/${total} 】</b>`,
    pageReaderStats: (start: number, end: number, total: number) =>
      `📊 <i>Mostrando caracteres ${start}–${end} de ${total} · Sin exposición pública</i>`,
    btnPrevPage: '⬅️ Anterior',
    btnNextPage: 'Siguiente ➡️',
    webPageTitleSuffix: 'Correo Completo',
    webPageBanner: '<b>Vista Segura E2E</b> · Sin Exposición Pública · Sandbox Offline · Rastreadores bloqueados por CSP',
    webPageToLabel: 'Para',
    webPageAttachmentsTitle: (count: number) => `📎 Adjuntos (${count})`,
    webPageFooter: 'cf-mail2tg-aibot · Vista Segura E2E · Entrega directa en Telegram',
    webPageCopyBtn: 'Copiar todo el texto',
    webPageCopiedBtn: 'Copiado ✓',
  },

  aiMenu: {
    title: '🤖 <b>【 Motor de Clasificación IA 】</b>',
    labelProvider: 'Proveedor',
    labelModel: 'Modelo activo',
    labelKeyStatus: 'Estado de clave',
    labelLimits: 'Límites',
    labelFeatures: 'Características',
    keyReady: '🟢 Configurada',
    keyFree: '🟢 Gratis (Sin clave)',
    keyUnbound: '⚪ Sin configurar',
    limitsSummary: (sec: number, chars: string, tokens: string) => `${sec}s · ${chars} car. · ${tokens} tokens`,
    menuTip: '💡 <i>Pulsa un proveedor abajo para cambiar al instante, o ajusta modelos y límites:</i>',
    toastSwitchedProvider: (name: string) => `Cambiado a ${name}`,
    providerSwitchedSuccess: '✅ <b>¡Proveedor cambiado con éxito!</b>',
    modelMenuTip: '<i>💡 Pulsa un modelo recomendado para cambiar:</i>',
    toastSwitchedModel: (model: string) => `Cambiado a ${model}`,
    modelUpdated: (model: string) => `✅ <b>Modelo actualizado a:</b> <code>${model}</code>`,
    modelMenuMoreTip: '<i>💡 Pulsa otro modelo si deseas cambiar:</i>',
    setAiKeyPrompt: (provider: string) =>
      `🔑 <b>【 Configurar Clave API 】</b>\n━━━━━━━━━━━━━━━━━━\nProveedor actual: <b>${provider}</b>\n\nResponde con tu clave API (ej. <code>sk-...</code>):\n<i>(Nota: Workers AI es gratis y no requiere clave)</i>`,
    toastKeyCleared: 'Clave API personalizada borrada',
    keyClearedNote: '✅ <b>Clave personalizada borrada; restaurados los valores por defecto.</b>',
    keyEmptyError: '❌ La clave no puede estar vacía. Envía una clave válida:',
    keySavedSuccess: (masked: string) =>
      `✅ <b>¡Clave API de IA guardada!</b>\n━━━━━━━━━━━━━━━━━━\nGuardada en KV. Vista previa: <code>${masked}</code>\nSe aplicará de inmediato.`,
    providerFreeReady: '• Estado: 🟢 Modo edge gratuito listo (Sin clave)',
    providerReplyTip: '💡 <i>Responde con un número <b>1~9</b> para cambiar o /cancel para salir.</i>',
    providerActiveMark: ' ✓ [Activo]',
    modelRecommendedMark: ' ⭐ [Recomendado]',
    modelEmptyList: '(Sin lista predefinida; escribe el nombre del modelo)',
    modelReplyTip: (count: number) => `💡 <i>Responde con <b>1~${count}</b> o un nombre de modelo, o /cancel para salir.</i>`,
    limitsTitle: '⚙️ <b>【 Límites de Tiempo y Contexto IA 】</b>',
    limitsTimeoutLabel: 'Tiempo límite',
    limitsContextLabel: 'Longitud máx. contexto',
    limitsTokensLabel: 'Tokens máx. salida',
    limitsSourceCustom: 'Personalizado',
    limitsSourceEnv: 'Env',
    limitsSourceDefault: 'Por defecto',
    limitsSecUnit: (sec: number) => `${sec}s`,
    limitsCharUnit: (chars: string) => `${chars} car.`,
    limitsTip: '💡 <i>Valores generosos activos (120s / 50k car. / 8.192 tokens). Personaliza o activa el modo máximo:</i>',
    btnTimeout: '⏱️ Tiempo límite',
    btnContext: '📏 Contexto',
    btnTokens: '📤 Tokens salida',
    btnMaxMode: '🚀 Modo Máximo',
    btnResetDefault: '🔄 Restablecer',
    btnBackLimits: '🔙 Volver a Límites',
    timeoutSubTitle: '⏱️ <b>【 Ajustar Tiempo Límite IA 】</b>',
    contextSubTitle: '📏 <b>【 Ajustar Contexto Máx. IA 】</b>',
    tokensSubTitle: '📤 <b>【 Ajustar Tokens Máx. IA 】</b>',
    currentValLabel: 'Valor actual',
    presetOrCustomTip: '💡 <i>Elige un valor predefinido o pulsa Personalizado:</i>',
    btnCustomTimeout: '✏️ Segundos (10~600s)',
    btnCustomContext: '✏️ Caracteres (1k~500k)',
    btnCustomTokens: '✏️ Tokens (512~65536)',
    presetTimeoutLabel: (sec: number, isDefault?: boolean, mins?: number) =>
      `${sec}s${isDefault ? ' (Por defecto)' : mins ? ` (${mins} min)` : ''}`,
    presetContextLabel: (chars: string, isDefault?: boolean) =>
      `${chars} car.${isDefault ? ' (Por defecto)' : ''}`,
    presetTokenLabel: (tokens: string, isDefault?: boolean) =>
      isDefault ? `${tokens} (Por defecto)` : `${tokens} tokens`,
    toastSetTimeout: (sec: number) => `Tiempo límite fijado en ${sec}s`,
    toastSetContext: (chars: string) => `Contexto máximo fijado en ${chars} car.`,
    toastSetTokens: (tokens: string) => `Salida máxima fijada en ${tokens} tokens`,
    toastMaxMode: '🚀 Modo Máximo activado',
    toastResetDefaults: '🔄 Límites restablecidos',
    noticeLimitsUpdated: '✅ <b>¡Límites de IA actualizados y activos!</b>',
    noticeMaxMode: '🚀 <b>¡Modo Máximo activado (300s / 200k car. / 32.768 tokens)!</b>',
    noticeResetDefaults: '🔄 <b>¡Límites predeterminados restaurados (120s / 50k car. / 8.192 tokens)!</b>',
    noticeCustomSaved: '✅ <b>¡Límite personalizado guardado!</b>',
    customTimeoutPrompt: '⏱️ <b>【 Tiempo Límite Personalizado 】</b>\n━━━━━━━━━━━━━━━━━━\nResponde en segundos (<code>10</code> ~ <code>600</code>, ej. <code>180</code>):',
    customContextPrompt: '📏 <b>【 Contexto Máx. Personalizado 】</b>\n━━━━━━━━━━━━━━━━━━\nResponde con el número máximo de caracteres (<code>1000</code> ~ <code>500000</code>, ej. <code>100000</code>):',
    customTokensPrompt: '📤 <b>【 Tokens Máx. Personalizados 】</b>\n━━━━━━━━━━━━━━━━━━\nResponde con el máximo de tokens (<code>512</code> ~ <code>65536</code>, ej. <code>16384</code>):',
    customTimeoutError: (minSec: number, maxSec: number) => `❌ Inválido. Introduce segundos entre <code>${minSec}</code> y <code>${maxSec}</code>:`,
    customContextError: (min: number, max: number) => `❌ Inválido. Introduce caracteres entre <code>${min}</code> y <code>${max}</code>:`,
    customTokensError: (min: number, max: number) => `❌ Inválido. Introduce tokens entre <code>${min}</code> y <code>${max}</code>:`,
  },

  exportPanel: {
    title: '📦 <b>【 Archivo Seguro y Exportación de Datos 】</b>',
    securityNotReadyBanner:
      '🛑 <b>Bloqueo de seguridad:</b> Falta <code>TELEGRAM_WEBHOOK_SECRET</code>. Exportación bloqueada.',
    dbNotReadyBanner: '⚠️ <b>D1 no vinculada:</b> Cloudflare D1 (<code>env.DB</code>) no está configurada.',
    dbMigrateHint: '💡 Configura <code>d1_databases</code> en <code>wrangler.jsonc</code> y ejecuta las migraciones.',
    labelPartition: 'Partición',
    labelTime: 'Período',
    labelDirection: 'Dirección',
    labelRoutes: 'Rutas',
    labelIntents: 'Categorías',
    labelAttributes: 'Atributos',
    labelSender: 'Remitente/Dominio',
    labelKeyword: 'Palabra clave',
    labelFormat: 'Formato',
    labelScope: 'Alcance',
    matchedSummary: (count: string, size: string) => `📊 <b>Coincidencias:</b> <b>${count}</b> correos <i>(aprox. ${size})</i>`,
    securityFooter: '🔒 <i>Cero exposición pública: archivos enviados por chat privado cifrado, división automática a 15MB.</i>',
    timeAll: 'Todo',
    timeToday: 'Hoy',
    time7d: '7 días',
    time30d: '30 días',
    time90d: '90 días',
    dirInbound: 'Solo Entrantes',
    dirOutbound: 'Solo Salientes',
    dirAll: 'Todos (Entr. + Sal.)',
    allRoutes: 'Todas las rutas',
    allIntents: 'Todas',
    mktExclude: 'Excluir Promo',
    mktOnly: 'Solo Promo',
    mktAll: 'Cualquiera',
    authVerified: 'SPF+DKIM OK',
    authUnverified: 'Sin verificar',
    authAll: 'Cualquiera',
    fwdForwarded: 'Reenviado',
    fwdFailed: 'Fallido',
    fwdNone: 'No reenviado',
    fwdAll: 'Cualquiera',
    unlimited: 'Cualquiera',
    none: 'Ninguno',
    scopeMetadata: 'Solo Metadatos (Cabeceras + Resumen IA)',
    scopeFull: 'Contenido Completo (Cuerpo + Resumen IA)',
    formatAllLabel: 'Los 3 formatos',
    badgeItems: (count: number) => `${count} sel.`,
    badgeAll: 'Todos',
    badgeSet: 'Definido',
    badgeMetadata: 'Metadatos',
    badgeFull: 'Completo',
    btnTime: (label: string) => `📅 Tiempo: ${label}`,
    btnRoute: (badge: string) => `🔀 Ruta: ${badge}`,
    btnIntent: (badge: string) => `🏷️ Categoría: ${badge}`,
    btnAttr: '🛡️ Atrib. / Dir.',
    btnSender: (badge: string) => `👤 Remitente: ${badge}`,
    btnKeyword: (badge: string) => `🔍 Palabra: ${badge}`,
    btnFormat: (label: string) => `📄 Formato: ${label}`,
    btnScope: (badge: string) => `📐 Alcance: ${badge}`,
    btnRunFiltered: (count: number) => `🚀 Exportar filtrados (${count})`,
    btnAllConfirm: '⚡ Exportar todo',
    btnReset: '🔄 Restablecer filtros',
    btnBackPanel: '🔙 Volver al panel',
    btnTimeAll: '♾️ Todo el tiempo',
    btnTimeToday: '📆 Hoy (UTC)',
    btnTime7d: '🕒 Últimos 7 días',
    btnTime30d: '🗓️ Últimos 30 días',
    btnTime90d: '📚 Últimos 90 días',
    btnTimeCustom: '✏️ Rango personalizado',
    btnManualRoute: '✏️ Escribir ruta/correo',
    btnClearRoute: '🧹 Limpiar rutas',
    btnClearIntent: '🧹 Limpiar categorías',
    attrMktExclude: '🚫 Excluir Promo',
    attrMktOnly: '📢 Solo Promo',
    attrMktAll: '♾️ Promo: Todos',
    attrAuthVerified: '🛡️ Solo SPF+DKIM OK',
    attrAuthUnverified: '⚠️ Solo sin verificar',
    attrAuthAll: '♾️ Auth: Todos',
    attrFwdForwarded: '✅ Solo Reenviados',
    attrFwdFailed: '❌ Solo Fallidos',
    attrFwdNone: '⚪ No reenviados',
    attrFwdAll: '♾️ Reenvío: Todos',
    attrDirInbound: '📥 Solo Entrantes',
    attrDirOutbound: '📤 Solo Salientes',
    attrDirAll: '♾️ Dirección: Todos',
    btnFmtAll: '📦 Los 3 formatos',
    btnAllCsv: '📊 Todo CSV',
    btnAllJson: '🧬 Todo JSON',
    btnAllMd: '📝 Todo Markdown',
    btnAllThree: '📦 Todo (3 formatos)',
    btnCancelBack: '❌ Cancelar',
    btnResumeExport: '▶️ Reanudar exportación',
    btnReturnPanel: '📦 Volver al panel',
    btnCancelInput: '❌ Cancelar entrada',
    errDateFormat: 'Formato de fecha no válido. Usa <code>YYYY-MM-DD</code> o <code>YYYY-MM-DD ~ YYYY-MM-DD</code>.',
    errCalendarDate: 'Fecha de calendario no válida.',
    errDateOrder: 'La fecha inicial no puede ser posterior a la final.',
    errSecurityBlocked: '🛑 <b>Exportación bloqueada:</b> Falta <code>TELEGRAM_WEBHOOK_SECRET</code>.',
    errDbNotReady: '⚠️ <b>No se puede exportar:</b> Cloudflare D1 (<code>env.DB</code>) no está vinculada.',
    errLocked: (sec: number) => `⏳ Ya hay una exportación en curso. Reintenta en ~${sec}s.`,
    errCooldown: (sec: number) => `🕒 En enfriamiento. Reintenta en ${sec}s.`,
    docTitle: (part: number) => `📦 <b>Exportación Segura</b> (Parte ${part})`,
    docMeta: (fmt: string, count: number, size: string) => `• Formato: <code>${fmt}</code> | Registros: <b>${count}</b> | Tamaño: <code>${size}</code>`,
    docFilter: (summary: string) => `• Filtro: <i>${summary}</i>`,
    emptyMatched: '📭 <b>No hay correos que coincidan.</b> Ajusta los filtros e intenta de nuevo.',
    receiptTitle: (icon: string) => `${icon} <b>【 Recibo de Exportación 】</b>`,
    receiptCount: (count: number) => `• <b>Correos exportados:</b> <b>${count}</b>`,
    receiptFiles: (files: number, parts: number) => `• <b>Archivos generados:</b> <code>${files}</code> (${parts} parte(s))`,
    receiptFilter: (summary: string) => `• <b>Filtros:</b> <i>${summary}</i>`,
    receiptElapsed: (ms: number) => `• <b>Tiempo:</b> <code>${ms} ms</code>`,
    receiptWarn: (failures: number) => `• <b>⚠️ Aviso:</b> Fallaron <code>${failures}</code> parte(s) al subir a Telegram.`,
    receiptSafe: '• <b>Seguridad:</b> <i>Entregado directamente en chat privado sin exposición pública.</i>',
    receiptResumeTip: '⏭️ <i>Límite alcanzado. Cursor guardado: pulsa abajo para continuar.</i>',
    quickUsageHint: '💡 <b>Exportación rápida:</b> <code>/export [all|today|7d|30d|90d] [csv|json|md|all]</code>\nEjemplo: <code>/export 7d json</code> o usa el panel:',
    quickStarting: (timeArg: string, fmtArg: string) => `⏳ Generando exportación (<code>${timeArg} / ${fmtArg}</code>)...`,
    toastSecurityLocked: '🛑 Falta Webhook Secret; exportación bloqueada',
    toastReset: 'Filtros restablecidos',
    toastScopeMetadata: 'Modo cambiado a Solo Metadatos',
    toastScopeFull: 'Modo cambiado a Contenido Completo',
    subMenuTimePrompt: '📅 <b>【 Seleccionar Período de Exportación 】</b>\n━━━━━━━━━━━━━━━━━━\nElige un período o rango UTC personalizado:',
    toastInvalidTime: 'Opción de tiempo no válida',
    toastTimeUpdated: 'Período actualizado',
    subMenuRoutePrompt: '🔀 <b>【 Filtrar por Ruta / Destino 】</b>\n━━━━━━━━━━━━━━━━━━\nPulsa prefijos o introduce un correo completo:',
    toastRouteCleared: 'Filtro de ruta limpiado',
    subMenuIntentPrompt: '🏷️ <b>【 Filtrar por Categoría IA 】</b>\n━━━━━━━━━━━━━━━━━━\nElige categorías (ninguna = todas):',
    toastInvalidIntent: 'Categoría no válida',
    toastIntentCleared: 'Filtro de categoría limpiado',
    subMenuAttrPrompt: '🛡️ <b>【 Atributos, Auth y Dirección 】</b>\n━━━━━━━━━━━━━━━━━━\nPulsa los botones para alternar filtros:',
    subMenuFmtPrompt: '📄 <b>【 Elegir Formato de Exportación 】</b>\n━━━━━━━━━━━━━━━━━━\nExporta CSV / JSON / Markdown o los 3 juntos:',
    toastInvalidFmt: 'Formato no válido',
    toastFmtSelected: (fmt: string) => `Formato seleccionado: ${fmt}`,
    toastKvSessionNeeded: '⚠️ Se requiere sesión KV',
    inputPromptDate: '📅 <b>【 Introducir Rango UTC 】</b>\n━━━━━━━━━━━━━━━━━━\nEjemplo:\n• <code>2026-11-01 ~ 2026-12-09</code>\n• <code>2026-12-01</code> <i>(un día)</i>\n<code>clear</code> para limpiar, <code>/cancel</code> para salir.',
    inputPromptSender: '👤 <b>【 Introducir Remitente / Dominio 】</b>\n━━━━━━━━━━━━━━━━━━\nCorreo, dominio o <code>@dominio</code> (separados por comas):\n• <code>@github.com</code>\n<code>clear</code> para limpiar, <code>/cancel</code> para salir.',
    inputPromptKeyword: '🔍 <b>【 Introducir Palabra Clave 】</b>\n━━━━━━━━━━━━━━━━━━\nPalabra para buscar en asunto, cuerpo o resumen:\n<code>clear</code> para limpiar, <code>/cancel</code> para salir.',
    inputPromptRoute: '🔀 <b>【 Introducir Prefijo o Correo 】</b>\n━━━━━━━━━━━━━━━━━━\nSepara varios con comas:\n• <code>support, billing</code>\n<code>clear</code> para limpiar, <code>/cancel</code> para salir.',
    allConfirmPrompt: (count: string, size: string) =>
      `⚡ <b>【 Confirmar Exportación Completa 】</b>\n━━━━━━━━━━━━━━━━━━\nSe exportarán <b>todos los correos</b> (<b>${count}</b>, ~<code>${size}</code>).\n\nElige el formato:`,
    toastStartingAll: '⚡ Iniciando exportación completa...',
    toastStartingRun: '🚀 Consultando y generando exportación...',
    toastKvUnavailable: '⚠️ KV no disponible',
    toastResumeExpired: '❌ Cursor expirado. Inicia una nueva exportación',
    toastResuming: '▶️ Reanudando exportación...',
    toastResumeReadError: '❌ Error al leer el cursor',
  },

  sources: {
    kvOverride: '(Anulación en KV)',
    envDefault: '(Por defecto en Env)',
  },
};
