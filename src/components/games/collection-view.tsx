'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Heart,
  Library,
  Loader2,
  Lock,
  LogIn,
  Sparkles,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import type { Game } from '@/data/games';
import type { CollectionState } from '@/lib/collections';
import { useI18n } from '@/i18n/client';
import { useAppAuth } from '@/components/providers/auth';
import { useCollections } from '@/components/providers/collections';
import { GameCard } from '@/components/games/game-card';

export function CollectionView({ games }: { games: Game[] }) {
  const { t } = useI18n();
  const auth = useAppAuth();
  const collections = useCollections();
  const [tab, setTab] = useState<CollectionState>('p');
  const [notice, setNotice] = useState<string | null>(null);
  const noticeTimer = useRef<number | null>(null);

  const collectionGames = useMemo(
    () => games.filter((game) => collections.collections[game.slug] === 'p'),
    [games, collections.collections],
  );
  const wishlistGames = useMemo(
    () => games.filter((game) => collections.collections[game.slug] === 'w'),
    [games, collections.collections],
  );
  const activeGames = tab === 'p' ? collectionGames : wishlistGames;
  const progress = games.length === 0 ? 0 : Math.round((collectionGames.length / games.length) * 100);

  useEffect(() => {
    return () => {
      if (noticeTimer.current) window.clearTimeout(noticeTimer.current);
    };
  }, []);

  const flash = (message: string) => {
    setNotice(message);
    if (noticeTimer.current) window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNotice(null), 2600);
  };

  const act = async (slug: string, state: CollectionState, message: string) => {
    await collections.toggle(slug, state);
    flash(message);
  };

  const storageLabel =
    collections.storageMode === 'demo'
      ? t('collection.savedDemo')
      : collections.storageMode === 'clerk'
        ? t('collection.savedInClerk')
        : t('collection.savedDemo');

  return (
    <div className="container-page py-10 sm:py-14">
      <div className="max-w-3xl">
        <span className="section-eyebrow">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          {t('collection.eyebrow')}
        </span>
        <h1 className="section-title mt-4">{t('collection.title')}</h1>
        <p className="section-subtitle">{t('collection.subtitle')}</p>
      </div>

      {!collections.isLoaded ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-live="polite">
          {[0, 1, 2].map((key) => (
            <div key={key} className="neo-card animate-pulse bg-cream/70">
              <div className="aspect-[16/10] border-b-[3px] border-ink/15 bg-paper" />
              <div className="space-y-3 p-5">
                <div className="h-6 w-2/3 rounded bg-ink/15" />
                <div className="h-4 w-full rounded bg-ink/10" />
                <div className="h-4 w-1/2 rounded bg-ink/10" />
              </div>
            </div>
          ))}
          <span className="sr-only">{t('common.loading')}</span>
        </div>
      ) : collections.storageMode === 'signed-out' ? (
        <div className="neo-card relative mx-auto mt-10 max-w-xl overflow-hidden p-6 text-center sm:p-10">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border-[3px] border-ink bg-mustard text-ink shadow-hard-sm">
            <Lock className="h-8 w-8" aria-hidden="true" />
          </span>
          <h2 className="mt-5 font-display text-2xl font-extrabold text-ink sm:text-3xl">
            {t('collection.clerkSignInTitle')}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
            {t('collection.clerkSignInText')}
          </p>
          <button
            type="button"
            onClick={() => auth.openSignIn()}
            className="neo-btn neo-btn-primary mt-6"
          >
            <LogIn className="h-4 w-4" aria-hidden="true" />
            {t('collection.clerkSignInButton')}
          </button>
        </div>
      ) : (
        <>
          <div className="mt-8 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
            <div className="neo-card bg-cream p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-display text-lg font-extrabold text-ink">
                  {t('collection.progressLabel', { count: collectionGames.length, total: games.length })}
                </p>
                <span className="chip-forest">
                  {collections.storageMode === 'clerk' ? t('collection.savedInClerk') : t('collection.savedDemo')}
                </span>
              </div>
              <div
                className="mt-4 h-4 w-full overflow-hidden rounded-full border-2 border-ink bg-paper"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={games.length}
                aria-valuenow={collectionGames.length}
                aria-label={t('collection.title')}
              >
                <div
                  className="h-full rounded-full bg-forest transition-[width] duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <TrendingUp className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                  {progress}%
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Heart className="h-3.5 w-3.5 text-terra" aria-hidden="true" />
                  {t('collection.wishlistCount', { count: wishlistGames.length })}
                </span>
              </div>
            </div>

            <div className="neo-card-soft flex items-start gap-3 bg-paper p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-mustard text-ink shadow-hard-sm">
                {collections.storageMode === 'clerk' ? (
                  <Library className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                )}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-extrabold text-ink">{storageLabel}</p>
                {collections.storageMode === 'demo' ? (
                  <p className="mt-1 text-xs leading-relaxed text-muted">{t('collection.demoNote')}</p>
                ) : (
                  <p className="mt-1 text-xs leading-relaxed text-muted">{t('gameDetail.collectionHint')}</p>
                )}
              </div>
            </div>
          </div>

          {collections.error ? (
            <p
              role="alert"
              className="mt-4 rounded-xl border-2 border-terra-dark bg-terra/10 px-4 py-3 text-sm font-bold text-terra-dark"
            >
              {t('collection.syncError')}
            </p>
          ) : null}

          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="tablist"
              aria-label={t('collection.title')}
              className="inline-flex w-full rounded-xl border-2 border-ink bg-paper p-1 shadow-hard-sm sm:w-auto"
            >
              <button
                type="button"
                role="tab"
                id="collection-tab-p"
                aria-selected={tab === 'p'}
                aria-controls="collection-panel"
                onClick={() => setTab('p')}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-extrabold transition sm:flex-none ${
                  tab === 'p' ? 'bg-forest text-paper shadow-hard-sm' : 'text-ink hover:bg-mustard/50'
                }`}
              >
                <Library className="h-4 w-4" aria-hidden="true" />
                {t('collection.tabCollection')}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold tabular ${
                    tab === 'p' ? 'bg-paper/20 text-paper' : 'bg-ink/10 text-ink'
                  }`}
                >
                  {collectionGames.length}
                </span>
              </button>
              <button
                type="button"
                role="tab"
                id="collection-tab-w"
                aria-selected={tab === 'w'}
                aria-controls="collection-panel"
                onClick={() => setTab('w')}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-extrabold transition sm:flex-none ${
                  tab === 'w' ? 'bg-terra text-cream shadow-hard-sm' : 'text-ink hover:bg-mustard/50'
                }`}
              >
                <Heart className="h-4 w-4" aria-hidden="true" />
                {t('collection.tabWishlist')}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold tabular ${
                    tab === 'w' ? 'bg-cream/25 text-cream' : 'bg-ink/10 text-ink'
                  }`}
                >
                  {wishlistGames.length}
                </span>
              </button>
            </div>

            <div className="flex items-center gap-3">
              {collections.isSyncing ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-muted" role="status">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  {t('collection.syncing')}
                </span>
              ) : null}
              <span role="status" aria-live="polite" className="text-xs font-extrabold text-forest">
                {notice}
              </span>
            </div>
          </div>

          <div
            id="collection-panel"
            role="tabpanel"
            aria-labelledby={tab === 'p' ? 'collection-tab-p' : 'collection-tab-w'}
            className="mt-6"
          >
            {activeGames.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {activeGames.map((game) => (
                  <div key={game.slug} className="flex flex-col gap-2.5">
                    <GameCard game={game} />
                    <div className="flex flex-wrap gap-2">
                      {tab === 'p' ? (
                        <button
                          type="button"
                          onClick={() => void act(game.slug, 'w', t('collection.movedToast'))}
                          disabled={collections.isSyncing}
                          className="neo-btn neo-btn-secondary neo-btn-sm flex-1 disabled:opacity-60"
                        >
                          <Heart className="h-3.5 w-3.5" aria-hidden="true" />
                          {t('collection.moveToWishlist')}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => void act(game.slug, 'p', t('collection.movedToast'))}
                          disabled={collections.isSyncing}
                          className="neo-btn neo-btn-secondary neo-btn-sm flex-1 disabled:opacity-60"
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          {t('collection.moveToCollection')}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => void act(game.slug, tab, t('collection.removedToast'))}
                        disabled={collections.isSyncing}
                        className="neo-btn neo-btn-ghost neo-btn-sm disabled:opacity-60"
                        aria-label={`${t('collection.remove')}: ${game.name}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {t('collection.remove')}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="neo-card flex flex-col items-center px-6 py-12 text-center">
                <span
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl border-[3px] border-ink shadow-hard-sm ${
                    tab === 'p' ? 'bg-forest text-paper' : 'bg-terra text-cream'
                  }`}
                >
                  {tab === 'p' ? (
                    <Library className="h-8 w-8" aria-hidden="true" />
                  ) : (
                    <Heart className="h-8 w-8" aria-hidden="true" />
                  )}
                </span>
                <h2 className="mt-5 font-display text-2xl font-extrabold text-ink">
                  {tab === 'p' ? t('collection.emptyCollectionTitle') : t('collection.emptyWishlistTitle')}
                </h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                  {tab === 'p' ? t('collection.emptyCollectionText') : t('collection.emptyWishlistText')}
                </p>
                <Link href="/jocuri" className="neo-btn neo-btn-primary mt-5">
                  {t('collection.browseGames')}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
