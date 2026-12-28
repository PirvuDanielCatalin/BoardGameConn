import type { NewGameSeed } from '../game-seed';
import { buildFamilySeeds, type FamilyConfig, type SeedBrief } from './compact-seed';

const CONFIG: FamilyConfig = {
  artKey: 'meeples',
  palette: { bg: '#2d6a4f', accent: '#e9c46a', ink: '#143022', soft: '#f1f7ed' },
  youtube: {
    id: 'w-r_TekunQI',
    title: 'Cascadia - How to Play Board Game',
    channel: 'Meeple University',
  },
  defaultPlayers: { min: 1, max: 4 },
  defaultPlayTime: { min: 30, max: 45 },
  defaultAge: 10,
  designer: 'Randy Flynn',
  publisher: 'Flatout Games',
  complexity: 2,
  categoriesRo: ['Puzzle', 'Draft', 'Natură', 'Familie'],
  categoriesEn: ['Puzzle', 'Drafting', 'Nature', 'Family'],
  descriptionRo:
    'Cascadia este un puzzle spațial elegant: împerechezi țigle de habitat cu jetoane de animale, construiești un peisaj al Pacificului de Nord-Vest și punctezi după obiectivele de habitat și animale alese la început.',
  descriptionEn:
    'Cascadia is an elegant spatial puzzle: pair habitat tiles with wildlife tokens, build a Pacific Northwest landscape and score according to the habitat and wildlife objectives chosen at the start.',
  ruleRo:
    'La fiecare tură alegi o pereche țiglă de habitat plus jeton de animale, o plasezi în peisajul tău și încerci să creezi grupuri de animale și coridoare de habitat cât mai valoroase.',
  ruleEn:
    'On each turn choose a habitat tile plus wildlife token pair, place it in your landscape and try to form the most valuable wildlife groups and habitat corridors.',
  componentsRo: [
    'Țigle de habitat și jetoane de animale din Pacificul de Nord-Vest',
    'Cărți de obiectiv, jetoane de scor și regulament',
  ],
  componentsEn: [
    'Habitat tiles and wildlife tokens from the Pacific Northwest',
    'Objective cards, scoring tokens and rulebook',
  ],
  flowRo: [
    'Alege o pereche de țiglă de habitat și jeton de animale din afișaj.',
    'Adaugă țigla în peisajul tău și așază jetonul de animale pe ea, respectând regulile de amplasare.',
    'La finalul jocului punctează coridoarele de habitat, grupurile de animale și obiectivele comune.',
  ],
  flowEn: [
    'Choose a habitat tile and wildlife token pair from the display.',
    'Add the tile to your landscape and place the wildlife token on it following the placement rules.',
    'At game end score habitat corridors, wildlife groups and shared objectives.',
  ],
  scoringRo: 'Scorul combină obiectivele de habitat, grupurile de animale și bonusurile de pe jetoanele de natură; fiecare combinație de cărți de obiectiv creează un puzzle diferit.',
  scoringEn: 'Scoring combines habitat objectives, wildlife groups and nature token bonuses; each objective-card combination creates a different puzzle.',
  tipsRo: [
    'Uită-te la obiectivele comune înainte de a plasa prima țiglă: ele decid ce coridoare merită extinse.',
    'Nu izola animalele: grupurile mari aduc mai mult decât jetoanele răzlețe.',
    'Folosește jetoanele de natură pentru a corecta o pereche nepotrivită sau pentru a întări un grup.',
  ],
  tipsEn: [
    'Check the shared objectives before placing your first tile: they determine which corridors are worth extending.',
    'Do not isolate wildlife: large groups score more than scattered tokens.',
    'Use nature tokens to fix a bad pair or reinforce a wildlife group.',
  ],
  mistakesRo: [
    'Să plasezi un jeton de animale fără să respecți tipul de habitat al țiglei.',
    'Să adaugi o țiglă astfel încât să tai coridoarele deja începute.',
    'Să uiți că obiectivele de habitat pot valora diferit în funcție de forma și dimensiunea coridorului.',
  ],
  mistakesEn: [
    'Placing a wildlife token without respecting the tile’s habitat type.',
    'Adding a tile in a way that cuts through corridors you already started.',
    'Forgetting that habitat objectives can score differently depending on corridor shape and size.',
  ],
  variantsRo: [
    'Se pot juca obiective suplimentare, provocări solo sau varianta Rolling pentru o experiență de tip roll-and-write.',
    'Pachetul Landmarks adaugă un modul de recompense și suport pentru până la șase jucători.',
  ],
  variantsEn: [
    'Play extra objectives, solo challenges or the Rolling variant for a roll-and-write experience.',
    'The Landmarks expansion adds a reward module and support for up to six players.',
  ],
  expansionNoteRo:
    'Extensie Cascadia: necesită jocul de bază {base} pentru a folosi noile țigle și obiective.',
  expansionNoteEn:
    'Cascadia expansion: requires the base game {base} to use the new tiles and objectives.',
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

export const CASCADIA_SEEDS: NewGameSeed[] = buildFamilySeeds(CONFIG, [
  B(
    'cascadia',
    'Cascadia',
    'Combină țigle de habitat și animale pentru a crea cel mai armonios peisaj din Pacificul de Nord-Vest.',
    'Combine habitat tiles and wildlife to create the most harmonious Pacific Northwest landscape.',
    { year: 2021 },
  ),
  B(
    'cascadia-landmarks',
    'Cascadia: Landmarks',
    'Extensia Landmarks adaugă obiective de landmark, noi țigle și suport pentru până la șase jucători.',
    'The Landmarks expansion adds landmark objectives, new tiles and support for up to six players.',
    { kind: 'expansion', requires: 'Cascadia', year: 2023, players: { min: 1, max: 6 } },
  ),
  B(
    'cascadia-alpine-lakes',
    'Cascadia: Alpine Lakes',
    'Continuare autonomă cu țigle dublu-hexagon, lacuri și construcție pe verticală într-un puzzle tridimensional.',
    'A standalone follow-up with double-hex tiles, lakes and vertical stacking in a three-dimensional puzzle.',
    { kind: 'spin-off', year: 2026, noteRo: 'Cascadia: Alpine Lakes este un joc autonom din seria Cascadia și nu necesită jocul de bază Cascadia.', noteEn: 'Cascadia: Alpine Lakes is a standalone game in the Cascadia series and does not require the original Cascadia.' },
  ),
  B(
    'cascadia-junior',
    'Cascadia Junior',
    'Versiunea pentru copii simplifică potrivirea habitatelor și animalelor într-o experiență prietenoasă și colorată.',
    'The children’s version simplifies habitat and wildlife matching into a friendly, colourful experience.',
    { kind: 'spin-off', year: 2025, players: { min: 2, max: 4 }, playTime: { min: 15, max: 25 }, age: 6, complexity: 1 },
  ),
  B(
    'cascadia-rolling-rivers',
    'Cascadia: Rolling Rivers',
    'Versiunea roll-and-write a Cascadiei: aruncă zarurile, completează harta și punctează coridoarele și animalele.',
    'The roll-and-write version of Cascadia: roll dice, fill your map and score corridors and wildlife.',
    { kind: 'spin-off', year: 2023, players: { min: 1, max: 4 }, playTime: { min: 20, max: 30 } },
  ),
  B(
    'cascadia-rolling-hills',
    'Cascadia: Rolling Hills',
    'A doua hârtie roll-and-write din serie aduce dealuri, noi obiective și combinații cu Rolling Rivers.',
    'The second roll-and-write sheet in the series brings hills, new objectives and combinations with Rolling Rivers.',
    { kind: 'spin-off', year: 2024, players: { min: 1, max: 4 }, playTime: { min: 20, max: 30 } },
  ),
]);
