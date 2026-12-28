import type { NewGameSeed } from '../game-seed';
import { buildFamilySeeds, type FamilyConfig, type SeedBrief } from './compact-seed';

const CONFIG: FamilyConfig = {
  artKey: 'gems',
  palette: { bg: '#4b245c', accent: '#3ec6b8', ink: '#1d1230', soft: '#f6ecff' },
  youtube: {
    id: 'iSODqRFNe3I',
    title: 'Potion Explosion - How To Play',
    channel: 'Watch It Played',
  },
  defaultPlayers: { min: 2, max: 4 },
  defaultPlayTime: { min: 30, max: 45 },
  defaultAge: 8,
  designer: 'Stefano Castelli, Andrea Crespi, Lorenzo Silva, Danilo Guidi',
  publisher: 'Horrible Guild',
  complexity: 2,
  categoriesRo: ['Puzzle', 'Set Collection', 'Familie', 'Matching'],
  categoriesEn: ['Puzzle', 'Set Collection', 'Family', 'Matching'],
  descriptionRo:
    'Potion Explosion este un joc de potrivire tactile: extragi bile colorate din dozator, declanșezi reacții în lanț și completezi rețete de poțiuni pentru puncte și abilități speciale.',
  descriptionEn:
    'Potion Explosion is a tactile matching game: pull coloured marbles from the dispenser, trigger chain reactions and complete potion recipes for points and special abilities.',
  ruleRo:
    'Ia o bilă din dozator; dacă forma o linie de două sau mai multe bile de aceeași culoare, ia toată linia și provoacă reacții în lanț; bilele Completează poțiunile de pe bancă.',
  ruleEn:
    'Take a marble from the dispenser; if it forms a line of two or more matching marbles, take the whole line and trigger chain reactions; collected marbles complete potions on your bench.',
  componentsRo: [
    'Dozator de bile cu pâlnii și rezervor de sticlă',
    'Bile colorate, cărți de poțiuni, componente de laborator și cărți de abilities',
  ],
  componentsEn: [
    'Marble dispenser with chutes and glass reservoir',
    'Coloured marbles, potion cards, lab components and ability cards',
  ],
  flowRo: [
    'În locul tău iei o bilă din dozator sau completezi o poțiune disponibilă pe bancă.',
    'Dacă bila formează o linie de cel puțin două bile identice, iei toată linia și declanșezi reacțiile în lanț cauzate de bilele care cad.',
    'Bilele colectate umplu cercurile rețetelor; când o poțiune este completă o revendici, primești puncte și abilitatea ei specială.',
  ],
  flowEn: [
    'On your turn take one marble from the dispenser or complete an available potion on your bench.',
    'If the marble forms a line of at least two matching marbles, take the whole line and trigger the chain reactions caused by falling marbles.',
    'Collected marbles fill the circles on recipe cards; when a potion is complete, claim it for points and its special ability.',
  ],
  scoringRo: 'Poțiunile completate valorează puncte de victorie; abilitățile speciale și bonusurile de final pot adăuga puncte suplimentare.',
  scoringEn: 'Completed potions award victory points; special abilities and end-game bonuses may add further points.',
  tipsRo: [
    'Caută mutări care provoacă reacții în lanț: o singură bilă poate aduce mai multe rânduri și poțiuni.',
    'Completează poțiunile mici pentru abilități utile, dar nu neglija poțiunile mari care aduc multe puncte.',
    'Urmărește ce bile rămân pe bancă pentru a-ți pregăti următoarea reacție.',
  ],
  tipsEn: [
    'Look for chain-reaction moves: one marble can bring several rows and potions.',
    'Complete small potions for useful abilities, but do not neglect big scorers.',
    'Track the marbles left in your tray so you can set up your next reaction.',
  ],
  mistakesRo: [
    'Să uiți să declanșezi reacțiile în lanț după ce bilele cad în pâlnii.',
    'Să revendici o poțiune fără să fi completat toate cercurile rețetei.',
    'Să ignori abilitățile poțiunilor completate, care pot schimba ritmul jocului.',
  ],
  mistakesEn: [
    'Forgetting to trigger chain reactions after marbles fall into the chutes.',
    'Claiming a potion without filling every circle on its recipe.',
    'Ignoring the abilities of completed potions, which can change the pace of the game.',
  ],
  variantsRo: [
    'Se pot juca reguli de laborator, provocări solo sau scenarii care modifică numărul de poțiuni disponibile.',
    'Pentru partide mai scurte se poate reduce numărul de poțiuni necesare pentru final.',
  ],
  variantsEn: [
    'Play lab rules, solo challenges or scenarios that change the number of available potions.',
    'For shorter sessions, reduce the number of potions needed to end the game.',
  ],
  expansionNoteRo:
    'Extensie sau supliment Potion Explosion: necesită jocul de bază {base} pentru a fi folosit conform regulilor.',
  expansionNoteEn:
    'Potion Explosion expansion or add-on: requires the base game {base} to be used as intended.',
};

