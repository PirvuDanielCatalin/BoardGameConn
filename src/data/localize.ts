import type { Locale } from '@/i18n/config';
import { GAME_CONTENT_EN } from './content-en';
import { GAMES, getGameBySlug, type Game } from './games';

/**
 * Returns the game with texts in the requested language. The structure (slug, players,
 * duration, art, video) stays shared; the editorial fields are replaced with the English
 * translation.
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

/** The text "2–10 players" / "2–10 jucători", with the correct singular form. */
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

/** The complexity score (1–5) translated into a short label. */
export function complexityTierLabel(complexity: number, locale: Locale): string {
  if (complexity <= 2) return locale === 'en' ? 'Easy' : 'Ușor';
  if (complexity === 3) return locale === 'en' ? 'Medium' : 'Mediu';
  return locale === 'en' ? 'Heavy' : 'Greu';
}

/** Search matching takes into account name, description, categories and aliases. */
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
