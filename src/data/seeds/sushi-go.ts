import type { NewGameSeed } from '../game-seed';
import { buildFamilySeeds, type FamilyConfig, type SeedBrief } from './compact-seed';

const CONFIG: FamilyConfig = {
  artKey: 'fish',
  palette: { bg: '#1f6f6b', accent: '#f28c6b', ink: '#102b2a', soft: '#fff4e6' },
  youtube: {
    id: 'vkBMxDgteFg',
    title: 'How to play Sushi Go',
    channel: 'Triple S Games',
  },
  defaultPlayers: { min: 2, max: 5 },
  defaultPlayTime: { min: 15, max: 15 },
  defaultAge: 8,
  designer: 'Phil Walker-Harding',
  publisher: 'Gamewright',
  complexity: 1,
  categoriesRo: ['Draft', 'Set Collection', 'Cărți', 'Familie'],
  categoriesEn: ['Drafting', 'Set Collection', 'Card Game', 'Family'],
  descriptionRo:
    'Sushi Go este un joc de draft rapid: alegi o singură carte din mână, o păstrezi, pasezi restul și încerci să formezi cele mai valoroase combinații de sushi până la finalul celor trei runde.',
  descriptionEn:
    'Sushi Go is a quick drafting game: pick one card from your hand, keep it, pass the rest and try to build the most valuable sushi combinations across three rounds.',
  ruleRo:
    'Toți jucătorii aleg simultan câte o carte din mână, o pun în fața lor și pasează restul mâinii în direcția indicată; după ce se epuizează pachetul, se punctează combinațiile.',
  ruleEn:
    'All players simultaneously choose one card from their hand, place it in front of them and pass the remaining cards in the indicated direction; when the deck runs out, score the combinations.',
  componentsRo: [
    'Pachet de cărți cu sushi, wasabi, budincă și alte specialități',
    'Regulament rapid și ajutor de punctaj',
  ],
  componentsEn: [
    'Deck of cards featuring sushi, wasabi, pudding and other treats',
    'Quick rulebook and scoring reference',
  ],
  flowRo: [
    'Împarte câte o mână egală fiecărui jucător, apoi toți aleg simultan o carte.',
    'Dezvăluie cărțile alese, pune-le în fața ta și pasează mâna rămasă vecinului conform direcției runde.',
    'După ce toate cărțile sunt jucate, punctează combinațiile și pregătește runda următoare.',
  ],
  flowEn: [
    'Deal an equal hand to every player, then everyone chooses one card simultaneously.',
    'Reveal the chosen cards, place them in front of you and pass the remaining hand to your neighbour in the round’s direction.',
    'Once all cards are played, score the combinations and set up the next round.',
  ],
  scoringRo: 'Punctele vin din seturi de nigiri, maki, tempura, sashimi, dumplings și alte combinații; budinca acordă bonusuri la finalul jocului.',
  scoringEn: 'Points come from sets of nigiri, maki, tempura, sashimi, dumplings and other combinations; pudding awards end-game bonuses.',
  tipsRo: [
    'Urmărește ce cărți pasezi: nu lăsa adversarului exact combinația de care are nevoie.',
    'Wasabi dublează următorul nigiri, așa că plănuiește-l cu o carte valoroasă.',
    'Pentru maki, uneori este mai bine să iei două cărți sigure decât să speri la majoritatea.',
  ],
  tipsEn: [
    'Watch what you pass: do not hand an opponent the exact combination they need.',
    'Wasabi doubles the next nigiri, so plan it with a valuable card.',
    'For maki, sometimes two safe cards are better than chasing the majority.',
  ],
  mistakesRo: [
    'Să uiți să pasezi restul mâinii sau să pasezi în direcția greșită.',
    'Să nu separi corect cărțile care punctează la finalul rundei de cele care se evaluează la finalul jocului.',
    'Să aduni prea multe tipuri diferite de cărți fără să finalizezi nicio combinație.',
  ],
  mistakesEn: [
    'Forgetting to pass the remaining hand or passing in the wrong direction.',
    'Failing to distinguish cards that score at round end from those scored at game end.',
    'Collecting too many different card types without completing any set.',
  ],
  variantsRo: [
    'Se pot juca două runde pentru o partidă mai scurtă sau mai multe runde pentru un scor mai stabil.',
    'În Sushi Go Party! se pot alege meniuri diferite și se poate juca până la opt jucători.',
  ],
  variantsEn: [
    'Play two rounds for a shorter game or more rounds for a steadier score.',
    'Sushi Go Party! lets you choose different menus and play with up to eight players.',
  ],
  expansionNoteRo:
    'Supliment sau variantă Sushi Go: verifică ediția necesară și regulile specifice de pe cutie.',
  expansionNoteEn:
    'Sushi Go add-on or variant: check the required edition and specific rules on the box.',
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

export const SUSHI_GO_SEEDS: NewGameSeed[] = buildFamilySeeds(CONFIG, [
  B(
    'sushi-go',
    'Sushi Go!',
    'Draft rapid de sushi: alege o carte, pasează restul și formează cele mai gustoase combinații în trei runde.',
    'Fast sushi drafting: pick a card, pass the rest and build the tastiest combinations over three rounds.',
    { year: 2013 },
  ),
  B(
    'sushi-go-party',
    'Sushi Go Party!',
    'Ediția de petrecere extinde jocul până la opt jucători și oferă meniuri configurabile pentru fiecare partidă.',
    'The party edition expands the game to eight players and offers configurable menus for every session.',
    { kind: 'spin-off', year: 2016, players: { min: 2, max: 8 }, playTime: { min: 20, max: 20 } },
  ),
  B(
    'sushi-roll',
    'Sushi Roll',
    'Spin-off-ul cu zaruri al Sushi Go: aruncă, alege și pasează zarurile pentru a forma combinații câștigătoare.',
    'The dice spin-off of Sushi Go: roll, choose and pass dice to build winning combinations.',
    { kind: 'spin-off', year: 2019, playTime: { min: 20, max: 30 } },
  ),
  B(
    'sushi-go-spin-some-for-dim-sum',
    'Sushi Go!: Spin Some for Dim Sum',
    'Noua variantă adaugă farfurioare rotitoare, găluște la abur și un pluș mistreț pentru runde pline de surprize.',
    'The new variant adds spinning trays, steamed buns and a plushie for rounds full of surprises.',
    { kind: 'spin-off', year: 2023, players: { min: 2, max: 6 }, playTime: { min: 20, max: 30 } },
  ),
]);
