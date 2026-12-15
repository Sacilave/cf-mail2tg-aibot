import type { TranslationDict } from '../types';

export const ptBR: TranslationDict = {
  langCode: 'pt-BR',
  langName: 'Português',
  flag: '🇧🇷',

  commandDesc: {
    start: '🚀 Visão Geral',
    menu: '🎛️ Painel',
    settings: '🎛️ Painel',
    send: '✉️ Escrever',
    recent: '📬 E-mails recentes e índice',
    status: '📊 Status',
    config: '📊 Status',
    guide: '📖 Guia',
    setup: '⚡ Assistente',
    lang: '🌐 Idioma',
    provider: '🤖 Provedor IA',
    model: '🧠 Modelo IA',
    routes: '📂 Rotas',
    keywords: '🚫 Anti-Spam',
    addkeywords: '➕ Add Termos',
    resetkeywords: '🔄 Reset Termos',
    add: '➕ Add Rota',
    del: '➖ Del Rota',
    setkey: '🔑 Definir Chave',
    resetkey: '🔄 Reset Chave',
    cancel: '❌ Cancelar',
    export: '📦 Exportar',
    help: '❓ Ajuda',
  },

  dashboard: {
    title: '🎛️ <b>Painel de Controle</b>',
    desc: 'Gerencie modelos de IA, rotas, antispam e ajustes:',
    btnAi: '🤖 Modelo de IA',
    btnRoutes: '📂 Rotas',
    btnKeywords: '🚫 Anti-Spam',
    btnForward: '📬 Encaminhamento',
    btnLang: '🌐 Idioma / Language',
    btnRefresh: '🔄 Atualizar',
    btnBackMain: '🔙 Menu Principal',
    btnBackAi: '🔙 Configurações de IA',
    btnBackRoutes: '🔙 Configurações de Rota',
    btnManageModels: '🎯 Mudar Modelo',
    btnAiLimits: '⚙️ Limites e Timeout IA',
    btnSetKey: '🔑 Definir Chave de API',
    btnSetAiKey: '🔑 Definir Chave de API',
    btnResetAiKey: '🔄 Limpar Chave Personalizada',
    btnAddRoute: '➕ Adicionar Rota',
    btnTags: '🏷️ Gerenciar Tags',
    btnAddKw: '➕ Adicionar Palavras-chave',
    btnSetForward: '📬 Atualizar E-mail de Encaminhamento',
    btnResetForward: '🗑️ Limpar E-mail de Encaminhamento',
    btnSetup: '⚡ Assistente de Configuração',
    btnExport: '📦 Exportar Dados',
    btnInbox: '📬 Recentes',
    btnNewEmail: '✉️ Escrever E-mail',
    btnMoreSettings: '⚙️ Mais Ajustes',
    moreSettingsTitle: '⚙️ <b>Mais Configurações</b>',
    moreSettingsDesc: 'Gerencie IA, encaminhamento, idioma e barra rápida:',
    btnKeyboardOn: '⌨️ Barra Rápida: ON',
    btnKeyboardOff: '⌨️ Barra Rápida: OFF',
    toastKeyboardShown: '✅ Barra rápida ativada',
    toastKeyboardHidden: '✅ Barra rápida ocultada',
    btnSendMode: '📤 Modo de envio',
    sendModeTitle: '📤 <b>[ Modo de confirmação de envio ]</b>',
    sendModeDesc: (currentLabel: string, reminderSec: number, countdownSec: number) =>
      `Modo atual: <b>${currentLabel}</b>\n\n• <b>Confirmação manual (padrão)</b>: Exibe o cartão de confirmação e envia um lembrete após <code>${reminderSec}</code>s sem confirmar.\n• <b>Envio automático com contagem</b>: Mantém o mesmo cartão e botões, enviando automaticamente após <code>${countdownSec}</code>s (pode enviar agora, pausar ou cancelar).`,
    sendModeManualLabel: (reminderSec: number) => `🖐️ Manual (lembrete ${reminderSec}s)`,
    sendModeAutoLabel: (countdownSec: number) => `⏳ Contagem regressiva (${countdownSec}s)`,
    btnSendModeManual: '🖐️ Confirmação manual (padrão)',
    btnSendModeAuto: (countdownSec: number) => `⏳ Envio automático (${countdownSec}s)`,
    btnBackMore: '⬅️ Voltar para Mais configurações',
    toastSendModeManual: (reminderSec: number) => `✅ Modo manual ativado (lembrete ${reminderSec}s)`,
    toastSendModeAuto: (countdownSec: number) => `✅ Envio automático ativado (${countdownSec}s)`,
    btnCancel: '❌ Cancelar',
    routesTitle: '📂 <b>【 Regras de Roteamento 】</b>',
    routesSelectTagPrompt: 'Selecione uma <b>tag de categoria de negócio</b> para esta nova rota (toque no botão):',
    routesInputPrefixPrompt: (tag: string) =>
      `Tag de Categoria Selecionada: <b>【${tag}】</b>\n\n` +
      `Responda com o <b>prefixo de e-mail</b> que deseja vincular (ex: <code>vip</code> ou <code>suporte</code>):\n` +
      `<i>(💡 Para especificar um destino de encaminhamento dedicado, responda: prefixo e-mail, ex: vip usuario@exemplo.com)</i>`,
    routesAddSuccess: (prefix: string, tag: string, forward: string) =>
      `✅ <b>Regra de roteamento adicionada com sucesso!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Prefixo Correspondente: <code>${prefix}</code>\n` +
      `• Tag de Persona: <b>${tag}</b>\n` +
      `• Destino: <code>${forward}</code>`,
    routesDeletedSuccess: (prefix: string) => `✅ Regra de rota para o prefixo <code>${prefix}</code> excluída com sucesso!`,
    routesCustomHeader: '<b>Regras personalizadas (Prioridade):</b>',
    routesBaselineHeader: '<b>Padrão do sistema:</b>',
    routesBaselineLines: [
      '• <code>support/help/service</code> ➜ <b>Suporte</b>',
      '• <code>sales/billing/business</code> ➜ <b>Comercial</b>',
      '• <code>admin/me/i/hi/blog</code> ➜ <b>Pessoal</b>',
      '• <code>product/feedback/app</code> ➜ <b>Produto</b>',
      '• <i>Outros prefixos</i> ➜ <b>Geral</b>',
    ],
    routesTip: '<i>💡 Toque em 【➕ Adicionar Rota】 ou 【🗑️ Excluir】 abaixo para gerenciar:</i>',
    routesDefaultTarget: 'Destino padrão',
    routesAddStep1Title: '➕ <b>【 Nova Rota (1/2) · Escolher Tag 】</b>',
    routesAddStep2Title: '➕ <b>【 Nova Rota (2/2) · Prefixo 】</b>',
    routesTagSelectedToast: (tag: string) => `Tag selecionada: ${tag}`,
    tagsTitle: '🏷️ <b>【 Tags de Categoria 】</b>',
    tagsPrompt: 'Gerencie suas tags de categoria de negócio personalizadas aqui. Elas podem ser atribuídas a regras de roteamento:',
    tagsEmpty: 'Nenhuma tag personalizada criada ainda. As categorias padrão do sistema estão em uso (Pessoal, Suporte, Comercial, Produto, Geral).',
    tagsDefaultBaseline: '• <b>Base do sistema:</b> <code>Pessoal</code> · <code>Suporte</code> · <code>Comercial</code> · <code>Produto</code> · <code>Geral</code>',
    tagsTip: '<i>💡 Toque em 【➕ Nova Tag】 para criar ou 【🗑️ Excluir】 abaixo para remover:</i>',
    tagsAddSuccess: (tag: string) => `✅ Tag personalizada adicionada com sucesso: <b>【${tag}】</b>!`,
    tagsDeleteSuccess: (tag: string) => `✅ Tag personalizada excluída: <b>【${tag}】</b>!`,
    tagsDeleteToast: (tag: string) => `Tag excluída: ${tag}`,
    tagsAddPrompt:
      '🏷️ <b>【 Nova Tag de Categoria 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'Responda com o nome da tag que deseja criar (ex: <code>Finanças</code>, <code>Monitoramento</code>, <code>Dev</code>, máx. 10 caracteres):',
    tagsInvalid: '❌ Nome de tag inválido ou duplicado (deve ter entre 1 e 10 caracteres, sem espaços).',
    btnAddCustomTag: '➕ Tag Personalizada',
    btnAddNewTag: '➕ Nova Tag',
    btnDeleteItem: (label: string) => `🗑️ Excluir ${label}`,
    kwTitle: '🚫 <b>【 Filtro de Spam 】</b>',
    kwPreviewHeader: '<b>Prévia (15 primeiras):</b>',
    kwAddTip: '<i>💡 Envie <code>/addkw palavra1 palavra2</code> para adicionar ou toque abaixo para restaurar:</i>',
    kwFullViewTitle: (count: number) => `📋 <b>【 Lista Completa de Filtro (${count} no total) 】</b>`,
    kwResetToast: 'Palavras-chave padrão restauradas',
    kwResetSuccess: '✅ <b>Palavras-chave restauradas para o padrão!</b>',
    kwAddPrompt: '🚫 <b>【 Adicionar Palavras Spam 】</b>\n━━━━━━━━━━━━━━━━━━\nResponda com as palavras-chave (uma por linha ou separadas por vírgula/espaço):',
    btnViewAllKw: '📋 Ver todas as palavras',
    btnResetDefaultKw: '🔄 Restaurar padrão',
    fwdTitle: '📬 <b>【 Caixa de Encaminhamento e Backup 】</b>',
    fwdTargetLabel: 'Destino de backup',
    fwdPureTg: '⚪ Modo só TG (Não definido)',
    fwdAliasLabel: 'Aliases do Gmail (+tag)',
    fwdAliasOn: '🟢 Ativado',
    fwdAliasOff: '⚪ Desativado',
    fwdTip: '<i>💡 Para alterar o e-mail envie <code>/setkey forward &lt;email&gt;</code>; toque abaixo para aliases do Gmail:</i>',
    btnToggleAliasOn: '🔄 Ativar aliases Gmail (+tag)',
    btnToggleAliasOff: '🔄 Desativar aliases Gmail (+tag)',
    fwdAliasOnToast: 'Aliases do Gmail (+tag) ativados',
    fwdAliasOffToast: 'Aliases do Gmail desativados',
    fwdSetPrompt: '📬 <b>【 Atualizar E-mail de Backup 】</b>\n━━━━━━━━━━━━━━━━━━\nResponda com seu e-mail de destino (ex: <code>seunome@gmail.com</code>):\n<i>(⚠️ Verifique este endereço no Cloudflare Email Routing)</i>',
    fwdSetSuccess: (email: string) => `✅ <b>E-mail de backup atualizado!</b>\n━━━━━━━━━━━━━━━━━━\nDestino: <code>${email}</code>\nOs e-mails recebidos serão encaminhados automaticamente.`,
    fwdResetToast: 'E-mail de backup limpo; modo só TG ativo',
    fwdResetDone: '✅ <b>E-mail de backup personalizado removido!</b>',
    toastUpdated: 'Configurações atualizadas!',
    toastCancelled: 'Operação cancelada',
    statusEngineLabel: 'Motor de IA',
    statusKeyLabel: 'Status da Chave',
    statusKeyReady: '🟢 Pronto',
    statusKeyNone: '⚪ Não definida',
    statusForwardLabel: 'Backup',
    statusForwardNone: '⚪ Não definido (Só TG)',
    statusAliasLabel: 'Aliases Gmail',
    statusAliasOn: '🟢 Ativo (+tag)',
    statusAliasOff: '⚪ Desativado',
    statusRulesLabel: 'Regras Personalizadas',
    statusRulesUnit: 'regra(s)',
    statusKeywordsLabel: 'Palavras de Spam',
    statusKeywordsUnit: 'termo(s)',
    statusLangLabel: 'Idioma',
    tipTapButtons: 'Toque abaixo para abrir',
  },

  replyKeyboard: {
    send: '✉️ Escrever',
    recent: '📬 Recentes',
    menu: '🎛️ Painel',
    status: '📊 Status',
    routes: '📂 Rotas',
    more: '⚙️ Mais Ajustes',
  },

  providerCommand: {
    title: '🏢 <b>【 Selecionar Provedor de IA 】</b>',
    current: (provider: string, model: string) => `Provedor Atual: <b>${provider}</b> (Modelo: <code>${model}</code>)`,
    prompt: 'Responda com o número correspondente (válido por 5 minutos):',
    success: (provider: string, model: string, note: string) =>
      `✅ <b>Provedor de IA Alterado com Sucesso!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Provedor Ativo: <b>${provider}</b>\n` +
      `• Modelo em Execução: <code>${model}</code>\n` +
      `${note}`,
    invalidOption: '❌ Seleção inválida. Digite um número de 1 a 9. Envie /cancel para sair.',
    kvError: '❌ Não foi possível salvar a configuração: vínculo do namespace MAIL_ROUTES_KV não encontrado.',
    tipSetKey: '💡 Dica: Se o provedor exigir chave de API, envie <code>/setkey ai &lt;sua-chave&gt;</code>. Para alternar modelos, envie <code>/model</code>.',
  },

  modelCommand: {
    title: (provider: string) => `🧠 <b>【 Selecionar Modelo para ${provider} 】</b>`,
    current: (model: string) => `Modelo Atual: <code>${model}</code>`,
    prompt: 'Responda com um número ou digite um nome de modelo personalizado (válido por 5 minutos):',
    success: (model: string) =>
      `✅ <b>Modelo Atualizado com Sucesso!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Modelo Ativo: <code>${model}</code>`,
    invalidOption: '❌ Opção de modelo inválida. Envie /cancel para sair.',
    kvError: '❌ Não foi possível salvar a configuração: vínculo do namespace MAIL_ROUTES_KV não encontrado.',
  },

  langCommand: {
    selectPrompt:
      '🌐 <b>【 Configurações de Idioma / Language Settings 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'Selecione o idioma de sua preferência para notificações e comandos:\n' +
      'Please select your preferred language for notifications and commands:',
    currentLang: (name: string) => `\n📌 Idioma Ativo no Momento: <b>${name}</b>`,
    successAlert: (name: string) => `Idioma alterado com sucesso para ${name}!`,
    successCard: (name: string) =>
      `✅ <b>Preferência de Idioma Atualizada!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `O idioma do sistema foi definido como: <b>${name}</b>\n` +
      `Todos os novos cards de notificação, alertas de segurança e painéis de comando serão exibidos neste idioma.\n\n` +
      `💡 <i>Envie /help para explorar todos os comandos no idioma selecionado.</i>`,
    invalidArg:
      '❌ <b>Código de Idioma Inválido!</b>\n' +
      'Opções disponíveis: <code>zh-CN</code> (简体中文), <code>en-US</code> (English), <code>zh-TW</code> (繁體中文), <code>ja-JP</code> (日本語), <code>ko-KR</code> (한국어), <code>pt-BR</code> (Português), <code>ru-RU</code> (Русский), <code>es-ES</code> (Español), <code>fr-FR</code> (Français), <code>de-DE</code> (Deutsch)\n' +
      'Exemplo: <code>/lang pt</code> ou envie <code>/lang</code> para abrir o menu interativo.',
  },

  startCommand: {
    title: '👋 <b>Gateway cf-mail2tg-aibot</b>',
    subtitle: 'Roteamento de e-mail e triagem por IA prontos.',
    statusSectionTitle: '📊 <b>Status:</b>',
    statusRunningLabel: 'Status',
    statusRunningValue: 'Online',
    statusEngineLabel: 'Motor de IA',
    statusForwardLabel: 'Encaminhamento',
    statusNoForward: 'Não definido (Só TG)',
    statusAliasOn: 'Aliases do Gmail Ativos',
    statusAliasOff: 'Encaminhamento Direto',
    statusDefenseLabel: 'Segurança',
    statusDefenseValue: 'Sem Anexos (550) · Limite 5MB',
    guideTip: 'Toque abaixo para abrir o Painel ou o Guia.',
    btnOpenMenu: '🎛️ Painel',
    btnGuide: '📖 Guia do Usuário',
  },

  usageGuide: {
    title: '📖 <b>【 Guia do Usuário cf-mail2tg-aibot 】</b>',
    subtitle: 'Instruções de arquitetura e configuração do gateway:',
    principlesTitle: '⚙️ <b>1. Fluxo de Trabalho</b>',
    principlesContent:
      '• <b>Processamento de Entrada</b>: Os e-mails recebidos pelo seu domínio são interceptados e analisados pelo Worker.\n' +
      '• <b>Proteções Essenciais</b>: Rejeita mensagens que excedem o limite (padrão 5MB) e formatos perigosos para bloquear enxurradas de spam.\n' +
      '• <b>Entrega em Trilha Dupla</b>: Extrai texto e códigos OTP para o Telegram enquanto encaminha o e-mail bruto para a sua caixa de backup.',
    tagsTitle: '🏷️ <b>2. Classificação de E-mails e Códigos OTP</b>',
    tagsContent:
      '• <b>Tipos de Intenção</b>: <code>Verificação</code> · <code>Marketing</code> · <code>Alerta de Segurança</code> · <code>Faturamento</code> · <code>Negócios</code> · <code>Notificação</code>\n' +
      '• <b>Extração de OTP</b>: Identifica automaticamente códigos de verificação e os destaca no topo para cópia com 1 toque.\n' +
      '• <b>Autenticação de Remetente</b>: Valida registros SPF / DKIM / DMARC para indicar a confiabilidade da fonte.',
    antiSpamTitle: '🛡️ <b>3. Filtragem de Spam e Notificações Silenciosas</b>',
    antiSpamContent:
      '• <b>Filtro por Regras</b>: E-mails com cabeçalhos de cancelamento (RFC 8058) ou palavras-chave de marketing são marcados como Marketing.\n' +
      '• <b>Notificações Silenciosas</b>: E-mails de marketing chegam sem som e ignoram chamadas de IA para economizar cota.\n' +
      '• <b>Sincronização de Termos</b>: Palavras-chave regionais são ativadas de acordo com o idioma, expansíveis com <code>/addkeywords</code>.',
    routesTitle: '📂 <b>4. Roteamento por Prefixo e Aliases</b>',
    routesContent:
      '• <b>Triagem por Prefixo</b>: Categoriza e-mails pelo prefixo da caixa postal (ex: <code>suporte@</code> para Suporte, <code>admin@</code> para Pessoal).\n' +
      '• <b>Aliases no Gmail</b>: Adiciona aliases <code>+tag</code> no encaminhamento (ex: <code>usuario+suporte@gmail.com</code>) para organização na caixa de entrada.',
    commandsTitle: '⚡ <b>5. Referência Rápida de Comandos</b>',
    commandsContent:
      '• <code>/start</code> - 🚀 Visão Geral\n' +
      '• <code>/menu</code> - 🎛️ Painel\n' +
      '• <code>/send</code> - ✉️ Escrever\n' +
      '• <code>/status</code> - 📊 Status\n' +
      '• <code>/routes</code> - 📂 Rotas\n' +
      '• <code>/keywords</code> - 🚫 Anti-Spam\n' +
      '• <code>/export</code> - 📦 Exportar\n' +
      '• <code>/lang</code> - 🌐 Idioma',
    footerTip: 'A maioria das ações pode ser executada diretamente pelos botões abaixo, sem precisar digitar comandos.',
    btnBackStart: '🔙 Voltar à Visão Geral',
    btnBackDashboard: '🎛️ Painel',
    btnViewDocs: '🌐 Ver Documentação Detalhada no GitHub',
    hubTitle: '📖 <b>Guia do Usuário</b>',
    hubSubtitle: 'Escolha um tópico ou faça o tutorial passo a passo para enviar seu primeiro e-mail:',
    btnTour: '🎮 Tutorial',
    btnCatRead: '📬 Ler e-mails',
    btnCatSend: '✉️ Enviar e responder',
    btnCatRoutes: '📂 Rotas e backup',
    btnCatSpam: '🚫 Spam e whitelist',
    btnCatAi: '🤖 IA e ferramentas',
    btnCatAll: '📋 Visão geral',
    btnBackGuide: '🔙 Voltar ao guia',
    btnPrevStep: '⬅️ Anterior',
    btnNextStep: 'Próximo ➡️',
    btnTrySend: '✉️ Escrever 1º e-mail agora',
    catRead:
      '📬 <b>Ler e-mails</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Recebimento auto</b>: E-mails do seu domínio chegam direto aqui.\n' +
      '• <b>Códigos OTP</b>: Fixados no topo — toque para copiar.\n' +
      '• <b>Botões em cada e-mail</b>:\n' +
      '  - <code>↩️ Responder</code>: Responde ao remetente\n' +
      '  - <code>✨ Resumo IA / Traduzir</code>: Resume ou traduz na hora\n' +
      '  - <code>📋 Copiar</code> / <code>📖 Texto completo</code>: Copia ou lê tudo\n' +
      '  - <code>🔎 Buscar original</code>: Gera busca para o Gmail\n' +
      '• <b>Histórico</b>: Use 「📬 Recentes」 ou <code>/recent</code> para filtrar.',
    catSend:
      '✉️ <b>Enviar e responder</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Novo e-mail</b>: Toque em 「✉️ Escrever」 ou envie <code>/send</code> em 3 passos:\n' +
      '  1️⃣ Escolha o remetente (ou prefixo personalizado)\n' +
      '  2️⃣ Digite o destinatário (ou toque num contato)\n' +
      '  3️⃣ Digite assunto e mensagem\n' +
      '• <b>Anexos</b>: Envie fotos ou arquivos direto ao digitar o corpo.\n' +
      '• <b>Perfis</b>: Configure nome e assinatura no Painel de Controle.\n' +
      '• <b>Confirmação</b>: Revise e toque em 「🚀 Enviar」.\n' +
      '• <b>Responder</b>: Toque em 「↩️ Responder」 abaixo de qualquer e-mail.',
    catRoutes:
      '📂 <b>Rotas e backup</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Classificação auto</b>: Por prefixo (ex: <code>support@</code> → Suporte, <code>admin@</code> → Pessoal).\n' +
      '• <b>Regras</b>: Gerencie em 「📂 Rotas」 ou com <code>/add</code> e <code>/del</code>.\n' +
      '• <b>Backup</b>: Vincule seu Gmail em 「📬 Encaminhamento」.\n' +
      '• <b>Aliases Gmail</b>: Adiciona <code>+tag</code> para organizar na caixa de entrada.',
    catSpam:
      '🚫 <b>Spam e whitelist</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Promo silenciosa</b>: Newsletters chegam sem som.\n' +
      '• <b>Palavras-chave</b>: Envie <code>/keywords</code> e responda para editar; <code>/addkeywords</code> adiciona.\n' +
      '• <b>Whitelist</b>: Com <code>/whitelist</code>, remetentes confiáveis sempre tocam e pulam a IA.\n' +
      '• <b>Proteção</b>: E-mails >5 MB e anexos perigosos são bloqueados.',
    catAi:
      '🤖 <b>IA e ferramentas</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '• <b>Ajustes de IA</b>: Troque provedor, modelo ou limites em 「⚙️ Mais Ajustes → 🤖 Modelo de IA」 ou <code>/provider</code>, <code>/model</code>.\n' +
      '• <b>Chaves</b>: Atualize com <code>/setkey ai &lt;chave&gt;</code> ou <code>/setkey forward &lt;e-mail&gt;</code>.\n' +
      '• <b>Exportar</b>: 「📦 Exportar Dados」 ou <code>/export</code>.\n' +
      '• <b>Mais</b>: <code>/status</code>, <code>/lang</code>, <code>/setup</code>, <code>/cancel</code>.',
    catAll:
      '📋 <b>Visão geral</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>1️⃣ Receber</b>: E-mail chega → classificado → promo silenciosa, importante com som + cópia de backup.\n\n' +
      '<b>2️⃣ Ler</b>: Toque códigos para copiar, botões IA/texto completo ou <code>/recent</code>.\n\n' +
      '<b>3️⃣ Enviar</b>: 「✉️ Escrever」 ou 「↩️ Responder」 → texto/arquivos → 「🚀 Enviar」.\n\n' +
      '<b>4️⃣ Gerenciar</b>: No 「🎛️ Painel de Controle」 ajuste rotas, filtros, whitelist, IA e perfis.\n\n' +
      '⚡ <b>Comandos</b>: <code>/send</code> · <code>/recent</code> · <code>/menu</code> · <code>/status</code> · <code>/cancel</code>',
    tour1:
      '🎮 <b>Tutorial (1/4) · Abrir Escrever</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'Envie seu primeiro e-mail em 4 passos simples!\n\n' +
      '<b>Passo 1: Começar</b>\n' +
      '• Toque em 「✉️ Escrever」 abaixo\n' +
      '• Ou envie <code>/send</code>\n\n' +
      '<i>Toque em Próximo para escolher remetente e destinatário.</i>',
    tour2:
      '🎮 <b>Tutorial (2/4) · Remetente e Destinatário</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>Passo 2: De e Para</b>\n' +
      '1. Toque no seu <b>e-mail de envio</b> (ou 「✍️ Prefixo Personalizado」).\n' +
      '2. Digite o <b>e-mail do destinatário</b> (ex: <code>alice@example.com</code>) ou escolha um contato.\n\n' +
      '<i>Envie <code>/cancel</code> ou 「❌ Cancelar」 a qualquer momento.</i>',
    tour3:
      '🎮 <b>Tutorial (3/4) · Assunto, Texto e Arquivos</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>Passo 3: Escrever mensagem</b>\n' +
      '1. Digite o <b>assunto</b>.\n' +
      '2. Envie o <b>texto</b>.\n' +
      '💡 <i>Quer anexar fotos ou arquivos? Envie direto no chat e eles serão anexados.</i>',
    tour4:
      '🎮 <b>Tutorial (4/4) · Revisar e Enviar</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '<b>Passo 4: Confirmar</b>\n' +
      'Você verá um <b>cartão de confirmação</b>:\n' +
      '• Confira remetente, destinatário, assunto, texto e anexos.\n' +
      '• Ative ou desative sua assinatura se configurada.\n' +
      '• Toque em 「🚀 Enviar」!\n\n' +
      '👇 <b>Pronto? Teste agora mesmo:</b>',
  },

  helpCommand: {
    title: '📖 <b>【 Ajuda de Comandos cf-mail2tg-aibot 】</b>',
    menuHint: 'Toque no botão <b>[Menu]</b> no canto inferior esquerdo ou envie qualquer comando abaixo:',
    keysSectionTitle: '🔑 <b>Comandos de Status e Configuração:</b>',
    configDesc: '• <code>/config</code> - Ver status do sistema e credenciais mascaradas',
    providerDesc: '• <code>/provider</code> - Troca interativa de provedor de IA',
    modelDesc: '• <code>/model</code> - Troca interativa de versão do modelo ativo',
    setkeyAiDesc: '• <code>/setkey ai &lt;chave&gt;</code> - Atualizar chave universal de IA a quente',
    setkeyMinimaxDesc: '• <code>/setkey minimax &lt;chave&gt;</code> - Atualizar chave MiniMax a quente',
    setkeyForwardDesc: '• <code>/setkey forward &lt;email&gt;</code> - Atualizar e-mail de encaminhamento a quente',
    resetkeyDesc: '• <code>/resetkey &lt;ai|minimax|forward&gt;</code> - Redefinir sobreposição do KV para padrões',
    keywordsSectionTitle: '📋 <b>Palavras-chave de Marketing e Escudo Anti-Spam:</b>',
    keywordsDesc: '• <code>/keywords</code> - Ver e copiar todas as palavras-chave com 1 toque',
    addkeywordsDesc: '• <code>/addkeywords</code> - Adicionar palavras-chave com segurança sem sobrescrever',
    resetkeywordsDesc: '• <code>/resetkeywords</code> - Restaurar palavras-chave padrão do sistema',
    routesSectionTitle: '🔀 <b>Roteamento de Domínio e Regras de Persona:</b>',
    routesDesc: '• <code>/routes</code> - Ver todas as regras padrão ativas e personalizadas do KV',
    addDesc: '• <code>/add Tag Prefixo [Destino]</code> - Adicionar nova regra de roteamento',
    delDesc: '• <code>/del Prefixo</code> - Excluir regra de rota personalizada (com confirmação)',
    langSectionTitle: '🌐 <b>Internacionalização (i18n):</b>',
    langDesc: '• <code>/lang [código]</code> - Alternar idioma do bot e dos cards de e-mail',
    setupSectionTitle: '🛠️ <b>Assistente de Configuração Interativo:</b>',
    setupDesc: '• <code>/setup</code> - Iniciar assistente de configuração em 2 etapas',
    cancelDesc: '• <code>/cancel</code> - Cancelar sessão ou assistente ativo a qualquer momento',
    footerTip: '💡 <i>Dica: Você pode responder diretamente a qualquer mensagem de palavras-chave do Bot para editar.</i>',
  },

  configCommand: {
    title: '📊 <b>【 Status e Diagnóstico 】</b>',
    llmTitle: '🤖 <b>Classificação Inteligente de E-mails (IA):</b>',
    llmProvider: (provider: string) => `  • Provedor de IA: <b>${provider}</b>`,
    llmReady: (source: string) => `  • Status de Vínculo: ✅ Pronto ${source}`,
    llmNotConfigured: '  • Status de Vínculo: ⚪ Não configurado (Usando detecção local via regex)',
    llmMaskedKey: (key: string) => `  • Chave Mascarada: <code>${key}</code>`,
    llmModel: (model: string) => `  • Modelo: <code>${model}</code>`,
    forwardTitle: '📥 <b>Encaminhamento de Backup:</b>',
    forwardTarget: (target: string, source: string) => `  • Caixa de Destino: <code>${target}</code> ${source}`,
    forwardNotConfigured: '  • Caixa de Destino: ⚪ Não configurada (Só TG)',
    forwardAliasesActive: '  • Aliases do Gmail: ✅ Ativos (+tag)',
    forwardAliasesDisabled: '  • Aliases do Gmail: ⚪ Desativados',
    kvTitle: '🗄️ <b>Banco de Dados KV (MAIL_ROUTES_KV):</b>',
    kvConnected: '  • Conexão: ✅ Conectado',
    kvNotConnected: '  • Conexão: ❌ Não vinculado',
    kvKeywordsCount: (count: number) => `  • Palavras de Spam: <b>${count}</b>`,
    kvCustomRulesCount: (count: number) => `  • Regras Personalizadas: <b>${count}</b>`,
    securityTitle: '🛡️ <b>Políticas de Segurança:</b>',
    securityBlockAll: '  • Anexos: 🔴 Bloquear Todos (SMTP 550)',
    securityHighRiskOnly: '  • Anexos: 🟢 Bloquear apenas arriscados',
    securityMaxCap: (size: string) => `  • Limite de Tamanho: <b>${size}</b> (SMTP 552)`,
    securityMarketingPolicy: (policy: string) =>
      `  • Política de Marketing: <code>${policy === 'mute' ? 'Suprimir Push no TG (mute)' : 'Notificação Silenciosa (silent)'}</code>`,
    systemLangTitle: '🌐 <b>Idioma de Exibição do Sistema:</b>',
    systemLangDesc: (name: string, source: string) => `  • Idioma Atual: <b>${name}</b> ${source}`,
    shortcutsTitle: '💡 <b>Comandos de Atualização Rápida:</b>',
    shortcutProvider: '• <code>/provider</code> - Troca interativa de provedor de IA',
    shortcutModel: '• <code>/model</code> - Troca interativa de modelo',
    shortcutSetkeyAi: '• <code>/setkey ai &lt;API_KEY&gt;</code> - Atualizar chave universal de IA',
    shortcutSetkeyMinimax: '• <code>/setkey minimax &lt;API_KEY&gt;</code> - Atualizar chave LLM',
    shortcutSetkeyForward: '• <code>/setkey forward &lt;email&gt;</code> - Atualizar e-mail de backup',
    shortcutSetkeyResend: '• <code>/setkey resend re_...</code> - Definir chave de envio Resend',
    shortcutResetkeyMinimax: '• <code>/resetkey minimax</code> - Limpar sobreposição da chave LLM',
    shortcutResetkeyForward: '• <code>/resetkey forward</code> - Limpar sobreposição do e-mail de backup',
    shortcutResetkeyResend: '• <code>/resetkey resend</code> - Redefinir chave Resend',
    shortcutLang: '• <code>/lang</code> - Alternar idioma de exibição (10 idiomas suportados)',
    llmFreeReady: '(Edge sem chave · Pronto)',
    resendTitle: '📤 <b>【 Canal de Resposta e Envio (Resend) 】</b>',
    resendReady: (maskedKey: string, source: string) => `  • Status de envio: 🟢 Pronto <code>${maskedKey}</code> ${source}`,
    resendNotBound: '  • Status de envio: ⚪ Não definido (envie <code>/setkey resend re_...</code>)',
  },

  setkeyCommand: {
    helpTitle: '💡 <b>【 Guia de Atualização de Credenciais a Quente 】</b>',
    helpUsage: '<b>Uso:</b> <code>/setkey &lt;tipo&gt; &lt;valor&gt;</code>',
    helpAi: '• <b>Atualizar Chave Universal de IA:</b>\n  <code>/setkey ai sk-sua-chave-de-api</code>',
    helpResend: '• <b>Atualizar Chave de Envio Resend:</b>\n  <code>/setkey resend re_sua-chave-de-api</code>',
    helpMinimax: '• <b>Atualizar Chave MiniMax:</b>\n  <code>/setkey minimax sk-sua-chave-de-api</code>',
    helpForward: '• <b>Atualizar E-mail de Encaminhamento:</b>\n  <code>/setkey forward seu-email@gmail.com</code>',
    helpTip: '💡 <i>As alterações entram em vigor imediatamente na borda da Cloudflare.</i>',
    kvError: '❌ <b>Erro do Sistema:</b> MAIL_ROUTES_KV não está vinculado.',
    successAi: (maskedKey: string) =>
      `✅ <b>Chave de IA Atualizada</b>\n` +
      `Prévia: <code>${maskedKey}</code>`,
    successResend: (maskedKey: string) =>
      `✅ <b>Chave API do Resend salva!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Salva no KV. Prévia: <code>${maskedKey}</code>\n` +
      `Agora você pode responder direto pelos cartões ou usar <code>/send</code>.`,
    resendKeyEmpty: '❌ A chave não pode ficar vazia. Envie uma Resend API Key válida:',
    successMinimax: (maskedKey: string) =>
      `✅ <b>Chave de IA Atualizada</b>\n` +
      `Prévia: <code>${maskedKey}</code>`,
    successForward: (email: string) =>
      `✅ <b>E-mail de Backup Atualizado</b>\n` +
      `Destino: <code>${email}</code>\n` +
      `⚠️ <i>Verifique este endereço no Cloudflare Email Routing.</i>`,
    invalidForwardEmail: (input: string) => `❌ Formato de e-mail inválido: <code>${input}</code>`,
    unsupportedType: (type: string) =>
      `❌ <b>Tipo de configuração não suportado:</b> 「<code>${type}</code>」\nTipos suportados: <code>ai</code>, <code>resend</code>, <code>minimax</code> ou <code>forward</code>.`,
  },

  resetkeyCommand: {
    helpTitle: '💡 <b>【 Guia do Comando Resetkey 】</b>',
    helpUsage: '<b>Uso:</b> <code>/resetkey &lt;minimax|forward&gt;</code>',
    helpDesc: 'Remove a sobreposição dinâmica do KV e restaura as variáveis de ambiente padrão.',
    kvError: '❌ <b>Erro do Sistema:</b> MAIL_ROUTES_KV não está vinculado.',
    successReset: (subType: string) =>
      `🔄 <b>Configuração dinâmica de ${subType} redefinida!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Sobreposição no KV limpa. O sistema voltou aos padrões de variáveis de ambiente.`,
  },

  keywordsCommand: {
    title: '📋 <b>【 Gerenciamento de Palavras-chave de Marketing 】</b>',
    countDesc: (count: number) => `Palavras-chave ativas no momento: <b>${count}</b>.`,
    instructions:
      '💡 <b>Como editar (Copie, modifique e [Responda a esta mensagem]):</b>\n' +
      '1. Toque no bloco de código abaixo para copiar todas as palavras-chave;\n' +
      '2. Selecione <b>Responder a esta mensagem</b> (ou envie <code>setkeywords ...</code>), cole e ajuste (<b>uma palavra-chave por linha</b>);\n' +
      '3. Envie sua resposta para atualizar o banco de dados globalmente em tempo real!',
    emptyError:
      '❌ <b>Falha na Atualização:</b> Nenhuma palavra-chave válida foi detectada.\nForneça pelo menos uma palavra-chave (uma por linha).',
    kvError: '❌ <b>Erro do Sistema:</b> MAIL_ROUTES_KV não está vinculado.',
    successUpdate: (count: number, preview: string, moreCount: string) =>
      `✅ <b>${count} palavras de spam atualizadas</b>\n\n` +
      `<code>${preview}${moreCount}</code>`,
    moreItemsCount: (count: number) => ` (${count} no total)`,
    updateError: '❌ <b>Falha na Atualização:</b> Ocorreu um erro ao gravar no banco de dados KV.',
    addHelpTitle: '💡 <b>【 Guia para Adição Incremental de Palavras-chave 】</b>',
    addHelpUsage: '<b>Uso:</b> <code>/addkeywords palavra1\npalavra2</code>',
    addHelpDesc: 'Termos duplicados são descartados automaticamente. <b>Palavras-chave existentes nunca serão sobrescritas.</b>',
    successAppend: (addedCount: number, totalCount: number, preview: string) =>
      `✅ <b>${addedCount} palavras adicionadas</b> (${totalCount} no total)\n\n` +
      `<code>${preview}</code>`,
    appendError: '❌ <b>Falha ao Adicionar:</b> Erro de gravação no banco de dados.',
    resetSuccess: (count: number) =>
      `🔄 <b>【 Palavras-chave de Marketing Restauradas aos Padrões 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Restauradas as <b>${count}</b> palavras-chave padrão do sistema.`,
  },

  whitelistCommand: {
    title: '⭐ <b>【 Lista de Remetentes Confiáveis 】</b>',
    countDesc: (count: number) => `Entradas ativas na whitelist: <b>${count}</b>.`,
    instructions:
      '💡 <b>Como editar (Copie, altere e [Responda a esta mensagem]):</b>\n' +
      '1. Toque no bloco de código abaixo para copiar tudo;\n' +
      '2. Selecione <b>Responder a esta mensagem</b> (ou envie <code>setwhitelist ...</code>), cole e edite (<b>um e-mail ou @domínio por linha</b>);\n' +
      '3. Remetentes na whitelist <b>nunca serão marcados como marketing</b> e ignoram a IA para economizar cota!',
    emptyError:
      '❌ <b>Falha na atualização:</b> Nenhuma entrada válida detectada.\nInforme pelo menos um e-mail ou domínio.',
    kvError: '❌ <b>Erro de sistema:</b> Banco MAIL_ROUTES_KV não vinculado.',
    successUpdate: (count: number, preview: string, moreCount: string) =>
      `✅ <b>${count} entradas da whitelist atualizadas</b>\n\n` +
      `<code>${preview}${moreCount}</code>`,
    moreItemsCount: (count: number) => ` (${count} no total)`,
    updateError: '❌ <b>Falha na atualização:</b> Erro ao salvar no banco de dados.',
    addHelpTitle: '💡 <b>【 Como Adicionar à Whitelist 】</b>',
    addHelpUsage: '<b>Uso:</b> <code>/addwhitelist email1\nemail2</code> ou <code>/addwhitelist @domain.com</code>',
    addHelpDesc: 'As entradas serão deduplicadas e mescladas <b>sem sobrescrever</b> a lista atual.',
    successAppend: (addedCount: number, totalCount: number, preview: string) =>
      `✅ <b>${addedCount} entradas adicionadas</b> (${totalCount} no total)\n\n` +
      `<code>${preview}</code>`,
    appendError: '❌ <b>Falha ao adicionar:</b> Erro ao salvar no banco de dados.',
    resetSuccess: (count: number) =>
      `🔄 <b>【Whitelist restaurada para o padrão】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Configuração padrão restaurada; o e-mail do administrador foi mantido.`,
  },

  routesCommand: {
    title: '📋 <b>【 Regras de Roteamento de E-mail Ativas 】</b>',
    presetBaselineTitle: '🔹 <b>Personas Padrão do Sistema:</b>',
    fallbackGeneric: '• <i>(Endereços não correspondentes)</i> ➔ 🏷️ <b>Geral</b>',
    customRulesTitle: '🔸 <b>Regras Personalizadas Dinâmicas (Armazenamento KV):</b>',
    noCustomRules: '<i>(Nenhuma regra personalizada ainda. Use "add Pessoal prefixo" para adicionar uma)</i>',
    addHelpTitle: '💡 <b>【 Guia para Adicionar Regra de Rota 】</b>',
    addHelpUsage:
      '<b>Uso:</b> <code>add &lt;tag&gt; &lt;prefixo&gt; [email_encaminhamento]</code>\n\n' +
      '• <b>Tags Permitidas:</b> <code>Pessoal</code>, <code>Geral</code>, <code>Produto Gratuito</code>, <code>Produto Pago</code>, <code>Suporte Corporativo</code>\n' +
      '• <b>Prefixo:</b> ex: <code>suporte</code> mapeia para <code>suporte@seu-dominio.com</code>\n' +
      '• <b>E-mail de Encaminhamento:</b> Opcional. O padrão é o e-mail de encaminhamento principal.\n\n' +
      '<b>Exemplos:</b>\n' +
      '• <code>add Pessoal blog</code>\n' +
      '• <code>add Comercial ajuda usuario@dominio.com</code>',
    addMissingPrefix:
      '❌ <b>Falha ao Adicionar:</b> Argumento de prefixo ausente.\nUso: <code>add &lt;tag&gt; &lt;prefixo&gt; [email_encaminhamento]</code>',
    addInvalidTag: (allowed: string, input: string) =>
      `❌ <b>Falha ao Adicionar:</b> A tag deve ser uma das seguintes: [${allowed}].\nVocê forneceu: 「<code>${input}</code>」.`,
    addInvalidPrefix: (prefix: string) =>
      `❌ <b>Falha ao Adicionar:</b> O prefixo 「<code>${prefix}</code>」 é inválido. Apenas letras, números, pontos e hifens são permitidos.`,
    addSuccess: (prefix: string, tag: string, forward: string) =>
      `✅ <b>Nova Regra de Rota Adicionada com Sucesso!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `📬 <b>Prefixo de Destino:</b> <code>${prefix}</code>\n` +
      `🏷️ <b>Tag de Persona:</b> ${tag}\n` +
      `📥 <b>Destino de Encaminhamento:</b> <code>${forward || '(Apenas Push no TG)'}</code>\n\n` +
      `💡 <i>O catch-all roteará imediatamente os e-mails deste prefixo de acordo com esta regra.</i>`,
    delHelpTitle: '💡 <b>【 Guia para Excluir Regra de Rota 】</b>',
    delHelpUsage: '<b>Uso:</b> <code>del &lt;prefixo&gt;</code>\n<b>Exemplo:</b> <code>del blog</code>',
    delNotFound: (prefix: string) =>
      `⚠️ <b>Regra Não Encontrada:</b> Nenhuma regra personalizada encontrada para o prefixo <code>${prefix}</code> no KV.`,
    delConfirmPrompt: (prefix: string, tag: string, forward: string) =>
      `⚠️ <b>Confirmar Exclusão da Regra de Rota?</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `📬 <b>Prefixo:</b> <code>${prefix}</code>\n` +
      `🏷️ <b>Tag Atual:</b> ${tag}\n` +
      `📥 <b>Destino de Encaminhamento:</b> <code>${forward || '(Nenhum)'}</code>\n\n` +
      `⚠️ <i>Toque no botão abaixo para confirmar. Isso apagará permanentemente do KV!</i>`,
    delBtnConfirm: '🔴 Confirmar Exclusão',
    delBtnCancel: '⚪ Cancelar',
    delAlertDeleted: 'Excluído permanentemente do banco de dados',
    delAlertNotFound: 'Regra não encontrada',
    delSuccessText: (prefix: string) =>
      `🗑️ <b>Regra Excluída com Sucesso!</b>\n━━━━━━━━━━━━━━━━━━\nA regra de roteamento para o prefixo <code>${prefix}</code> foi completamente apagada do KV.`,
    delNotFoundText: (prefix: string) =>
      `⚠️ <b>Falha ao Excluir:</b> <code>${prefix}</code> não encontrado no banco de dados.`,
    delAlertCancelled: 'Ação cancelada',
    delCancelledText: (prefix: string) =>
      `❌ Cancelado. A regra para <code>${prefix}</code> permanece inalterada.`,
  },

  setupCommand: {
    startWizardText:
      `🚀 <b>【 Assistente de Configuração cf-mail2tg-aibot (1/2) 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Bem-vindo ao assistente rápido! Vamos configurar as credenciais principais em 2 etapas.\n` +
      `💡 <i>Digite <code>skip</code> para pular a etapa atual, ou envie <code>/cancel</code> a qualquer momento para sair.</i>\n\n` +
      `<b>Etapa 1: Configurar E-mail de Encaminhamento de Backup</b>\n` +
      `Encaminha com segurança os e-mails recebidos para sua caixa de correio principal (ex: Gmail).\n` +
      `⚠️ <i>Certifique-se de que este endereço esteja verificado em Cloudflare Email Routing ➔ Destination addresses!</i>\n\n` +
      `👉 <b>Responda diretamente com seu e-mail de destino</b> (ex: <code>seunome@gmail.com</code>), ou envie <code>skip</code>:`,
    cancelSuccess:
      `❌ <b>Assistente de Configuração Encerrado</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `A sessão ativa do assistente foi reiniciada. Você pode recomeçar quando quiser com <code>/setup</code>.`,
    skipStep1Text:
      `⏭️ <b>Configuração de e-mail de backup ignorada.</b>\n\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `🚀 <b>【 Assistente (2/2) · Provedor de IA 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>Etapa 2: Escolher Provedor de IA e Chave (Opcional)</b>\n` +
      `Usado para triagem inteligente, extração de OTP, resumos e tradução.\n` +
      `• <b>Workers AI</b>: Grátis na edge e sem chave (toque para concluir!)\n` +
      `• <b>Outros Provedores</b>: Escolha abaixo e informe sua chave API (troque quando quiser via <code>/provider</code>).\n\n` +
      `👉 Toque em um provedor abaixo ou envie <code>skip</code> para usar regras locais:`,
    formatErrorStep1: (input: string) =>
      `❌ <b>Endereço de E-mail Inválido!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Você inseriu: <code>${input}</code>\n` +
      `Forneça um formato de e-mail válido (ex: <code>meuemail@gmail.com</code>), ou envie <code>skip</code>:`,
    successStep1Text: (email: string) =>
      `✅ <b>E-mail de Encaminhamento Vinculado com Sucesso!</b>\n` +
      `Endereço de destino salvo: <code>${email}</code>\n\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `🚀 <b>【 Assistente (2/2) · Provedor de IA 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>Etapa 2: Escolher Provedor de IA e Chave (Opcional)</b>\n` +
      `Usado para triagem inteligente, extração de OTP, resumos e tradução.\n` +
      `• <b>Workers AI</b>: Grátis na edge e sem chave (toque para concluir!)\n` +
      `• <b>Outros Provedores</b>: Escolha abaixo e informe sua chave API (troque quando quiser via <code>/provider</code>).\n\n` +
      `👉 Toque em um provedor abaixo ou envie <code>skip</code> para usar regras locais:`,
    step2Card:
      `🚀 <b>【 Assistente (2/2) · Provedor de IA 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<b>Etapa 2: Escolher Provedor de IA e Chave (Opcional)</b>\n` +
      `Usado para triagem inteligente, extração de OTP, resumos e tradução.\n` +
      `• <b>Workers AI</b>: Grátis na edge e sem chave (toque para concluir!)\n` +
      `• <b>Outros Provedores</b>: Escolha abaixo e informe sua chave API (troque quando quiser via <code>/provider</code>).\n\n` +
      `👉 Toque em um provedor abaixo ou envie <code>skip</code> para usar regras locais:`,
    skipStep2Text: (fwdText: string, mmxText: string) =>
      `⏭️ <b>Configuração de IA ignorada.</b>\n\n` +
      `🎉 <b>【 Configuração Concluída! 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• E-mail de Encaminhamento: ${fwdText}\n` +
      `• Triagem de E-mails com IA: ${mmxText}\n\n` +
      `💡 <i>Você pode usar <code>/provider</code> a qualquer momento para trocar de provedor de IA.</i>`,
    keyEmptyError:
      `❌ <b>A chave de API não pode ficar vazia!</b>\nResponda com uma chave válida ou envie <code>skip</code>:`,
    successStep2Text: (maskedKey: string, fwdText: string) =>
      `✅ <b>Chave de API salva:</b> <code>${maskedKey}</code>\n\n` +
      `🎉 <b>【 Configuração Concluída! 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• E-mail de Encaminhamento: ${fwdText}\n` +
      `• Triagem de E-mails com IA: ✅ Pronto (<code>${maskedKey}</code>)\n\n` +
      `💡 <i>Toque nos botões abaixo para abrir o Painel de Controle ou o Guia.</i>`,
    kvRequiredError: `⚠️ <b>Erro do Sistema:</b> O banco de dados MAIL_ROUTES_KV não está vinculado. O assistente não pode iniciar.`,
    notConfiguredPureTg: '⚪ Não Configurado (Modo Trilha Única TG)',
    notConfiguredRegexFallback: '⚪ Não Configurado (Fallback via Regex Local)',
    readyWithMask: (masked: string) => `✅ Pronto (<code>${masked}</code>)`,
    btnWorkersAiFree: '⚡ Workers AI (Grátis · Sem Chave)',
    btnSkipStep: '⏭️ Pular etapa',
    step2FreeCompleteText: (providerName: string, model: string, fwdText: string) =>
      `✅ <b>IA gratuita ativada:</b> <b>${providerName}</b>\n\n` +
      `🎉 <b>【 Configuração Concluída! 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• E-mail de Encaminhamento: ${fwdText}\n` +
      `• Provedor de IA: <b>${providerName}</b> (<code>${model}</code>)\n` +
      `• Status da Chave: 🟢 Grátis e Pronto (Sem Chave)\n\n` +
      `💡 <i>Troque de provedor quando quiser com <code>/provider</code>.</i>`,
    step3KeyPrompt: (providerName: string, model: string) =>
      `🔑 <b>【 Assistente (2/2) · Inserir Chave API 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• Provedor escolhido: <b>${providerName}</b>\n` +
      `• Modelo padrão: <code>${model}</code>\n\n` +
      `👉 Responda com sua <b>Chave API</b> (sua mensagem será apagada por segurança) ou envie <code>skip</code> para configurar depois:`,
    successStep3Text: (providerName: string, model: string, maskedKey: string, fwdText: string) =>
      `✅ <b>Chave de API salva:</b> <code>${maskedKey}</code>\n\n` +
      `🎉 <b>【 Configuração Concluída! 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `• E-mail de Encaminhamento: ${fwdText}\n` +
      `• Provedor de IA: <b>${providerName}</b> (<code>${model}</code>)\n` +
      `• Status da IA: ✅ Pronto (<code>${maskedKey}</code>)\n\n` +
      `💡 <i>Toque nos botões abaixo para abrir o Painel de Controle ou o Guia.</i>`,
    step2InvalidProvider: '⚠️ Escolha um provedor acima, responda com <code>1~9</code> / nome, ou envie <code>skip</code>:',
    freeNoKeyStatus: '🟢 Grátis · Sem Chave (Pronto)',
  },

  emailCard: {
    intentTags: {
      验证: 'Verificação',
      营销: 'Marketing',
      告警: 'Alerta de Segurança',
      账单: 'Faturamento',
      工作: 'Trabalho',
      日常: 'Pessoal',
      业务: 'Negócios',
      通知: 'Notificação',
    },
    personaTags: {
      个人: 'Pessoal',
      客服: 'Suporte ao Cliente',
      商务: 'Comercial',
      产品: 'Produto',
      通用: 'Geral',
      免费产品: 'Produto Gratuito',
      付费产品: 'Produto Pago',
      商业支持: 'Suporte Corporativo',
    },
    newEmailTitle: (intentTag: string, targetName: string) =>
      `<b>【Novo E-mail · ${intentTag} · ${targetName}】</b>`,
    verificationCode: 'Código de Verificação',
    copyHint: 'Toque para copiar',
    businessType: 'Identidade de Rota',
    recipientDomain: 'Domínio de Destino',
    targetEmail: 'Caixa de Entrada',
    senderFrom: 'Remetente',
    authSPFDKIMPass: '🛡️ <b>Auth:</b> <code>SPF/DKIM OK</code>',
    authSPFOnly: '🛡️ <b>Auth:</b> <code>SPF OK · DKIM Ausente</code>',
    authDKIMOnly: '🛡️ <b>Auth:</b> <code>SPF Ausente · DKIM OK</code>',
    authFailed: '🚨 <b>Auth:</b> <code>SPF/DKIM Reprovado (Possível Spoof)</code>',
    authUnknown: '🛡️ <b>Auth:</b> <code>Assinatura Desconhecida</code>',
    aiRfcUnsubShortCircuit: '🏷️ <b>Regra:</b> <code>Cabeçalho de Baixa (Sem IA)</code>',
    aiWhitelistShortCircuit: '⭐ <b>Whitelist:</b> <code>Liberado (Sem IA)</code>',
    aiKeywordShortCircuit: (keyword: string) =>
      `🏷️ <b>Regra:</b> <code>Palavra [${keyword}] (Sem IA)</code>`,
    aiMarketing: '🤖 <b>Categoria:</b> <code>Marketing (Silencioso)</code>',
    aiVerification: '🤖 <b>Categoria:</b> <code>Verificação (Prioritário)</code>',
    aiSecurity: '🤖 <b>Categoria:</b> <code>Segurança (Urgente)</code>',
    aiBilling: '🤖 <b>Categoria:</b> <code>Faturamento (Sonoro)</code>',
    aiNotification: '🤖 <b>Categoria:</b> <code>Notificação (Silencioso)</code>',
    aiWork: '🤖 <b>Categoria:</b> <code>Trabalho (Sonoro)</code>',
    aiDaily: '🤖 <b>Categoria:</b> <code>Pessoal (Sonoro)</code>',
    aiImportant: '🤖 <b>Categoria:</b> <code>Importante (Sonoro)</code>',
    aiErrorFallback: (detail: string) =>
      `🤖 <b>Status IA:</b> <code>⚠️ Erro: ${detail} (Alerta Padrão)</code>`,
    aiRegexVerification: '🏷️ <b>Regra:</b> <code>Código Detectado (Sonoro)</code>',
    subjectLabel: 'Assunto',
    noSubject: '(Sem Assunto)',
    unknownSender: 'Remetente Desconhecido',
    attachmentsLabel: 'Anexos',
    attachmentsSynced: 'Sincronizado com a caixa de backup',
    attachmentsUnit: (count: number) => ` etc. (${count} arquivos no total)`,
    unnamedAttachment: 'Arquivo sem nome',
    snippetLabel: 'Trecho do E-mail',
    noTextContent: '(Sem conteúdo de texto simples)',
    snippetFolded: (max: number) => `... (Primeiros ${max} caracteres)`,
    backupStatusLabel: 'Status de Encaminhamento',
    backupSynced: (base: string, alias?: string) =>
      `<code>Encaminhado para ${base}${alias ? ` · ${alias}` : ''}</code>`,
    backupFailed: (error: string) => `<code>⚠️ Falha no encaminhamento (${error})</code>`,
    backupPureTG: '<code>Modo Só TG</code>',
    replyContactLabel: 'Responder Para',
    btnReply: '↩️ Responder',
    btnViewFull: '📖 Texto completo',
    btnLocateKeywords: '🔎 Buscar original',
    locateTitle: '🔎 <b>[ Palavras-chave para Gmail ]</b>',
    locateTip: 'Toque em um bloco abaixo para copiar e cole na busca do Gmail:',
    locateExactLabel: 'Correspondência exata (Recomendado)',
    locateFallbackLabel: 'Remetente + Assunto',
    btnOpenGmailSearch: '🌐 Buscar no Gmail Web',
  },

  securityAlerts: {
    reasonLabel: 'Motivo',
    actionLabel: 'Ação de Defesa',
    triggerLabel: 'Motivo do Disparo',
    defenseStatusLabel: 'Status da Defesa',
    sizeCapTitle: 'Gateway de E-mail · Disjuntor de Limite de Tamanho',
    sizeCapReason: (size: string, cap: string) =>
      `O tamanho do e-mail é <b>${size}</b>, excedendo o limite do gateway (${cap})`,
    sizeCapAction:
      'Rejeitado com SMTP 552. <b>Não encaminhado para o backup (0 consumo de armazenamento).</b>',
    sizeCapTip: 'Dica: Recomende ao remetente o uso de links de nuvem ou GitHub para arquivos grandes.',
    attachmentTitle: 'Gateway de E-mail · Interceptação de Blindagem de Anexos',
    attachmentReason: 'Política de segurança de anexos violada',
    attachmentDetected: 'Anexos detectados',
    attachmentAction:
      'Rejeitado com SMTP 550. <b>Não encaminhado para o backup (0 consumo de armazenamento).</b>',
    rateLimitTitle: 'Gateway de E-mail · Aviso de Limite de Frequência',
    rateLimitHighFreqSender: 'Remetente de alta frequência',
    rateLimitReason: 'A frequência de mensagens recebidas excedeu o limite da janela de tempo',
    rateLimitStatusForwarded: (base: string, alias?: string) =>
      `E-mail encaminhado com segurança para o backup (<code>${base}</code>${alias ? ` · Alias <code>${alias}</code>` : ''})`,
    rateLimitStatusFailed: (error: string) => `⚠️ Falha no encaminhamento: ${error}`,
    rateLimitStatusPureTG: 'Modo de notificação apenas TG (Sem caixa de backup)',
    rateLimitTip: 'Notificações push do Telegram foram silenciadas temporariamente para este remetente a fim de evitar spam e erros TG 429.',
  },

  replyCard: {
    promptTitle: '✉️ <b>Responder E-mail</b>',
    successTitle: '✅ <b>Resposta Enviada</b>',
    errorTitle: '❌ <b>Falha ao Enviar</b>',
    labelFrom: 'De',
    labelTo: 'Para',
    labelSubject: 'Assunto',
    labelCert: 'Message-ID',
    labelSummary: 'Resposta',
    inputPrompt: '💬 <i>Envie sua resposta abaixo (texto, foto, arquivo ou figurinha):</i>',
    cancelTip: '',
    footerNote: '',
    toastActivated: 'Modo resposta ativado. Envie sua mensagem.',
    emptyBodyError: '❌ O corpo da resposta não pode ficar vazio. Envie o texto:',
    noKeySessionTerminated: '❌ Chave API do Resend não encontrada. Sessão encerrada.',
    noKeyCard:
      `⚠️ <b>【 Chave de Envio Não Configurada 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `A chave API do Resend ainda não está vinculada.\n\n` +
      `💡 <b>Configuração rápida:</b>\n` +
      `1. Gere uma API Key em resend.com\n` +
      `2. Envie ao bot: <code>/setkey resend re_xxxxxx</code>\n` +
      `Depois disso, responda com 1 toque!`,
    replyFailedCard: (error: string) =>
      `❌ <b>【 Falha ao Enviar Resposta 】</b>\n• <b>Detalhes:</b> <code>${error}</code>`,
    sessionExpiredToast: '❌ Sessão de resposta expirada. Toque em Responder novamente',
  },

  composeCard: {
    selectSenderTitle: '✉️ <b>Escrever · Escolher Remetente</b>',
    selectSenderPrompt: 'Escolha uma identidade ou digite um prefixo:',
    selectSenderTip: '<i>💡 Toque em um botão abaixo para selecionar:</i>',
    stepToTitle: '✉️ <b>Escrever (1/3) Destinatário</b>',
    stepToPrompt: '💬 <i>E-mail do destinatário (ex: alice@example.com):</i>',
    stepToSuggestPrompt: '💡 <i>Toque em um contato sugerido ou responda com um e-mail:</i>',
    recipientTagWhitelist: '⭐ Lista branca:',
    recipientTagOutbound: '📤 Enviado:',
    recipientTagInbound: '📥 Recebido:',
    btnWhitelistContacts: (count: number) => `⭐ Lista branca (${count})`,
    btnRecentContacts: (count: number) => `🕒 Recentes (${count})`,
    btnBackSuggested: '⬅️ Voltar',
    btnPagePrev: '⬅️ Anterior',
    btnPageNext: 'Próxima ➡️',
    toViewWhitelistHeader: (count: number, page: number, totalPages: number) =>
      `• <b>⭐ Contatos da lista branca:</b> ${count} no total (Pág. ${page}/${totalPages})`,
    toViewRecentHeader: (count: number, page: number, totalPages: number) =>
      `• <b>🕒 Contatos recentes:</b> ${count} no total (Pág. ${page}/${totalPages})`,
    toViewEmptyWhitelist: 'Nenhum e-mail na lista branca',
    toViewEmptyRecent: 'Nenhum contato recente ainda',
    stepSubjectTitle: '✉️ <b>Escrever (2/3) Assunto</b>',
    stepSubjectPrompt: '💬 <i>Assunto do e-mail:</i>',
    stepBodyTitle: '✉️ <b>Escrever (3/3) Conteúdo</b>',
    stepBodyPrompt: '💬 <i>Corpo da mensagem (texto, foto, arquivo ou figurinha):</i>',
    confirmTitle: '🚀 <b>【 Confirmar Envio 】</b>',
    confirmPrompt: '<i>Envie fotos/arquivos/figurinhas para anexar mais ou toque em Enviar para confirmar</i>',
    confirmCountdownPrompt: (seconds: number) =>
      `⏳ <b>Envio automático em ${seconds}s</b>\n<i>Toque abaixo para enviar agora, pausar ou cancelar</i>`,
    confirmCountdownPausedPrompt: '⏸ <b>Envio automático pausado</b>\n<i>Confirme o envio manualmente ou cancele</i>',
    btnPauseAutoSend: '⏸ Pausar envio automático',
    toastAutoSendPaused: '⏸ Envio automático pausado; confirme manualmente',
    unconfirmedReminderCard: (to: string, subject: string, seconds: number) =>
      `⏰ <b>[ Lembrete de envio pendente ]</b>\n━━━━━━━━━━━━━━━━━━\nUm e-mail aguarda confirmação há <code>${seconds}</code>s:\n• <b>Para:</b> <code>${to}</code>\n• <b>Assunto:</b> <b>${subject}</b>\n━━━━━━━━━━━━━━━━━━\n<i>Toque abaixo para enviar ou cancelar</i>`,
    successTitle: '✅ <b>E-mail Enviado</b>',
    errorTitle: '❌ <b>Falha ao Enviar</b>',
    btnConfirmSend: '🚀 Enviar',
    btnCancel: '❌ Cancelar',
    btnCustomPrefix: '✍️ Prefixo Personalizado',
    customPrefixTitle: '✍️ <b>【 Novo E-mail · Prefixo Personalizado 】</b>',
    customPrefixPrompt: '💬 <i>Digite o prefixo desejado (ex: hello ou dev):\nO remetente será <code>&lt;prefix&gt;@domain</code></i>',
    customPrefixDomainLabel: (domain: string) => `🌐 <b>Domínio remetente:</b> <code>@${domain}</code>`,
    customPrefixBody: (domain: string) =>
      `💬 <i>Digite o prefixo desejado (ex: hello ou dev):</i>\n` +
      `O endereço será <code>&lt;prefix&gt;@${domain}</code>.\n\n` +
      `<i>(Envie /cancel ou toque em Cancelar abaixo para sair)</i>`,
    invalidEmailAlert: '❌ Formato de e-mail inválido. Tente novamente (ex: alice@example.com) ou envie /cancel.',
    invalidPrefixAlert: '❌ Prefixo inválido (use apenas letras, números, pontos, traços e sublinhados). Tente novamente ou /cancel.',
    noApiKeyAlert: '⚠️ Chave API do Resend não configurada. Não é possível enviar e-mails.',
    noKeyCard:
      `⚠️ <b>【 Chave API do Resend Não Configurada 】</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `<code>RESEND_API_KEY</code> não está configurada; não é possível enviar e-mails.\n\n` +
      `💡 <b>Guia rápido:</b>\n` +
      `1. Obtenha uma chave no <a href="https://resend.com/api-keys">Painel do Resend</a>;\n` +
      `2. Envie: <code>/setkey resend re_xxxxxx</code>;\n` +
      `3. Ou vincule <code>RESEND_API_KEY</code> no Cloudflare Workers.`,
    senderPickedToast: (sender: string) => `Remetente selecionado: ${sender}`,
    recipientPickedToast: (recipient: string) => `Destinatário selecionado: ${recipient}`,
    sessionExpiredToast: '⚠️ Sessão expirada. Comece novamente',
    invalidRecipientToast: '⚠️ Endereço de destinatário inválido',
    sameAddressToast: '⚠️ Remetente e destinatário não podem ser iguais',
    emptyBodyPrompt: '❌ O corpo do e-mail não pode ficar vazio. Envie texto ou arquivo, ou /cancel.',
    attachmentSummaryLine: (count: number, names: string, size: string) =>
      `• <b>${count} anexo(s):</b> ${names} (${size})`,
    bodyPreviewLabel: '📝 <b>Prévia do texto:</b>',
    summaryLabel: '📝 <b>Resumo do e-mail:</b>',
    errorDetailLabel: 'Detalhes do erro',
    resendErrorTip: '💡 <i>Verifique seu domínio no Resend ou confira a chave com /setkey resend.</i>',
    resendSetKeyPrompt:
      '🔑 <b>【 Definir Chave API do Resend 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      '💬 <i>Envie sua Chave API do Resend (ex: <code>re_123456789...</code>):</i>\n\n' +
      '<i>(Envie /cancel para cancelar)</i>',
    resendKeyEmptyError: '❌ A chave não pode ficar vazia. Envie uma chave válida:',
    resendKeyBound: (maskedKey: string) =>
      `✅ <b>Chave API do Resend salva!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Salva no KV. Prévia: <code>${maskedKey}</code>\n` +
      `Agora você pode usar <code>/send</code> ou responder em 1 toque.\n`,
    resendSetCmdHelp:
      '🔑 <b>【 Configurar Chave do Resend 】</b>\n' +
      '━━━━━━━━━━━━━━━━━━\n' +
      'Uso: <code>/setresend re_your-api-key</code>\n\n' +
      'Ou configure diretamente pelo menu.',
    resendSetCmdSuccess: (maskedKey: string) =>
      `✅ <b>Chave API do Resend configurada!</b>\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Prévia: <code>${maskedKey}</code>\n` +
      `Você já pode usar <code>/send</code> ou responder diretamente pelos cartões!\n`,
  },

  senderProfile: {
    btnManageProfiles: '🪪 Perfis de remetente',
    menuTitle: '🪪 <b>【 Perfis e predefinições 】</b>',
    menuDesc: 'Configure nome de exibição, despedida, cargo, contato, rodapé, Reply-To e BCC por rota. Rotas sem configuração herdam o perfil global.',
    menuNotConfigured: 'Não definido',
    menuCustomConfigured: '✅ Configurado',
    menuInheritDefault: 'Herdar padrão',
    statusLabel: 'Status',
    btnGlobalDefault: '🌐 Perfil padrão global',
    detailTitle: (target: string) => `🪪 <b>【 Perfil de remetente · ${target} 】</b>`,
    sourceCustom: 'Personalizado',
    sourceDefault: 'Herdado do padrão',
    sourceEmpty: 'Não configurado',
    labelDisplayName: 'Nome de exibição',
    labelClosing: 'Despedida',
    labelSignOff: 'Assinatura',
    labelTitleOrOrg: 'Cargo / Equipe',
    labelContact: 'Contato / URL',
    labelFooter: 'Rodapé',
    labelGreeting: 'Saudação',
    labelReplyTo: 'Reply-To',
    labelBcc: 'BCC padrão',
    notSet: '<i>Não definido</i>',
    btnEditDisplayName: '✏️ Nome de exibição',
    btnEditSignature: '✍️ Despedida e assinatura',
    btnEditTitle: '🏷️ Cargo / Equipe',
    btnEditContact: '🔗 Contato / URL',
    btnEditFooter: '📌 Rodapé',
    btnEditGreeting: '👋 Saudação',
    btnEditHeaders: '↩️ Reply-To / BCC',
    btnBulkTemplate: '📝 Modelo em lote',
    btnApplyPreset: '🎭 Aplicar predefinição',
    btnResetProfile: '🗑️ Limpar / Redefinir',
    btnBackProfiles: '🔙 Voltar aos perfis',
    presetTitle: (target: string) => `🎭 <b>【 Escolher predefinição · ${target} 】</b>`,
    presetPersonal: '👤 Pessoal',
    presetSupport: '🎧 Suporte',
    presetBusiness: '💼 Comercial',
    presetMinimal: '✨ Minimalista',
    presetApplied: (name: string) => `✅ Predefinição aplicada: ${name}`,
    resetSuccess: '✅ Perfil da rota limpo; herança padrão restaurada.',
    editFieldPrompt: (fieldLabel: string, currentVal: string) =>
      `✏️ Responda com o novo valor para <b>${fieldLabel}</b>:\nAtual: <code>${currentVal || 'Não definido'}</code>\n\n<i>💡 Envie <code>clear</code> para limpar ou /cancel para cancelar.</i>`,
    editHeadersPrompt: (replyTo: string, bcc: string) =>
      `↩️ Responda com <b>Reply-To e BCC padrão</b>:\n<code>Reply-To: ${replyTo || ''}</code>\n<code>BCC: ${bcc || ''}</code>\n\n<i>💡 Deixe em branco para limpar; separe vários BCCs por vírgula; /cancel para cancelar.</i>`,
    editSignaturePrompt: (closing: string, signOff: string) =>
      `✍️ Responda com <b>Despedida e Assinatura</b>:\n<code>Closing: ${closing || ''}</code>\n<code>Sign-off: ${signOff || ''}</code>\n\n<i>💡 Deixe em branco para limpar; se Assinatura ficar vazia usa o Nome de exibição.</i>`,
    bulkPromptTitle: (target: string) => `📝 <b>【 Modelo multilinha · ${target} 】</b>`,
    bulkPromptHint: 'Copie, edite e responda com o modelo (vazio ou <code>none</code> para limpar; /cancel para cancelar):',
    bulkSuccess: (target: string) => `✅ Perfil de <b>${target}</b> atualizado!`,
    bulkInvalidEmail: (field: string, val: string) => `❌ E-mail inválido em <b>${field}</b>: <code>${val}</code>`,
    editSuccess: (fieldLabel: string) => `✅ <b>${fieldLabel}</b> atualizado!`,
    invalidEmailError: '❌ Formato de e-mail inválido. Tente novamente:',
    togDisplayName: 'Nome',
    togSignature: 'Assinatura',
    togFooter: 'Rodapé',
    togGreeting: 'Saudação',
    togReplyTo: 'Reply-To',
    togBcc: 'BCC',
    unconfiguredSuffix: '(Vazio)',
    alertUnconfigured: (part: string) => `⚠️ "${part}" ainda não foi configurado para esta rota.`,
    alertSessionExpired: '⚠️ Este cartão de confirmação expirou. Use a janela mais recente.',
    previewFrom: 'Nome do remetente',
    previewReplyTo: 'Reply-To',
    previewBcc: 'BCC padrão',
    previewSignature: 'Prévia da assinatura',
    previewGreeting: 'Saudação',
    previewFooter: 'Prévia do rodapé',
    replyConfirmTitle: '📨 <b>【 Confirmar Resposta 】</b>',
  },

  inbox: {
    title: (page) => `📬 <b>[ E-mails Recentes · Pág. ${page} ]</b>`,
    filterSummary: (dirLabel, timeLabel, mktLabel, count) =>
      `🔎 <b>Visão:</b> ${dirLabel} · ${timeLabel} · ${mktLabel} (<b>${count}</b> total)`,
    dirInbound: 'Recebidos',
    dirAll: 'Todos',
    dirOutbound: 'Enviados',
    timeAll: 'Tudo',
    timeToday: 'Hoje',
    time7d: '7 dias',
    time30d: '30 dias',
    mktAll: 'Com promo',
    mktNonMkt: 'Sem promo',
    mktOnly: 'Só promo',
    btnHideMkt: '🚫 Ocultar promo',
    btnShowMkt: '📢 Mostrar promo',
    btnPageSize: (size) => `📄 ${size}/pág`,
    btnPrev: '⬅️ Anterior',
    btnNext: 'Próxima ➡️',
    btnRefresh: '🔄 Atualizar',
    btnExportFiltered: '📦 Exportar filtro',
    emptyList: '📭 <i>Nenhum e-mail encontrado para os filtros atuais.</i>',
    emptyPreview: '(Sem prévia)',
    dbNotReady: '⚠️ <b>D1 não vinculado:</b> Cloudflare D1 (<code>env.DB</code>) não está configurado.',
    footerTip: 'Toque em um e-mail para ver detalhes:',
    toastSentCard: '📨 Cartão de e-mail enviado',
    toastNotFound: '❌ E-mail arquivado não encontrado',
    toastSessionExpired: '⏳ Sessão expirada, atualizando...',
    toastRefreshed: '🔄 Atualizado',
    replayArchiveBadge: (timeStr) => `🕰️ <b>Arquivado:</b> <code>${timeStr}</code>`,
    time90d: '90 dias',
    authAll: 'Todos',
    authVerified: 'SPF+DKIM OK',
    authUnverified: 'Não verificado',
    btnFilterPanel: '🔍 Filtros',
    btnClearFilters: '🧹 Limpar filtros',
    btnBackFilter: '🔙 Voltar aos filtros',
    btnFilterTime: 'Período',
    btnFilterRoute: 'Rota',
    btnFilterIntent: 'Categoria',
    btnFilterAttr: 'Atrib. / Dir.',
    btnFilterSender: 'Remetente',
    btnFilterKeyword: 'Palavra',
    btnApplyFilters: (count) => `✅ Ver resultados (${count})`,
    filterPanelTitle: '🔍 <b>Filtros de E-mail</b>',
    filterMatchedCount: (count) => `📊 <b>Encontrados:</b> <b>${count.toLocaleString('en-US')}</b> e-mails`,
    filterAllRoutes: 'Todas as rotas',
    filterAllIntents: 'Todas',
    filterUnlimited: 'Qualquer',
    filterNone: 'Nenhum',
    badgeAll: 'Todos',
    badgeSet: 'Definido',
    badgeUnlimited: 'Todos',
    badgeNone: 'Não',
    labelTime: 'Período',
    labelDirection: 'Direção',
    labelRoutes: 'Rota destino',
    labelSender: 'Remetente/Domínio',
    labelIntents: 'Categoria',
    labelAttributes: 'Promo/Auth',
    labelKeyword: 'Palavra-chave',
    subMenuTimePrompt: '📅 <b>[ Selecionar Período ]</b>\n━━━━━━━━━━━━━━━━━━\nEscolha um período ou intervalo UTC:',
    subMenuRoutePrompt: '🔀 <b>[ Filtrar por Rota (múltipla escolha) ]</b>\n━━━━━━━━━━━━━━━━━━\nMarque prefixos ou digite um e-mail:',
    subMenuSenderPrompt: '👤 <b>[ Filtrar por Remetente (múltipla escolha) ]</b>\n━━━━━━━━━━━━━━━━━━\n🕒 Recentes / 🔥 Frequentes (toque para escolher ou digite):',
    subMenuIntentPrompt: '🏷️ <b>[ Filtrar por Categoria (múltipla escolha) ]</b>\n━━━━━━━━━━━━━━━━━━\nSelecione categorias (nenhuma = todas):',
    btnManualSenderInput: '✏️ Digitar e-mail/@domínio',
    btnClearSender: '🧹 Limpar remetente',
    noSenderSuggestions: 'Sem histórico; toque abaixo para digitar.',
    subMenuAttrPrompt: '🛡️ <b>[ Atributos, Auth e Direção ]</b>\n━━━━━━━━━━━━━━━━━━\nToque abaixo para alternar:',
    inputPromptDate: '📅 <b>[ Intervalo UTC Personalizado ]</b>\n━━━━━━━━━━━━━━━━━━\nEx.: <code>2026-11-01 ~ 2026-12-09</code> ou <code>2026-12-01</code>\n<code>clear</code> para limpar, <code>/cancel</code> para cancelar.',
    inputPromptSender: '👤 <b>[ Remetente / Domínio ]</b>\n━━━━━━━━━━━━━━━━━━\nEx.: <code>@github.com</code> ou <code>billing@stripe.com</code>\n<code>clear</code> para limpar, <code>/cancel</code> para cancelar.',
    inputPromptKeyword: '🔍 <b>[ Palavra-chave ]</b>\n━━━━━━━━━━━━━━━━━━\nBusca em assunto, texto e resumo IA:\n<code>clear</code> para limpar, <code>/cancel</code> para cancelar.',
    inputPromptRoute: '🔀 <b>[ Prefixo de Rota ou Destinatário ]</b>\n━━━━━━━━━━━━━━━━━━\nEx.: <code>support, billing</code> ou <code>vip@example.com</code>\n<code>clear</code> para limpar, <code>/cancel</code> para cancelar.',
    btnCancelInput: '❌ Cancelar entrada',
    toastFiltersCleared: '🧹 Filtros limpos',
    btnViewInbox: '📬 Recentes',
  },

  attachments: {
    unsupportedType: (ext: string) =>
      `Tipo de arquivo não suportado (.${ext || 'nenhum'}). Permitidos: Imagens, PDF, TXT/MD/CSV/JSON, ZIP, Office`,
    fileTooLarge: (sizeMb: string, maxMb: number) =>
      `Arquivo muito grande (${sizeMb}MB). Máximo por anexo: ${maxMb}MB`,
    magicMismatchPhoto: 'Falha na verificação do conteúdo da imagem',
    magicMismatchExt: (ext: string) => `O conteúdo do arquivo não corresponde à extensão .${ext}`,
    telegramTooBig: 'Arquivo excede o limite de download de 20MB do Telegram Bot',
    telegramFetchFailed: 'Não foi possível obter o arquivo do Telegram, reenvie',
    exceedsLimit: (limitMb: string) => `Arquivo muito grande, excede o limite de ${limitMb}MB`,
    downloadFailed: 'Falha ao baixar arquivo, reenvie',
    emptyFile: 'O arquivo está vazio',
    downloadTimeout: 'Tempo esgotado ou erro de rede ao baixar anexo, tente novamente',
    dbNotBound: '❌ Banco D1 não vinculado; não é possível armazenar anexos.',
    outboundDisabled: 'Anexos de saída desativados pelo administrador',
    tooManyAttachments: (max: number) => `❌ Máximo de ${max} anexos suportados. Envie ou limpe primeiro.`,
    retryOrCancel: 'Reenvie ou toque em Cancelar.',
    clearedPrompt: '🗑 Anexos limpos. Envie o texto ou novos arquivos.',
    emptyBodyAndAttachments: '❌ Corpo e anexos vazios. Toque em Responder novamente.',
    inboundPhotoLabel: 'Foto Anexa',
    inboundDocLabel: 'Anexo de E-mail',
    inboundEmailSubjectLabel: 'E-mail:',
    inboundAlbumHeader: (count: number) => `🖼️ <b>Fotos Anexas do E-mail (${count})</b>`,
    inboundPushReport: (delivered: number, total: number, skipped: number) =>
      `📎 Anexos enviados: ${delivered}/${total}${skipped > 0 ? ` (${skipped} ignorado(s) por limite; cópia completa encaminhada ao e-mail de backup)` : ''}`,
    archiveTag: '[Anexo]',
  },

  common: {
    kvNotReady: '⚠️ Banco KV não está pronto',
    sessionExpired: '❌ Sessão expirada',
    contextExpired: '❌ Contexto do e-mail expirado ou não encontrado',
    sendingEmail: '🚀 Enviando e-mail...',
    resendNotSet: '⚠️ Chave API do Resend não configurada',
    aiNotConfigured: '⚠️ Modelo de IA ou chave API não configurados',
    btnRetry: '🔁 Tentar novamente',
    btnRetrySend: '🔁 Reenviar',
    btnResendCompose: '✉️ Escrever de novo',
    btnBindResendKey: '🔑 Configurar Resend',
    btnNewEmail: '✉️ Novo E-mail',
    btnClearAttachments: '🗑 Limpar anexos',
    toastAttachmentsCleared: '🗑 Anexos limpos',
    unknownError: 'Erro desconhecido',
    noSubject: '(Sem assunto)',
    noBody: '(Sem conteúdo)',
    idleTextPrompt: '💡 <b>Dica:</b> Nenhuma sessão ativa encontrada (pode ter expirado ou sido concluída).\n\nToque abaixo ou envie <code>/send</code> para escrever um e-mail:',
    attachmentFailedTitle: '❌ <b>Falha ao processar anexo</b>',
    defaultForwardTarget: 'Destino padrão',
    routeNotFoundToast: '❌ Rota não encontrada',
  },

  emailActions: {
    btnAiSummary: '🤖 Resumo IA',
    btnAiTranslate: '🌐 Traduzir IA',
    btnCopyBody: '📋 Copiar texto',
    toastCachedSummary: '⚡ Resumo de IA em cache carregado',
    toastSummarizing: '🤖 Gerando resumo com IA, aguarde...',
    cacheSummaryProvider: 'Resumo IA (Cache)',
    toastCachedTranslation: '⚡ Tradução em cache carregada',
    toastTranslating: '🌐 Traduzindo e-mail com IA, aguarde...',
    cacheTranslationProvider: 'Tradução IA (Cache)',
    summaryCardTitle: '🤖 <b>【 Resumo Inteligente IA 】</b>',
    summaryCardFooter: (provider: string) => `⚡ <i>Resumido por ${provider}</i>`,
    summaryFailedCard: (error: string, timeoutSec: number, maxChars: string, maxTokens: number) =>
      `❌ <b>【 Falha no Resumo IA 】</b>\n━━━━━━━━━━━━━━━━━━\nMotivo: <code>${error}</code>\nLimites: <code>${timeoutSec}s / ${maxChars} car. / ${maxTokens} tokens</code>\nTente novamente mais tarde ou aumente os limites abaixo.`,
    translateCardTitle: '🌐 <b>【 Tradução Completa IA 】</b>',
    translateCardPagedTitle: (page: number, total: number) => `🌐 <b>【 Tradução (${page}/${total}) 】</b>`,
    translateOrigSubject: '📌 <b>Original:</b>',
    translateTransSubject: '✨ <b>Traduzido:</b>',
    translateTruncatedNote: '\n\n...(Texto truncado; restante enviado em partes)',
    translateCardFooter: (provider: string) => `⚡ <i>Traduzido por ${provider}</i>`,
    translateFailedCard: (error: string, timeoutSec: number, maxChars: string, maxTokens: number) =>
      `❌ <b>【 Falha na Tradução IA 】</b>\n━━━━━━━━━━━━━━━━━━\nMotivo: <code>${error}</code>\nLimites: <code>${timeoutSec}s / ${maxChars} car. / ${maxTokens} tokens</code>\nTente novamente mais tarde ou aumente os limites abaixo.`,
    aiNotConfiguredSummaryCard:
      `⚠️ <b>【 Modelo ou Chave IA Não Configurados 】</b>\n━━━━━━━━━━━━━━━━━━\nNão foi possível resumir o e-mail.\n\n💡 <b>Configuração rápida:</b>\n1. Ative o Workers AI gratuito (sem chave)\n2. Ou acesse <code>/start</code> ➔ <b>🤖 Modelo IA</b> para definir sua chave.`,
    aiNotConfiguredTranslateCard:
      `⚠️ <b>【 Modelo ou Chave IA Não Configurados 】</b>\n━━━━━━━━━━━━━━━━━━\nNão foi possível traduzir o e-mail.\n\n💡 <b>Configuração rápida:</b>\n1. Ative o Workers AI gratuito (sem chave)\n2. Ou acesse <code>/start</code> ➔ <b>🤖 Modelo IA</b> para definir sua chave.`,
    toastCopyReady: '📋 Toque no bloco de código abaixo para copiar!',
    copyTitle: '📋 <b>【 Área de Cópia do E-mail 】</b>',
    copyHint: '💡 <i>Toque no bloco de texto abaixo no Telegram para copiar tudo:</i>',
    copyTruncatedNote: '\n\n... (Truncado; toque em Ver Completo para ler tudo)',
    emptyBodyText: '(E-mail sem corpo de texto)',
    toastDeliveringDoc: '🔒 Enviando documento HTML completo...',
    docCaptionTitle: '📄 <b>【 E-mail Completo (Entrega Segura E2E) 】</b>',
    docCharCount: (count: number) => `📊 <b>Tamanho:</b> ~${count} caracteres`,
    docSecurityNote: '🔒 <i>Entregue diretamente no Telegram sem exposição pública. Abra localmente em modo offline.</i>',
    fallbackReaderTitle: '📖 <b>【 Leitor no Chat (Zero Exposição Pública) 】</b>',
    fallbackReaderNote: '💡 <i>O visualizador web público foi desativado por segurança. Use os botões abaixo para paginar ou copiar:</i>',
    btnInChatRead: '📖 Ler no chat',
    btnInChatReadPage1: '📖 Ler no chat (Pág. 1)',
    btnExtractPlain: '📋 Extrair texto puro',
    btnSendFullHtml: '📥 Enviar HTML completo',
    toastLoadingPage: (page: number, total: number) => `📄 Carregando página ${page}/${total}...`,
    pageReaderTitle: (page: number, total: number) => `📖 <b>【 Leitor no Chat · Pág. ${page}/${total} 】</b>`,
    pageReaderStats: (start: number, end: number, total: number) =>
      `📊 <i>Exibindo caracteres ${start}–${end} de ${total} · Sem exposição pública</i>`,
    btnPrevPage: '⬅️ Anterior',
    btnNextPage: 'Próxima ➡️',
    webPageTitleSuffix: 'E-mail Completo',
    webPageBanner: '<b>Visualização Segura E2E</b> · Zero Exposição Pública · Sandbox Offline · Rastreadores bloqueados por CSP',
    webPageToLabel: 'Para',
    webPageAttachmentsTitle: (count: number) => `📎 Anexos (${count})`,
    webPageFooter: 'cf-mail2tg-aibot · Visualização Segura E2E · Entrega direta via Telegram',
    webPageCopyBtn: 'Copiar todo o texto',
    webPageCopiedBtn: 'Copiado ✓',
  },

  aiMenu: {
    title: '🤖 <b>【 Motor de Triagem IA 】</b>',
    labelProvider: 'Provedor',
    labelModel: 'Modelo ativo',
    labelKeyStatus: 'Status da chave',
    labelLimits: 'Limites',
    labelFeatures: 'Destaques',
    keyReady: '🟢 Configurada',
    keyFree: '🟢 Grátis (Sem Chave)',
    keyUnbound: '⚪ Não definida',
    limitsSummary: (sec: number, chars: string, tokens: string) => `${sec}s · ${chars} car. · ${tokens} tokens`,
    menuTip: '💡 <i>Toque em um provedor abaixo para trocar na hora, ou ajuste modelos e limites:</i>',
    toastSwitchedProvider: (name: string) => `Trocado para ${name}`,
    providerSwitchedSuccess: '✅ <b>Provedor alterado com sucesso!</b>',
    modelMenuTip: '<i>💡 Toque em um modelo recomendado para trocar:</i>',
    toastSwitchedModel: (model: string) => `Modelo alterado para ${model}`,
    modelUpdated: (model: string) => `✅ <b>Modelo atualizado para:</b> <code>${model}</code>`,
    modelMenuMoreTip: '<i>💡 Escolha outro modelo abaixo se desejar:</i>',
    setAiKeyPrompt: (provider: string) =>
      `🔑 <b>【 Definir Chave API 】</b>\n━━━━━━━━━━━━━━━━━━\nProvedor atual: <b>${provider}</b>\n\nResponda com sua Chave API (ex: <code>sk-...</code>):\n<i>(Nota: Workers AI é gratuito e dispensa chave)</i>`,
    toastKeyCleared: 'Chave API personalizada removida',
    keyClearedNote: '✅ <b>Chave personalizada removida; padrões restaurados.</b>',
    keyEmptyError: '❌ A chave não pode ficar vazia. Envie uma Chave API válida:',
    keySavedSuccess: (masked: string) =>
      `✅ <b>Chave API de IA salva!</b>\n━━━━━━━━━━━━━━━━━━\nSalva no KV. Prévia: <code>${masked}</code>\nSerá usada imediatamente.`,
    providerFreeReady: '• Status: 🟢 Modo edge gratuito pronto (Sem chave)',
    providerReplyTip: '💡 <i>Responda com o número <b>1~9</b> para trocar ou /cancel para sair.</i>',
    providerActiveMark: ' ✓ [Atual]',
    modelRecommendedMark: ' ⭐ [Recomendado]',
    modelEmptyList: '(Sem lista predefinida; digite o nome do modelo)',
    modelReplyTip: (count: number) => `💡 <i>Responda com <b>1~${count}</b> ou um ID de modelo, ou /cancel para sair.</i>`,
    limitsTitle: '⚙️ <b>【 Limites de Tempo e Contexto IA 】</b>',
    limitsTimeoutLabel: 'Tempo limite',
    limitsContextLabel: 'Tamanho máx. contexto',
    limitsTokensLabel: 'Tokens máx. saída',
    limitsSourceCustom: 'Personalizado',
    limitsSourceEnv: 'Env',
    limitsSourceDefault: 'Padrão',
    limitsSecUnit: (sec: number) => `${sec}s`,
    limitsCharUnit: (chars: string) => `${chars} car.`,
    limitsTip: '💡 <i>Padrões generosos ativos (120s / 50k car. / 8.192 tokens). Ajuste ou ative o modo máximo:</i>',
    btnTimeout: '⏱️ Tempo limite',
    btnContext: '📏 Contexto',
    btnTokens: '📤 Tokens saída',
    btnMaxMode: '🚀 Modo Máximo',
    btnResetDefault: '🔄 Restaurar',
    btnBackLimits: '🔙 Voltar aos Limites',
    timeoutSubTitle: '⏱️ <b>【 Definir Tempo Limite IA 】</b>',
    contextSubTitle: '📏 <b>【 Definir Contexto Máx. IA 】</b>',
    tokensSubTitle: '📤 <b>【 Definir Tokens Máx. IA 】</b>',
    currentValLabel: 'Valor atual',
    presetOrCustomTip: '💡 <i>Escolha uma predefinição ou toque em Personalizado:</i>',
    btnCustomTimeout: '✏️ Segundos (10~600s)',
    btnCustomContext: '✏️ Caracteres (1k~500k)',
    btnCustomTokens: '✏️ Tokens (512~65536)',
    presetTimeoutLabel: (sec: number, isDefault?: boolean, mins?: number) =>
      `${sec}s${isDefault ? ' (Padrão)' : mins ? ` (${mins}m)` : ''}`,
    presetContextLabel: (chars: string, isDefault?: boolean) =>
      `${chars} car.${isDefault ? ' (Padrão)' : ''}`,
    presetTokenLabel: (tokens: string, isDefault?: boolean) =>
      isDefault ? `${tokens} (Padrão)` : `${tokens} tokens`,
    toastSetTimeout: (sec: number) => `Tempo limite definido para ${sec}s`,
    toastSetContext: (chars: string) => `Contexto definido para ${chars} car.`,
    toastSetTokens: (tokens: string) => `Saída definida para ${tokens} tokens`,
    toastMaxMode: '🚀 Modo Máximo ativado',
    toastResetDefaults: '🔄 Limites padrão restaurados',
    noticeLimitsUpdated: '✅ <b>Limites de IA atualizados e ativos!</b>',
    noticeMaxMode: '🚀 <b>Modo Máximo ativado (300s / 200k car. / 32.768 tokens)!</b>',
    noticeResetDefaults: '🔄 <b>Limites padrão restaurados (120s / 50k car. / 8.192 tokens)!</b>',
    noticeCustomSaved: '✅ <b>Limite personalizado salvo!</b>',
    customTimeoutPrompt: '⏱️ <b>【 Tempo Limite Personalizado 】</b>\n━━━━━━━━━━━━━━━━━━\nDigite os segundos (<code>10</code> ~ <code>600</code>, ex: <code>180</code>):',
    customContextPrompt: '📏 <b>【 Contexto Máx. Personalizado 】</b>\n━━━━━━━━━━━━━━━━━━\nDigite o máx. de caracteres (<code>1000</code> ~ <code>500000</code>, ex: <code>100000</code>):',
    customTokensPrompt: '📤 <b>【 Tokens Máx. Personalizados 】</b>\n━━━━━━━━━━━━━━━━━━\nDigite o máx. de tokens (<code>512</code> ~ <code>65536</code>, ex: <code>16384</code>):',
    customTimeoutError: (minSec: number, maxSec: number) => `❌ Inválido. Digite segundos entre <code>${minSec}</code> e <code>${maxSec}</code>:`,
    customContextError: (min: number, max: number) => `❌ Inválido. Digite caracteres entre <code>${min}</code> e <code>${max}</code>:`,
    customTokensError: (min: number, max: number) => `❌ Inválido. Digite tokens entre <code>${min}</code> e <code>${max}</code>:`,
  },

  exportPanel: {
    title: '📦 <b>【 Arquivo Seguro e Exportação de Dados 】</b>',
    securityNotReadyBanner:
      '🛑 <b>Bloqueio de segurança:</b> <code>TELEGRAM_WEBHOOK_SECRET</code> não configurado. Exportação bloqueada.',
    dbNotReadyBanner: '⚠️ <b>D1 não vinculado:</b> Cloudflare D1 (<code>env.DB</code>) não configurado.',
    dbMigrateHint: '💡 Configure <code>d1_databases</code> no <code>wrangler.jsonc</code> e aplique as migrações.',
    labelPartition: 'Partição',
    labelTime: 'Período',
    labelDirection: 'Direção',
    labelRoutes: 'Rotas',
    labelIntents: 'Categorias',
    labelAttributes: 'Atributos',
    labelSender: 'Remetente/Domínio',
    labelKeyword: 'Palavra-chave',
    labelFormat: 'Formato',
    labelScope: 'Escopo',
    matchedSummary: (count: string, size: string) => `📊 <b>Resultados:</b> <b>${count}</b> e-mails <i>(aprox. ${size})</i>`,
    securityFooter: '🔒 <i>Zero exposição pública: envio direto em chat privado criptografado, divisão automática em 15MB.</i>',
    timeAll: 'Tudo',
    timeToday: 'Hoje',
    time7d: '7 dias',
    time30d: '30 dias',
    time90d: '90 dias',
    dirInbound: 'Só Entrada',
    dirOutbound: 'Só Saída',
    dirAll: 'Todos (Entr. + Saída)',
    allRoutes: 'Todas as rotas',
    allIntents: 'Todas',
    mktExclude: 'Sem Promo',
    mktOnly: 'Só Promo',
    mktAll: 'Qualquer',
    authVerified: 'SPF+DKIM OK',
    authUnverified: 'Não verificado',
    authAll: 'Qualquer',
    fwdForwarded: 'Encaminhado',
    fwdFailed: 'Falhou',
    fwdNone: 'Não encaminhado',
    fwdAll: 'Qualquer',
    unlimited: 'Qualquer',
    none: 'Nenhum',
    scopeMetadata: 'Só Metadados (Cabeçalhos + Resumo IA)',
    scopeFull: 'Conteúdo Completo (Corpo + Resumo IA)',
    formatAllLabel: 'Todos os 3 formatos',
    badgeItems: (count: number) => `${count} sel.`,
    badgeAll: 'Todos',
    badgeSet: 'Definido',
    badgeMetadata: 'Metadados',
    badgeFull: 'Completo',
    btnTime: (label: string) => `📅 Período: ${label}`,
    btnRoute: (badge: string) => `🔀 Rota: ${badge}`,
    btnIntent: (badge: string) => `🏷️ Categoria: ${badge}`,
    btnAttr: '🛡️ Atrib. / Dir.',
    btnSender: (badge: string) => `👤 Remetente: ${badge}`,
    btnKeyword: (badge: string) => `🔍 Palavra: ${badge}`,
    btnFormat: (label: string) => `📄 Formato: ${label}`,
    btnScope: (badge: string) => `📐 Escopo: ${badge}`,
    btnRunFiltered: (count: number) => `🚀 Exportar filtrados (${count})`,
    btnAllConfirm: '⚡ Exportar tudo',
    btnReset: '🔄 Redefinir filtros',
    btnBackPanel: '🔙 Voltar ao painel',
    btnTimeAll: '♾️ Todo o período',
    btnTimeToday: '📆 Hoje (UTC)',
    btnTime7d: '🕒 Últimos 7 dias',
    btnTime30d: '🗓️ Últimos 30 dias',
    btnTime90d: '📚 Últimos 90 dias',
    btnTimeCustom: '✏️ Intervalo personalizado',
    btnManualRoute: '✏️ Digitar rota/e-mail',
    btnClearRoute: '🧹 Limpar rotas',
    btnClearIntent: '🧹 Limpar categorias',
    attrMktExclude: '🚫 Sem Promo',
    attrMktOnly: '📢 Só Promo',
    attrMktAll: '♾️ Promo: Todos',
    attrAuthVerified: '🛡️ Só SPF+DKIM OK',
    attrAuthUnverified: '⚠️ Só não verificados',
    attrAuthAll: '♾️ Auth: Todos',
    attrFwdForwarded: '✅ Só Encaminhados',
    attrFwdFailed: '❌ Só Falhas',
    attrFwdNone: '⚪ Não encaminhados',
    attrFwdAll: '♾️ Encam.: Todos',
    attrDirInbound: '📥 Só Entrada',
    attrDirOutbound: '📤 Só Saída',
    attrDirAll: '♾️ Direção: Todos',
    btnFmtAll: '📦 Todos os 3 formatos',
    btnAllCsv: '📊 Tudo CSV',
    btnAllJson: '🧬 Tudo JSON',
    btnAllMd: '📝 Tudo Markdown',
    btnAllThree: '📦 Tudo (3 formatos)',
    btnCancelBack: '❌ Cancelar',
    btnResumeExport: '▶️ Retomar exportação',
    btnReturnPanel: '📦 Voltar ao painel',
    btnCancelInput: '❌ Cancelar entrada',
    errDateFormat: 'Formato inválido. Use <code>YYYY-MM-DD</code> ou <code>YYYY-MM-DD ~ YYYY-MM-DD</code>.',
    errCalendarDate: 'Data de calendário inválida.',
    errDateOrder: 'A data inicial não pode ser posterior à final.',
    errSecurityBlocked: '🛑 <b>Exportação bloqueada:</b> <code>TELEGRAM_WEBHOOK_SECRET</code> ausente.',
    errDbNotReady: '⚠️ <b>Não é possível exportar:</b> Cloudflare D1 (<code>env.DB</code>) não está vinculado.',
    errLocked: (sec: number) => `⏳ Outra exportação está em andamento. Tente novamente em ~${sec}s.`,
    errCooldown: (sec: number) => `🕒 Em intervalo de espera. Tente novamente em ${sec}s.`,
    docTitle: (part: number) => `📦 <b>Exportação Segura</b> (Parte ${part})`,
    docMeta: (fmt: string, count: number, size: string) => `• Formato: <code>${fmt}</code> | Registros: <b>${count}</b> | Tamanho: <code>${size}</code>`,
    docFilter: (summary: string) => `• Filtro: <i>${summary}</i>`,
    emptyMatched: '📭 <b>Nenhum e-mail encontrado.</b> Ajuste os filtros e tente novamente.',
    receiptTitle: (icon: string) => `${icon} <b>【 Recibo de Auditoria da Exportação 】</b>`,
    receiptCount: (count: number) => `• <b>E-mails exportados:</b> <b>${count}</b>`,
    receiptFiles: (files: number, parts: number) => `• <b>Arquivos gerados:</b> <code>${files}</code> (${parts} parte(s))`,
    receiptFilter: (summary: string) => `• <b>Filtros:</b> <i>${summary}</i>`,
    receiptElapsed: (ms: number) => `• <b>Duração:</b> <code>${ms} ms</code>`,
    receiptWarn: (failures: number) => `• <b>⚠️ Aviso:</b> <code>${failures}</code> parte(s) falharam no envio ao Telegram.`,
    receiptSafe: '• <b>Segurança:</b> <i>Entregue diretamente em chat privado sem exposição pública.</i>',
    receiptResumeTip: '⏭️ <i>Limite atingido. Cursor salvo — toque abaixo para continuar.</i>',
    quickUsageHint: '💡 <b>Exportação rápida:</b> <code>/export [all|today|7d|30d|90d] [csv|json|md|all]</code>\nExemplo: <code>/export 7d json</code> ou use o painel:',
    quickStarting: (timeArg: string, fmtArg: string) => `⏳ Gerando exportação (<code>${timeArg} / ${fmtArg}</code>)...`,
    toastSecurityLocked: '🛑 Webhook Secret ausente; exportação bloqueada',
    toastReset: 'Filtros redefinidos',
    toastScopeMetadata: 'Alterado para Só Metadados',
    toastScopeFull: 'Alterado para Conteúdo Completo',
    subMenuTimePrompt: '📅 <b>【 Selecionar Período 】</b>\n━━━━━━━━━━━━━━━━━━\nEscolha um período ou intervalo UTC:',
    toastInvalidTime: 'Período inválido',
    toastTimeUpdated: 'Período atualizado',
    subMenuRoutePrompt: '🔀 <b>【 Filtrar por Rota / Destino 】</b>\n━━━━━━━━━━━━━━━━━━\nToque nos prefixos ou digite um e-mail:',
    toastRouteCleared: 'Filtro de rota limpo',
    subMenuIntentPrompt: '🏷️ <b>【 Filtrar por Categoria IA 】</b>\n━━━━━━━━━━━━━━━━━━\nSelecione categorias (nenhuma = todas):',
    toastInvalidIntent: 'Categoria inválida',
    toastIntentCleared: 'Categorias limpas',
    subMenuAttrPrompt: '🛡️ <b>【 Atributos, Auth e Direção 】</b>\n━━━━━━━━━━━━━━━━━━\nToque nos botões para alternar filtros:',
    subMenuFmtPrompt: '📄 <b>【 Selecionar Formato 】</b>\n━━━━━━━━━━━━━━━━━━\nExporte CSV / JSON / Markdown ou os 3 juntos:',
    toastInvalidFmt: 'Formato inválido',
    toastFmtSelected: (fmt: string) => `Formato selecionado: ${fmt}`,
    toastKvSessionNeeded: '⚠️ Sessão KV necessária',
    inputPromptDate: '📅 <b>【 Inserir Intervalo UTC 】</b>\n━━━━━━━━━━━━━━━━━━\nExemplo:\n• <code>2026-11-01 ~ 2026-12-09</code>\n• <code>2026-12-01</code> <i>(um dia)</i>\n<code>clear</code> para limpar, <code>/cancel</code> para sair.',
    inputPromptSender: '👤 <b>【 Inserir Remetente / Domínio 】</b>\n━━━━━━━━━━━━━━━━━━\nE-mail, domínio ou <code>@domínio</code> (separados por vírgula):\n• <code>@github.com</code>\n<code>clear</code> para limpar, <code>/cancel</code> para sair.',
    inputPromptKeyword: '🔍 <b>【 Inserir Palavra-chave 】</b>\n━━━━━━━━━━━━━━━━━━\nTermo para buscar no assunto, corpo ou resumo:\n<code>clear</code> para limpar, <code>/cancel</code> para sair.',
    inputPromptRoute: '🔀 <b>【 Inserir Prefixo ou E-mail 】</b>\n━━━━━━━━━━━━━━━━━━\nSepare múltiplos por vírgula:\n• <code>support, billing</code>\n<code>clear</code> para limpar, <code>/cancel</code> para sair.',
    allConfirmPrompt: (count: string, size: string) =>
      `⚡ <b>【 Confirmar Exportação Completa 】</b>\n━━━━━━━━━━━━━━━━━━\nExportará <b>todos os e-mails arquivados</b> (<b>${count}</b>, ~<code>${size}</code>).\n\nEscolha o formato:`,
    toastStartingAll: '⚡ Iniciando exportação completa...',
    toastStartingRun: '🚀 Consultando e gerando arquivos...',
    toastKvUnavailable: '⚠️ KV indisponível',
    toastResumeExpired: '❌ Cursor expirado. Inicie nova exportação',
    toastResuming: '▶️ Retomando exportação...',
    toastResumeReadError: '❌ Falha ao ler cursor',
  },

  sources: {
    kvOverride: '(Sobrescrita KV)',
    envDefault: '(Padrão de Ambiente)',
  },
};
