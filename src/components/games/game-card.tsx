'use client';

import Link from 'next/link';
import { ArrowRight, Check, Heart, Library, Play } from 'lucide-react';
import type { Game } from '@/data/games';
import {
  complexityTierLabel,
  formatPlayTimeForLocale,
  formatPlayersForLocale,
} from '@/data/localize';
import { useI18n } from '@/i18n/client';
import { useCollections } from '@/components/providers/collections';
import { GameArtwork } from './game-artwork';

export function GameCard({ game }: { game: Game }) {
  const { t, locale } = useI18n();
  const collections = useCollections();
  const href = `/jocuri/${game.slug}`;
  const state = collections.collections[game.slug] ?? null;
  const inCollection = state === 'p';
  const inWishlist = state === 'w';
  const disabled = collections.isSyncing;

  const collectionLabel = t('gameCard.collectionAria', { game: game.name });
  const wishlistLabel = t('gameCard.wishlistAria', { game: game.name });

  return (
    <article className="neo-card group flex h-full flex-col overflow-hidden bg-cream transition-transform duration-200 hover:-translate-y-1">
      <Link href={href} className="relative block aspect-[16/10] overflow-hidden border-b-[3px] border-ink focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-forest">
        <GameArtwork artKey={game.artKey} palette={game.palette} className="transition-transform duration-300 group-hover:scale-[1.03]" />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border-2 border-ink bg-paper/95 px-2.5 py-1 text-xs font-extrabold text-ink">
          {formatPlayersForLocale(game.players, locale)}
        </span>
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border-2 border-ink bg-ink px-2.5 py-1 text-xs font-extrabold text-paper">
          {formatPlayTimeForLocale(game.playTime)}
        </span>
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full border-2 border-ink bg-paper/95 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-ink">
          <Play className="h-3 w-3 fill-terra text-terra" aria-hidden="true" />
          {t('gameCard.videoBadge')}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-xl font-extrabold leading-tight text-ink">
            <Link href={href} className="rounded-sm hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest">
              {game.name}
            </Link>
          </h3>
          <span className="chip-soft shrink-0">{complexityTierLabel(game.complexity, locale)}</span>
        </div>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{game.tagline}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {game.categories.slice(0, 3).map((category) => (
            <span key={category} className="rounded-md border border-ink/15 bg-paper px-2 py-0.5 text-[11px] font-bold text-muted">
              {category}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t-2 border-dashed border-ink/15 pt-4">
          <Link
            href={href}
            className="inline-flex items-center gap-1.5 rounded-lg text-sm font-extrabold text-forest transition hover:gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            {t('gameCard.open')}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void collections.toggle(game.slug, 'p')}
              disabled={disabled}
              aria-pressed={inCollection}
              aria-label={collectionLabel}
              title={t(inCollection ? 'gameCard.collectionRemove' : 'gameCard.collectionAdd')}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-ink shadow-hard-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest disabled:opacity-60 ${
                inCollection ? 'bg-forest text-paper' : 'bg-paper text-ink hover:bg-mustard/70'
              }`}
            >
              {inCollection ? <Check className="h-4 w-4" aria-hidden="true" /> : <Library className="h-4 w-4" aria-hidden="true" />}
            </button>
            <button
              type="button"
              onClick={() => void collections.toggle(game.slug, 'w')}
              disabled={disabled}
              aria-pressed={inWishlist}
              aria-label={wishlistLabel}
              title={t(inWishlist ? 'gameCard.wishlistRemove' : 'gameCard.wishlistAdd')}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-ink shadow-hard-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest disabled:opacity-60 ${
                inWishlist ? 'bg-terra text-paper' : 'bg-paper text-ink hover:bg-mustard/70'
              }`}
            >
              <Heart className={`h-4 w-4 ${inWishlist ? 'fill-current' : ''}`} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
