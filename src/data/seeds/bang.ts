import type { NewGameSeed } from '../game-seed';
import { buildFamilySeeds, type FamilyConfig, type SeedBrief } from './compact-seed';

const CONFIG: FamilyConfig = {
  artKey: 'cards-wild',
  palette: { bg: '#6b2d1a', accent: '#e2a83d', ink: '#24130d', soft: '#fff0d4' },
  youtube: {
    id: 'dcanu6cwfxc',
    title: 'How to play BANG!',
    channel: 'Triple S Games',
  },
  defaultPlayers: { min: 4, max: 7 },
  defaultPlayTime: { min: 20, max: 40 },
  defaultAge: 8,
  designer: 'Emiliano Sciarra',
  publisher: 'dV Giochi',
  complexity: 2,
  categoriesRo: ['Rol ascuns', 'Western', 'Bluff', 'Cărți', 'Petrecere'],
  categoriesEn: ['Hidden Role', 'Western', 'Bluffing', 'Card Game', 'Party'],
  descriptionRo:
    'BANG! este duelul western cu identități ascunse: Șeriful și adjuncții săi vânează bandiții, bandiții vor să-l elimine pe Șerif, iar Renegatul așteaptă momentul potrivit pentru a rămâne singur în viață.',
  descriptionEn:
    'BANG! is a hidden-identity western showdown: the Sheriff and deputies hunt outlaws, the outlaws want the Sheriff dead, and the Renegade waits for the right moment to be the last one standing.',
  ruleRo:
    'Tragi două cărți, joci cărți de echipament, atacuri și efecte speciale, apoi aplici distanța dată de locul la masă și simbolurile personajului; fiecare facțiune are propria condiție de victorie.',
  ruleEn:
    'Draw two cards, play equipment, attacks and special effects, then respect the seating distance and character abilities; each faction has its own victory condition.',
  componentsRo: [
    'Cărți de rol cu identități ascunse și cărți de personaj',
    'Pachet de cărți de joc cu arme, cărți Bang!, Missed!, Beer! și alte efecte',
  ],
  componentsEn: [
    'Hidden-role cards and character cards',
    'Playing deck with weapons, Bang!, Missed!, Beer! and other effects',
  ],
  flowRo: [
    'Fiecare jucător primește un rol secret și un personaj cu abilitate proprie; Șeriful este singurul cunoscut.',
    'În tură tragi două cărți, joci câte cărți dorești și respecți limita de una pe tură pentru atacuri, apoi treci mai departe.',
    'Când un jucător este eliminat își dezvăluie rolul; jocul continuă până când o facțiune își atinge obiectivul.',
  ],
  flowEn: [
    'Each player receives a secret role and a character with a unique ability; only the Sheriff is known.',
    'On your turn draw two cards, play as many cards as you like while respecting the once-per-turn attack limit, then pass on.',
    'When a player is eliminated they reveal their role; play continues until a faction achieves its objective.',
  ],
  scoringRo: 'Nu există punctaj: victoria este determinată de supraviețuirea și de eliminarea facțiunii adverse conform rolurilor.',
  scoringEn: 'There is no point tally: victory depends on survival and eliminating the opposing faction according to the roles.',
  tipsRo: [
    'Nu dezvălui prea repede cine ești: un atac bine plasat poate trăda mai mult decât o spune rolul.',
    'Poziția la masă decide distanța, așa că ține cont de vecini când alegi ținta.',
    'Păstrează o carte Missed! sau Beer! pentru momentele în care Șeriful este atacat.',
  ],
  tipsEn: [
    'Do not reveal your allegiance too early: a well-placed attack can say more than your role.',
    'Seating position determines distance, so think about your neighbours when choosing a target.',
    'Keep a Missed! or Beer! card for moments when the Sheriff is under attack.',
  ],
  mistakesRo: [
    'Să uiți limitele de distanță și de atacuri pe tură.',
    'Să joci cărți care nu se potrivesc personajului sau echipamentului activ.',
    'Să scoți din joc un jucător fără să verifici dacă rolul lui schimbă imediat condiția de victorie.',
  ],
  mistakesEn: [
    'Forgetting distance limits and the once-per-turn attack limit.',
    'Playing cards that do not match your character or active equipment.',
    'Eliminating a player without checking whether their role immediately changes the victory condition.',
  ],
  variantsRo: [
    'Se pot adăuga personaje, cărți de eveniment sau reguli de expansiune pentru partide mai complexe.',
    'Pentru grupuri mici se poate folosi varianta cu mai puține roluri sau jocul cu zaruri.',
  ],
  variantsEn: [
    'Add characters, event cards or expansion rules for more complex sessions.',
    'For small groups use the reduced-role variant or the dice game.',
  ],
  expansionNoteRo:
    'Extensie BANG!: necesită jocul de bază {base} pentru a folosi noile cărți și reguli.',
  expansionNoteEn:
    'BANG! expansion: requires the base game {base} to use the new cards and rules.',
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

export const BANG_SEEDS: NewGameSeed[] = buildFamilySeeds(CONFIG, [
  B(
    'bang',
    'BANG!',
    'Duel western cu roluri ascunse: identifică bandiții, protejează Șeriful sau rămâi ultimul în viață.',
    'A hidden-role western showdown: identify outlaws, protect the Sheriff or be the last one standing.',
    { year: 2002 },
  ),
  B(
    'bang-high-noon',
    'BANG! High Noon',
    'Extensia High Noon aduce un pachet de cărți de eveniment care schimbă regulile la fiecare rând.',
    'The High Noon expansion brings an event deck that changes the rules each turn.',
    { kind: 'expansion', requires: 'BANG!', year: 2003 },
  ),
  B(
    'bang-dodge-city',
    'BANG! Dodge City',
    'Dodge City adaugă personaje, cărți și opțiuni de joc pentru grupuri mai mari.',
    'Dodge City adds characters, cards and gameplay options for larger groups.',
    { kind: 'expansion', requires: 'BANG!', year: 2004, players: { min: 4, max: 8 } },
  ),
  B(
    'bang-a-fistful-of-cards',
    'BANG! A Fistful of Cards',
    'Un pachet de evenimente cu efecte puternice și combinații surprinzătoare pentru fiecare rundă.',
    'An event deck with powerful effects and surprising combinations for every round.',
    { kind: 'expansion', requires: 'BANG!', year: 2005 },
  ),
  B(
    'bang-wild-west-show',
    'BANG! Wild West Show',
    'Extensia transformă meciul într-un spectacol western cu personaje și cărți noi.',
    'The expansion turns the match into a western show with new characters and cards.',
    { kind: 'expansion', requires: 'BANG!', year: 2010 },
  ),
  B(
    'bang-gold-rush',
    'BANG! Gold Rush',
    'Goana după aur aduce noi obiective, cărți de echipament și alegeri tactice în fiecare tură.',
    'The gold rush adds new objectives, equipment cards and tactical choices each turn.',
    { kind: 'expansion', requires: 'BANG!', year: 2011 },
  ),
  B(
    'bang-the-valley-of-shadows',
    'BANG! The Valley of Shadows',
    'Valea umbrelor adaugă mecanici mai întunecate, personaje noi și efecte care pedepsesc greșelile.',
    'The Valley of Shadows adds darker mechanics, new characters and punishing effects.',
    { kind: 'expansion', requires: 'BANG!', year: 2014 },
  ),
  B(
    'bang-armed-and-dangerous',
    'BANG! Armed & Dangerous',
    'Extensia extinde arsenalul cu arme, echipamente și reguli de atac mai variate.',
    'The expansion widens the arsenal with weapons, equipment and more varied attack rules.',
    { kind: 'expansion', requires: 'BANG!', year: 2017 },
  ),
  B(
    'bang-the-great-train-robbery',
    'BANG! The Great Train Robbery',
    'Marea jefuire a trenului aduce o aventură de joc cu vagoane, bandiți și cărți tematice.',
    'The Great Train Robbery adds a train adventure with carriages, outlaws and themed cards.',
    { kind: 'expansion', requires: 'BANG!', year: 2021 },
  ),
  B(
    'bang-legends',
    'BANG! Legends',
    'Legendele Vestului sălbatic reintroduc personaje iconice și opțiuni noi pentru jucătorii experimentați.',
    'Legends of the Wild West reintroduce iconic characters and new options for experienced players.',
    { kind: 'expansion', requires: 'BANG!', year: 2024 },
  ),
  B(
    'bang-the-bullet',
    'BANG! The Bullet',
    'Cutia-metalică de colecție reunește jocul de bază și componente extinse într-un format special.',
    'The collector’s metal box gathers the base game and expanded components in a special format.',
    { kind: 'edition', year: 2007, noteRo: 'BANG! The Bullet este o ediție de colecție care include jocul de bază și suplimente; verifică lista componentelor din cutie.', noteEn: 'BANG! The Bullet is a collector edition that includes the base game and add-ons; check the box contents list.' },
  ),
  B(
    'bang-10th-anniversary',
    'BANG! 10th Anniversary Edition',
    'Ediția aniversară de zece ani aduce artă nouă și componente premium pentru comunitatea BANG!.',
    'The tenth-anniversary edition brings new art and premium components for the BANG! community.',
    { kind: 'edition', year: 2012 },
  ),
  B(
    'bang-dynamite-box',
    'BANG! Dynamite Box',
    'Cutia Dynamite oferă spațiu și componente pentru a păstra și juca întreaga colecție BANG!.',
    'The Dynamite Box provides storage and components to keep and play the whole BANG! collection.',
    { kind: 'edition', year: 2023, noteRo: 'BANG! Dynamite Box este o ediție de colecție/stocare; verifică dacă include jocul de bază sau doar cutia și suplimentele.', noteEn: 'BANG! Dynamite Box is a collector/storage edition; check whether it includes the base game or only the box and add-ons.' },
  ),
  B(
    'bang-dynamite-box-collectors-edition',
    'BANG! Dynamite Box Collector’s Edition',
    'Versiunea de colecție Dynamite include jocul de bază, expansiuni și accesorii într-o cutie de lux.',
    'The Dynamite Collector’s Edition includes the base game, expansions and accessories in a luxury box.',
    { kind: 'edition', year: 2023, noteRo: 'Ediția de colecție poate înlocui jocul de bază; verifică inventarul din cutie înainte de a amesteca expansiunile.', noteEn: 'The collector edition may replace the base game; check the box inventory before mixing in expansions.' },
  ),
  B(
    'bang-the-dice-game',
    'BANG! The Dice Game',
    'Versiunea cu zaruri a duelului western, cu roluri ascunse și runde rapide pentru până la opt jucători.',
    'The dice version of the western showdown with hidden roles and quick rounds for up to eight players.',
    { kind: 'spin-off', year: 2013, players: { min: 3, max: 8 }, playTime: { min: 15, max: 20 }, complexity: 1 },
  ),
  B(
    'bang-the-dice-game-old-saloon',
    'BANG! The Dice Game: Old Saloon',
    'Extensia Old Saloon adaugă noi zaruri, roluri și reguli pentru jocul cu zaruri.',
    'The Old Saloon expansion adds new dice, roles and rules for the dice game.',
    { kind: 'expansion', requires: 'BANG! The Dice Game', year: 2015, players: { min: 3, max: 8 }, playTime: { min: 15, max: 20 } },
  ),
  B(
    'bang-duel',
    'BANG! The Duel',
    'Duel direct pentru doi jucători, cu personaje și cărți special concepute pentru confruntarea din Vest.',
    'A direct two-player duel with characters and cards designed for a Western confrontation.',
    { kind: 'spin-off', year: 2015, players: { min: 2, max: 2 }, playTime: { min: 20, max: 30 }, age: 10 },
  ),
  B(
    'bang-the-dice-game-undead-or-alive',
    'BANG! The Dice Game: Undead or Alive',
    'Extensie autonomă cu tematică de zombi și reguli noi pentru jocul cu zaruri BANG!.',
    'A standalone undead-themed expansion with new rules for BANG! The Dice Game.',
    { kind: 'spin-off', year: 2018, players: { min: 3, max: 8 }, playTime: { min: 15, max: 20 } },
  ),
]);
