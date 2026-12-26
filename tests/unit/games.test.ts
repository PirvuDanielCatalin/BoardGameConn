import { describe, expect, it } from 'vitest';
import {
  GAMES,
  GAME_SLUGS,
  getGame,
  getGameBySlug,
  getRelatedGames,
  isValidGameSlug,
  normalizeSlug,
  resolveGameSlug,
} from '@/data/games';
import { GAME_CONTENT_EN } from '@/data/content-en';
import {
  complexityTierLabel,
  formatPlayersForLocale,
  formatPlayTimeForLocale,
  formatYearForLocale,
  getLocalizedGame,
  getLocalizedGames,
  localizeGame,
  searchGames,
} from '@/data/localize';

const REQUESTED_GAMES: Record<string, string> = {
  uno: 'uno',
  'uno reverse': 'uno-reverse',
  carcasone: 'carcasone',
  azul: 'azul',
  activity: 'activity',
  wingspan: 'wingspan',
  finspan: 'finspan',
  wirmspan: 'wirmspan',
  'carti de joc': 'carti-de-joc',
  'ticket to ride': 'ticket-to-ride',
  hitster: 'hitster',
  'shit happends': 'shit-happends',
  saboteur: 'saboteur',
  'saboteur 2': 'saboteur-2',
  splendor: 'splendor',
  catan: 'catan',
  'exploding-kittens': 'exploding-kittens',
  'lost-ruins-of-arnak': 'lost-ruins-of-arnak',
  '7-wonders': '7-wonders',
  'saboteur-lost-mines': 'saboteur-lost-mines',
  pandemic: 'pandemic',
  poker: 'poker',
  taboo: 'taboo',
  alias: 'alias',
  monopoly: 'monopoly',
  werewolf: 'werewolf',
  mafia: 'mafia',
  'unstable-unicorns': 'unstable-unicorns',
  'cards against humanity': 'cards-against-humanity',
  wtf: 'wtf',
  codenames: 'codenames',
  karak: 'karak',
  'castles of burgundy': 'castles-of-burgundy',
  'blood on the clocktower': 'blood-on-the-clocktower',
  'high risk': 'high-risk',
  'chatham city': 'chatham-city',
  cartographers: 'cartographers',
  'wingspan-european': 'wingspan-european',
  'wingspan-oceania': 'wingspan-oceania',
  'wingspan-asia': 'wingspan-asia',
  'wingspan-americas': 'wingspan-americas',
  'splendor-cities': 'splendor-cities',
  'splendor-silk-road': 'splendor-silk-road',
  'splendor-sun-never-sets': 'splendor-sun-never-sets',
  'exploding-kittens-imploding': 'exploding-kittens-imploding',
  'exploding-kittens-streaking': 'exploding-kittens-streaking',
  'exploding-kittens-barking': 'exploding-kittens-barking',
  '7-wonders-leaders': '7-wonders-leaders',
  '7-wonders-cities': '7-wonders-cities',
  '7-wonders-armada': '7-wonders-armada',
  '7-wonders-edifice': '7-wonders-edifice',
  'pandemic-on-the-brink': 'pandemic-on-the-brink',
  'pandemic-in-the-lab': 'pandemic-in-the-lab',
  'pandemic-state-of-emergency': 'pandemic-state-of-emergency',
  'unstable-unicorns-dragons': 'unstable-unicorns-dragons',
  'unstable-unicorns-rainbow-apocalypse': 'unstable-unicorns-rainbow-apocalypse',
  'unstable-unicorns-legends': 'unstable-unicorns-legends',
  'unstable-unicorns-adventures': 'unstable-unicorns-adventures',
  'unstable-unicorns-nightmares': 'unstable-unicorns-nightmares',
  'unstable-unicorns-christmas': 'unstable-unicorns-christmas',
  'carcassonne-inns-cathedrals': 'carcassonne-inns-cathedrals',
  'carcassonne-traders-builders': 'carcassonne-traders-builders',
  'carcassonne-dragon-fairy': 'carcassonne-dragon-fairy',
  'carcassonne-towers-thieves': 'carcassonne-towers-thieves',
  'carcassonne-messengers-mayors': 'carcassonne-messengers-mayors',
  'carcassonne-jousts-crests': 'carcassonne-jousts-crests',
  'carcassonne-siege-defense': 'carcassonne-siege-defense',
  'carcassonne-castles-bridges': 'carcassonne-castles-bridges',
  'carcassonne-sheep-shepherds': 'carcassonne-sheep-shepherds',
  'carcassonne-circus-artists': 'carcassonne-circus-artists',
};

