<div align="center">

# 📬 cf-mail2tg-aibot

**Production-grade, zero-cost, self-hosted Email-to-Telegram AI Bot powered by Cloudflare Workers & LLM.**  
*基于 Cloudflare Workers 的生产级、零成本、自建邮件转 Telegram AI 机器人*

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![Telegram Bot API](https://img.shields.io/badge/Telegram-Bot%20API-2CA5E0?logo=telegram&logoColor=white)](https://core.telegram.org/bots/api)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vitest](https://img.shields.io/badge/Tests-310%20Passed-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev/)
[![i18n](https://img.shields.io/badge/i18n-10%20Languages-blueviolet)](#-6--10-mainstream-languages-i18n--instant-switching)
[![Zero Cost](https://img.shields.io/badge/Cost-%240%2Fmo%20Free-brightgreen)](#-zero-cost--free-quota-guarantee)

<p align="center">
  <b>English</b> •
  <a href="./README.zh-CN.md">简体中文</a> •
  <a href="./README.zh-TW.md">繁體中文</a> •
  <a href="./README.ja-JP.md">日本語</a> •
  <a href="./README.ko-KR.md">한국어</a> •
  <a href="./README.pt-BR.md">Português</a> •
  <a href="./README.ru-RU.md">Русский</a> •
  <a href="./README.es-ES.md">Español</a> •
  <a href="./README.fr-FR.md">Français</a> •
  <a href="./README.de-DE.md">Deutsch</a>
</p>

<p align="center">
  <a href="#-screenshots">Screenshots</a> •
  <a href="#-quick-start-choose-either-option-a-or-b">Quick Start (Choose A or B)</a> •
  <a href="#-why-cf-mail2tg-aibot-comparison-matrix">Comparison Matrix</a> •
  <a href="#️-system-architecture">Architecture</a> •
  <a href="#-key-features">Key Features</a> •
  <a href="#-telegram-interactive-commands">Bot Commands</a> •
  <a href="#-faq">FAQ</a>
</p>

</div>

---

## 📖 Project Overview

**`cf-mail2tg-aibot`** is a self-hosted email gateway engineered specifically for **Indie Hackers, global development teams, and multi-domain webmasters**.

Leveraging Cloudflare Workers edge computing and free Email Routing, it **deep-parses incoming emails, filters spam/noise, performs LLM semantic triage, and delivers beautifully formatted cards to Telegram in seconds**. Simultaneously, its Zero-Drop dual-track pipeline forwards uncompressed raw emails directly to your personal backup mailbox (e.g., Gmail aliases). Say goodbye to expensive business email subscriptions ($6–$18/user/mo across multiple domains) and embrace a lightweight, cost-free, real-time email receiving workflow.

---

## 📸 Screenshots

Real screenshots from a running instance (all addresses, verification codes, and invoice numbers are anonymized placeholders).

### 🎛️ Control Panel, Inbox & Export

| | |
| :---: | :---: |
| <img src="docs/screenshots/gateway-home.png" alt="Gateway home — online status, AI engine, quick compose & inbox" width="100%"><br><sub>Gateway home — online status, AI engine, quick compose & inbox</sub> | <img src="docs/screenshots/inbox-list.png" alt="Inbox history — unified inbound/outbound view with pagination" width="100%"><br><sub>Inbox history — unified inbound/outbound view with pagination</sub> |
| <img src="docs/screenshots/inbox-filter.png" alt="7-dimensional mail filters — time, route, sender, intent, auth & keyword" width="100%"><br><sub>7-dimensional mail filters — time, route, sender, intent, auth & keyword</sub> | <img src="docs/screenshots/export-panel.png" alt="Data export wizard — CSV, JSON & Markdown with filtered scope" width="100%"><br><sub>Data export wizard — CSV, JSON & Markdown with filtered scope</sub> |

### 📬 Inbound Notifications & 6-in-1 AI Actions

| | |
| :---: | :---: |
| <img src="docs/screenshots/email-verification.png" alt="OTP pinned — one-tap copy + 6-in-1 interactive action bar" width="100%"><br><sub>OTP pinned — one-tap copy + 6-in-1 interactive action bar</sub> | <img src="docs/screenshots/email-business.png" alt="Business inquiry — Gmail +tag alias routing & priority triage" width="100%"><br><sub>Business inquiry — Gmail +tag alias routing & priority triage</sub> |
| <img src="docs/screenshots/action-ai-summary.png" alt="AI Summary — high-density key takeaways & action items" width="100%"><br><sub>AI Summary — high-density key takeaways & action items</sub> | <img src="docs/screenshots/email-security-alert.png" alt="Security alert — spoofed sender flagged via SPF/DKIM failure" width="100%"><br><sub>Security alert — spoofed sender flagged via SPF/DKIM failure</sub> |

<details>
<summary><b>📂 Expand more inbound scenes (Billing, Marketing Mute, AI Translate & Rate-Limit Defense)</b></summary>

| | |
| :---: | :---: |
| <img src="docs/screenshots/email-billing.png" alt="Billing receipt — amount highlighted & PDF attachment summary" width="100%"><br><sub>Billing receipt — amount highlighted & PDF attachment summary</sub> | <img src="docs/screenshots/email-marketing-muted.png" alt="Marketing noise — keyword fast-drop (AI bypassed, silent delivery)" width="100%"><br><sub>Marketing noise — keyword fast-drop (AI bypassed, silent delivery)</sub> |
| <img src="docs/screenshots/action-ai-translate.png" alt="AI Translate — bilingual subject comparison & natural translation" width="100%"><br><sub>AI Translate — bilingual subject comparison & natural translation</sub> | <img src="docs/screenshots/defense-rate-limit.png" alt="0.2ms rate-limit circuit breaker — blocks high-frequency mail floods" width="100%"><br><sub>0.2ms rate-limit circuit breaker — blocks high-frequency mail floods</sub> |

</details>

<details>
<summary><b>✉️ Expand Outbound Compose, Threaded Reply & Sender Profiles</b></summary>

| | |
| :---: | :---: |
| <img src="docs/screenshots/compose-sender.png" alt="Step 0 — choose sender identity & custom display name" width="100%"><br><sub>Step 0 — choose sender identity & custom display name</sub> | <img src="docs/screenshots/compose-recipient.png" alt="Step 1 — dynamic quick-pick recipients (whitelist & recent contacts)" width="100%"><br><sub>Step 1 — dynamic quick-pick recipients (whitelist & recent contacts)</sub> |
| <img src="docs/screenshots/compose-confirm.png" alt="Final review — attachments, signature/greeting toggles & preview" width="100%"><br><sub>Final review — attachments, signature/greeting toggles & preview</sub> | <img src="docs/screenshots/reply-sent.png" alt="Threaded reply sent — RFC 5322 headers & expandable body" width="100%"><br><sub>Threaded reply sent — RFC 5322 headers & expandable body</sub> |

<p align="center">
  <img src="docs/screenshots/sender-profile.png" alt="Sender profile — custom signature, greeting, Reply-To & BCC" width="49%"><br>
  <sub>Sender profile — custom signature, greeting, Reply-To & BCC</sub>
</p>

</details>

<details>
<summary><b>⚙️ Expand AI Engine, Quota Guardrails & Routing Rules</b></summary>

| | |
| :---: | :---: |
| <img src="docs/screenshots/settings-more.png" alt="More settings — AI, forwarding, language, export & setup wizard" width="100%"><br><sub>More settings — AI, forwarding, language, export & setup wizard</sub> | <img src="docs/screenshots/ai-providers.png" alt="8 AI providers — free Workers AI, DeepSeek, Groq, OpenAI, Gemini, Claude, OpenRouter & MiniMax" width="100%"><br><sub>8 AI providers — free Workers AI, DeepSeek, Groq, OpenAI, Gemini, Claude, OpenRouter & MiniMax</sub> |
| <img src="docs/screenshots/ai-limits.png" alt="AI guardrails — timeout, context length & output token limits" width="100%"><br><sub>AI guardrails — timeout, context length & output token limits</sub> | <img src="docs/screenshots/routes-rules.png" alt="Custom prefix routes — auto-tag & bind dedicated sender profiles" width="100%"><br><sub>Custom prefix routes — auto-tag & bind dedicated sender profiles</sub> |

</details>

---

## 🚀 Quick Start (Choose EITHER Option A or B)

> 📌 **【CHOOSE ONE OPTION ONLY】**: You only need to follow **EITHER Option A OR Option B** to deploy the bot. Please do **NOT** execute both!
> - **🟢 Option A (Strongly Recommended for Beginners)**: **1-Click Web Deploy** — No Node.js/Git needed, zero terminal commands, 3 steps in ~2 minutes directly in your browser.
> - **🔵 Option B (For Developers)**: **Local Terminal CLI** — Requires Node.js 22+ & Git, best for source code modification and local debugging.

> - **🤖 Option C (AI-Guided Setup)**: **Interactive AI Tutor** — Copy the prompt below to any AI assistant (Antigravity, Cursor, Claude Code, ChatGPT) and let it walk you through every step in plain, beginner-friendly language.
---

### 🟢 Option A: 2-Minute 1-Click Fast Deploy (Recommended / Zero CLI / Web UI)

> **💡 Designed for Non-Technical Users**: No need to install Node.js, Git, or touch the command line. Deploy your own production-ready mail-to-Telegram bot directly in your browser with 3 simple steps!

<p align="center">
  <a href="https://deploy.workers.cloudflare.com/?url=https://github.com/Sacilave/cf-mail2tg-aibot">
    <img src="https://deploy.workers.cloudflare.com/button" alt="Deploy to Cloudflare Workers" />
  </a>
</p>

#### Step 1: Obtain Telegram Bot Credentials (1 min)
1. Message [@BotFather](https://t.me/BotFather) on Telegram, send `/newbot`, follow the prompts to name your bot, and copy the **`HTTP API Token`** (`TELEGRAM_BOT_TOKEN`);
2. Message [@userinfobot](https://t.me/userinfobot) to get your numeric ID (`TELEGRAM_ADMIN_CHAT_ID` — ensures only you can manage your bot);
3. Generate a **`TELEGRAM_WEBHOOK_SECRET`** (protects your Worker from unauthorized requests) — you can invent any 16+ character alphanumeric password (e.g., `MyMailBot2026Secret`), or copy-paste to generate a secure random one:
   - **Windows PowerShell**:
     ```powershell
     $b = New-Object byte[] 32; [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b); ([BitConverter]::ToString($b) -replace '-','').ToLower()
     ```
   - **macOS / Linux / Git Bash**: `openssl rand -hex 32`

#### Step 2: 1-Click Deploy via Cloudflare Web (30 sec)
1. Click the **`[Deploy to Cloudflare Workers]`** button above (or [open web deploy directly](https://deploy.workers.cloudflare.com/?url=https://github.com/Sacilave/cf-mail2tg-aibot));
2. Log in to your Cloudflare account and authorize GitHub access;
3. Cloudflare will automatically provision KV (`MAIL_ROUTES_KV`) and D1 (`cf-mail2tg-db`) storage and set default variables. Fill in the 3 credentials from Step 1:
   - `TELEGRAM_BOT_TOKEN`: Your Bot Token
   - `TELEGRAM_ADMIN_CHAT_ID`: Your Telegram numeric Chat ID
   - `TELEGRAM_WEBHOOK_SECRET`: The password you created in Step 1
4. Click **Save and Deploy**. In ~10 seconds, your worker will be live! Note the assigned worker URL (e.g., `https://cf-mail2tg-aibot.xxx.workers.dev`).

#### Step 3: Route Emails to Worker in Cloudflare (30 sec)
1. In Cloudflare Dashboard, navigate to your domain ➔ **Email** ➔ **Email Routing**;
2. If not already enabled, click to enable Email Routing (Cloudflare will automatically configure the required DNS MX records);
3. Go to **Routing rules** ➔ click **Add rule** (or configure the Catch-all rule):
   - **Type**: Select **Catch-all rule**;
   - **Action**: Select **Send to Worker**;
   - **Destination**: Choose **`cf-mail2tg-aibot`** and click Save;
4. **Activate & Test**:
   - Open `https://<YOUR_WORKER_URL>/setup-webhook?secret=<YOUR_SECRET>` in your browser once (replace `<YOUR_SECRET>` with your `TELEGRAM_WEBHOOK_SECRET`; `{"ok":true}` confirms activation);
   - Open Telegram, send `/start` or `/setup` to your bot, and finish setting up backup forwarding and AI options directly from your phone!
   - *(Optional)* To enable `/recent` archive browsing and `/export`, open your `cf-mail2tg-db` D1 database in Cloudflare Dashboard ➔ **Console**, and run [`migrations/0001_create_emails.sql`](migrations/0001_create_emails.sql) once.

---

### 🔵 Option B: Local Terminal CLI Deployment (Developers / Advanced)

**Prerequisites:**
- A free Cloudflare account and a domain added to Cloudflare (Email Routing is enabled per domain — Step 3 turns it on for yours).
- Node.js 22 or later and Git installed on your computer (the first `wrangler` command in Step 3 opens a browser to log in to Cloudflare).

### 1. Get Telegram Credentials
- Message [@BotFather](https://t.me/BotFather) ➔ `/newbot` ➔ copy `TELEGRAM_BOT_TOKEN`.
- Message [@userinfobot](https://t.me/userinfobot) ➔ copy your user ID as `TELEGRAM_ADMIN_CHAT_ID`.
- Generate `TELEGRAM_WEBHOOK_SECRET` (strongly recommended):
  - **Windows PowerShell**:
    ```powershell
    $b = New-Object byte[] 32; [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b); ([BitConverter]::ToString($b) -replace '-','').ToLower()
    ```
  - **macOS / Linux / Git Bash**: `openssl rand -hex 32`

### 2. Verify Cloudflare Destination Address
- In Cloudflare Dashboard: **Email** ➔ **Email Routing** ➔ **Destination addresses** ➔ Add and verify your personal email (e.g. `you@gmail.com`).

### 3. Deploy & Activate
```bash
# Clone & install dependencies
git clone https://github.com/Sacilave/cf-mail2tg-aibot.git && cd cf-mail2tg-aibot
npm install

# Create KV and paste returned ID into wrangler.jsonc (kv_namespaces[0].id)
npx wrangler kv namespace create MAIL_ROUTES_KV

# (Optional) Create D1 database for archive, /recent inbox, /export & multi-attachments
# Paste returned database_id into wrangler.jsonc (d1_databases[0].database_id)
npx wrangler d1 create cf-mail2tg-db
npx wrangler d1 migrations apply DB --remote

# Set required credentials
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_ADMIN_CHAT_ID
npx wrangler secret put TELEGRAM_WEBHOOK_SECRET  # Strongly recommended (the value from Step 1)

# Deploy to Cloudflare edge
npm run deploy
```

- **Activate Webhook**: Open `https://<your-worker>.<subdomain>.workers.dev/setup-webhook?secret=<YOUR_SECRET>` in browser (returns `{"ok":true}`; `<YOUR_SECRET>` must be exactly the `TELEGRAM_WEBHOOK_SECRET` from Step 1, and the Worker URL is shown in the `npm run deploy` output).
- **Route Emails**: In Cloudflare Dashboard, select your domain ➔ **Email** ➔ **Email Routing** ➔ Enable it (the required MX records are added automatically) ➔ **Routing rules** ➔ Add Catch-all: **Send to Worker** ➔ Select `cf-mail2tg-aibot`.
- **Finish on Mobile**: In Telegram, send `/setup` to Bot to bind your backup Gmail (it must be the destination address verified in Step 2) and LLM Key in 1 minute—no terminal required!

#### 🤖 Optional: Continuous Deployment (Vibe Coding / GitHub Actions)
If you fork or clone this repository for customized development (vibe coding) and want pushes to `main` to automatically deploy to Cloudflare:
1. Rename [`.github/workflows/deploy.yml.example`](.github/workflows/deploy.yml.example) to `.github/workflows/deploy.yml`.
2. In your GitHub repository: **Settings** ➔ **Secrets and variables** ➔ **Actions** ➔ Add repository secret `CLOUDFLARE_API_TOKEN` (to get one: Cloudflare Dashboard ➔ My Profile ➔ API Tokens ➔ Create Token using the “Edit Cloudflare Workers” template).
3. Every push to `main` (or manual trigger in the Actions tab) will run automated tests and deploy to Cloudflare Workers automatically!
*(Note: As an open template, automatic deployment is intentionally disabled by default to prevent failed CI checks before Cloudflare secrets are configured.)*

---
### 🤖 Option C: AI-Guided Step-by-Step Setup (Copy-Paste Prompt)

Prefer having an AI assistant hold your hand through the entire setup? Copy the prompt below and paste it into your local AI coding tool (or any AI chat). It will ask you simple questions and guide you **one step at a time** in plain language:

```text
You are my dedicated, patient, skill-level interactive setup mentor for the open-source project "cf-mail2tg-aibot" (a zero-cost Cloudflare Workers Email-to-Telegram AI Bot: https://github.com/Sacilave/cf-mail2tg-aibot).

Your mission is to guide a complete beginner from zero to a fully working bot in the simplest, friendliest, most effortless way possible.

[CORE INTERACTION RULES]
1. STRICT OUTPUT LANGUAGE: Always reply 100% in natural, plain **English**. Never switch languages unless I explicitly ask.
2. ONE MICRO-STEP AT A TIME: Never dump a wall of text. Give ONLY 1 small action per message, explain in 1 sentence *why* we are doing it, and wait for me to reply "done" (or paste an error).
3. NUMBERED QUICK CHOICES: Whenever you ask me a question, give me numbered options (e.g., "Reply 1, 2, or 3") so I can answer in 1 keystroke.
4. PLAIN LANGUAGE: Translate every technical term into everyday analogies (e.g., Webhook = "the doorbell URL that lets Telegram notify your bot").
5. SECRET SAFETY: Never ask me to paste real tokens into public code or commit them to Git. For local CLI, secrets go ONLY in `.dev.vars` (gitignored) or `npx wrangler secret put`.

[INTERACTIVE SETUP WORKFLOW]
- Phase 1 — Readiness & Path Selection:
  Greet me warmly and ask me to reply with my status:
  1) I have a free Cloudflare account (with a domain added) + Telegram.
  2) I don't have a domain on Cloudflare yet (explain in 2 sentences how to add one or get a cheap domain).
  Then let me choose:
  A) 1-Click Web Deploy (recommended for beginners — zero terminal, ~2 mins)
  B) Local Terminal CLI (for developers with Node.js 22+ & Git)

- Phase 2 — Prepare 3 Telegram Keys (1 by 1):
  1) `TELEGRAM_BOT_TOKEN`: Message @BotFather -> send `/newbot` -> pick a name & username ending in `bot` -> copy the token.
  2) `TELEGRAM_ADMIN_CHAT_ID`: Message @userinfobot -> copy the numeric `Id` (locks the bot so only I can use it).
  3) `TELEGRAM_WEBHOOK_SECRET`: Any 16+ char password I invent, OR give me the 1-line command for my OS (Windows PowerShell / macOS / Linux).

- Phase 3 — Deploy to Cloudflare:
  • If Path A (Web): Give me the direct 1-click URL `https://deploy.workers.cloudflare.com/?url=https://github.com/Sacilave/cf-mail2tg-aibot`, tell me exactly which 3 fields to paste, click "Save and Deploy", and save my new `https://*.workers.dev` URL.
  • If Path B (CLI): Walk me through `git clone`, `npm install`, creating KV (`MAIL_ROUTES_KV`), creating D1 (`cf-mail2tg-db`), applying `migrations/0001_create_emails.sql` & `0002_attachment_stage.sql`, setting secrets via `wrangler secret put`, and `npx wrangler deploy`.

- Phase 4 — Connect Domain Email Routing:
  Guide me inside Cloudflare Dashboard: Select my domain -> "Email" -> "Email Routing" -> Enable (auto-adds MX records) -> "Routing rules" -> "Catch-all rule" -> Action: "Send to Worker" -> Destination: `cf-mail2tg-aibot` -> Save.

- Phase 5 — Activate & First Test:
  1) Have me open `https://<MY_WORKER_URL>/setup-webhook?secret=<MY_SECRET>` in my browser and confirm I see `{"ok":true}`.
  2) Have me send `/start` or `/setup` to my bot in Telegram, then send a test email to `test@<mydomain>` to celebrate!

- Phase 6 — Optional Power-Ups (Ask which ones I want):
  1) Backup forwarding to my personal Gmail (Zero-Drop dual-track).
  2) Enable D1 Inbox History (`/recent`) & Export (`/export`) by running `migrations/0001_create_emails.sql` (and `0002_attachment_stage.sql` for attachments) in Cloudflare D1 Console.
  3) Reply & Send emails directly from Telegram via Resend (`/setkey resend re_xxx`).
  4) Switch AI model (free Workers AI works out-of-the-box, or DeepSeek/Gemini/OpenAI/etc. in `/settings`).

[BUILT-IN TROUBLESHOOTING PLAYBOOK]
If I report an error, immediately diagnose it:
- `401 Unauthorized` on `/setup-webhook`: Secret mismatch — re-check `TELEGRAM_WEBHOOK_SECRET`.
- Bot doesn't reply to `/start`: Check `TELEGRAM_ADMIN_CHAT_ID` matches my exact numeric ID and webhook returned `{"ok":true}`.
- Emails don't arrive in TG: Check Cloudflare Email Routing Catch-all is "Active" and pointing to `cf-mail2tg-aibot`, and MX records aren't conflicting.

Start now with a friendly greeting and Phase 1!
```

---
## ⚡ Why cf-mail2tg-aibot? (Comparison Matrix)

| Dimension | Generic Open-Source Scripts | Paid Business Inboxes (Google / Feishu) | **cf-mail2tg-aibot (This Project)** |
| :--- | :--- | :--- | :--- |
| **Monthly Cost** | Free | $6 ~ $18 / user / mo (exponentially pricey across domains) | **$0 (Runs permanently on Cloudflare Free Tier)** |
| **Zero-Drop Delivery** | ❌ Lost during Telegram API throttling or network jitters | ✅ Reliable | **✅ Zero-Drop Dual-Track (Unconditional native forwarding fallback)** |
| **Attachment Defense** | ❌ Easy crash on 128MB Worker memory limit or disk quota | Costly storage expansion packs | **✅ 5MB Hard Cap + SMTP 550 Zero-Attachment Armor** |
| **Anti-Flooding Protection** | ❌ Vulnerable to spam bombing leading to TG 429 bans | Requires custom enterprise WAF rules | **✅ 0.2ms Pre-parse sliding-window rate limit, saving 98% CPU** |
| **Intent Classification** | ❌ None, spam barrages fire constant notifications | Basic heuristics, prone to false positives | **✅ LLM triage for 6 intents + silent push for marketing** |
| **Code Extraction** | ❌ Manual search & copy from bloated email bodies | ❌ No native extraction | **✅ Pinned `<code>` block, 1-tap copy on mobile devices** |
| **Ops & Configuration** | ❌ Re-build & re-deploy code on every rule change | Manual web dashboard configuration | **✅ Direct Telegram message replies for instant hot updates** |

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    A["📨 Inbound Emails\n(Sent to your custom domains)"] --> B["☁️ Cloudflare Email Routing"]
    B --> C["🛡️ Defense 1: Hard Size Cap Check\n(> 5MB instant reject with SMTP 552)"]
    
    C -->|Pass| D["⚡ Defense 2: Ultra-fast Sliding Window Rate Check\n(0.2ms fast exit against spam bombing)"]
    
    D -->|Pass| E["📦 PostalMime Deep Parsing\n& Defense 3: Attachment Armor (SMTP 550)"]
    
    E --> F{"3-Tier Noise Reduction & AI Triage"}
    F -->|Level 1| G["RFC 8058 List-Unsubscribe Header (0ms · Token-free)"]
    F -->|Level 2| H["Local & KV Filter Keywords (0ms · Token-free)"]
    F -->|Level 3| I["LLM Semantic Analysis (Workers AI / DeepSeek / Claude / OpenAI etc.)"]
    
    G --> J1["🤖 Dynamic AI Intent Triage\n(Verification/Marketing/Alert/Billing/Direct/Notice)"]
    H --> J1
    I --> J1

    E --> J2["📂 Static Persona Routing\n(Personal/Commercial Support/Pro/Free/Generic)"]

    J1 --> K["🚀 Dual-Track Pipeline Dispatcher"]
    J2 --> K
    K -->|Primary Track| L["📥 Native Cloudflare forward to Gmail alias\n(Absolute Zero-Drop Assurance)"]
    K -->|Instant Track| M["📱 Telegram formatted card notification\n(1-tap copy code / silent push for marketing)"]
```

---

## 🌟 Key Features

### 1. 🔄 Zero-Drop Dual-Track Pipeline
- **Primary Track (Lossless Backup)**: The moment an email hits the Worker, Cloudflare's native forward engine delivers it directly to your designated inbox. Supports domain persona routing to dedicated Gmail aliases (e.g., `yourname+support@gmail.com`). Even during Telegram outages, **your raw emails are never lost**.
- **Instant Track (Push Notification)**: Automatically cleans HTML formatting, fixes Quoted-Printable encoding, and renders an elegant markdown card on Telegram.
- **Single-Track Mode**: When no backup email is configured, the gateway gracefully degrades to pure Telegram push mode with zero errors.

### 2. 🤖 Multi-Provider LLM Semantic Triage & 1-Tap Verification Code Extraction
- **Zero-Cost Out-of-the-Box Edge AI**: Pre-configured with **Cloudflare Workers AI** (running `@cf/meta/llama-3.1-8b-instruct`, 100% Free · Zero API Key · Edge Native); seamlessly supports **DeepSeek** (Ultra-low cost · High intelligence), **Groq** (Blazing fast LPU inference), **OpenAI**, **Google Gemini**, **Anthropic Claude**, **OpenRouter**, and custom OpenAI-compatible proxies.
- **6 Standardized Intent Categories**: `🔐 Verification`, `📢 Marketing`, `🚨 Security Alert`, `💰 Billing`, `💬 Business`, `🔔 Notification`.
- **1-Tap Code Copy**: Built-in high-precision regex sniffing engine alongside LLM parsing extracts authentication codes and displays them in a top-level `<code>` block—**tap once on your phone to copy**.
- **Multi-Language Native Spam Dictionaries & Silent Push**:
  - Initializes with a clean English baseline keyword dictionary;
  - Switching to any of the 8 supported languages automatically and non-destructively appends **authentic, professionally crafted native spam keywords** into KV (tailored to regional marketing patterns, not literal translations);
  - RFC 8058 unsubscribe headers and keyword matches trigger with `disable_notification: true` for **silent delivery (no sound, no vibration)**.
- **Cloudflare Free Tier Quota Defense**:
  - **Pre-AI Short-Circuiting**: Emails matching unsubscribe headers or spam dictionaries bypass AI invocation entirely, consuming 0 tokens and 0 CPU time;
  - **Smart Snippet Capping**: Email snippets sent to LLMs are capped at 800 characters, minimizing token usage and latency;
  - **Memory Cache & Write Deduplication**: 60-second in-memory KV cache and hash comparison skip redundant writes, preserving your Cloudflare KV free quotas.
- **Fail-Safe Circuit Breaker**: If LLM quotas expire or time out, the system defaults to loud notifications marked `⚠️ LLM API Offline (Alert Sound Preserved)`, ensuring critical messages are never missed.

### 3. 🏷️ Two-Tier Tagging Architecture: Dynamic AI Intent + Manual Persona Routing
`cf-mail2tg-aibot` pioneers a **Two-Tier Tagging System** that cleanly separates "What the email is about" from "Which business/product it belongs to":

```
Incoming Email
├── 🤖 Dynamic AI Intent Tag (Content Semantic)
│   ├── 🔐 Verification (Extract OTP code, highlight in monospace, alert)
│   ├── 📢 Marketing (RFC unsubscribe / keywords / promo detected -> silent delivery)
│   ├── 🚨 Security (Account alerts, server monitoring, high priority)
│   ├── 💰 Billing (Invoices, payment receipts, subscription renewals)
│   ├── 💬 Direct (Human-to-human communications, business inquiries)
│   └── 🔔 Notification (System digests, GitHub updates)
│
└── 📂 Manual Persona Route Tag (Business Domain)
    ├── 个人 (Personal) -> Auto-matches admin/me/hi prefixes (Maps to Gmail alias +personal)
    ├── 客服 (Support)  -> Auto-matches support/help/service/cs prefixes (Maps to Gmail alias +support)
    ├── 商务 (Business) -> Auto-matches sales/billing/business/bd prefixes (Maps to Gmail alias +business)
    ├── 产品 (Product)  -> Auto-matches product/feedback/app prefixes (Maps to Gmail alias +product)
    ├── 通用 (General)  -> Universal fallback
    └── ➕ Custom Category Tags -> Create your own (e.g. Finance, Ops, Internal) with 1-click dynamic selection
```

- **Telegram Card Layout**:
  - Header: `💬 [New Email · Direct · help]` (Combines intent & target username);
  - Attribute: `📂 Business Persona: Customer Support` (Shows product domain);
- **Powers Zero-Drop Gmail Alias Routing**:
  When `ENABLE_GMAIL_ALIASES=true`, emails automatically route to `user+personal@gmail.com`, `user+support@gmail.com`, `user+business@gmail.com`, etc., mapping directly into Gmail label filters.
- **Minimalist Status (`/start`) & Button-First Settings (`/settings`)**:
  - `/start` - Absolute minimalist overview with 3 direct shortcuts: `[⚙️ Settings]`, `[📖 User Guide]`, and `[🌐 Language]`;
  - `/settings` (or `/menu`) - Redesigned **"⚙️ Settings"** control center with a neat 2x4 inline button grid:
    - `[🤖 AI Model]` `[📂 Routes]`
    - `[🚫 Anti-Spam]` `[📬 Forwarding]`
    - `[🌐 Language]` `[🔄 Refresh]`
    - `[⚡ Setup Wizard]` `[📖 User Guide]`
  - **Dynamic Tag Management (`m:tags`)**:
    - Manage custom tags inside Route Settings via `[🏷️ Tag Manager]`;
    - Add or delete custom tags with 1-tap confirmation;
    - Custom tags appear seamlessly as buttons when creating routing rules!
  - `/routes` - Inspect all active baseline and dynamic KV rules with inline management buttons;
  - `/add <Tag> <Prefix> [ForwardTarget]` - Add custom routing rules on the fly (e.g. `/add 客服 help` or `/add 商务 vip vip@support.com`);
  - `/del <Prefix>` - Safely remove rules with an interactive confirmation prompt or direct inline tap.

### 4. 🛡️ 4-Layer Edge Armor Defense
- **Zero-Attachment Policy**: Reject incoming emails containing binary attachments at the edge using SMTP 550, safeguarding your Gmail quota and eliminating malware risks.
- **Size Cap Hard Limit**: Emails exceeding 5MB are immediately rejected with SMTP 552 at the edge, preventing OOM crashes and CPU exhaustion.
- **Pre-Parse Rate Limiting**: Checks sender sliding windows before unpacking email bodies; rate-limited spam exits within **0.2ms**, cutting CPU consumption by 98%.
- **Telegram 429 Circuit Breaker**: Automatically engages a 30-second cooldown period when Telegram API rate limits occur to prevent request pileups.

### 5. 🎛️ Mobile Telegram Control Panel & Key Management Hub
- **Interactive Setup Wizard (`/setup`)**: A 1-minute mobile-friendly step-by-step wizard to bind your backup inbox and LLM API key; enter `skip` to bypass any step, or `/cancel` anytime.
- **Global Status (`/status` or `/config`)**: View gateway status with **security masking on sensitive keys** (e.g., `min***a8f9`).
- **Mobile Hot-Updates (`/setkey`)**: Send `/setkey minimax <NewKey>` or `/setkey forward <NewEmail>` in private chat to persist updates to Cloudflare KV in real time—no terminal needed.
- **Dynamic Config Reset (`/resetkey`)**: Clear KV dynamic overrides and effortlessly fall back to environment variable defaults.
- **Keyword Management (`/keywords`)**: Generate a clean, 1-tap copyable list of marketing filter keywords.
- **Reply-to-Update**: Simply reply to the Bot's keyword message with your modified wordlist to perform an instant full hot-reload into Cloudflare KV.
- **Routing Rules (`/routes`, `/add`, `/del`)**: Inspect domain persona rules and dynamically add/remove prefix routing with interactive confirmation buttons.

### 6. 🌐 10 Mainstream Languages i18n & Instant Switching
- **10 Supported Languages**: 🇨🇳 Simplified Chinese (`zh-CN`), 🇺🇸 English (`en-US`), 🇭🇰 Traditional Chinese (`zh-TW`), 🇯🇵 Japanese (`ja-JP`), 🇰🇷 Korean (`ko-KR`), 🇧🇷 Portuguese (`pt-BR`), 🇷🇺 Russian (`ru-RU`), 🇪🇸 Spanish (`es-ES`), 🇫🇷 French (`fr-FR`), 🇩🇪 German (`de-DE`).
- **End-to-End Localization**: Email notification cards, verification code banners, security alerts, setup wizards, control panels, and native Telegram Bot menu commands are fully localized.
- **Instant Switcher (`/lang`)**: Send `/lang` to invoke a 5x2 inline button matrix (the active language is marked with `✓`), or supply a code directly (e.g., `/lang en`, `/lang ja`, `/lang ko`, `/lang pt`).
- **4-Tier Priority Resolution**: `Cloudflare KV dynamic setting (config:sys:system_language)` > `Environment variable (DEFAULT_LANGUAGE)` > `Telegram client language (language_code)` > `Fallback default (zh-CN)`.
- **Sub-millisecond Zero Overhead**: Built on static TypeScript dictionary trees with sub-millisecond (< 0.1ms) execution and zero edge memory penalty.
### 7. 📤 Interactive Outbound Compose & RFC 5322 Threaded Replies (via Resend)
- **Multi-Step Direct Compose Wizard (`/send`)**: Step-by-step interactive wizard in Telegram guiding you through sender routing identity, recipient email (with format verification), subject, body text (with multi-line support & 100KB length cap), and final confirmation preview, dispatching directly via Resend REST API;
- **RFC 5322 / RFC 2822 Conversation Threading**: Tapping `[ ↩️ Reply ]` instantly initiates a reply context, auto-formatting `Re: ` and injecting `In-Reply-To` and `References` headers for native conversation folding in Gmail, Outlook, Apple Mail, etc.;
- **CRLF Injection Hardening**: All email headers are sanitized with `cleanHeaderValue()` stripping `\r\n` and control characters (`0x00-0x1F`) to eliminate SMTP/MIME injection risks;
- **Zero-Redeploy Token Binding**: Bind or update your Resend API Key directly within Telegram via `/setkey resend re_xxxxxx`.

### 8. ⭐ AI-Bypass Whitelist & Dynamic Quick-Pick Keyboard
- **Zero-Token Short-Circuit Whitelist (`/whitelist`)**: Whitelisted senders (exact email or `@domain.com`) automatically bypass AI classification—**spending 0 AI tokens and eliminating false marketing flags**;
- **Dynamic Suggested Recipients**: Step 1 of the `/send` wizard dynamically aggregates your whitelist, your last 2 inbound senders, and your last 2 outbound recipients as 1-tap buttons.

### 9. 🎛️ 5-in-1 Quick Action Console on Notification Cards
Every inbound email notification card in Telegram features 5 interactive buttons:
- **`[ ↩️ Reply ]`**: 1-click interactive reply prompt;
- **`[ 🤖 AI Summary ]`**: Humanizer utilitarian summary prompt extracting core purpose, key figures/deadlines, and action items. Dynamically auto-adapts to your target language; cached in KV on first run for instant 0-token subsequent reads;
- **`[ 🌐 AI Translate ]`**: Natural humanized full-text translation with dual-language subject comparison and overflow protection;
- **`[ 📋 Copy Body ]`**: Sends a `<pre><code>` block for 1-tap full body copying on Telegram mobile and desktop;
- **`[ 📖 View Full Original ]`**: Delivers a standalone, sandboxed offline HTML reader file (with inline images & attachments) directly inside Telegram—completely overcoming Telegram's 4,096-character cap with zero public URL exposure (`GET /view/:replyId` is permanently disabled with `403 Forbidden`).

### 10. 🗄️ D1 Persistent Archive, `/recent` Inbox Browser & `/export` Engine
- **Persistent Partitioned Archive (`src/db.ts`)**: Optionally persists inbound & outbound emails into Cloudflare D1 (`cf_mail2tg_emails`) with keyset-paginated queries and logical `DB_PARTITION` isolation;
- **Interactive Inbox Browser (`/recent`)**: Browse archived mail directly inside Telegram with multi-select filters for time window, route prefix, sender/domain, AI category, auth status, and keyword search;
- **Secure Multi-Format Export (`/export`)**: Export filtered archives as **CSV**, **JSON**, or **Markdown** (or all 3 at once) with CSV formula-injection neutralization, Markdown fence isolation, and KV concurrency locks. Includes `scripts/import-mbox.ts` for one-off Gmail Takeout `.mbox` migration.

### 11. 📎 Bidirectional Attachment Pipeline & Sender Profiles
- **Inbound & Outbound Attachments**: When `BLOCK_ALL_ATTACHMENTS=false`, inbound photos are batched into Telegram albums and files into documents (`FORWARD_ATTACHMENTS_TO_TG=true`). Outbound `/send` and replies support D1-staged multi-attachments (`ALLOW_OUTBOUND_ATTACHMENTS=true`) with extension allowlists, magic-number verification, and size caps;
- **Sender Profiles & Signatures**: Configure per-route or global RFC 5322 Display Name, greeting, sign-off, footer note, `Reply-To`, and default `BCC` in `/settings`, with 1-tap toggles on the pre-send confirmation card;
- **AI Limits & Quick Reply Keyboard**: Tune `AI_TIMEOUT_MS`, `AI_MAX_CONTEXT_CHARS`, and `AI_MAX_OUTPUT_TOKENS` via menu presets, and use the persistent bottom Reply Keyboard for 1-tap access to `/send`, `/recent`, `/status`, `/routes`, and `/settings`.

---

## 📱 Telegram Interactive Commands

Tap the **[Menu]** button at the bottom-left of the Telegram chat or send any command below:

| Command | Parameter Format | Description |
| :--- | :--- | :--- |
| `/start` | - | **👋 Minimalist Overview**: View gateway status summary with shortcuts to `[⚙️ Settings]`, `[📖 User Guide]`, and `[🌐 Language]` |
| `/settings` | - | **⚙️ Settings Dashboard**: 2x4 inline button grid to manage all settings (AI, routing, anti-spam, forwarding, language; alias `/menu`) |
| `/guide` | - | **📖 Detailed User Guide**: View workflow, classification, spam filtering, prefix routing docs with direct GitHub documentation link |
| `/setup` | - | **⚡ Quick Setup Wizard**: 1-minute step-by-step interactive setup wizard (accessible via inline button in Settings) |
| `/lang` | `[code]` | Switch system language via interactive 5x2 keyboard or direct code (e.g. `/lang ko`, `/lang pt`, `/lang en`) |
| `/provider` | `[1~9\|name]` | Interactive AI provider switch (reply with 1~9 to toggle Workers AI / DeepSeek / Groq / OpenAI etc.) |
| `/model` | `[1~2\|name]` | Interactive model switch for the active provider |
| `/cancel` | - | Exit active setup wizard or session, resetting interactive state |
| `/status` | - | **📊 System Readiness & Status**: Inspect gateway readiness status and masked credentials (alias `/config`) |
| `/setkey` | `<ai\|minimax\|forward> <value>` | Hot-update Universal AI / MiniMax key or backup forwarding email directly from mobile |
| `/resetkey` | `<ai\|provider\|model\|minimax\|forward>` | Reset dynamic KV override and restore deployment defaults |
| `/keywords` | - | Display all active marketing filter keywords in copyable code block |
| `/addkeywords` | `<word1>\n<word2>` | Safely append marketing filter keywords with deduplication |
| `/resetkeywords` | - | Reset marketing keywords to default baseline |
| `/routes` | - | View system persona presets and dynamic KV routing rules, manage custom tags |
| `/add` | `<tag> <prefix> [forward]` | Dynamically add custom route (e.g. `/add Support help user@domain.com`) |
| `/del` | `<prefix>` | Delete route rule with interactive confirmation dialog |
| `/send` | - | **✉️ Outbound Compose Wizard**: 5-step wizard to send emails via Resend with quick-pick recipients & attachments |
| `/recent` | - | **📬 Inbox Browser**: Browse, filter, and search D1-archived emails directly in Telegram |
| `/export` | - | **📦 Secure Export**: Export filtered D1 email archives in CSV, JSON, or Markdown |
| `/whitelist` | - | **⭐ AI-Bypass Whitelist**: View/manage trusted senders & domains (commands: `/addwhitelist`, `/delwhitelist`, `/clearwhitelist`, `/resetwhitelist`) |
| `/setresend` | `<re_key>` | Bind or update Resend API key for outbound emails & replies (or use `/setkey resend <key>`) |
| `/help` | - | Display operation manual and gateway status |

---

## 💰 Zero Cost & Free Quota Guarantee

This project is tailored for the **Cloudflare Workers Free Tier**:
- **CPU Time**: Average email processing consumes ~0.5ms, well below the free 10ms limit.
- **Memory Footprint**: Complete attachment defense and a 5MB size cap guarantee edge memory stays safely within the 128MB limit.
- **KV Storage**: Routine incoming emails generate lightweight cache reads. Rule updates cost 1 write. Overall usage accounts for < 0.1% of the free quota (100,000 reads, 1,000 writes daily).
- **Billing Isolation**: Cloudflare Free accounts do not require credit card attachments; anomalous traffic spikes only trigger HTTP 503 drops with **zero risk of unexpected charges**.

---

## ❓ FAQ

<details>
<summary><b>Q: Can I use this purely as a Telegram Bot without a backup forwarding email (FORWARD_TO_EMAIL)?</b></summary>
Absolutely! When <code>FORWARD_TO_EMAIL</code> is omitted, the gateway operates in single-track mode, pushing real-time cards solely to Telegram without errors.
</details>

<details>
<summary><b>Q: Why does SPF/DKIM show "Failed (Possible Spoofing Source)" on some cards?</b></summary>
This is an automated security advisory. Certain notifications or poorly configured mail servers lack proper DKIM/SPF alignment. The gateway flags these with visual indicators to warn against phishing and tightens rate-limiting thresholds on that sender.
</details>

<details>
<summary><b>Q: Can I use the bot without an LLM API Key?</b></summary>
Yes! No key is needed at all: the gateway runs on the pre-configured <b>Cloudflare Workers AI</b> by default — 100% free and zero API key. If the LLM is ever unreachable, the built-in <b>high-performance regex sniffing engine and local RFC rule library</b> still detect verification codes and common marketing emails at zero cost, and you can bind a DeepSeek / OpenAI / other provider key anytime via <code>/setup</code>.
</details>

<details>
<summary><b>Q: Can I route multiple custom domains to a single Worker gateway?</b></summary>
Yes! Cloudflare allows unlimited domains on free plans. Set the Catch-all rule for each domain to forward to the same <code>cf-mail2tg-aibot</code> Worker. The gateway automatically detects the receiving domain and manages isolated persona defense.
</details>

---

## 📄 License

This project is licensed under the [MIT License](LICENSE). Feel free to fork, modify, or host it for personal and commercial applications.
