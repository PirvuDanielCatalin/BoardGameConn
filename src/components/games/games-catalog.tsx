'use client';

import { useMemo, useState } from 'react';
import {
  Clock,
  Dices,
  Filter,
  Gauge,
  Heart,
  Library,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Users,
  X,
} from 'lucide-react';
import type { Game } from '@/data/games';
import { searchGames } from '@/data/localize';
import { INTL_LOCALES } from '@/i18n/config';
import { useI18n } from '@/i18n/client';
import { useCollections } from '@/components/providers/collections';
import { GameCard } from './game-card';

type PlayersFilter = 'any' | 'solo' | 'two' | 'small' | 'medium' | 'large';
type TimeFilter = 'any' | '30' | '45' | '60' | '90';
type ComplexityFilter = 'any' | 'easy' | 'medium' | 'hard';
type SortOption = 'name' | 'complexityAsc' | 'complexityDesc' | 'timeAsc' | 'playersDesc';

const PLAYERS_OPTIONS: { value: PlayersFilter; key: Parameters<ReturnType<typeof useI18n>['t']>[0] }[] = [
  { value: 'any', key: 'games.filterPlayersAny' },
  { value: 'solo', key: 'games.filterPlayersSolo' },
  { value: 'two', key: 'games.filterPlayersTwo' },
  { value: 'small', key: 'games.filterPlayersSmall' },
  { value: 'medium', key: 'games.filterPlayersMedium' },
  { value: 'large', key: 'games.filterPlayersLarge' },
];

const TIME_OPTIONS: { value: TimeFilter; key: Parameters<ReturnType<typeof useI18n>['t']>[0] }[] = [
  { value: 'any', key: 'games.filterTimeAny' },
  { value: '30', key: 'games.filterTime30' },
  { value: '45', key: 'games.filterTime45' },
  { value: '60', key: 'games.filterTime60' },
  { value: '90', key: 'games.filterTime90' },
];

const COMPLEXITY_OPTIONS: { value: ComplexityFilter; key: Parameters<ReturnType<typeof useI18n>['t']>[0] }[] = [
  { value: 'any', key: 'games.complexityAny' },
  { value: 'easy', key: 'games.complexityEasy' },
  { value: 'medium', key: 'games.complexityMedium' },
  { value: 'hard', key: 'games.complexityHard' },
];

const SORT_OPTIONS: { value: SortOption; key: Parameters<ReturnType<typeof useI18n>['t']>[0] }[] = [
  { value: 'name', key: 'games.sortName' },
  { value: 'complexityAsc', key: 'games.sortComplexityAsc' },
  { value: 'complexityDesc', key: 'games.sortComplexityDesc' },
  { value: 'timeAsc', key: 'games.sortTimeAsc' },
  { value: 'playersDesc', key: 'games.sortPlayersDesc' },
];

function matchesPlayers(game: Game, filter: PlayersFilter): boolean {
  const { min, max } = game.players;
  switch (filter) {
    case 'any':
      return true;
    case 'solo':
      return min <= 1 && max >= 1;
    case 'two':
      return min <= 2 && max >= 2;
    case 'small':
      return min <= 4 && max >= 3;
    case 'medium':
      return min <= 6 && max >= 5;
    case 'large':
      return max >= 7;
    default:
      return true;
  }
}

function matchesTime(game: Game, filter: TimeFilter): boolean {
  if (filter === 'any') return true;
  return game.playTime.max <= Number(filter);
}

function matchesComplexity(game: Game, filter: ComplexityFilter): boolean {
  if (filter === 'any') return true;
  if (filter === 'easy') return game.complexity <= 2;
  if (filter === 'medium') return game.complexity === 3;
  return game.complexity >= 4;
}

