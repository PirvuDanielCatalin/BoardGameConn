'use client';

import Link from 'next/link';
import { Home, RefreshCw, Wifi, WifiOff } from 'lucide-react';
import { useI18n } from '@/i18n/client';
import { usePwa } from '@/components/providers/pwa';

export function OfflineContent() {
  const { t } = useI18n();
  const { isOnline } = usePwa();

  return (
    <div className="container-page py-12 sm:py-20">
      <div className="neo-card relative mx-auto max-w-2xl overflow-hidden bg-cream p-6 text-center sm:p-10">
        <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-mustard/40" aria-hidden="true" />
        <span className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border-[3px] border-ink bg-mustard text-ink shadow-hard">
          {isOnline ? <Wifi className="h-9 w-9" aria-hidden="true" /> : <WifiOff className="h-9 w-9" aria-hidden="true" />}
        </span>
        <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.16em] text-terra">
          {isOnline ? t('pwa.onlineNow') : t('pwa.offlineNow')}
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
          {t('offline.title')}
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
          {t('offline.text')}
        </p>
        <p className="mx-auto mt-2 max-w-lg text-xs font-semibold leading-relaxed text-muted/90">
          {t('offline.hint')}
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="neo-btn neo-btn-primary"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            {t('offline.retry')}
          </button>
          <Link href="/" className="neo-btn neo-btn-secondary">
            <Home className="h-4 w-4" aria-hidden="true" />
            {t('offline.home')}
          </Link>
          <Link href="/jocuri" className="neo-btn neo-btn-secondary">
            {t('offline.games')}
          </Link>
        </div>

        <div className="mt-8 grid gap-2.5 text-left sm:grid-cols-2">
          <div className="rounded-xl border-2 border-ink/15 bg-paper px-3.5 py-3">
            <p className="text-xs font-extrabold text-ink">{t('nav.games')}</p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted">{t('pwa.installText')}</p>
          </div>
          <div className="rounded-xl border-2 border-ink/15 bg-paper px-3.5 py-3">
            <p className="text-xs font-extrabold text-ink">{t('nav.events')}</p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted">{t('events.publicSectionHint')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
