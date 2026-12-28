import type { NewGameSeed } from '../game-seed';
import { buildFamilySeeds, type FamilyConfig, type SeedBrief } from './compact-seed';

const CONFIG: FamilyConfig = {
  artKey: 'cards-wild',
  palette: { bg: '#9a261f', accent: '#f2c14e', ink: '#2a0e0c', soft: '#fff1de' },
  youtube: {
    id: 'xVLdZc5iDU8',
    title: 'how to play LIGRETTO (official gameplay and rules) | SPIELREGELN TV',
    channel: 'SPIELREGELN TV',
  },
  defaultPlayers: { min: 2, max: 12 },
  defaultPlayTime: { min: 10, max: 30 },
  defaultAge: 8,
  designer: 'Michael Michaels',
  publisher: 'Schmidt Spiele',
  complexity: 1,
  categoriesRo: ['Cărți', 'Viteză', 'Petrecere', 'Familie'],
  categoriesEn: ['Card Game', 'Speed', 'Party', 'Family'],
  descriptionRo:
    'Ligretto este jocul viteză în care toți jucătorii joacă simultan: începi stive noi cu cartea 1, continui secvențele de la 2 la 10 în culorile potrivite și strigi „Ligretto!” când rămâi fără stiva de cărți.',
  descriptionEn:
    'Ligretto is the speed game where everyone plays simultaneously: start new piles with a 1, continue sequences from 2 to 10 in matching colours and shout “Ligretto!” when your stack is empty.',
  ruleRo:
    'Toți jucătorii joacă în același timp: plasează cărți pe stivele comune de la 1 la 10 în ordine crescătoare, scapi de stiva de cărți și strigi „Ligretto!” la finalul rundei.',
  ruleEn:
    'All players play at the same time: place cards on shared piles in ascending order from 1 to 10, empty your draw stack and shout “Ligretto!” at the round’s end.',
  componentsRo: [
    'Cărți de joc colorate pentru fiecare jucător, cu stive de 40 de cărți',
    'Regulament și cutie pentru păstrarea pachetelor',
  ],
  componentsEn: [
    'Colour-coded player decks, 40 cards per player',
    'Rulebook and box for storing the packs',
  ],
  flowRo: [
    'Fiecare jucător își amestecă pachetul, își pregătește stiva de cărți și mâna de pornire.',
    'La semnal, toți joacă simultan cărți pe stivele lor și pe stivele comune, în ordine de la 1 la 10.',
    'Când un jucător termină stiva strigă „Ligretto!”, runda se oprește și se punctează.',
  ],
  flowEn: [
    'Each player shuffles their deck, prepares the draw stack and starting hand.',
    'At the signal everyone plays simultaneously, placing cards on their own and shared piles in ascending order from 1 to 10.',
    'When a player empties their stack they shout “Ligretto!”, the round stops and scoring begins.',
  ],
  scoringRo: 'Fiecare carte jucată în zona comună valorează un punct, iar fiecare carte rămasă în stivă scade două puncte; se joacă mai multe runde până la un total stabilit.',
  scoringEn: 'Each card played to the centre is worth one point while each card left in the stack costs two; play several rounds to an agreed total.',
  tipsRo: [
    'Joacă rapid cărțile mici: o stivă nouă pornită la momentul potrivit poate debloca toată mâna.',
    'Urmărește stivele comune: dacă toți așteaptă un 1, pregătește-te să îl pui imediat.',
    'Nu uita să spui „Ligretto!” când rămâi fără stiva de cărți.',
  ],
  tipsEn: [
    'Play low cards quickly: starting a new pile at the right moment can unlock your whole hand.',
    'Watch the shared piles: if everyone needs a 1, be ready to play it immediately.',
    'Do not forget to shout “Ligretto!” when your draw stack is empty.',
  ],
  mistakesRo: [
    'Să uiți ordinea 1–10 sau să pui o carte de culoare greșită pe o stivă.',
    'Să continui să joci după ce un jucător a strigat „Ligretto!”.',
    'Să amesteci pachetele de culori fără să verifici marcajele din spatele cărților.',
  ],
  mistakesEn: [
    'Forgetting the 1–10 order or putting the wrong colour on a pile.',
    'Continuing to play after someone has shouted “Ligretto!”.',
    'Mixing different coloured packs without checking the card-back markings.',
  ],
  variantsRo: [
    'Mai multe pachete de culori diferite pot fi combinate pentru a juca până la 12 persoane.',
    'Se pot juca runde scurte de 10–15 minute sau meciuri până la un scor stabilit.',
  ],
  variantsEn: [
    'Combine several coloured packs to play with up to 12 people.',
    'Play short 10–15 minute sessions or matches to an agreed score.',
  ],
  expansionNoteRo:
    'Set Ligretto: pachetele de diferite culori pot fi combinate pentru mai mulți jucători; verifică regulile ediției pentru compatibilitate.',
  expansionNoteEn:
    'Ligretto set: differently coloured packs can be combined for more players; check the edition’s compatibility rules.',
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

export const LIGRETTO_SEEDS: NewGameSeed[] = buildFamilySeeds(CONFIG, [
  B(
    'ligretto',
    'Ligretto (roșu)',
    'Jocul clasic de viteză cu pachetul roșu: toți joacă simultan cărțile de la 1 la 10 și strigă „Ligretto!”.',
    'The classic speed game with the red pack: everyone plays cards from 1 to 10 at once and shouts “Ligretto!”.',
    { year: 1988, aliases: ['ligretto red', 'ligretto rot', 'ligretto rosu'] },
  ),
  B(
    'ligretto-blue',
    'Ligretto (albastru)',
    'Pachetul albastru poate fi combinat cu cel roșu și verde pentru a juca între 2 și 12 persoane.',
    'The blue pack combines with red and green for games of 2 to 12 players.',
    { year: 2000, aliases: ['ligretto blue', 'ligretto blau'] },
  ),
  B(
    'ligretto-green',
    'Ligretto (verde)',
    'Pachetul verde completează colecția de culori și extinde numărul de jucători simultani.',
    'The green pack completes the colour collection and expands the simultaneous player count.',
    { year: 2000, aliases: ['ligretto green', 'ligretto grun'] },
  ),
  B(
    'ligretto-kids',
    'Ligretto Kids / Junior',
    'Versiunea pentru copii simplifică numerele și regulile pentru runde vesele și rapide.',
    'The children’s version simplifies numbers and rules for cheerful, fast rounds.',
    { kind: 'spin-off', year: 2008, players: { min: 2, max: 4 }, age: 5, playTime: { min: 10, max: 20 }, aliases: ['ligretto junior'] },
  ),
  B(
    'ligretto-dice',
    'Ligretto Dice',
    'Versiunea cu zaruri a jocului Ligretto aduce potriviri rapide și runde de aruncat și așezat.',
    'The dice version of Ligretto brings fast matching, rolling and placing rounds.',
    { kind: 'spin-off', year: 2012, players: { min: 2, max: 4 }, playTime: { min: 10, max: 20 } },
  ),
  B(
    'ligretto-fun-run',
    'Ligretto Fun Run',
    'Jocul de alergare amuzantă combină viteza Ligretto cu o temă sportivă și componente vesele.',
    'The fun running game combines Ligretto speed with a sports theme and cheerful components.',
    { kind: 'spin-off', year: 2016, players: { min: 2, max: 4 }, age: 6, playTime: { min: 10, max: 20 } },
  ),
  B(
    'ligretto-football',
    'Ligretto Fußball / Football',
    'Ediția de fotbal a lui Ligretto aduce cărți tematice și reguli inspirate din meciul de fotbal.',
    'The football edition of Ligretto brings themed cards and rules inspired by the beautiful game.',
    { kind: 'spin-off', year: 2014, players: { min: 2, max: 4 }, age: 6, playTime: { min: 10, max: 20 }, aliases: ['ligretto fussball', 'ligretto football'] },
  ),
]);
