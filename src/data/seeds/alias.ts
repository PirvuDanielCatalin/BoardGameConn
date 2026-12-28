import type { NewGameSeed } from '../game-seed';
import { buildFamilySeeds, type FamilyConfig, type SeedBrief } from './compact-seed';

const CONFIG: FamilyConfig = {
  artKey: 'charades',
  palette: { bg: '#1d2d50', accent: '#f6c445', ink: '#0b1428', soft: '#eef4ff' },
  youtube: {
    id: '94foNcvHXWY',
    title: 'How to play Alias? Tutorial & rules in brief',
    channel: 'Joculescu by howtoplay',
  },
  defaultPlayers: { min: 4, max: 12 },
  defaultPlayTime: { min: 30, max: 60 },
  defaultAge: 11,
  designer: 'Mikko Koivusalo',
  publisher: 'Tactic',
  complexity: 1,
  categoriesRo: ['Petrecere', 'Cuvinte', 'Echipe', 'Familie'],
  categoriesEn: ['Party', 'Word Game', 'Teams', 'Family'],
  descriptionRo:
    'Alias pune accent pe comunicare rapidă: explici cuvinte fără să le rostești, coechipierii ghicesc înainte de expirarea timpului, iar echipa avansează pe tabla de joc cu fiecare reușită.',
  descriptionEn:
    'Alias is all about fast communication: explain words without saying them, teammates guess before time runs out, and the team advances along the board with every success.',
  ruleRo:
    'Explică cuvântul de pe carte folosind definiții, sinonime sau indicii, fără să rostești cuvântul, părți din el sau traduceri directe; fiecare răspuns corect mută pionul înainte.',
  ruleEn:
    'Explain the card’s word using definitions, synonyms or clues without saying the word, parts of it or direct translations; every correct guess moves the pawn forward.',
  componentsRo: [
    'Cărți cu cuvinte și categorii multiple pe fiecare față',
    'Tablă de joc cu traseu, pioni de echipă și nisiparniță de 60 de secunde',
  ],
  componentsEn: [
    'Word cards with multiple categories on each side',
    'Game board with a scoring track, team pawns and a 60-second timer',
  ],
  flowRo: [
    'Formați echipe, alegeți un explicitor și porniți cronometrul de 60 de secunde.',
    'Explicatorul descrie cât mai multe cuvinte din categoria aleasă, iar echipa ghicește și mută pionul.',
    'Când timpul se epuizează, echipa următoare preia rândul; prima echipă care ajunge la Finish câștigă.',
  ],
  flowEn: [
    'Form teams, pick a clue-giver and start the 60-second timer.',
    'The clue-giver describes as many words as possible from the chosen category while the team guesses and moves the pawn.',
    'When time runs out, the next team takes its turn; the first team to reach Finish wins.',
  ],
  scoringRo: 'Echipa avansează pe tablă câte spații a ghicit în timpul turei; spațiile speciale pot oferi bonusuri sau mutări suplimentare.',
  scoringEn: 'A team advances one space for each word guessed during its turn; special spaces may grant bonuses or extra movement.',
  tipsRo: [
    'Alege categorii pe care echipa ta le stăpânește și nu te bloca pe un singur cuvânt greu.',
    'Explică în ritm rapid: un cuvânt simplu ratat costă mai mult decât o încercare imperfectă.',
    'Folosește indicii concrete și evita sunetele care seamănă prea mult cu cuvântul interzis.',
  ],
  tipsEn: [
    'Choose categories your team knows well and do not get stuck on one hard word.',
    'Keep a brisk pace: skipping a difficult word costs more than an imperfect clue.',
    'Use concrete clues and avoid sounds that give away the forbidden word too directly.',
  ],
  mistakesRo: [
    'Să rostești cuvântul, o parte din el sau o traducere directă a acestuia.',
    'Să continui să explici după ce cronometrul s-a oprit sau să numeri greșit căsuțele speciale.',
    'Să uiți să stabilești categoria înainte de a începe tura.',
  ],
  mistakesEn: [
    'Saying the word, part of it or a direct translation.',
    'Continuing after the timer stops or miscounting special spaces.',
    'Forgetting to agree on the category before the turn begins.',
  ],
  variantsRo: [
    'Se pot juca meciuri scurte până la un număr stabilit de spații sau runde cu timp modificat pentru familii.',
    'Echipele pot schimba categoria după fiecare rundă pentru a adapta dificultatea.',
  ],
  variantsEn: [
    'Play short matches to an agreed space total or adjust the timer for family games.',
    'Teams may rotate categories after each round to tune the difficulty.',
  ],
  expansionNoteRo:
    'Această variantă Alias se joacă după regulile de bază indicate pe cutie; unele ediții pot fi folosite independent sau împreună cu jocul principal.',
  expansionNoteEn:
    'This Alias version follows the core rules on its box; some editions play on their own and others combine with the main game.',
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

const BRIEFS: SeedBrief[] = [
  B('alias-party', 'Alias Party', 'Versiunea de petrecere aduce provocări rapide, categorii vesele și runde gândite pentru grupuri mari.', 'The party version brings quick challenges, fun categories and rounds built for big groups.', { year: 2015, players: { min: 4, max: 16 } }),
  B('alias-junior', 'Junior Alias', 'Versiunea pentru copii explică cuvinte simple prin imagini, gesturi și definiții adaptate vârstei.', 'The children’s version explains simple words through pictures, gestures and age-friendly definitions.', { age: 5, players: { min: 3, max: 10 }, playTime: { min: 20, max: 40 }, year: 1994 }),
  B('alias-travel', 'Alias Travel', 'Format de călătorie cu cutie compactă, cărți portabile și reguli păstrate pentru orice vacanță.', 'A travel format with a compact box, portable cards and familiar rules for any holiday.', { players: { min: 3, max: 8 }, playTime: { min: 20, max: 40 } }),
  B('alias-dvd', 'DVD Alias', 'Ediția DVD adaugă provocări video și audio care completează explicarea clasică a cuvintelor.', 'The DVD edition adds video and audio challenges to the classic word explanations.', { kind: 'spin-off', age: 12, year: 2006 }),
  B('alias-special', 'Special Alias', 'Varianta cu tabla întoarsă și categorii alternative schimbă traseul și ritmul fiecărei echipe.', 'The reversed-board variant with alternative categories changes every team’s route and pace.', { year: 2005 }),
  B('alias-new', 'New Alias', 'Reeditarea modernă a jocului clasic aduce cuvinte actualizate, componente îmbunătățite și reguli limpezi.', 'The modern re-release of the classic brings updated words, improved components and clear rules.', { year: 2011 }),
  B('alias-mystery', 'Alias Mystery', 'Cuvintele sunt ascunse în indicii misterioase, iar echipele trebuie să descopere sensul ascuns.', 'Words are hidden behind mysterious clues, and teams must uncover the concealed meaning.', { year: 2022 }),
  B('alias-dice', 'Dice Alias', 'Zarurile decid categoria și numărul de cuvinte, adăugând un strat de noroc fiecărei ture.', 'Dice decide the category and number of words, adding a layer of luck to every turn.', { kind: 'spin-off', players: { min: 3, max: 8 }, playTime: { min: 20, max: 40 } }),
  B('alias-football', 'Football Alias', 'Ediția dedicată fotbalului este plină de jucători, echipe, terminologie și momente celebre din fotbal.', 'The football edition is packed with players, clubs, terminology and famous moments from the game.', { year: 2018 }),
  B('alias-country', 'Country Alias', 'Cuvintele și categoriile sunt inspirate din geografie, culturi și locuri din întreaga lume.', 'Words and categories are inspired by geography, cultures and places around the world.', { year: 2019 }),
  B('alias-i-am', 'I Am... Alias', 'Jucătorii explică personaje, profesii și identități folosind indicii despre cine sunt, nu doar despre ce fac.', 'Players explain characters, professions and identities using clues about who they are, not just what they do.', { year: 2018 }),
  B('alias-i-am-junior', 'I Am... Alias Junior', 'Versiunea pentru copii a lui I Am... Alias folosește personaje familiare și indicii simple.', 'The children’s version of I Am... Alias uses familiar characters and simple clues.', { age: 6, players: { min: 3, max: 8 }, playTime: { min: 20, max: 40 } }),
  B('alias-hard-core', 'Alias Hard Core', 'Cuvintele rare, conceptele abstracte și categoriile dificile ridică provocarea pentru jucătorii experimentați.', 'Rare words, abstract concepts and difficult categories raise the challenge for experienced players.', { age: 16, year: 2007 }),
  B('alias-late-night-hard-core', 'Alias Late Night Hard Core', 'Ediția de noapte târzie combină regulile Hard Core cu provocări îndrăznețe pentru adulți.', 'The late-night edition combines Hard Core rules with bold challenges for adults.', { age: 18, year: 2023 }),
  B('alias-diy', 'D.I.Y. Alias', 'Setul îți permite să scrii propriile cuvinte și categorii, personalizând jocul pentru orice grup.', 'The set lets you write your own words and categories, customising the game for any group.', { year: 2017 }),
  B('alias-my-first', 'My First Alias', 'Prima întâlnire cu Alias pentru cei mici: imagini mari, cuvinte simple și runde fără presiune.', 'A first Alias experience for little ones: large pictures, simple words and low-pressure rounds.', { age: 5, players: { min: 2, max: 6 }, playTime: { min: 15, max: 30 } }),
  B('alias-legends', 'Alias Legends', 'Mituri, eroi și legende din întreaga lume devin cuvinte de explicat în fața echipei.', 'Myths, heroes and legends from around the world become words to explain to your team.', { year: 2024 }),
  B('alias-school-8-11', 'School Alias 8–11 Years', 'Ediția școlară pentru 8–11 ani transformă vocabularul și cunoștințele din clasă în joc pe echipe.', 'The school edition for ages 8–11 turns vocabulary and classroom knowledge into a team game.', { age: 8, players: { min: 3, max: 10 }, playTime: { min: 20, max: 40 } }),
  B('alias-school-12-14', 'School Alias 12–14 Years', 'Ediția școlară pentru 12–14 ani ridică dificultatea cuvintele și categoriile pentru gimnaziu.', 'The school edition for ages 12–14 raises the difficulty with words and categories for middle school.', { age: 12, players: { min: 3, max: 10 }, playTime: { min: 20, max: 40 } }),
  B('alias-snack-play-football', 'Alias Snack Play Football', 'Formatul snack de buzunar aduce rapid cuvinte și reguli de fotbal pentru pauze scurte.', 'The pocket snack format brings quick football words and rules for short breaks.', { kind: 'spin-off', players: { min: 2, max: 8 }, playTime: { min: 15, max: 25 }, age: 8 }),
  B('alias-junior-party', 'Junior Party Alias', 'Petrecerea celor mici cu runde vesele, gesturi și cuvinte pe măsura copiilor.', 'A kids’ party version with cheerful rounds, gestures and words suited to children.', { age: 6, players: { min: 3, max: 12 }, playTime: { min: 20, max: 40 } }),
  B('alias-snarf', 'Snarf', 'Spin-off-ul Tactic cu cuvinte și reacții rapide: descoperă sensurile ascunse înainte de ceilalți.', 'Tactic’s spin-off with fast words and reactions: uncover hidden meanings before everyone else.', { kind: 'spin-off', age: 10, players: { min: 3, max: 8 }, playTime: { min: 20, max: 40 } }),
];

export const ALIAS_SEEDS: NewGameSeed[] = buildFamilySeeds(CONFIG, BRIEFS);
