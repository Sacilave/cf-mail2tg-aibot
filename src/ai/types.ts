/**
 * =============================================================================
 * Module: src/ai/types.ts
 * Description: Unified type definitions for Multi-Provider AI classification engine.
 * =============================================================================
 */

import type { EmailIntentTag, EmailIntentType } from '../types';

export type AIProviderId =
  | 'workers-ai'
  | 'deepseek'
  | 'groq'
  | 'openai'
  | 'gemini'
  | 'claude'
  | 'openrouter'
  | 'minimax'
  | 'custom';

export interface ModelOption {
  id: string;
  name: string;
  isRecommended?: boolean;
  descriptionZh: string;
  descriptionEn: string;
}

export interface ProviderMetadata {
  id: AIProviderId;
  index: number;
  name: string;
  nameEn?: string;
  badge: string;
  badgeEn?: string;
  isFreeOrNoKey?: boolean;
  defaultModel: string;
  models: ModelOption[];
  defaultBaseUrl?: string;
  descriptionZh: string;
  descriptionEn: string;
}

export interface AiLimitsConfig {
  /** Timeout in milliseconds for AI summarization/translation calls (default: 120000ms = 120s) */
  timeoutMs: number;
  /** Maximum input context characters from email body (default: 50000 chars) */
  maxContextChars: number;
  /** Maximum output tokens requested from LLM (default: 8192 tokens) */
  maxOutputTokens: number;
}

export const DEFAULT_AI_LIMITS: Readonly<AiLimitsConfig> = {
  timeoutMs: 120000,
  maxContextChars: 50000,
  maxOutputTokens: 8192,
};

export const MAX_AI_LIMITS_PRESET: Readonly<AiLimitsConfig> = {
  timeoutMs: 300000,
  maxContextChars: 200000,
  maxOutputTokens: 32768,
};

export const AI_LIMIT_BOUNDS = {
  timeoutMs: { min: 10000, max: 600000 },
  maxContextChars: { min: 1000, max: 500000 },
  maxOutputTokens: { min: 512, max: 65536 },
} as const;

export interface ClassifyEmailOptions {
  provider?: AIProviderId | string;
  apiKey?: string;
  model?: string;
  baseUrl?: string;
  groupId?: string; // MiniMax legacy
  subject: string;
  from: string;
  bodySnippet: string;
  timeoutMs?: number;
  maxContextChars?: number;
  maxOutputTokens?: number;
  /** Cloudflare Workers AI binding (`env.AI`) */
  cfAi?: any;
}

export interface ClassifyEmailResult {
  /** Whether the classification call succeeded */
  success: boolean;
  /** Whether classified as marketing email */
  isMarketing: boolean;
  /** Standard 2-character intent tag */
  intent: EmailIntentTag;
  /** Intent category type */
  intentType: EmailIntentType;
  /** Extracted verification code if present */
  extractedCode?: string;
  /** Reason / explanation */
  reason?: string;
  /** Detailed error if failed */
  error?: string;
  /** Provider used */
  provider: AIProviderId | 'local-regex';
  /** Model used */
  model?: string;
  /** Call duration in milliseconds */
  latencyMs?: number;
}


export interface SummarizeEmailOptions {
  provider?: AIProviderId | string;
  apiKey?: string;
  model?: string;
  baseUrl?: string;
  groupId?: string;
  subject: string;
  from: string;
  bodyText: string;
  targetLangName?: string;
  timeoutMs?: number;
  maxContextChars?: number;
  maxOutputTokens?: number;
  cfAi?: any;
}

export interface SummarizeEmailResult {
  success: boolean;
  summary?: string;
  error?: string;
  provider?: string;
  latencyMs?: number;
}

export interface TranslateEmailOptions {
  provider?: AIProviderId | string;
  apiKey?: string;
  model?: string;
  baseUrl?: string;
  groupId?: string;
  subject: string;
  bodyText: string;
  targetLangName?: string;
  timeoutMs?: number;
  maxContextChars?: number;
  maxOutputTokens?: number;
  cfAi?: any;
}

export interface TranslateEmailResult {
  success: boolean;
  translatedSubject?: string;
  translatedText?: string;
  error?: string;
  provider?: string;
  latencyMs?: number;
}
