import type { NewGameSeed } from '../game-seed';
import { buildFamilySeeds, type FamilyConfig, type SeedBrief } from './compact-seed';

const CONFIG: FamilyConfig = {
  artKey: 'meeples',
  palette: { bg: '#234e3d', accent: '#d4a373', ink: '#15251d', soft: '#f5efe0' },
  youtube: {
    id: '1b9zQz7COxs',
    title: 'Everdell - How To Play',
    channel: 'Watch It Played',
  },
  defaultPlayers: { min: 1, max: 4 },
  defaultPlayTime: { min: 40, max: 80 },
  defaultAge: 10,
  designer: 'James A. Wilson',
  publisher: 'Starling Games',
  complexity: 3,
  categoriesRo: ['Worker Placement', 'Tableau Building', 'Animale', 'Familie'],
  categoriesEn: ['Worker Placement', 'Tableau Building', 'Animals', 'Family'],
  descriptionRo:
    'Everdell este un joc de plasare a muncitorilor și construcție de tablou în care animalele pădurii construiesc un oraș de-a lungul a patru anotimpuri, combinând cărți, resurse și evenimente.',
  descriptionEn:
    'Everdell is a worker-placement and tableau-building game in which forest animals build a city across four seasons by combining cards, resources and events.',
  ruleRo:
    'În fiecare anotimp plasezi muncitori pentru resurse, cărți sau acțiuni, construiești clădiri și recrutezi locuitori; iarna orașul trebuie să fie cel mai valoros pentru a câștiga.',
  ruleEn:
    'Each season you place workers for resources, cards or actions, build constructions and recruit critters; when winter arrives, the most valuable city wins.',
  componentsRo: [
    'Arborele-tablă, cărți de construcție și locuitori, pădure și resurse',
    'Muncitori-animale, jetoane de eveniment și regulament',
  ],
  componentsEn: [
    'Board tree, construction and critter cards, forest and resources',
    'Animal workers, event tokens and rulebook',
  ],
  flowRo: [
    'Plasează un muncitor pe un spațiu de acțiune disponibil pentru a obține resurse, cărți sau avantaje.',
    'Construiește clădiri și joacă locuitori pentru a-ți extinde orașul și a activa abilități.',
    'Când toți muncitorii sunt folosiți, pregătește anotimpul următor; după iarnă se punctează orașul.',
  ],
  flowEn: [
    'Place a worker on an available action space to gain resources, cards or benefits.',
    'Build constructions and play critters to expand your city and trigger abilities.',
    'When all workers are spent, prepare the next season; after winter, score your city.',
  ],
  scoringRo: 'Punctele vin din cărțile din oraș, evenimente, bonusuri de final și obiective speciale; jucătorul cu cel mai mare total câștigă.',
  scoringEn: 'Points come from cards in your city, events, end-game bonuses and special objectives; the highest total wins.',
  tipsRo: [
    'Nu construi fără plan: fiecare clădire trebuie să pregătească un locuitor sau un eveniment valoros.',
    'Economisește resursele pentru anotimpul potrivit și urmărește ce spații de acțiune vor fi blocate.',
    'Evenimentele comune pot decide partida, așa că păstrează o cale către ele.',
  ],
  tipsEn: [
    'Do not build without a plan: every construction should prepare a critter or valuable event.',
    'Save resources for the right season and watch which action spaces will be blocked.',
    'Shared events can decide the game, so keep a route towards them.',
  ],
  mistakesRo: [
    'Să cheltuiești toate resursele pe cărți scumpe fără a-ți asigura locuitori pentru activarea lor.',
    'Să uiți că fiecare anotimp are limită de muncitori și că tree-ul se resetează după tranziție.',
    'Să ignore evenimentele și bonusurile care oferă puncte decisive la final.',
  ],
  mistakesEn: [
    'Spending all resources on expensive cards without ensuring critters to activate them.',
    'Forgetting each season has a worker limit and the tree resets after transition.',
    'Ignoring events and bonuses that provide decisive end-game points.',
  ],
  variantsRo: [
    'Se pot folosi expansiuni, cărți promo sau varianta solo cu obiective specifice.',
    'Jocurile pentru mai mulți jucători combină extensiile cu modulele de tablou.',
  ],
  variantsEn: [
    'Use expansions, promo cards or the solo variant with dedicated objectives.',
    'Larger games combine expansions and board modules.',
  ],
  expansionNoteRo:
    'Extensie Everdell: necesită jocul de bază {base} pentru componentele și regulile noi.',
  expansionNoteEn:
    'Everdell expansion: requires the base game {base} for the new components and rules.',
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

export const EVERDELL_SEEDS: NewGameSeed[] = buildFamilySeeds(CONFIG, [
  B(
    'everdell',
    'Everdell',
    'Animalele pădurii își construiesc orașul de-a lungul celor patru anotimpuri, cu muncitori, clădiri și locuitori.',
    'Forest animals build their city across four seasons using workers, constructions and critters.',
    { year: 2018 },
  ),
  B(
    'everdell-pearlbrook',
    'Everdell: Pearlbrook',
    'Extensia deschide râul și submarea, adăugând perle, amiralități și minuni acvatice.',
    'The expansion opens the river and undersea, adding pearls, ambassadors and aquatic wonders.',
    { kind: 'expansion', requires: 'Everdell', year: 2019, playTime: { min: 50, max: 100 } },
  ),
  B(
    'everdell-bellfaire',
    'Everdell: Bellfaire',
    'Extensia adaugă puteri unice pentru fiecare animal, o piață și reguli pentru cinci–șase jucători.',
    'The expansion adds unique powers for each animal, a market and rules for five–six players.',
    { kind: 'expansion', requires: 'Everdell', year: 2020, players: { min: 1, max: 6 } },
  ),
  B(
    'everdell-spirecrest',
    'Everdell: Spirecrest',
    'Expedițiile montane aduc vremea, greutățile de drum și recompense pentru exploratori curajoși.',
    'Mountain expeditions bring weather, travel burdens and rewards for brave explorers.',
    { kind: 'expansion', requires: 'Everdell', year: 2020, playTime: { min: 50, max: 100 } },
  ),
  B(
    'everdell-newleaf',
    'Everdell: Newleaf',
    'Stația și trenurile aduc noi locuitori, clădiri și obiective pentru extinderea orașului.',
    'The station and trains bring new critters, constructions and objectives to grow the city.',
    { kind: 'expansion', requires: 'Everdell', year: 2023, playTime: { min: 50, max: 100 } },
  ),
  B(
    'everdell-mistwood',
    'Everdell: Mistwood',
    'Extensia pentru unul sau doi jucători adaugă o campanie solo și un mod cooperativ/pentru doi.',
    'The one- or two-player expansion adds a solo campaign and a two-player/cooperative mode.',
    { kind: 'expansion', requires: 'Everdell', year: 2023, players: { min: 1, max: 2 } },
  ),
  B(
    'everdell-my-lil-everdell',
    'My Lil’ Everdell',
    'Versiunea simplificată pentru familii aduce muncitori, cărți și orașul pădurii într-un format mai scurt.',
    'The simplified family version brings workers, cards and the forest city in a shorter format.',
    { kind: 'spin-off', year: 2022, players: { min: 2, max: 4 }, playTime: { min: 30, max: 45 }, age: 8 },
  ),
  B(
    'everdell-farshore',
    'Everdell: Farshore',
    'Joc autonom în lumea Everdell, cu tematică nautică, hartă nouă și explorare maritimă.',
    'A standalone game in the Everdell world with a nautical theme, new map and maritime exploration.',
    { kind: 'spin-off', year: 2023, players: { min: 1, max: 4 }, playTime: { min: 40, max: 80 }, age: 10 },
  ),
  B(
    'everdell-silverfrost',
    'Everdell: Silverfrost',
    'Extensie autonomă cu anotimpuri de gheață, ajutoare mari și noi cărți de pădure și evenimente.',
    'A standalone expansion with frost seasons, big critter helpers and new forest and event cards.',
    { kind: 'spin-off', year: 2025, players: { min: 1, max: 4 }, age: 10, noteRo: 'Everdell: Silverfrost este o extensie autonomă din universul Everdell și poate fi jucată fără jocul de bază.', noteEn: 'Everdell: Silverfrost is a standalone expansion in the Everdell universe and can be played without the base game.' },
  ),
  B(
    'everdell-complete-collection',
    'Everdell: The Complete Collection',
    'Ediția completă adună jocul de bază și toate cele cinci expansiuni într-o cutie de colecție.',
    'The complete edition gathers the base game and all five expansions in a collector box.',
    { kind: 'edition', year: 2023, players: { min: 1, max: 6 }, playTime: { min: 40, max: 80 }, noteRo: 'Everdell: The Complete Collection include jocul de bază și expansiunile Pearlbrook, Bellfaire, Spirecrest, Newleaf și Mistwood.', noteEn: 'Everdell: The Complete Collection includes the base game and the Pearlbrook, Bellfaire, Spirecrest, Newleaf and Mistwood expansions.' },
  ),
]);
