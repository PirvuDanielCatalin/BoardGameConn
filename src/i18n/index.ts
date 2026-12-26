import { DEFAULT_LOCALE, type Locale } from './config';
import { ro, type Dictionary, type DictionaryKey } from './ro';
import { en } from './en';

export * from './config';
export type { Dictionary, DictionaryKey };

export const DICTIONARIES: Record<Locale, Dictionary> = { ro, en };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES[DEFAULT_LOCALE];
}

/** Înlocuiește placeholderele `{nume}` dintr-un șablon. */
export function formatTemplate(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    const value = vars[key];
    return value === undefined || value === null ? match : String(value);
  });
}

export type Translator = (key: DictionaryKey, vars?: Record<string, string | number>) => string;

export function createTranslator(locale: Locale): Translator {
  const dictionary = getDictionary(locale);
  return (key, vars) => formatTemplate(dictionary[key] ?? key, vars);
}
