# Repository Guidelines (AGENTS.md)

## Multi-Language (i18n) Policy

- **All 10 Languages Must Stay in Sync**: Any feature addition, UI/Bot text change, or error/status message update MUST be synchronized across all 10 supported locales in `src/i18n/locales/`:
  - `zh-CN` (Simplified Chinese)
  - `en-US` (English)
  - `zh-TW` (Traditional Chinese)
  - `ja-JP` (Japanese)
  - `ko-KR` (Korean)
  - `de-DE` (German)
  - `es-ES` (Spanish)
  - `fr-FR` (French)
  - `pt-BR` (Portuguese - Brazil)
  - `ru-RU` (Russian)
- **No Hardcoded User-Facing Text**: Do not introduce hardcoded Chinese or English user-facing strings in business logic (e.g., `src/index.ts`, `src/card-renderer.ts`, `src/export-handler.ts`). Always define keys in `src/i18n/types.ts` and consume them via `getTranslation(lang)`.
- **Translation Quality**: Keep translations concise, practical, and naturally localized for native speakers—avoid literal machine-translation phrasing, unnecessary verbosity, or placeholder text.
- **Verification**: After modifying i18n types or locale files, run `npx vitest run tests/i18n.test.ts` to ensure all dictionaries pass structural and completeness checks.
