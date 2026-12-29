'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  CalendarPlus,
  CalendarX2,
  Globe2,
  Loader2,
  RefreshCw,
  Sparkles,
  UserRound,
} from 'lucide-react';
import type { EventListItem } from '@/lib/event-types';
import { useI18n } from '@/i18n/client';
import { useAppAuth } from '@/components/providers/auth';
import { EventCard } from './event-card';

type Tab = 'public' | 'mine';

export function EventsExplorer({ initialPublicEvents }: { initialPublicEvents?: EventListItem[] } = {}) {
  const { t, locale } = useI18n();
  const auth = useAppAuth();

  const [tab, setTab] = useState<Tab>('public');
  const [publicEvents, setPublicEvents] = useState<EventListItem[]>(initialPublicEvents ?? []);
  const [mineEvents, setMineEvents] = useState<EventListItem[]>([]);
  const [publicLoading, setPublicLoading] = useState(initialPublicEvents === undefined);
  const autoLoadedPublic = useRef(false);
  const [publicError, setPublicError] = useState(false);
  const [mineLoading, setMineLoading] = useState(false);
  const [mineLoaded, setMineLoaded] = useState(false);
  const [mineError, setMineError] = useState(false);
  const [reloadMine, setReloadMine] = useState(0);

  const loadPublic = useCallback(async () => {
    setPublicLoading(true);
    setPublicError(false);
    try {
      const headers = await auth.getRequestHeaders(locale);
      const response = await fetch('/api/events', { headers, cache: 'no-store' });
      if (!response.ok) throw new Error('public-events-failed');
      const data = (await response.json()) as { events?: EventListItem[] };
      setPublicEvents(Array.isArray(data.events) ? data.events : []);
    } catch {
      setPublicError(true);
    } finally {
      setPublicLoading(false);
    }
  }, [auth, locale]);

  useEffect(() => {
    if (initialPublicEvents !== undefined || autoLoadedPublic.current || !auth.isLoaded) return;
    autoLoadedPublic.current = true;
    void loadPublic();
  }, [initialPublicEvents, auth.isLoaded, loadPublic]);

  useEffect(() => {
    if (tab !== 'mine' || !auth.isLoaded) return undefined;
    let cancelled = false;
    const load = async () => {
      setMineLoading(true);
      setMineError(false);
      try {
        const headers = await auth.getRequestHeaders(locale);
        const response = await fetch('/api/events?scope=mine', { headers, cache: 'no-store' });
        if (!response.ok) throw new Error('mine-events-failed');
        const data = (await response.json()) as { events?: EventListItem[] };
        if (!cancelled) {
          setMineEvents(Array.isArray(data.events) ? data.events : []);
          setMineLoaded(true);
        }
      } catch {
        if (!cancelled) setMineError(true);
      } finally {
        if (!cancelled) setMineLoading(false);
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [tab, auth, locale, reloadMine]);

  const refresh = () => {
    if (tab === 'public') void loadPublic();
    else setReloadMine((value) => value + 1);
  };

  const isLoading = tab === 'public' ? publicLoading : mineLoading || !auth.isLoaded;
  const hasError = tab === 'public' ? publicError : mineError;
  const events = tab === 'public' ? publicEvents : mineEvents;

  return (
    <div className="container-page py-10 sm:py-14">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="section-eyebrow">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {t('events.eyebrow')}
          </span>
          <h1 className="section-title mt-4">{t('events.title')}</h1>
          <p className="section-subtitle">{t('events.subtitle')}</p>
        </div>
        <Link href="/evenimente/nou" className="neo-btn neo-btn-primary shrink-0 self-start lg:self-auto">
          <CalendarPlus className="h-4 w-4" aria-hidden="true" />
          {t('events.create')}
        </Link>
      </div>

      <div className="mt-8 flex flex-col gap-4 rounded-2xl border-[3px] border-ink bg-cream p-3 shadow-hard sm:flex-row sm:items-center sm:justify-between sm:p-4">
        <div role="tablist" aria-label={t('events.title')} className="inline-flex w-full rounded-xl border-2 border-ink bg-paper p-1 shadow-hard-sm sm:w-auto">
          <button
            type="button"
            role="tab"
            id="tab-public"
            aria-selected={tab === 'public'}
            aria-controls="panel-events"
            onClick={() => setTab('public')}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-extrabold transition sm:flex-none ${
              tab === 'public' ? 'bg-forest text-paper shadow-hard-sm' : 'text-ink hover:bg-mustard/50'
            }`}
          >
            <Globe2 className="h-4 w-4" aria-hidden="true" />
            {t('events.publicTitle')}
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold tabular ${
                tab === 'public' ? 'bg-paper/20 text-paper' : 'bg-ink/10 text-ink'
              }`}
            >
              {tab === 'public' ? publicEvents.length : mineEvents.length}
            </span>
          </button>
          <button
            type="button"
            role="tab"
            id="tab-mine"
            aria-selected={tab === 'mine'}
            aria-controls="panel-events"
            onClick={() => setTab('mine')}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-extrabold transition sm:flex-none ${
              tab === 'mine' ? 'bg-forest text-paper shadow-hard-sm' : 'text-ink hover:bg-mustard/50'
            }`}
          >
            <UserRound className="h-4 w-4" aria-hidden="true" />
            {t('events.mineTitle')}
            {tab === 'mine' || mineLoaded ? (
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold tabular ${
                  tab === 'mine' ? 'bg-paper/20 text-paper' : 'bg-ink/10 text-ink'
                }`}
              >
                {mineEvents.length}
              </span>
            ) : null}
          </button>
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <p className="max-w-md text-xs font-semibold leading-snug text-muted">
            {tab === 'public' ? t('events.publicSectionHint') : t('events.mineSectionHint')}
          </p>
          <button
            type="button"
            onClick={refresh}
            disabled={isLoading}
            aria-label={t('events.refresh')}
            title={t('events.refresh')}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-paper text-ink shadow-hard-sm transition hover:bg-mustard disabled:opacity-60"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div id="panel-events" role="tabpanel" aria-labelledby={tab === 'public' ? 'tab-public' : 'tab-mine'} className="mt-7">
        {hasError ? (
          <div
            role="alert"
            className="mb-5 flex flex-col gap-3 rounded-2xl border-2 border-terra-dark bg-terra/10 px-4 py-3 text-sm font-bold text-terra-dark sm:flex-row sm:items-center sm:justify-between"
          >
            <span>{tab === 'public' ? t('events.loadError') : t('events.loadMineError')}</span>
            <button type="button" onClick={refresh} className="neo-btn neo-btn-secondary neo-btn-sm self-start sm:self-auto">
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              {t('common.retry')}
            </button>
          </div>
        ) : null}

        {isLoading ? (
          <div className="grid gap-5 md:grid-cols-2" aria-live="polite" aria-busy="true">
            {[0, 1].map((key) => (
              <div key={key} className="neo-card flex animate-pulse gap-4 bg-cream/70 p-5">
                <div className="h-[4.5rem] w-[4.5rem] shrink-0 rounded-2xl border-2 border-ink/20 bg-paper" />
                <div className="flex-1 space-y-3">
                  <div className="h-4 w-20 rounded bg-ink/10" />
                  <div className="h-6 w-3/4 rounded bg-ink/15" />
                  <div className="h-4 w-1/2 rounded bg-ink/10" />
                </div>
              </div>
            ))}
            <span className="sr-only">
              {tab === 'public' ? t('events.loading') : t('events.loading')}
            </span>
          </div>
        ) : events.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2">
            {events.map((event) => (
              <EventCard key={event.id} event={event} showVisibility={tab === 'mine'} />
            ))}
          </div>
        ) : tab === 'public' ? (
          <div className="neo-card flex flex-col items-center px-6 py-12 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl border-[3px] border-ink bg-mustard text-ink shadow-hard-sm">
              <CalendarX2 className="h-8 w-8" aria-hidden="true" />
            </span>
            <h2 className="mt-5 font-display text-2xl font-extrabold text-ink">{t('events.publicEmpty')}</h2>
            <Link href="/evenimente/nou" className="neo-btn neo-btn-primary mt-5">
              <CalendarPlus className="h-4 w-4" aria-hidden="true" />
              {t('events.publicEmptyCta')}
            </Link>
          </div>
        ) : (
          <div className="neo-card flex flex-col items-center px-6 py-12 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl border-[3px] border-ink bg-teal text-paper shadow-hard-sm">
              <CalendarPlus className="h-8 w-8" aria-hidden="true" />
            </span>
            <h2 className="mt-5 font-display text-2xl font-extrabold text-ink">{t('events.mineEmpty')}</h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{t('events.mineEmptyText')}</p>
            <Link href="/evenimente/nou" className="neo-btn neo-btn-primary mt-5">
              <CalendarPlus className="h-4 w-4" aria-hidden="true" />
              {t('events.create')}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export { Loader2 };
