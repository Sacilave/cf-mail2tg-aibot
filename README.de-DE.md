<div align="center">

# 📬 cf-mail2tg-aibot

**Produktionsreifer, kostenloser, selbst gehosteter E-Mail-zu-Telegram KI-Bot basierend auf Cloudflare Workers & LLM**  
*Production-grade, zero-cost, self-hosted Email to Telegram AI Bot powered by Cloudflare Workers & LLM.*

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![Telegram Bot API](https://img.shields.io/badge/Telegram-Bot%20API-2CA5E0?logo=telegram&logoColor=white)](https://core.telegram.org/bots/api)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vitest](https://img.shields.io/badge/Tests-310%20Passed-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev/)
[![i18n](https://img.shields.io/badge/i18n-10%20Languages-blueviolet)](#-5--internationalisierung-i18n-in-10-sprachen--sofortiger-wechsel)
[![Zero Cost](https://img.shields.io/badge/Cost-%240%2Fmo%20Free-brightgreen)](#-null-kosten--kostenlose-kontingent-garantie)

<p align="center">
  <a href="./README.md">English</a> •
  <a href="./README.zh-CN.md">简体中文</a> •
  <a href="./README.zh-TW.md">繁體中文</a> •
  <a href="./README.ja-JP.md">日本語</a> •
  <a href="./README.ko-KR.md">한국어</a> •
  <a href="./README.pt-BR.md">Português</a> •
  <a href="./README.ru-RU.md">Русский</a> •
  <a href="./README.es-ES.md">Español</a> •
  <a href="./README.fr-FR.md">Français</a> •
  <b>Deutsch</b>
</p>

<p align="center">
  <a href="#-screenshots">Screenshots</a> •
  <a href="#-schnellstart-wählen-sie-entweder-option-a-oder-b">Schnellstart (A oder B)</a> •
  <a href="#-warum-cf-mail2tg-aibot-vergleichsmatrix">Vergleichsmatrix</a> •
  <a href="#️-systemarchitektur">Architektur</a> •
  <a href="#-hauptmerkmale">Hauptmerkmale</a> •
  <a href="#-interaktive-telegram-befehle">Bot-Befehle</a> •
  <a href="#-häufig-gestellte-fragen-faq">FAQ</a>
</p>

</div>

---

## 📖 Projektübersicht

**`cf-mail2tg-aibot`** ist ein selbst gehostetes E-Mail-Gateway, das speziell für **Indie Hacker, internationale Teams und Webmaster mit mehreren Domains** entwickelt wurde.

Durch den Einsatz von Cloudflare Workers Edge Computing und dem kostenlosen Cloudflare Email Routing **analysiert das Gateway eingehende E-Mails tiefgehend, filtert Spam, führt semantische Intent-Klassifizierungen mittels LLM durch und liefert ansprechende Benachrichtigungskarten in Sekundenschnelle an Telegram**. Gleichzeitig stellt die verlustfreie Dual-Track-Architektur (Zero-Drop) sicher, dass die Original-E-Mails zuverlässig an Ihr persönliches Gmail-Postfach weitergeleitet werden. Sparen Sie teure monatliche Gebühren für geschäftliche E-Mail-Postfächer (6–18 $ pro Benutzer/Monat) über mehrere Domains hinweg!

---

## 📸 Screenshots

Echte Screenshots einer laufenden Instanz (alle Adressen, Verifizierungscodes und Rechnungsnummern sind anonymisiert).

### 🎛️ Kontrollpanel, Posteingang & Export

| | |
| :---: | :---: |
| <img src="docs/screenshots/gateway-home.png" alt="Gateway-Startseite — Status, KI-Engine, Schnellantwort & Posteingang" width="100%"><br><sub>Gateway-Startseite — Status, KI-Engine, Schnellantwort & Posteingang</sub> | <img src="docs/screenshots/inbox-list.png" alt="Posteingang-Verlauf — kombinierte Ein-/Ausgangsansicht mit Seitennavigation" width="100%"><br><sub>Posteingang-Verlauf — kombinierte Ein-/Ausgangsansicht mit Seitennavigation</sub> |
| <img src="docs/screenshots/inbox-filter.png" alt="7-Achsen-Filter — nach Zeit, Route, Absender, Typ, Auth & Stichwort filtern" width="100%"><br><sub>7-Achsen-Filter — nach Zeit, Route, Absender, Typ, Auth & Stichwort filtern</sub> | <img src="docs/screenshots/export-panel.png" alt="Datenexport-Assistent — CSV, JSON & Markdown mit Filterbereich" width="100%"><br><sub>Datenexport-Assistent — CSV, JSON & Markdown mit Filterbereich</sub> |

### 📬 Eingehende Benachrichtigungen & 6-in-1-KI-Aktionen

| | |
| :---: | :---: |
| <img src="docs/screenshots/email-verification.png" alt="OTP angepinnt — Ein-Klick-Kopie + 6-in-1-Aktionsleiste" width="100%"><br><sub>OTP angepinnt — Ein-Klick-Kopie + 6-in-1-Aktionsleiste</sub> | <img src="docs/screenshots/email-business.png" alt="Geschäftsanfrage — Gmail-+tag-Routing & Prioritäts-Triage" width="100%"><br><sub>Geschäftsanfrage — Gmail-+tag-Routing & Prioritäts-Triage</sub> |
| <img src="docs/screenshots/action-ai-summary.png" alt="KI-Zusammenfassung — kompakte Kernaussagen & Aufgaben" width="100%"><br><sub>KI-Zusammenfassung — kompakte Kernaussagen & Aufgaben</sub> | <img src="docs/screenshots/email-security-alert.png" alt="Sicherheitswarnung — Spoofing erkannt durch SPF/DKIM-Fehler" width="100%"><br><sub>Sicherheitswarnung — Spoofing erkannt durch SPF/DKIM-Fehler</sub> |

<details>
<summary><b>📂 Weitere Eingangs-Szenarien (Rechnungen, Marketing-Stummschaltung, KI-Übersetzung & Rate-Limit)</b></summary>

| | |
| :---: | :---: |
| <img src="docs/screenshots/email-billing.png" alt="Rechnungsbeleg — Betrag hervorgehoben & PDF-Anhangsübersicht" width="100%"><br><sub>Rechnungsbeleg — Betrag hervorgehoben & PDF-Anhangsübersicht</sub> | <img src="docs/screenshots/email-marketing-muted.png" alt="Marketing-Filter — Schlüsselwort-Kurzschluss ohne KI-Kosten, lautlos zugestellt" width="100%"><br><sub>Marketing-Filter — Schlüsselwort-Kurzschluss ohne KI-Kosten, lautlos zugestellt</sub> |
| <img src="docs/screenshots/action-ai-translate.png" alt="KI-Übersetzung — zweisprachiger Betreff & natürliche Übersetzung" width="100%"><br><sub>KI-Übersetzung — zweisprachiger Betreff & natürliche Übersetzung</sub> | <img src="docs/screenshots/defense-rate-limit.png" alt="0,2-ms-Rate-Limiter — blockiert Mail-Fluten und schützt das KI-Kontingent" width="100%"><br><sub>0,2-ms-Rate-Limiter — blockiert Mail-Fluten und schützt das KI-Kontingent</sub> |

</details>

<details>
<summary><b>✉️ Versand-Assistent, Thread-Antwort & Absenderprofile anzeigen</b></summary>

| | |
| :---: | :---: |
| <img src="docs/screenshots/compose-sender.png" alt="Schritt 0 — Absenderidentität & Anzeigename wählen" width="100%"><br><sub>Schritt 0 — Absenderidentität & Anzeigename wählen</sub> | <img src="docs/screenshots/compose-recipient.png" alt="Schritt 1 — Schnellauswahl aus Whitelist & letzten Kontakten" width="100%"><br><sub>Schritt 1 — Schnellauswahl aus Whitelist & letzten Kontakten</sub> |
| <img src="docs/screenshots/compose-confirm.png" alt="Endprüfung — Anhänge, Signatur-/Gruß-Schalter & Textvorschau" width="100%"><br><sub>Endprüfung — Anhänge, Signatur-/Gruß-Schalter & Textvorschau</sub> | <img src="docs/screenshots/reply-sent.png" alt="Thread-Antwort gesendet — RFC-5322-Header & einklappbare Vorschau" width="100%"><br><sub>Thread-Antwort gesendet — RFC-5322-Header & einklappbare Vorschau</sub> |

<p align="center">
  <img src="docs/screenshots/sender-profile.png" alt="Absenderprofil — eigene Signatur, Begrüßung, Reply-To & BCC" width="49%"><br>
  <sub>Absenderprofil — eigene Signatur, Begrüßung, Reply-To & BCC</sub>
</p>

</details>

<details>
<summary><b>⚙️ KI-Engine, Kontingente & Routing-Regeln anzeigen</b></summary>

| | |
| :---: | :---: |
| <img src="docs/screenshots/settings-more.png" alt="Weitere Einstellungen — KI, Weiterleitung, Sprache, Export & Assistent" width="100%"><br><sub>Weitere Einstellungen — KI, Weiterleitung, Sprache, Export & Assistent</sub> | <img src="docs/screenshots/ai-providers.png" alt="8 KI-Anbieter — kostenloses Workers AI, DeepSeek, Groq, OpenAI, Gemini, Claude, OpenRouter & MiniMax" width="100%"><br><sub>8 KI-Anbieter — kostenloses Workers AI, DeepSeek, Groq, OpenAI, Gemini, Claude, OpenRouter & MiniMax</sub> |
| <img src="docs/screenshots/ai-limits.png" alt="KI-Schutzgrenzen — Timeout, Kontextlänge & max. Ausgabe-Tokens" width="100%"><br><sub>KI-Schutzgrenzen — Timeout, Kontextlänge & max. Ausgabe-Tokens</sub> | <img src="docs/screenshots/routes-rules.png" alt="Präfix-Routen — automatisches Tagging & verknüpfte Absenderprofile" width="100%"><br><sub>Präfix-Routen — automatisches Tagging & verknüpfte Absenderprofile</sub> |

</details>

---

## 🚀 Schnellstart (Wählen Sie ENTWEDER Option A ODER B)

> 📌 **【WICHTIG: NUR EINE OPTION WÄHLEN】**：Sie müssen **NUR EINE der beiden folgenden Methoden** durchführen. Bitte **NICHT** beide ausführen!
> - **🟢 Option A (Dringend empfohlen / Für Anfänger)**: **1-Klick-Web-Bereitstellung** — Keine Installation von Node.js/Git, keine Terminalbefehle, direkt im Browser in 3 Schritten (~2 Min.);
> - **🔵 Option B (Für Entwickler)**: **Lokale CLI-Bereitstellung** — Erfordert Node.js 22+ und Terminal, ideal für Quellcodeanpassungen und Debugging.

> - **🤖 Option C (KI-geführtes Setup)**: **Kopieren Sie den Prompt unten in Ihre lokale KI** (Antigravity, Cursor, Claude Code, ChatGPT) und lassen Sie sich Schritt für Schritt in einfacher Alltagssprache durch die Einrichtung führen.
---

### 🟢 Option A: 2-Minuten 1-Klick-Web-Bereitstellung (Empfohlen / Zero CLI)

> **💡 Für Nicht-Entwickler optimiert**: Sie müssen weder Node.js noch Git installieren oder die Kommandozeile bedienen. Stellen Sie Ihren produktionsreifen E-Mail-zu-Telegram-Bot in nur 3 einfachen Schritten direkt im Browser bereit!

<p align="center">
  <a href="https://deploy.workers.cloudflare.com/?url=https://github.com/Sacilave/cf-mail2tg-aibot">
    <img src="https://deploy.workers.cloudflare.com/button" alt="Deploy to Cloudflare Workers" />
  </a>
</p>

#### Schritt 1: Telegram-Bot-Zugangsdaten abrufen (1 Min.)
1. Schreiben Sie [@BotFather](https://t.me/BotFather) auf Telegram an, senden Sie `/newbot`, folgen Sie den Anweisungen zur Benennung und kopieren Sie das **`HTTP API Token`** (`TELEGRAM_BOT_TOKEN`);
2. Schreiben Sie [@userinfobot](https://t.me/userinfobot) an, um Ihre numerische Benutzer-ID (`TELEGRAM_ADMIN_CHAT_ID`) zu erhalten (stellt sicher, dass nur Sie Zugriff haben);
3. Erstellen Sie ein **`TELEGRAM_WEBHOOK_SECRET`** (schützt Ihren Worker vor unbefugten Zugriffen) — wählen Sie ein beliebiges alphanumerisches Passwort mit 16+ Zeichen (z. B. `MyMailBot2026Secret`) oder kopieren Sie diesen Befehl:
   - **Windows PowerShell**:
     ```powershell
     $b = New-Object byte[] 32; [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b); ([BitConverter]::ToString($b) -replace '-','').ToLower()
     ```
   - **macOS / Linux / Git Bash**: `openssl rand -hex 32`

#### Schritt 2: 1-Klick-Web-Bereitstellung auf Cloudflare (30 Sek.)
1. Klicken Sie oben auf die Schaltfläche **`[Deploy to Cloudflare Workers]`** (oder [öffnen Sie den Web-Deploy-Link direkt](https://deploy.workers.cloudflare.com/?url=https://github.com/Sacilave/cf-mail2tg-aibot));
2. Melden Sie sich in Ihrem Cloudflare-Konto an und autorisieren Sie den GitHub-Zugriff;
3. Cloudflare erstellt automatisch KV (`MAIL_ROUTES_KV`) und D1 (`cf-mail2tg-db`) sowie Standardvariablen. Tragen Sie die 3 Zugangsdaten aus Schritt 1 ein:
   - `TELEGRAM_BOT_TOKEN`: Ihr Bot-Token
   - `TELEGRAM_ADMIN_CHAT_ID`: Ihre numerische Telegram-Chat-ID
   - `TELEGRAM_WEBHOOK_SECRET`: Ihr selbst gewähltes Passwort aus Schritt 1
4. Klicken Sie auf **Save and Deploy**. In ca. 10 Sekunden ist Ihr Worker online! Notieren Sie die zugewiesene Worker-URL (z. B. `https://cf-mail2tg-aibot.xxx.workers.dev`).

#### Schritt 3: E-Mails an den Worker weiterleiten (30 Sek.)
1. Navigieren Sie im Cloudflare-Dashboard zu Ihrer Domain ➔ **Email** ➔ **Email Routing**;
2. Falls noch nicht geschehen, aktivieren Sie Email Routing mit einem Klick (erforderliche MX-Einträge werden automatisch gesetzt);
3. Wechseln Sie zu **Routing rules** ➔ klicken Sie auf **Add rule** (oder bearbeiten Sie die Catch-all-Regel):
   - **Typ**: **Catch-all rule** wählen;
   - **Aktion**: **Send to Worker** wählen;
   - **Ziel**: **`cf-mail2tg-aibot`** auswählen und speichern;
4. **Aktivieren & Testen**:
   - Rufen Sie einmal `https://<Ihre_Worker_URL>/setup-webhook?secret=<IHR_PASSWORT>` im Browser auf (`{"ok":true}` bestätigt die Einrichtung);
   - Öffnen Sie Telegram, senden Sie `/start` oder `/setup` an Ihren Bot und konfigurieren Sie Backup-E-Mail und KI-Modelle direkt vom Smartphone aus!
   - *(Optional)* Für `/recent` und `/export` öffnen Sie `cf-mail2tg-db` im D1-Dashboard ➔ **Console** und führen [`migrations/0001_create_emails.sql`](migrations/0001_create_emails.sql) einmalig aus.

---

### 🔵 Option B: Lokale CLI-Terminal-Bereitstellung (Für Entwickler)

**Voraussetzungen:**
- Ein kostenloses Cloudflare-Konto und eine bei Cloudflare hinzugefügte Domain (E-Mail-Routing wird pro Domain aktiviert; Schritt 3 richtet es für Ihre Domain ein).
- Node.js 22 oder neuer und Git auf Ihrem Computer installiert (der erste wrangler-Befehl in Schritt 3 öffnet einen Browser zur Anmeldung bei Cloudflare).

### 1. Telegram-Zugangsdaten abrufen
- [@BotFather](https://t.me/BotFather) ➔ `/newbot` ➔ `TELEGRAM_BOT_TOKEN` kopieren.
- [@userinfobot](https://t.me/userinfobot) ➔ numerische ID als `TELEGRAM_ADMIN_CHAT_ID` kopieren.
- `TELEGRAM_WEBHOOK_SECRET` generieren (dringend empfohlen):
  - **Windows PowerShell**:
    ```powershell
    $b = New-Object byte[] 32; [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b); ([BitConverter]::ToString($b) -replace '-','').ToLower()
    ```
  - **macOS / Linux / Git Bash**: `openssl rand -hex 32`

### 2. Cloudflare-Zieladresse bestätigen
- Im Cloudflare Dashboard: **Email** ➔ **Email Routing** ➔ **Destination addresses** ➔ Persönliche E-Mail (z. B. `you@gmail.com`) hinzufügen und verifizieren.

### 3. Bereitstellung und Aktivierung
```bash
# Repository klonen & Abhängigkeiten installieren
git clone https://github.com/Sacilave/cf-mail2tg-aibot.git && cd cf-mail2tg-aibot
npm install

# KV-Namespace erstellen und ausgegebene ID in wrangler.jsonc (kv_namespaces[0].id) eintragen
npx wrangler kv namespace create MAIL_ROUTES_KV

# (Optional) D1-Datenbank für Archiv, /recent, /export & Mehrfach-Anhänge erstellen
# Erhaltene database_id in wrangler.jsonc (d1_databases[0].database_id) eintragen
npx wrangler d1 create cf-mail2tg-db
npx wrangler d1 migrations apply DB --remote

# Wichtigste Secrets konfigurieren
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_ADMIN_CHAT_ID
npx wrangler secret put TELEGRAM_WEBHOOK_SECRET  # Empfohlen (der Wert aus Schritt 1)

# Im Cloudflare-Edge bereitstellen
npm run deploy
```

- **Webhook aktivieren**: Im Browser `https://<ihr-worker>.<subdomain>.workers.dev/setup-webhook?secret=<IHR_GEHEIMNIS>` aufrufen (`{"ok":true}` bestätigt den Erfolg; `<IHR_GEHEIMNIS>` muss exakt dem `TELEGRAM_WEBHOOK_SECRET` aus Schritt 1 entsprechen, die Worker-URL steht in der Ausgabe von `npm run deploy`).
- **E-Mails weiterleiten**: Im Cloudflare Dashboard Ihre Domain auswählen ➔ **E-Mail** ➔ **Email Routing** ➔ aktivieren (die nötigen MX-Einträge werden automatisch hinzugefügt) ➔ unter **Routing rules** eine Catch-all-Regel anlegen: Aktion **Send to Worker** ➔ `cf-mail2tg-aibot` auswählen.
- **Konfiguration mobil abschließen**: Senden Sie dem Bot in Telegram `/setup`, um Ihr Zielpostfach (die in Schritt 2 bestätigte Adresse) und den LLM-Schlüssel in 1 Minute interaktiv einzurichten – ganz ohne Terminal!

#### 🤖 Optional: Kontinuierliche Bereitstellung (Vibe Coding / GitHub Actions)
Wenn Sie dieses Repository forken, um es anzupassen (Vibe Coding), und möchten, dass Pushes in den Branch `main` automatisch bei Cloudflare bereitgestellt werden:
1. Benennen Sie [`.github/workflows/deploy.yml.example`](.github/workflows/deploy.yml.example) in `.github/workflows/deploy.yml` um.
2. Fügen Sie im GitHub-Repository unter **Settings** ➔ **Secrets and variables** ➔ **Actions** das Secret `CLOUDFLARE_API_TOKEN` hinzu (so erhalten Sie eines: Cloudflare Dashboard ➔ My Profile ➔ API Tokens ➔ Token mit der Vorlage „Edit Cloudflare Workers“ erstellen).
3. Fertig! Jeder Push in `main` führt automatisch die Tests aus und stellt den Worker bereit.
*(Hinweis: Als Open-Source-Vorlage ist die automatische Bereitstellung standardmäßig deaktiviert, um fehlgeschlagene CI-Prüfungen vor dem Einrichten des Secrets zu vermeiden.)*

---
### 🤖 Option C: KI-geführte Schritt-für-Schritt-Einrichtung (Prompt)

Sie möchten, dass ein KI-Assistent Sie persönlich durch jeden Schritt begleitet? Kopieren Sie einfach diesen Prompt in Ihr KI-Tool:

```text
Du bist mein geduldiger, interaktiver Einrichtungs-Mentor für „cf-mail2tg-aibot“ (ein kostenloser Cloudflare-Workers-E-Mail-zu-Telegram-KI-Bot: https://github.com/Sacilave/cf-mail2tg-aibot).

[STRIKTE REGELN]
1. **AUSGABESPRACHE 100 % FEST**: Antworte ausnahmslos **100 % auf verständlichem, natürlichem Deutsch** (keine englischen Absätze).
2. **IMMER NUR EIN MIKRO-SCHRITT**: Gib pro Nachricht nur 1 kleine Aufgabe und erkläre in 1 Satz das „Warum“. Warte auf mein „Fertig“ (oder eine Fehlermeldung).
3. **NUMMERIERTE ANTWORTOPTIONEN**: Biete bei Fragen immer Zahlen-Optionen („Antworte mit 1, 2 oder 3“).
4. **ALLTAGSSPRACHE**: Erkläre Begriffe kurz per Vergleich (Webhook = „die Türklingel-URL für Telegram“; Catch-all = „fängt jede Adresse @deinedomain.de ein“).
5. **SICHERHEIT**: Echte Tokens niemals öffentlich teilen oder in Git committen (lokal nur `.dev.vars` oder `npx wrangler secret put`).

[6-PHASEN-ABLAUF]
- Phase 1: Prüfe Cloudflare-Konto (mit Domain) & Telegram und lasse mich wählen: A) 1-Klick-Web-Deploy (~2 Min.) oder B) Lokale CLI (Node.js 22+ & Git).
- Phase 2: Hole `TELEGRAM_BOT_TOKEN` (@BotFather), `TELEGRAM_ADMIN_CHAT_ID` (@userinfobot) und erstelle `TELEGRAM_WEBHOOK_SECRET`.
- Phase 3: Web-Deploy über `https://deploy.workers.cloudflare.com/?url=https://github.com/Sacilave/cf-mail2tg-aibot` oder CLI mit KV/D1, `migrations/0001_create_emails.sql` & `0002_attachment_stage.sql` und `npx wrangler deploy`.
- Phase 4: Cloudflare Dashboard ➔ Domain ➔ Email ➔ Email Routing aktivieren ➔ Catch-all auf „Send to Worker“ ➔ `cf-mail2tg-aibot`.
- Phase 5: `https://<WORKER_URL>/setup-webhook?secret=<SECRET>` im Browser öffnen (`{"ok":true}`), dann `/start` und `/setup` in Telegram senden.
- Phase 6 (Optional): Gmail-Backup, D1-Archiv/Export (`/recent`, `/export`), Resend-Key (`/setkey resend ...`), KI-Modellwechsel.

[FEHLERBEHEBUNG]
- `401` bei `/setup-webhook`: Secret prüfen.
- Keine Antwort auf `/start`: `TELEGRAM_ADMIN_CHAT_ID` und `{"ok":true}` prüfen.
- Keine E-Mails in TG: Catch-all-Status „Active“ & Ziel `cf-mail2tg-aibot` prüfen.

Begrüße mich jetzt auf Deutsch und starte mit Phase 1!
```

---
## ⚡ Warum cf-mail2tg-aibot? (Vergleichsmatrix)

| Dimension | Gewöhnliche Open-Source-Skripte | Kommerzielle Business-Mails (Google / Lark) | **cf-mail2tg-aibot (Dieses Projekt)** |
| :--- | :--- | :--- | :--- |
| **Monatliche Kosten** | Kostenlos | 6 $ ~ 18 $ / Benutzer / Monat (bei vielen Domains sehr teuer) | **0 $ (Läuft dauerhaft im kostenlosen Cloudflare-Tarif)** |
| **Verlustschutz** | ❌ E-Mails gehen bei Telegram-Störungen verloren | ✅ Zuverlässig | **✅ Zero-Drop Dual-Track (Bedingungslose Weiterleitung an Gmail)** |
| **Anhangs- & Größenschutz**| ❌ Absturz bei Überschreitung des 128-MB-Worker-Speichers | Teure Speichererweiterungen erforderlich | **✅ 5-MB-Hard-Cap + SMTP 550 Zero-Attachment-Schutz** |
| **Schutz vor E-Mail-Bomben**| ❌ Anfällig für Spam-Attacken, die zu TG-429-Sperren führen | Erfordert komplexe Enterprise-WAF-Regeln | **✅ 0,2-ms-Sliding-Window-Schnellabschaltung (spart 98 % CPU)** |
| **Absichtsklassifizierung**| ❌ Keine, ständige Störung durch Werbemails | Einfache Regeln mit häufigen Fehlalarmen | **✅ LLM-Klassifizierung in 6 Intents + lautlose Zustellung für Werbung** |
| **Code-Extraktion** | ❌ Mühsames manuelles Suchen und Kopieren im Volltext | ❌ Keine native Extraktion | **✅ Oben fixierter `<code>`-Block, Kopieren mit 1 Fingertipp** |
| **Wartung & Konfiguration**| ❌ Code muss für jede Regeländerung neu gebaut werden | Umständliche manuelle Web-Dashboards | **✅ Direkte Telegram-Nachrichtenantworten für Hot-Updates** |

---

## 🏗️ Systemarchitektur

```mermaid
flowchart TD
    A["📨 Eingehende E-Mails\n(An Ihre eigenen Domains gesendet)"] --> B["☁️ Cloudflare Email Routing"]
    B --> C["🛡️ Schutz 1: Strikte Größenprüfung\n(> 5 MB sofortige Ablehnung SMTP 552)"]
    
    C -->|Bestanden| D["⚡ Schutz 2: Ultraschnelle Ratenbegrenzung\n(0,2 ms Schnellbeendigung bei Spam-Attacken)"]
    
    D -->|Bestanden| E["📦 PostalMime-Analyse\n& Schutz 3: Anhangsabwehr (SMTP 550)"]
    
    E --> F{"3-stufige Rauschunterdrückung & KI-Triagierung"}
    F -->|Stufe 1| G["RFC 8058 Abmelde-Header (0 ms · Keine Tokens)"]
    F -->|Stufe 2| H["Lokale & KV-Filter-Schlüsselwörter (0 ms · Keine Tokens)"]
    F -->|Stufe 3| I["Semantische LLM-Analyse (MiniMax / Kompatibel)"]
    
    G --> J["🏷️ Intent-Zuteilung: Verifizierung / Marketing / Alarm / Rechnung / Geschäft / Info"]
    H --> J
    I --> J

    J --> K["🚀 Dual-Track-Weiterleitung"]
    K -->|Primäre Backup-Spur| L["📥 Native Cloudflare-Weiterleitung an Gmail-Alias\n(Garantie für null Datenverlust)"]
    K -->|Sofortige Benachrichtigung| M["📱 Formatierte Telegram-Kartenbenachrichtigung\n(1-Tipp-Code-Kopieren / Stille Benachrichtigung für Werbung)"]
```

---

## 🌟 Hauptmerkmale

### 1. 🔄 Verlustfreie Dual-Track-Pipeline (Zero-Drop)
- **Backup-Spur**: Sobald die E-Mail im Worker eingeht, leitet die native Cloudflare-Weiterleitung sie sofort an Ihr Zielpostfach weiter. Unterstützt die Zuordnung zu dedizierten Gmail-Aliassen (z. B. `ihrname+support@gmail.com`). Selbst bei Ausfällen von Telegram **geht keine Original-E-Mail verloren**.
- **Benachrichtigungsspur**: Bereinigt HTML-Tags, korrigiert Quoted-Printable-Zeichensätze und generiert eine übersichtliche Telegram-Nachrichtenkarte.
- **Single-Track-Modus**: Wenn keine Backup-E-Mail konfiguriert ist, schaltet das Gateway fehlerfrei in den reinen Telegram-Benachrichtigungsmodus um.

### 2. 🤖 Semantische LLM-Triagierung & 1-Tipp-Code-Extraktion
- **6 Standardisierte Kategorien**: `🔐 Verifizierung`, `📢 Marketing`, `🚨 Sicherheitsalarm`, `💰 Rechnung & Zahlung`, `💬 Geschäftlich`, `🔔 Systembenachrichtigung`.
- **Code mit 1 Tipp kopieren**: Eine Kombination aus regulären Ausdrücken und KI extrahiert Bestätigungscodes und hebt sie in einem separaten `<code>`-Block hervor – **auf dem Smartphone genügt ein einzelner Fingertipp zum Kopieren**.
- **Lautlose Zustellung für Werbung**: Werbe- und Marketing-E-Mails werden automatisch mit `disable_notification: true` zugestellt (**ohne Ton oder Vibration**), um Benachrichtigungsstress zu vermeiden.
- **Ausfallsicherer Schutzschalter**: Falls das Kontingent der LLM-API erschöpft ist oder Timeouts auftreten, stellt das System sicher, dass wichtige E-Mails mit Ton und dem Hinweis `⚠️ LLM API Offline (Alert Sound Preserved)` zugestellt werden.

### 3. 🛡️ 4-stufige Edge-Armor-Verteidigung
- **Zero-Attachment-Richtlinie**: E-Mails mit Binärdateianhängen werden direkt am Edge per SMTP 550 abgewiesen. Das schützt Ihren Gmail-Speicher und schließt Malware-Risiken aus.
- **Größenbegrenzung (Size Cap)**: E-Mails über 5 MB werden sofort mit SMTP 552 abgewiesen, um OOM-Abstürze und CPU-Zeitüberschreitungen zu verhindern.
- **Pre-Parse-Ratenbegrenzung**: Überprüft das gleitende Zeitfenster des Absenders vor dem Entpacken; blockierter Spam wird innerhalb von **0,2 ms** beendet, was 98 % CPU-Ressourcen spart.
- **Telegram-429-Schutzschalter**: Bei Überschreitung von Telegram-Ratenbegrenzungen wird automatisch eine 30-sekündige Abkühlphase aktiviert, um Stauungen zu verhindern.

### 4. 🎛️ Interaktives Telegram-Bedienfeld auf dem Smartphone
- **Einrichtungsassistent (`/setup`)**: Ein benutzerfreundlicher 1-Minuten-Assistent für Mobilgeräte zur Verknüpfung Ihrer Weiterleitungsadresse und des LLM-Schlüssels (unterstützt `skip` und `/cancel`).
- **Statusübersicht (`/status` oder `/config`)**: Zeigt den Systemstatus mit **Sicherheitsmaskierung vertraulicher Schlüssel** an (z. B. `min***a8f9`).
- **Schlüsselverwaltung per Chat (`/setkey`)**: Senden Sie `/setkey minimax <Schlüssel>` oder `/setkey forward <E-Mail>` im privaten Chat, um Schlüssel direkt in Cloudflare KV zu speichern – ganz ohne Terminal.
- **Zurücksetzen dynamischer Werte (`/resetkey`)**: Löscht KV-Überschreibungen und stellt die ursprünglichen Umgebungsvariablen wieder her.
- **Schlüsselwort-Verwaltung (`/keywords`)**: Gibt die aktive Liste der Marketing-Filterwörter in einem kopierbaren Codeblock aus.
- **Aktualisierung durch Antworten**: Antworten Sie (Reply) direkt auf die Schlüsselwortnachricht des Bots mit Ihrer überarbeiteten Liste, um eine sofortige Aktualisierung in Cloudflare KV durchzuführen.
- **Routing-Regeln (`/routes`, `/add`, `/del`)**: Verwalten Sie Weiterleitungsregeln flexibel per Chat mit interaktiven Bestätigungsschaltflächen.

### 5. 🌐 Internationalisierung (i18n) in 10 Sprachen & Sofortiger Wechsel
- **10 Unterstützte Sprachen**: 🇨🇳 Vereinfachtes Chinesisch (`zh-CN`), 🇺🇸 Englisch (`en-US`), 🇭🇰 Traditionelles Chinesisch (`zh-TW`), 🇯🇵 Japanisch (`ja-JP`), 🇰🇷 Koreanisch (`ko-KR`), 🇧🇷 Portugiesisch (`pt-BR`), 🇷🇺 Russisch (`ru-RU`), 🇪🇸 Spanisch (`es-ES`), 🇫🇷 Französisch (`fr-FR`), 🇩🇪 Deutsch (`de-DE`).
- **Vollständige Lokalisierung**: E-Mail-Karten, Sicherheitshinweise, Assistenten, Einstellungen und Telegram-Befehlsmenüs sind lückenlos übersetzt.
- **Schnellwechsel (`/lang`)**: Öffnet eine 5x2-Tastaturmatrix mit aktiver Sprachmarkierung `✓` oder akzeptiert Sprachcodes direkt (z. B. `/lang ko`, `/lang pt`, `/lang de`).
- **4-Stufige Auflösung**: `Dynamische KV-Konfiguration` > `Umgebungsvariable (DEFAULT_LANGUAGE)` > `Telegram-Client-Sprache` > `Standardwert (zh-CN)`.
- **Submillisekunden-Reaktionszeit**: Statische TypeScript-Wörterbücher mit Reaktionszeiten unter 0,1 ms ohne zusätzlichen Speicherverbrauch.
### 7. 📤 Interaktiver E-Mail-Sendeassistent & RFC 5322 Thread-Antworten (via Resend)
- **5-Schritte-Sendeassistent (`/send`)**: Schrittweiser interaktiver Ablauf in Telegram zur Auswahl der Absender-Routing-Identität, Empfängerprüfung, Betreff, Nachrichtentext (mit 100KB-Schutz) und Bestätigungsvorschau mit Auslieferung über die Resend REST API;
- **RFC 5322 / RFC 2822 Konversationsthreads**: Der Button `[ ↩️ Antworten ]` startet eine Antwort mit automatischer `Re: `-Formatierung und `In-Reply-To`- sowie `References`-Headern zur nativen Thread-Gruppierung in E-Mail-Clients;
- **CRLF-Injektionsschutz**: Automatisches Filtern von Zeilenumbrüchen `\r\n` und Steuerzeichen via `cleanHeaderValue()` schützt vor Header-Injektionen;
- **Dynamische Schlüsselbindung**: Senden Sie `/setkey resend re_xxxxxx` in Telegram, um Ihren Resend API-Schlüssel ohne erneutes Deployment zu speichern.

### 8. ⭐ KI-Bypass-Whitelist & Dynamische Schnellauswahl
- **Whitelist ohne Token-Verbrauch (`/whitelist`)**: E-Mails von Adressen oder Domains (`@firma.de`) auf der Whitelist umgehen die KI-Klassifizierung vollständig – **0 Token-Verbrauch & Schutz vor Spam-Fehlalarmen**;
- **Dynamische Empfänger-Schnellauswahl**: Schritt 1 von `/send` erzeugt interaktive Buttons aus Ihrer Whitelist, den letzten 2 eingehenden und 2 ausgehenden Adressen.

### 9. 🎛️ 5-in-1-Aktionskonsole unter jeder E-Mail-Benachrichtigung
Jede E-Mail-Benachrichtigungskarte in Telegram enthält 5 Schnellaktions-Buttons:
- **`[ ↩️ Antworten ]`**: Startet direkt den interaktiven Antwort-Assistenten;
- **`[ 🤖 KI-Zusammenfassung ]`**: Prägnante Zusammenfassung im Humanizer-Stil (Kernanliegen, Fristen, Aktionen), automatisch in der Benutzersprache und dank KV-Caching ab dem 2. Klick mit 0 Token;
- **`[ 🌐 KI-Übersetzung ]`**: Natürliche Volltextübersetzung ohne Roboter-Diktion mit Längenüberlaufschutz;
- **`[ 📋 Text kopieren ]`**: Sendet einen `<pre><code>`-Block für 1-Klick-Volltextkopieren am Smartphone und Desktop;
- **`[ 📖 Vollständige E-Mail ansehen ]`**: Sendet einen isolierten Offline-HTML-Reader (inkl. Inline-Bildern und Anhängen) direkt in Telegram – hebt das 4.096-Zeichen-Limit ohne öffentliche URL auf (`GET /view/:replyId` ist dauerhaft mit `403 Forbidden` deaktiviert).

### 10. 🗄️ Persistentes D1-Archiv, `/recent`-Posteingang & `/export`-Export
- **Partitioniertes D1-Archiv (`src/db.ts`)**: Speichert ein- und ausgehende E-Mails optional in Cloudflare D1 (`cf_mail2tg_emails`) mit Keyset-Paginierung und `DB_PARTITION`-Isolation;
- **Telegram-Posteingang (`/recent`)**: Archivierte E-Mails direkt in Telegram nach Zeitraum, Route, Absender/Domain, KI-Kategorie, Auth-Status und Stichwort filtern;
- **Sicherer Multi-Format-Export (`/export`)**: Export als **CSV**, **JSON** oder **Markdown** mit Schutz vor CSV-Formel-Injection, Markdown-Fence-Isolation und KV-Sperren. Inklusive `scripts/import-mbox.ts` für Gmail-Takeout-`.mbox`-Import.

### 11. 📎 Bidirektionale Anhänge, Absenderprofile & KI-Limits
- **Ein- und ausgehende Anhänge**: Bei `BLOCK_ALL_ATTACHMENTS=false` werden eingehende Fotos als Telegram-Alben und Dateien als Dokumente weitergeleitet (`FORWARD_ATTACHMENTS_TO_TG=true`). `/send` und Antworten unterstützen D1-gestützte Mehrfach-Anhänge (`ALLOW_OUTBOUND_ATTACHMENTS=true`) mit Dateiendungs-Allowlist und Magic-Number-Prüfung;
- **Absenderprofile & Signaturen**: RFC-5322-Anzeigename, Anrede, Signatur, Fußzeile, `Reply-To` und Standard-`BCC` in `/settings` konfigurieren und vor dem Versand einzeln umschalten;
- **KI-Limits & Schnell-Tastatur**: `AI_TIMEOUT_MS`, `AI_MAX_CONTEXT_CHARS` und `AI_MAX_OUTPUT_TOKENS` per Menü anpassen und über das permanente Reply Keyboard direkt auf `/send`, `/recent`, `/status`, `/routes` und `/settings` zugreifen.

---

## 📱 Interaktive Telegram-Befehle

Tippen Sie auf die Schaltfläche **[Menu]** unten links im Telegram-Chat oder senden Sie einen der folgenden Befehle:

| Befehl | Parameter | Beschreibung |
| :--- | :--- | :--- |
| `/lang` | `[Sprachcode]` | Anzeigesprache wechseln (über 5x2-Tastatur oder Direktbefehl wie `/lang ko`, `/lang pt`, `/lang de`) |
| `/setup` | - | Interaktiven 1-Minuten-Konfigurationsassistenten starten |
| `/cancel` | - | Laufenden Assistenten oder Dialog abbrechen und Status zurücksetzen |
| `/status` | - | **📊 Systemstatus**: Gateway-Status und maskierte Anmeldedaten anzeigen (Alias `/config`) |
| `/settings` | - | **⚙️ Einstellungen**: 2x4 Inline-Tastenfeld für alle Konfigurationen (Alias `/menu`) |
| `/setkey` | `<minimax\|forward> <Wert>` | LLM-Schlüssel oder Weiterleitungsadresse direkt per Chat in KV speichern |
| `/resetkey` | `<minimax\|forward>` | KV-Überschreibungen löschen und ursprüngliche Variablen wiederherstellen |
| `/keywords` | - | Liste der aktiven Marketing-Filterwörter kopierbar anzeigen |
| `/addkeywords` | `<Wort1>\n<Wort2>` | Filterwörter sicher hinzufügen, ohne bestehende Begriffe zu überschreiben |
| `/resetkeywords` | - | Filterwörter auf den Systemstandard zurücksetzen |
| `/routes` | - | Aktive Adress- und Weiterleitungsregeln einsehen |
| `/add` | `<Tag> <Präfix> [Ziel]` | Neue Weiterleitungsregel anlegen (z. B. `/add Support help user@domain.com`) |
| `/del` | `<Präfix>` | Bestehende Regel mit interaktiver Bestätigung entfernen |
| `/send` | - | **✉️ Versand-Assistent**: 5-Schritte-Versand via Resend mit Empfängervorschlägen & Anhängen |
| `/recent` | - | **📬 Posteingang**: D1-archivierte E-Mails direkt in Telegram filtern und durchsuchen |
| `/export` | - | **📦 Sicherer Export**: Gefiltertes D1-Archiv als CSV, JSON oder Markdown exportieren |
| `/whitelist` | - | **⭐ KI-Bypass-Whitelist**: Vertrauenswürdige Absender/Domains verwalten (`/addwhitelist`, `/delwhitelist`, `/clearwhitelist`, `/resetwhitelist`) |
| `/setresend` | `<re_key>` | Resend-API-Schlüssel verknüpfen oder aktualisieren (oder `/setkey resend <key>`) |
| `/help` | - | Bedienungsanleitung und Gateway-Status aufrufen |

---

## 💰 Null Kosten & Kostenlose Kontingent-Garantie

Dieses Projekt ist gezielt für den **Cloudflare Workers Free Tier** optimiert:
- **CPU-Laufzeit**: Die durchschnittliche Bearbeitungszeit pro E-Mail liegt bei ca. 0,5 ms – weit unter dem Limit von 10 ms;
- **Speichersicherheit**: Die vollständige Abwehr von Anhängen und das 5-MB-Limit verhindern eine Überschreitung des 128-MB-Speichers;
- **KV-Speicher**: Eingehende E-Mails erzeugen lediglich minimale Lesezugriffe im Cache. Der Verbrauch liegt bei unter 0,1 % des täglichen Freikontingents (100.000 Lese-, 1.000 Schreibzugriffe);
- **Sichere Kostenisolierung**: Für kostenlose Cloudflare-Konten ist keine Kreditkarte erforderlich; bei unerwarteten Lastspitzen greift eine HTTP-503-Blockade **ohne jegliches Risiko von Nachberechnungen**.

---

## ❓ Häufig Gestellte Fragen (FAQ)

<details>
<summary><b>Q: Kann ich den Bot auch ohne Weiterleitungs-E-Mail (FORWARD_TO_EMAIL) ausschließlich für Telegram nutzen?</b></summary>
Ja, absolut! Wenn <code>FORWARD_TO_EMAIL</code> nicht angegeben wird, arbeitet das Gateway automatisch im Single-Track-Modus und sendet Benachrichtigungen zuverlässig nur an Telegram.
</details>

<details>
<summary><b>Q: Warum steht auf manchen Karten „Fehlgeschlagen (Verdacht auf gefälschten Absender SPF/DKIM)“?</b></summary>
Dies ist ein routinemäßiger Sicherheitshinweis. Manche automatischen Absender oder unzureichend konfigurierte Server bestehen die SPF/DKIM-Prüfung nicht. Das Gateway warnt vor Phishing und schärft die Ratenbegrenzung für diesen Absender.
</details>

<details>
<summary><b>Q: Kann das Gateway auch ohne LLM-API-Schlüssel betrieben werden?</b></summary>
Ja! Es ist überhaupt kein Schlüssel nötig: Das Gateway läuft standardmäßig mit der vorkonfigurierten <b>Cloudflare Workers AI</b> — 100 % kostenlos und ohne API-Schlüssel. Ist das LLM einmal nicht erreichbar, erkennen die eingebaute <b>leistungsfähige Regex-Engine und die lokalen RFC-Filterregeln</b> Codes und Werbemails weiterhin kostenfrei; einen DeepSeek-/OpenAI-Schlüssel können Sie jederzeit per <code>/setup</code> hinterlegen.
</details>

<details>
<summary><b>Q: Können mehrere Domains über einen einzigen Worker verwaltet werden?</b></summary>
Ja! Im kostenlosen Cloudflare-Konto können beliebig viele Domains eingerichtet werden. Verknüpfen Sie die Catch-all-Regel jeder Domain einfach mit demselben <code>cf-mail2tg-aibot</code>-Worker. Das Gateway isoliert die eingehenden Domains automatisch.
</details>

---

## 📄 Lizenz

Dieses Projekt ist unter der [MIT License](LICENSE) lizenziert. Sie können es frei forken, modifizieren und für private oder gewerbliche Zwecke nutzen.
