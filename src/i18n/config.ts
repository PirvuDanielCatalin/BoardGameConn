export const LOCALES = ['ro', 'en'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'ro';

/** Cookie citit pe server (layout, pagini SSR) pentru a randa în limba aleasă. */
export const LOCALE_COOKIE = 'bgc_lang';

export const LOCALE_STORAGE_KEY = 'bgc:lang';

export const LOCALE_LABELS: Record<Locale, string> = {
  ro: 'Română',
  en: 'English',
};

/** Eticheta scurtă din comutatorul de limbă. */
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

/** Limba cerută explicit (header `x-bgc-locale` sau query `?lang=`), cu fallback pe Accept-Language. */
export function resolveLocaleFromRequest(headers: {
  get(name: string): string | null;
}): Locale {
  const explicit = headers.get('x-bgc-locale');
  if (isLocale(explicit)) return explicit;

  const acceptLanguage = headers.get('accept-language') ?? '';
  if (acceptLanguage) {
    // Respectăm ordinea de preferință: primul tag cunoscut câștigă.
    for (const part of acceptLanguage.split(',')) {
      const tag = part.split(';')[0]?.trim().toLowerCase() ?? '';
      if (tag === 'en' || tag.startsWith('en-')) return 'en';
      if (tag === 'ro' || tag.startsWith('ro-')) return 'ro';
    }
  }
  return DEFAULT_LOCALE;
}
