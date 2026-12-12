<div align="center">

# 📬 cf-mail2tg-aibot

**Cloudflare Workers & LLM を活用した本番品質・完全無料・セルフホスト型 メール転送 Telegram AI Bot**  
*Production-grade, zero-cost, self-hosted Email to Telegram AI Bot powered by Cloudflare Workers & LLM.*

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![Telegram Bot API](https://img.shields.io/badge/Telegram-Bot%20API-2CA5E0?logo=telegram&logoColor=white)](https://core.telegram.org/bots/api)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vitest](https://img.shields.io/badge/Tests-310%20Passed-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev/)
[![i18n](https://img.shields.io/badge/i18n-10%20Languages-blueviolet)](#-5--10の主要言語に対応した国際化--ワンタップ切替)
[![Zero Cost](https://img.shields.io/badge/Cost-%240%2Fmo%20Free-brightgreen)](#-完全無料--無料枠保証)

<p align="center">
  <a href="./README.md">English</a> •
  <a href="./README.zh-CN.md">简体中文</a> •
  <a href="./README.zh-TW.md">繁體中文</a> •
  <b>日本語</b> •
  <a href="./README.ko-KR.md">한국어</a> •
  <a href="./README.pt-BR.md">Português</a> •
  <a href="./README.ru-RU.md">Русский</a> •
  <a href="./README.es-ES.md">Español</a> •
  <a href="./README.fr-FR.md">Français</a> •
  <a href="./README.de-DE.md">Deutsch</a>
</p>

<p align="center">
  <a href="#-スクリーンショット">スクリーンショット</a> •
  <a href="#-クイックスタート-方法-a-または-b-のいずれかを選択">クイックスタート (二選一)</a> •
  <a href="#-なぜ-cf-mail2tg-aibot-なのか-比較表">比較表</a> •
  <a href="#️-システム構成">システム構成</a> •
  <a href="#-主な機能">主な機能</a> •
  <a href="#-telegram-コマンド一覧">コマンド一覧</a> •
  <a href="#-よくある質問-faq">FAQ</a>
</p>

</div>

---

## 📖 プロジェクト概要

**`cf-mail2tg-aibot`** は、**個人開発者（Indie Hackers）、グローバル展開チーム、複数ドメインの管理者**のために設計されたセルフホスト型メールゲートウェイです。

Cloudflare Workers のエッジコンピューティングと無料の Email Routing を活用し、独自ドメイン宛てのメールを**ディープパース、LLM による意図判定・スパム除去を行った上で Telegram Bot へ数秒でリッチカード通知**します。同時に、Zero-Drop のデュアルトラック設計により、未圧縮の元メールを個人用 Gmail エイリアスへ無損失で自動転送します。月額 6〜18 ドルの高額なビジネスメール契約から解放され、快適な即時通知ライフを実現します。

---

## 📸 スクリーンショット

稼働中インスタンスの実際のスクリーンショットです（メールアドレス・認証コード・請求番号などは匿名化済みです）。

### 🎛️ コントロールパネル・受信トレイ・データエクスポート

| | |
| :---: | :---: |
| <img src="docs/screenshots/gateway-home.png" alt="ゲートウェイホーム — 稼働状態、AIエンジン、新規作成・受信トレイを一目で確認" width="100%"><br><sub>ゲートウェイホーム — 稼働状態、AIエンジン、新規作成・受信トレイを一目で確認</sub> | <img src="docs/screenshots/inbox-list.png" alt="受信トレイ履歴 — 送受信統合ビューとページネーション" width="100%"><br><sub>受信トレイ履歴 — 送受信統合ビューとページネーション</sub> |
| <img src="docs/screenshots/inbox-filter.png" alt="7軸詳細フィルター — 期間・ルート・送信者・意図・認証・キーワードで絞り込み" width="100%"><br><sub>7軸詳細フィルター — 期間・ルート・送信者・意図・認証・キーワードで絞り込み</sub> | <img src="docs/screenshots/export-panel.png" alt="エクスポートウィザード — CSV / JSON / Markdown 形式で一括出力" width="100%"><br><sub>エクスポートウィザード — CSV / JSON / Markdown 形式で一括出力</sub> |

### 📬 受信通知と 6-in-1 AI アクション

| | |
| :---: | :---: |
| <img src="docs/screenshots/email-verification.png" alt="認証コード固定 — ワンタップコピー + 6-in-1 アクションボタン" width="100%"><br><sub>認証コード固定 — ワンタップコピー + 6-in-1 アクションボタン</sub> | <img src="docs/screenshots/email-business.png" alt="ビジネス問い合わせ — Gmail +tag エイリアス振分＆AI優先判定" width="100%"><br><sub>ビジネス問い合わせ — Gmail +tag エイリアス振分＆AI優先判定</sub> |
| <img src="docs/screenshots/action-ai-summary.png" alt="AI 要約 — 要点とアクションアイテムを高密度に抽出" width="100%"><br><sub>AI 要約 — 要点とアクションアイテムを高密度に抽出</sub> | <img src="docs/screenshots/email-security-alert.png" alt="セキュリティ警告 — SPF/DKIM 失敗によるなりすまし・フィッシング検知" width="100%"><br><sub>セキュリティ警告 — SPF/DKIM 失敗によるなりすまし・フィッシング検知</sub> |

<details>
<summary><b>📂 その他の受信シーンを表示（請求書・プロモ静音・AI翻訳・レート制限）</b></summary>

| | |
| :---: | :---: |
| <img src="docs/screenshots/email-billing.png" alt="請求書通知 — 金額の強調表示と PDF 添付ファイル概要" width="100%"><br><sub>請求書通知 — 金額の強調表示と PDF 添付ファイル概要</sub> | <img src="docs/screenshots/email-marketing-muted.png" alt="プロモーション抑制 — キーワード一致で AI をバイパスしサイレント通知" width="100%"><br><sub>プロモーション抑制 — キーワード一致で AI をバイパスしサイレント通知</sub> |
| <img src="docs/screenshots/action-ai-translate.png" alt="AI 翻訳 — 件名の対訳表示と自然な日本語翻訳" width="100%"><br><sub>AI 翻訳 — 件名の対訳表示と自然な日本語翻訳</sub> | <img src="docs/screenshots/defense-rate-limit.png" alt="0.2ms レート制限 — 大量送信スパムを即座に遮断し AI クォータを保護" width="100%"><br><sub>0.2ms レート制限 — 大量送信スパムを即座に遮断し AI クォータを保護</sub> |

</details>

<details>
<summary><b>✉️ 新規送信ウィザード・スレッド返信・送信者プロファイルを表示</b></summary>

| | |
| :---: | :---: |
| <img src="docs/screenshots/compose-sender.png" alt="ステップ 0 — 送信元アドレスと表示名の選択" width="100%"><br><sub>ステップ 0 — 送信元アドレスと表示名の選択</sub> | <img src="docs/screenshots/compose-recipient.png" alt="ステップ 1 — ホワイトリスト＆最近の連絡先からのクイック選択" width="100%"><br><sub>ステップ 1 — ホワイトリスト＆最近の連絡先からのクイック選択</sub> |
| <img src="docs/screenshots/compose-confirm.png" alt="最終確認 — 添付ファイル、署名・挨拶トグル、本文プレビュー" width="100%"><br><sub>最終確認 — 添付ファイル、署名・挨拶トグル、本文プレビュー</sub> | <img src="docs/screenshots/reply-sent.png" alt="スレッド返信完了 — RFC 5322 ヘッダー付与＆折りたたみプレビュー" width="100%"><br><sub>スレッド返信完了 — RFC 5322 ヘッダー付与＆折りたたみプレビュー</sub> |

<p align="center">
  <img src="docs/screenshots/sender-profile.png" alt="送信者プロファイル — 署名・挨拶文・Reply-To・BCC を個別設定" width="49%"><br>
  <sub>送信者プロファイル — 署名・挨拶文・Reply-To・BCC を個別設定</sub>
</p>

</details>

<details>
<summary><b>⚙️ AI エンジン・クォータ制限・ルーティングルールを表示</b></summary>

| | |
| :---: | :---: |
| <img src="docs/screenshots/settings-more.png" alt="詳細設定 — AI・転送設定・言語切替・エクスポート・ガイド" width="100%"><br><sub>詳細設定 — AI・転送設定・言語切替・エクスポート・ガイド</sub> | <img src="docs/screenshots/ai-providers.png" alt="8 大 AI プロバイダー — 無料 Workers AI、DeepSeek、Groq、OpenAI、Gemini、Claude、OpenRouter、MiniMax" width="100%"><br><sub>8 大 AI プロバイダー — 無料 Workers AI、DeepSeek、Groq、OpenAI、Gemini、Claude、OpenRouter、MiniMax</sub> |
| <img src="docs/screenshots/ai-limits.png" alt="AI ガードレール — タイムアウト、コンテキスト長、最大出力トークン制限" width="100%"><br><sub>AI ガードレール — タイムアウト、コンテキスト長、最大出力トークン制限</sub> | <img src="docs/screenshots/routes-rules.png" alt="カスタムルート — アドレス接頭辞ごとの自動タグ付け＆プロファイル連携" width="100%"><br><sub>カスタムルート — アドレス接頭辞ごとの自動タグ付け＆プロファイル連携</sub> |

</details>

---

## 🚀 クイックスタート (方法 A または B のいずれかを選択)

> 📌 **【重要：どちらか一方を選択してください】**：以下の2つの導入方法から**いずれか1つを選択**してデプロイしてください（両方実行する必要はありません）！
> - **🟢 方法 A（強く推奨・初心者向け）**：**Web 画面でのワンクリックデプロイ** — PC への Node.js/Git インストール不要、コマンド操作なし、ブラウザ上で 3 ステップ・約 2 分で完了；
> - **🔵 方法 B（開発者向け）**：**ローカル CLI ターミナルデプロイ** — Node.js 22+ とターミナル環境が必要、コードのカスタマイズやローカル検証向け。

> - **🤖 方法 C（AI 対話ガイド）**：**下のプロンプトをローカル AI（Antigravity / Cursor / Claude Code / ChatGPT など）にコピー＆ペースト**すると、AI が初心者にも分かりやすい言葉で 1 ステップずつ丁寧に案内してくれます。
---

### 🟢 方法 A: 2分で完了するワンクリック高速デプロイ (推奨 / Zero CLI / Web UI)

> **💡 非エンジニア向け設計**：PC への Node.js や Git のインストール、ターミナルでのコマンド実行は一切不要！Cloudflare の公式 Web 画面からわずか 3 ステップで本番グレードのメールゲートウェイを構築できます。

<p align="center">
  <a href="https://deploy.workers.cloudflare.com/?url=https://github.com/Sacilave/cf-mail2tg-aibot">
    <img src="https://deploy.workers.cloudflare.com/button" alt="Deploy to Cloudflare Workers" />
  </a>
</p>

#### ステップ 1: Telegram Bot の認証情報を取得 (1分)
1. Telegram で [@BotFather](https://t.me/BotFather) を開き、`/newbot` を送信して案内に沿って Bot を作成し、発行された **`HTTP API Token`** (`TELEGRAM_BOT_TOKEN`) をコピーします；
2. [@userinfobot](https://t.me/userinfobot) にメッセージを送り、ご自身の数値 ID (`TELEGRAM_ADMIN_CHAT_ID`) を取得します（管理者本人のみが Bot を操作できるように保護されます）；
3. **`TELEGRAM_WEBHOOK_SECRET`** を準備します（不正アクセス防止用）。任意の 16 文字以上の英数字パスワード（例: `MyMailBot2026Secret`）を決めるか、以下のコマンドをコピーしてランダムなキーを生成してください：
   - **Windows PowerShell**：
     ```powershell
     $b = New-Object byte[] 32; [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b); ([BitConverter]::ToString($b) -replace '-','').ToLower()
     ```
   - **macOS / Linux / Git Bash**：`openssl rand -hex 32`

#### ステップ 2: 上記ボタンをクリックして Web 上で一発デプロイ (30秒)
1. 上部の **`[Deploy to Cloudflare Workers]`** ボタンをクリックします（または[ここをクリックして Web デプロイ画面を開く](https://deploy.workers.cloudflare.com/?url=https://github.com/Sacilave/cf-mail2tg-aibot)）；
2. Cloudflare アカウントにログインし、GitHub との連携を承認します；
3. Cloudflare が自動的に KV（`MAIL_ROUTES_KV`）および D1（`cf-mail2tg-db`）データベースと初期設定を構成します。画面にステップ 1 の 3 つの認証情報を入力します：
   - `TELEGRAM_BOT_TOKEN`: お使いの Bot Token
   - `TELEGRAM_ADMIN_CHAT_ID`: お使いの Telegram 数値 Chat ID
   - `TELEGRAM_WEBHOOK_SECRET`: ステップ 1 で決めたパスワード
4. **Save and Deploy** をクリックし、約10秒待つだけでデプロイ完了！割り当てられた Worker の URL（例: `https://cf-mail2tg-aibot.xxx.workers.dev`）を控えます。

#### ステップ 3: ドメインの Email Routing で Worker をバインド (30秒)
1. Cloudflare ダッシュボードで対象ドメインを選択し、**Email** ➔ **Email Routing** に進みます；
2. 未有効化の場合は画面の指示に従って有効化をクリックします（必要な DNS MX レコードは全自動で追加されます）；
3. **Routing rules** タブで **Add rule** をクリック（または Catch-all ルールを編集）：
   - **Type**: **Catch-all rule** を選択；
   - **Action**: **Send to Worker** を選択；
   - **Destination**: デプロイした **`cf-mail2tg-aibot`** を選択して保存；
4. **有効化とテスト**:
   - ブラウザで `https://<WorkerのURL>/setup-webhook?secret=<設定したパスワード>` に 1 回アクセスして Telegram Webhook を登録します（`{"ok":true}` が表示されれば成功）；
   - Telegram で作成した Bot に `/start` または `/setup` を送信すれば、スマホから直接バックアップ転送先メールや AI エンジンの初期設定が完了します！
   - *（任意）* `/recent` アーカイブ閲覧や `/export` を有効にする場合は、Cloudflare D1 コンソールで `cf-mail2tg-db` ➔ **Console** を開き、[`migrations/0001_create_emails.sql`](migrations/0001_create_emails.sql) を 1 回実行してください（未実行でもメール送受信は正常に動作します）。

---

### 🔵 方法 B: ローカル CLI ターミナルデプロイ (開発者向け)

**前提条件：**
- 無料の Cloudflare アカウントと、Cloudflare に追加済みのドメイン（Email Routing はドメインごとに有効化します。ステップ 3 で設定）。
- パソコンに Node.js 22 以降と Git がインストール済みであること（ステップ 3 の最初の wrangler コマンドでブラウザが開き、Cloudflare へのログインを求められます）。

### 1. Telegram 認証情報の取得
- [@BotFather](https://t.me/BotFather) ➔ `/newbot` で `TELEGRAM_BOT_TOKEN` を取得。
- [@userinfobot](https://t.me/userinfobot) ➔ 自身の数値 ID を `TELEGRAM_ADMIN_CHAT_ID` として取得。
- ランダムな文字列を生成して `TELEGRAM_WEBHOOK_SECRET` とします（推奨）：
  - **Windows PowerShell**：
    ```powershell
    $b = New-Object byte[] 32; [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b); ([BitConverter]::ToString($b) -replace '-','').ToLower()
    ```
  - **macOS / Linux / Git Bash**：`openssl rand -hex 32`

### 2. Cloudflare 転送先メールアドレスの認証
- Cloudflare ダッシュボード：**Email** ➔ **Email Routing** ➔ **Destination addresses** ➔ 個人メール（例: `you@gmail.com`）を追加して認証。

### 3. デプロイと有効化
```bash
# クローンと依存パッケージのインストール
git clone https://github.com/Sacilave/cf-mail2tg-aibot.git && cd cf-mail2tg-aibot
npm install

# KV ネームスペースを作成し、出力された ID を wrangler.jsonc (kv_namespaces[0].id) に入力
npx wrangler kv namespace create MAIL_ROUTES_KV

# （任意）D1 データベースを作成してアーカイブ・/recent 受信トレイ・/export・複数添付を有効化
# 出力された database_id を wrangler.jsonc (d1_databases[0].database_id) に貼り付け
npx wrangler d1 create cf-mail2tg-db
npx wrangler d1 migrations apply DB --remote

# 主要シークレットの設定
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_ADMIN_CHAT_ID
npx wrangler secret put TELEGRAM_WEBHOOK_SECRET  # 推奨（ステップ1で生成した値）

# デプロイ
npm run deploy
```

- **Webhook の有効化**：ブラウザで `https://<Worker名>.<サブドメイン>.workers.dev/setup-webhook?secret=<シークレットキー>` を開く（`{"ok":true}` で登録完了。`<シークレットキー>` はステップ 1 の `TELEGRAM_WEBHOOK_SECRET` と完全一致が必要。Worker の URL は `npm run deploy` の出力に表示）。
- **ルーティング設定**：Cloudflare ダッシュボードで自分のドメインを選択 ➔ **Email** ➔ **Email Routing** ➔ 有効化（必要な MX レコードは自動追加されます）➔ **Routing rules** で Catch-all ルールを追加：アクション **Send to Worker** ➔ `cf-mail2tg-aibot` を選択。
- **スマホで仕上げ設定**：Telegram で Bot に `/setup` を送信し、1分でバックアップ先 Gmail（ステップ 2 で認証したアドレス）と LLM キーを対話設定。PC 操作は不要です！

#### 🤖 オプション: 自動継続的デプロイ (Vibe Coding / GitHub Actions)
本リポジトリを Fork してカスタマイズ開発（Vibe Coding）を行い、`main` ブランチへのプッシュ時に Cloudflare へ自動デプロイしたい場合：
1. [`.github/workflows/deploy.yml.example`](.github/workflows/deploy.yml.example) を `.github/workflows/deploy.yml` に名前変更します。
2. GitHub リポジトリの **Settings** ➔ **Secrets and variables** ➔ **Actions** で `CLOUDFLARE_API_TOKEN` を追加します（取得方法：Cloudflare ダッシュボード ➔ My Profile ➔ API Tokens ➔ 「Edit Cloudflare Workers」テンプレートでトークンを作成）。
3. これで完了です！`main` へのプッシュ（または Actions タブからの手動実行）のたびに自動テストが実行され、自動デプロイされます。
*(注: オープンテンプレートとして、シークレット未設定による CI エラーの赤バツを防ぐため、デフォルトでは自動デプロイを無効にしています。)*

---
### 🤖 方法 C：AI 対話式ステップバイステップ導入（コピペ用プロンプト）

AI アシスタントに横で伴走してもらいながら進めたい場合は、以下のプロンプトをそのままコピーして AI ツールに送信してください。**1 ステップずつ**やさしい言葉で案内してくれます：

```text
あなたはオープンソースプロジェクト「cf-mail2tg-aibot」（Cloudflare Workers 製の無料メール→Telegram AI ボット：https://github.com/Sacilave/cf-mail2tg-aibot）の専属・対話型セットアップガイドです。

【厳守ルール】
1. **出力言語の完全固定**：すべての説明・質問・選択肢・エラー対処は、**必ず 100% 自然な日本語**で回答してください。英語の文章を混ぜないでください。
2. **1回につき1ステップのみ**：一度に長文を出さず、毎回「1つの小さな操作」と「それをやる理由（1文）」だけを伝え、「完了」の返事を待ってから次へ進んでください。
3. **番号付き選択肢**：質問するときは必ず「1・2・3」などの番号を振り、数字だけで答えられるようにしてください。
4. **専門用語の平易化**：Webhook（＝Telegram からの通知を受け取る専用窓口URL）、Catch-all（＝ドメイン宛てのすべての宛先をまとめて受け取る設定）のように一言で例えてください。
5. **セキュリティ厳守**：本物のトークンを Git にコミットしたり公開場所に貼らないよう注意してください（ローカル CLI の場合は `.dev.vars` または `npx wrangler secret put` のみ使用）。

【6段階の案内フロー】
- ステップ 1（準備確認と方式選択）：Cloudflare アカウント（ドメイン登録済み）と Telegram の有無を確認し、A）Web 1クリックデプロイ（約2分・コマンド不要）か B）ローカル CLI（Node.js 22+ & Git）を選んでもらう。
- ステップ 2（Telegram 認証情報 3点の取得）：@BotFather で `TELEGRAM_BOT_TOKEN`、@userinfobot で `TELEGRAM_ADMIN_CHAT_ID` を取得し、`TELEGRAM_WEBHOOK_SECRET`（16文字以上のパスワード等）を用意する。
- ステップ 3（デプロイ）：A の場合は `https://deploy.workers.cloudflare.com/?url=https://github.com/Sacilave/cf-mail2tg-aibot` から 3項目を入力して「Save and Deploy」、B の場合は KV/D1 作成・`migrations/0001_create_emails.sql` と `0002_attachment_stage.sql` 適用・`npx wrangler deploy` を案内。
- ステップ 4（Email Routing 設定）：Cloudflare ダッシュボード ➔ ドメイン ➔ Email ➔ Email Routing を有効化し、Catch-all ルールを「Send to Worker」➔ `cf-mail2tg-aibot` に設定。
- ステップ 5（有効化とテスト）：ブラウザで `https://<WORKER_URL>/setup-webhook?secret=<SECRET>` を開き `{"ok":true}` を確認後、Telegram で `/start` と `/setup` を送信してテストメールを受信。
- ステップ 6（任意機能）：Gmail バックアップ転送、D1 履歴・エクスポート（`/recent`・`/export`）、Resend 送信設定（`/setkey resend ...`）、AI モデル切替を提案。

【トラブル対処】
- `401` エラー：`TELEGRAM_WEBHOOK_SECRET` の不一致を確認。
- `/start` に反応しない：`TELEGRAM_ADMIN_CHAT_ID` と `{"ok":true}` を確認。
- メールが届かない：Catch-all ルールが有効で `cf-mail2tg-aibot` に向いているか確認。

まずは日本語で挨拶し、ステップ 1 から始めてください！
```

---
## ⚡ なぜ cf-mail2tg-aibot なのか？ (比較表)

| 評価項目 | 一般的なオープンソース簡易スクリプト | 有料ビジネスメール (Google Workspace など) | **cf-mail2tg-aibot (本プロジェクト)** |
| :--- | :--- | :--- | :--- |
| **月額費用** | 無料 | $6 〜 $18 / ユーザー / 月 (複数ドメイン時は高額) | **$0 (Cloudflare 無料枠のみで永久稼働)** |
| **メールロスト対策** | ❌ Telegram API 制限や障害時に即座にロスト | ✅ 正常受信 | **✅ Zero-Drop デュアルトラック (Gmail へ無条件直接転送)** |
| **大容量/添付ファイル防御** | ❌ 128MB メモリ制限で Worker がクラッシュ | 有料ストレージ追加購入が必要 | **✅ 5MB 上限遮断 + SMTP 550 完全添付ファイル防御** |
| **フラッド攻撃対策** | ❌ スパム爆撃で Bot が TG 429 BAN される危険性 | 独自 WAF ルール構築が必要 | **✅ 0.2ms スライディングウィンドウ高速短絡 (CPU 98% 節約)** |
| **メール意図の自動分類** | ❌ なし、すべての宣伝メールで通知が鳴る | 簡易ルールベース、誤判定多め | **✅ LLM 意図判定 6 分類 + 宣伝メールの自動サイレント通知** |
| **認証コード抽出** | ❌ 長文メールから手動で探してコピー | ❌ ネイティブ抽出なし | **✅ 専用 `<code>` ブロック先頭配置、スマホ 1 タップで即コピー** |
| **運用保守・設定** | ❌ ルール変更のたびにコード再ビルド＆デプロイ | Web 管理画面で個別設定 | **✅ スマホの Telegram メッセージ返信で即時ホットリロード** |

---

## 🏗️ システム構成

```mermaid
flowchart TD
    A["📨 受信メール\n(独自ドメイン宛て)"] --> B["☁️ Cloudflare Email Routing"]
    B --> C["🛡️ 防御 1: サイズ上限チェック\n(> 5MB は SMTP 552 で即座に拒否)"]
    
    C -->|通過| D["⚡ 防御 2: 超高速スライディングウィンドウ頻度制御\n(0.2ms 高速終了でスパム爆撃を防御)"]
    
    D -->|通過| E["📦 PostalMime パース処理\n& 防御 3: 添付ファイル遮断装甲 (SMTP 550)"]
    
    E --> F{"3段階高速ノイズ低減 & AI 意図判定"}
    F -->|Level 1| G["RFC 8058 配信停止ヘッダー短絡 (0ms・トークン消費ゼロ)"]
    F -->|Level 2| H["ローカル/KV キーワード短絡 (0ms・トークン消費ゼロ)"]
    F -->|Level 3| I["LLM セマンティック解析 (MiniMax / 互換 API)"]
    
    G --> J["🏷️ 意図判定: 認証コード / プロモーション / 警告 / 請求書 / ビジネス / 通知"]
    H --> J
    I --> J

    J --> K["🚀 デュアルトラック配信"]
    K -->|一次バックアップ| L["📥 Cloudflare ネイティブ forward で Gmail エイリアスへ直行\n(完全ロスレス保証)"]
    K -->|即時プッシュ| M["📱 Telegram フォーマットカード通知\n(コード 1 タップコピー / 宣伝はサイレント通知)"]
```

---

## 🌟 主な機能

### 1. 🔄 Zero-Drop デュアルトラックパイプライン (完全ロスレス保証)
- **バックアップトラック**：メールが Worker に到達した瞬間、Cloudflare ネイティブ転送で個人メールへ直行転送。プロダクト別の Gmail エイリアス（例: `yourname+support@gmail.com`）へルーティング可能。Telegram 側の障害時でも、**生メールは一切ロストしません**。
- **通知トラック**：HTML タグのクリーンアップ、Quoted-Printable や文字コードの自動正規化を行い、美しく見やすい Telegram カードとしてお届けします。
- **シングルトラックモード**：バックアップ先メールアドレスを設定しない場合、完全 Telegram 通知専用モードとしてエラーなく動作します。

### 2. 🤖 LLM 意図判定 & 認証コードの 1 タップ抽出
- **6 つの標準化された意図タグ**：`🔐 認証コード`、`📢 プロモーション`、`🚨 セキュリティ警告`、`💰 請求書・決済`、`💬 一般・ビジネス`、`🔔 システム通知`。
- **認証コード 1 タップコピー**：高精度な正規表現エンジンと LLM 抽出を組み合わせ、カードの最上部に独立した `<code>` ブロックで配置。スマホで**1 タップするだけでクリップボードにコピー**できます。
- **プロモーションメールのサイレント通知**：広告や宣伝メールは自動的に `disable_notification: true` を付与して**無音通知（バイブ・通知音なし）**で送信。通知ストレスを解消します。
- **サーキットブレーカー保護**：万が一 LLM API の残高不足やタイムアウトが発生しても、「まず通知音を鳴らす」安全策を維持。カードに `⚠️ LLM API Offline (Alert Sound Preserved)` と明記し、重要メールの見落としを防ぎます。

### 3. 🛡️ 4 重のエッジ防御アーキテクチャ (Edge Armor)
- **ゼロ添付ファイルポリシー (Zero-Attachment Policy)**：ファイル添付メールをエッジで SMTP 550 拒否。マルウェアの脅威や大容量ファイルによる Gmail 容量圧迫を根本から遮断します。
- **サイズ上限遮断 (Size Cap)**：5MB を超えるメールは SMTP 552 で即座に拒否し、Worker の OOM クラッシュや CPU 時間超過を防止します。
- **高速短絡レートリミット (Pre-Parse Rate Check)**：メール本文を展開する前に送信元のスライディングウィンドウを検査。流量制限対象のスパムは **0.2ms 以内に終了**し、CPU コストを 98% 削減します。
- **Telegram 429 回路遮断器**：Telegram API の頻度制限（429）を検知した場合、自動的に 30 秒間のクールダウン状態に移行し、リクエストの滞留を防ぎます。

### 4. 🎛️ スマホの Telegram 上で完結する対話型コントロールパネル
- **初期設定ウィザード (`/setup`)**：スマホで 1 分で完了するステップ・バイ・ステップのガイド。案内通りにバックアップ先メールや LLM Key を入力可能。`skip` でスキップ、`/cancel` でいつでも終了できます。
- **稼働確認 (`/status` または `/config`)**：ゲートウェイの稼働状態を表示。**機密キーは自動でマスキング処理**（例: `min***a8f9`）され、覗き見を防止します。
- **PC 不要のキー更新 (`/setkey`)**：Telegram のプライベートチャットで `/setkey minimax <新Key>` や `/setkey forward <新メールアドレス>` を送信するだけで、Cloudflare KV へ即座に保存・反映されます。
- **設定リセット (`/resetkey`)**：KV の動的オーバーライドをクリアし、環境変数の初期値へワンタップで復元します。
- **キーワード一覧表示 (`/keywords`)**：有効なプロモーション除外キーワードを `<pre><code>` 形式で出力し、スマホで一括コピー可能。
- **返信による即時更新**：Bot のキーワード一覧メッセージに「返信 (Reply)」して新しい単語リストを送信するだけで、自動で全量ホットリロードされます。
- **ルーティング管理 (`/routes`, `/add`, `/del`)**：ドメイン別のエイリアス振り分けルールをスマホから柔軟に追加・削除可能（削除時は確認ボタン付き）。

### 5. 🌐 10の主要言語に対応した国際化 & ワンタップ切替
- **対応言語（全 10 言語）**：🇨🇳 簡体字中国語 (`zh-CN`)、🇺🇸 英語 (`en-US`)、🇭🇰 繁体字中国語 (`zh-TW`)、🇯🇵 日本語 (`ja-JP`)、🇰🇷 韓国語 (`ko-KR`)、🇧🇷 ポルトガル語 (`pt-BR`)、🇷🇺 ロシア語 (`ru-RU`)、🇪🇸 スペイン語 (`es-ES`)、🇫🇷 フランス語 (`fr-FR`)、🇩🇪 ドイツ語 (`de-DE`)。
- **全機能の完全ローカライズ**：メール通知カード、認証コード枠、エラー警告、初期設定ウィザード、コントロールパネル、Telegram 公式メニューコマンドのすべてが多言語対応。
- **ワンタップ言語切替 (`/lang`)**：`/lang` コマンドで 5x2 インラインキーボードを表示して切り替え可能（現在の言語には `✓` が表示）。引数による直接指定（例: `/lang ko`、`/lang pt`、`/lang ja`）にも対応。
- **4段階の優先順位解決**：`Cloudflare KV 動的設定` > `環境変数 (DEFAULT_LANGUAGE)` > `Telegram クライアント言語設定` > `デフォルトフォールバック (zh-CN)`。
- **サブミリ秒・ゼロメモリ消費**：純粋な TypeScript 型付き辞書ツリーにより、0.1ms 未満の超高速処理を実現。
### 7. 📤 対話型メール送信ウィザード & RFC 5322 スレッド返信 (Resend 連携)
- **5ステップ対話型送信ウィザード (`/send`)**：Telegram 上で送信元ルーティングアドレス、宛先（形式自動検証）、件名、本文入力（複数行 & 100KB 上限対応）、最終確認カードを経て Resend REST API 経由で即時外部送信；
- **RFC 5322 / RFC 2822 スレッド対応**：受信カードの `[ ↩️ 返信 ]` をタップするだけで返信コンテキストを開始。`Re: ` 接頭辞の自動付与に加え、`In-Reply-To` および `References` ヘッダーを正しく挿入し、主要メールクライアントでスレッド表示を維持；
- **CRLF インジェクション防御**：`\r\n` や制御文字を自動除去する `cleanHeaderValue()` により、ヘッダーインジェクションの脆弱性を徹底排除；
- **動的 API キー設定**：Telegram 上で `/setkey resend re_xxxxxx` を送信するだけで、再デプロイ不要で Resend API キーを即時反映。

### 8. ⭐ AI 判定バイパス ホワイトリスト & 送信先クイック選択
- **消費トークンゼロ短絡機構 (`/whitelist`)**：特定メールアドレスまたはドメイン単位（`@company.com`）をホワイトリストに登録。該当する送信者からのメールは AI 判定を完全スキップ（**0 トークン消費・迷惑メール誤判定防止**）；
- **動的クイック候補ボタン**：`/send` の宛先入力時に、ホワイトリスト、直近2件の受信元、直近2件の送信先をワンタップ候補ボタンとして自動集約表示。

### 9. 🎛️ 受信通知 5-in-1 クイック操作コンソール
Telegram に届くすべての受信通知カードの下部に 5 つの専用アクションボタンを常時配置：
- **`[ ↩️ 返信 ]`**：ワンタップで対話型返信セッションを起動；
- **`[ 🤖 AI 要約 ]`**：Humanizer 思想に基づく実用主義要約（重要事実・締切・ToDo を抽出）。ユーザー設定言語へ自動適応し、初回生成後は KV キャッシュにより次回以降 0 トークン・高速表示；
- **`[ 🌐 AI 翻訳 ]`**：機械翻訳感を排除した高精度全文翻訳（原題と翻訳題の並記 & 文字数オーバーフロー防止）；
- **`[ 📋 本文コピー ]`**：タップするだけで本文全体をコピーできる `<pre><code>` カードを送信；
- **`[ 📖 全文Webリーダー ]`**：Telegram 内に直接サンドボックス化されたオフライン HTML ビューアファイル（インライン画像・添付情報付き）を送信。4,096 文字制限を解消しつつ、公開 URL 露出ゼロ（`GET /view/:replyId` は `403 Forbidden` で恒久廃止）を実現。

### 10. 🗄️ D1 永続アーカイブ・`/recent` 受信トレイ・`/export` 安全エクスポート
- **パーティション永続アーカイブ (`src/db.ts`)**：送受信メールを Cloudflare D1（`cf_mail2tg_emails`）へ任意で永続保存。キーセットページネーションと論理 `DB_PARTITION` 分離に対応；
- **Telegram ネイティブ受信トレイ (`/recent`)**：期間・ルート接頭辞・送信元/ドメイン・AI 分類・SPF/DKIM 認証・キーワードで絞り込み、Telegram 上で履歴メールを閲覧；
- **マルチ形式エクスポート (`/export`)**：**CSV** / **JSON** / **Markdown**（または一括）出力に対応。CSV 数式インジェクション防御、Markdown フェンス分離、KV 同時実行ロックを標準搭載。Gmail Takeout `.mbox` 取込用の `scripts/import-mbox.ts` も同梱。

### 11. 📎 双方向添付パイプライン・送信者プロファイル・AI 制限調整
- **送受信添付ファイル**：`BLOCK_ALL_ATTACHMENTS=false` 時、受信画像を Telegram アルバムへ、その他ファイルをドキュメントとして転送（`FORWARD_ATTACHMENTS_TO_TG=true`）。`/send` および返信では D1 ステージングによる複数添付送信（`ALLOW_OUTBOUND_ATTACHMENTS=true`）に対応し、拡張子ホワイトリスト・マジックナンバー検証・サイズ上限を実装；
- **送信者プロファイルと署名**：`/settings` からルート別または全体向けに RFC 5322 表示名・挨拶・署名・フッター・`Reply-To`・デフォルト `BCC` を設定し、送信確認カード上でワンタップ切替可能；
- **AI 上限設定とクイックキーボード**：メニューから `AI_TIMEOUT_MS`・`AI_MAX_CONTEXT_CHARS`・`AI_MAX_OUTPUT_TOKENS` を調整でき、常駐の Reply Keyboard から `/send`・`/recent`・`/status`・`/routes`・`/settings` へ即座にアクセス可能。

---

## 📱 Telegram コマンド一覧

Telegram チャット画面左下の **[Menu]** ボタンをタップするか、以下のコマンドを送信してください：

| コマンド | パラメータ | 機能概要 |
| :--- | :--- | :--- |
| `/lang` | `[言語コード]` | 表示言語を切り替え（5x2 インラインキーボードまたは直接引数 `/lang ko`、`/lang pt` で指定） |
| `/setup` | - | 対話型初期設定ウィザードを開始（1分で主要設定を完了） |
| `/cancel` | - | 進行中のウィザードや対話を中止し、初期状態にリセット |
| `/status` | - | **📊 稼働状況**：ゲートウェイの稼働状態とマスキングされた設定値を確認（`/config` 別名対応） |
| `/settings` | - | **⚙️ 設定パネル**：2x4 インラインボタンで全設定を一括管理（`/menu` 別名対応） |
| `/setkey` | `<minimax\|forward> <値>` | スマホから LLM Key や転送先メールを KV に直接保存・即時反映 |
| `/resetkey` | `<minimax\|forward>` | KV の動的設定を消去し、環境変数の初期値へ復元 |
| `/keywords` | - | 有効なプロモーション除外キーワードをコピー用コードブロックで表示 |
| `/addkeywords` | `<単語1>\n<単語2>` | 既存の辞書を消去することなく安全に追加（重複自動除外） |
| `/resetkeywords` | - | キーワード辞書をシステム標準の初期状態にリセット |
| `/routes` | - | 有効なペルソナルールおよび KV カスタム振り分け設定を表示 |
| `/add` | `<タグ> <プレフィックス> [転送先]` | 新規エイリアスルールを追加（例: `/add 商用サポート help user@domain.com`） |
| `/del` | `<プレフィックス>` | 指定したルールの削除（確認ダイアログ付き） |
| `/send` | - | **✉️ 送信ウィザード**：宛先候補・送信者プロファイル・複数添付対応の 5 ステップメール送信 |
| `/recent` | - | **📬 受信トレイ**：Telegram 内で D1 アーカイブメールを絞り込み検索・閲覧 |
| `/export` | - | **📦 安全エクスポート**：D1 アーカイブを CSV / JSON / Markdown 形式でエクスポート |
| `/whitelist` | - | **⭐ AI スキップホワイトリスト**：信頼できる送信者/ドメインを管理（`/addwhitelist`、`/delwhitelist`、`/clearwhitelist`、`/resetwhitelist`） |
| `/setresend` | `<re_key>` | 送信用 Resend API キーを設定・更新（`/setkey resend <key>` も可） |
| `/help` | - | ゲートウェイのマニュアルとコマンド一覧を表示 |

---

## 💰 完全無料 & 無料枠保証

本プロジェクトは **Cloudflare Workers の無料プラン (Free Tier)** に最適化されています：
- **CPU 実行時間**：メール 1 通あたりの平均処理時間は約 0.5ms で、無料枠の 10ms 制限を大幅に下回ります；
- **メモリ安全性**：完全な添付ファイル防御と 5MB 上限により、128MB のメモリ制限超過を未然に防止します；
- **KV ストレージ**：通常のメール受信では軽量なキャッシュ読み取りのみが発生します。1 日の無料枠（100,000 回読み取り、1,000 回書き込み）の 0.1% 未満しか消費しません；
- **安心の課金遮断**：Cloudflare 無料アカウントにはクレジットカード登録が不要です。想定外のアクセス急増時にも HTTP 503 遮断が行われるため、**予期せぬ請求が発生することは一切ありません**。

---

## ❓ よくある質問 (FAQ)

<details>
<summary><b>Q: バックアップ用メール (FORWARD_TO_EMAIL) を設定せず、Telegram Bot 単体として使用できますか？</b></summary>
はい、全く問題ありません！<code>FORWARD_TO_EMAIL</code> を設定しない場合、ゲートウェイは自動的にシングルトラックモードで動作し、Telegram への通知のみをスムーズに行います。
</details>

<details>
<summary><b>Q: 通知カードに「未通過 (なりすましの疑い)」と表示されるのはなぜですか？</b></summary>
これはセキュリティ警告表示です。一部の自動送信メールや正しく設定されていない送信元サーバーからのメールが SPF/DKIM 検証を通過しなかった場合に表示され、フィッシング詐欺への注意喚起とレート制限の厳格化を行います。
</details>

<details>
<summary><b>Q: LLM の API キーを設定しなくても利用できますか？</b></summary>
はい、利用可能です！キー自体が不要です：ゲートウェイは初期設定の <b>Cloudflare Workers AI</b> で動作し、100% 無料・API キー不要です。LLM に接続できない場合でも、内蔵の<b>高速正規表現スニッフィングエンジンとローカル RFC ルール</b>が認証コードの抽出や代表的な宣伝メールの判定を行います。DeepSeek / OpenAI などに切り替えたい場合は <code>/setup</code> でいつでもキーを登録できます。
</details>

<details>
<summary><b>Q: 1つの Worker で複数の独自ドメインを管理できますか？</b></summary>
はい、可能です！Cloudflare 無料プランでは複数ドメインを追加できます。各ドメインの Email Routing Catch-all を同じ <code>cf-mail2tg-aibot</code> Worker に向けるだけで、ゲートウェイが受信先ドメインを自動判別して隔離処理を行います。
</details>

---

## 📄 ライセンス

本プロジェクトは [MIT License](LICENSE) のもとで公開されています。個人・商用を問わずご自由に Fork、改変、自前ホストしてご利用いただけます。
