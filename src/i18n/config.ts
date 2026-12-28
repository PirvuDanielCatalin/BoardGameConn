export const LOCALES = ['ro', 'en'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'ro';

/** Cookie read on the server (layout, SSR pages) to render in the chosen language. */
export const LOCALE_COOKIE = 'bgc_lang';

export const LOCALE_STORAGE_KEY = 'bgc:lang';

export const LOCALE_LABELS: Record<Locale, string> = {
  ro: 'Română',
  en: 'English',
};

/** The short label in the language switcher. */
export const LOCALE_SHORT_LABELS: Record<Locale, string> = {
  ro: 'RO',
  en: 'EN',
};

export const LOCALE_HTML_LANG: Record<Locale, string> = {
  ro: 'ro',
  en: 'en',
};

export const INTL_LOCALES: Record<Locale, string> = {
  ro: 'ro-RO',
  en: 'en-GB',
};

export function isLocale(value: unknown): value is Locale {
  return value === 'ro' || value === 'en';
}

export function resolveLocale(value: string | null | undefined): Locale {
  if (isLocale(value)) return value;
  return DEFAULT_LOCALE;
}

/** The explicitly requested language (header `x-bgc-locale` or query `?lang=`), falling back to Accept-Language. */
export function resolveLocaleFromRequest(headers: {
  get(name: string): string | null;
}): Locale {
  const explicit = headers.get('x-bgc-locale');
  if (isLocale(explicit)) return explicit;

  const acceptLanguage = headers.get('accept-language') ?? '';
  if (acceptLanguage) {
    // Respect the preference order: the first known tag wins.
    for (const part of acceptLanguage.split(',')) {
      const tag = part.split(';')[0]?.trim().toLowerCase() ?? '';
      if (tag === 'en' || tag.startsWith('en-')) return 'en';
      if (tag === 'ro' || tag.startsWith('ro-')) return 'ro';
    }
  }
  return DEFAULT_LOCALE;
}
