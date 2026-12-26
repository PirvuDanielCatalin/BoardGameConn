import type { Locale } from '@/i18n/config';
import { GAME_CONTENT_EN } from './content-en';
import { GAMES, getGameBySlug, type Game } from './games';

/**
 * Întoarce jocul cu textele în limba cerută. Structura (slug, jucători, durată, artă,
 * video) rămâne comună; câmpurile editoriale sunt înlocuite cu traducerea engleză.
 */
export function localizeGame(game: Game, locale: Locale): Game {
  if (locale !== 'en') return game;
  const override = GAME_CONTENT_EN[game.slug];
  if (!override) return game;
  return {
    ...game,
    ...override,
    aliases: [...(game.aliases ?? []), ...(override.aliases ?? [])],
  };
}

export function getLocalizedGames(locale: Locale): Game[] {
  return GAMES.map((game) => localizeGame(game, locale));
}

export function getLocalizedGame(slug: string, locale: Locale): Game | undefined {
  const game = getGameBySlug(slug);
  return game ? localizeGame(game, locale) : undefined;
}

/** Textul „2–10 jucători” / „2–10 players”, cu singular corect. */
export function formatPlayersForLocale(
  players: Game['players'],
  locale: Locale,
): string {
  const { min, max } = players;
  if (locale === 'en') {
    if (min === max) return `${min} player${min === 1 ? '' : 's'}`;
    return `${min}–${max} players`;
  }
  if (min === max) return `${min} jucător${min === 1 ? '' : 'i'}`;
  return `${min}–${max} jucători`;
}

export function formatPlayTimeForLocale(playTime: Game['playTime']): string {
  const { min, max } = playTime;
  if (min === max) return `~${min} min`;
  return `${min}–${max} min`;
}

export function formatYearForLocale(year: number | undefined, locale: Locale): string {
  if (year) return String(year);
  return locale === 'en' ? 'Traditional' : 'Tradițional';
}

/** Punctajul de complexitate (1–5) tradus în etichetă scurtă. */
export function complexityTierLabel(complexity: number, locale: Locale): string {
  if (complexity <= 2) return locale === 'en' ? 'Easy' : 'Ușor';
  if (complexity === 3) return locale === 'en' ? 'Medium' : 'Mediu';
  return locale === 'en' ? 'Heavy' : 'Greu';
}

/** Potrivirea pentru căutare ține cont de nume, descriere, categorii și aliasuri. */
export function searchGames(games: Game[], query: string): Game[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return games;
  return games.filter((game) => {
    const haystack = [
      game.name,
      game.slug,
      game.tagline,
      game.description,
      ...(game.aliases ?? []),
      ...game.categories,
      ...game.components,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(needle);
  });
}
