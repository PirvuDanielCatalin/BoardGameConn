'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useTransition,
  type ReactNode,
} from 'react';
import { useRouter } from 'next/navigation';
import {
  LOCALE_COOKIE,
  LOCALE_STORAGE_KEY,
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

export function I18nProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: ReactNode;
}) {
  const router = useRouter();
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const [isPending, startTransition] = useTransition();

  // Când serverul randează din nou (după router.refresh), preluăm limba din cookie.
  useEffect(() => {
    setLocaleState(initialLocale);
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
        // localStorage poate fi indisponibil (mod privat restrictiv) — cookie-ul rămâne sursa de adevăr.
      }
      setLocaleState(next);
      startTransition(() => {
        router.refresh();
      });
    },
    [locale, router],
  );

  const dictionary = useMemo(() => getDictionary(locale), [locale]);

  const t = useCallback<TranslateFn>(
    (key, vars) => formatTemplate(dictionary[key] ?? key, vars),
    [dictionary],
  );

  const value = useMemo<I18nContextValue>(
    () => ({ locale, setLocale, t, isPending }),
    [locale, setLocale, t, isPending],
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
