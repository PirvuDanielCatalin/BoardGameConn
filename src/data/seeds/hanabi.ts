import type { NewGameSeed } from '../game-seed';
import { buildFamilySeeds, type FamilyConfig, type SeedBrief } from './compact-seed';

const CONFIG: FamilyConfig = {
  artKey: 'cards-wild',
  palette: { bg: '#1b2a4a', accent: '#e05a47', ink: '#0e1424', soft: '#eef4ff' },
  youtube: {
    id: 'd_js_3S_7K8',
    title: 'How to Play Hanabi | Roll For Crit',
    channel: 'Roll For Crit',
  },
  defaultPlayers: { min: 2, max: 5 },
  defaultPlayTime: { min: 30, max: 30 },
  defaultAge: 8,
  designer: 'Antoine Bauza',
  publisher: 'Abacusspiele / R&R Games',
  complexity: 2,
  categoriesRo: ['Cooperație', 'Deducție', 'Cărți', 'Familie'],
  categoriesEn: ['Cooperative', 'Deduction', 'Card Game', 'Family'],
  descriptionRo:
    'Hanabi este jocul cooperativ invers: nu vezi propriile cărți, dar vezi mâinile colegilor și trebuie să le oferi indicii limitate pentru a construi împreună focuri de artificii perfecte.',
  descriptionEn:
    'Hanabi is the cooperative game played backwards: you cannot see your own cards but see everyone else’s hands, and must give limited clues to build perfect fireworks together.',
  ruleRo:
    'Oferă indicii despre culoare sau număr cheltuind jetoanele de indicii, joacă sau aruncă o carte din mână și construiește teancuri crescătoare de la 1 la 5 pentru fiecare culoare fără să epuizezi cele trei șanse de eroare.',
  ruleEn:
    'Give colour or number clues by spending clue tokens, play or discard a card from your hand and build ascending stacks from 1 to 5 in each colour without using up all three strikes.',
  componentsRo: [
    'Cărți de artificii în cinci culori, cu valori de la 1 la 5',
    'Jetoane de indicii, jetoane de ceas și jetoane de eroare (fulgere)',
  ],
  componentsEn: [
    'Firework cards in five colours, numbered 1 to 5',
    'Clue tokens, clock tokens and strike tokens (lightning bolts)',
  ],
  flowRo: [
    'În sensul acelor de ceasornic, jucătorul activ poate da un indiciu, poate juca o carte sau poate arunca o carte.',
    'Cărțile jucate trebuie să continue seria fiecărei culori (1, 2, 3...); o carte greșită consumă o eroare și poate pune capăt jocului.',
    'Când jucătorii au construit toate cele cinci teancuri sau au rămas fără cărți, jocul se termină și se calculează scorul.',
  ],
  flowEn: [
    'Clockwise, the active player may give one clue, play a card or discard a card.',
    'Played cards must continue each colour’s sequence (1, 2, 3...); a wrong play costs a strike and may end the game.',
    'When all five stacks are complete or the deck runs out, the game ends and the score is calculated.',
  ],
  scoringRo: 'Scorul este suma celei mai înalte cărți construite în fiecare culoare; 25 de puncte reprezintă focul de artificii perfect.',
  scoringEn: 'The score is the sum of the highest card completed in each colour; 25 points is the perfect firework.',
  tipsRo: [
    'Folosește indiciile cu grijă: o informație despre o singură carte poate fi mai valoroasă decât două indicii vagi.',
    'Urmărește ce cărți au fost aruncate și ce indicii au primit ceilalți, ca să deduci ce au în mână.',
    'Nu juca o carte doar pentru că pare sigură: verifică dacă există deja o valoare mai mică neconstruită.',
  ],
  tipsEn: [
    'Use clues carefully: information about a single card can be worth more than two vague clues.',
    'Track discards and clues given to others so you can deduce their hands.',
    'Do not play a card just because it seems safe: check whether a lower value is still missing.',
  ],
  mistakesRo: [
    'Să dai indicii care se aplică mai multor cărți fără să precizezi numărul sau culoarea relevantă.',
    'Să uiți că nu poți vedea propria mână și să te bazezi pe presupuneri neconfirmate.',
    'Să arunci cărți esențiale când jetoanele de indicii sunt epuizate.',
  ],
  mistakesEn: [
    'Giving a clue that applies to several cards without clarifying the relevant number or colour.',
    'Forgetting that you cannot see your own hand and relying on unconfirmed guesses.',
    'Discarding essential cards when clue tokens have run out.',
  ],
  variantsRo: [
    'Se poate juca cu șase culori sau cu varianta Multicolor și cu reguli mai permisive pentru începători.',
    'Pentru partide mai relaxate, jucătorii pot permite rearanjarea mâinii sau discuții limitate înainte de joc.',
  ],
  variantsEn: [
    'Play with a sixth colour or the Multicolor variant, or use more forgiving rules for beginners.',
    'For relaxed games, players may allow hand rearranging or limited discussion before play.',
  ],
  expansionNoteRo:
    'Extensie pentru Hanabi: necesită jocul de bază {base} sau o ediție compatibilă indicată pe cutie.',
  expansionNoteEn:
    'Hanabi expansion: requires the base game {base} or a compatible edition listed on the box.',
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

export const HANABI_SEEDS: NewGameSeed[] = buildFamilySeeds(CONFIG, [
  B(
    'hanabi',
    'Hanabi',
    'Colaborează fără să-ți vezi cărțile și construiește focuri de artificii cu indicii limitate.',
    'Cooperate without seeing your own cards and build fireworks with limited clues.',
    { year: 2010, publisher: 'Abacusspiele / R&R Games' },
  ),
  B(
    'hanabi-deluxe',
    'Hanabi Deluxe',
    'Ediția deluxe înlocuiește cărțile cu țigle tactile și include componente premium pentru jucători.',
    'The deluxe edition replaces cards with tactile tiles and includes premium components.',
    { kind: 'edition', year: 2013 },
  ),
  B(
    'hanabi-deluxe-ii',
    'Hanabi Deluxe II',
    'A doua ediție deluxe include țigle pentru jocul de bază și pentru expansiunea Master Artisan.',
    'The second deluxe edition includes tiles for the base game and the Master Artisan expansion.',
    {
      kind: 'edition',
      year: 2021,
      noteRo: 'Hanabi Deluxe II include componentele jocului de bază și expansiunea Master Artisan în format țigle.',
      noteEn: 'Hanabi Deluxe II includes the base game components and the Master Artisan expansion as tiles.',
    },
  ),
  B(
    'hanabi-master-artisan-expansion',
    'Hanabi Master Artisan Expansion',
    'Extensia adaugă șase țigle Master Artisan și valoare nouă care încurajează planificarea pe termen lung.',
    'The expansion adds six Master Artisan tiles and a new value that rewards long-term planning.',
    { kind: 'expansion', requires: 'Hanabi', year: 2021 },
  ),
  B(
    'hanabi-black-powder-expansion',
    'Hanabi Black Powder Expansion',
    'Pachetul de 10 cărți Black Powder introduce efecte explozive și riscuri suplimentare.',
    'The 10-card Black Powder pack introduces explosive effects and extra risks.',
    {
      kind: 'expansion',
      requires: 'Hanabi',
      year: 2018,
      noteRo: 'Black Powder Expansion necesită ediția Hanabi R&R Games indicată în regulament și poate include reguli specifice.',
      noteEn: 'Black Powder Expansion requires the indicated R&R Games Hanabi edition and uses its specific rules.',
    },
  ),
]);
