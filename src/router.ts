/**
 * =============================================================================
 * Module: src/router.ts
 * Description: Product persona resolution, KV custom routing rules management,
 *              and dynamic marketing keywords storage.
 * =============================================================================
 */

import {
  extractDomain,
  extractCleanEmail,
  DEFAULT_MARKETING_KEYWORDS,
  DEFAULT_MARKETING_KEYWORDS_EN,
  LOCALIZED_MARKETING_KEYWORDS,
} from './sanitizer';
import type {
  PersonaCategory,
  PersonaRoute,
  AllowedTag,
  CustomRouteRule,
  EmailArchiveRecord,
  EmailReplyMeta,
  Env,
  ExportFilterOptions,
  InboxSessionState,
  SenderProfile,
  OutboundIncludePrefs,
  SenderProfileField,
  OutboundSendMode,
} from './types';
import {
  createDefaultExportFilter,
  getRecentInboundContactsFromDb,
  getRecentOutboundContactsFromDb,
  resolveDbPartition,
} from './db';
import { DEFAULT_AI_LIMITS, AI_LIMIT_BOUNDS, type AiLimitsConfig } from './ai/types';
import {
  ALLOWED_TAGS,
  isValidTag,
  DEFAULT_PRESET_RULES,
  PRIMARY_TAGS,
  buildForwardEmail,
} from './config';
import type { RouteRule } from './config';

export {
  ALLOWED_TAGS,
  PRIMARY_TAGS,
  isValidTag,
  DEFAULT_PRESET_RULES,
  buildForwardEmail,
};
export type { RouteRule };

export class EmailRouter {
  private rules: RouteRule[];

  constructor(rules: RouteRule[] = DEFAULT_PRESET_RULES) {
    this.rules = [...rules];
  }

  public addRule(rule: RouteRule, prepend = false): void {
    if (prepend) {
      this.rules.unshift(rule);
    } else {
      this.rules.push(rule);
    }
  }

  public resolve(toAddress: string, baseForwardEmail = ''): PersonaRoute {
    const cleanTo = extractCleanEmail(toAddress || '').toLowerCase();
    const domain = extractDomain(cleanTo);
    const atIdx = cleanTo.indexOf('@');
    const username = atIdx !== -1 ? cleanTo.slice(0, atIdx) : cleanTo;

    for (const rule of this.rules) {
      if (rule.match(cleanTo, domain, username)) {
        return {
          category: rule.category,
          tag: rule.tag,
          productName: rule.name,
          forwardEmail: buildForwardEmail(baseForwardEmail, rule.aliasTag),
          chatId: rule.chatId,
          messageThreadId: rule.messageThreadId,
        };
      }
    }

    // Generic fallback route
    return {
      category: 'generic',
      tag: '通用',
      productName: 'Generic Gateway',
      forwardEmail: baseForwardEmail,
    };
  }
}

export const defaultEmailRouter = new EmailRouter();

export function resolveRoute(toAddress: string, baseForwardEmail = ''): PersonaRoute {
  return defaultEmailRouter.resolve(toAddress, baseForwardEmail);
}

// ======================== In-Memory TTL Cache (Quota Defense) ========================

interface RouterCacheEntry<T> {
  value: T;
  expiresAt: number;
}

const ROUTER_MEM_CACHE = new Map<string, RouterCacheEntry<any>>();
export const ROUTER_CACHE_TTL_MS = 60 * 1000; // 60 seconds TTL (Edge Quota Defense)

export function clearRouterCache(): void {
  ROUTER_MEM_CACHE.clear();
}

function isMockKv(kv: any): boolean {
  return Boolean(kv && typeof kv.get === 'function' && typeof (kv.get as any).mock === 'object');
}

// ======================== KV Dynamic Custom Rules ========================

const KV_ROUTE_PREFIX = 'route:';

export async function getCustomRule(kv: any, prefix: string): Promise<CustomRouteRule | null> {
  if (!kv) return null;
  const cleanPrefix = prefix.toLowerCase().trim();
  const cacheKey = `rule:${cleanPrefix}`;
  const now = Date.now();
  if (!isMockKv(kv)) {
    const cached = ROUTER_MEM_CACHE.get(cacheKey);
    if (cached && now < cached.expiresAt) {
      return cached.value;
    }
  }
  try {
    const raw = await kv.get(`${KV_ROUTE_PREFIX}${cleanPrefix}`);
    if (!raw) {
      if (!isMockKv(kv)) {
        ROUTER_MEM_CACHE.set(cacheKey, { value: null, expiresAt: now + ROUTER_CACHE_TTL_MS });
      }
      return null;
    }
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (!isMockKv(kv)) {
      ROUTER_MEM_CACHE.set(cacheKey, { value: parsed, expiresAt: now + ROUTER_CACHE_TTL_MS });
    }
    return parsed;
  } catch (err) {
    console.error(`[EmailRouter] Error getting custom rule for ${cleanPrefix}:`, err);
    return null;
  }
}

export async function addCustomRule(kv: any, rule: CustomRouteRule): Promise<void> {
  if (!kv) throw new Error('KV storage is not available');
  const cleanPrefix = rule.prefix.toLowerCase().trim();
  const payload: CustomRouteRule = {
    prefix: cleanPrefix,
    tag: rule.tag,
    forwardEmail: rule.forwardEmail.trim(),
    createdAt: rule.createdAt || Date.now(),
  };
  await kv.put(`${KV_ROUTE_PREFIX}${cleanPrefix}`, JSON.stringify(payload));
  ROUTER_MEM_CACHE.delete(`rule:${cleanPrefix}`);
  ROUTER_MEM_CACHE.delete('custom_rules_list');
}

export async function deleteCustomRule(kv: any, prefix: string): Promise<boolean> {
  if (!kv) throw new Error('KV storage is not available');
  const cleanPrefix = prefix.toLowerCase().trim();
  const existing = await getCustomRule(kv, cleanPrefix);
  if (!existing) return false;
  await kv.delete(`${KV_ROUTE_PREFIX}${cleanPrefix}`);
  ROUTER_MEM_CACHE.delete(`rule:${cleanPrefix}`);
  ROUTER_MEM_CACHE.delete('custom_rules_list');
  return true;
}

export async function listCustomRules(kv: any): Promise<CustomRouteRule[]> {
  if (!kv) return [];
  const cacheKey = 'custom_rules_list';
  const now = Date.now();
  if (!isMockKv(kv)) {
    const cached = ROUTER_MEM_CACHE.get(cacheKey);
    if (cached && now < cached.expiresAt) {
      return cached.value;
    }
  }
  try {
    const listResult = await kv.list({ prefix: KV_ROUTE_PREFIX });
    const rules: CustomRouteRule[] = [];
    for (const key of listResult.keys) {
      const cleanPrefix = key.name.slice(KV_ROUTE_PREFIX.length);
      const rule = await getCustomRule(kv, cleanPrefix);
      if (rule) rules.push(rule);
    }
    if (!isMockKv(kv)) {
      ROUTER_MEM_CACHE.set(cacheKey, { value: rules, expiresAt: now + ROUTER_CACHE_TTL_MS });
    }
    return rules;
  } catch (err) {
    console.error('[EmailRouter] Error listing custom rules from KV:', err);
    return [];
  }
}

/**
 * Async router resolution: Checks dynamic KV rules first, then falls back to preset rules
 */
export async function resolveRouteAsync(
  toAddress: string,
  baseForwardEmail = '',
  kv?: any
): Promise<PersonaRoute> {
  const cleanTo = extractCleanEmail(toAddress || '').toLowerCase();
  const atIdx = cleanTo.indexOf('@');
  const username = atIdx !== -1 ? cleanTo.slice(0, atIdx) : cleanTo;

  if (kv) {
    const custom = await getCustomRule(kv, username);
    if (custom) {
      const isPersonal = custom.tag === '个人' || (custom.tag as string) === '博客';
      return {
        category: isPersonal ? 'personal' : custom.tag === '通用' ? 'generic' : 'commercial',
        tag: (custom.tag as string) === '博客' ? '个人' : custom.tag,
        productName: custom.prefix,
        forwardEmail: custom.forwardEmail || baseForwardEmail,
        isCustom: true,
      };
    }
  }

  return defaultEmailRouter.resolve(cleanTo, baseForwardEmail);
}

// ======================== KV Marketing Keywords ========================

export const MARKETING_KEYWORDS_KV_KEY = 'config:marketing_keywords';

export async function getMarketingKeywords(kv: any): Promise<string[]> {
  if (!kv || typeof kv.get !== 'function') {
    return [...DEFAULT_MARKETING_KEYWORDS];
  }
  const cacheKey = 'keywords';
  const now = Date.now();
  if (!isMockKv(kv)) {
    const cached = ROUTER_MEM_CACHE.get(cacheKey);
    if (cached && now < cached.expiresAt) {
      return cached.value;
    }
  }
  try {
    const raw = await kv.get(MARKETING_KEYWORDS_KV_KEY);
    if (!raw) {
      const res = [...DEFAULT_MARKETING_KEYWORDS];
      if (!isMockKv(kv)) {
        ROUTER_MEM_CACHE.set(cacheKey, { value: res, expiresAt: now + ROUTER_CACHE_TTL_MS });
      }
      return res;
    }
    const parsed = JSON.parse(raw);
    const result =
      Array.isArray(parsed) && parsed.length > 0
        ? parsed.map((s) => String(s).trim()).filter(Boolean)
        : [...DEFAULT_MARKETING_KEYWORDS];
    if (!isMockKv(kv)) {
      ROUTER_MEM_CACHE.set(cacheKey, { value: result, expiresAt: now + ROUTER_CACHE_TTL_MS });
    }
    return result;
  } catch (err) {
    console.warn('[EmailRouter] Failed to parse marketing keywords from KV:', err);
    return [...DEFAULT_MARKETING_KEYWORDS];
  }
}

