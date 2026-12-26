'use client';

import Link from 'next/link';
import { ArrowRight, Compass, Dices, Home, MapPinOff } from 'lucide-react';
import { useI18n } from '@/i18n/client';

export default function NotFound() {
  const { t } = useI18n();
  return (
    <div className="container-page py-12 sm:py-20">
      <div className="neo-card relative mx-auto max-w-3xl overflow-hidden bg-cream p-6 text-center sm:p-10">
        <div className="pointer-events-none absolute -left-10 -top-10 h-36 w-36 rotate-12 rounded-3xl bg-teal/25" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-12 -right-8 h-40 w-40 -rotate-12 rounded-full bg-mustard/40" aria-hidden="true" />

        <div className="relative">
          <div className="mx-auto flex max-w-sm items-center justify-center gap-3" aria-hidden="true">
            <span className="flex h-16 w-16 -rotate-6 items-center justify-center rounded-2xl border-[3px] border-ink bg-mustard font-display text-3xl font-extrabold text-ink shadow-hard-sm">
              4
            </span>
            <span className="flex h-20 w-20 rotate-3 items-center justify-center rounded-full border-[3px] border-ink bg-terra text-cream shadow-hard">
              <MapPinOff className="h-9 w-9" />
            </span>
            <span className="flex h-16 w-64 max-w-[8rem] rotate-6 items-center justify-center rounded-2xl border-[3px] border-ink bg-teal font-display text-3xl font-extrabold text-paper shadow-hard-sm sm:w-20">
              4
            </span>
          </div>

          <p className="mt-6 inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-paper px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-ink">
            <Compass className="h-3.5 w-3.5 text-terra" aria-hidden="true" />
            {t('notFound.code')}
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
            {t('notFound.title')}
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
            {t('notFound.text')}
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/" className="neo-btn neo-btn-primary">
              <Home className="h-4 w-4" aria-hidden="true" />
              {t('notFound.home')}
            </Link>
            <Link href="/jocuri" className="neo-btn neo-btn-secondary">
              <Dices className="h-4 w-4" aria-hidden="true" />
              {t('notFound.games')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