export function GamesCatalog({ games }: { games: Game[] }) {
  const { t, locale } = useI18n();
  const collections = useCollections();

  const [query, setQuery] = useState('');
  const [players, setPlayers] = useState<PlayersFilter>('any');
  const [time, setTime] = useState<TimeFilter>('any');
  const [complexity, setComplexity] = useState<ComplexityFilter>('any');
  const [onlyCollection, setOnlyCollection] = useState(false);
  const [sort, setSort] = useState<SortOption>('name');

  const filtered = useMemo(() => {
    let list = searchGames(games, query);
    list = list.filter(
      (game) =>
        matchesPlayers(game, players) &&
        matchesTime(game, time) &&
        matchesComplexity(game, complexity) &&
        (!onlyCollection || collections.collections[game.slug] === 'p'),
    );
    const collator = new Intl.Collator(INTL_LOCALES[locale], { sensitivity: 'base', numeric: true });
    return [...list].sort((a, b) => {
      switch (sort) {
        case 'complexityAsc':
          return a.complexity - b.complexity || collator.compare(a.name, b.name);
        case 'complexityDesc':
          return b.complexity - a.complexity || collator.compare(a.name, b.name);
        case 'timeAsc':
          return a.playTime.max - b.playTime.max || collator.compare(a.name, b.name);
        case 'playersDesc':
          return b.players.max - a.players.max || collator.compare(a.name, b.name);
        case 'name':
        default:
          return collator.compare(a.name, b.name);
      }
    });
  }, [games, query, players, time, complexity, onlyCollection, sort, collections.collections, locale]);

  const hasActiveFilters =
    query.trim() !== '' ||
    players !== 'any' ||
    time !== 'any' ||
    complexity !== 'any' ||
    onlyCollection ||
    sort !== 'name';

  const resetFilters = () => {
    setQuery('');
    setPlayers('any');
    setTime('any');
    setComplexity('any');
    setOnlyCollection(false);
    setSort('name');
  };

  const resultLabel =
    filtered.length === 1 ? t('games.resultsOne') : t('games.resultsMany', { count: filtered.length });

  return (
    <div className="container-page py-10 sm:py-14">
      <div className="max-w-3xl">
        <span className="section-eyebrow">{t('games.eyebrow')}</span>
        <h1 className="section-title mt-4">{t('games.title')}</h1>
        <p className="section-subtitle">{t('games.subtitle')}</p>
      </div>

      <div className="neo-card mt-8 bg-cream p-4 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
          <div className="flex-1">
            <label htmlFor="games-search" className="field-label">
              {t('games.searchLabel')}
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="games-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t('games.searchPlaceholder')}
                className="field-input pl-10 pr-11"
                autoComplete="off"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={t('games.clearSearch')}
                  className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg border-2 border-ink/20 bg-paper text-ink transition hover:border-ink hover:bg-mustard"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <div>
              <label htmlFor="games-sort" className="field-label">
                <SlidersHorizontal className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
                {t('games.sortLabel')}
              </label>
              <select
                id="games-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value as SortOption)}
                className="field-input min-w-[12rem] pr-8"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {t(option.key)}
                  </option>
                ))}
              </select>
            </div>
            <label className="inline-flex min-h-[2.9rem] cursor-pointer select-none items-center gap-2.5 rounded-xl border-2 border-ink bg-paper px-3.5 py-2.5 text-sm font-extrabold text-ink shadow-hard-sm transition hover:bg-mustard/50 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-forest">
              <input
                type="checkbox"
                checked={onlyCollection}
                onChange={(event) => setOnlyCollection(event.target.checked)}
                className="h-4 w-4 accent-[#1f4b3f]"
              />
              <Library className="h-4 w-4 text-forest" aria-hidden="true" />
              {t('games.filterCollection')}
            </label>
          </div>
        </div>

        <div className="mt-4 grid gap-3 border-t-2 border-dashed border-ink/15 pt-4 sm:grid-cols-3">
          <div>
            <label htmlFor="filter-players" className="field-label text-xs">
              <Users className="mr-1 inline h-3.5 w-3.5 text-forest" aria-hidden="true" />
              {t('games.filterPlayers')}
            </label>
            <select
              id="filter-players"
              value={players}
              onChange={(event) => setPlayers(event.target.value as PlayersFilter)}
              className="field-input py-2"
            >
              {PLAYERS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {t(option.key)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="filter-time" className="field-label text-xs">
              <Clock className="mr-1 inline h-3.5 w-3.5 text-forest" aria-hidden="true" />
              {t('games.filterTime')}
            </label>
            <select
              id="filter-time"
              value={time}
              onChange={(event) => setTime(event.target.value as TimeFilter)}
              className="field-input py-2"
            >
              {TIME_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {t(option.key)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="filter-complexity" className="field-label text-xs">
              <Gauge className="mr-1 inline h-3.5 w-3.5 text-forest" aria-hidden="true" />
              {t('games.filterComplexity')}
            </label>
            <select
              id="filter-complexity"
              value={complexity}
              onChange={(event) => setComplexity(event.target.value as ComplexityFilter)}
              className="field-input py-2"
            >
              {COMPLEXITY_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {t(option.key)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="mt-3 flex items-start gap-1.5 text-xs leading-snug text-muted">
          <Heart className="mt-0.5 h-3 w-3 shrink-0 text-terra" aria-hidden="true" />
          {t('games.filterCollectionHint')}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="inline-flex items-center gap-2 text-sm font-extrabold text-ink" role="status" aria-live="polite">
          <Filter className="h-4 w-4 text-terra" aria-hidden="true" />
          {resultLabel}
        </p>
        {hasActiveFilters ? (
          <button type="button" onClick={resetFilters} className="neo-btn neo-btn-secondary neo-btn-sm">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {t('games.resetFilters')}
          </button>
        ) : null}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </div>
      ) : (
        <div className="neo-card mt-5 flex flex-col items-center px-6 py-12 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl border-[3px] border-ink bg-mustard text-ink shadow-hard-sm">
            <Dices className="h-8 w-8" aria-hidden="true" />
          </span>
          <h2 className="mt-5 font-display text-2xl font-extrabold text-ink">{t('games.noResultsTitle')}</h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{t('games.noResultsText')}</p>
          <button type="button" onClick={resetFilters} className="neo-btn neo-btn-primary mt-5">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {t('games.resetFilters')}
          </button>
        </div>
      )}
    </div>
  );
}