export async function setMarketingKeywords(kv: any, keywords: string[]): Promise<boolean> {
  if (!kv || typeof kv.put !== 'function') return false;
  try {
    const cleanList = Array.from(
      new Set(
        keywords
          .map((k) => k.trim())
          .filter((k) => k.length > 0 && !k.startsWith('#'))
      )
    );

    // Free Tier Quota Defense: avoid redundant writes if keywords unchanged
    const current = await getMarketingKeywords(kv);
    if (
      current.length === cleanList.length &&
      cleanList.every((k, i) => k === current[i])
    ) {
      return true;
    }

    await kv.put(MARKETING_KEYWORDS_KV_KEY, JSON.stringify(cleanList));
    ROUTER_MEM_CACHE.delete('keywords');
    return true;
  } catch (err) {
    console.error('[EmailRouter] Failed to save marketing keywords to KV:', err);
    return false;
  }
}

export async function appendMarketingKeywords(
  kv: any,
  newKeywords: string[]
): Promise<{ success: boolean; totalCount: number; addedCount: number; allKeywords: string[] }> {
  const current = await getMarketingKeywords(kv);
  const currentLower = new Set(current.map((k) => k.toLowerCase().trim()));
  const toAdd: string[] = [];

  for (const kw of newKeywords) {
    const trimmed = kw.trim();
    if (trimmed && !trimmed.startsWith('#') && !currentLower.has(trimmed.toLowerCase())) {
      toAdd.push(trimmed);
      currentLower.add(trimmed.toLowerCase());
    }
  }

  // Quota Defense: if all keywords already exist, skip KV write entirely
  if (toAdd.length === 0) {
    return {
      success: true,
      totalCount: current.length,
      addedCount: 0,
      allKeywords: current,
    };
  }

  const merged = [...current, ...toAdd];
  const success = await setMarketingKeywords(kv, merged);
  return {
    success,
    totalCount: merged.length,
    addedCount: toAdd.length,
    allKeywords: merged,
  };
}

/**
 * Automatically augment KV keywords with authentic regional terms when language is switched
 */
export async function ensureLanguageKeywords(
  kv: any,
  lang: string
): Promise<{ success: boolean; addedCount: number; totalCount: number }> {
  if (!kv || typeof kv.get !== 'function') {
    return { success: true, addedCount: 0, totalCount: DEFAULT_MARKETING_KEYWORDS.length };
  }
  const localized = LOCALIZED_MARKETING_KEYWORDS[lang];
  if (!localized || localized.length === 0 || lang === 'en-US') {
    const current = await getMarketingKeywords(kv);
    return { success: true, addedCount: 0, totalCount: current.length };
  }
  const res = await appendMarketingKeywords(kv, [...localized]);
  return {
    success: res.success,
    addedCount: res.addedCount,
    totalCount: res.totalCount,
  };
}

export async function resetMarketingKeywords(kv: any): Promise<boolean> {
  if (!kv) return false;
  try {
    if (typeof kv.delete === 'function') {
      await kv.delete(MARKETING_KEYWORDS_KV_KEY);
    }
    ROUTER_MEM_CACHE.delete('keywords');
    return true;
  } catch (err) {
    console.error('[EmailRouter] Failed to reset marketing keywords in KV:', err);
    return false;
  }
}

// ======================== Whitelist & Recent Contacts ========================

export const WHITELIST_KV_KEY = 'config:whitelist';
export const RECENT_INBOUND_KV_KEY = 'recent:inbound_senders';
export const RECENT_OUTBOUND_KV_KEY = 'recent:outbound_recipients';

export async function getWhitelist(kv: any, defaultEmail?: string): Promise<string[]> {
  const defaultList = defaultEmail && isValidEmail(defaultEmail) ? [defaultEmail.trim().toLowerCase()] : [];
  if (!kv || typeof kv.get !== 'function') {
    return defaultList;
  }
  const cacheKey = 'whitelist';
  const now = Date.now();
  if (!isMockKv(kv)) {
    const cached = ROUTER_MEM_CACHE.get(cacheKey);
    if (cached && now < cached.expiresAt) {
      return cached.value;
    }
  }
  try {
    const raw = await kv.get(WHITELIST_KV_KEY);
    if (!raw) {
      if (!isMockKv(kv)) {
        ROUTER_MEM_CACHE.set(cacheKey, { value: defaultList, expiresAt: now + ROUTER_CACHE_TTL_MS });
      }
      return defaultList;
    }
    const parsed = JSON.parse(raw);
    let list: string[] = Array.isArray(parsed)
      ? parsed.map((s) => String(s).trim().toLowerCase()).filter((s) => s.length > 0 && !s.startsWith('#'))
      : [];
    if (defaultEmail && isValidEmail(defaultEmail)) {
      const defClean = defaultEmail.trim().toLowerCase();
      if (!list.includes(defClean)) {
        list.push(defClean);
      }
    }
    if (!isMockKv(kv)) {
      ROUTER_MEM_CACHE.set(cacheKey, { value: list, expiresAt: now + ROUTER_CACHE_TTL_MS });
    }
    return list;
  } catch (err) {
    console.warn('[EmailRouter] Failed to parse whitelist from KV:', err);
    return defaultList;
  }
}

export async function setWhitelist(kv: any, list: string[]): Promise<boolean> {
  if (!kv || typeof kv.put !== 'function') return false;
  try {
    const cleanList = Array.from(
      new Set(
        list
          .map((k) => k.trim().toLowerCase())
          .filter((k) => k.length > 0 && !k.startsWith('#'))
      )
    );
    const current = await getWhitelist(kv);
    if (
      current.length === cleanList.length &&
      cleanList.every((k, i) => k === current[i])
    ) {
      return true;
    }
    await kv.put(WHITELIST_KV_KEY, JSON.stringify(cleanList));
    ROUTER_MEM_CACHE.delete('whitelist');
    return true;
  } catch (err) {
    console.error('[EmailRouter] Failed to save whitelist to KV:', err);
    return false;
  }
}

export async function appendWhitelist(
  kv: any,
  newItems: string[],
  defaultEmail?: string
): Promise<{ success: boolean; totalCount: number; addedCount: number; allItems: string[] }> {
  const current = await getWhitelist(kv, defaultEmail);
  const currentLower = new Set(current.map((k) => k.toLowerCase().trim()));
  const toAdd: string[] = [];

  for (const item of newItems) {
    const trimmed = item.trim().toLowerCase();
    if (trimmed && !trimmed.startsWith('#') && !currentLower.has(trimmed)) {
      toAdd.push(trimmed);
      currentLower.add(trimmed);
    }
  }

  if (toAdd.length === 0) {
    return {
      success: true,
      totalCount: current.length,
      addedCount: 0,
      allItems: current,
    };
  }

  const merged = [...current, ...toAdd];
  const success = await setWhitelist(kv, merged);
  return {
    success,
    totalCount: merged.length,
    addedCount: toAdd.length,
    allItems: merged,
  };
}

export async function resetWhitelist(kv: any): Promise<boolean> {
  if (!kv || typeof kv.delete !== 'function') return false;
  try {
    await kv.delete(WHITELIST_KV_KEY);
    ROUTER_MEM_CACHE.delete('whitelist');
    return true;
  } catch {
    return false;
  }
}

