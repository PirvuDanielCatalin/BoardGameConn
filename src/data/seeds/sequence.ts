import type { NewGameSeed } from '../game-seed';
import { buildFamilySeeds, type FamilyConfig, type SeedBrief } from './compact-seed';

const CONFIG: FamilyConfig = {
  artKey: 'board',
  palette: { bg: '#1f4e79', accent: '#7ac74f', ink: '#10263b', soft: '#eef5fb' },
  youtube: {
    id: 'LDttsej2d9o',
    title: 'How To Play Sequence',
    channel: 'Gather Together Games',
  },
  defaultPlayers: { min: 2, max: 12 },
  defaultPlayTime: { min: 20, max: 30 },
  defaultAge: 7,
  designer: 'Douglas Reuter',
  publisher: 'Jax Games / Goliath',
  complexity: 1,
  categoriesRo: ['Abstract', 'Cărți', 'Familie', 'Potrivire'],
  categoriesEn: ['Abstract', 'Card Game', 'Family', 'Matching'],
  descriptionRo:
    'Sequence este un joc de potrivire pe tablă: joci o carte din mână pe spațiul cu aceeași valoare și simbol, așezi un jeton și încerci să creezi linii de cinci din culoarea deltei tale.',
  descriptionEn:
    'Sequence is a board matching game: play a card from your hand on the matching space with the same value and suit, place a chip and try to make lines of five in your team’s colour.',
  ruleRo:
    'La fiecare tură joci o carte pe un spațiu liber corespunzător, apoi tragi o carte; câștigi formând secvențele de cinci jetoane cerute de ediție.',
  ruleEn:
    'On each turn play a card on the matching empty space, then draw a card; win by completing the five-chip sequences required by the edition.',
  componentsRo: [
    'Tablă de joc cu cărți de poker și colțuri libere',
    'Cărți de joc, jetoane de două culori și regulament',
  ],
  componentsEn: [
    'Game board with poker-card spaces and free corners',
    'Playing cards, two-colour chips and rulebook',
  ],
  flowRo: [
    'La fiecare tură alege o carte din mână și plasează un jeton pe un spațiu liber care arată aceeași carte.',
    'Trage o carte la sfârșitul turei; colțurile libere pot fi folosite de toți jucătorii ca spații wild.',
    'Când un jucător sau o echipă obține numărul necesar de secvențe de cinci, câștigă jocul.',
  ],
  flowEn: [
    'On your turn choose a card from your hand and place a chip on an empty matching board space.',
    'Draw a card at the end of your turn; free corners can be used by any player as wild spaces.',
    'When a player or team completes the required number of five-chip sequences, they win the game.',
  ],
  scoringRo: 'Nu există puncte: câștigă primul jucător sau echipă care completează două secvențe de cinci jetoane de culoarea sa.',
  scoringEn: 'There are no points: the first player or team to complete two sequences of five chips in their colour wins.',
  tipsRo: [
    'Construiește-ți secvențele pe linii paralele, ca o singură carte să nu blocheze tot planul.',
    'Nu ignora colțurile libere: sunt spații wild foarte valoroase.',
    'Urmărește cărțile deja jucate pentru a ști ce mai poate apărea.',
  ],
  tipsEn: [
    'Build sequences on parallel lines so one card does not block your whole plan.',
    'Do not ignore free corners: they are valuable wild spaces.',
    'Track played cards to know what can still come up.',
  ],
  mistakesRo: [
    'Să plasezi jetonul pe un spațiu care nu corespunde cărții jucate.',
    'Să uiți că doi jucători pot bloca un spațiu al adversarului și că secvențele nu pot fi refolosite.',
    'Să ignori faptul că un joker înlocuiește orice carte și poate completa linia.',
  ],
  mistakesEn: [
    'Placing a chip on a space that does not match the played card.',
    'Forgetting that two players can block an opponent’s space and sequences cannot be reused.',
    'Ignoring that a joker substitutes for any card and can complete a line.',
  ],
  variantsRo: [
    'Pentru partide mai scurte se poate câștiga cu o singură secvență stabilită înainte de joc.',
    'Se pot juca variante tematice cu state, numere, litere sau zaruri.',
  ],
  variantsEn: [
    'For shorter games, agree to win with a single sequence before play.',
    'Try thematic versions with states, numbers, letters or dice.',
  ],
  expansionNoteRo:
    'Joc sau variantă Sequence: verifică regulile specifice ale ediției; unele seturi sunt autonome, altele se combină cu jocul de bază.',
  expansionNoteEn:
    'Sequence game or variant: check the edition’s specific rules; some sets are standalone, others combine with the base game.',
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

export const SEQUENCE_SEEDS: NewGameSeed[] = buildFamilySeeds(CONFIG, [
  B(
    'sequence',
    'Sequence',
    'Potrivește cărțile pe tablă și construiește două linii de cinci jetoane înainte de adversari.',
    'Match cards on the board and build two lines of five chips before your opponents.',
    { year: 1982, ruleRo: 'Joacă o carte pe spațiul corespunzător, așază un jeton, trage o carte și caută să completezi două secvențe de cinci.', ruleEn: 'Play a card on the matching space, place a chip, draw a card and aim to complete two sequences of five.' },
  ),
  B(
    'sequence-states-and-capitals',
    'Sequence: States and Capitals',
    'Varianta educativă potrivește statele SUA cu capitalele lor și adaugă geografie în fiecare secvență.',
    'The educational variant matches US states with their capitals and adds geography to every sequence.',
    { kind: 'spin-off', year: 1999, age: 8, playTime: { min: 20, max: 30 } },
  ),
  B(
    'sequence-numbers',
    'Sequence Numbers',
    'Versiunea cu numere înlocuiește cărțile cu operații și potriviri numerice pentru cei mici.',
    'The numbers version replaces cards with arithmetic and number matching for young players.',
    { kind: 'spin-off', year: 2005, age: 5, players: { min: 2, max: 6 }, playTime: { min: 15, max: 25 } },
  ),
  B(
    'sequence-25th-anniversary',
    'Sequence 25th Anniversary Edition',
    'Ediția aniversară de 25 de ani aduce componentel premium și o tablă elegantă pentru colecționari.',
    'The 25th-anniversary edition brings premium components and an elegant board for collectors.',
    { kind: 'edition', year: 2007 },
  ),
  B(
    'sequence-jumbo',
    'Sequence Jumbo / Giant Tube Game',
    'Formatul uriaș cu tablă mare și piese mari este gândit pentru podea, petreceri și evenimente.',
    'The giant format with a large board and big pieces is made for floor play, parties and events.',
    { kind: 'edition', players: { min: 2, max: 12 } },
  ),
  B(
    'sequence-travel',
    'Sequence in a Tin / Travel Sequence',
    'Versiunea de călătorie într-o cutie metalică păstrează jocul complet într-un format compact.',
    'The travel version in a tin keeps the full game in a compact format.',
    { kind: 'edition', players: { min: 2, max: 6 }, playTime: { min: 20, max: 30 } },
  ),
  B(
    'sequence-deluxe',
    'Sequence Deluxe Edition',
    'Ediția deluxe / premium oferă o tablă mai groasă, jetoane îmbunătățite și prezentare de calitate.',
    'The deluxe/premium edition offers a thicker board, improved chips and quality presentation.',
    { kind: 'edition', aliases: ['sequence premium edition'] },
  ),
  B(
    'sequence-for-kids',
    'Sequence for Kids',
    'Versiunea pentru copii folosește animale și imagini în loc de cărți de poker pentru potriviri simple.',
    'The children’s version uses animals and pictures instead of poker cards for simple matching.',
    { kind: 'spin-off', year: 2001, players: { min: 2, max: 4 }, age: 3, playTime: { min: 15, max: 20 } },
  ),
  B(
    'sequence-letters',
    'Sequence Letters',
    'Jocul cu litere și sunete inițiale ajută copiii să învețe alfabetul prin potriviri vesele.',
    'The letters and beginning-sounds game helps children learn the alphabet through cheerful matching.',
    { kind: 'spin-off', year: 2004, players: { min: 2, max: 4 }, age: 4, playTime: { min: 15, max: 20 } },
  ),
  B(
    'sequence-dice',
    'Sequence Dice',
    'Spin-off-ul cu zaruri înlocuiește cărțile cu aruncări și provoacă jucătorii să formeze secvențe pe tablă.',
    'The dice spin-off replaces cards with rolls and challenges players to form sequences on the board.',
    { kind: 'spin-off', year: 2007, players: { min: 2, max: 6 }, playTime: { min: 20, max: 30 } },
  ),
]);
