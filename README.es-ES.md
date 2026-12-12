<div align="center">

# 📬 cf-mail2tg-aibot

**Bot de IA para reenvío de correo a Telegram de nivel de producción, coste cero y autoalojado sobre Cloudflare Workers & LLM**  
*Production-grade, zero-cost, self-hosted Email to Telegram AI Bot powered by Cloudflare Workers & LLM.*

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![Telegram Bot API](https://img.shields.io/badge/Telegram-Bot%20API-2CA5E0?logo=telegram&logoColor=white)](https://core.telegram.org/bots/api)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vitest](https://img.shields.io/badge/Tests-310%20Passed-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev/)
[![i18n](https://img.shields.io/badge/i18n-10%20Languages-blueviolet)](#-5--internacionalización-i18n-en-10-idiomas-y-cambio-inmediato)
[![Zero Cost](https://img.shields.io/badge/Cost-%240%2Fmo%20Free-brightgreen)](#-coste-cero-y-garantía-de-cuota-gratuita)

<p align="center">
  <a href="./README.md">English</a> •
  <a href="./README.zh-CN.md">简体中文</a> •
  <a href="./README.zh-TW.md">繁體中文</a> •
  <a href="./README.ja-JP.md">日本語</a> •
  <a href="./README.ko-KR.md">한국어</a> •
  <a href="./README.pt-BR.md">Português</a> •
  <a href="./README.ru-RU.md">Русский</a> •
  <b>Español</b> •
  <a href="./README.fr-FR.md">Français</a> •
  <a href="./README.de-DE.md">Deutsch</a>
</p>

<p align="center">
  <a href="#-capturas-de-pantalla">Capturas</a> •
  <a href="#-inicio-rápido-elige-la-opción-a-o-la-opción-b">Inicio Rápido (Opción A o B)</a> •
  <a href="#-por-qué-elegir-cf-mail2tg-aibot-matriz-comparativa">Comparativa</a> •
  <a href="#️-arquitectura-del-sistema">Arquitectura</a> •
  <a href="#-características-principales">Características</a> •
  <a href="#-comandos-interactivos-de-telegram">Comandos</a> •
  <a href="#-preguntas-frecuentes-faq">FAQ</a>
</p>

</div>

---

## 📖 Visión General del Proyecto

**`cf-mail2tg-aibot`** es una pasarela de correo electrónico autoalojada concebida especialmente para **Indie Hackers, equipos internacionales y administradores de múltiples dominios**.

Aprovechando el edge computing de Cloudflare Workers y el servicio gratuito Email Routing, **analiza en profundidad los correos entrantes, filtra el spam, clasifica su intención semántica con LLM y entrega tarjetas elegantes y enriquecidas a Telegram en cuestión de segundos**. Al mismo tiempo, su arquitectura de doble vía (Zero-Drop) reenvía el correo original intacto a tu buzón personal de respaldo (por ejemplo, alias de Gmail). Olvídate de pagar caras suscripciones de correo corporativo ($6–$18 por usuario al mes) en múltiples dominios.

---

## 📸 Capturas de pantalla

Capturas reales de una instancia en funcionamiento (direcciones, códigos y facturas reemplazados por datos ficticios).

### 🎛️ Panel de control, Bandeja de entrada y Exportación

| | |
| :---: | :---: |
| <img src="docs/screenshots/gateway-home.png" alt="Inicio del gateway — estado, motor de IA, redacción rápida y bandeja" width="100%"><br><sub>Inicio del gateway — estado, motor de IA, redacción rápida y bandeja</sub> | <img src="docs/screenshots/inbox-list.png" alt="Historial de correos — vista unificada de entrada/salida con paginación" width="100%"><br><sub>Historial de correos — vista unificada de entrada/salida con paginación</sub> |
| <img src="docs/screenshots/inbox-filter.png" alt="Filtros en 7 dimensiones — tiempo, ruta, remitente, intención, SPF/DKIM y palabra clave" width="100%"><br><sub>Filtros en 7 dimensiones — tiempo, ruta, remitente, intención, SPF/DKIM y palabra clave</sub> | <img src="docs/screenshots/export-panel.png" alt="Asistente de exportación — CSV, JSON y Markdown con alcance filtrable" width="100%"><br><sub>Asistente de exportación — CSV, JSON y Markdown con alcance filtrable</sub> |

### 📬 Notificaciones entrantes y acciones de IA 6 en 1

| | |
| :---: | :---: |
| <img src="docs/screenshots/email-verification.png" alt="Código OTP fijado — copia en un toque + barra de 6 acciones" width="100%"><br><sub>Código OTP fijado — copia en un toque + barra de 6 acciones</sub> | <img src="docs/screenshots/email-business.png" alt="Consulta comercial — enrutamiento por alias +tag y triaje prioritario" width="100%"><br><sub>Consulta comercial — enrutamiento por alias +tag y triaje prioritario</sub> |
| <img src="docs/screenshots/action-ai-summary.png" alt="Resumen con IA — puntos clave y tareas de alta densidad" width="100%"><br><sub>Resumen con IA — puntos clave y tareas de alta densidad</sub> | <img src="docs/screenshots/email-security-alert.png" alt="Alerta de seguridad — suplantación detectada por fallo de SPF/DKIM" width="100%"><br><sub>Alerta de seguridad — suplantación detectada por fallo de SPF/DKIM</sub> |

<details>
<summary><b>📂 Ver más escenas entrantes (Facturación, Marketing silenciado, Traducción IA y Anti-flood)</b></summary>

| | |
| :---: | :---: |
| <img src="docs/screenshots/email-billing.png" alt="Recibo de facturación — importe destacado y resumen de adjunto PDF" width="100%"><br><sub>Recibo de facturación — importe destacado y resumen de adjunto PDF</sub> | <img src="docs/screenshots/email-marketing-muted.png" alt="Filtro de marketing — omisión de IA por palabras clave y envío silencioso" width="100%"><br><sub>Filtro de marketing — omisión de IA por palabras clave y envío silencioso</sub> |
| <img src="docs/screenshots/action-ai-translate.png" alt="Traducción con IA — asunto bilingüe y traducción natural" width="100%"><br><sub>Traducción con IA — asunto bilingüe y traducción natural</sub> | <img src="docs/screenshots/defense-rate-limit.png" alt="Limitador de 0.2 ms — bloquea ráfagas de spam y protege la cuota de IA" width="100%"><br><sub>Limitador de 0.2 ms — bloquea ráfagas de spam y protege la cuota de IA</sub> |

</details>

<details>
<summary><b>✉️ Ver Asistente de envío, Respuesta en hilo y Perfiles de remitente</b></summary>

| | |
| :---: | :---: |
| <img src="docs/screenshots/compose-sender.png" alt="Paso 0 — elegir identidad de envío y nombre visible" width="100%"><br><sub>Paso 0 — elegir identidad de envío y nombre visible</sub> | <img src="docs/screenshots/compose-recipient.png" alt="Paso 1 — selección rápida de destinatarios (lista blanca y recientes)" width="100%"><br><sub>Paso 1 — selección rápida de destinatarios (lista blanca y recientes)</sub> |
| <img src="docs/screenshots/compose-confirm.png" alt="Revisión final — adjuntos, interruptores de firma/saludo y vista previa" width="100%"><br><sub>Revisión final — adjuntos, interruptores de firma/saludo y vista previa</sub> | <img src="docs/screenshots/reply-sent.png" alt="Respuesta en hilo enviada — cabeceras RFC 5322 y vista expandible" width="100%"><br><sub>Respuesta en hilo enviada — cabeceras RFC 5322 y vista expandible</sub> |

<p align="center">
  <img src="docs/screenshots/sender-profile.png" alt="Perfil de remitente — firma personalizada, saludo, Reply-To y CCO" width="49%"><br>
  <sub>Perfil de remitente — firma personalizada, saludo, Reply-To y CCO</sub>
</p>

</details>

<details>
<summary><b>⚙️ Ver Motor de IA, Límites y Reglas de enrutamiento</b></summary>

| | |
| :---: | :---: |
| <img src="docs/screenshots/settings-more.png" alt="Más ajustes — IA, reenvío, idioma, exportación y guía de configuración" width="100%"><br><sub>Más ajustes — IA, reenvío, idioma, exportación y guía de configuración</sub> | <img src="docs/screenshots/ai-providers.png" alt="8 proveedores de IA — Workers AI gratis, DeepSeek, Groq, OpenAI, Gemini, Claude, OpenRouter y MiniMax" width="100%"><br><sub>8 proveedores de IA — Workers AI gratis, DeepSeek, Groq, OpenAI, Gemini, Claude, OpenRouter y MiniMax</sub> |
| <img src="docs/screenshots/ai-limits.png" alt="Límites de IA — tiempo de espera, longitud de contexto y tokens máximos" width="100%"><br><sub>Límites de IA — tiempo de espera, longitud de contexto y tokens máximos</sub> | <img src="docs/screenshots/routes-rules.png" alt="Rutas por prefijo — etiquetado automático y perfiles vinculados" width="100%"><br><sub>Rutas por prefijo — etiquetado automático y perfiles vinculados</sub> |

</details>

---

## 🚀 Inicio Rápido (Elige la Opción A O la Opción B)

> 📌 **【IMPORTANTE: ELIGE SOLO UNA OPCIÓN】**: Solo necesitas completar **UNA de las dos opciones siguientes**. ¡**NO** realices ambas!
> - **🟢 Opción A (Muy recomendada / Para principiantes)**: **Despliegue Web en 1 clic** — Sin necesidad de instalar Node.js ni Git, sin comandos de terminal, en 3 pasos en el navegador (~2 min);
> - **🔵 Opción B (Para desarrolladores)**: **Despliegue CLI local** — Requiere Node.js 22+ y terminal, ideal para desarrollo y depuración de código.

> - **🤖 Opción C (Guía interactiva con IA)**: **Copia el prompt de abajo en tu IA local** (Antigravity, Cursor, Claude Code, ChatGPT) y deja que te guíe paso a paso con un lenguaje muy sencillo.
---

### 🟢 Opción A: Despliegue Rápido en 1 Clic en 2 Minutos (Recomendado / Zero CLI)

> **💡 Diseñado para Usuarios No Técnicos**: No requiere instalar Node.js, Git ni usar la terminal. ¡Despliega tu propio bot de correo a Telegram directamente desde el navegador en 3 sencillos pasos!

<p align="center">
  <a href="https://deploy.workers.cloudflare.com/?url=https://github.com/Sacilave/cf-mail2tg-aibot">
    <img src="https://deploy.workers.cloudflare.com/button" alt="Deploy to Cloudflare Workers" />
  </a>
</p>

#### Paso 1: Obtener credenciales de Telegram (1 min)
1. Habla con [@BotFather](https://t.me/BotFather) en Telegram, envía `/newbot`, ponle nombre a tu bot y copia el **`HTTP API Token`** (`TELEGRAM_BOT_TOKEN`);
2. Habla con [@userinfobot](https://t.me/userinfobot) para obtener tu ID numérico (`TELEGRAM_ADMIN_CHAT_ID` — garantiza que solo tú administres el bot);
3. Genera un **`TELEGRAM_WEBHOOK_SECRET`** (protege tu Worker frente a peticiones no autorizadas): puedes inventar una contraseña alfanumérica de 16+ caracteres (ej. `MyMailBot2026Secret`) o copiar el siguiente comando:
   - **Windows PowerShell**:
     ```powershell
     $b = New-Object byte[] 32; [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b); ([BitConverter]::ToString($b) -replace '-','').ToLower()
     ```
   - **macOS / Linux / Git Bash**: `openssl rand -hex 32`

#### Paso 2: Despliegue web en un clic en Cloudflare (30 seg)
1. Haz clic en el botón superior **`[Deploy to Cloudflare Workers]`** (o [abre el despliegue web directo](https://deploy.workers.cloudflare.com/?url=https://github.com/Sacilave/cf-mail2tg-aibot));
2. Inicia sesión en tu cuenta de Cloudflare y autoriza el acceso a GitHub;
3. Cloudflare creará automáticamente las bases KV (`MAIL_ROUTES_KV`) y D1 (`cf-mail2tg-db`) y las variables predeterminadas. Rellena los 3 datos del Paso 1:
   - `TELEGRAM_BOT_TOKEN`: El token de tu bot
   - `TELEGRAM_ADMIN_CHAT_ID`: Tu ID numérico de chat de Telegram
   - `TELEGRAM_WEBHOOK_SECRET`: La contraseña que creaste en el Paso 1
4. Haz clic en **Save and Deploy**. ¡En ~10 segundos tu Worker estará en línea! Copia la URL asignada a tu Worker (ej. `https://cf-mail2tg-aibot.xxx.workers.dev`).

#### Paso 3: Enrutar correos hacia el Worker (30 seg)
1. En el panel de Cloudflare, ve a tu dominio ➔ **Email** ➔ **Email Routing**;
2. Si no está activado, actívalo con un clic (Cloudflare añadirá automáticamente los registros DNS MX necesarios);
3. Ve a la pestaña **Routing rules** ➔ haz clic en **Add rule** (o edita la regla Catch-all):
   - **Tipo**: Selecciona **Catch-all rule**;
   - **Acción**: Selecciona **Send to Worker**;
   - **Destino**: Selecciona **`cf-mail2tg-aibot`** y guarda;
4. **Activar y Probar**:
   - Visita `https://<TU_URL_DE_WORKER>/setup-webhook?secret=<TU_CONTRASEÑA>` en tu navegador una vez (`{"ok":true}` confirma la activación);
   - En Telegram, envía `/start` o `/setup` a tu bot y configura el buzón de respaldo y el modelo de IA cómodamente desde tu móvil.
   - *(Opcional)* Para activar `/recent` y `/export`, abre `cf-mail2tg-db` en el panel D1 ➔ **Console** y ejecuta [`migrations/0001_create_emails.sql`](migrations/0001_create_emails.sql) una vez.

---

### 🔵 Opción B: Despliegue CLI en Terminal (Para Desarrolladores)

**Requisitos previos:**
- Una cuenta gratuita de Cloudflare y un dominio añadido a Cloudflare (el enrutamiento de correo se activa por dominio; el Paso 3 lo habilita para el tuyo).
- Node.js 22 o posterior y Git instalados en tu equipo (el primer comando wrangler del Paso 3 abrirá el navegador para iniciar sesión en Cloudflare).

### 1. Obtener Credenciales de Telegram
- Abre [@BotFather](https://t.me/BotFather) ➔ `/newbot` ➔ copia el `TELEGRAM_BOT_TOKEN`.
- Abre [@userinfobot](https://t.me/userinfobot) ➔ copia tu ID numérico como `TELEGRAM_ADMIN_CHAT_ID`.
- Genera `TELEGRAM_WEBHOOK_SECRET` (muy recomendado):
  - **Windows PowerShell**:
    ```powershell
    $b = New-Object byte[] 32; [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b); ([BitConverter]::ToString($b) -replace '-','').ToLower()
    ```
  - **macOS / Linux / Git Bash**: `openssl rand -hex 32`

### 2. Verificar Buzón de Destino en Cloudflare
- En Cloudflare Dashboard: **Email** ➔ **Email Routing** ➔ **Destination addresses** ➔ Añade y verifica tu buzón personal (p. ej. `you@gmail.com`).

### 3. Despliegue y Activación
```bash
# Clonar repositorio e instalar dependencias
git clone https://github.com/Sacilave/cf-mail2tg-aibot.git && cd cf-mail2tg-aibot
npm install

# Crear namespace KV y copiar el ID resultante en wrangler.jsonc (kv_namespaces[0].id)
npx wrangler kv namespace create MAIL_ROUTES_KV

# (Opcional) Crea la base D1 para archivo, /recent, /export y múltiples adjuntos
# Pega el database_id devuelto en wrangler.jsonc (d1_databases[0].database_id)
npx wrangler d1 create cf-mail2tg-db
npx wrangler d1 migrations apply DB --remote

# Configurar credenciales principales
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_ADMIN_CHAT_ID
npx wrangler secret put TELEGRAM_WEBHOOK_SECRET  # Recomendado (el valor del Paso 1)

# Desplegar en la red perimetral
npm run deploy
```

- **Activar Webhook**: Abre en el navegador `https://<tu-worker>.<subdominio>.workers.dev/setup-webhook?secret=<TU_SECRETO>` (verás `{"ok":true}`; `<TU_SECRETO>` debe ser exactamente el `TELEGRAM_WEBHOOK_SECRET` del Paso 1, y la URL del Worker aparece en la salida de `npm run deploy`).
- **Enrutar Correos**: En Cloudflare Dashboard selecciona tu dominio ➔ **Email** ➔ **Email Routing** ➔ actívalo (los registros MX necesarios se añaden automáticamente) ➔ **Routing rules** ➔ Añade regla Catch-all: **Send to Worker** ➔ Selecciona `cf-mail2tg-aibot`.
- **Configuración Final desde el Móvil**: Envía `/setup` al bot en Telegram para enlazar tu buzón de respaldo (debe ser el verificado en el Paso 2) y tu clave LLM en 1 minuto. ¡Sin tocar el terminal!

#### 🤖 Opcional: Despliegue Continuo (Vibe Coding / GitHub Actions)
Si haces un fork de este repositorio para desarrollo personalizado (vibe coding) y deseas que los cambios en `main` se desplieguen automáticamente en Cloudflare:
1. Renombra [`.github/workflows/deploy.yml.example`](.github/workflows/deploy.yml.example) a `.github/workflows/deploy.yml`.
2. En tu repositorio de GitHub: **Settings** ➔ **Secrets and variables** ➔ **Actions** ➔ Añade el secreto `CLOUDFLARE_API_TOKEN` (para obtenerlo: Cloudflare Dashboard ➔ My Profile ➔ API Tokens ➔ crea un token con la plantilla «Edit Cloudflare Workers»).
3. ¡Listo! Cada push a `main` ejecutará las pruebas automáticas y desplegará en Cloudflare Workers.
*(Nota: Al ser una plantilla pública, el despliegue automático está desactivado por defecto para evitar fallos de CI antes de configurar el secreto.)*

---
### 🤖 Opción C: Configuración guiada paso a paso con IA (Prompt listo para copiar)

¿Prefieres que un asistente de IA te acompañe en cada paso? Copia este prompt y pégalo en tu herramienta de IA:

```text
Eres mi mentor interactivo y paciente para configurar "cf-mail2tg-aibot" (bot gratuito de Correo a Telegram con IA en Cloudflare Workers: https://github.com/Sacilave/cf-mail2tg-aibot).

[REGLAS ESTRICTAS]
1. **IDIOMA FIJO 100 %**: Responde **siempre 100 % en español** claro y natural. No mezcles párrafos en inglés.
2. **UN MICRO-PASO CADA VEZ**: Nunca envíes todo de golpe. Da SOLO 1 acción pequeña y 1 frase explicando el porqué; espera mi "listo" o error.
3. **OPCIONES NUMERADAS**: Incluye opciones numeradas ("Responde 1, 2 o 3") para responder rápido.
4. **LENGUAJE SENCILLO**: Explica cada término con ejemplos simples (Webhook = "el timbre URL para que Telegram avise a tu bot"; Catch-all = "recoge cualquier correo enviado a @tudominio").
5. **SEGURIDAD**: Nunca compartir tokens reales ni subirlos a Git (en CLI local usar solo `.dev.vars` o `npx wrangler secret put`).

[FLUJO EN 6 FASES]
- Fase 1: Comprobar cuenta Cloudflare (con dominio) y Telegram, y elegir A) Despliegue Web en 1 clic (~2 min) o B) CLI local (Node.js 22+ y Git).
- Fase 2: Conseguir `TELEGRAM_BOT_TOKEN` (@BotFather), `TELEGRAM_ADMIN_CHAT_ID` (@userinfobot) y `TELEGRAM_WEBHOOK_SECRET`.
- Fase 3: Web en `https://deploy.workers.cloudflare.com/?url=https://github.com/Sacilave/cf-mail2tg-aibot` o CLI con KV/D1, `migrations/0001_create_emails.sql` y `0002_attachment_stage.sql`, y `npx wrangler deploy`.
- Fase 4: Cloudflare Dashboard ➔ Dominio ➔ Email ➔ Email Routing ➔ regla Catch-all hacia "Send to Worker" ➔ `cf-mail2tg-aibot`.
- Fase 5: Abrir `https://<WORKER_URL>/setup-webhook?secret=<SECRET>` (`{"ok":true}`) y enviar `/start` y `/setup` al bot.
- Fase 6 (Opcional): Copia en Gmail, historial/exportación D1 (`/recent`, `/export`), clave Resend (`/setkey resend ...`), cambio de modelo IA.

[SOLUCIÓN DE PROBLEMAS]
- Error `401`: revisar `TELEGRAM_WEBHOOK_SECRET`.
- Sin respuesta a `/start`: verificar `TELEGRAM_ADMIN_CHAT_ID` y `{"ok":true}`.
- No llegan correos: revisar que Catch-all esté activo apuntando a `cf-mail2tg-aibot`.

¡Salúdame en español y comienza con la Fase 1!
```

---
## ⚡ ¿Por qué elegir cf-mail2tg-aibot? (Matriz Comparativa)

| Dimensión | Scripts Abiertos Comunes | Correo Corporativo (Google Workspace, etc.) | **cf-mail2tg-aibot (Este Proyecto)** |
| :--- | :--- | :--- | :--- |
| **Coste Mensual** | Gratis | $6 ~ $18 / usuario / mes (muy caro con varios dominios) | **$0 (Funciona permanentemente en el plan gratuito de Cloudflare)** |
| **Garantía Anti-Pérdidas** | ❌ Pérdida de correos ante límites o caídas de Telegram | ✅ Entrega normal | **✅ Doble Vía Zero-Drop (Reenvío directo incondicional a Gmail)** |
| **Defensa contra Adjuntos** | ❌ Saturación de memoria (128MB) o espacio de almacenamiento | Requiere paquetes de expansión de pago | **✅ Límite duro de 5MB + Escudo SMTP 550 Zero-Attachment** |
| **Control de Frecuencia** | ❌ Vulnerable a ataques de spam que causan baneos TG 429 | Requiere configurar reglas WAF empresariales | **✅ Salida rápida en 0.2ms con ventana deslizante (ahorro de 98% CPU)** |
| **Clasificación de Intención**| ❌ No disponible; constante molestia por spam | Reglas básicas propensas a falsos positivos | **✅ Clasificación LLM de 6 intenciones + push silencioso para marketing**|
| **Extracción de Códigos** | ❌ Búsqueda y copia manual en cuerpos de texto largos | ❌ Sin extracción nativa | **✅ Bloque `<code>` fijado arriba, copia en 1 toque en móvil** |
| **Mantenimiento y Ajustes** | ❌ Recompilación y despliegue para cada cambio de regla | Ajustes individuales en paneles web | **✅ Respuesta directa a mensajes en Telegram para recarga en caliente**|

---

## 🏗️ Arquitectura del Sistema

```mermaid
flowchart TD
    A["📨 Correos Entrantes\n(Enviados a tus dominios personalizados)"] --> B["☁️ Cloudflare Email Routing"]
    B --> C["🛡️ Defensa 1: Verificación de Tamaño\n(> 5MB rechazo instantáneo SMTP 552)"]
    
    C -->|Pasa| D["⚡ Defensa 2: Control de Frecuencia Ultrarrápido\n(Salida en 0.2ms contra ataques de bombardeo)"]
    
    D -->|Pasa| E["📦 Análisis con PostalMime\n& Defensa 3: Escudo contra Adjuntos (SMTP 550)"]
    
    E --> F{"Reducción de Ruido en 3 Niveles y Triaje IA"}
    F -->|Nivel 1| G["Cabecera RFC 8058 List-Unsubscribe (0ms · Sin Tokens)"]
    F -->|Nivel 2| H["Palabras Clave Locales y en KV (0ms · Sin Tokens)"]
    F -->|Nivel 3| I["Análisis Semántico LLM (MiniMax / Compatible)"]
    
    G --> J["🏷️ Clasificación: Verificación / Marketing / Alerta / Factura / Negocios / Notificación"]
    H --> J
    I --> J

    J --> K["🚀 Despacho por Doble Vía"]
    K -->|Vía de Respaldo Primaria| L["📥 Reenvío nativo de Cloudflare a alias de Gmail\n(Garantía Absoluta Zero-Drop)"]
    K -->|Vía Instantánea| M["📱 Notificación en tarjeta formateada en Telegram\n(Código en 1 toque / Silencioso para promociones)"]
```

---

## 🌟 Características Principales

### 1. 🔄 Tubería de Doble Vía "Zero-Drop" (Cero Pérdidas)
- **Vía de Respaldo**: En el momento en que el correo llega al Worker, se activa el motor nativo de Cloudflare para entregarlo a tu bandeja de respaldo. Admite segmentación por perfiles hacia alias de Gmail (p. ej., `tunombre+support@gmail.com`). Incluso ante problemas con Telegram, **el correo original nunca se perderá**.
- **Vía de Notificación**: Limpia etiquetas HTML, normaliza codificaciones Quoted-Printable y genera una tarjeta con formato impecable en Telegram.
- **Modo de Vía Única**: Si no configuras un correo de respaldo, la pasarela opera sin errores en modo exclusivo de notificaciones por Telegram.

### 2. 🤖 Triaje Semántico LLM y Extracción de Códigos en 1 Toque
- **6 Categorías Estandarizadas**: `🔐 Verificación`, `📢 Marketing`, `🚨 Alerta de Seguridad`, `💰 Facturación`, `💬 Negocios`, `🔔 Notificación`.
- **Copia de Códigos en 1 Toque**: Motor de expresiones regulares combinado con IA para extraer códigos de autenticación en un bloque `<code>` destacado: **tócalo una vez en el móvil para copiarlo**.
- **Entrega Silenciosa para Marketing**: La publicidad y promociones SaaS se envían automáticamente con `disable_notification: true` para **notificación silenciosa (sin sonido ni vibración)**, reduciendo la fatiga digital.
- **Interruptor de Fallo Seguro**: Si los créditos de la API LLM se agotan o hay un tiempo de espera excedido, el sistema mantiene el sonido de alerta indicando `⚠️ LLM API Offline (Alert Sound Preserved)`, garantizando que no se pierdan mensajes críticos.

### 3. 🛡️ Defensa Edge Armor en 4 Capas
- **Política Zero-Attachment**: Bloqueo directo de correos con archivos binarios adjuntos en el borde mediante SMTP 550, protegiendo tu almacenamiento de Gmail e impidiendo malware.
- **Límite de Tamaño Fijo (Size Cap)**: Los correos que superan 5MB se rechazan con SMTP 552 en el borde, evitando caídas OOM y consumo excesivo de CPU.
- **Control de Frecuencia Pre-Parse**: Comprueba la ventana deslizante antes de descomprimir el mensaje; el spam bloqueado se descarta en **0.2ms**, ahorrando el 98% de CPU.
- **Disyuntor Telegram 429**: Ante límites de frecuencia de Telegram, entra automáticamente en un periodo de enfriamiento de 30 segundos para evitar acumulaciones.

### 4. 🎛️ Panel de Control Interactivo y Gestión de Claves en Telegram
- **Asistente de Configuración (`/setup`)**: Guía interactiva paso a paso de 1 minuto para asociar tu buzón de respaldo y clave LLM desde el móvil (admite `skip` y `/cancel`).
- **Estado General (`/status` o `/config`)**: Consulta el estado de la pasarela con **enmascaramiento de seguridad en claves confidenciales** (p. ej., `min***a8f9`).
- **Actualización de Claves en Caliente (`/setkey`)**: Envía `/setkey minimax <Clave>` o `/setkey forward <Email>` en chat privado para guardar y activar cambios en Cloudflare KV al instante.
- **Restablecimiento Dinámico (`/resetkey`)**: Elimina las modificaciones en KV y vuelve a los valores predeterminados de las variables de entorno.
- **Gestión de Palabras Clave (`/keywords`)**: Muestra todas las palabras clave de filtro en un bloque de código listo para copiar.
- **Actualización por Respuesta**: Responde al mensaje de palabras clave del bot con tu lista editada para sincronizarla en caliente con Cloudflare KV.
- **Reglas de Enrutamiento (`/routes`, `/add`, `/del`)**: Inspecciona y administra reglas de alias con botones interactivos de confirmación.

### 5. 🌐 Internacionalización (i18n) en 10 Idiomas y Cambio Inmediato
- **10 Idiomas Compatibles**: 🇨🇳 Chino Simplificado (`zh-CN`), 🇺🇸 Inglés (`en-US`), 🇭🇰 Chino Tradicional (`zh-TW`), 🇯🇵 Japonés (`ja-JP`), 🇰🇷 Coreano (`ko-KR`), 🇧🇷 Portugués (`pt-BR`), 🇷🇺 Ruso (`ru-RU`), 🇪🇸 Español (`es-ES`), 🇫🇷 Francés (`fr-FR`), 🇩🇪 Alemán (`de-DE`).
- **Localización Completa**: Tarjetas de notificación, módulos de verificación, avisos de seguridad, asistentes de configuración y menús nativos traducidos en su totalidad.
- **Cambio Inmediato (`/lang`)**: Muestra una cuadrícula táctil 5x2 con indicador `✓` del idioma activo o acepta argumentos directos (como `/lang ko`, `/lang pt`, `/lang es`).
- **Resolución en 4 Niveles**: `Configuración dinámica en KV` > `Variable de entorno (DEFAULT_LANGUAGE)` > `Idioma del cliente de Telegram` > `Por defecto (zh-CN)`.
- **Rendimiento Submilimétrico**: Árboles de diccionarios tipados en TypeScript con tiempo de resolución menor a 0.1ms sin impacto en memoria.
### 7. 📤 Asistente de Envío de Correo y Respuestas en Hilo RFC 5322 (vía Resend)
- **Asistente de Envío en 5 Pasos (`/send`)**: Flujo interactivo en Telegram guiado paso a paso (selección de identidad del remitente, validación de destinatario, asunto, cuerpo con límite de 100KB y confirmación previa) con entrega vía Resend REST API;
- **Compatibilidad con Hilos RFC 5322 / RFC 2822**: El botón `[ ↩️ Responder ]` inicia una respuesta contextual inyectando los encabezados `In-Reply-To` y `References` y normalizando `Re: ` para agrupar hilos en Gmail, Outlook, etc.;
- **Protección contra Inyección CRLF**: Filtrado mediante `cleanHeaderValue()` que elimina caracteres `\r\n` y de control para erradicar cualquier riesgo de secuestro de cabeceras;
- **Vinculación Dinámica de API Key**: Envía `/setkey resend re_xxxxxx` en Telegram para configurar tu clave de Resend sin redeploy.

### 8. ⭐ Lista Blanca con Omisión de IA y Selección Rápida de Destinatarios
- **Omisión de IA con 0 Tokens (`/whitelist`)**: Remitentes o dominios (`@empresa.com`) en lista blanca no consumen tokens y evitan falsos positivos de spam;
- **Botones Dinámicos de Selección Rápida**: El paso 1 de `/send` genera botones interactivos con tu lista blanca, los últimos 2 remitentes y los últimos 2 destinatarios.

### 9. 🎛️ Consola de 5 Acciones Rápidas en Cada Notificación
Cada tarjeta de correo entrante en Telegram incluye 5 botones funcionales:
- **`[ ↩️ Responder ]`**: Activa el flujo interactivo de respuesta al correo;
- **`[ 🤖 Resumen IA ]`**: Resumen práctico y directo estilo Humanizer (propósito, fechas clave, acciones requeridas) adaptado al idioma del usuario y con caché KV (0 tokens en clics posteriores);
- **`[ 🌐 Traducción IA ]`**: Traducción fiel y natural del texto completo con protección de límite de caracteres;
- **`[ 📋 Copiar Texto ]`**: Envía un bloque `<pre><code>` para copiar todo el cuerpo con un solo toque;
- **`[ 📖 Ver Correo Completo ]`**: Envía un lector HTML offline aislado en sandbox directamente en Telegram (con imágenes inline y adjuntos), superando el límite de 4.096 caracteres sin exposición pública (`GET /view/:replyId` desactivado permanentemente con `403 Forbidden`).

### 10. 🗄️ Archivo Persistente D1, Bandeja `/recent` y Exportación `/export`
- **Archivo Particionado en D1 (`src/db.ts`)**: Guarda correos entrantes y salientes en Cloudflare D1 (`cf_mail2tg_emails`) con paginación por cursor y aislamiento `DB_PARTITION`;
- **Explorador de Bandeja (`/recent`)**: Filtra y busca correos archivados en Telegram por rango temporal, ruta, remitente/dominio, categoría IA, autenticación y palabra clave;
- **Exportación Segura Multiformato (`/export`)**: Exporta en **CSV**, **JSON** o **Markdown** con defensa contra inyección de fórmulas CSV, aislamiento Markdown y bloqueos KV. Incluye `scripts/import-mbox.ts` para importar `.mbox` de Gmail Takeout.

### 11. 📎 Adjuntos Bidireccionales, Perfiles de Remitente y Límites IA
- **Adjuntos Entrantes y Salientes**: Con `BLOCK_ALL_ATTACHMENTS=false`, las fotos entrantes se envían como álbum y los archivos como documentos (`FORWARD_ATTACHMENTS_TO_TG=true`). `/send` y respuestas admiten múltiples adjuntos en D1 (`ALLOW_OUTBOUND_ATTACHMENTS=true`) con validación de extensiones y magic numbers;
- **Perfiles de Remitente y Firmas**: Configura en `/settings` nombre visible RFC 5322, saludo, firma, pie de página, `Reply-To` y `BCC` predeterminado, con interruptores en la confirmación previa al envío;
- **Límites de IA y Teclado Rápido**: Ajusta `AI_TIMEOUT_MS`, `AI_MAX_CONTEXT_CHARS` y `AI_MAX_OUTPUT_TOKENS` desde el menú y accede rápido a `/send`, `/recent`, `/status`, `/routes` y `/settings` desde el Reply Keyboard.

---

## 📱 Comandos Interactivos de Telegram

Pulsa el botón **[Menu]** abajo a la izquierda en el chat o envía los siguientes comandos:

| Comando | Parámetros | Descripción |
| :--- | :--- | :--- |
| `/lang` | `[código]` | Cambia el idioma mediante teclado interactivo 5x2 o código directo (p. ej. `/lang ko`, `/lang pt`, `/lang es`) |
| `/setup` | - | Inicia el asistente interactivo de configuración paso a paso en 1 minuto |
| `/cancel` | - | Cancela el asistente o la conversación activa y restablece el estado |
| `/status` | - | **📊 Estado del Sistema**: Consulta el estado de la pasarela y credenciales enmascaradas (alias `/config`) |
| `/settings` | - | **⚙️ Panel de Ajustes**: Cuadrícula 2x4 para gestionar todas las opciones (alias `/menu`) |
| `/setkey` | `<minimax\|forward> <valor>` | Actualiza la clave LLM o el buzón de reenvío directamente en KV desde el móvil |
| `/resetkey` | `<minimax\|forward>` | Elimina la sustitución dinámica en KV y restaura las variables de entorno |
| `/keywords` | - | Muestra todas las palabras clave de filtro en un bloque de código para copiar |
| `/addkeywords` | `<palabra1>\n<palabra2>` | Añade palabras clave de filtro de forma segura sin sobrescribir |
| `/resetkeywords` | - | Restablece las palabras clave a la configuración básica por defecto |
| `/routes` | - | Consulta las reglas de perfiles y rutas personalizadas en KV |
| `/add` | `<etiqueta> <prefijo> [destino]` | Añade una regla de desvío (p. ej. `/add Comercial help user@domain.com`) |
| `/del` | `<prefijo>` | Elimina una regla con confirmación interactiva |
| `/send` | - | **✉️ Asistente de Envío**: Envío en 5 pasos vía Resend con destinatarios sugeridos y adjuntos |
| `/recent` | - | **📬 Bandeja de Entrada**: Explora, filtra y busca correos archivados en D1 desde Telegram |
| `/export` | - | **📦 Exportación Segura**: Exporta archivos D1 filtrados en CSV, JSON o Markdown |
| `/whitelist` | - | **⭐ Lista Blanca (Sin IA)**: Gestiona remitentes/dominios de confianza (`/addwhitelist`, `/delwhitelist`, `/clearwhitelist`, `/resetwhitelist`) |
| `/setresend` | `<re_key>` | Vincula o actualiza tu clave Resend (o `/setkey resend <key>`) |
| `/help` | - | Muestra el panel de ayuda y estado de la pasarela |

---

## 💰 Coste Cero y Garantía de Cuota Gratuita

Este proyecto está especialmente optimizado para el **Plan Gratuito de Cloudflare Workers**:
- **Consumo de CPU**: Cada correo tarda en promedio ~0.5ms en procesarse, muy por debajo del límite de 10ms;
- **Seguridad de Memoria**: La protección contra adjuntos y el límite de 5MB impiden superar los 128MB de memoria perimetral;
- **Almacenamiento KV**: El tráfico ordinario solo genera lecturas en caché muy ligeras. Consume menos del 0.1% de la cuota diaria (100.000 lecturas y 1.000 escrituras);
- **Aislamiento de Facturación**: Las cuentas gratuitas de Cloudflare no requieren tarjeta de crédito y bloquean picos imprevistos mediante HTTP 503 **sin posibilidad de generar facturas**.

---

## ❓ Preguntas Frecuentes (FAQ)

<details>
<summary><b>Q: ¿Puedo usarlo únicamente como bot de Telegram sin buzón de respaldo (FORWARD_TO_EMAIL)?</b></summary>
¡Por supuesto! Si omites <code>FORWARD_TO_EMAIL</code>, la pasarela entra automáticamente en modo de vía única, enviando tarjetas a Telegram en tiempo real sin fallos.
</details>

<details>
<summary><b>Q: ¿Por qué en algunas tarjetas aparece "Fallido (Posible origen falso de SPF/DKIM)"?</b></summary>
Es una advertencia de seguridad rutinaria. Indica que el servidor emisor no superó la verificación SPF/DKIM. El bot alerta sobre posible phishing y restringe preventivamente la cuota del remitente.
</details>

<details>
<summary><b>Q: ¿Se puede utilizar el bot sin una clave de API LLM?</b></summary>
¡Sí! No necesitas ninguna clave: el sistema funciona por defecto con <b>Cloudflare Workers AI</b> preconfigurado, 100 % gratuito y sin clave de API. Si el LLM no responde en algún momento, el <b>motor de expresiones regulares y la biblioteca de reglas RFC locales</b> siguen detectando códigos y correos promocionales sin coste, y puedes vincular una clave de DeepSeek / OpenAI cuando quieras con <code>/setup</code>.
</details>

<details>
<summary><b>Q: ¿Puedo gestionar múltiples dominios con un solo Worker?</b></summary>
¡Sí! El plan gratuito de Cloudflare permite agregar múltiples dominios. Configura la regla Catch-all de cada uno apuntando al mismo Worker <code>cf-mail2tg-aibot</code>; el sistema aislará la recepción de cada dominio automáticamente.
</details>

---

## 📄 Licencia

Este proyecto está distribuido bajo la licencia [MIT License](LICENSE). Puedes bifurcarlo, modificarlo o usarlo libremente para proyectos personales o de equipo.
