<div align="center">

# 📬 cf-mail2tg-aibot

**Bot de IA de E-mail para Telegram auto-hospedado, gratuito e de nível de produção com Cloudflare Workers e LLM.**  
*Gateway inteligente de recebimento de e-mails, triagem com IA e extração de códigos com 1 toque no Telegram.*

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![Telegram Bot API](https://img.shields.io/badge/Telegram-Bot%20API-2CA5E0?logo=telegram&logoColor=white)](https://core.telegram.org/bots/api)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vitest](https://img.shields.io/badge/Tests-310%20Passed-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev/)
[![i18n](https://img.shields.io/badge/i18n-10%20Languages-blueviolet)](#-6--suporte-a-10-idiomas-principais-i18n-e-troca-instantânea)
[![Zero Cost](https://img.shields.io/badge/Cost-%240%2Fmo%20Free-brightgreen)](#-custo-zero-e-garantia-de-cota-gratuita)

<p align="center">
  <a href="./README.md">English</a> •
  <a href="./README.zh-CN.md">简体中文</a> •
  <a href="./README.zh-TW.md">繁體中文</a> •
  <a href="./README.ja-JP.md">日本語</a> •
  <a href="./README.ko-KR.md">한국어</a> •
  <b>Português</b> •
  <a href="./README.ru-RU.md">Русский</a> •
  <a href="./README.es-ES.md">Español</a> •
  <a href="./README.fr-FR.md">Français</a> •
  <a href="./README.de-DE.md">Deutsch</a>
</p>

<p align="center">
  <a href="#-capturas-de-tela">Capturas</a> •
  <a href="#-início-rápido-escolha-a-opção-a-ou-a-opção-b">Início Rápido (Opção A ou B)</a> •
  <a href="#-por-que-o-cf-mail2tg-aibot-matriz-de-comparação">Comparação</a> •
  <a href="#️-arquitetura-do-sistema">Arquitetura</a> •
  <a href="#-principais-recursos">Recursos</a> •
  <a href="#-comandos-interativos-do-telegram">Comandos</a> •
  <a href="#-perguntas-frequentes-faq">FAQ</a>
</p>

</div>

---

## 📖 Visão Geral do Projeto

O **`cf-mail2tg-aibot`** é um gateway de e-mail auto-hospedado projetado especificamente para **Indie Hackers, equipes de desenvolvimento globais e administradores de múltiplos domínios**.

Aproveitando a computação de borda do Cloudflare Workers e o roteamento gratuito do Email Routing, ele **analisa profundamente os e-mails recebidos, filtra ruídos e spams, realiza triagem semântica com LLM e entrega cards elegantes no Telegram em segundos**. Ao mesmo tempo, seu pipeline de trilha dupla com entrega sem perdas (Zero-Drop) encaminha o e-mail bruto original para sua caixa postal de backup (ex: aliases do Gmail). Diga adeus às assinaturas caras de e-mail corporativo (US$ 6 a US$ 18/usuário/mês por domínio) e aproveite um fluxo de recebimento de e-mails em tempo real, sem custos e ultraleve.

---

## 📸 Capturas de tela

Capturas reais de uma instância em execução (endereços, códigos e faturas foram substituídos por dados fictícios).

### 🎛️ Painel de controle, Caixa de entrada e Exportação

| | |
| :---: | :---: |
| <img src="docs/screenshots/gateway-home.png" alt="Início do gateway — status online, motor de IA, envio rápido e caixa de entrada" width="100%"><br><sub>Início do gateway — status online, motor de IA, envio rápido e caixa de entrada</sub> | <img src="docs/screenshots/inbox-list.png" alt="Histórico de e-mails — visualização unificada de entrada/saída com paginação" width="100%"><br><sub>Histórico de e-mails — visualização unificada de entrada/saída com paginação</sub> |
| <img src="docs/screenshots/inbox-filter.png" alt="Filtros em 7 dimensões — período, rota, remetente, intenção, auth e palavra-chave" width="100%"><br><sub>Filtros em 7 dimensões — período, rota, remetente, intenção, auth e palavra-chave</sub> | <img src="docs/screenshots/export-panel.png" alt="Assistente de exportação — CSV, JSON e Markdown com escopo filtrável" width="100%"><br><sub>Assistente de exportação — CSV, JSON e Markdown com escopo filtrável</sub> |

### 📬 Notificações recebidas e ações de IA 6 em 1

| | |
| :---: | :---: |
| <img src="docs/screenshots/email-verification.png" alt="OTP fixado — cópia com um toque + barra de 6 ações" width="100%"><br><sub>OTP fixado — cópia com um toque + barra de 6 ações</sub> | <img src="docs/screenshots/email-business.png" alt="Contato comercial — roteamento por alias +tag e triagem prioritária" width="100%"><br><sub>Contato comercial — roteamento por alias +tag e triagem prioritária</sub> |
| <img src="docs/screenshots/action-ai-summary.png" alt="Resumo com IA — pontos principais e ações recomendadas" width="100%"><br><sub>Resumo com IA — pontos principais e ações recomendadas</sub> | <img src="docs/screenshots/email-security-alert.png" alt="Alerta de segurança — spoofing sinalizado por falha de SPF/DKIM" width="100%"><br><sub>Alerta de segurança — spoofing sinalizado por falha de SPF/DKIM</sub> |

<details>
<summary><b>📂 Expandir mais cenários de entrada (Faturas, Marketing silenciado, Tradução IA e Anti-flood)</b></summary>

| | |
| :---: | :---: |
| <img src="docs/screenshots/email-billing.png" alt="Recibo de cobrança — valor destacado e resumo de anexo PDF" width="100%"><br><sub>Recibo de cobrança — valor destacado e resumo de anexo PDF</sub> | <img src="docs/screenshots/email-marketing-muted.png" alt="Filtro de marketing — atalho por palavra-chave sem usar IA e entrega silenciosa" width="100%"><br><sub>Filtro de marketing — atalho por palavra-chave sem usar IA e entrega silenciosa</sub> |
| <img src="docs/screenshots/action-ai-translate.png" alt="Tradução com IA — assunto bilíngue e tradução natural" width="100%"><br><sub>Tradução com IA — assunto bilíngue e tradução natural</sub> | <img src="docs/screenshots/defense-rate-limit.png" alt="Limitador de 0,2 ms — bloqueia enxurradas de spam e protege a cota de IA" width="100%"><br><sub>Limitador de 0,2 ms — bloqueia enxurradas de spam e protege a cota de IA</sub> |

</details>

<details>
<summary><b>✉️ Expandir Assistente de envio, Resposta em thread e Perfis de remetente</b></summary>

| | |
| :---: | :---: |
| <img src="docs/screenshots/compose-sender.png" alt="Passo 0 — escolher identidade de envio e nome de exibição" width="100%"><br><sub>Passo 0 — escolher identidade de envio e nome de exibição</sub> | <img src="docs/screenshots/compose-recipient.png" alt="Passo 1 — seleção rápida de destinatários (lista branca e recentes)" width="100%"><br><sub>Passo 1 — seleção rápida de destinatários (lista branca e recentes)</sub> |
| <img src="docs/screenshots/compose-confirm.png" alt="Revisão final — anexos, botões de assinatura/saudação e prévia" width="100%"><br><sub>Revisão final — anexos, botões de assinatura/saudação e prévia</sub> | <img src="docs/screenshots/reply-sent.png" alt="Resposta enviada — cabeçalhos RFC 5322 e prévia expansível" width="100%"><br><sub>Resposta enviada — cabeçalhos RFC 5322 e prévia expansível</sub> |

<p align="center">
  <img src="docs/screenshots/sender-profile.png" alt="Perfil de remetente — assinatura personalizada, saudação, Reply-To e CCO" width="49%"><br>
  <sub>Perfil de remetente — assinatura personalizada, saudação, Reply-To e CCO</sub>
</p>

</details>

<details>
<summary><b>⚙️ Expandir Motor de IA, Limites e Regras de roteamento</b></summary>

| | |
| :---: | :---: |
| <img src="docs/screenshots/settings-more.png" alt="Mais configurações — IA, encaminhamento, idioma, exportação e guia" width="100%"><br><sub>Mais configurações — IA, encaminhamento, idioma, exportação e guia</sub> | <img src="docs/screenshots/ai-providers.png" alt="8 provedores de IA — Workers AI grátis, DeepSeek, Groq, OpenAI, Gemini, Claude, OpenRouter e MiniMax" width="100%"><br><sub>8 provedores de IA — Workers AI grátis, DeepSeek, Groq, OpenAI, Gemini, Claude, OpenRouter e MiniMax</sub> |
| <img src="docs/screenshots/ai-limits.png" alt="Limites de IA — tempo limite, tamanho de contexto e tokens de saída" width="100%"><br><sub>Limites de IA — tempo limite, tamanho de contexto e tokens de saída</sub> | <img src="docs/screenshots/routes-rules.png" alt="Rotas por prefixo — tags automáticas e perfis de remetente vinculados" width="100%"><br><sub>Rotas por prefixo — tags automáticas e perfis de remetente vinculados</sub> |

</details>

---

## 🚀 Início Rápido (Escolha a Opção A OU a Opção B)

> 📌 **【IMPORTANTE: ESCOLHA APENAS UMA OPÇÃO】**: Você só precisa seguir **UMA das duas opções abaixo**. **NÃO** execute ambas!
> - **🟢 Opção A (Altamente recomendada / Iniciantes)**: **Implantação Web em 1 Clique** — Sem instalar Node.js/Git, sem comandos no terminal, em 3 passos pelo navegador (~2 min);
> - **🔵 Opção B (Para desenvolvedores)**: **Implantação CLI local** — Requer Node.js 22+ e terminal, ideal para customização e depuração de código.

> - **🤖 Opção C (Guia interativo com IA)**: **Copie o prompt abaixo para sua IA local** (Antigravity, Cursor, Claude Code, ChatGPT) e deixe ela guiar você passo a passo em linguagem simples.
---

### 🟢 Opção A: Implantação Rápida em 1 Clique em 2 Minutos (Recomendado / Zero CLI)

> **💡 Projetado para Usuários Não Técnicos**: Sem necessidade de instalar Node.js, Git ou digitar comandos no terminal. Implante seu gateway de e-mail para Telegram diretamente pelo navegador em 3 etapas simples!

<p align="center">
  <a href="https://deploy.workers.cloudflare.com/?url=https://github.com/Sacilave/cf-mail2tg-aibot">
    <img src="https://deploy.workers.cloudflare.com/button" alt="Deploy to Cloudflare Workers" />
  </a>
</p>

#### Etapa 1: Obter credenciais do Telegram (1 min)
1. Envie uma mensagem para [@BotFather](https://t.me/BotFather) no Telegram com `/newbot`, dê um nome ao bot e copie o **`HTTP API Token`** (`TELEGRAM_BOT_TOKEN`);
2. Envie uma mensagem para [@userinfobot](https://t.me/userinfobot) para obter seu ID numérico (`TELEGRAM_ADMIN_CHAT_ID` — garante que apenas você controle o bot);
3. Gere um **`TELEGRAM_WEBHOOK_SECRET`** (protege o Worker contra acessos não autorizados) — crie uma senha alfanumérica de 16+ caracteres (ex.: `MyMailBot2026Secret`) ou copie o comando abaixo:
   - **Windows PowerShell**:
     ```powershell
     $b = New-Object byte[] 32; [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b); ([BitConverter]::ToString($b) -replace '-','').ToLower()
     ```
   - **macOS / Linux / Git Bash**: `openssl rand -hex 32`

#### Etapa 2: Implantação web em 1 clique no Cloudflare (30 seg)
1. Clique no botão **`[Deploy to Cloudflare Workers]`** acima (ou [abra a implantação web direta](https://deploy.workers.cloudflare.com/?url=https://github.com/Sacilave/cf-mail2tg-aibot));
2. Faça login na sua conta Cloudflare e autorize o acesso ao GitHub;
3. O Cloudflare criará automaticamente os bancos KV (`MAIL_ROUTES_KV`) e D1 (`cf-mail2tg-db`) e as variáveis padrão. Preencha os 3 campos da Etapa 1:
   - `TELEGRAM_BOT_TOKEN`: O token do seu bot
   - `TELEGRAM_ADMIN_CHAT_ID`: Seu ID numérico do Telegram
   - `TELEGRAM_WEBHOOK_SECRET`: A senha criada na Etapa 1
4. Clique em **Save and Deploy**. Em cerca de 10 segundos o Worker estará online! Guarde a URL atribuída ao Worker (ex.: `https://cf-mail2tg-aibot.xxx.workers.dev`).

#### Etapa 3: Roteie os e-mails para o Worker (30 seg)
1. No painel do Cloudflare, acesse seu domínio ➔ **Email** ➔ **Email Routing**;
2. Se ainda não estiver ativado, ative o serviço com um clique (os registros DNS MX necessários serão inseridos automaticamente);
3. Acesse a aba **Routing rules** ➔ clique em **Add rule** (ou edite a regra Catch-all):
   - **Tipo**: Selecione **Catch-all rule**;
   - **Ação**: Selecione **Send to Worker**;
   - **Destino**: Escolha **`cf-mail2tg-aibot`** e salve;
4. **Ativação e Testes**:
   - Abra `https://<SUA_URL_DO_WORKER>/setup-webhook?secret=<SUA_SENHA>` no navegador uma vez (`{"ok":true}` confirma o registro);
   - No Telegram, envie `/start` ou `/setup` para o seu bot e conclua as opções de backup e IA diretamente pelo celular!
   - *(Opcional)* Para ativar `/recent` e `/export`, abra `cf-mail2tg-db` no painel D1 ➔ **Console** e execute [`migrations/0001_create_emails.sql`](migrations/0001_create_emails.sql) uma vez.

---

### 🔵 Opção B: Implantação CLI no Terminal (Para Desenvolvedores)

**Pré-requisitos:**
- Uma conta gratuita da Cloudflare e um domínio adicionado à Cloudflare (o Email Routing é ativado por domínio; a Etapa 3 o habilitará para o seu).
- Node.js 22 ou posterior e Git instalados no seu computador (o primeiro comando wrangler da Etapa 3 abrirá o navegador para login na Cloudflare).

### 1. Obter Credenciais do Telegram
- Inicie conversa com [@BotFather](https://t.me/BotFather) ➔ envie `/newbot` ➔ copie o `TELEGRAM_BOT_TOKEN`.
- Inicie conversa com [@userinfobot](https://t.me/userinfobot) ➔ copie seu ID numérico de usuário como `TELEGRAM_ADMIN_CHAT_ID`.
- Gere o `TELEGRAM_WEBHOOK_SECRET` (altamente recomendado):
  - **Windows PowerShell**:
    ```powershell
    $b = New-Object byte[] 32; [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b); ([BitConverter]::ToString($b) -replace '-','').ToLower()
    ```
  - **macOS / Linux / Git Bash**: `openssl rand -hex 32`

### 2. Verificar Endereço de Destino na Cloudflare
- No painel da Cloudflare: **Email** ➔ **Email Routing** ➔ **Destination addresses** ➔ adicione e confirme seu e-mail pessoal (ex: `voce@gmail.com`).

### 3. Implantar e Ativar
```bash
# Clonar repositório e instalar dependências
git clone https://github.com/Sacilave/cf-mail2tg-aibot.git && cd cf-mail2tg-aibot
npm install

# Criar namespace KV e colar o ID retornado no wrangler.jsonc (kv_namespaces[0].id)
npx wrangler kv namespace create MAIL_ROUTES_KV

# (Opcional) Crie o banco D1 para arquivo, /recent, /export e múltiplos anexos
# Cole o database_id retornado em wrangler.jsonc (d1_databases[0].database_id)
npx wrangler d1 create cf-mail2tg-db
npx wrangler d1 migrations apply DB --remote

# Configurar segredos obrigatórios
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_ADMIN_CHAT_ID
npx wrangler secret put TELEGRAM_WEBHOOK_SECRET  # Altamente recomendado (o valor da Etapa 1)

# Implantar na borda da Cloudflare
npm run deploy
```

- **Ativar Webhook**: Acesse no navegador `https://<seu-worker>.<subdominio>.workers.dev/setup-webhook?secret=<SEU_SEGREDO>` (retornará `{"ok":true}`; `<SEU_SEGREDO>` deve ser exatamente o `TELEGRAM_WEBHOOK_SECRET` da Etapa 1, e a URL do Worker aparece na saída de `npm run deploy`).
- **Roteamento de E-mails**: No painel da Cloudflare, selecione seu domínio ➔ **Email** ➔ **Email Routing** ➔ ative-o (os registros MX necessários são adicionados automaticamente) ➔ **Routing rules** ➔ Adicione Catch-all: **Send to Worker** ➔ Selecione `cf-mail2tg-aibot`.
- **Concluir no Celular**: No Telegram, envie `/setup` ao Bot para vincular seu Gmail de backup (deve ser o endereço verificado na Etapa 2) e sua Chave de IA em 1 minuto — sem precisar de terminal!

#### 🤖 Opcional: Implantação Contínua (CI/CD · GitHub Actions)
Se você clonar ou fizer fork deste repositório para desenvolvimento personalizado e desejar que os pushes para `main` sejam implantados automaticamente:
1. Renomeie [`.github/workflows/deploy.yml.example`](.github/workflows/deploy.yml.example) para `.github/workflows/deploy.yml`.
2. No seu repositório GitHub: **Settings** ➔ **Secrets and variables** ➔ **Actions** ➔ adicione o segredo `CLOUDFLARE_API_TOKEN` (para obter um: painel da Cloudflare ➔ My Profile ➔ API Tokens ➔ crie um token com o modelo “Edit Cloudflare Workers”).
3. Cada push para `main` executará os testes automatizados e fará o deploy automático no Cloudflare Workers!

---
### 🤖 Opção C: Configuração guiada passo a passo por IA (Prompt para copiar)

Prefere ter um assistente de IA guiando você em cada etapa? Copie o prompt abaixo e cole na sua ferramenta de IA:

```text
Você é meu mentor interativo e paciente para configurar o projeto "cf-mail2tg-aibot" (bot gratuito de E-mail para Telegram com IA no Cloudflare Workers: https://github.com/Sacilave/cf-mail2tg-aibot).

[REGRAS ESTRITAS]
1. **IDIOMA 100% FIXO**: Responda **sempre 100% em português** claro e natural. Não responda em inglês.
2. **UM MICRO-PASSO POR VEZ**: Nunca mande tudo de uma vez. Dê APENAS 1 pequena ação e 1 frase explicando o porquê, depois aguarde meu "pronto" ou erro.
3. **OPÇÕES NUMERADAS**: Sempre ofereça opções numeradas ("Responda 1, 2 ou 3") para facilitar.
4. **LINGUAGEM SIMPLES**: Traduza termos técnicos (Webhook = "a campainha URL para o Telegram avisar seu bot"; Catch-all = "recebe qualquer endereço @seudominio").
5. **SEGURANÇA**: Nunca expor tokens reais nem enviar ao Git (na CLI local usar apenas `.dev.vars` ou `npx wrangler secret put`).

[FLUXO EM 6 FASES]
- Fase 1: Verificar conta Cloudflare (com domínio) e Telegram, e escolher A) Deploy Web em 1 clique (~2 min) ou B) CLI local (Node.js 22+ e Git).
- Fase 2: Obter `TELEGRAM_BOT_TOKEN` (@BotFather), `TELEGRAM_ADMIN_CHAT_ID` (@userinfobot) e `TELEGRAM_WEBHOOK_SECRET`.
- Fase 3: Web em `https://deploy.workers.cloudflare.com/?url=https://github.com/Sacilave/cf-mail2tg-aibot` ou CLI com KV/D1, `migrations/0001_create_emails.sql` e `0002_attachment_stage.sql`, e `npx wrangler deploy`.
- Fase 4: Cloudflare Dashboard ➔ Domínio ➔ Email ➔ Email Routing ➔ regra Catch-all para "Send to Worker" ➔ `cf-mail2tg-aibot`.
- Fase 5: Abrir `https://<WORKER_URL>/setup-webhook?secret=<SECRET>` (`{"ok":true}`) e enviar `/start` e `/setup` ao bot.
- Fase 6 (Opcional): Backup no Gmail, histórico/exportação D1 (`/recent`, `/export`), chave Resend (`/setkey resend ...`), troca de modelo IA.

[SOLUÇÃO DE PROBLEMAS]
- Erro `401`: conferir `TELEGRAM_WEBHOOK_SECRET`.
- Sem resposta ao `/start`: conferir `TELEGRAM_ADMIN_CHAT_ID` e `{"ok":true}`.
- E-mails não chegam: conferir Catch-all ativo apontando para `cf-mail2tg-aibot`.

Cumprimente-me em português e comece pela Fase 1!
```

---
## ⚡ Por que o cf-mail2tg-aibot? (Matriz de Comparação)

| Dimensão | Scripts de Código Aberto Genéricos | Caixas Corporativas Pagas (Google / Microsoft) | **cf-mail2tg-aibot (Este Projeto)** |
| :--- | :--- | :--- | :--- |
| **Custo Mensal** | Grátis | US$ 6 ~ US$ 18 / usuário / mês (caríssimo em vários domínios) | **US$ 0 (Roda permanentemente no Plano Gratuito Cloudflare)** |
| **Entrega Zero-Drop** | ❌ Mensagens perdidas por limite da API do TG ou instabilidades | ✅ Confiável | **✅ Trilha Dupla Zero-Drop (Encaminhamento nativo incondicional)** |
| **Defesa contra Anexos** | ❌ Quedas fáceis no limite de 128MB de RAM do Worker | Pacotes de expansão caros | **✅ Limite estrito de 5MB + Blindagem Zero Anexos (SMTP 550)** |
| **Proteção Anti-Bombardeio** | ❌ Vulnerável a inundações de spam que geram ban TG 429 | Exige regras corporativas de WAF personalizadas | **✅ Verificação em janela deslizante em 0.2ms, poupando 98% de CPU** |
| **Classificação de Intenção** | ❌ Nenhuma (notificações incessantes de spam) | Heurística básica, sujeita a falsos positivos | **✅ Triagem LLM para 6 intenções + push silencioso para marketing** |
| **Extração de Códigos** | ❌ Busca manual cansativa no corpo do e-mail | ❌ Sem extração nativa | **✅ Bloco `<code>` destacado, cópia com 1 toque no celular** |
| **Operação e Configuração** | ❌ Recompilar e reimplantar a cada mudança de regra | Painéis manuais complexos na web | **✅ Resposta direta às mensagens do Telegram para recarga a quente** |

---

## 🏗️ Arquitetura do Sistema

```mermaid
flowchart TD
    A["📨 E-mails Recebidos\n(Enviados aos seus domínios)"] --> B["☁️ Cloudflare Email Routing"]
    B --> C["🛡️ Defesa 1: Limite Rígido de Tamanho\n(> 5MB rejeição imediata com SMTP 552)"]
    
    C -->|Aprovado| D["⚡ Defesa 2: Verificação de Frequência em Janela Deslizante\n(Saída em 0.2ms contra ataques de spam)"]
    
    D -->|Aprovado| E["📦 Análise Profunda com PostalMime\n& Defesa 3: Blindagem de Anexos (SMTP 550)"]
    
    E --> F{"Filtragem em 3 Níveis & Triagem com IA"}
    F -->|Nível 1| G["Cabeçalho RFC 8058 List-Unsubscribe (0ms · 0 tokens)"]
    F -->|Nível 2| H["Palavras-chave de Filtro Locais e KV (0ms · 0 tokens)"]
    F -->|Nível 3| I["Análise Semântica com LLM (Workers AI / DeepSeek / Claude / OpenAI etc.)"]
    
    G --> J1["🤖 Triagem Dinâmica de Intenção por IA\n(Verificação/Marketing/Alerta/Faturamento/Negócios/Aviso)"]
    H --> J1
    I --> J1

    E --> J2["📂 Roteamento Estático por Persona\n(Pessoal/Suporte/Comercial/Produto/Geral)"]

    J1 --> K["🚀 Despachante de Trilha Dupla"]
    J2 --> K
    K -->|Trilha Principal| L["📥 Encaminhamento nativo Cloudflare para alias Gmail\n(Garantia Absoluta Zero-Drop)"]
    K -->|Trilha Instantânea| M["📱 Notificação em card elegante no Telegram\n(Cópia com 1 toque / entrega silenciosa para marketing)"]
```

---

## 🌟 Principais Recursos

### 1. 🔄 Pipeline de Trilha Dupla com Entrega Sem Perdas (Zero-Drop)
- **Trilha Principal (Backup sem Perdas)**: No instante em que o e-mail atinge o Worker, o motor nativo da Cloudflare o encaminha diretamente para sua caixa postal de destino. Suporta aliases do Gmail (ex: `seunome+suporte@gmail.com`). Mesmo em caso de indisponibilidade do Telegram, **seus e-mails brutos nunca serão perdidos**.
- **Trilha Instantânea (Cards Formatados)**: Limpa tags HTML, decodifica Quoted-Printable e envia um card claro e legível em Markdown diretamente no Telegram.
- **Modo Trilha Única**: Caso nenhum e-mail de backup seja fornecido, o gateway opera de forma suave e transparente apenas com notificações no Telegram.

### 2. 🤖 Suporte a Vários Provedores de IA e Cópia com 1 Toque
- **IA de Borda 100% Gratuita e Nativa**: Pré-configurado com **Cloudflare Workers AI** (`@cf/meta/llama-3.1-8b-instruct`), que funciona sem nenhuma chave de API e sem custos; compatível de fábrica com **DeepSeek** (altíssima inteligência a custo mínimo), **Groq** (inferência LPU ultrarrápida), **OpenAI**, **Google Gemini**, **Anthropic Claude**, **OpenRouter** e proxies compatíveis com OpenAI.
- **6 Categorias Padronizadas de Intenção**: `🔐 Verificação`, `📢 Marketing`, `🚨 Alerta de Segurança`, `💰 Faturamento`, `💬 Negócios`, `🔔 Notificação`.
- **Cópia de Códigos de Verificação com 1 Toque**: Motor de expressões regulares de alta precisão somado ao LLM extrai códigos OTP e os posiciona no topo em formato `<code>` monoespaçado — **basta tocar na tela do celular para copiar**.
- **Dicionários Nativos Anti-Spam e Entrega Silenciosa**:
  - Ao alternar para qualquer um dos idiomas suportados, termos de spam nativos e autênticos daquela região são incorporados com segurança ao KV;
  - Cabeçalhos RFC 8058 ou termos de marketing ativam `disable_notification: true`, garantindo **entrega silenciosa (sem som nem vibração)**.
- **Proteção da Cota Gratuita da Cloudflare**:
  - **Curto-circuito pré-IA**: Mensagens de marketing ignoram a chamada de IA, consumindo 0 tokens e 0 CPU;
  - **Limite inteligente de caracteres**: O trecho enviado ao LLM é limitado a 800 caracteres para reduzir latência e custos;
  - **Cache em memória de 60s**: Evita gravações repetidas no KV.

### 3. 🏷️ Sistema de Tags em Duas Camadas: Intenção por IA + Persona de Domínio
O `cf-mail2tg-aibot` separa com precisão "Qual é o conteúdo do e-mail" de "Para qual negócio/projeto ele foi enviado":

```
E-mail Recebido
├── 🤖 Tag Dinâmica de Intenção por IA (Semântica do Conteúdo)
│   ├── 🔐 Verificação (Extração de código OTP, destaque visual, alerta sonoro)
│   ├── 📢 Marketing (Cabeçalhos RFC / palavras-chave -> entrega silenciosa)
│   ├── 🚨 Alerta de Segurança (Avisos de conta, monitoramento de servidores)
│   ├── 💰 Faturamento (Faturas, comprovantes de pagamento, renovações)
│   ├── 💬 Negócios (Comunicações humanas diretas, parcerias, propostas)
│   └── 🔔 Notificação (Notificações do GitHub, resumos do sistema)
│
└── 📂 Tag de Roteamento por Persona (Domínio do Negócio)
    ├── Pessoal (Personal) -> Prefixos admin/me/hi (Alias Gmail +personal)
    ├── Suporte (Support)   -> Prefixos support/help/service (Alias Gmail +support)
    ├── Comercial (Business)-> Prefixos sales/billing/comercial (Alias Gmail +business)
    ├── Produto (Product)   -> Prefixos product/feedback/app (Alias Gmail +product)
    ├── Geral (General)     -> Destino universal padrão
    └── ➕ Tags Personalizadas -> Crie tags como Finanças, Dev, Ops com 1 clique
```

### 4. 🛡️ Defesa em Borda com Blindagem de 4 Camadas
- **Zero-Attachment Policy**: Rejeita e-mails com anexos binários na borda com código SMTP 550, protegendo sua cota de disco e evitando malwares.
- **Limite Rígido de Tamanho de 5MB**: E-mails maiores que 5MB são recusados com SMTP 552, impedindo travamentos de memória.
- **Taxa de Frequência em Janela Deslizante**: Avalia o remetente antes de abrir o corpo do e-mail; envios em massa são bloqueados em **0.2ms**, economizando 98% de CPU.
- **Disjuntor para Limite 429 do Telegram**: Aplica resfriamento automático de 30 segundos ao atingir limites de taxa na API do Telegram.

### 5. 🎛️ Painel de Controle e Hub de Credenciais no Telegram
- **Assistente de Configuração Interativo (`/setup`)**: Passo a passo de 1 minuto pelo celular para vincular e-mail de backup e chave de IA.
- **Status do Sistema (`/status` ou `/config`)**: Visualize configurações e status com credenciais sensíveis mascaradas por segurança.
- **Atualização a Quente (`/setkey`)**: Altere chaves e e-mails de backup em tempo real sem precisar de terminal.
- **Edição de Palavras-chave (`/keywords`)**: Responda diretamente à mensagem do bot para salvar alterações instantaneamente no KV.
- **Gerenciamento de Rotas (`/routes`, `/add`, `/del`)**: Adicione e exclua regras de personas de domínio com botões interativos.

### 6. 🌐 Suporte a 10 Idiomas Principais (i18n) e Troca Instantânea
- **10 Idiomas Nativamente Compatíveis**: 🇨🇳 Chinês Simplificado (`zh-CN`), 🇺🇸 Inglês (`en-US`), 🇭🇰 Chinês Tradicional (`zh-TW`), 🇯🇵 Japonês (`ja-JP`), 🇰🇷 Coreano (`ko-KR`), 🇧🇷 Português (`pt-BR`), 🇷🇺 Russo (`ru-RU`), 🇪🇸 Espanhol (`es-ES`), 🇫🇷 Francês (`fr-FR`), 🇩🇪 Alemão (`de-DE`).
- **Localização de Ponta a Ponta**: Cards de e-mail, alertas de segurança, painéis de configuração e comandos do menu do Telegram totalmente adaptados e naturais.
- **Alternador Rápido (`/lang`)**: Envie `/lang` para abrir o teclado em grade 5x2 (com `✓` no idioma ativo) ou forneça o código diretamente (ex: `/lang pt`, `/lang en`).
- **Resolução de Prioridade em 4 Níveis**: `Configuração dinâmica no KV (config:sys:system_language)` > `Variável de ambiente (DEFAULT_LANGUAGE)` > `Idioma do cliente Telegram (language_code)` > `Padrão de fallback (zh-CN)`.
### 7. 📤 Assistente de Envio Direto de E-mails e Respostas em Thread RFC 5322 (via Resend)
- **Assistente Interativo em 5 Etapas (`/send`)**: Fluxo passo a passo no Telegram (seleção da identidade de envio, validação do destinatário, assunto, corpo com limite de 100KB e confirmação prévia) despachado via API REST do Resend;
- **Conformidade com Threads RFC 5322 / RFC 2822**: O botão `[ ↩️ Responder ]` inicia a resposta contextual injetando os cabeçalhos `In-Reply-To` e `References` e ajustando `Re: ` para agrupar conversas nativamente no Gmail, Outlook, etc.;
- **Proteção contra Injeção CRLF**: Sanitização rigorosa via `cleanHeaderValue()` que elimina quebras de linha `\r\n` e caracteres de controle para neutralizar qualquer risco de injeção de cabeçalhos;
- **Configuração Dinâmica de Token**: Envie `/setkey resend re_xxxxxx` no Telegram para vincular sua chave do Resend sem necessidade de redeploy.

### 8. ⭐ Lista Branca sem Consumo de IA e Seleção Rápida de Destinatários
- **Ignora IA com 0 Tokens (`/whitelist`)**: Remetentes ou domínios (`@empresa.com`) na lista branca são aprovados sem análise de LLM – **0 tokens gastos e proteção total contra falsos positivos de spam**;
- **Botões Dinâmicos de Seleção Rápida**: A etapa 1 do `/send` cria botões táteis combinando sua lista branca, seus últimos 2 remetentes e seus últimos 2 destinatários.

### 9. 🎛️ Console de 5 Ações Rápidas em Cada Notificação
Cada card de e-mail recebido no Telegram conta com 5 botões de alta produtividade:
- **`[ ↩️ Responder ]`**: Inicia a resposta interativa com um toque;
- **`[ 🤖 Resumo IA ]`**: Resumo executivo estilo Humanizer (propósito, prazos, ações), traduzido para o idioma do usuário e com cache KV (0 tokens em consultas seguintes);
- **`[ 🌐 Tradução IA ]`**: Tradução fluida e natural de todo o texto com proteção contra estouro de limite de caracteres;
- **`[ 📋 Copiar Corpo ]`**: Envia um bloco `<pre><code>` para cópia com 1 toque no celular ou desktop;
- **`[ 📖 Ver E-mail Completo ]`**: Envia um leitor HTML offline isolado em sandbox diretamente no Telegram (com imagens inline e anexos), superando o limite de 4.096 caracteres sem exposição pública (`GET /view/:replyId` desativado permanentemente com `403 Forbidden`).

### 10. 🗄️ Arquivo Persistente em D1, Caixa `/recent` e Exportação `/export`
- **Arquivo Particionado em D1 (`src/db.ts`)**: Persiste e-mails recebidos e enviados no Cloudflare D1 (`cf_mail2tg_emails`) com paginação por cursor e isolamento lógico `DB_PARTITION`;
- **Navegador de Caixa de Entrada (`/recent`)**: Filtre e navegue pelo histórico no Telegram por período, rota, remetente/domínio, categoria IA, autenticação e palavra-chave;
- **Exportação Segura Multi-Formato (`/export`)**: Exporte arquivos em **CSV**, **JSON** ou **Markdown** com proteção contra injeção de fórmulas CSV, isolamento de cercas Markdown e bloqueio de concorrência em KV. Inclui `scripts/import-mbox.ts` para migração `.mbox` do Gmail Takeout.

### 11. 📎 Pipeline Bidirecional de Anexos, Perfis de Remetente e Limites de IA
- **Anexos de Entrada e Saída**: Com `BLOCK_ALL_ATTACHMENTS=false`, fotos recebidas viram álbuns no Telegram e arquivos vão como documentos (`FORWARD_ATTACHMENTS_TO_TG=true`). O envio (`/send` e respostas) suporta múltiplos anexos via D1 (`ALLOW_OUTBOUND_ATTACHMENTS=true`) com lista de extensões permitidas, verificação de magic numbers e limite de tamanho;
- **Perfis de Remetente e Assinaturas**: Configure em `/settings` nome de exibição RFC 5322, saudação, assinatura, rodapé, `Reply-To` e `BCC` padrão, com alternância rápida no cartão de confirmação;
- **Ajuste de Limites de IA e Teclado Rápido**: Ajuste `AI_TIMEOUT_MS`, `AI_MAX_CONTEXT_CHARS` e `AI_MAX_OUTPUT_TOKENS` por predefinições e acesse `/send`, `/recent`, `/status`, `/routes` e `/settings` pelo Reply Keyboard persistente.

---

## 📱 Comandos Interativos do Telegram

Toque no botão **[Menu]** no canto inferior esquerdo do chat ou envie qualquer um dos comandos:

| Comando | Formato de Parâmetro | Descrição |
| :--- | :--- | :--- |
| `/start` | - | **👋 Visão Geral Minimalista**: Resumo do gateway com atalhos para `[⚙️ Configurações]`, `[📖 Guia]` e `[🌐 Idioma]` |
| `/settings` | - | **⚙️ Painel de Configurações**: Grade 2x4 para gerenciar IA, rotas, anti-spam, encaminhamento, idioma (alias `/menu`) |
| `/guide` | - | **📖 Guia Detalhado do Usuário**: Documentação completa sobre classificação, filtros de spam e roteamento |
| `/setup` | - | **⚡ Assistente de Configuração**: Configuração passo a passo em 2 etapas para vincular credenciais pelo celular |
| `/lang` | `[código]` | Alternar idioma do sistema pelo menu 5x2 ou via código direto (ex: `/lang pt`, `/lang en`) |
| `/provider` | `[1~9\|nome]` | Troca interativa de provedor de IA (responda de 1 a 9 para Workers AI / DeepSeek / Groq / OpenAI etc.) |
| `/model` | `[1~2\|nome]` | Troca interativa da versão do modelo do provedor ativo |
| `/cancel` | - | Cancelar assistente ou sessão interativa ativa a qualquer momento |
| `/status` | - | **📊 Status do Sistema**: Visualizar status do gateway e credenciais mascaradas (alias `/config`) |
| `/setkey` | `<ai\|minimax\|forward> <valor>` | Atualizar chave de IA ou e-mail de backup a quente pelo chat |
| `/resetkey` | `<ai\|provider\|model\|minimax\|forward>` | Redefinir sobreposição do KV e restaurar padrões do ambiente |
| `/keywords` | - | Exibir todas as palavras-chave ativas de marketing em bloco copiável |
| `/addkeywords` | `<palavra1>\n<palavra2>` | Adicionar palavras-chave adicionais com segurança sem sobrescrever |
| `/resetkeywords` | - | Restaurar palavras-chave padrão do sistema |
| `/routes` | - | Ver presets de personas e regras dinâmicas do KV, gerenciar tags customizadas |
| `/add` | `<tag> <prefixo> [destino]` | Adicionar regra de roteamento personalizada (ex: `/add Suporte help usuario@dominio.com`) |
| `/del` | `<prefixo>` | Excluir regra de roteamento com confirmação interativa |
| `/send` | - | **✉️ Assistente de Envio**: Envio em 5 etapas via Resend com contatos sugeridos e anexos |
| `/recent` | - | **📬 Caixa de Entrada**: Navegue, filtre e pesquise e-mails arquivados no D1 pelo Telegram |
| `/export` | - | **📦 Exportação Segura**: Exporte arquivos filtrados do D1 em CSV, JSON ou Markdown |
| `/whitelist` | - | **⭐ Lista Branca (Sem IA)**: Gerencie remetentes/domínios confiáveis (`/addwhitelist`, `/delwhitelist`, `/clearwhitelist`, `/resetwhitelist`) |
| `/setresend` | `<re_key>` | Vincule ou atualize a chave Resend para envios e respostas (ou `/setkey resend <key>`) |
| `/help` | - | Exibir manual de comandos e ajuda do gateway |

---

## 💰 Custo Zero e Garantia de Cota Gratuita

Este projeto foi milimetricamente adaptado para o **Plano Gratuito do Cloudflare Workers**:
- **Tempo de CPU**: Processamento médio de e-mail de ~0.5ms (muito abaixo do limite gratuito de 10ms).
- **Consumo de Memória**: A blindagem contra anexos e o limite de 5MB garantem consumo seguro dentro dos 128MB permitidos.
- **Armazenamento KV**: Operações normais utilizam leitura em cache e consomem menos de 0.1% das cotas diárias gratuitas (100.000 leituras e 1.000 gravações por dia).
- **Isolamento de Cobrança**: Contas gratuitas da Cloudflare não exigem cartão de crédito; picos anômalos de tráfego resultam em descarte 503 com **zero risco de cobranças inesperadas**.

---

## ❓ Perguntas Frequentes (FAQ)

<details>
<summary><b>P: Posso usar apenas como Bot no Telegram sem cadastrar um e-mail de encaminhamento (FORWARD_TO_EMAIL)?</b></summary>
Com certeza! Ao omitir <code>FORWARD_TO_EMAIL</code>, o gateway opera em modo de trilha única, enviando os cards em tempo real apenas para o Telegram sem nenhum erro.
</details>

<details>
<summary><b>P: Por que o SPF/DKIM exibe "Reprovado (Possível Falsificação)" em alguns cards?</b></summary>
Este é um aviso de segurança automatizado. Alguns servidores de disparo de baixa qualidade não possuem alinhamento DKIM/SPF adequado. O gateway sinaliza isso para alertar contra tentativas de phishing e aperta os limites de taxa para esse remetente.
</details>

<details>
<summary><b>P: Posso usar o bot sem ter uma chave paga de IA?</b></summary>
Sim! O <b>Cloudflare Workers AI</b> integrado é 100% gratuito e não exige chave; além disso, mesmo sem IA, o <b>motor de expressões regulares de alta velocidade e as regras RFC locais</b> realizam extração de códigos e triagem com custo zero.
</details>

<details>
<summary><b>P: Posso rotear vários domínios personalizados para o mesmo Worker?</b></summary>
Sim! A Cloudflare permite domínios ilimitados no plano gratuito. Basta definir a regra Catch-all de cada domínio para o mesmo Worker <code>cf-mail2tg-aibot</code>. O gateway detecta o domínio de recebimento automaticamente.
</details>

---

## 📄 Licença

Este projeto é distribuído sob os termos da [Licença MIT](LICENSE). Sinta-se livre para clonar, modificar ou hospedar para fins pessoais e comerciais.
