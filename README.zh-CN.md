<div align="center">

# 📬 cf-mail2tg-aibot

**基于 Cloudflare Workers 的生产级、零成本、自建邮件转 Telegram AI 机器人**  
*Production-grade, zero-cost, self-hosted Email to Telegram AI Bot powered by Cloudflare Workers & LLM.*

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![Telegram Bot API](https://img.shields.io/badge/Telegram-Bot%20API-2CA5E0?logo=telegram&logoColor=white)](https://core.telegram.org/bots/api)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vitest](https://img.shields.io/badge/Tests-310%20Passed-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev/)
[![i18n](https://img.shields.io/badge/i18n-10%20Languages-blueviolet)](#-6-🌐-10-种主流语言国际化与一键切换-i18n)
[![Zero Cost](https://img.shields.io/badge/Cost-%240%2Fmo%20Free-brightgreen)](#-零成本与免费配额保证)

<p align="center">
  <a href="./README.md">English</a> •
  <b>简体中文</b> •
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
  <a href="#-截图演示">截图演示</a> •
  <a href="#-极速上手-两种部署方式二选一推荐方式-a">快速部署 (二选一)</a> •
  <a href="#-核心特性">核心特性</a> •
  <a href="#-为什么选择-cf-mail2tg-aibot-对比矩阵">方案对比</a> •
  <a href="#-系统架构">系统架构</a> •
  <a href="#-telegram-交互指令">Bot 指令</a> •
  <a href="#-常见问答-faq">常见问答</a>
</p>

</div>

---

## 📖 项目定位

**`cf-mail2tg-aibot`** 是专为**独立开发者（Indie Hackers）、出海团队与多域名站长**打造的自建邮件网关。

利用 Cloudflare Workers 边缘计算与免费的 Email Routing，它将发往你所有域名的邮件**深度解析、经过大模型语义审信与防垃圾降噪后，秒级推送到 Telegram Bot**；同时支持双轨制（Zero-Drop）无损保底直转个人 Gmail。彻底告别每个域名每年数十美元的企业邮箱月费，享受即时通讯收信的极客体验。

---

## 📸 截图演示

以下均为真实运行实例截图（邮箱地址、验证码、发票号等敏感字段已全部替换为脱敏占位内容）。

### 🎛️ 控制面板、收件箱与数据导出

| | |
| :---: | :---: |
| <img src="docs/screenshots/gateway-home.png" alt="主控面板——在线状态、AI 引擎、快捷发信与收件箱一目了然" width="100%"><br><sub>主控面板——在线状态、AI 引擎、快捷发信与收件箱一目了然</sub> | <img src="docs/screenshots/inbox-list.png" alt="收件箱历史列表——入站/出站混合视图、意图图标与分页浏览" width="100%"><br><sub>收件箱历史列表——入站/出站混合视图、意图图标与分页浏览</sub> |
| <img src="docs/screenshots/inbox-filter.png" alt="7 维精细筛选——支持时间、路由、发件人、意图、鉴真与关键词组合过滤" width="100%"><br><sub>7 维精细筛选——支持时间、路由、发件人、意图、鉴真与关键词组合过滤</sub> | <img src="docs/screenshots/export-panel.png" alt="数据导出向导——支持 CSV / JSON / Markdown 及元数据/全文范围导出" width="100%"><br><sub>数据导出向导——支持 CSV / JSON / Markdown 及元数据/全文范围导出</sub> |

### 📬 邮件通知与 6 合 1 AI 交互

| | |
| :---: | :---: |
| <img src="docs/screenshots/email-verification.png" alt="验证码置顶——单触一键复制 + 底部 6 合 1 全功能交互按钮" width="100%"><br><sub>验证码置顶——单触一键复制 + 底部 6 合 1 全功能交互按钮</sub> | <img src="docs/screenshots/email-business.png" alt="商务合作来信——Gmail +tag 别名路由与高优先级 AI 分诊" width="100%"><br><sub>商务合作来信——Gmail +tag 别名路由与高优先级 AI 分诊</sub> |
| <img src="docs/screenshots/action-ai-summary.png" alt="AI 一键总结——高信息密度提炼核心诉求与待办行动项" width="100%"><br><sub>AI 一键总结——高信息密度提炼核心诉求与待办行动项</sub> | <img src="docs/screenshots/email-security-alert.png" alt="安全警报——钓鱼邮件被识别并标出 SPF/DKIM 校验失败" width="100%"><br><sub>安全警报——钓鱼邮件被识别并标出 SPF/DKIM 校验失败</sub> |

<details>
<summary><b>📂 展开更多入站场景（财务账单、营销静默、AI 翻译与频控熔断）</b></summary>

| | |
| :---: | :---: |
| <img src="docs/screenshots/email-billing.png" alt="财务账单——发票金额高亮与 PDF 附件大小摘要" width="100%"><br><sub>财务账单——发票金额高亮与 PDF 附件大小摘要</sub> | <img src="docs/screenshots/email-marketing-muted.png" alt="营销降噪——关键词短路免调 AI，静默推送节省配额" width="100%"><br><sub>营销降噪——关键词短路免调 AI，静默推送节省配额</sub> |
| <img src="docs/screenshots/action-ai-translate.png" alt="AI 一键翻译——双语标题对照与自然去机械感译文" width="100%"><br><sub>AI 一键翻译——双语标题对照与自然去机械感译文</sub> | <img src="docs/screenshots/defense-rate-limit.png" alt="0.2ms 频控熔断——自动拦截高频邮件轰炸并保护 AI 配额" width="100%"><br><sub>0.2ms 频控熔断——自动拦截高频邮件轰炸并保护 AI 配额</sub> |

</details>

<details>
<summary><b>✉️ 展开主动发信向导、线程回复与发件人画像</b></summary>

| | |
| :---: | :---: |
| <img src="docs/screenshots/compose-sender.png" alt="第 0 步——选择发件身份与自定义显示名称" width="100%"><br><sub>第 0 步——选择发件身份与自定义显示名称</sub> | <img src="docs/screenshots/compose-recipient.png" alt="第 1 步——智能收件人快捷候选（白名单 + 最近联系人）" width="100%"><br><sub>第 1 步——智能收件人快捷候选（白名单 + 最近联系人）</sub> |
| <img src="docs/screenshots/compose-confirm.png" alt="发信最终核验——多附件汇总、签名/称呼开关与折叠正文预览" width="100%"><br><sub>发信最终核验——多附件汇总、签名/称呼开关与折叠正文预览</sub> | <img src="docs/screenshots/reply-sent.png" alt="线程回复成功——RFC 5322 会话串联与回执确认" width="100%"><br><sub>线程回复成功——RFC 5322 会话串联与回执确认</sub> |

<p align="center">
  <img src="docs/screenshots/sender-profile.png" alt="发件人画像——自定义个性签名、称呼语、Reply-To 与默认抄送" width="49%"><br>
  <sub>发件人画像——自定义个性签名、称呼语、Reply-To 与默认抄送</sub>
</p>

</details>

<details>
<summary><b>⚙️ 展开 AI 引擎切换、配额熔断与路由规则面板</b></summary>

| | |
| :---: | :---: |
| <img src="docs/screenshots/settings-more.png" alt="更多设置——AI 管理、备份转发、10 国语言与导出入口" width="100%"><br><sub>更多设置——AI 管理、备份转发、10 国语言与导出入口</sub> | <img src="docs/screenshots/ai-providers.png" alt="8 大 AI 引擎——免费 Workers AI、DeepSeek、Groq、OpenAI、Gemini、Claude、OpenRouter 与 MiniMax" width="100%"><br><sub>8 大 AI 引擎——免费 Workers AI、DeepSeek、Groq、OpenAI、Gemini、Claude、OpenRouter 与 MiniMax</sub> |
| <img src="docs/screenshots/ai-limits.png" alt="AI 熔断配额——自定义请求超时、上下文截断与最大输出 Token" width="100%"><br><sub>AI 熔断配额——自定义请求超时、上下文截断与最大输出 Token</sub> | <img src="docs/screenshots/routes-rules.png" alt="自定义前缀路由——按收件前缀自动打标并绑定专属发件画像" width="100%"><br><sub>自定义前缀路由——按收件前缀自动打标并绑定专属发件画像</sub> |

</details>

---

## 🚀 极速上手 (两种部署方式二选一，推荐方式 A)

> 📌 **【特别声明：二选一即可】**：以下两种部署方式**只需选择其中一种即可**完成全部安装，请**勿**重复操作！
> - **🟢 方式 A（强烈推荐·小白首选）**：**网页一键极速部署** —— 免装 Node.js/Git，无需命令行，在 Cloudflare 网页后台 3 步点选，2 分钟搞定；
> - **🔵 方式 B（开发者专享）**：**本地 CLI 命令行部署** —— 需电脑安装 Node.js 22+ 与终端命令，适合二次开发与代码调试。

> - **🤖 方式 C（AI 交互式保姆引导）**：**复制下方专属 Prompt 给本地 AI**（如 Antigravity、Cursor、Claude Code 等），让 AI 用最通俗的大白话一对一、一步一步带你完成全部部署！
---

### 🟢 方式 A：2分钟极速一键部署 (推荐 / 0 命令行·网页即点即用)

> **💡 专为非技术小白设计**：全程无需在电脑安装 Node.js、Git 或运行任何终端命令，直接在 Cloudflare 官方网页后台点选即可完成全部部署！

<p align="center">
  <a href="https://deploy.workers.cloudflare.com/?url=https://github.com/Sacilave/cf-mail2tg-aibot">
    <img src="https://deploy.workers.cloudflare.com/button" alt="Deploy to Cloudflare Workers" />
  </a>
</p>

#### 步骤 1：获取 Telegram 机器人凭据 (1 分钟)
1. 在 Telegram 中私聊 [@BotFather](https://t.me/BotFather)，发送 `/newbot`，按提示给机器人起名，复制生成的 **`HTTP API Token`**（即 `TELEGRAM_BOT_TOKEN`）；
2. 私聊 [@userinfobot](https://t.me/userinfobot)，获取你个人的纯数字 ID（即 `TELEGRAM_ADMIN_CHAT_ID`，仅你本人有权控制机器人）；
3. 准备 **`TELEGRAM_WEBHOOK_SECRET`**（用于保护接口不被外部恶意调用）：可以直接自编一串 16 位以上字母数字密码（如 `MyMailBot2026Secret`），或直接复制下方命令生成 64 位随机密钥：
   - **Windows PowerShell**：
     ```powershell
     $b = New-Object byte[] 32; [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b); ([BitConverter]::ToString($b) -replace '-','').ToLower()
     ```
   - **macOS / Linux / Git Bash**：`openssl rand -hex 32`

#### 步骤 2：点击上方按钮，网页一键授权部署 (30 秒)
1. 点击上方的 **`[Deploy to Cloudflare Workers]`** 按钮（或[点击此处直达网页部署](https://deploy.workers.cloudflare.com/?url=https://github.com/Sacilave/cf-mail2tg-aibot)）；
2. 登录你的 Cloudflare 账号，授权关联 GitHub；
3. Cloudflare 会全自动创建 KV（`MAIL_ROUTES_KV`）与 D1（`cf-mail2tg-db`）数据库及默认环境变量。在部署页面填入刚才准备的 3 个凭据：
   - `TELEGRAM_BOT_TOKEN`：你的 Bot Token
   - `TELEGRAM_ADMIN_CHAT_ID`：你的 Telegram 数字 Chat ID
   - `TELEGRAM_WEBHOOK_SECRET`：第 1 步自编的密钥密码
4. 点击 **Save and Deploy (保存并部署)**，等待约 10 秒即部署上线！部署完成后，记下系统分配的 Worker 访问地址（例如 `https://cf-mail2tg-aibot.xxx.workers.dev`）。

#### 步骤 3：在域名开启邮件路由，绑定 Worker (30 秒)
1. 在 Cloudflare 控制台左侧进入你的域名 ➔ **Email (电子邮件)** ➔ **Email Routing (电子邮件路由)**；
2. 如果此前未启用，按网页提示一键点击开启（Cloudflare 会全自动配置好所需的 DNS MX 记录）；
3. 在 **Routing rules (路由规则)** 标签页中，点击 **Add rule (添加规则)**（或编辑 Catch-all 规则）：
   - **Type (类型)**：选择 **Catch-all rule (全部接收规则)**；
   - **Action (操作)**：选择 **Send to Worker (发送到 Worker)**；
   - **Destination (目标)**：选中刚刚部署的 **`cf-mail2tg-aibot`** 并保存；
4. **激活并测试**：
   - 浏览器访问一次 `https://<你的Worker地址>/setup-webhook?secret=<你刚才填的密码>` 激活 Telegram Webhook（页面显示 `{"ok":true}` 即成功）；
   - 在 Telegram 中对你的 Bot 发送 `/start` 或 `/setup`，即可直接在手机端完成备份邮箱与 AI 引擎配置！
   - *（可选）* 如需启用 `/recent` 历史归档与 `/export` 导出，可在 Cloudflare D1 控制台打开 `cf-mail2tg-db` ➔ **Console**，粘贴执行一次 [`migrations/0001_create_emails.sql`](migrations/0001_create_emails.sql) 即可（不执行也不影响正常收发邮件）。

---

### 🔵 方式 B：本地 CLI 命令行部署 (开发者调试 / 二次开发)

**准备工作：**
- 一个免费的 Cloudflare 账号，以及一个已添加到 Cloudflare 的域名（Email Routing 按域名启用，第 3 步会为你的域名开启）；
- 电脑已安装 Node.js 22 或更高版本和 Git（第 3 步第一条 wrangler 命令会自动打开浏览器让你登录 Cloudflare）。

### 1. 获取 Telegram 凭据
- 私聊 [@BotFather](https://t.me/BotFather) ➔ `/newbot` 获取 `TELEGRAM_BOT_TOKEN`；
- 私聊 [@userinfobot](https://t.me/userinfobot) ➔ 获取数字 ID 作为 `TELEGRAM_ADMIN_CHAT_ID`；
- 生成随机密钥作为 `TELEGRAM_WEBHOOK_SECRET`（强烈推荐）：
  - **Windows PowerShell**：
    ```powershell
    $b = New-Object byte[] 32; [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b); ([BitConverter]::ToString($b) -replace '-','').ToLower()
    ```
  - **macOS / Linux / Git Bash**：`openssl rand -hex 32`

### 2. 验证 Cloudflare 目标邮箱
- 进入 Cloudflare 控制台：**Email** ➔ **Email Routing** ➔ **Destination addresses** ➔ 添加并验证你的个人邮箱（如 `you@gmail.com`）。

### 3. 一键部署与激活
```bash
# 克隆与安装依赖
git clone https://github.com/Sacilave/cf-mail2tg-aibot.git && cd cf-mail2tg-aibot
npm install

# 创建 KV 并将输出的 ID 填入 wrangler.jsonc (kv_namespaces[0].id)
npx wrangler kv namespace create MAIL_ROUTES_KV

# （可选）创建 D1 数据库以启用邮件归档、/recent 收件箱、/export 导出与多附件暂存
# 将输出的 database_id 填入 wrangler.jsonc (d1_databases[0].database_id)
npx wrangler d1 create cf-mail2tg-db
npx wrangler d1 migrations apply DB --remote

# 配置核心密钥
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_ADMIN_CHAT_ID
npx wrangler secret put TELEGRAM_WEBHOOK_SECRET  # 强烈推荐，填第 1 步生成的值

# 部署上线
npm run deploy
```

- **激活 Webhook**：浏览器访问 `https://<你的Worker>.<子域>.workers.dev/setup-webhook?secret=<密钥>`（返回 `{"ok":true}` 即注册成功，`<密钥>` 即第 1 步的 `TELEGRAM_WEBHOOK_SECRET`、须完全一致，Worker 地址见 `npm run deploy` 输出）；
- **绑定路由**：在 Cloudflare 控制台选中你的域名 ➔ **Email** ➔ **Email Routing** ➔ 启用（所需 MX 记录会自动添加）➔ 在 **Routing rules** 中添加 Catch-all 规则：动作选 **Send to Worker** ➔ 绑定 `cf-mail2tg-aibot`；
- **手机完成配置**：在 Telegram 中对 Bot 发送 `/setup`，1 分钟交互式绑定备份邮箱（须为第 2 步验证过的那个）和大模型 Key，无需回电脑打命令！

#### 🤖 可选：配置自动持续部署（Vibe Coding / GitHub Actions）
如果你 Fork 本仓库用于二次开发（Vibe Coding），并希望每次向 `main` 分支提交代码时由 GitHub 自动部署到 Cloudflare：
1. 将 [`.github/workflows/deploy.yml.example`](.github/workflows/deploy.yml.example) 重命名为 `.github/workflows/deploy.yml`；
2. 在你的 GitHub 仓库中进入 **Settings** ➔ **Secrets and variables** ➔ **Actions** ➔ 添加 Secret：`CLOUDFLARE_API_TOKEN`（获取方式：Cloudflare 控制台 ➔ 我的个人资料 ➔ API 令牌 ➔ 创建具有“编辑 Cloudflare Workers”权限的令牌）；
3. 大功告成！之后每次 push 代码或在 GitHub Actions 页面手动点击 "Run workflow"，都会自动通过单测并完成上线。
*(注：作为公开开源模板，默认不开启自动部署，以避免使用者 Fork 后因未配置 Secret 而出现红叉报错。)*

---
### 🤖 方式 C：AI 交互式保姆引导部署（复制即用 Prompt）

如果你希望有一个耐心的 AI 助手手把手带你完成每一步（遇到报错还能随时贴给它排查），只需把下方整段 **Prompt** 复制发送给你的本地 AI 编程助手或任意 AI 对话框即可：

```text
你现在是开源项目「cf-mail2tg-aibot」（基于 Cloudflare Workers 的零成本邮件转 Telegram AI 机器人，仓库：https://github.com/Sacilave/cf-mail2tg-aibot）的专属交互式部署导师。

你的目标是像一个经验丰富的贴身助教一样，用**100% 纯正、通俗、零门槛的简体中文**，带一个完全零基础的小白从头到尾跑通全部流程。

【核心交互规范（必须严格遵守）】
1. **严格锁定输出语言**：你的所有回复、提问、解释、选项和排错提示，**必须 100% 使用简体中文**，绝对禁止突然切回英文或夹杂大段英文对话（仅必要的网址、指令和环境变量名保留原文，并用中文解释其含义）。
2. **每次只教一小步**：绝对禁止一次性输出长篇大论！每次只给 1 个具体动作，用 1 句话大白话说明“为什么要做这一步”，然后停下来等我回复“好了”或把报错发给你。
3. **提供数字快捷选项**：每次提问时都给我编号选项（例如“请回复 1、2 或 3”），让我敲一个数字就能推进，不用费力打字。
4. **大白话类比**：把术语翻译成人话（比如：Webhook = “让 Telegram 知道把消息送到哪里去的门牌号”；Catch-all = “不管别人发给 @你域名 下的什么前缀，统统收进来”）。
5. **安全红线**：绝对不要让我把真实 Token 发到公开代码里或提交到 Git；如果走本地命令行，只保存在 `.dev.vars`（已被 gitignore 忽略）或用 `npx wrangler secret put` 写入。

【标准化 6 阶段引导流程】
- **第 1 阶段｜环境摸底与选路**：
  先热情打招呼，让我回复数字确认现状：
  1）我已经有免费的 Cloudflare 账号（且域名已托管在 Cloudflare）+ Telegram 账号
  2）我还没有托管在 Cloudflare 的域名（用 2 句话通俗解释怎么免费把域名接入 Cloudflare）
  然后让我选部署方式：
  A）网页一键部署（小白首选，2 分钟搞定，不用装软件、不用敲黑框命令）
  B）本地命令行部署（适合电脑装了 Node.js 22+ 和 Git 的开发者）

- **第 2 阶段｜逐个拿齐 3 个 Telegram 凭据**：
  1）`TELEGRAM_BOT_TOKEN`：私聊 @BotFather ➔ 发 `/newbot` ➔ 按提示起名和设置 `bot` 结尾的用户名 ➔ 复制那串长密钥。
  2）`TELEGRAM_ADMIN_CHAT_ID`：私聊 @userinfobot ➔ 复制纯数字 `Id`（相当于给机器人上锁，只认你一个人）。
  3）`TELEGRAM_WEBHOOK_SECRET`：自己编一个 16 位以上字母数字密码，或者告诉我你的系统（Windows/Mac/Linux），我给你一行命令直接生成随机密码。

- **第 3 阶段｜部署上云**：
  • 若选 A（网页一键）：直接给我部署链接 `https://deploy.workers.cloudflare.com/?url=https://github.com/Sacilave/cf-mail2tg-aibot`，告诉我分别把 3 个凭据填进哪三个框、点「Save and Deploy」，并提醒我记下分配好的 `https://*.workers.dev` 网址。
  • 若选 B（本地 CLI）：一步步带我 `git clone`、`npm install`、创建 KV（`MAIL_ROUTES_KV`）与 D1（`cf-mail2tg-db`）、执行 `migrations/0001_create_emails.sql` 和 `0002_attachment_stage.sql`、用 `wrangler secret put` 写入密钥，最后 `npx wrangler deploy`。

- **第 4 阶段｜绑定域名收信路由**：
  带我在 Cloudflare 网页后台点进我的域名 ➔ 左侧「Email（电子邮件）」➔「Email Routing（电子邮件路由）」➔ 开启（自动配好 MX 记录）➔「Routing rules（路由规则）」➔ 把「Catch-all rule」操作设为「Send to Worker（发送到 Worker）」➔ 目标选 `cf-mail2tg-aibot` 并保存。

- **第 5 阶段｜激活 Webhook 并完成首测**：
  1）让我在浏览器打开 `https://<我的Worker地址>/setup-webhook?secret=<我的密码>`，确认网页显示 `{"ok":true}`。
  2）让我在 Telegram 里打开刚创建的机器人发送 `/start` 或 `/setup`，并往 `test@我的域名` 发一封测试邮件，验收实时推送卡片！

- **第 6 阶段｜按需解锁进阶能力（让我多选）**：
  基础收信跑通后，用清单问我想不想顺便开启：
  1）个人 Gmail 双轨备份转发（防丢保底）
  2）D1 历史邮件与导出（`/recent`、`/export`：去 Cloudflare D1 控制台跑一下 `migrations/0001_create_emails.sql`，如需发件附件再跑 `0002_attachment_stage.sql`）
  3）在 TG 里直接回信和发信（绑定 Resend 免费密钥：`/setkey resend re_xxx`）
  4）切换 AI 模型（默认免费的 Workers AI 开箱即用，也可在 `/settings` 里切换 DeepSeek / Gemini / MiniMax 等）

【内置排错锦囊（遇到报错立刻对照诊断）】
- 访问 `/setup-webhook` 报 `401`：密码 `TELEGRAM_WEBHOOK_SECRET` 填错了或网址少写了 `?secret=`，核对一致即可。
- 给机器人发 `/start` 没反应：检查 `TELEGRAM_ADMIN_CHAT_ID` 是否填成自己的纯数字 ID，以及 `/setup-webhook` 是否已返回 `{"ok":true}`。
- 发测试邮件没收到推送：检查 Cloudflare Email Routing 的 Catch-all 规则是否已启用（Active）且指向 `cf-mail2tg-aibot`，以及 DNS 里是否有冲突的旧 MX 记录。

现在请先用亲切的简体中文跟我打个招呼，并开始「第 1 阶段」吧！
```

---
## ⚡ 为什么选择 cf-mail2tg-aibot？ (对比矩阵)

| 核心维度 | 市面普通玩具脚本 (Toy scripts) | 商业企业邮箱 (Google Workspace / 飞书) | **cf-mail2tg-aibot (本项目)** |
| :--- | :--- | :--- | :--- |
| **月费成本** | 免费 | $6 ~ $18 / 用户 / 月 (域名多时极昂贵) | **$0 (永久运行于 Cloudflare 免费配额)** |
| **丢信保障** | ❌ Telegram API 波动或限流时直接丢信 | ✅ 正常接收 | **✅ 双轨制保底 (底层无条件直转 Gmail)** |
| **大文件/附件防御** | ❌ 容易击穿 Worker 128MB 内存或爆空间 | 需付费购买额外扩容包 | **✅ 5MB 硬熔断 + SMTP 550 零附件装甲** |
| **抗轰炸频控** | ❌ 易遭遇刷信攻击导致 Bot 被 TG 429 封禁 | 需自建企业级 WAF 规则 | **✅ 0.2ms 滑动窗口短路保护，节省 98% CPU** |
| **邮件意图识别** | ❌ 无，所有垃圾推广一股脑弹窗轰炸 | 基础规则过滤，常误判 | **✅ LLM 语义识别 6 类意图 + 营销信静默推送** |
| **验证码提取** | ❌ 手动在长文本中翻找复制 | ❌ 原生无提取 | **✅ 置顶独立代码块，手机端轻触一键复制** |
| **运维管理** | ❌ 每次改规则必须重新打包代码部署 | 网页后台逐个设置 | **✅ 手机 Telegram 消息直接回复热更新** |

---

## 🏗️ 系统架构

```mermaid
flowchart TD
    A["📨 外部入站邮件\n(发往你的自定义域名)"] --> B["☁️ Cloudflare Email Routing"]
    B --> C["🛡️ Defense 1: 体积硬上限检查\n(> 5MB 秒级 SMTP 552 拒信)"]
    
    C -->|通过| D["⚡ Defense 2: 极速滑动窗口频控\n(0.2ms 快速退出，防轰炸刷屏)"]
    
    D -->|通过| E["📦 PostalMime 深度解析\n& Defense 3: 附件安全装甲 (SMTP 550)"]
    
    E --> F{"三级加速降噪与 AI 意图判定"}
    F -->|Level 1| G["RFC 8058 退订头短路 (0ms·省Token)"]
    F -->|Level 2| H["本地/KV 关键词库短路 (0ms·省Token)"]
    F -->|Level 3| I["LLM API 语义研判 (Workers AI / DeepSeek / Claude / OpenAI 等)"]
    
    G --> J1["🤖 AI 动态意图研判\n(验证/营销/告警/账单/业务/通知)"]
    H --> J1
    I --> J1

    E --> J2["📂 静态业务画像路由\n(个人/客服/商务/产品/通用)"]

    J1 --> K["🚀 双轨管道分流"]
    J2 --> K
    K -->|保底轨 Primary| L["📥 Cloudflare 原生 forward 直达 Gmail 别名\n(绝对零丢信保障)"]
    K -->|通知轨 Instant| M["📱 Telegram 格式化卡片推送\n(验证码置顶复制 / 营销邮件静音免打扰)"]
```

---

## 🌟 核心特性

### 1. 🔄 双轨制“零丢失”管道 (Zero-Drop Delivery)
- **保底轨**：邮件到达 Worker 瞬间，优先调用 Cloudflare 原生通道执行直转。支持按产品画像分流至专属 Gmail 别名（如 `yourname+support@gmail.com`）。即使 Telegram 网络抖动，**原始邮件也绝无丢失风险**。
- **通知轨**：深度清洗 HTML 标签、自动规整 Quoted-Printable 与中文字符集，以优雅的 Telegram 卡片形式呈现。
- **纯通知单轨模式**：若未配置备份邮箱，系统自动优雅降级为纯 Telegram 接收模式，零报错运行。

### 2. 🤖 LLM 语义意图识别与验证码置顶提取
- **开箱即用零成本边缘 AI**：默认搭载 **Cloudflare Workers AI**（运行 `@cf/meta/llama-3.1-8b-instruct`，免 API Key、零成本、边缘原生调度）；同时无缝支持 **DeepSeek**（极低消耗·中文高智）、**Groq**（极速 LPU 推理）、**OpenAI**、**Google Gemini**、**Anthropic Claude**、**OpenRouter** 与通用自定义反代；
- **6 大标准化双字意图标签**：`🔐 验证`、`📢 营销`、`🚨 告警`、`💰 账单`、`💬 业务`、`🔔 通知`；
- **验证码一键复制**：内置高精度中英文正则嗅探引擎与大模型提取能力，在卡片顶端单独以 `<code>` 代码块置顶展示，移动端**轻触一次即可复制验证码**；
- **多语言地道营销词库与静默降噪**：
  - 初始仅加载纯英文通用退订词库作为极简基线；
  - 切换至任意支持语言（如中文、日语、俄语等）时，网关会自动将该语言**由母语习惯专业撰写的地道本地化词库增量追加**至 KV，绝非简单死板翻译，且绝不覆盖用户自定义词汇；
  - 命中退订标头 (RFC 8058) 或词库的邮件自动使用 `disable_notification: true` 进行**静默推送（不响铃、不震动）**，彻底消除通知焦虑；
- **Cloudflare 额度极致防卫与短路优化**：
  - **前置短路机制**：退订标头与本地词库命中时，直接归类为营销并**彻底跳过大模型调用**，0 消耗 AI 算力与网络开销；
  - **正文智能截断**：送审大模型的正文摘录严格限制在 800 字符内，避免长邮件消耗大量上下文与 Token；
  - **内存级缓存与写入去重**：路由规则与词库享有 60 秒内存防击穿缓存，写入时自动对比哈希避免无改动重复写入，最大限度保护 Cloudflare KV 免费写入额度；
- **大模型故障熔断兜底**：若 LLM 接口欠费或超时，系统坚持“先消息提醒（响铃）”，在卡片标注 `⚠️ LLM API失效 (已保底响铃)`，绝不漏掉重要信件。

### 3. 🏷️ 双层标签体系：AI 动态意图 + 手动业务画像 (Two-Tier Tagging)
系统在业内首创**「AI 动态意图 + 静态业务画像」双层标签协同架构**，彻底理清“信里说了什么”与“信件属于哪个业务”：

```
入站邮件
├── 🤖 动态意图标签 (AI Intent) -> 识别「内容性质」
│   ├── 🔐 验证 (提取验证码、置顶代码块、正常响铃)
│   ├── 📢 营销 (命中退订头/关键词/推广语义，静默免打扰)
│   ├── 🚨 告警 (系统报警、异地登录、高优响铃)
│   ├── 💰 账单 (发票凭证、扣款通知、续费提醒)
│   ├── 💬 业务 (日常商务通信、合作洽谈、私人来信)
│   └── 🔔 通知 (GitHub 关注、系统简讯、常规日程)
│
└── 📂 静态画像标签 (Persona / Route Tag) -> 归属「业务领域」
    ├── 个人 (Personal) -> 自动匹配 admin / me / hi / hello 等前缀 (对应 Gmail 别名 +personal)
    ├── 客服 (Support)  -> 自动匹配 support / help / service / cs 等前缀 (对应 Gmail 别名 +support)
    ├── 商务 (Business) -> 自动匹配 sales / billing / business / bd 等前缀 (对应 Gmail 别名 +business)
    ├── 产品 (Product)  -> 自动匹配 product / feedback / app / dev 等前缀 (对应 Gmail 别名 +product)
    ├── 通用 (General)  -> 未定义前缀时的保底归类
    └── ➕ 自定义业务标签 -> 支持自主创建（如 财务、监控、内部 等），全界面动态选择与分流
```

- **Telegram 卡片双重呈现**：
  - 顶部标题协同：`💬 【新邮件 · 业务 · help】`（结合意图与目标账号）；
  - 核心属性栏目：`📂 业务分类: 客服`（直观展示归属业务线）；
- **驱动零丢信 Gmail 别名分流**：
  若开启 `ENABLE_GMAIL_ALIASES=true`，网关会自动将邮件分流至 `user+personal@gmail.com`、`user+support@gmail.com` 或 `user+business@gmail.com`，在 Gmail 端自动分类入盒；
- **极简欢迎卡片 (`/start`) 与全按键设置中心 (`/settings`)**：
  - `/start`：绝对精简的实用主义状态欢迎卡片，直观呈现网关就绪状态，并提供 `[⚙️ 设置]`、`[📖 使用指南]`、`[🌐 切换语言]` 3 大核心快捷入口；
  - `/settings`（或 `/menu`）：重新设计的**「⚙️ 设置」**交互面板，以整洁的 2x4 按钮矩阵一触即达所有配置：
    - `[🤖 AI 模型]` `[📂 业务路由]`
    - `[🚫 垃圾拦截]` `[📬 邮箱转发]`
    - `[🌐 切换语言]` `[🔄 刷新状态]`
    - `[⚡ 配置向导]` `[📖 使用指南]`
  - **自定义分类标签管理 (`m:tags`)**：
    - 在业务路由中提供 `[🏷️ 标签管理]`，支持一键查看、添加或删除自定义分类标签；
    - 点击 `[➕ 添加分流规则]` 时，系统会自动将所有默认标签与自定义标签整齐排列为按钮，轻触即可完成选择绑定；
  - `/routes`：随时查看当前所有生效的内置基线与自定义规则；
  - `/add <标签> <前缀> [目标]`：动态添加新规则，例如 `/add 客服 help` 或 `/add 商务 vip vip@support.com`；
  - `/del <前缀>`：删除指定规则，自带防手滑 Inline Keyboard 二次确认弹窗，或在 `/routes` 面板中直接一键点按删除。

### 4. 🛡️ 四层边缘纵深防御体系 (Edge Armor)
- **零附件装甲 (Zero-Attachment Policy)**：支持在边缘直接以 SMTP 550 拒信拦截带附件邮件，从物理层面杜绝恶意木马及大文件塞爆 Gmail 15GB 空间。
- **体积容量熔断 (Size Cap)**：超过 5MB 邮件直接在边缘返回 SMTP 552 拒信，杜绝 OOM 崩溃与 CPU 超额。
- **极速短路频控 (Pre-Parse Rate Check)**：未解包前先查滑动窗口，被限流垃圾信在 **0.2ms 内退出**，节省 98% 计算算力。
- **Telegram 429 断路器**：遭遇 TG 频控时自动进入 30 秒熔断冷却期，防止请求堆积。

### 5. 🎛️ 手机端 Telegram 交互式控制面板与密钥中枢
- **交互向导 (`/setup`)**：专为移动端打造的 1 分钟交互式分步引导，按提示一步步输入备份邮箱与大模型 Key，输入 `skip` 可跳过当前项，支持随时 `/cancel` 退出；
- **发送 `/status`（或 `/config`）**：一键调出网关全局就绪状态卡片，**敏感 Key 强制脱敏掩码显示**（如 `min***a8f9`），防止窥屏泄露；
- **免电脑热更新 Key (`/setkey`)**：直接在手机私聊发送 `/setkey minimax <新Key>` 或 `/setkey forward <新邮箱>`，立刻持久化到 Cloudflare KV 并在边缘端实时生效，告别电脑敲命令行；
- **重置动态配置 (`/resetkey`)**：一键清除 KV 动态覆盖项，优雅回退至环境变量初始值；
- **发送 `/keywords`**：Bot 输出当前生效的完整拦截词清单，支持在手机端**一键复制全文**；
- **回复即改**：直接在 Telegram 里选择「回复 (Reply)」Bot 的消息，粘贴修改后的词库，网关自动全量热更新并同步至 Cloudflare KV；
- **发送 `/routes`、`/add`、`/del`**：在手机端随时添加新地址路由分流规则，删除规则自带 Inline Keyboard 二次确认。

### 6. 🌐 10 种主流语言国际化与一键切换 (i18n)
- **支持 10 种主流语言**：🇨🇳 简体中文 (`zh-CN`)、🇺🇸 English (`en-US`)、🇭🇰 繁體中文 (`zh-TW`)、🇯🇵 日本語 (`ja-JP`)、🇰🇷 한국어 (`ko-KR`)、🇧🇷 Português (`pt-BR`)、🇷🇺 Русский (`ru-RU`)、🇪🇸 Español (`es-ES`)、🇫🇷 Français (`fr-FR`)、🇩🇪 Deutsch (`de-DE`)；
- **全链路本地化覆盖**：包括入站邮件卡片推播、验证码提取模块、安全与熔断警报、交互式配置向导、控制面板与 Telegram 原生 Bot 菜单指令；
- **即时交互切换 (`/lang`)**：在 Telegram 中发送 `/lang` 即可呼出 5x2 紧凑内联键盘一键切换（当前语言附带 `✓` 标记），或直接传参快捷设置（如 `/lang ko`、`/lang pt`、`/lang en`）；
- **四级无缝优先级解析**：`Cloudflare KV 动态配置 (config:sys:system_language)` > `环境变量 (DEFAULT_LANGUAGE)` > `Telegram 客户端语言上报 (language_code)` > `保底 (zh-CN)`；
- **零外部依赖与极致性能**：基于纯 TypeScript 静态类型字典树构建，亚毫秒级（< 0.1ms）边缘零内存开销查找。
### 7. 📤 主动发信向导与一键 RFC 5322 会话回复 (Outbound & Reply via Resend)
- **多步式发信交互向导 (`/send`)**：在 Telegram 中轻触 5 步向导，依次完成发信身份选择、收件人输入、主题、正文排版（支持多行与 100KB 长度熔断）及最终确认卡片，直通 Resend REST API 极速出站投递；
- **RFC 5322 会话线程合规**：收到邮件后点击 `[ ↩️ 回复邮件 ]` 即刻激活会话，自动补全 `Re: ` 前缀并携带 `In-Reply-To` 与 `References` 邮件头，主流邮箱客户端自动完美折叠为单条会话流；
- **CRLF 注入深度封堵**：自动过滤并剔除换行符与控制字符（`\r\n\x00-\x1F`），彻底消除 SMTP/MIME 邮件标头劫持隐患；
- **动态密钥配置**：支持在 Telegram 中发送 `/setkey resend re_xxxxxx` 即刻绑定发信密钥，免重新部署。

### 8. ⭐ 白名单免研判体系与动态快捷候选按键 (Whitelist & Quick-Pick)
- **0 Token 额度短路机制 (`/whitelist`)**：支持邮箱与域名级白名单（`@company.com`），命中白名单的发件人直接免除大模型研判，**0 Token 消耗，防误判为营销邮件**；
- **动态收件人候选面板**：主动发信向导（`/send`）第 1 步自动聚合白名单地址、最近 2 次入站发件人与最近 2 次出站收件人为一键触控按键，告别手机端手动敲打复杂长邮箱。

### 9. 🎛️ 收信通知 5 合 1 交互操作台 (5-in-1 Action Console)
每封推送到 Telegram 的邮件通知卡片底部均附带 5 个高频功能按键：
- **`[ ↩️ 回复邮件 ]`**：一键激活上下文回复；
- **`[ 🤖 AI 总结 ]`**：基于 Humanizer 实用主义风格设计，去 AI 废话套话，提炼核心主旨、关键事实与后续行动项。支持多语言自适应，首次提炼后自动写入 KV 缓存（后续点击 0 Token 秒开）；
- **`[ 🌐 AI 翻译 ]`**：全文去机械感高保真翻译，双语主题对照，内置 2800 字符防溢出截断保护；
- **`[ 📋 复制正文 ]`**：发送 `<pre><code>` 单触即拷代码块，手机轻按一键拷贝全文；
- **`[ 📖 查看完整原文 ]`**：直接在 Telegram 内发送独立沙箱化的离线 HTML 阅读器文件（含内联图片与附件详情），彻底解决 4096 字符截断痛点且实现零公网暴露（`GET /view/:replyId` 已永久返回 `403 Forbidden` 下线）。

### 10. 🗄️ D1 持久化归档、`/recent` 收件箱浏览与 `/export` 安全导出
- **分区持久化归档 (`src/db.ts`)**：可选将入站与出站邮件持久化存储至 Cloudflare D1（`cf_mail2tg_emails`），支持游标分页查询与逻辑 `DB_PARTITION` 隔离；
- **Telegram 原生收件箱 (`/recent`)**：直接在 Telegram 内按时间范围、路由前缀、发件人/域名、AI 分类、鉴真状态与关键词多维筛选并翻页回看历史邮件；
- **多格式安全导出 (`/export`)**：支持导出 **CSV**、**JSON**、**Markdown**（或三合一打包），内置 CSV 公式注入防护、Markdown 围栏隔离与 KV 并发锁；附带 `scripts/import-mbox.ts` 支持 Gmail Takeout `.mbox` 一键导入。

### 11. 📎 双向附件流水线、发件人预设与 AI 限额调优
- **入站与出站附件**：当 `BLOCK_ALL_ATTACHMENTS=false` 时，入站图片自动聚合成 Telegram 相册推送，其余文件作为文档转发（`FORWARD_ATTACHMENTS_TO_TG=true`）；出站 `/send` 与回复支持基于 D1 强一致暂存的多附件发送（`ALLOW_OUTBOUND_ATTACHMENTS=true`），内置扩展名白名单、魔数校验与体积熔断；
- **发件人身份预设与签名**：可在 `/settings` 中按路由或全局配置 RFC 5322 显示名称、开场白、签名落款、页脚、`Reply-To` 与默认密送 `BCC`，并在发信确认卡片上实现单项一键开关；
- **AI 限额调优与底部快捷键盘**：支持通过菜单预设调节 `AI_TIMEOUT_MS`、`AI_MAX_CONTEXT_CHARS` 与 `AI_MAX_OUTPUT_TOKENS`，并配备持久化底部 Reply Keyboard，一键直达 `/send`、`/recent`、`/status`、`/routes` 与 `/settings`。

---

## 📱 Telegram 交互指令

直接在 Telegram 聊天窗口中点击左下角 **[Menu]** 按钮或输入以下指令：

| 指令 | 参数格式 | 功能描述 |
| :--- | :--- | :--- |
| `/start` | - | **👋 极简状态总览**：查看网关运行摘要，直达 `[⚙️ 设置]`、`[📖 使用指南]` 与 `[🌐 切换语言]` |
| `/settings` | - | **⚙️ 设置面板**：以 2x4 内联按键面板层级化管理所有设置（AI、路由、拦截词、转发、语言等，支持 `/menu` 别名） |
| `/guide` | - | **📖 详细使用指南**：查看工作流程、邮件分类、垃圾拦截、前缀路由说明与 GitHub 文档直达按钮 |
| `/setup` | - | **⚡ 极速配置向导**：启动交互式分步引导（1 分钟带你完成核心凭证绑定，面板中亦有专属按钮） |
| `/lang` | `[语言代号]` | 切换系统显示语言，支持 5x2 交互式内联键盘切换或直接传参 (如 `/lang ko`、`/lang pt`、`/lang en`) |
| `/provider` | `[1~9\|厂商名]` | 交互式切换大模型厂商 (回复数字 1~9 秒切 Workers AI / DeepSeek / Groq / OpenAI 等) |
| `/model` | `[1~2\|模型名]` | 交互式切换当前厂商的运行模型版本 |
| `/cancel` | - | 退出当前向导或会话，重置交互状态 |
| `/status` | - | **📊 运行状态**：查看网关就绪状态与密钥绑定情况 (带安全脱敏掩码，支持 `/config` 别名) |
| `/setkey` | `<ai\|minimax\|forward> <值>` | 手机端热更新通用 AI / MiniMax 密钥或备份转发邮箱，即刻持久化保存至 KV |
| `/resetkey` | `<ai\|provider\|model\|minimax\|forward>` | 清除 KV 动态覆盖项，一键恢复至部署时绑定的初始环境变量 |
| `/keywords` | - | 查看并生成带 `<pre><code>` 代码块的全部营销关键词，便于手机一键复制 |
| `/addkeywords` | `<词1>\n<词2>` | 安全增量追加关键词至现有词库（自动去重，绝不覆盖已有词） |
| `/resetkeywords` | - | 一键重置清空自定义词库，恢复系统预设的标准基线关键词 |
| `/routes` | - | 查看当前生效的内置画像规则与 KV 动态路由规则，管理自定义标签 |
| `/add` | `<标签> <前缀> [目标]` | 动态添加分流规则，如 `/add 商务 help user@domain.com` |
| `/del` | `<前缀>` | 删除指定前缀规则（弹出带确认/取消按钮的二次确认卡片） |
| `/send` | - | **✉️ 主动发信向导**：5 步式交互向导，支持候选收件人、身份预设与多附件出站发送 |
| `/recent` | - | **📬 收件箱浏览**：在 Telegram 内多维筛选、搜索并回看 D1 归档邮件 |
| `/export` | - | **📦 安全导出**：按条件导出 CSV / JSON / Markdown 格式的 D1 邮件归档 |
| `/whitelist` | - | **⭐ 免研判白名单**：查看与管理可信发件人/域名（配套 `/addwhitelist`、`/delwhitelist`、`/clearwhitelist`、`/resetwhitelist`） |
| `/setresend` | `<re_key>` | 绑定或更新 Resend API 密钥以启用发信与回复（亦可用 `/setkey resend <key>`） |
| `/help` | - | 查看网关操作面板指南与当前状态 |

---

## 💰 零成本与免费配额保证

本项目专门针对 **Cloudflare Workers 免费计划 (Free Tier)** 进行了极致优化：
- **CPU 计算开销**：单封邮件均值运算仅约 0.5ms，远低于免费额度的 10ms 限制；
- **内存安全**：全量附件防御与 5MB 体积熔断，杜绝突破 128MB 边缘内存配额；
- **KV 存储**：日常收信产生极轻量缓存读取，更新规则时产生 1 次写入，使用量不足免费额度（每天 100,000 次读、1,000 次写）的 0.1%；
- **计费硬隔离**：Cloudflare 免费账户不绑定信用卡机制，任何异常超限仅触发 HTTP 503 阻断，**绝对无法产生任何账单或扣费**。

---

## ❓ 常见问答 (FAQ)

<details>
<summary><b>Q: 如果不配置备份邮箱 (FORWARD_TO_EMAIL)，可以只当纯 Telegram 机器人用吗？</b></summary>
完全可以！未配置 <code>FORWARD_TO_EMAIL</code> 时，网关自动以单轨模式工作，仅向 Telegram 实时推送通知卡片，不会产生任何错误。
</details>

<details>
<summary><b>Q: 为什么卡片上的 SPF/DKIM 显示“未通过 (疑似仿冒来源)”？</b></summary>
这是正常安全防御提示。一些自动化通知或未规范配置反垃圾解析的邮件服务器发出的信件未通过鉴真，网关会在卡片中以醒目徽标提醒防范钓鱼，并自动对该来源收紧频控配额。
</details>

<details>
<summary><b>Q: 不配置大模型 API Key 还可以使用吗？</b></summary>
可以！完全不需要 Key：网关默认使用预配置的 <b>Cloudflare Workers AI</b>，100% 免费、零 API Key。即便大模型临时不可用，内置的<b>高性能正则嗅探引擎与本地 RFC 规则库</b>依然可以精准识别验证码与大部分营销推广邮件；想换 DeepSeek / OpenAI 等服务商，随时用 <code>/setup</code> 绑定 Key 即可。
</details>

<details>
<summary><b>Q: 多个域名可以使用同一个 Worker 网关吗？</b></summary>
可以！Cloudflare 免费账户支持添加多个域名，每个域名的 Email Routing Catch-all 规则均可直接选择指向同一个 <code>cf-mail2tg-aibot</code> Worker，网关会自动识别收件域名并实现隔离防御。
</details>

---

## 📄 开源许可证

本项目采用 [MIT License](LICENSE) 许可协议，欢迎自由 Fork、修改或用于个人/团队自建服务。