describe('catalogul de jocuri', () => {
  it('conține exact cele 70 de jocuri cerute', () => {
    expect(GAMES).toHaveLength(70);
    expect(new Set(GAME_SLUGS).size).toBe(70);
    expect(GAME_SLUGS).toEqual(Object.values(REQUESTED_GAMES));
  });

  it('rezolvă fiecare denumire cerută (inclusiv greșelile de scriere) către slug-ul canonic', () => {
    for (const [input, expected] of Object.entries(REQUESTED_GAMES)) {
      expect(resolveGameSlug(input), input).toBe(expected);
      expect(resolveGameSlug(input.toUpperCase()), input).toBe(expected);
      expect(getGameBySlug(input)?.slug, input).toBe(expected);
    }
  });

  it('acceptă aliasuri cu diacritice și variante normalizate', () => {
    expect(normalizeSlug('Șeptică')).toBe('septica');
    expect(resolveGameSlug('șeptică')).toBe('carti-de-joc');
    expect(resolveGameSlug('Septică')).toBe('carti-de-joc');
    expect(resolveGameSlug('Carcassonne')).toBe('carcasone');
    expect(resolveGameSlug('Werewolf')).toBe('werewolf');
    expect(resolveGameSlug('Wyrmspan')).toBe('wirmspan');
    expect(resolveGameSlug('Shit Happens')).toBe('shit-happends');
    expect(resolveGameSlug('Warewolf')).toBe('werewolf');
    expect(resolveGameSlug('Exploding Kittens')).toBe('exploding-kittens');
    expect(resolveGameSlug('Saboteur: The Lost Mines')).toBe('saboteur-lost-mines');
    expect(resolveGameSlug('7 Wonders')).toBe('7-wonders');
    expect(resolveGameSlug('Splendor Cities of Splendor')).toBe('splendor-cities');
    expect(resolveGameSlug('nu-exista')).toBeNull();
    expect(getGameBySlug('nu-exista')).toBeUndefined();
    expect(isValidGameSlug('uno')).toBe(true);
    expect(isValidGameSlug('uno-reverse')).toBe(true);
    expect(isValidGameSlug('nu-exista')).toBe(false);
  });

  it('fiecare joc are date structurale și conținut complet în română', () => {
    for (const game of GAMES) {
      expect(game.name.trim().length, game.slug).toBeGreaterThan(1);
      expect(game.tagline.length, game.slug).toBeGreaterThan(10);
      expect(game.description.length, game.slug).toBeGreaterThan(40);
      expect(game.players.min, game.slug).toBeGreaterThanOrEqual(1);
      expect(game.players.max, game.slug).toBeGreaterThanOrEqual(game.players.min);
      expect(game.playTime.min, game.slug).toBeGreaterThan(0);
      expect(game.playTime.max, game.slug).toBeGreaterThanOrEqual(game.playTime.min);
      expect(game.complexity, game.slug).toBeGreaterThanOrEqual(1);
      expect(game.complexity, game.slug).toBeLessThanOrEqual(5);
      expect(game.youtube.id, game.slug).toMatch(/^[A-Za-z0-9_-]{11}$/);
      expect(game.youtube.title.length, game.slug).toBeGreaterThan(3);
      expect(game.categories.length, game.slug).toBeGreaterThan(0);
      expect(game.components.length, game.slug).toBeGreaterThan(0);
      expect(game.setup.length, game.slug).toBeGreaterThan(0);
      expect(game.turns.length, game.slug).toBeGreaterThan(0);
      expect(game.rules.length, game.slug).toBeGreaterThan(0);
      expect(game.scoring.length, game.slug).toBeGreaterThan(0);
      expect(game.tips.length, game.slug).toBeGreaterThan(0);
      expect(game.mistakes.length, game.slug).toBeGreaterThan(0);
      for (const turn of game.turns) {
        expect(turn.title.trim().length, game.slug).toBeGreaterThan(0);
        expect(turn.text.trim().length, game.slug).toBeGreaterThan(0);
      }
      for (const rule of game.rules) {
        expect(rule.title.trim().length, game.slug).toBeGreaterThan(0);
        expect(rule.text.trim().length, game.slug).toBeGreaterThan(0);
      }
    }
  });

  it('numele afișate corectează denumirile din lista inițială', () => {
    expect(getGame('carcasone').name).toBe('Carcassonne');
    expect(getGame('wirmspan').name).toBe('Wyrmspan');
    expect(getGame('shit-happends').name).toBe('Shit Happens');
    expect(getGame('uno-reverse').note).toMatch(/UNO/);
    expect(getGame('saboteur-2').note).toMatch(/Saboteur/);
  });

  it('are traduceri în engleză complete pentru toate cele 70 de jocuri', () => {
    expect(Object.keys(GAME_CONTENT_EN).sort()).toEqual([...GAME_SLUGS].sort());
    for (const game of GAMES) {
      const override = GAME_CONTENT_EN[game.slug];
      expect(override, game.slug).toBeDefined();
      expect(override.tagline?.length ?? 0, game.slug).toBeGreaterThan(10);
      expect(override.description?.length ?? 0, game.slug).toBeGreaterThan(40);
      expect(override.categories?.length ?? 0, game.slug).toBeGreaterThan(0);
      expect(override.components?.length ?? 0, game.slug).toBeGreaterThan(0);
      expect(override.setup?.length ?? 0, game.slug).toBeGreaterThan(0);
      expect(override.turns?.length ?? 0, game.slug).toBeGreaterThan(0);
      expect(override.rules?.length ?? 0, game.slug).toBeGreaterThan(0);
      expect(override.scoring?.length ?? 0, game.slug).toBeGreaterThan(0);
      expect(override.tips?.length ?? 0, game.slug).toBeGreaterThan(0);
      expect(override.mistakes?.length ?? 0, game.slug).toBeGreaterThan(0);
      if (game.variants.length > 0) {
        expect(override.variants?.length ?? 0, game.slug).toBeGreaterThan(0);
      }
      if (game.note) expect(override.note?.length ?? 0, game.slug).toBeGreaterThan(10);

      const localized = localizeGame(game, 'en');
      expect(localized.slug).toBe(game.slug);
      expect(localized.players).toEqual(game.players);
      expect(localized.playTime).toEqual(game.playTime);
      expect(localized.youtube).toEqual(game.youtube);
      expect(localized.tagline).toBe(override.tagline);
      expect(localized.tagline).not.toBe(game.tagline);
      expect(localized.description).not.toBe(game.description);
      expect(localized.categories).not.toEqual(game.categories);
      expect(localized.complexityLabel).toBe(override.complexityLabel ?? game.complexityLabel);
    }
  });

  it('localizează doar câmpurile editoriale și păstrează aliasurile românești', () => {
    const ro = getGame('carti-de-joc');
    const en = getLocalizedGame('carti-de-joc', 'en');
    expect(en).toBeDefined();
    expect(en?.name).toBe(GAME_CONTENT_EN['carti-de-joc']?.name ?? ro.name);
    expect(en?.name).toBe('Playing Cards');
    expect(en?.aliases).toEqual(expect.arrayContaining([...(ro.aliases ?? [])]));
    expect(getLocalizedGames('ro')).toEqual(GAMES);
    expect(getLocalizedGames('en')).toHaveLength(GAMES.length);
    expect(getLocalizedGame('nu-exista', 'en')).toBeUndefined();
  });

  it('formatează jucătorii, durata, anul și complexitatea în ambele limbi', () => {
    expect(formatPlayersForLocale({ min: 2, max: 10 }, 'ro')).toBe('2–10 jucători');
    expect(formatPlayersForLocale({ min: 2, max: 10 }, 'en')).toBe('2–10 players');
    expect(formatPlayersForLocale({ min: 1, max: 1 }, 'ro')).toBe('1 jucător');
    expect(formatPlayersForLocale({ min: 1, max: 1 }, 'en')).toBe('1 player');
    expect(formatPlayersForLocale({ min: 2, max: 2 }, 'en')).toBe('2 players');
    expect(formatPlayTimeForLocale({ min: 30, max: 30 })).toBe('~30 min');
    expect(formatPlayTimeForLocale({ min: 30, max: 45 })).toBe('30–45 min');
    expect(formatYearForLocale(1995, 'en')).toBe('1995');
    expect(formatYearForLocale(undefined, 'en')).toBe('Traditional');
    expect(formatYearForLocale(undefined, 'ro')).toBe('Tradițional');
    expect(complexityTierLabel(1, 'ro')).toBe('Ușor');
    expect(complexityTierLabel(3, 'ro')).toBe('Mediu');
    expect(complexityTierLabel(5, 'ro')).toBe('Greu');
    expect(complexityTierLabel(2, 'en')).toBe('Easy');
    expect(complexityTierLabel(3, 'en')).toBe('Medium');
    expect(complexityTierLabel(4, 'en')).toBe('Heavy');
  });

  it('caută jocuri după nume, aliasuri și conținut, fără să țină cont de majuscule', () => {
    const enGames = getLocalizedGames('en');
    expect(searchGames(enGames, '')).toHaveLength(70);
    expect(searchGames(enGames, 'AZUL').map((game) => game.slug)).toContain('azul');
    expect(searchGames(GAMES, 'șeptică').map((game) => game.slug)).toContain('carti-de-joc');
    expect(searchGames(GAMES, 'wirmspan').map((game) => game.slug)).toEqual(['wirmspan']);
    expect(searchGames(enGames, 'zzzz-no-match')).toEqual([]);
  });

  it('recomandă jocuri conexe relevante, fără a include jocul curent', () => {
    const unoRelated = getRelatedGames(getGame('uno'), 3);
    expect(unoRelated).toHaveLength(3);
    expect(unoRelated.map((game) => game.slug)).toContain('uno-reverse');
    expect(unoRelated.map((game) => game.slug)).not.toContain('uno');

    const saboteurRelated = getRelatedGames(getGame('saboteur'), 3);
    expect(saboteurRelated.map((game) => game.slug)).toContain('saboteur-2');

    const saboteur2Related = getRelatedGames(getGame('saboteur-2'), 3);
    expect(saboteur2Related.map((game) => game.slug)).toContain('saboteur');

    const wingspanRelated = getRelatedGames(getGame('wingspan'), 2);
    expect(wingspanRelated).toHaveLength(2);
    expect(wingspanRelated.map((game) => game.slug)).not.toContain('wingspan');
  });

  it('expune video-uri YouTube cunoscute pentru toate jocurile', () => {
    expect(getGame('uno').youtube.id).toBe('SVHksNjjhUI');
    expect(getGame('azul').youtube.id).toBe('193R2h2M3Yk');
    expect(getGame('wingspan').youtube.id).toBe('lgDgcLI2B0U');
    expect(getGame('saboteur-2').youtube.id).toBe('qfUbNAMcgdQ');
  });
});
