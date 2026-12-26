'use client';

import { LOCALES, LOCALE_SHORT_LABELS, type Locale } from '@/i18n/config';
import { useI18n } from '@/i18n/client';

/** Comutatorul RO / EN — salvează preferința în cookie și reîmprospătează server components. */
export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { locale, setLocale, t, isPending } = useI18n();
  return (
    <div
      role="group"
      aria-label={t('header.language')}
      className={`inline-flex items-center rounded-xl border-2 border-ink bg-paper p-0.5 shadow-hard-sm ${isPending ? 'opacity-70' : ''} ${className}`}
    >
      {LOCALES.map((option: Locale) => {
        const active = option === locale;
        return (
          <button
            key={option}
            type="button"
            lang={option}
            onClick={() => setLocale(option)}
            aria-pressed={active}
            title={t('header.language')}
            className={`min-w-[2.6rem] rounded-lg px-2.5 py-1 text-xs font-extrabold uppercase tracking-wide transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
              active ? 'bg-forest text-paper' : 'text-ink hover:bg-mustard/60'
            }`}
          >
            {LOCALE_SHORT_LABELS[option]}
          </button>
        );
      })}
    </div>
  );
}