export function isSenderWhitelisted(sender: string, whitelist: string[]): boolean {
  if (!sender || !whitelist || whitelist.length === 0) return false;
  const cleanSender = extractCleanEmail(sender).toLowerCase().trim();
  if (!cleanSender) return false;
  const senderDomain = cleanSender.includes('@') ? cleanSender.split('@')[1] : '';

  for (const item of whitelist) {
    const cleanItem = item.toLowerCase().trim().replace(/^['"]|['"]$/g, '');
    if (!cleanItem) continue;
    // Exact email match
    if (cleanItem === cleanSender) return true;
    // Domain match: e.g. "@gmail.com" or "gmail.com" (strictly require @ prefix or valid dot-domain to prevent single-word wildcards)
    let domainPattern = '';
    if (cleanItem.startsWith('@')) {
      domainPattern = cleanItem.slice(1);
    } else if (cleanItem.includes('.') && !cleanItem.includes('@')) {
      domainPattern = cleanItem;
    }
    if (domainPattern && senderDomain && domainPattern === senderDomain) return true;
  }
  return false;
}

export async function getRecentInboundSenders(kv: any): Promise<string[]> {
  if (!kv || typeof kv.get !== 'function') return [];
  try {
    const raw = await kv.get(RECENT_INBOUND_KV_KEY);
    if (!raw) return [];
    const list = JSON.parse(raw);
    return Array.isArray(list) ? list.filter((e) => typeof e === 'string' && isValidEmail(e)) : [];
  } catch {
    return [];
  }
}

export async function recordRecentInboundSender(kv: any, sender: string): Promise<boolean> {
  if (!kv || typeof kv.put !== 'function' || !sender) return false;
  const clean = extractCleanEmail(sender).trim().toLowerCase();
  if (!isValidEmail(clean)) return false;
  try {
    const current = await getRecentInboundSenders(kv);
    if (current[0]?.toLowerCase() === clean) return true;
    const filtered = current.filter((s) => s.toLowerCase() !== clean);
    const updated = [clean, ...filtered].slice(0, 5);
    await kv.put(RECENT_INBOUND_KV_KEY, JSON.stringify(updated), { expirationTtl: 30 * 86400 });
    return true;
  } catch (err) {
    console.warn('[EmailRouter] Failed to record recent inbound sender:', err);
    return false;
  }
}

export async function getRecentOutboundRecipients(kv: any): Promise<string[]> {
  if (!kv || typeof kv.get !== 'function') return [];
  try {
    const raw = await kv.get(RECENT_OUTBOUND_KV_KEY);
    if (!raw) return [];
    const list = JSON.parse(raw);
    return Array.isArray(list) ? list.filter((e) => typeof e === 'string' && isValidEmail(e)) : [];
  } catch {
    return [];
  }
}

export async function recordRecentOutboundRecipient(kv: any, recipient: string): Promise<boolean> {
  if (!kv || typeof kv.put !== 'function' || !recipient) return false;
  const clean = extractCleanEmail(recipient).trim().toLowerCase();
  if (!isValidEmail(clean)) return false;
  try {
    const current = await getRecentOutboundRecipients(kv);
    if (current[0]?.toLowerCase() === clean) return true;
    const filtered = current.filter((s) => s.toLowerCase() !== clean);
    const updated = [clean, ...filtered].slice(0, 5);
    await kv.put(RECENT_OUTBOUND_KV_KEY, JSON.stringify(updated), { expirationTtl: 30 * 86400 });
    return true;
  } catch (err) {
    console.warn('[EmailRouter] Failed to record recent outbound recipient:', err);
    return false;
  }
}

export type RecipientSource = 'whitelist' | 'outbound' | 'inbound';

export interface RecipientContact {
  address: string;
  source: RecipientSource;
}

export interface RecipientPickerPools {
  defaultList: RecipientContact[];
  whitelist: RecipientContact[];
  recent: RecipientContact[];
}

export const MAX_PICKER_WHITELIST = 50;
export const MAX_PICKER_RECENT = 30;

export interface SuggestedRecipient {
  address: string;
  source: RecipientSource;
  label: string;
}

function normalizeCandidateEmail(raw: string): string {
  return (extractCleanEmail(raw) || raw).trim().toLowerCase();
}

export async function buildRecipientPickerPools(options: {
  kv: any;
  defaultEmail?: string;
  db?: D1Database;
  partitionKey?: string;
  excludeAddress?: string;
}): Promise<RecipientPickerPools> {
  const { kv, defaultEmail, db, partitionKey, excludeAddress } = options;
  const exclude = excludeAddress ? normalizeCandidateEmail(excludeAddress) : '';

  const [rawWhitelist, kvOutbound, d1Outbound, d1Inbound] = await Promise.all([
    getWhitelist(kv, defaultEmail),
    getRecentOutboundRecipients(kv),
    db ? getRecentOutboundContactsFromDb(db, partitionKey, MAX_PICKER_RECENT) : Promise.resolve([]),
    db ? getRecentInboundContactsFromDb(db, partitionKey, MAX_PICKER_RECENT) : Promise.resolve([]),
  ]);

  const kvInbound = d1Inbound.length > 0 ? [] : await getRecentInboundSenders(kv);

  // 1. Whitelist pool (valid specific email addresses only, preserving order)
  const whitelist: RecipientContact[] = [];
  const wlSeen = new Set<string>();
  for (const item of rawWhitelist) {
    if (whitelist.length >= MAX_PICKER_WHITELIST) break;
    const clean = normalizeCandidateEmail(item);
    if (isValidEmail(clean) && clean !== exclude && !wlSeen.has(clean)) {
      wlSeen.add(clean);
      whitelist.push({ address: clean, source: 'whitelist' });
    }
  }

  // 2. Build timestamped outbound list (KV realtime + D1 archive)
  const now = Date.now();
  const d1OutboundMap = new Map<string, number>();
  for (const row of d1Outbound) {
    const clean = normalizeCandidateEmail(row.address);
    if (isValidEmail(clean) && clean !== exclude) {
      const prev = d1OutboundMap.get(clean);
      if (prev === undefined || row.latestAt > prev) d1OutboundMap.set(clean, row.latestAt);
    }
  }

  const outboundScored = new Map<string, number>();
  // KV entries are most recent real-time sends; boost them above D1 entries if missing or newer
  const maxD1Ts = Math.max(
    ...d1Outbound.map((r) => r.latestAt || 0),
    ...d1Inbound.map((r) => r.latestAt || 0),
    0
  );
  const kvBaseTs = Math.max(now, maxD1Ts) + 10_000;
  kvOutbound.forEach((item, idx) => {
    const clean = normalizeCandidateEmail(item);
    if (isValidEmail(clean) && clean !== exclude && !outboundScored.has(clean)) {
      const d1Ts = d1OutboundMap.get(clean);
      // If present in D1, use actual timestamp unless KV has newer real-time entry not yet in D1
      outboundScored.set(clean, d1Ts !== undefined ? d1Ts : kvBaseTs - idx);
    }
  });
  for (const [clean, ts] of d1OutboundMap.entries()) {
    if (!outboundScored.has(clean)) {
      outboundScored.set(clean, ts);
    }
  }

  const orderedOutbound = Array.from(outboundScored.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([address, latestAt]) => ({ address, latestAt, source: 'outbound' as const }));

  // 3. Build timestamped inbound list (prefer D1 archive, fallback to KV)
  const inboundScored = new Map<string, number>();
  if (d1Inbound.length > 0) {
    for (const row of d1Inbound) {
      const clean = normalizeCandidateEmail(row.address);
      if (isValidEmail(clean) && clean !== exclude) {
        const prev = inboundScored.get(clean);
        if (prev === undefined || row.latestAt > prev) inboundScored.set(clean, row.latestAt);
      }
    }
  } else {
    const kvInBaseTs = kvBaseTs - 5_000;
    kvInbound.forEach((item, idx) => {
      const clean = normalizeCandidateEmail(item);
      if (isValidEmail(clean) && clean !== exclude && !inboundScored.has(clean)) {
        inboundScored.set(clean, kvInBaseTs - idx);
      }
    });
  }

  const orderedInbound = Array.from(inboundScored.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([address, latestAt]) => ({ address, latestAt, source: 'inbound' as const }));

  // 4. Merged recent contacts pool (outbound + inbound, sorted by latestAt DESC, deduplicated)
  const combined = [...orderedOutbound, ...orderedInbound].sort((a, b) => {
    if (b.latestAt !== a.latestAt) return b.latestAt - a.latestAt;
    if (a.source === b.source) return 0;
    return a.source === 'outbound' ? -1 : 1;
  });

  const recent: RecipientContact[] = [];
  const recentSeen = new Set<string>();
  for (const entry of combined) {
    if (recent.length >= MAX_PICKER_RECENT) break;
    if (!recentSeen.has(entry.address)) {
      recentSeen.add(entry.address);
      recent.push({ address: entry.address, source: entry.source });
    }
  }

  // 5. Default compact quick-pick list:
  //    Top 1 whitelist + Top 1 recent outbound + Top 1 recent inbound (deduplicated)
  const defaultList: RecipientContact[] = [];
  const defaultSeen = new Set<string>();

  if (whitelist.length > 0) {
    defaultSeen.add(whitelist[0].address);
    defaultList.push(whitelist[0]);
  }

  for (const out of orderedOutbound) {
    if (!defaultSeen.has(out.address)) {
      defaultSeen.add(out.address);
      defaultList.push({ address: out.address, source: 'outbound' });
      break;
    }
  }

  for (const inb of orderedInbound) {
    if (!defaultSeen.has(inb.address)) {
      defaultSeen.add(inb.address);
      defaultList.push({ address: inb.address, source: 'inbound' });
      break;
    }
  }

  return { defaultList, whitelist, recent };
}

export async function getSuggestedRecipients(
  kv: any,
  defaultEmail?: string,
  db?: D1Database,
  partitionKey?: string
): Promise<SuggestedRecipient[]> {
  const pools = await buildRecipientPickerPools({ kv, defaultEmail, db, partitionKey });
  return pools.defaultList.map((item) => ({
    address: item.address,
    source: item.source,
    label: `${item.source === 'whitelist' ? '⭐' : item.source === 'outbound' ? '📤' : '📥'} ${item.address}`,
  }));
}

// ======================== KV Dynamic Custom Category Tags ========================

export const CUSTOM_TAGS_KV_KEY = 'config:sys:custom_tags';

export async function getCustomTags(kv: any): Promise<string[]> {
  if (!kv || typeof kv.get !== 'function') return [];
  const cacheKey = 'custom_tags';
  const now = Date.now();
  if (!isMockKv(kv)) {
    const cached = ROUTER_MEM_CACHE.get(cacheKey);
    if (cached && now < cached.expiresAt) {
      return cached.value;
    }
  }
  try {
    const raw = await kv.get(CUSTOM_TAGS_KV_KEY);
    if (!raw) {
      if (!isMockKv(kv)) {
        ROUTER_MEM_CACHE.set(cacheKey, { value: [], expiresAt: now + ROUTER_CACHE_TTL_MS });
      }
      return [];
    }
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    const result = Array.isArray(parsed)
      ? parsed.map((t) => String(t).trim()).filter(Boolean)
      : [];
    if (!isMockKv(kv)) {
      ROUTER_MEM_CACHE.set(cacheKey, { value: result, expiresAt: now + ROUTER_CACHE_TTL_MS });
    }
    return result;
  } catch (err) {
    console.warn('[EmailRouter] Failed to parse custom tags from KV:', err);
    return [];
  }
}

export async function getAllActiveTags(kv: any): Promise<string[]> {
  const custom = await getCustomTags(kv);
  return Array.from(new Set([...PRIMARY_TAGS, ...custom]));
}

export async function addCustomTag(kv: any, tag: string): Promise<boolean> {
  if (!kv || typeof kv.put !== 'function') return false;
  const clean = tag.trim().replace(/[#\s]/g, '');
  if (!clean || clean.length > 10) return false;
  const current = await getCustomTags(kv);
  if (current.includes(clean) || (PRIMARY_TAGS as readonly string[]).includes(clean as any)) {
    return true;
  }
  const updated = [...current, clean];
  await kv.put(CUSTOM_TAGS_KV_KEY, JSON.stringify(updated));
  ROUTER_MEM_CACHE.delete('custom_tags');
  return true;
}

export async function deleteCustomTag(kv: any, tag: string): Promise<boolean> {
  if (!kv || typeof kv.put !== 'function') return false;
  const clean = tag.trim();
  const current = await getCustomTags(kv);
  if (!current.includes(clean)) return false;
  const updated = current.filter((t) => t !== clean);
  await kv.put(CUSTOM_TAGS_KV_KEY, JSON.stringify(updated));
  ROUTER_MEM_CACHE.delete('custom_tags');
  return true;
}

// ======================== KV Dynamic Config & Secret Masking ========================

export const DYNAMIC_CONFIG_PREFIX = 'config:sys:';

/**
 * Mask sensitive secrets for safe display in Telegram cards
 * e.g. "minimax-123456789" => "min***6789"
 */
export function maskSecret(secret?: string | null): string {
  if (!secret || !secret.trim()) return '⚪ 未配置';
  const clean = secret.trim();
  if (clean.length <= 6) return '******';
  const prefix = clean.slice(0, 3);
  const suffix = clean.slice(-4);
  return `${prefix}***${suffix}`;
}

export async function getDynamicConfig(kv: any, key: string): Promise<string | null> {
  if (!kv || typeof kv.get !== 'function') return null;
  const cleanKey = key.toLowerCase().trim();
  const cacheKey = `config:${cleanKey}`;
  const now = Date.now();
  if (!isMockKv(kv)) {
    const cached = ROUTER_MEM_CACHE.get(cacheKey);
    if (cached && now < cached.expiresAt) {
      return cached.value;
    }
  }
  try {
    const val = await kv.get(`${DYNAMIC_CONFIG_PREFIX}${cleanKey}`);
    const result = val ? String(val).trim() : null;
    if (!isMockKv(kv)) {
      ROUTER_MEM_CACHE.set(cacheKey, { value: result, expiresAt: now + ROUTER_CACHE_TTL_MS });
    }
    return result;
  } catch (err) {
    console.error(`[EmailRouter] Error getting dynamic config for ${key}:`, err);
    return null;
  }
}

export async function setDynamicConfig(kv: any, key: string, value: string): Promise<boolean> {
  if (!kv || typeof kv.put !== 'function') return false;
  const cleanKey = key.toLowerCase().trim();
  try {
    await kv.put(`${DYNAMIC_CONFIG_PREFIX}${cleanKey}`, value.trim());
    ROUTER_MEM_CACHE.delete(`config:${cleanKey}`);
    return true;
  } catch (err) {
    console.error(`[EmailRouter] Error setting dynamic config for ${key}:`, err);
    return false;
  }
}

export async function deleteDynamicConfig(kv: any, key: string): Promise<boolean> {
  if (!kv || typeof kv.delete !== 'function') return false;
  const cleanKey = key.toLowerCase().trim();
  try {
    await kv.delete(`${DYNAMIC_CONFIG_PREFIX}${cleanKey}`);
    ROUTER_MEM_CACHE.delete(`config:${cleanKey}`);
    return true;
  } catch (err) {
    console.error(`[EmailRouter] Error deleting dynamic config for ${key}:`, err);
    return false;
  }
}

/**
 * Resolve effective Gmail (+tag) alias forwarding flag:
 * KV `enable_gmail_aliases` takes precedence over `env.ENABLE_GMAIL_ALIASES` (defaults to true when unset).
 */
export async function resolveEffectiveGmailAliasesEnabled(
  kv: any,
  env?: { ENABLE_GMAIL_ALIASES?: string | boolean }
): Promise<boolean> {
  const dynamicVal = await getDynamicConfig(kv, 'enable_gmail_aliases');
  if (dynamicVal !== null) {
    return dynamicVal.toLowerCase() === 'true';
  }
  if (env?.ENABLE_GMAIL_ALIASES !== undefined) {
    return (
      env.ENABLE_GMAIL_ALIASES !== false &&
      String(env.ENABLE_GMAIL_ALIASES || '').toLowerCase() !== 'false'
    );
  }
  return true;
}

export const OUTBOUND_SEND_MODE_CONFIG_KEY = 'outbound_send_mode';
export const OUTBOUND_REMINDER_DELAY_SEC = 25;
export const OUTBOUND_COUNTDOWN_DELAY_SEC = 15;

export async function getOutboundSendMode(kv: any): Promise<OutboundSendMode> {
  const val = await getDynamicConfig(kv, OUTBOUND_SEND_MODE_CONFIG_KEY);
  return val === 'auto_countdown' ? 'auto_countdown' : 'manual';
}

export async function setOutboundSendMode(kv: any, mode: OutboundSendMode): Promise<boolean> {
  const normalized: OutboundSendMode = mode === 'auto_countdown' ? 'auto_countdown' : 'manual';
  return setDynamicConfig(kv, OUTBOUND_SEND_MODE_CONFIG_KEY, normalized);
}

// ======================== KV Wizard Session Management ========================

export const SETUP_SESSION_KEY = 'session:setup_step';

export function isValidEmail(email: string): boolean {
  if (!email || typeof email !== 'string') return false;
  const clean = email.trim();
  // Basic robust email syntax check
  return /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/.test(
    clean
  );
}

export async function getSetupSession(kv: any): Promise<number | null> {
  if (!kv || typeof kv.get !== 'function') return null;
  try {
    const raw = await kv.get(SETUP_SESSION_KEY);
    if (!raw) return null;
    const num = parseInt(raw, 10);
    return isNaN(num) ? null : num;
  } catch {
    return null;
  }
}

export async function setSetupSession(kv: any, step: number): Promise<void> {
  if (!kv || typeof kv.put !== 'function') return;
  try {
    // 300 seconds TTL (5 minutes timeout)
    await kv.put(SETUP_SESSION_KEY, String(step), { expirationTtl: 300 });
  } catch (err) {
    console.error('[EmailRouter] Error saving setup session:', err);
  }
}

export async function clearSetupSession(kv: any): Promise<void> {
  if (!kv || typeof kv.delete !== 'function') return;
  try {
    await kv.delete(SETUP_SESSION_KEY);
  } catch (err) {
    console.error('[EmailRouter] Error clearing setup session:', err);
  }
}

// ======================== General Interactive Session ========================

export const INTERACTIVE_SESSION_KEY = 'session:interactive_action';

export interface InteractiveSession {
  type:
    | 'select_provider'
    | 'select_model'
    | 'setup_step'
    | 'add_route_prefix'
    | 'add_custom_tag'
    | 'set_ai_key'
    | 'add_keywords'
    | 'set_forward_email'
    | 'reply_email'
    | 'set_resend_key'
    | 'compose_email'
    | 'compose_custom_prefix'
    | 'add_whitelist'
    | 'set_ai_limit'
    | 'export_custom_date'
    | 'export_sender_input'
    | 'export_keyword_input'
    | 'export_route_input'
    | 'inbox_custom_date'
    | 'inbox_sender_input'
    | 'inbox_keyword_input'
    | 'inbox_route_input'
    | 'edit_sender_profile'
    | 'edit_sender_profile_bulk';
  step?: number;
  provider?: string;
  tag?: string;
  limitField?: 'timeout' | 'context' | 'tokens';
  createdAt?: number;
  confirmNonce?: string;
  // Outbound email reply session fields
  replyId?: string;
  fromRoute?: string;
  targetSender?: string;
  subject?: string;
  messageId?: string;
  // Outbound email compose wizard fields
  composeStep?: 'input_to' | 'input_subject' | 'input_body' | 'confirm';
  composeFrom?: string;
  composeTo?: string;
  composeSubject?: string;
  composeBody?: string;
  suggestedRecipients?: string[];
  recipientPools?: RecipientPickerPools;
  // Reply wizard: pending body awaiting confirmation
  replyBody?: string;
  replyStep?: 'confirm';
  // Per-message outbound metadata toggle state
  outboundPrefs?: OutboundIncludePrefs;
  // Auto-countdown send pause flag (when user clicks Pause or edits attachments/toggles)
  autoSendPaused?: boolean;
  // Sender profile editor context
  editingProfilePrefix?: string;
  editingProfileField?: SenderProfileField;
}

export async function getInteractiveSession(kv: any): Promise<InteractiveSession | null> {
  if (!kv || typeof kv.get !== 'function') return null;
  try {
    const raw = await kv.get(INTERACTIVE_SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as InteractiveSession;
  } catch {
    return null;
  }
}

export async function setInteractiveSession(
  kv: any,
  session: InteractiveSession
): Promise<void> {
  if (!kv || typeof kv.put !== 'function') return;
  try {
    const payload = { ...session, createdAt: session.createdAt || Date.now() };
    const longLivedTypes = new Set([
      'compose_email',
      'reply_email',
      'edit_sender_profile',
      'edit_sender_profile_bulk',
    ]);
    const ttl = longLivedTypes.has(session.type) ? 1800 : 300;
    await kv.put(INTERACTIVE_SESSION_KEY, JSON.stringify(payload), { expirationTtl: ttl });
  } catch (err) {
    console.error('[EmailRouter] Error saving interactive session:', err);
  }
}

export async function clearInteractiveSession(kv: any): Promise<void> {
  if (!kv || typeof kv.delete !== 'function') return;
  try {
    await kv.delete(INTERACTIVE_SESSION_KEY);
  } catch (err) {
    console.error('[EmailRouter] Error clearing interactive session:', err);
  }
}

// ======================== Effective AI Config Resolver ========================

export interface EffectiveAiConfig {
  provider: string;
  apiKey: string;
  model: string;
  baseUrl?: string;
  isConfigured: boolean;
  source: 'kv' | 'env' | 'default';
  isFreeOrNoKey: boolean;
}

export async function getEffectiveAiConfig(
  env: any,
  kv: any
): Promise<EffectiveAiConfig> {
  // 1. Resolve Provider
  const dynamicProvider = await getDynamicConfig(kv, 'ai_provider');
  let provider = (dynamicProvider || env?.AI_PROVIDER || '').toLowerCase().trim();

  // Auto-detect provider if not explicitly defined
  if (!provider) {
    const dynamicMmx = await getDynamicConfig(kv, 'minimax_api_key');
    if (dynamicMmx || env?.MINIMAX_API_KEY) {
      provider = 'minimax';
    } else if (env?.DEEPSEEK_API_KEY) {
      provider = 'deepseek';
    } else if (env?.GROQ_API_KEY) {
      provider = 'groq';
    } else if (env?.OPENAI_API_KEY) {
      provider = 'openai';
    } else if (env?.GEMINI_API_KEY) {
      provider = 'gemini';
    } else if (env?.ANTHROPIC_API_KEY) {
      provider = 'claude';
    } else if (env?.OPENROUTER_API_KEY) {
      provider = 'openrouter';
    } else if (env?.AI) {
      provider = 'workers-ai';
    } else {
      provider = 'workers-ai';
    }
  }

  // 2. Resolve API Key
  const dynamicApiKey = await getDynamicConfig(kv, 'ai_api_key');
  const dynamicMinimaxKey = await getDynamicConfig(kv, 'minimax_api_key');
  let apiKey = '';
  let keySource: 'kv' | 'env' | 'default' = 'default';

  if (dynamicApiKey) {
    apiKey = dynamicApiKey.trim();
    keySource = 'kv';
  } else if (provider === 'minimax' && dynamicMinimaxKey) {
    apiKey = dynamicMinimaxKey.trim();
    keySource = 'kv';
  } else if (env?.AI_API_KEY) {
    apiKey = env.AI_API_KEY.trim();
    keySource = 'env';
  } else {
    // Check provider-specific env keys
    switch (provider) {
      case 'deepseek':
        apiKey = env?.DEEPSEEK_API_KEY?.trim() || '';
        break;
      case 'groq':
        apiKey = env?.GROQ_API_KEY?.trim() || '';
        break;
      case 'openai':
        apiKey = env?.OPENAI_API_KEY?.trim() || '';
        break;
      case 'gemini':
        apiKey = env?.GEMINI_API_KEY?.trim() || '';
        break;
      case 'claude':
        apiKey = env?.ANTHROPIC_API_KEY?.trim() || '';
        break;
      case 'openrouter':
        apiKey = env?.OPENROUTER_API_KEY?.trim() || '';
        break;
      case 'minimax':
        apiKey = env?.MINIMAX_API_KEY?.trim() || '';
        break;
      default:
        apiKey = '';
        break;
    }
    if (apiKey) keySource = 'env';
  }

  // 3. Resolve Model
  const dynamicModel = await getDynamicConfig(kv, 'ai_model');
  let model = dynamicModel || env?.AI_MODEL || '';
  if (!model && provider === 'minimax') {
    model = env?.MINIMAX_MODEL || '';
  }
  // Auto-upgrade retired / sunsetted MiniMax models
  if (
    provider === 'minimax' &&
    (model === 'MiniMax-Text-01' ||
      model === 'abab6.5s-chat' ||
      model === 'abab6.5-chat' ||
      model === 'MiniMax-M2.7' ||
      model === 'MiniMax-M2.7-highspeed')
  ) {
    model = 'MiniMax-M3.1-Flash';
  }

  // 4. Resolve Base URL
  const dynamicBaseUrl = await getDynamicConfig(kv, 'ai_base_url');
  let baseUrl = dynamicBaseUrl || env?.AI_BASE_URL || '';
  if (!baseUrl && provider === 'minimax') {
    baseUrl = env?.MINIMAX_API_URL || '';
  }

  const isFreeOrNoKey = provider === 'workers-ai';
  const isConfigured = isFreeOrNoKey ? Boolean(env?.AI) : Boolean(apiKey);

  return {
    provider,
    apiKey,
    model,
    baseUrl: baseUrl || undefined,
    isConfigured,
    source: keySource,
    isFreeOrNoKey,
  };
}

// ======================== Effective AI Limits Resolver ========================

export interface EffectiveAiLimits extends AiLimitsConfig {
  sources: {
    timeoutMs: 'kv' | 'env' | 'default';
    maxContextChars: 'kv' | 'env' | 'default';
    maxOutputTokens: 'kv' | 'env' | 'default';
  };
}

export function parseBoundedPositiveInt(
  raw: unknown,
  min: number,
  max: number
): number | null {
  if (raw === undefined || raw === null || raw === '') return null;
  const num = Number(String(raw).trim());
  if (!Number.isFinite(num) || num <= 0) return null;
  return Math.min(max, Math.max(min, Math.round(num)));
}

export async function getEffectiveAiLimits(
  env: any,
  kv: any
): Promise<EffectiveAiLimits> {
  const [kvTimeout, kvContext, kvTokens] = await Promise.all([
    getDynamicConfig(kv, 'ai_timeout_ms'),
    getDynamicConfig(kv, 'ai_max_context_chars'),
    getDynamicConfig(kv, 'ai_max_output_tokens'),
  ]);

  let timeoutMs = DEFAULT_AI_LIMITS.timeoutMs;
  let timeoutSource: 'kv' | 'env' | 'default' = 'default';
  const parsedKvTimeout = parseBoundedPositiveInt(kvTimeout, AI_LIMIT_BOUNDS.timeoutMs.min, AI_LIMIT_BOUNDS.timeoutMs.max);
  const parsedEnvTimeout = parseBoundedPositiveInt(env?.AI_TIMEOUT_MS, AI_LIMIT_BOUNDS.timeoutMs.min, AI_LIMIT_BOUNDS.timeoutMs.max);
  if (parsedKvTimeout !== null) {
    timeoutMs = parsedKvTimeout;
    timeoutSource = 'kv';
  } else if (parsedEnvTimeout !== null) {
    timeoutMs = parsedEnvTimeout;
    timeoutSource = 'env';
  }

  let maxContextChars = DEFAULT_AI_LIMITS.maxContextChars;
  let contextSource: 'kv' | 'env' | 'default' = 'default';
  const parsedKvContext = parseBoundedPositiveInt(kvContext, AI_LIMIT_BOUNDS.maxContextChars.min, AI_LIMIT_BOUNDS.maxContextChars.max);
  const parsedEnvContext = parseBoundedPositiveInt(env?.AI_MAX_CONTEXT_CHARS, AI_LIMIT_BOUNDS.maxContextChars.min, AI_LIMIT_BOUNDS.maxContextChars.max);
  if (parsedKvContext !== null) {
    maxContextChars = parsedKvContext;
    contextSource = 'kv';
  } else if (parsedEnvContext !== null) {
    maxContextChars = parsedEnvContext;
    contextSource = 'env';
  }

  let maxOutputTokens = DEFAULT_AI_LIMITS.maxOutputTokens;
  let tokensSource: 'kv' | 'env' | 'default' = 'default';
  const parsedKvTokens = parseBoundedPositiveInt(kvTokens, AI_LIMIT_BOUNDS.maxOutputTokens.min, AI_LIMIT_BOUNDS.maxOutputTokens.max);
  const parsedEnvTokens = parseBoundedPositiveInt(env?.AI_MAX_OUTPUT_TOKENS, AI_LIMIT_BOUNDS.maxOutputTokens.min, AI_LIMIT_BOUNDS.maxOutputTokens.max);
  if (parsedKvTokens !== null) {
    maxOutputTokens = parsedKvTokens;
    tokensSource = 'kv';
  } else if (parsedEnvTokens !== null) {
    maxOutputTokens = parsedEnvTokens;
    tokensSource = 'env';
  }

  return {
    timeoutMs,
    maxContextChars,
    maxOutputTokens,
    sources: {
      timeoutMs: timeoutSource,
      maxContextChars: contextSource,
      maxOutputTokens: tokensSource,
    },
  };
}

export async function resetAiLimits(kv: any): Promise<void> {
  await Promise.all([
    deleteDynamicConfig(kv, 'ai_timeout_ms'),
    deleteDynamicConfig(kv, 'ai_max_context_chars'),
    deleteDynamicConfig(kv, 'ai_max_output_tokens'),
  ]);
}




// ======================== Email Reply Metadata Management ========================

export const EMAIL_REPLY_PREFIX = 'mail:reply:';

/**
 * Save incoming email metadata to KV with 7-day TTL so user can 1-click reply from TG
 */
export async function saveEmailReplyMeta(
  kv: any,
  meta: Omit<EmailReplyMeta, 'id' | 'createdAt'>
): Promise<string> {
  // Cryptographically secure 64-bit random suffix (immune to brute force enumeration)
  const randBytes = new Uint8Array(8);
  crypto.getRandomValues(randBytes);
  const randHex = Array.from(randBytes).map((b) => b.toString(16).padStart(2, '0')).join('');
  const replyId = `r_${Date.now().toString(36)}_${randHex}`;
  if (!kv || typeof kv.put !== 'function') return replyId;
  const payload: EmailReplyMeta = {
    ...meta,
    id: replyId,
    createdAt: Date.now(),
  };
  try {
    // 7 days TTL (604800 seconds)
    await kv.put(`${EMAIL_REPLY_PREFIX}${replyId}`, JSON.stringify(payload), { expirationTtl: 604800 });
  } catch (err) {
    console.warn('[EmailRouter] Full reply meta save failed, retrying compact payload:', err);
    try {
      const compactPayload: EmailReplyMeta = {
        ...payload,
        bodyHtml: payload.bodyHtml ? payload.bodyHtml.slice(0, 300000) : undefined,
        attachments: payload.attachments?.map(({ dataUri: _drop, ...rest }) => rest),
      };
      await kv.put(`${EMAIL_REPLY_PREFIX}${replyId}`, JSON.stringify(compactPayload), { expirationTtl: 604800 });
    } catch (fallbackErr) {
      console.error('[EmailRouter] Error saving email reply meta:', fallbackErr);
    }
  }
  return replyId;
}

/**
 * Retrieve incoming email reply metadata from KV by replyId
 */
export async function getEmailReplyMeta(
  kv: any,
  replyId: string
): Promise<EmailReplyMeta | null> {
  if (!kv || typeof kv.get !== 'function') return null;
  const cleanId = replyId.trim();
  try {
    const raw = await kv.get(`${EMAIL_REPLY_PREFIX}${cleanId}`);
    if (!raw) return null;
    return JSON.parse(raw) as EmailReplyMeta;
  } catch (err) {
    console.error('[EmailRouter] Error getting email reply meta:', err);
    return null;
  }
}

/**
 * Update existing email metadata in KV (e.g. for caching AI summary/translation)
 */
export async function updateEmailReplyMeta(
  kv: any,
  replyId: string,
  updates: Partial<EmailReplyMeta>
): Promise<boolean> {
  if (!kv || typeof kv.put !== 'function' || !replyId) return false;
  const meta = await getEmailReplyMeta(kv, replyId);
  if (!meta) return false;
  const updated: EmailReplyMeta = { ...meta, ...updates };
  try {
    await kv.put(`${EMAIL_REPLY_PREFIX}${replyId.trim()}`, JSON.stringify(updated), {
      expirationTtl: 604800,
    });
    return true;
  } catch (err) {
    console.error('[EmailRouter] Error updating email reply meta:', err);
    return false;
  }
}

/**
 * Ensure an EmailReplyMeta exists in KV for an archived email (re-hydrating from D1 if expired/missing).
 * Preserves existing KV entry (which may hold bodyHtml & attachments) when still present.
 */
export async function ensureEmailReplyMetaFromArchive(
  kv: any,
  record: EmailArchiveRecord
): Promise<EmailReplyMeta> {
  const existing = await getEmailReplyMeta(kv, record.id);
  if (existing) {
    return existing;
  }

  const isOutbound = record.direction === 'outbound';
  const hydrated: EmailReplyMeta = {
    id: record.id,
    from: isOutbound ? record.toAddr : record.fromAddr || record.fromRaw,
    to: isOutbound ? record.fromAddr : record.toAddr,
    subject: record.subject || '',
    messageId: record.messageId || undefined,
    createdAt: record.createdAt || Date.now(),
    bodyText: record.bodyText || record.snippet || '',
    aiSummary: record.aiSummary || undefined,
    aiTranslation: record.aiTranslation || undefined,
  };

  if (kv && typeof kv.put === 'function') {
    try {
      await kv.put(`${EMAIL_REPLY_PREFIX}${record.id}`, JSON.stringify(hydrated), {
        expirationTtl: 604800,
      });
    } catch (err) {
      console.error('[EmailRouter] Failed to hydrate reply meta from archive:', err);
    }
  }

  return hydrated;
}

// ======================== Inbox Browser Session State ========================

export const INBOX_SESSION_KEY = 'session:inbox_browser';

export function createDefaultInboxSessionState(partitionKey?: string): InboxSessionState {
  return {
    partitionKey: resolveDbPartition(partitionKey),
    timePreset: 'all',
    routes: [],
    intents: [],
    direction: 'inbound',
    marketing: 'all',
    auth: 'all',
    pageSize: 6,
    cursorStack: [null],
    currentPage: 0,
    pageIds: [],
  };
}

const VALID_INBOX_TIMES = new Set(['all', 'today', '7d', '30d', '90d', 'custom']);
const VALID_INBOX_AUTH = new Set(['all', 'verified', 'unverified']);

export async function getInboxSessionState(
  kv: any,
  partitionKey?: string
): Promise<InboxSessionState> {
  const effectivePartition = resolveDbPartition(partitionKey);
  const fallback = createDefaultInboxSessionState(effectivePartition);
  if (!kv || typeof kv.get !== 'function') return fallback;
  try {
    const raw = await kv.get(INBOX_SESSION_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<InboxSessionState>;
    const validTime = parsed.timePreset && VALID_INBOX_TIMES.has(parsed.timePreset) ? parsed.timePreset : 'all';
    const validDir = parsed.direction === 'all' || parsed.direction === 'outbound' ? parsed.direction : 'inbound';
    const validMkt = parsed.marketing === 'non_marketing' || parsed.marketing === 'marketing_only' ? parsed.marketing : 'all';
    const validAuth = parsed.auth && VALID_INBOX_AUTH.has(parsed.auth) ? parsed.auth : 'all';
    const validPageSize = parsed.pageSize === 10 || parsed.pageSize === 15 ? parsed.pageSize : 6;
    const cursorStack = Array.isArray(parsed.cursorStack) && parsed.cursorStack.length > 0 ? parsed.cursorStack : [null];
    const currentPage = typeof parsed.currentPage === 'number' && parsed.currentPage >= 0 && parsed.currentPage < cursorStack.length
      ? Math.floor(parsed.currentPage)
      : 0;
    return {
      partitionKey: effectivePartition,
      timePreset: validTime,
      customStartMs: typeof parsed.customStartMs === 'number' ? parsed.customStartMs : undefined,
      customEndMs: typeof parsed.customEndMs === 'number' ? parsed.customEndMs : undefined,
      routes: Array.isArray(parsed.routes) ? parsed.routes.map(String) : [],
      intents: Array.isArray(parsed.intents) ? (parsed.intents as any[]) : [],
      direction: validDir,
      marketing: validMkt,
      auth: validAuth,
      senderOrDomain: typeof parsed.senderOrDomain === 'string' && parsed.senderOrDomain ? parsed.senderOrDomain : undefined,
      keyword: typeof parsed.keyword === 'string' && parsed.keyword ? parsed.keyword : undefined,
      pageSize: validPageSize,
      cursorStack,
      currentPage,
      pageIds: Array.isArray(parsed.pageIds) ? parsed.pageIds.map(String) : [],
      senderSuggestions: Array.isArray(parsed.senderSuggestions) ? parsed.senderSuggestions.map(String) : undefined,
    };
  } catch {
    return fallback;
  }
}

export async function setInboxSessionState(
  kv: any,
  state: InboxSessionState
): Promise<void> {
  if (!kv || typeof kv.put !== 'function') return;
  try {
    await kv.put(INBOX_SESSION_KEY, JSON.stringify(state), { expirationTtl: 3600 });
  } catch (err) {
    console.error('[EmailRouter] Failed to save inbox session state:', err);
  }
}

/**
 * Retrieve effective Resend API Key (KV dynamic config takes priority over env)
 */
export async function getEffectiveResendKey(
  env?: Env,
  kv?: any
): Promise<string | null> {
  const dynamicKey = await getDynamicConfig(kv, 'resend_api_key');
  if (dynamicKey && dynamicKey.trim()) {
    return dynamicKey.trim();
  }
  if (env?.RESEND_API_KEY && env.RESEND_API_KEY.trim()) {
    return env.RESEND_API_KEY.trim();
  }
  return null;
}


/**
 * Retrieve list of available sender identities (with primary routes prioritised)
 */
export async function getAvailableSenderList(
  kv: any,
  defaultDomain = 'example.com'
): Promise<string[]> {
  const cleanDomain = defaultDomain.trim().replace(/^@+/, '') || 'example.com';
  // Primary core identities
  const corePrefixes = ['service', 'support', 'contact'];
  const baselinePrefixes = ['support', 'sales', 'admin'];

  let customPrefixes: string[] = [];
  try {
    const customRules = await listCustomRules(kv);
    customPrefixes = customRules.map((r) => r.prefix.toLowerCase().trim()).filter(Boolean);
  } catch {}

  const merged = Array.from(
    new Set([...corePrefixes, ...customPrefixes, ...baselinePrefixes])
  );

  return merged.map((prefix) => `${prefix}@${cleanDomain}`);
}

// ======================== Export Wizard State & Security Lock ========================

export const EXPORT_FILTER_STATE_KEY = 'session:export_filter';
export const EXPORT_LOCK_KEY = 'lock:export_active';
export const EXPORT_COOLDOWN_KEY = 'lock:export_cooldown';

export async function getExportFilterState(
  kv: any,
  partitionKey?: string
): Promise<ExportFilterOptions> {
  const effectivePartition = resolveDbPartition(partitionKey);
  const fallback = createDefaultExportFilter(effectivePartition);
  if (!kv || typeof kv.get !== 'function') return fallback;
  try {
    const raw = await kv.get(EXPORT_FILTER_STATE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<ExportFilterOptions>;
    return {
      ...fallback,
      ...parsed,
      partitionKey: effectivePartition,
      routes: Array.isArray(parsed.routes) ? parsed.routes : [],
      intents: Array.isArray(parsed.intents) ? parsed.intents : [],
    };
  } catch {
    return fallback;
  }
}

export async function setExportFilterState(
  kv: any,
  filter: ExportFilterOptions
): Promise<void> {
  if (!kv || typeof kv.put !== 'function') return;
  try {
    await kv.put(EXPORT_FILTER_STATE_KEY, JSON.stringify(filter), { expirationTtl: 900 });
  } catch (err) {
    console.error('[EmailRouter] Failed to save export filter state:', err);
  }
}

export async function clearExportFilterState(kv: any): Promise<void> {
  if (!kv || typeof kv.delete !== 'function') return;
  try {
    await kv.delete(EXPORT_FILTER_STATE_KEY);
  } catch (err) {
    console.error('[EmailRouter] Failed to clear export filter state:', err);
  }
}

function generateLockOwnerToken(): string {
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export async function acquireExportLock(
  kv: any,
  now: number = Date.now()
): Promise<{
  acquired: boolean;
  ownerToken?: string;
  reason?: 'busy' | 'cooldown';
  waitSeconds?: number;
}> {
  if (!kv || typeof kv.get !== 'function' || typeof kv.put !== 'function') {
    return { acquired: true, ownerToken: generateLockOwnerToken() };
  }

  try {
    const activeRaw = await kv.get(EXPORT_LOCK_KEY);
    if (activeRaw) {
      const parsed = JSON.parse(activeRaw) as { expiresAt?: number };
      if (parsed?.expiresAt && parsed.expiresAt > now) {
        return {
          acquired: false,
          reason: 'busy',
          waitSeconds: Math.max(1, Math.ceil((parsed.expiresAt - now) / 1000)),
        };
      }
    }

    const cooldownRaw = await kv.get(EXPORT_COOLDOWN_KEY);
    if (cooldownRaw) {
      const parsed = JSON.parse(cooldownRaw) as { expiresAt?: number };
      if (parsed?.expiresAt && parsed.expiresAt > now) {
        return {
          acquired: false,
          reason: 'cooldown',
          waitSeconds: Math.max(1, Math.ceil((parsed.expiresAt - now) / 1000)),
        };
      }
    }

    const ownerToken = generateLockOwnerToken();
    await kv.put(
      EXPORT_LOCK_KEY,
      JSON.stringify({ expiresAt: now + 45_000, ownerToken }),
      { expirationTtl: 60 }
    );
    return { acquired: true, ownerToken };
  } catch (err) {
    console.error('[EmailRouter] Failed to acquire export lock (Fail-Closed):', err);
    return { acquired: false, reason: 'busy', waitSeconds: 10 };
  }
}

export async function renewExportLock(
  kv: any,
  ownerToken?: string,
  now: number = Date.now()
): Promise<void> {
  if (!kv || !ownerToken || typeof kv.get !== 'function' || typeof kv.put !== 'function') return;
  try {
    const raw = await kv.get(EXPORT_LOCK_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as { ownerToken?: string };
    if (parsed?.ownerToken !== ownerToken) return;
    await kv.put(
      EXPORT_LOCK_KEY,
      JSON.stringify({ expiresAt: now + 45_000, ownerToken }),
      { expirationTtl: 60 }
    );
  } catch {}
}

export async function releaseExportLock(
  kv: any,
  ownerToken?: string,
  now: number = Date.now()
): Promise<void> {
  if (!kv) return;
  try {
    if (typeof kv.delete === 'function') {
      let canDelete = true;
      if (ownerToken && typeof kv.get === 'function') {
        const raw = await kv.get(EXPORT_LOCK_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as { ownerToken?: string };
          if (parsed?.ownerToken && parsed.ownerToken !== ownerToken) {
            canDelete = false;
          }
        }
      }
      if (canDelete) {
        await kv.delete(EXPORT_LOCK_KEY);
      }
    }
    if (typeof kv.put === 'function') {
      await kv.put(EXPORT_COOLDOWN_KEY, JSON.stringify({ expiresAt: now + 5_000 }), {
        expirationTtl: 60,
      });
    }
  } catch (err) {
    console.error('[EmailRouter] Failed to release export lock:', err);
  }
}

// ======================== Sender Profiles, Presets & Outbound Prefs ========================

export const DEFAULT_SENDER_PROFILE_ID = '__default__';
export const SENDER_PROFILE_KV_PREFIX = 'outbound_profile:';
export const OUTBOUND_PREFS_KV_PREFIX = 'outbound_prefs:';

export function extractRoutePrefix(emailOrPrefix: string): string {
  const raw = (emailOrPrefix || '').trim().toLowerCase();
  if (!raw || raw === DEFAULT_SENDER_PROFILE_ID) return DEFAULT_SENDER_PROFILE_ID;
  const clean = extractCleanEmail(raw).toLowerCase();
  const atIdx = clean.indexOf('@');
  return (atIdx !== -1 ? clean.slice(0, atIdx) : clean).trim() || DEFAULT_SENDER_PROFILE_ID;
}

export function createDefaultOutboundPrefs(): OutboundIncludePrefs {
  return {
    includeDisplayName: true,
    includeSignature: false,
    includeFooter: false,
    includeGreeting: false,
    includeReplyTo: false,
    includeBcc: false,
  };
}

export function hasSignatureContent(profile?: SenderProfile | null): boolean {
  if (!profile) return false;
  return Boolean(
    (profile.closing && profile.closing.trim()) ||
      (profile.signOffName && profile.signOffName.trim()) ||
      (profile.titleOrOrg && profile.titleOrOrg.trim()) ||
      (profile.contactInfo && profile.contactInfo.trim())
  );
}

export function sanitizeIncludePrefsForProfile(
  prefs: OutboundIncludePrefs,
  profile?: SenderProfile | null
): OutboundIncludePrefs {
  return {
    includeDisplayName: Boolean(prefs.includeDisplayName && profile?.displayName?.trim()),
    includeSignature: Boolean(prefs.includeSignature && hasSignatureContent(profile)),
    includeFooter: Boolean(prefs.includeFooter && profile?.footerNote?.trim()),
    includeGreeting: Boolean(prefs.includeGreeting && profile?.greeting?.trim()),
    includeReplyTo: Boolean(prefs.includeReplyTo && profile?.replyTo?.trim()),
    includeBcc: Boolean(prefs.includeBcc && profile?.defaultBcc?.trim()),
  };
}

export async function getRawSenderProfile(kv: any, prefix: string): Promise<SenderProfile | null> {
  if (!kv || typeof kv.get !== 'function') return null;
  const cleanPrefix = extractRoutePrefix(prefix);
  const cacheKey = `sp:${cleanPrefix}`;
  const now = Date.now();
  if (!isMockKv(kv)) {
    const cached = ROUTER_MEM_CACHE.get(cacheKey);
    if (cached && now < cached.expiresAt) {
      return cached.value;
    }
  }
  try {
    const raw = await kv.get(`${SENDER_PROFILE_KV_PREFIX}${cleanPrefix}`);
    const parsed = raw ? (typeof raw === 'string' ? JSON.parse(raw) : raw) : null;
    if (!isMockKv(kv)) {
      ROUTER_MEM_CACHE.set(cacheKey, { value: parsed, expiresAt: now + ROUTER_CACHE_TTL_MS });
    }
    return parsed;
  } catch (err) {
    console.error(`[EmailRouter] Error reading sender profile for ${cleanPrefix}:`, err);
    return null;
  }
}

export async function getSenderProfile(
  kv: any,
  prefix: string
): Promise<{ profile: SenderProfile | null; source: 'custom' | 'default' | 'empty' }> {
  const cleanPrefix = extractRoutePrefix(prefix);
  const direct = await getRawSenderProfile(kv, cleanPrefix);
  if (direct) {
    return { profile: direct, source: 'custom' };
  }
  if (cleanPrefix !== DEFAULT_SENDER_PROFILE_ID) {
    const fallback = await getRawSenderProfile(kv, DEFAULT_SENDER_PROFILE_ID);
    if (fallback) {
      return { profile: fallback, source: 'default' };
    }
  }
  return { profile: null, source: 'empty' };
}

export async function setSenderProfile(
  kv: any,
  prefix: string,
  profile: Partial<SenderProfile>
): Promise<SenderProfile> {
  if (!kv || typeof kv.put !== 'function') throw new Error('KV storage is not available');
  const cleanPrefix = extractRoutePrefix(prefix);
  const trimOpt = (v?: string, maxLen = 500): string | undefined => {
    const s = (v || '').trim().slice(0, maxLen);
    return s || undefined;
  };
  const next: SenderProfile = {
    id: cleanPrefix,
    displayName: trimOpt(profile.displayName, 120),
    replyTo: trimOpt(profile.replyTo, 200),
    defaultBcc: trimOpt(profile.defaultBcc, 500),
    greeting: trimOpt(profile.greeting, 200),
    closing: trimOpt(profile.closing, 120),
    signOffName: trimOpt(profile.signOffName, 120),
    titleOrOrg: trimOpt(profile.titleOrOrg, 160),
    contactInfo: trimOpt(profile.contactInfo, 300),
    footerNote: trimOpt(profile.footerNote, 600),
    updatedAt: Date.now(),
  };
  await kv.put(`${SENDER_PROFILE_KV_PREFIX}${cleanPrefix}`, JSON.stringify(next));
  ROUTER_MEM_CACHE.delete(`sp:${cleanPrefix}`);
  return next;
}

export async function deleteSenderProfile(kv: any, prefix: string): Promise<boolean> {
  if (!kv || typeof kv.delete !== 'function') return false;
  const cleanPrefix = extractRoutePrefix(prefix);
  const existing = await getRawSenderProfile(kv, cleanPrefix);
  if (!existing) return false;
  await kv.delete(`${SENDER_PROFILE_KV_PREFIX}${cleanPrefix}`);
  ROUTER_MEM_CACHE.delete(`sp:${cleanPrefix}`);
  return true;
}

export async function getOutboundPrefs(kv: any, prefix: string): Promise<OutboundIncludePrefs> {
  const defaults = createDefaultOutboundPrefs();
  if (!kv || typeof kv.get !== 'function') return defaults;
  const cleanPrefix = extractRoutePrefix(prefix);
  try {
    const raw = await kv.get(`${OUTBOUND_PREFS_KV_PREFIX}${cleanPrefix}`);
    if (!raw) return defaults;
    const parsed = (typeof raw === 'string' ? JSON.parse(raw) : raw) as Partial<OutboundIncludePrefs>;
    return {
      includeDisplayName: parsed.includeDisplayName ?? defaults.includeDisplayName,
      includeSignature: parsed.includeSignature ?? defaults.includeSignature,
      includeFooter: parsed.includeFooter ?? defaults.includeFooter,
      includeGreeting: parsed.includeGreeting ?? defaults.includeGreeting,
      includeReplyTo: parsed.includeReplyTo ?? defaults.includeReplyTo,
      includeBcc: parsed.includeBcc ?? defaults.includeBcc,
    };
  } catch {
    return defaults;
  }
}

export async function saveOutboundPrefs(
  kv: any,
  prefix: string,
  prefs: OutboundIncludePrefs
): Promise<void> {
  if (!kv || typeof kv.put !== 'function') return;
  const cleanPrefix = extractRoutePrefix(prefix);
  try {
    await kv.put(`${OUTBOUND_PREFS_KV_PREFIX}${cleanPrefix}`, JSON.stringify(prefs));
  } catch (err) {
    console.error(`[EmailRouter] Error saving outbound prefs for ${cleanPrefix}:`, err);
  }
}

export type SenderPresetKey = 'personal' | 'support' | 'business' | 'minimal';

export function getSenderProfilePreset(
  preset: SenderPresetKey,
  prefix?: string
): Omit<SenderProfile, 'id' | 'updatedAt'> {
  const cleanPrefix = prefix && prefix !== DEFAULT_SENDER_PROFILE_ID ? prefix : '';
  const capitalized = cleanPrefix
    ? cleanPrefix.charAt(0).toUpperCase() + cleanPrefix.slice(1)
    : 'Admin';
  switch (preset) {
    case 'personal':
      return {
        displayName: capitalized,
        closing: 'Cheers,',
        signOffName: capitalized,
      };
    case 'support':
      return {
        displayName: `${capitalized} Support`,
        greeting: '您好，感谢您的来信：',
        closing: '祝您生活愉快，',
        signOffName: `${capitalized} 客服团队`,
        titleOrOrg: 'Customer Support',
        footerNote: '如仍有疑问，请直接回复此邮件，我们将尽快为您处理。',
      };
    case 'business':
      return {
        displayName: capitalized,
        closing: 'Best regards,',
        signOffName: capitalized,
        titleOrOrg: 'Business & Partnerships',
        footerNote: 'CONFIDENTIALITY: This message is intended only for the named recipient.',
      };
    case 'minimal':
    default:
      return {
        displayName: capitalized,
      };
  }
}

export function formatBulkProfileTemplate(profile: SenderProfile | null, dict?: any): string {
  const sp = dict?.senderProfile;
  const k = {
    displayName: sp?.labelDisplayName || '署名',
    closing: sp?.labelClosing || '致意',
    signOffName: sp?.labelSignOff || '落款',
    titleOrOrg: sp?.labelTitleOrOrg || '头衔',
    contactInfo: sp?.labelContact || '联系',
    footerNote: sp?.labelFooter || '脚注',
    greeting: sp?.labelGreeting || '开场',
    replyTo: sp?.labelReplyTo || '回信',
    defaultBcc: sp?.labelBcc || '密送',
  };
  return [
    `${k.displayName}: ${profile?.displayName || ''}`,
    `${k.closing}: ${profile?.closing || ''}`,
    `${k.signOffName}: ${profile?.signOffName || ''}`,
    `${k.titleOrOrg}: ${profile?.titleOrOrg || ''}`,
    `${k.contactInfo}: ${profile?.contactInfo || ''}`,
    `${k.footerNote}: ${profile?.footerNote || ''}`,
    `${k.greeting}: ${profile?.greeting || ''}`,
    `${k.replyTo}: ${profile?.replyTo || ''}`,
    `${k.defaultBcc}: ${profile?.defaultBcc || ''}`,
  ].join('\n');
}

const BULK_KEY_ALIASES: Record<string, keyof Omit<SenderProfile, 'id' | 'updatedAt'>> = {
  '署名': 'displayName',
  '发件署名': 'displayName',
  '寄件署名': 'displayName',
  '显示名': 'displayName',
  '致意': 'closing',
  '落款致意': 'closing',
  '落款': 'signOffName',
  '落款人': 'signOffName',
  '头衔': 'titleOrOrg',
  '头衔/团队': 'titleOrOrg',
  '職稱': 'titleOrOrg',
  '職稱/團隊': 'titleOrOrg',
  '联系': 'contactInfo',
  '联系方式': 'contactInfo',
  '聯絡方式': 'contactInfo',
  '脚注': 'footerNote',
  '底部脚注': 'footerNote',
  '底部註腳': 'footerNote',
  '开场': 'greeting',
  '开场白': 'greeting',
  '開場白': 'greeting',
  '回信': 'replyTo',
  '回信地址': 'replyTo',
  '回信地址 (reply-to)': 'replyTo',
  '密送': 'defaultBcc',
  '默认密送': 'defaultBcc',
  '默认密送 (bcc)': 'defaultBcc',
  '預設密送 (bcc)': 'defaultBcc',
  'displayname': 'displayName',
  'display_name': 'displayName',
  'display name': 'displayName',
  'sender name': 'displayName',
  'name': 'displayName',
  'closing': 'closing',
  'signoff': 'signOffName',
  'sign_off': 'signOffName',
  'sign-off': 'signOffName',
  'sign-off name': 'signOffName',
  'signature': 'signOffName',
  'title': 'titleOrOrg',
  'title / team': 'titleOrOrg',
  'org': 'titleOrOrg',
  'contact': 'contactInfo',
  'contact / url': 'contactInfo',
  'footer': 'footerNote',
  'footer note': 'footerNote',
  'greeting': 'greeting',
  'reply-to': 'replyTo',
  'reply_to': 'replyTo',
  'replyto': 'replyTo',
  'bcc': 'defaultBcc',
  'default bcc': 'defaultBcc',
  '表示名': 'displayName',
  '結びの言葉': 'closing',
  '署名者名': 'signOffName',
  '役職・組織': 'titleOrOrg',
  '連絡先・url': 'contactInfo',
  'フッター': 'footerNote',
  '挨拶文': 'greeting',
  '既定 bcc': 'defaultBcc',
  '발신자 이름': 'displayName',
  '맺음말': 'closing',
  '서명자 이름': 'signOffName',
  '직함 / 팀': 'titleOrOrg',
  '연락처 / url': 'contactInfo',
  '바닥글': 'footerNote',
  '인사말': 'greeting',
  '기본 bcc': 'defaultBcc',
  'anzeigename': 'displayName',
  'grußformel': 'closing',
  'signatur-name': 'signOffName',
  'titel / team': 'titleOrOrg',
  'kontakt / url': 'contactInfo',
  'fußzeile': 'footerNote',
  'begrüßung': 'greeting',
  'standard-bcc': 'defaultBcc',
  'nombre visible': 'displayName',
  'despedida': 'closing',
  'firma': 'signOffName',
  'cargo / equipo': 'titleOrOrg',
  'contacto / url': 'contactInfo',
  'pie de página': 'footerNote',
  'saludo': 'greeting',
  'bcc predeterminado': 'defaultBcc',
  'nom affiché': 'displayName',
  'formule de fin': 'closing',
  'titre / équipe': 'titleOrOrg',
  'pied de page': 'footerNote',
  'salutation': 'greeting',
  'bcc par défaut': 'defaultBcc',
  'nome de exibição': 'displayName',
  'assinatura': 'signOffName',
  'cargo / equipe': 'titleOrOrg',
  'contato / url': 'contactInfo',
  'rodapé': 'footerNote',
  'saudação': 'greeting',
  'bcc padrão': 'defaultBcc',
  'имя отправителя': 'displayName',
  'заключение': 'closing',
  'имя в подписи': 'signOffName',
  'должность / команда': 'titleOrOrg',
  'контакты / сайт': 'contactInfo',
  'нижний колонтитул': 'footerNote',
  'приветствие': 'greeting',
  'bcc по умолчанию': 'defaultBcc',
};

const CLEAR_VALUE_TOKENS = new Set(['无', '無', 'none', 'clear', 'null', '-']);

export function parseEmailListInput(raw: string, maxCount = 5): { valid: string[]; invalid?: string } {
  const parts = raw
    .split(/[,，;\n]+/)
    .map((p) => extractCleanEmail(p.trim()))
    .filter(Boolean);
  const valid: string[] = [];
  const seen = new Set<string>();
  for (const p of parts) {
    if (!isValidEmail(p)) {
      return { valid: [], invalid: p };
    }
    const lower = p.toLowerCase();
    if (!seen.has(lower)) {
      seen.add(lower);
      valid.push(p);
      if (valid.length >= maxCount) break;
    }
  }
  return { valid };
}

export function parseBulkProfileTemplate(
  text: string
): { ok: true; profile: Partial<SenderProfile>; matchedKeys: number } | { ok: false; field: string; value: string } {
  const lines = (text || '').split(/\r?\n/);
  const result: Partial<SenderProfile> = {};
  let currentField: keyof Omit<SenderProfile, 'id' | 'updatedAt'> | null = null;
  let matchedKeys = 0;

  for (const line of lines) {
    const colonMatch = line.match(/^\s*([^:：\n]{1,40}?)\s*[:：]\s*(.*)$/);
    if (colonMatch) {
      const candidateKey = colonMatch[1].trim().toLowerCase();
      const mapped = BULK_KEY_ALIASES[candidateKey];
      if (mapped) {
        currentField = mapped;
        matchedKeys++;
        const rawVal = colonMatch[2].trim();
        if (rawVal && !CLEAR_VALUE_TOKENS.has(rawVal.toLowerCase())) {
          result[mapped] = rawVal;
        } else {
          result[mapped] = undefined;
        }
        continue;
      }
    }
    if (currentField && line.trim()) {
      const prev = result[currentField] || '';
      result[currentField] = prev ? `${prev}\n${line.trim()}` : line.trim();
    }
  }

  if (result.replyTo) {
    const cleanReplyTo = extractCleanEmail(result.replyTo);
    if (!isValidEmail(cleanReplyTo)) {
      return { ok: false, field: 'Reply-To', value: result.replyTo };
    }
    result.replyTo = cleanReplyTo;
  }

  if (result.defaultBcc) {
    const parsedBcc = parseEmailListInput(result.defaultBcc, 5);
    if (parsedBcc.invalid) {
      return { ok: false, field: 'BCC', value: parsedBcc.invalid };
    }
    result.defaultBcc = parsedBcc.valid.join(', ') || undefined;
  }

  return { ok: true, profile: result, matchedKeys };
}
