import { formatTemplate, getDictionary, type DictionaryKey, type Translator } from '@/i18n';
import type { Locale } from '@/i18n/config';
import { createValidation, firstZodMessage, summarizeZodIssues, type IssueSummary } from './validation';

/** Localized JSON error response, with per-field details. */
export interface ApiErrorBody {
  error: string;
  code: string;
  issues?: IssueSummary[];
  retryAfter?: number;
}

export function apiError(
  locale: Locale,
  code: string,
  message: string,
  extra: { issues?: IssueSummary[]; status?: number; retryAfter?: number; headers?: HeadersInit } = {},
): Response {
  const body: ApiErrorBody = { error: message, code };
  if (extra.issues) body.issues = extra.issues;
  if (extra.retryAfter) body.retryAfter = extra.retryAfter;
  return Response.json(body, {
    status: extra.status ?? 400,
    headers: extra.headers,
  });
}

export function apiMessage(locale: Locale, key: DictionaryKey, vars?: Record<string, string | number>): string {
  return formatTemplate(getDictionary(locale)[key], vars);
}

export function zodErrorResponse(locale: Locale, error: Parameters<typeof summarizeZodIssues>[0], status = 422): Response {
  return apiError(locale, 'INVALID_INPUT', firstZodMessage(error, locale), {
    issues: summarizeZodIssues(error),
    status,
  });
}

/** Extracts the language from the header (`x-bgc-locale`) or from the body; fallback is Romanian. */
export function readRequestLocale(request: Request, body?: unknown): Locale {
  const header = request.headers.get('x-bgc-locale');
  if (header === 'en' || header === 'ro') return header;
  if (body && typeof body === 'object' && 'locale' in body) {
    const value = (body as { locale?: unknown }).locale;
    if (value === 'en' || value === 'ro') return value;
  }
  const cookie = request.headers.get('cookie') ?? '';
  const match = /(?:^|;\s*)bgc_lang=(ro|en)/.exec(cookie);
  if (match) return match[1] as Locale;
  return 'ro';
}

export function validationFor(locale: Locale) {
  return createValidation(locale);
}

export function dictionaryFor(locale: Locale) {
  return getDictionary(locale);
}

export type { Translator };
