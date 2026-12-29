'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  LOCALE_COOKIE,
  LOCALE_STORAGE_KEY,
  isLocale,
  type Locale,
} from './config';
import { getDictionary, formatTemplate, type DictionaryKey } from './index';

export type TranslateFn = (key: DictionaryKey, vars?: Record<string, string | number>) => string;

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslateFn;
  isPending: boolean;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function readStoredLocale(fallback: Locale): Locale {
  try {
    const match = document.cookie
      .split('; ')
      .find((row) => row.startsWith(`${LOCALE_COOKIE}=`));
    if (match) {
      const cookieValue = decodeURIComponent(match.slice(LOCALE_COOKIE.length + 1));
      if (isLocale(cookieValue)) return cookieValue;
    }
  } catch {
    // Cookies may be unavailable (restricted mode) — fall through to localStorage.
  }
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isLocale(stored)) return stored;
  } catch {
    // localStorage may be unavailable.
  }
  return fallback;
}

export function I18nProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  // Static export always starts with the default locale; restore the visitor's saved choice in the browser.
  useEffect(() => {
    setLocaleState(readStoredLocale(initialLocale));
  }, [initialLocale]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dataset.locale = locale;
  }, [locale]);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      document.cookie = `${LOCALE_COOKIE}=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
      try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
      } catch {
        // localStorage may be unavailable (restricted private mode) — the cookie remains the source of truth.
      }
      setLocaleState(next);
    },
    [locale],
  );

  const dictionary = useMemo(() => getDictionary(locale), [locale]);

  const t = useCallback<TranslateFn>(
    (key, vars) => formatTemplate(dictionary[key] ?? key, vars),
    [dictionary],
  );

  const value = useMemo<I18nContextValue>(
    () => ({ locale, setLocale, t, isPending: false }),
    [locale, setLocale, t],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n trebuie folosit în interiorul <I18nProvider>.');
  }
  return context;
}

export function useT(): TranslateFn {
  return useI18n().t;
}
