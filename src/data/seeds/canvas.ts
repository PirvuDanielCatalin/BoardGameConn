import type { NewGameSeed } from '../game-seed';
import { buildFamilySeeds, type FamilyConfig, type SeedBrief } from './compact-seed';

const CONFIG: FamilyConfig = {
  artKey: 'board',
  palette: { bg: '#59436b', accent: '#e6b85c', ink: '#261d30', soft: '#f5f0fa' },
  youtube: {
    id: 'kAZxJTqFgSw',
    title: 'How to play Canvas',
    channel: 'R2i Games',
  },
  defaultPlayers: { min: 1, max: 5 },
  defaultPlayTime: { min: 30, max: 45 },
  defaultAge: 10,
  designer: 'Jeffrey Chin, Andrew Nerger',
  publisher: 'Road to Infamy Games',
  complexity: 2,
  categoriesRo: ['Artă', 'Puzzle', 'Draft', 'Familie'],
  categoriesEn: ['Art', 'Puzzle', 'Drafting', 'Family'],
  descriptionRo:
    'Canvas este un puzzle de transparențe: alegi cărți cu filme colorate, le stratifici în șevaletul tău și creezi o pictură care îndeplinește obiectivele de scor ale tabloului.',
  descriptionEn:
    'Canvas is a transparency puzzle: choose cards with coloured films, layer them in your easel and create a painting that satisfies the scoring objectives.',
  ruleRo:
    'Alege cărți de artă din afișaj, suprapune-le în șevalet pentru a combina culori și simboluri, apoi punctează picturile finalizate și obiectivele comune.',
  ruleEn:
    'Choose art cards from the display, layer them in your easel to combine colours and symbols, then score completed paintings and shared objectives.',
  componentsRo: [
    'Cărți transparente de artă cu forme și culori suprapuse',
    'Șevalete, cărți de albume, obiective și jetoane de inspiratie',
  ],
  componentsEn: [
    'Transparent art cards with overlapping shapes and colours',
    'Easels, album cards, objectives and inspiration tokens',
  ],
  flowRo: [
    'Alege cărți din afișaj sau finalizează o pictură existentă și pregătește noul șevalet.',
    'Suprapune cărțile pe șevalet astfel încât culorile și simbolurile să corespundă cerințelor.',
    'Punctează albumul și obiectivele, apoi continuă până se termină cărțile sau se ating condițiile de final.',
  ],
  flowEn: [
    'Pick cards from the display or finish an existing painting and prepare a fresh easel.',
    'Layer cards on the easel so colours and symbols match the requirements.',
    'Score the album and objectives, then continue until the cards run out or the end condition is met.',
  ],
  scoringRo: 'Picturile finalizate și obiectivele comune aduc puncte; combinațiile de culori și simboluri pot activa bonusuri suplimentare.',
  scoringEn: 'Completed paintings and shared objectives award points; colour and symbol combinations can trigger extra bonuses.',
  tipsRo: [
    'Urmărește obiectivele comune înainte de a alege cartea de sus: o singură transparență poate completa mai multe condiții.',
    'Nu supraîncărca pictura: o compoziție curată punctează mai constant decât una aglomerată.',
    'Planifică finalizarea picturilor astfel încât să nu rămâi blocat cu un șevalet incomplet.',
  ],
  tipsEn: [
    'Check the shared objectives before taking a card: one transparency can satisfy several conditions.',
    'Do not overload the painting: a clean composition scores more consistently than a cluttered one.',
    'Plan painting completions so you are not stuck with an unfinished easel.',
  ],
  mistakesRo: [
    'Să uiți că transparențele suprapuse creează culori noi și pot schimba simbolurile vizibile.',
    'Să finalizezi o pictură fără să verifici dacă îndeplinește cerințele albumului.',
    'Să ignori limita de cărți sau ordinea de draft din afișaj.',
  ],
  mistakesEn: [
    'Forgetting that overlapping transparencies create new colours and can change visible symbols.',
    'Finishing a painting without checking whether it meets the album requirements.',
    'Ignoring the card limit or the drafting order in the display.',
  ],
  variantsRo: [
    'Se pot juca obiective suplimentare, albume diferite sau variante solo cu condiții de scor adaptate.',
    'Pentru jocuri în familie, se pot folosi doar obiectivele simple ale albumelor introductive.',
  ],
  variantsEn: [
    'Use extra objectives, different albums or solo variants with adapted scoring conditions.',
    'For family games, stick to the simple objectives from the introductory albums.',
  ],
  expansionNoteRo:
    'Extensie pentru Canvas: necesită jocul de bază {base}, cu excepția cazului în care nota produsului spune că poate fi jucată autonom.',
  expansionNoteEn:
    'Canvas expansion: requires the base game {base} unless the product note says it can be played on its own.',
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

export const CANVAS_SEEDS: NewGameSeed[] = buildFamilySeeds(CONFIG, [
  B(
    'canvas',
    'Canvas',
    'Stratifică transparențe colorate pe șevalet și pictează opere unice pentru obiectivele albumului.',
    'Layer coloured transparencies on your easel and paint unique works for the album objectives.',
    { year: 2021 },
  ),
  B(
    'canvas-reflections',
    'Canvas: Reflections',
    'Extensie autonomă cu efecte de oglindire, culori negative și noi obiective pentru picturi și mai îndrăznețe.',
    'A standalone expansion with mirror effects, negative colours and new objectives for bolder paintings.',
    {
      kind: 'expansion',
      year: 2023,
      noteRo: 'Canvas: Reflections este o extensie autonomă și poate fi jucată singură sau împreună cu jocul de bază Canvas.',
      noteEn: 'Canvas: Reflections is a standalone expansion and can be played on its own or combined with the base game Canvas.',
    },
  ),
  B(
    'canvas-finishing-touches',
    'Canvas: Finishing Touches',
    'Extensia adaugă tușe finale, detalii aurii și cărți care completează compozițiile pentru puncte extra.',
    'The expansion adds finishing touches, golden details and cards that complete compositions for extra points.',
    { kind: 'expansion', requires: 'Canvas', year: 2024 },
  ),
  B(
    'canvas-trilogy-booster-pack',
    'Canvas: Trilogy Booster Pack',
    'Pachetul promoțional adaugă cărți bonus pentru Canvas, Reflections și Finishing Touches.',
    'The promo pack adds bonus cards for Canvas, Reflections and Finishing Touches.',
    { kind: 'promo', requires: 'Canvas', year: 2024 },
  ),
  B(
    'canvas-deluxe',
    'Canvas Deluxe',
    'Ediția deluxe a jocului Canvas cu componente îmbunătățite și prezentare de colecție.',
    'The deluxe edition of Canvas with upgraded components and collector presentation.',
    { kind: 'edition', year: 2022 },
  ),
  B(
    'canvas-second-edition',
    'Canvas Second Edition',
    'A doua ediție a jocului Canvas aduce clarificări de reguli și componente rafinate.',
    'The second edition of Canvas brings rules clarifications and refined components.',
    { kind: 'edition', year: 2024 },
  ),
  B(
    'canvas-reflections-deluxe',
    'Canvas: Reflections Deluxe',
    'Versiunea deluxe a extensiei Reflections, cu transparențe și materiale de calitate superioară.',
    'The deluxe version of Reflections with premium transparencies and materials.',
    { kind: 'edition', year: 2023 },
  ),
  B(
    'canvas-finishing-touches-deluxe',
    'Canvas: Finishing Touches Deluxe',
    'Ediția deluxe a extensiei Finishing Touches, cu componente și ambalaj de colecție.',
    'The deluxe edition of Finishing Touches with collector components and packaging.',
    { kind: 'edition', year: 2024 },
  ),
  B(
    'canvas-big-box',
    'Canvas Big Box',
    'Cutia mare de colecție reunește jocul de bază și extensiile într-un singur format.',
    'The collector big box gathers the base game and expansions in one package.',
    {
      kind: 'edition',
      year: 2024,
      noteRo: 'Canvas Big Box este o ediție de colecție care include componente din jocul de bază și extensii.',
      noteEn: 'Canvas Big Box is a collector edition containing components from the base game and expansions.',
    },
  ),
]);