const B = (
  slug: string,
  name: string,
  taglineRo: string,
  taglineEn: string,
  extra: Partial<SeedBrief> = {},
): SeedBrief => ({
  slug,
  name,
  taglineRo,
  taglineEn,
  descriptionRo: taglineRo,
  descriptionEn: taglineEn,
  ruleRo: taglineRo,
  ruleEn: taglineEn,
  ...extra,
});

export const POTION_EXPLOSION_SEEDS: NewGameSeed[] = buildFamilySeeds(CONFIG, [
  B(
    'potion-explosion',
    'Potion Explosion',
    'Extrage bile, provoacă reacții în lanț și prepară poțiuni pentru puncte și abilități magice.',
    'Pull marbles, trigger chain reactions and brew potions for points and magical abilities.',
    { year: 2015 },
  ),
  B(
    'potion-explosion-fifth-ingredient',
    'Potion Explosion: The Fifth Ingredient',
    'Extensia adaugă un al cincilea ingredient, poțiuni noi și reguli de laborator avansate.',
    'The expansion adds a fifth ingredient, new potions and advanced lab rules.',
    { kind: 'expansion', requires: 'Potion Explosion', year: 2017 },
  ),
  B(
    'potion-explosion-sixth-student',
    'Potion Explosion: The Sixth Student',
    'Extensia permite până la șase jucători și aduce noi cărți de student și componente de laborator.',
    'The expansion supports up to six players and brings new student cards and lab components.',
    { kind: 'expansion', requires: 'Potion Explosion', year: 2019, players: { min: 2, max: 6 } },
  ),
  B(
    'potion-explosion-fulminating-serum',
    'Potion Explosion: Fulminating Serum',
    'Supliment promoțional cu poțiunea Fulminating Serum și regulile ei speciale.',
    'Promo add-on featuring the Fulminating Serum potion and its special rules.',
    { kind: 'promo', requires: 'Potion Explosion' },
  ),
  B(
    'potion-explosion-lotion-of-invisibility',
    'Potion Explosion: Lotion of Invisibility',
    'Supliment promoțional cu poțiunea Lotion of Invisibility, ideală pentru strategii de surpriză.',
    'Promo add-on with the Lotion of Invisibility potion, ideal for surprise strategies.',
    { kind: 'promo', requires: 'Potion Explosion' },
  ),
  B(
    'potion-explosion-tonic-of-glacial-preservation',
    'Potion Explosion: Tonic of Glacial Preservation',
    'Supliment promoțional cu poțiunea Tonic of Glacial Preservation și efecte de control.',
    'Promo add-on featuring the Tonic of Glacial Preservation potion and control effects.',
    { kind: 'promo', requires: 'Potion Explosion' },
  ),
  B(
    'potion-explosion-franklin-stickler',
    'Potion Explosion: Franklin Stickler Professor Tile',
    'Țigla de profesor Franklin Stickler adaugă o abilitate specială pentru laboratorul tău.',
    'The Franklin Stickler professor tile adds a special ability to your laboratory.',
    { kind: 'promo', requires: 'Potion Explosion' },
  ),
  B(
    'potion-explosion-collectors-edition',
    'Potion Explosion: Collector’s Edition',
    'Ediția de colecție include componente premium și suport extins pentru până la șase jucători.',
    'The collector’s edition includes premium components and support for up to six players.',
    { kind: 'edition', year: 2022, players: { min: 2, max: 6 } },
  ),
  B(
    'potion-explosion-first-class',
    'Potion Explosion: First Class',
    'Versiune compactă și rapidă a jocului, cu reguli simplificate și runde de aproximativ 20 de minute.',
    'A compact, fast version with simplified rules and rounds of around 20 minutes.',
    { kind: 'spin-off', year: 2024, players: { min: 2, max: 4 }, playTime: { min: 20, max: 20 }, age: 6 },
  ),
  B(
    'potion-explosion-add-on-bundle',
    'Potion Explosion: Add-on Bundle',
    'Pachetul reunește suplimente promoționale și componente bonus pentru jocul de bază.',
    'This bundle gathers promo add-ons and bonus components for the base game.',
    { kind: 'promo', requires: 'Potion Explosion' },
  ),
]);
