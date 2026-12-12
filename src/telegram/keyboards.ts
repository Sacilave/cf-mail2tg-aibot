import { SUPPORTED_LANGUAGES, getTranslation } from '../i18n';
import type { TranslationDict } from '../i18n';

export type QuickKeyboardCommand = 'send' | 'recent' | 'menu' | 'status' | 'routes' | 'settings';

export interface ReplyKeyboardMarkup {
  keyboard: Array<Array<{ text: string }>>;
  resize_keyboard: boolean;
  is_persistent: boolean;
}

export interface ReplyKeyboardRemove {
  remove_keyboard: true;
}

/**
 * Build the persistent bottom reply keyboard (2x3) for quick mobile access.
 */
export function buildReplyKeyboardMarkup(dict: TranslationDict): ReplyKeyboardMarkup {
  const rk = dict.replyKeyboard;
  return {
    keyboard: [
      [{ text: rk.send }, { text: rk.recent }, { text: rk.menu }],
      [{ text: rk.routes }, { text: rk.status }, { text: rk.more }],
    ],
    resize_keyboard: true,
    is_persistent: true,
  };
}

/**
 * Build a Telegram markup that hides the persistent bottom reply keyboard.
 */
export function buildRemoveKeyboardMarkup(): ReplyKeyboardRemove {
  return { remove_keyboard: true };
}

const ACTION_MAP_CACHE = new Map<string, QuickKeyboardCommand>();

function ensureActionMap(): Map<string, QuickKeyboardCommand> {
  if (ACTION_MAP_CACHE.size > 0) return ACTION_MAP_CACHE;
  for (const meta of SUPPORTED_LANGUAGES) {
    const rk = getTranslation(meta.code).replyKeyboard;
    ACTION_MAP_CACHE.set(rk.send, 'send');
    ACTION_MAP_CACHE.set(rk.recent, 'recent');
    ACTION_MAP_CACHE.set(rk.menu, 'menu');
    ACTION_MAP_CACHE.set(rk.status, 'status');
    ACTION_MAP_CACHE.set(rk.routes, 'routes');
    ACTION_MAP_CACHE.set(rk.more, 'settings');
  }
  return ACTION_MAP_CACHE;
}

/**
 * Map a persistent bottom keyboard button text (in any supported language)
 * to its canonical internal command name, or null if not a quick-bar button.
 */
export function resolveReplyKeyboardCommand(rawText: string): QuickKeyboardCommand | null {
  const trimmed = rawText.trim();
  if (!trimmed) return null;
  return ensureActionMap().get(trimmed) || null;
}
