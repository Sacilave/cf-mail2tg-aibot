<div align="center">

# 📬 cf-mail2tg-aibot

**Bot IA auto-hébergé de transfert d'e-mails vers Telegram, gratuit et prêt pour la production, propulsé par Cloudflare Workers & LLM**  
*Production-grade, zero-cost, self-hosted Email to Telegram AI Bot powered by Cloudflare Workers & LLM.*

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![Telegram Bot API](https://img.shields.io/badge/Telegram-Bot%20API-2CA5E0?logo=telegram&logoColor=white)](https://core.telegram.org/bots/api)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vitest](https://img.shields.io/badge/Tests-310%20Passed-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev/)
[![i18n](https://img.shields.io/badge/i18n-10%20Languages-blueviolet)](#-5--internationalisation-i18n-en-10-langues-et-changement-instantané)
[![Zero Cost](https://img.shields.io/badge/Cost-%240%2Fmo%20Free-brightgreen)](#-coût-zéro-et-garantie-de-quota-gratuit)

<p align="center">
  <a href="./README.md">English</a> •
  <a href="./README.zh-CN.md">简体中文</a> •
  <a href="./README.zh-TW.md">繁體中文</a> •
  <a href="./README.ja-JP.md">日本語</a> •
  <a href="./README.ko-KR.md">한국어</a> •
  <a href="./README.pt-BR.md">Português</a> •
  <a href="./README.ru-RU.md">Русский</a> •
  <a href="./README.es-ES.md">Español</a> •
  <b>Français</b> •
  <a href="./README.de-DE.md">Deutsch</a>
</p>

<p align="center">
  <a href="#-captures-décran">Captures</a> •
  <a href="#-démarrage-rapide-choisissez-soit-loption-a-soit-loption-b">Démarrage Rapide (A ou B)</a> •
  <a href="#-pourquoi-cf-mail2tg-aibot-matrice-comparative">Comparatif</a> •
  <a href="#️-architecture-système">Architecture</a> •
  <a href="#-fonctionnalités-clés">Fonctionnalités</a> •
  <a href="#-commandes-interactives-telegram">Commandes</a> •
  <a href="#-foire-aux-questions-faq">FAQ</a>
</p>

</div>

---

## 📖 Présentation du Projet

**`cf-mail2tg-aibot`** est une passerelle de messagerie auto-hébergée conçue pour les **Indie Hackers, les équipes internationales et les propriétaires de domaines multiples**.

En tirant parti de l'edge computing de Cloudflare Workers et du service gratuit Email Routing, la passerelle **analyse en profondeur les e-mails entrants, filtre le spam, effectue une classification sémantique par LLM et diffuse des cartes Telegram élégantes et lisibles en quelques secondes**. En parallèle, son architecture à double canal (Zero-Drop) garantit la réexpédition intégrale de l'e-mail original vers votre boîte Gmail personnelle. Dites adieu aux abonnements professionnels coûteux (6 à 18 $ par utilisateur et par mois) sur plusieurs domaines !

---

## 📸 Captures d’écran

Captures réelles d’une instance en production (adresses, codes et factures entièrement anonymisés).

### 🎛️ Panneau de contrôle, Boîte de réception et Export

| | |
| :---: | :---: |
| <img src="docs/screenshots/gateway-home.png" alt="Accueil — statut en ligne, moteur IA, rédaction rapide et boîte de réception" width="100%"><br><sub>Accueil — statut en ligne, moteur IA, rédaction rapide et boîte de réception</sub> | <img src="docs/screenshots/inbox-list.png" alt="Historique des e-mails — vue unifiée entrants/sortants avec pagination" width="100%"><br><sub>Historique des e-mails — vue unifiée entrants/sortants avec pagination</sub> |
| <img src="docs/screenshots/inbox-filter.png" alt="Filtres à 7 dimensions — période, route, expéditeur, catégorie, auth et mot-clé" width="100%"><br><sub>Filtres à 7 dimensions — période, route, expéditeur, catégorie, auth et mot-clé</sub> | <img src="docs/screenshots/export-panel.png" alt="Assistant d’export — CSV, JSON et Markdown selon vos filtres" width="100%"><br><sub>Assistant d’export — CSV, JSON et Markdown selon vos filtres</sub> |

### 📬 Notifications entrantes et actions IA 6-en-1

| | |
| :---: | :---: |
| <img src="docs/screenshots/email-verification.png" alt="Code OTP épinglé — copie en un clic + barre d’actions 6-en-1" width="100%"><br><sub>Code OTP épinglé — copie en un clic + barre d’actions 6-en-1</sub> | <img src="docs/screenshots/email-business.png" alt="Demande commerciale — routage par alias +tag et triage prioritaire" width="100%"><br><sub>Demande commerciale — routage par alias +tag et triage prioritaire</sub> |
| <img src="docs/screenshots/action-ai-summary.png" alt="Résumé IA — points clés et actions à entreprendre" width="100%"><br><sub>Résumé IA — points clés et actions à entreprendre</sub> | <img src="docs/screenshots/email-security-alert.png" alt="Alerte de sécurité — usurpation signalée par échec SPF/DKIM" width="100%"><br><sub>Alerte de sécurité — usurpation signalée par échec SPF/DKIM</sub> |

<details>
<summary><b>📂 Voir plus de scènes entrantes (Facturation, Marketing muet, Traduction IA et Anti-flood)</b></summary>

| | |
| :---: | :---: |
| <img src="docs/screenshots/email-billing.png" alt="Reçu de facturation — montant mis en avant et détail de la pièce jointe PDF" width="100%"><br><sub>Reçu de facturation — montant mis en avant et détail de la pièce jointe PDF</sub> | <img src="docs/screenshots/email-marketing-muted.png" alt="Filtrage marketing — court-circuit par mot-clé sans appel IA, livraison silencieuse" width="100%"><br><sub>Filtrage marketing — court-circuit par mot-clé sans appel IA, livraison silencieuse</sub> |
| <img src="docs/screenshots/action-ai-translate.png" alt="Traduction IA — objet bilingue et traduction naturelle" width="100%"><br><sub>Traduction IA — objet bilingue et traduction naturelle</sub> | <img src="docs/screenshots/defense-rate-limit.png" alt="Disjoncteur 0,2 ms — bloque les rafales de spam et préserve le quota IA" width="100%"><br><sub>Disjoncteur 0,2 ms — bloque les rafales de spam et préserve le quota IA</sub> |

</details>

<details>
<summary><b>✉️ Voir Rédaction guidée, Réponse en fil et Profils d’expéditeur</b></summary>

| | |
| :---: | :---: |
| <img src="docs/screenshots/compose-sender.png" alt="Étape 0 — choix de l’identité d’envoi et du nom affiché" width="100%"><br><sub>Étape 0 — choix de l’identité d’envoi et du nom affiché</sub> | <img src="docs/screenshots/compose-recipient.png" alt="Étape 1 — sélection rapide (liste blanche et contacts récents)" width="100%"><br><sub>Étape 1 — sélection rapide (liste blanche et contacts récents)</sub> |
| <img src="docs/screenshots/compose-confirm.png" alt="Validation finale — pièces jointes, bascules signature/salutation et aperçu" width="100%"><br><sub>Validation finale — pièces jointes, bascules signature/salutation et aperçu</sub> | <img src="docs/screenshots/reply-sent.png" alt="Réponse envoyée — en-têtes RFC 5322 et aperçu dépliable" width="100%"><br><sub>Réponse envoyée — en-têtes RFC 5322 et aperçu dépliable</sub> |

<p align="center">
  <img src="docs/screenshots/sender-profile.png" alt="Profil d’expéditeur — signature, salutation, Reply-To et CCI par défaut" width="49%"><br>
  <sub>Profil d’expéditeur — signature, salutation, Reply-To et CCI par défaut</sub>
</p>

</details>

<details>
<summary><b>⚙️ Voir Moteur IA, Garde-fous et Règles de routage</b></summary>

| | |
| :---: | :---: |
| <img src="docs/screenshots/settings-more.png" alt="Plus de paramètres — IA, transfert, langue, export et assistant" width="100%"><br><sub>Plus de paramètres — IA, transfert, langue, export et assistant</sub> | <img src="docs/screenshots/ai-providers.png" alt="8 fournisseurs IA — Workers AI gratuit, DeepSeek, Groq, OpenAI, Gemini, Claude, OpenRouter et MiniMax" width="100%"><br><sub>8 fournisseurs IA — Workers AI gratuit, DeepSeek, Groq, OpenAI, Gemini, Claude, OpenRouter et MiniMax</sub> |
| <img src="docs/screenshots/ai-limits.png" alt="Garde-fous IA — délai max, taille de contexte et jetons de sortie" width="100%"><br><sub>Garde-fous IA — délai max, taille de contexte et jetons de sortie</sub> | <img src="docs/screenshots/routes-rules.png" alt="Routes par préfixe — étiquetage auto et profils d’expéditeur dédiés" width="100%"><br><sub>Routes par préfixe — étiquetage auto et profils d’expéditeur dédiés</sub> |

</details>

---

## 🚀 Démarrage Rapide (Choisissez SOIT l'Option A, SOIT l'Option B)

> 📌 **【IMPORTANT : CHOISISSEZ UNE SEULE OPTION】** : Vous ne devez suivre **QUE L'UNE des deux méthodes suivantes**. Ne réalisez **PAS** les deux !
> - **🟢 Option A (Fortement recommandée / Pour débutants)** : **Déploiement Web en 1 clic** — Aucun besoin d'installer Node.js/Git, aucune commande terminal, en 3 étapes directement dans le navigateur (~2 min) ;
> - **🔵 Option B (Pour développeurs)** : **Déploiement CLI local** — Requiert Node.js 22+ et le terminal, adapté au développement et au débogage local.

> - **🤖 Option C (Guide interactif par IA)** : **Copiez le prompt ci-dessous dans votre IA locale** (Antigravity, Cursor, Claude Code, ChatGPT) et laissez-la vous guider étape par étape dans un langage simple.
---

### 🟢 Option A : Déploiement Rapide en 1 Clic en 2 Minutes (Recommandé / Zéro CLI)

> **💡 Conçu pour les Débutants et Non-Développeurs** : Aucun besoin d'installer Node.js, Git ou d'utiliser le terminal. Déployez votre propre passerelle e-mail vers Telegram directement depuis votre navigateur en 3 étapes simples !

<p align="center">
  <a href="https://deploy.workers.cloudflare.com/?url=https://github.com/Sacilave/cf-mail2tg-aibot">
    <img src="https://deploy.workers.cloudflare.com/button" alt="Deploy to Cloudflare Workers" />
  </a>
</p>

#### Étape 1 : Obtenir les identifiants Telegram (1 min)
1. Ouvrez [@BotFather](https://t.me/BotFather) sur Telegram, envoyez `/newbot`, nommez votre bot et copiez le **`HTTP API Token`** (`TELEGRAM_BOT_TOKEN`) ;
2. Ouvrez [@userinfobot](https://t.me/userinfobot) pour récupérer votre identifiant numérique (`TELEGRAM_ADMIN_CHAT_ID` — garantit que vous êtes le seul administrateur) ;
3. Préparez un **`TELEGRAM_WEBHOOK_SECRET`** (protège votre Worker contre les requêtes non autorisées) — choisissez un mot de passe alphanumérique de 16+ caractères (ex. `MyMailBot2026Secret`) ou copiez la commande ci-dessous :
   - **Windows PowerShell** :
     ```powershell
     $b = New-Object byte[] 32; [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b); ([BitConverter]::ToString($b) -replace '-','').ToLower()
     ```
   - **macOS / Linux / Git Bash** : `openssl rand -hex 32`

#### Étape 2 : Déploiement web en un clic via Cloudflare (30 s)
1. Cliquez sur le bouton **`[Deploy to Cloudflare Workers]`** ci-dessus (ou [ouvrez le déploiement web direct](https://deploy.workers.cloudflare.com/?url=https://github.com/Sacilave/cf-mail2tg-aibot)) ;
2. Connectez-vous à votre compte Cloudflare et autorisez l'accès à GitHub ;
3. Cloudflare crée automatiquement les espaces KV (`MAIL_ROUTES_KV`) et D1 (`cf-mail2tg-db`) ainsi que les variables par défaut. Saisissez les 3 identifiants de l'Étape 1 :
   - `TELEGRAM_BOT_TOKEN` : Le jeton de votre bot
   - `TELEGRAM_ADMIN_CHAT_ID` : Votre identifiant numérique de chat
   - `TELEGRAM_WEBHOOK_SECRET` : Le mot de passe choisi à l'Étape 1
4. Cliquez sur **Save and Deploy**. En ~10 secondes, votre Worker est en ligne ! Notez l'adresse URL attribuée (ex. `https://cf-mail2tg-aibot.xxx.workers.dev`).

#### Étape 3 : Router les e-mails vers le Worker (30 s)
1. Dans le tableau de bord Cloudflare, accédez à votre domaine ➔ **Email** ➔ **Email Routing** ;
2. Si ce n'est pas déjà fait, activez le routage d'e-mails en un clic (les enregistrements DNS MX requis sont ajoutés automatiquement) ;
3. Allez dans l'onglet **Routing rules** ➔ cliquez sur **Add rule** (ou configurez la règle Catch-all) :
   - **Type** : Sélectionnez **Catch-all rule** ;
   - **Action** : Sélectionnez **Send to Worker** ;
   - **Destination** : Choisissez **`cf-mail2tg-aibot`** et enregistrez ;
4. **Activation et test** :
   - Ouvrez une fois dans votre navigateur `https://<VOTRE_URL_WORKER>/setup-webhook?secret=<VOTRE_MOT_DE_PASSE>` (`{"ok":true}` confirme l'activation) ;
   - Sur Telegram, envoyez `/start` ou `/setup` à votre bot pour finaliser l'adresse de secours et le moteur IA directement depuis votre téléphone !
   - *(Optionnel)* Pour activer `/recent` et `/export`, ouvrez `cf-mail2tg-db` dans le tableau de bord D1 ➔ **Console** et exécutez [`migrations/0001_create_emails.sql`](migrations/0001_create_emails.sql) une fois.

---

### 🔵 Option B : Déploiement CLI en Ligne de Commande (Pour développeurs)

**Prérequis :**
- Un compte Cloudflare gratuit et un domaine ajouté à Cloudflare (le routage e-mail s’active par domaine ; l’Étape 3 l’activera pour le vôtre).
- Node.js 22 ou ultérieur et Git installés sur votre ordinateur (la première commande wrangler de l’Étape 3 ouvrira un navigateur pour vous connecter à Cloudflare).

### 1. Obtenir les Identifiants Telegram
- Contactez [@BotFather](https://t.me/BotFather) ➔ `/newbot` ➔ copiez le `TELEGRAM_BOT_TOKEN`.
- Contactez [@userinfobot](https://t.me/userinfobot) ➔ copiez votre identifiant numérique sous `TELEGRAM_ADMIN_CHAT_ID`.
- Générez `TELEGRAM_WEBHOOK_SECRET` (fortement recommandé) :
  - **Windows PowerShell** :
    ```powershell
    $b = New-Object byte[] 32; [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b); ([BitConverter]::ToString($b) -replace '-','').ToLower()
    ```
  - **macOS / Linux / Git Bash** : `openssl rand -hex 32`

### 2. Valider l'Adresse de Destination Cloudflare
- Dans Cloudflare Dashboard : **Email** ➔ **Email Routing** ➔ **Destination addresses** ➔ Ajoutez et validez votre e-mail personnel (ex. `you@gmail.com`).

### 3. Déploiement et Activation
```bash
# Cloner le dépôt et installer les dépendances
git clone https://github.com/Sacilave/cf-mail2tg-aibot.git && cd cf-mail2tg-aibot
npm install

# Créer l'espace KV et reporter l'ID dans wrangler.jsonc (kv_namespaces[0].id)
npx wrangler kv namespace create MAIL_ROUTES_KV

# (Optionnel) Créez la base D1 pour l'archive, /recent, /export et les pièces jointes multiples
# Collez le database_id retourné dans wrangler.jsonc (d1_databases[0].database_id)
npx wrangler d1 create cf-mail2tg-db
npx wrangler d1 migrations apply DB --remote

# Configurer les identifiants requis
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_ADMIN_CHAT_ID
npx wrangler secret put TELEGRAM_WEBHOOK_SECRET  # Recommandé (la valeur de l’Étape 1)

# Déployer sur le réseau Cloudflare
npm run deploy
```

- **Activer le Webhook** : Ouvrez dans votre navigateur `https://<votre-worker>.<sous-domaine>.workers.dev/setup-webhook?secret=<VOTRE_SECRET>` (affiche `{"ok":true}` ; `<VOTRE_SECRET>` doit être exactement le `TELEGRAM_WEBHOOK_SECRET` de l’Étape 1, et l’URL du Worker figure dans la sortie de `npm run deploy`).
- **Routage des E-mails** : Dans Cloudflare Dashboard, sélectionnez votre domaine ➔ **Email** ➔ **Email Routing** ➔ activez-le (les enregistrements MX requis sont ajoutés automatiquement) ➔ **Routing rules** ➔ Ajoutez une règle Catch-all : **Send to Worker** ➔ Sélectionnez `cf-mail2tg-aibot`.
- **Finaliser sur Mobile** : Envoyez `/setup` au bot sur Telegram pour relier votre boîte de secours (celle validée à l’Étape 2) et votre clé LLM en 1 minute, sans réouvrir le terminal !

#### 🤖 En option : Déploiement Continu (Vibe Coding / GitHub Actions)
Si vous forkez ce dépôt pour un développement personnalisé (vibe coding) et souhaitez que les commits sur `main` se déploient automatiquement sur Cloudflare :
1. Renommez [`.github/workflows/deploy.yml.example`](.github/workflows/deploy.yml.example) en `.github/workflows/deploy.yml`.
2. Dans votre dépôt GitHub : **Settings** ➔ **Secrets and variables** ➔ **Actions** ➔ Ajoutez le secret `CLOUDFLARE_API_TOKEN` (pour l’obtenir : Cloudflare Dashboard ➔ My Profile ➔ API Tokens ➔ créez un jeton avec le modèle « Edit Cloudflare Workers »).
3. C'est prêt ! Chaque push sur `main` exécutera les tests et déploiera automatiquement sur Cloudflare Workers.
*(Remarque : en tant que modèle public, le déploiement automatique est désactivé par défaut pour éviter les échecs CI avant la configuration du secret.)*

---
### 🤖 Option C : Configuration guidée étape par étape par IA (Prompt à copier)

Vous préférez qu’un assistant IA vous accompagne pas à pas ? Copiez simplement ce prompt dans votre outil d’IA :

```text
Tu es mon mentor interactif et patient pour installer « cf-mail2tg-aibot » (bot gratuit E-mail vers Telegram avec IA sur Cloudflare Workers : https://github.com/Sacilave/cf-mail2tg-aibot).

[RÈGLES STRICTES]
1. **LANGUE 100 % FIXE** : Réponds **exclusivement en français** clair et naturel. Ne bascule jamais en anglais.
2. **UNE MICRO-ÉTAPE À LA FOIS** : Donne UNE seule petite action par message avec 1 phrase expliquant pourquoi, puis attends mon « fait » ou mon erreur.
3. **CHOIX NUMÉROTÉS** : Propose des options numérotées (« Réponds 1, 2 ou 3 ») pour répondre en un chiffre.
4. **MOTS SIMPLES** : Vulgarise chaque terme (Webhook = « l’adresse de sonnette pour que Telegram prévienne ton bot » ; Catch-all = « capte toutes les adresses @tondomaine »).
5. **SÉCURITÉ** : Ne jamais exposer de vrais jetons ni les committer dans Git (en CLI locale : `.dev.vars` ou `npx wrangler secret put` uniquement).

[PARCOURS EN 6 PHASES]
- Phase 1 : Vérifier compte Cloudflare (avec domaine) + Telegram, et choisir A) Déploiement Web en 1 clic (~2 min) ou B) CLI locale (Node.js 22+ & Git).
- Phase 2 : Obtenir `TELEGRAM_BOT_TOKEN` (@BotFather), `TELEGRAM_ADMIN_CHAT_ID` (@userinfobot) et `TELEGRAM_WEBHOOK_SECRET`.
- Phase 3 : Web via `https://deploy.workers.cloudflare.com/?url=https://github.com/Sacilave/cf-mail2tg-aibot` ou CLI avec KV/D1, `migrations/0001_create_emails.sql` & `0002_attachment_stage.sql`, puis `npx wrangler deploy`.
- Phase 4 : Cloudflare Dashboard ➔ Domaine ➔ Email ➔ Email Routing ➔ Catch-all vers « Send to Worker » ➔ `cf-mail2tg-aibot`.
- Phase 5 : Ouvrir `https://<WORKER_URL>/setup-webhook?secret=<SECRET>` (`{"ok":true}`) puis envoyer `/start` et `/setup` au bot.
- Phase 6 (Optionnel) : Sauvegarde Gmail, archive/export D1 (`/recent`, `/export`), clé Resend (`/setkey resend ...`), choix du modèle IA.

[DÉPANNAGE INTÉGRÉ]
- Erreur `401` : vérifier `TELEGRAM_WEBHOOK_SECRET`.
- Pas de réponse à `/start` : vérifier `TELEGRAM_ADMIN_CHAT_ID` et `{"ok":true}`.
- Aucun e-mail reçu : vérifier que Catch-all est actif vers `cf-mail2tg-aibot`.

Salue-moi en français et commence par la Phase 1 !
```

---
## ⚡ Pourquoi cf-mail2tg-aibot ? (Matrice Comparative)

| Critère | Scripts open source basiques | Messagerie d'entreprise (Google / Feishu) | **cf-mail2tg-aibot (Ce projet)** |
| :--- | :--- | :--- | :--- |
| **Coût Mensuel** | Gratuit | 6 $ ~ 18 $ / utilisateur / mois (très cher avec plusieurs domaines) | **0 $ (Fonctionne en continu sur le quota gratuit de Cloudflare)** |
| **Garantie Anti-Perte**| ❌ Perte d'e-mails en cas de coupure de l'API Telegram | ✅ Réception normale | **✅ Double canal Zero-Drop (Redirection inconditionnelle vers Gmail)** |
| **Défense Anti-Pièces Jointes** | ❌ Dépassement fréquent de la limite de 128 Mo de mémoire du Worker | Extensions de stockage payantes requises | **✅ Plafond strict de 5 Mo + Armure anti-fichiers SMTP 550** |
| **Protection Anti-Bombardement**| ❌ Vulnérable aux attaques de spam entraînant un ban TG 429 | Nécessite des règles WAF d'entreprise complexes | **✅ Sortie rapide en 0,2 ms via fenêtre glissante (économie de 98 % CPU)** |
| **Tri Intelligent des E-mails** | ❌ Aucun, notifications incessantes pour tout le spam | Règles élémentaires avec faux positifs réguliers | **✅ Tri sémantique LLM en 6 catégories + push silencieux pour le marketing** |
| **Extraction de Code** | ❌ Recherche et copie manuelles dans de longs textes | ❌ Pas d'extraction intégrée | **✅ Bloc `<code>` épinglé en haut, copie en 1 clic sur mobile** |
| **Gestion & Exploitation** | ❌ Recompilation et redéploiement à chaque modification | Configuration manuelle sur console web | **✅ Réponse directe aux messages sur Telegram pour rechargement à chaud** |

---

## 🏗️ Architecture Système

```mermaid
flowchart TD
    A["📨 E-mails entrants\n(Envoyés à vos domaines personnalisés)"] --> B["☁️ Cloudflare Email Routing"]
    B --> C["🛡️ Défense 1 : Contrôle de taille stricte\n(> 5 Mo rejet immédiat SMTP 552)"]
    
    C -->|Valide| D["⚡ Défense 2 : Limitation de débit ultra-rapide\n(Sortie en 0,2 ms contre les vagues de spam)"]
    
    D -->|Valide| E["📦 Analyse PostalMime\n& Défense 3 : Armure anti-pièces jointes (SMTP 550)"]
    
    E --> F{"Réduction du bruit à 3 niveaux et analyse IA"}
    F -->|Niveau 1| G["En-tête RFC 8058 List-Unsubscribe (0 ms · Sans token)"]
    F -->|Niveau 2| H["Mots-clés locaux & KV (0 ms · Sans token)"]
    F -->|Niveau 3| I["Analyse sémantique LLM (MiniMax / Compatible)"]
    
    G --> J["🏷️ Tri d'intention : Vérification / Marketing / Alerte / Facture / Affaires / Notification"]
    H --> J
    I --> J

    J --> K["🚀 Dispatcher à double canal"]
    K -->|Canal Principal| L["📥 Redirection native Cloudflare vers alias Gmail\n(Garantie Zéro Perte)"]
    K -->|Canal Instantané| M["📱 Notification sous forme de carte Telegram\n(Code copiable en 1 clic / Silencieux pour la publicité)"]
```

---

## 🌟 Fonctionnalités Clés

### 1. 🔄 Pipeline à Double Canal « Zero-Drop » (Zéro Perte)
- **Canal de Secours** : Dès l'arrivée du message dans le Worker, le moteur natif de Cloudflare le transfère vers votre boîte de réception de secours. Compatible avec les alias Gmail par profil de service (ex. : `votrenom+support@gmail.com`). Même en cas d'indisponibilité de Telegram, **aucun e-mail n'est jamais égaré**.
- **Canal de Notification** : Nettoyage en profondeur des balises HTML, conversion des encodages Quoted-Printable et génération d'une carte Telegram claire et élégante.
- **Mode Canal Unique** : Si aucune adresse e-mail de secours n'est configurée, la passerelle fonctionne sans erreur en mode exclusif de notifications Telegram.

### 2. 🤖 Classification Sémantique LLM & Extraction de Code en 1 Clic
- **6 Catégories d'Intention Standardisées** : `🔐 Vérification`, `📢 Marketing`, `🚨 Alerte de Sécurité`, `💰 Facturation`, `💬 Affaires`, `🔔 Notification`.
- **Copie en 1 Clic** : Combinaison d'expressions régulières et de l'IA pour extraire les codes de validation dans un bloc `<code>` visible en haut de carte : **un simple clic sur mobile suffit pour copier**.
- **Mode Silencieux pour le Marketing** : Les publicités et e-mails de démarchage SaaS sont transmis avec le paramètre `disable_notification: true` pour une **réception silencieuse (sans sonnerie ni vibration)**, préservant votre sérénité.
- **Disjoncteur de Tolérance aux Pannes** : Si votre quota d'API LLM expire ou met trop de temps à répondre, le système conserve l'alerte sonore avec la mention `⚠️ LLM API Offline (Alert Sound Preserved)`, vous assurant de ne manquer aucun message prioritaire.

### 3. 🛡️ Défense en Profondeur Edge Armor en 4 Niveaux
- **Politique Zéro Pièce Jointe (Zero-Attachment Policy)** : Rejet direct à la périphérie des e-mails contenant des fichiers binaires via le code SMTP 550, protégeant l'espace Gmail et évitant tout logiciel malveillant.
- **Plafond de Taille Réseau (Size Cap)** : Les e-mails excédant 5 Mo sont immédiatement rejetés avec SMTP 552, évitant les crashs OOM et les dépassements de CPU.
- **Limitation de Débit Pré-Analyse** : Vérification de la fenêtre glissante de l'expéditeur avant même l'extraction du message ; les spams limités sont évacués en **0,2 ms**, économisant 98 % des cycles CPU.
- **Disjoncteur Telegram 429** : Mise en pause automatique de 30 secondes en cas de dépassement de débit côté API Telegram pour prévenir l'accumulation de requêtes.

### 4. 🎛️ Panneau de Contrôle Interactif et Clés Directement sur Telegram
- **Assistant d'Installation (`/setup`)** : Parcours guidé interactif en 1 minute adapté aux smartphones pour lier votre boîte de transfert et vos identifiants d'API (avec prise en charge de `skip` et `/cancel`).
- **Consultation de l'État (`/status` ou `/config`)** : Aperçu global de la passerelle avec **masquage sécurisé des clés d'accès** (ex. : `min***a8f9`).
- **Mise à Jour à Chaud (`/setkey`)** : Envoyez `/setkey minimax <Clé>` ou `/setkey forward <Email>` en message privé pour enregistrer et appliquer immédiatement les changements dans Cloudflare KV sans toucher au terminal.
- **Réinitialisation Dynamique (`/resetkey`)** : Supprimez les surcharges dans KV pour revenir instantanément aux variables d'environnement d'origine.
- **Gestion des Mots-Clés (`/keywords`)** : Affichez l'intégralité des filtres anti-spam dans un bloc prêt à être copié sur téléphone.
- **Modification par Réponse Directe** : Répondez (Reply) directement au message de mots-clés du bot pour charger la liste mise à jour dans Cloudflare KV.
- **Règles de Routage (`/routes`, `/add`, `/del`)** : Consultez et configurez facilement vos profils d'adresses avec validation par boutons interactifs.

### 5. 🌐 Internationalisation (i18n) en 10 Langues et Changement Instantané
- **10 Langues Prises en Charge** : 🇨🇳 Chinois Simplifié (`zh-CN`), 🇺🇸 Anglais (`en-US`), 🇭🇰 Chinois Traditionnel (`zh-TW`), 🇯🇵 Japonais (`ja-JP`), 🇰🇷 Coréen (`ko-KR`), 🇧🇷 Portugais (`pt-BR`), 🇷🇺 Russe (`ru-RU`), 🇪🇸 Espagnol (`es-ES`), 🇫🇷 Français (`fr-FR`), 🇩🇪 Allemand (`de-DE`).
- **Localisation Complète** : Cartes de notification, cartes d'alerte, assistants, tableaux de bord et commandes du menu Telegram entièrement traduits.
- **Changement Immédiat (`/lang`)** : Affichez un menu tactile 5x2 avec indicateur `✓` de la langue active, ou fournissez un code directement (ex. : `/lang ko`, `/lang pt`, `/lang fr`).
- **Résolution en 4 Étapes** : `Configuration dynamique Cloudflare KV` > `Variable d'environnement (DEFAULT_LANGUAGE)` > `Langue du client Telegram` > `Valeur par défaut (zh-CN)`.
- **Performances Submilliseconde** : Arbres de dictionnaires TypeScript typés statiquement pour un temps de réponse < 0,1 ms sans consommation mémoire superflue.
### 7. 📤 Assistant d'Envoi d'E-mails & Réponses Groupées RFC 5322 (via Resend)
- **Assistant d'Envoi en 5 Étapes (`/send`)** : Parcours interactif guidé dans Telegram (sélection de l'identité d'expéditeur, saisie du destinataire, objet, corps avec limite de 100 Ko et carte de confirmation) expédié via l'API REST de Resend ;
- **Respect des Fils de Discussion RFC 5322 / RFC 2822** : Le bouton `[ ↩️ Répondre ]` amorce une réponse contextuelle en injectant les en-têtes `In-Reply-To` et `References` et en normalisant `Re: ` pour un regroupement natif dans Gmail, Apple Mail, etc. ;
- **Protection contre l'Injection CRLF** : Nettoyage strict via `cleanHeaderValue()` éliminant les sauts de ligne `\r\n` et caractères de contrôle pour bloquer toute injection SMTP/MIME ;
- **Configuration Dynamique de Clé** : Envoyez `/setkey resend re_xxxxxx` dans Telegram pour lier votre clé API Resend sans redéploiement.

### 8. ⭐ Liste Blanche sans Consommation d'IA & Sélection Rapide
- **Contournement IA avec 0 Jeton (`/whitelist`)** : Les expéditeurs ou domaines (`@entreprise.com`) sur liste blanche contournent l'analyse par IA – **0 jeton consommé et aucun faux positif de spam** ;
- **Boutons Dynamiques de Destinataires** : L'étape 1 de `/send` génère des boutons tactiles combinant votre liste blanche, vos 2 derniers expéditeurs entrants et vos 2 derniers destinataires sortants.

### 9. 🎛️ Console de 5 Actions Rapides sous Chaque Notification
Chaque notification d'e-mail dans Telegram intègre 5 boutons interactifs :
- **`[ ↩️ Répondre ]`** : Active la session interactive de réponse ;
- **`[ 🤖 Résumé IA ]`** : Synthèse pragmatique style Humanizer (objectif, montants, échéances, actions), adaptée à la langue de l'utilisateur et mise en cache KV (0 jeton dès le second clic) ;
- **`[ 🌐 Traduction IA ]`** : Traduction naturelle et fluide du texte intégral avec protection contre les dépassements de taille ;
- **`[ 📋 Copier le corps ]`** : Envoie un bloc `<pre><code>` pour copier l'intégralité du texte en un seul clic sur mobile ;
- **`[ 📖 Voir l'e-mail complet ]`** : Envoie un lecteur HTML hors ligne isolé en sandbox directement dans Telegram (avec images intégrées et pièces jointes), dépassant la limite de 4 096 caractères sans exposition publique (`GET /view/:replyId` désactivé définitivement avec `403 Forbidden`).

### 10. 🗄️ Archive Persistante D1, Boîte `/recent` et Export `/export`
- **Archive Partitionnée D1 (`src/db.ts`)** : Enregistre les e-mails entrants et sortants dans Cloudflare D1 (`cf_mail2tg_emails`) avec pagination par curseur et isolation `DB_PARTITION` ;
- **Explorateur de Boîte (`/recent`)** : Filtrez et recherchez vos e-mails archivés dans Telegram par période, route, expéditeur/domaine, catégorie IA, authentification et mot-clé ;
- **Export Sécurisé Multiformat (`/export`)** : Exportez en **CSV**, **JSON** ou **Markdown** avec protection contre l'injection de formules CSV, isolation Markdown et verrous KV. Inclut `scripts/import-mbox.ts` pour l'import `.mbox` Gmail Takeout.

### 11. 📎 Pièces Jointes Bidirectionnelles, Profils d'Expéditeur et Limites IA
- **Pièces Jointes Entrantes et Sortantes** : Avec `BLOCK_ALL_ATTACHMENTS=false`, les photos reçues deviennent des albums Telegram et les fichiers des documents (`FORWARD_ATTACHMENTS_TO_TG=true`). `/send` et les réponses gèrent plusieurs pièces jointes via D1 (`ALLOW_OUTBOUND_ATTACHMENTS=true`) avec liste blanche d'extensions et vérification des magic numbers ;
- **Profils d'Expéditeur et Signatures** : Configurez dans `/settings` nom d'affichage RFC 5322, salutation, signature, pied de page, `Reply-To` et `BCC` par défaut, activables en un clic avant l'envoi ;
- **Limites IA et Clavier Rapide** : Ajustez `AI_TIMEOUT_MS`, `AI_MAX_CONTEXT_CHARS` et `AI_MAX_OUTPUT_TOKENS` via le menu et utilisez le Reply Keyboard persistant pour `/send`, `/recent`, `/status`, `/routes` et `/settings`.

---

## 📱 Commandes Interactives Telegram

Appuyez sur le bouton **[Menu]** en bas à gauche de la conversation Telegram ou envoyez l'une des commandes suivantes :

| Commande | Paramètres | Description |
| :--- | :--- | :--- |
| `/lang` | `[code]` | Changer la langue d'affichage via le clavier interactif 5x2 ou en paramètre direct (ex. `/lang ko`, `/lang pt`, `/lang fr`) |
| `/setup` | - | Lancer l'assistant interactif de configuration pas-à-pas en 1 minute |
| `/cancel` | - | Quitter l'assistant ou la session active et réinitialiser l'état |
| `/status` | - | **📊 État du Système** : Consulter l'état de la passerelle et les identifiants masqués (alias `/config`) |
| `/settings` | - | **⚙️ Panneau de Paramètres** : Grille 2x4 pour gérer toutes les configurations (alias `/menu`) |
| `/setkey` | `<minimax\|forward> <valeur>` | Mettre à jour une clé d'API ou l'e-mail de secours avec sauvegarde directe en KV |
| `/resetkey` | `<minimax\|forward>` | Effacer les surcharges KV et rétablir les valeurs par défaut des variables |
| `/keywords` | - | Afficher la liste complète des mots-clés de filtrage prêts à être copiés |
| `/addkeywords` | `<mot1>\n<mot2>` | Ajouter des mots-clés de filtrage sans écraser la liste existante |
| `/resetkeywords` | - | Rétablir la liste standard des mots-clés d'origine |
| `/routes` | - | Afficher les règles de routage d'adresses et les profils actifs |
| `/add` | `<étiquette> <préfixe> [dest]` | Ajouter une règle de routage (ex. `/add Support help user@domain.com`) |
| `/del` | `<préfixe>` | Supprimer une règle avec confirmation interactive |
| `/send` | - | **✉️ Assistant d'Envoi** : Envoi en 5 étapes via Resend avec destinataires suggérés et pièces jointes |
| `/recent` | - | **📬 Boîte de Réception** : Parcourez, filtrez et recherchez les archives D1 dans Telegram |
| `/export` | - | **📦 Export Sécurisé** : Exportez les archives D1 filtrées en CSV, JSON ou Markdown |
| `/whitelist` | - | **⭐ Liste Blanche (Sans IA)** : Gérez expéditeurs/domaines fiables (`/addwhitelist`, `/delwhitelist`, `/clearwhitelist`, `/resetwhitelist`) |
| `/setresend` | `<re_key>` | Associer ou mettre à jour la clé API Resend (ou `/setkey resend <key>`) |
| `/help` | - | Afficher le manuel d'utilisation et l'état des services |

---

## 💰 Coût Zéro et Garantie de Quota Gratuit

Ce projet est spécialement conçu pour l'offre **Cloudflare Workers Free Tier** :
- **Temps de calcul CPU** : Le traitement moyen par e-mail prend environ 0,5 ms, très inférieur à la limite de 10 ms offerte ;
- **Contrôle de la Mémoire** : La politique zéro pièce jointe et le plafond de 5 Mo évitent tout débordement des 128 Mo de mémoire vive ;
- **Stockage KV** : Les réceptions quotidiennes exploitent un cache ultra-léger en lecture. L'ensemble consomme moins de 0,1 % du quota gratuit (100 000 lectures et 1 000 écritures par jour) ;
- **Protection Contre la Facturation** : Les comptes gratuits Cloudflare n'exigent aucune carte bancaire ; tout pic anormal est simplement rejeté avec une erreur HTTP 503, **garantissant l'absence totale de facturation inattendue**.

---

## ❓ Foire Aux Questions (FAQ)

<details>
<summary><b>Q : Puis-je utiliser ce bot uniquement pour Telegram sans adresse de secours (FORWARD_TO_EMAIL) ?</b></summary>
Tout à fait ! Lorsque <code>FORWARD_TO_EMAIL</code> est omis, la passerelle passe en mode canal unique et envoie les cartes de notification directement à Telegram sans aucune erreur.
</details>

<details>
<summary><b>Q : Pourquoi certaines cartes affichent-elles « Échec (Origine possiblement falsifiée SPF/DKIM) » ?</b></summary>
Il s'agit d'un message d'alerte de sécurité normal. Certains serveurs d'envoi automatisés ou mal configurés ne valident pas les enregistrements SPF/DKIM. Le bot signale le risque de phishing et applique une limitation de débit plus stricte à cet expéditeur.
</details>

<details>
<summary><b>Q : Est-il possible d'utiliser le bot sans clé d'API LLM ?</b></summary>
Oui ! Aucune clé n’est nécessaire : la passerelle utilise par défaut <b>Cloudflare Workers AI</b> préconfiguré — 100 % gratuit et sans clé d’API. Si le LLM est momentanément injoignable, le <b>moteur d'expressions régulières et la base locale de règles RFC</b> continuent de détecter codes de validation et e-mails marketing sans frais, et vous pouvez lier une clé DeepSeek / OpenAI à tout moment via <code>/setup</code>.
</details>

<details>
<summary><b>Q : Puis-je utiliser un seul Worker pour plusieurs domaines personnalisés ?</b></summary>
Oui ! L'offre gratuite de Cloudflare vous permet d'ajouter plusieurs domaines. Faites pointer la règle Catch-all de chaque domaine vers le même Worker <code>cf-mail2tg-aibot</code> ; la passerelle différenciera chaque domaine automatiquement.
</details>

---

## 📄 Licence

Ce projet est publié sous licence [MIT License](LICENSE). Vous êtes libre de le dupliquer (fork), de le modifier et de l'utiliser pour vos besoins personnels ou professionnels.
