import type { NewGameSeed } from '../game-seed';
import { buildFamilySeeds, type FamilyConfig, type SeedBrief } from './compact-seed';

const BASE_CONFIG: FamilyConfig = {
  artKey: 'board',
  palette: { bg: '#28313f', accent: '#e0b24a', ink: '#11161d', soft: '#f4f1e8' },
  youtube: {
    id: 'SxQkMRUvCJ8',
    title: 'Duel editions - How To Play',
    channel: 'Watch It Played',
  },
  defaultPlayers: { min: 2, max: 2 },
  defaultPlayTime: { min: 30, max: 30 },
  defaultAge: 10,
  designer: '',
  publisher: '',
  complexity: 2,
  categoriesRo: [],
  categoriesEn: [],
  descriptionRo: '',
  descriptionEn: '',
  ruleRo: '',
  ruleEn: '',
  componentsRo: [],
  componentsEn: [],
  flowRo: [],
  flowEn: [],
  scoringRo: '',
  scoringEn: '',
  tipsRo: [],
  tipsEn: [],
  mistakesRo: [],
  mistakesEn: [],
  variantsRo: [],
  variantsEn: [],
  expansionNoteRo:
    'Extensie pentru {base}: ai nevoie de jocul de bază și de componentele sale; adaugă modulele noi conform fișei extensiei.',
  expansionNoteEn:
    'Expansion for {base}: you need the base game and its components; add the new modules as described in the expansion sheet.',
};

const family = (overrides: Partial<FamilyConfig>): FamilyConfig => ({
  ...BASE_CONFIG,
  ...overrides,
});

const WONDERS = family({
  artKey: 'wonders',
  palette: { bg: '#3b3f8c', accent: '#e0a94f', ink: '#181a33', soft: '#f2efe2' },
  youtube: {
    id: 'SxQkMRUvCJ8',
    title: '7 Wonders Duel - How To Play',
    channel: 'Watch It Played',
  },
  defaultPlayers: { min: 2, max: 2 },
  defaultPlayTime: { min: 30, max: 30 },
  defaultAge: 10,
  defaultYear: 2015,
  designer: 'Antoine Bauza & Bruno Cathala',
  publisher: 'Repos Production',
  complexity: 3,
  categoriesRo: ['Minuni', 'Civilizație', 'Strategie', 'Draft de cărți'],
  categoriesEn: ['Wonders', 'Civilization', 'Strategy', 'Card Drafting'],
  descriptionRo:
    '7 Wonders Duel este versiunea autonomă pentru exact doi jucători a clasicului 7 Wonders: aceeași civilizație se construiește prin cărți alese dintr-o piramidă comună, dar acum fiecare alegere este un duel direct pentru resurse, știință și superioritate militară.',
  descriptionEn:
    '7 Wonders Duel is the standalone two-player version of classic 7 Wonders: the same civilization is built through cards drafted from a shared pyramid, but every choice is now a direct duel for resources, science and military supremacy.',
  expansionNoteRo:
    'Extensie pentru {base}: combină componentele noi cu jocul de bază 7 Wonders Duel și respectă regulile specifice ale modulului.',
  expansionNoteEn:
    'Expansion for {base}: combine the new components with the 7 Wonders Duel base game and follow the module-specific rules.',
});

const AZUL = family({
  artKey: 'azulejos',
  palette: { bg: '#1d5f8a', accent: '#efb640', ink: '#0d2536', soft: '#e8f4fb' },
  youtube: {
    id: 'FtKr_089ECI',
    title: 'Azul Duel - How To Play',
    channel: 'Watch It Played',
  },
  defaultPlayers: { min: 2, max: 2 },
  defaultPlayTime: { min: 30, max: 45 },
  defaultAge: 10,
  defaultYear: 2025,
  designer: 'Michael Kiesling',
  publisher: 'Next Move Games',
  complexity: 2,
  categoriesRo: ['Azulejos', 'Abstract', 'Plasare de țigle', 'Duel'],
  categoriesEn: ['Azulejos', 'Abstract', 'Tile Placement', 'Duel'],
  descriptionRo:
    'Azul Duel este un joc autonom pentru doi jucători din familia Azul, în care fiecare construiește mozaicul unui tavan de palat pornind de la țiglele alese din zona comună Soare–Lună și le plasează strategic pe cupola proprie.',
  descriptionEn:
    'Azul Duel is a standalone two-player game in the Azul family, where each player builds a palace ceiling mosaic using tiles taken from the shared Sun–Moon area and placed strategically on their own dome.',
  expansionNoteRo: 'Extensie pentru {base}.',
  expansionNoteEn: 'Expansion for {base}.',
});

const SPLENDOR = family({
  artKey: 'gems',
  palette: { bg: '#7a1f2b', accent: '#e3b341', ink: '#2a1416', soft: '#fbf1dc' },
  youtube: {
    id: 'h8dhfJGspJI',
    title: 'Splendor Duel - How To Play',
    channel: 'Watch It Played',
  },
  defaultPlayers: { min: 2, max: 2 },
  defaultPlayTime: { min: 30, max: 30 },
  defaultAge: 10,
  defaultYear: 2022,
  designer: 'Marc André & Bruno Cathala',
  publisher: 'Space Cowboys',
  complexity: 2,
  categoriesRo: ['Bijuterii', 'Colecție', 'Draft de cărți', 'Duel'],
  categoriesEn: ['Gems', 'Set Collection', 'Card Drafting', 'Duel'],
  descriptionRo:
    'Splendor Duel transformă colecția de pietre prețioase a Splendor într-o confruntare directă pentru doi jucători, cu o tablă comună de jetoane, cărți de bijuterii și coroane și trei căi distincte de victorie imediată.',
  descriptionEn:
    'Splendor Duel turns Splendor’s gem-collecting race into a head-to-head battle for two players, with a shared token board, jewel and crown cards and three distinct routes to an immediate win.',
  expansionNoteRo:
    'Extensie pentru {base}: adaugă modulele noi peste jocul de bază Splendor Duel și respectă regulile cărților și jetoanelor din extensie.',
  expansionNoteEn:
    'Expansion for {base}: add the new modules to the Splendor Duel base game and follow the expansion rules for its cards and tokens.',
});

const CODENAMES = family({
  artKey: 'charades',
  palette: { bg: '#8b0000', accent: '#f1c40f', ink: '#2a0000', soft: '#fcf3cf' },
  youtube: {
    id: 'siaNZYg3MhY',
    title: 'CODENAMES Duet: Official How to Play Video',
    channel: 'Czech Games Edition',
  },
  defaultPlayers: { min: 2, max: 2 },
  defaultPlayTime: { min: 15, max: 30 },
  defaultAge: 11,
  defaultYear: 2017,
  designer: 'Vlaada Chvátil & Scot Eaton',
  publisher: 'Czech Games Edition',
  complexity: 2,
  categoriesRo: ['Cuvinte', 'Deducție', 'Cooperativ', 'Petrecere'],
  categoriesEn: ['Words', 'Deduction', 'Cooperative', 'Party'],
  descriptionRo:
    'Codenames: Duet este versiunea cooperativă pentru doi jucători a jocului Codenames: ambele persoane văd fețe diferite ale cartonașului-cheie și trebuie să-și dea indicii cu un singur cuvânt pentru a găsi împreună toți agenții, fără să atingă asasinii.',
  descriptionEn:
    'Codenames: Duet is the cooperative two-player version of Codenames: each player sees a different side of the key card and must give one-word clues so they can find all the agents together without touching the assassins.',
  expansionNoteRo: 'Extensie pentru {base}.',
  expansionNoteEn: 'Expansion for {base}.',
});

const EVERDELL = family({
  artKey: 'meeples',
  palette: { bg: '#234e3d', accent: '#d4a373', ink: '#15251d', soft: '#f5efe0' },
  youtube: {
    id: 'OhLCVcopiOs',
    title: 'Everdell Duo - BGG How to Play',
    channel: 'BoardGameGeek',
  },
  defaultPlayers: { min: 1, max: 2 },
  defaultPlayTime: { min: 30, max: 30 },
  defaultAge: 10,
  defaultYear: 2025,
  designer: 'James A. Wilson & Clarissa A. Wilson',
  publisher: 'Starling Games',
  complexity: 3,
  categoriesRo: ['Animale', 'Plasare de lucrători', 'Gestionarea resurselor', 'Natură'],
  categoriesEn: ['Animals', 'Worker Placement', 'Resource Management', 'Nature'],
  descriptionRo:
    'Everdell Duo este o versiune autonomă pentru 1–2 jucători a jocului Everdell: construiește-ți orașul printre creaturile pădurii în patru anotimpuri, fie în competiție directă, fie în cooperare pentru a îndeplini obiectivele capitolului.',
  descriptionEn:
    'Everdell Duo is a standalone one-to-two-player version of Everdell: build your woodland city over four seasons, either in direct competition or cooperatively to complete the chapter’s goals.',
  expansionNoteRo: 'Extensie pentru {base}.',
  expansionNoteEn: 'Expansion for {base}.',
});

const CARCASSONNE = family({
  artKey: 'meeples',
  palette: { bg: '#e3b04b', accent: '#2f6b4f', ink: '#1f2a1c', soft: '#fff6df' },
  youtube: {
    id: 'l9ck1dAHyVk',
    title: 'Carcassonne: The Castle — How to Play 🎲 and Is It a Gem? 💎',
    channel: 'Board Gems',
  },
  defaultPlayers: { min: 2, max: 2 },
  defaultPlayTime: { min: 30, max: 45 },
  defaultAge: 8,
  defaultYear: 2003,
  designer: 'Reiner Knizia & Klaus-Jürgen Wrede',
  publisher: 'Hans im Glück',
  complexity: 2,
  categoriesRo: ['Plasare de țigle', 'Teritoriu', 'Evul Mediu', 'Duel'],
  categoriesEn: ['Tile Placement', 'Territory Building', 'Medieval', 'Duel'],
  descriptionRo:
    'Carcassonne: The Castle readuce plasarea de țigle în lumea Carcassonne pentru exact doi jucători: între zidurile unui castel, fiecare triunghi și meeple ocupat contează, iar zidul devine chiar pista de punctaj a duelului.',
  descriptionEn:
    'Carcassonne: The Castle brings Carcassonne’s tile-laying back to the world of Carcassonne for exactly two players: inside the castle walls, every triangle and placed meeple matters, and the wall itself doubles as the scoring track.',
  expansionNoteRo:
    'Extensie pentru {base}: folosește țiglele și meepleșii jocului de bază împreună cu componentele Falcon conform regulilor extensiei.',
  expansionNoteEn:
    'Expansion for {base}: use the base game tiles and meeples together with the Falcon components as described in the expansion rules.',
});

const SABOTEUR = family({
  artKey: 'dwarves',
  palette: { bg: '#3b4a5a', accent: '#e9b44c', ink: '#131b23', soft: '#eef1f5' },
  youtube: {
    id: '7TYIGfccp04',
    title: 'How to play Saboteur The Duel?',
    channel: 'Frederic Moyersoen',
  },
  defaultPlayers: { min: 1, max: 2 },
  defaultPlayTime: { min: 30, max: 30 },
  defaultAge: 8,
  defaultYear: 2014,
  designer: 'Frédéric Moyersoen',
  publisher: 'AMIGO',
  complexity: 2,
  categoriesRo: ['Dungeon', 'Trasare de cărți', 'Bluff', 'Duel'],
  categoriesEn: ['Dungeon', 'Card Game', 'Bluffing', 'Duel'],
  descriptionRo:
    'Saboteur: The Duel este varianta autonomă pentru 1–2 jucători a jocului Saboteur: sapă tuneluri către cuferele cu aur, întinde capcane și repară drumul cu cărți de acțiune, încercând fie să obții cel mai mare tezaur, fie să supraviețuiești singur în fața trologului lacom.',
  descriptionEn:
    'Saboteur: The Duel is the standalone one-to-two-player version of Saboteur: dig tunnels toward the gold chests, set traps and repair the path with action cards, either competing for the largest treasure or surviving alone against the greedy troll.',
  expansionNoteRo: 'Extensie pentru {base}.',
  expansionNoteEn: 'Expansion for {base}.',
});

const LIGRETTO = family({
  artKey: 'cards-wild',
  palette: { bg: '#9a261f', accent: '#f2c14e', ink: '#2a0e0c', soft: '#fff1de' },
  youtube: {
    id: 'xVLdZc5iDU8',
    title: 'how to play LIGRETTO (official gameplay and rules) | SPIELREGELN TV',
    channel: 'SPIELREGELN TV',
  },
  defaultPlayers: { min: 2, max: 2 },
  defaultPlayTime: { min: 10, max: 10 },
  defaultAge: 8,
  defaultYear: 2004,
  designer: 'Uncredited',
  publisher: 'Schmidt Spiele',
  complexity: 1,
  categoriesRo: ['Cărți', 'Reflexe', 'Rapid', 'Familie'],
  categoriesEn: ['Card Game', 'Reflexes', 'Speed', 'Family'],
  descriptionRo:
    'Ligretto 2 este versiunea oficială pentru doi jucători a jocului rapid de cărți Ligretto, cu reguli adaptate, cărți joker și o pistă de punctaj, păstrând ritmul alert în care toți jucătorii așază cărți simultan.',
  descriptionEn:
    'Ligretto 2 is the official two-player version of the fast card game Ligretto, with adapted rules, joker cards and a scoring track while keeping the frantic pace where everyone plays cards at the same time.',
  expansionNoteRo: 'Extensie pentru {base}.',
  expansionNoteEn: 'Expansion for {base}.',
});

const EXPLODING = family({
  artKey: 'kittens',
  palette: { bg: '#e0506b', accent: '#ffd166', ink: '#2b1522', soft: '#fff0f3' },
  youtube: {
    id: 'rcVpTb-iPoQ',
    title: 'Exploding Kittens - How to Play',
    channel: 'Exploding Kittens',
  },
  defaultPlayers: { min: 2, max: 2 },
  defaultPlayTime: { min: 15, max: 20 },
  defaultAge: 7,
  defaultYear: 2022,
  designer: 'Matthew Inman & Elan Lee',
  publisher: 'Exploding Kittens',
  complexity: 1,
  categoriesRo: ['Cărți', 'Hazliu', 'Petrecere', 'Duel'],
  categoriesEn: ['Card Game', 'Humor', 'Party', 'Duel'],
  descriptionRo:
    'Exploding Kittens păstrează spiritul jocului original de cărți cu pisici explozive, însă în edițiile dedicate pentru doi jucători fiecare extragere din teanc poate fi fatală dacă nu ai carte Defuse sau o strategie rapidă de acțiune.',
  descriptionEn:
    'Exploding Kittens keeps the spirit of the original exploding-cat card game, but in the dedicated two-player editions every draw from the deck can be fatal unless you have a Defuse card or a quick action plan.',
  expansionNoteRo: 'Extensie pentru {base}.',
  expansionNoteEn: 'Expansion for {base}.',
});

const BANG = family({
  artKey: 'cards-wild',
  palette: { bg: '#6b2d1a', accent: '#e2a83d', ink: '#24130d', soft: '#fff0d4' },
  youtube: {
    id: 'jeci-AT59R0',
    title: 'Bang! The Duel and Bang! The Duel: Renegades - Unboxings and First Looks',
    channel: 'The Gaming Gang',
  },
  defaultPlayers: { min: 2, max: 3 },
  defaultPlayTime: { min: 30, max: 30 },
  defaultAge: 8,
  defaultYear: 2019,
  designer: 'Emiliano Sciarra',
  publisher: 'dV Giochi',
  complexity: 2,
  categoriesRo: ['Vest', 'Bluff', 'Cărți', 'Duel'],
  categoriesEn: ['Western', 'Bluffing', 'Card Game', 'Duel'],
  descriptionRo:
    'BANG! The Duel: Renegades extinde duelul western BANG! cu noi moduri de joc și cărți de resurse, transformând confruntarea dintre șerif, bandiți și renegați într-o bătălie și mai imprevizibilă.',
  descriptionEn:
    'BANG! The Duel: Renegades expands the western duel of BANG! with new play modes and resource cards, turning the showdown between sheriff, outlaws and renegades into an even more unpredictable battle.',
  expansionNoteRo:
    'Extensie pentru {base}: adaugă cărțile de resurse și modurile Renegades peste duelul de bază BANG! The Duel.',
  expansionNoteEn:
    'Expansion for {base}: add the resource cards and Renegades modes to the BANG! The Duel base game.',
});

const WONDERS_BRIEFS: SeedBrief[] = [
  {
    slug: '7-wonders-duel',
    name: '7 Wonders Duel',
    aliases: ['7 wonders duel', '7wonders-duel', '7 minuni duel'],
    kind: 'spin-off',
    year: 2015,
    players: { min: 2, max: 2 },
    playTime: { min: 30, max: 30 },
    age: 10,
    designer: 'Antoine Bauza & Bruno Cathala',
    publisher: 'Repos Production',
    complexity: 3,
    taglineRo: 'Duelul civilizațiilor pentru doi jucători: construiește minuni, domină știința și câștigă războiul.',
    taglineEn: 'A two-player clash of civilizations: build wonders, master science and win the war.',
    descriptionRo:
      'Timp de trei Ere, doi jucători aleg cărți accesibile dintr-o piramidă comună, plătesc resurse și ridică minuni pentru a-și dezvolta civilizația. Poți câștiga imediat prin supremăție militară sau științifică, ori prin punctele adunate la finalul Erei a III-a.',
    descriptionEn:
      'Over three Ages, two players take available cards from a shared pyramid, pay for resources and build wonders to develop their civilization. You can win immediately through military or scientific supremacy, or on points after Age III.',
    ruleRo:
      'La fiecare tură alegi o carte accesibilă din piramidă: o construiești plătind resursele lipsă din bancă, o arunci pentru monede sau o folosești pentru a construi una dintre minunile tale.',
    ruleEn:
      'On your turn, choose an available card from the pyramid: build it by paying for missing resources from the bank, discard it for coins, or use it to construct one of your wonders.',
    componentsRo: [
      'Tabla jocului cu axa militară și pionul conflictului',
      'Cărți pentru Erele I–III, cărți de breaslă și 12 cărți de minuni',
      'Jetoane de progres, jetoane militare, monede, caiet de punctaj și regulament',
    ],
    componentsEn: [
      'Game board with the military track and conflict pawn',
      'Age I–III cards, guild cards and 12 Wonder cards',
      'Progress tokens, military tokens, coins, score pad and rulebook',
    ],
    setupRo: [
      'Desfășoară tabla și așază pionul conflictului la mijlocul axei militare; fiecare primește monedele de start.',
      'Amestecă separat teancurile Erelor I, II și III și formează piramida fiecărei Ere conform regulamentului, cu cărțile întoarse corespunzător.',
      'Împarte câte patru cărți de minune fiecărui jucător, scoate restul din joc și pregătește rezerva de jetoane de progres și militare.',
    ],
    setupEn: [
      'Lay out the board and place the conflict pawn in the middle of the military track; each player takes their starting coins.',
      'Shuffle the Age I, II and III decks separately and lay out each Age pyramid as shown in the rulebook, with cards face up or down as required.',
      'Deal four Wonder cards to each player, remove the rest from the game and prepare the progress and military token supplies.',
    ],
    flowRo: [
      'Cărțile construite îți oferă producție de resurse, monede, scuturi militare, simboluri științifice sau puncte de victorie, iar resursele lipsă le cumperi din bancă la costul curent.',
      'Avansează pionul conflictului spre capitala adversarului sau adună șase dintre cele șapte simboluri științifice diferite pentru a câștiga pe loc; două simboluri identice îți aduc un jeton de progres.',
      'După ce se încheie Era a III-a, dacă nimeni nu a obținut victoria imediată, se adună punctele de la clădiri, minuni, jetoane și poziția pionului conflictului.',
    ],
    flowEn: [
      'Built cards give you resource production, coins, military shields, science symbols or victory points, while missing resources are bought from the bank at the current cost.',
      'Advance the conflict pawn toward your opponent’s capital or collect six of the seven different science symbols to win at once; pairs of matching symbols grant a progress token.',
      'After Age III ends, if nobody has achieved an immediate victory, add up points from buildings, wonders, tokens and the conflict pawn’s position.',
    ],
    scoringRo:
      'Victorie imediată prin atingerea capitalei adverse cu pionul conflictului sau prin șase simboluri științifice diferite. Altfel, la finalul Erei a III-a câștigă jucătorul cu cele mai multe puncte de victorie din clădiri, minuni, jetoane și conflict.',
    scoringEn:
      'Immediate victory by reaching the opposing capital with the conflict pawn or by collecting six different science symbols. Otherwise, after Age III the player with the most victory points from buildings, wonders, tokens and the military track wins.',
    tipsRo: [
      'Urmărește ce resurse produce adversarul: dacă îi blochezi accesul la o resursă, costul tău pentru ea crește.',
      'Nu neglija axa militară: două scuturi bine plasate pot forța adversarul să răspundă și pot decide jocul înainte de punctaj.',
      'Alege minunile care se potrivesc strategiei tale (resurse, știință sau puncte) și nu le construi doar pentru efectul imediat.',
    ],
    tipsEn: [
      'Watch which resources your opponent produces: denying a resource increases the price you pay for it.',
      'Do not ignore the military track: two well-timed shields can force a response and decide the game before scoring.',
      'Pick wonders that fit your strategy (resources, science or points) instead of building them only for an immediate effect.',
    ],
    mistakesRo: [
      'Să iei mereu prima carte disponibilă fără să verifici ce descoperă pentru adversar.',
      'Să ignori simbolurile științifice până când adversarul ajunge la cinci dintre ele.',
      'Să cheltuiești toate monedele pe resurse și să rămâi fără bani pentru minuni sau pentru cărțile scumpe.',
    ],
    mistakesEn: [
      'Always taking the first available card without checking what it unlocks for your opponent.',
      'Ignoring science symbols until your opponent already has five of them.',
      'Spending all your coins on resources and leaving nothing for wonders or expensive cards.',
    ],
    variantsRo: [
      'Poți adăuga extensiile Pantheon sau Agora pentru zei, Senat și noi căi de victorie.',
      'Pentru un duel mai rapid, stabilește din start că meciul se joacă doar cu două Ere sau fără minuni.',
    ],
    variantsEn: [
      'Add the Pantheon or Agora expansions for gods, the Senate and new victory routes.',
      'For a faster duel, agree beforehand to play only two Ages or to leave out wonders.',
    ],
    youtubeId: 'SxQkMRUvCJ8',
    youtubeTitle: '7 Wonders Duel - How To Play',
    youtubeChannel: 'Watch It Played',
  },
  {
    slug: '7-wonders-duel-pantheon',
    name: '7 Wonders Duel: Pantheon',
    aliases: ['7 wonders duel pantheon', '7 wonders duel: pantheon'],
    kind: 'expansion',
    requires: '7 Wonders Duel',
    year: 2016,
    players: { min: 2, max: 2 },
    playTime: { min: 30, max: 30 },
    age: 10,
    designer: 'Antoine Bauza & Bruno Cathala',
    publisher: 'Repos Production',
    complexity: 3,
    taglineRo: 'Invită zeii la masă: mitologie, ofrande și puteri divine care schimbă duelul dintre cele două civilizații.',
    taglineEn: 'Invite the gods to the table: mythology, offerings and divine powers reshape the duel between two civilizations.',
    descriptionRo:
      'Pantheon aduce în 7 Wonders Duel un panteon de zei din mai multe culturi. În Era I colecționezi jetoane de mitologie pentru a alege zeii, în Era II strângi ofrande, iar apoi poți invoca divinități în locul unei cărți din piramidă.',
    descriptionEn:
      'Pantheon brings a pantheon of gods from several cultures to 7 Wonders Duel. In Age I you collect mythology tokens to choose the deities, in Age II you gather offerings, and later you can invoke gods instead of taking a pyramid card.',
    ruleRo:
      'În Era I colectezi jetoane de mitologie pentru a decide ce zei intră în Pantheon, iar în Era II colectezi jetoane de ofrandă; în Erele II și III poți activa un zeu sau o zeiță în loc să iei o carte din piramidă, plătind ofranda cerută și așezând divinitatea lângă orașul tău.',
    ruleEn:
      'In Age I you collect mythology tokens to decide which gods join the Pantheon, and in Age II you collect offering tokens; during Ages II and III you can activate a god or goddess instead of taking a pyramid card by paying the required offering and placing the deity next to your city.',
    componentsRo: [
      'Tabla Pantheon și cărțile de divinități din mai multe culturi',
      'Jetoane de mitologie și jetoane de ofrandă',
      'Trei Mari Temple (din cinci), două minuni noi și regulamentul extensiei',
    ],
    componentsEn: [
      'Pantheon board and deity cards from several cultures',
      'Mythology tokens and offering tokens',
      'Three Grand Temples (from five), two new wonders and the expansion rulebook',
    ],
    setupRo: [
      'Pregătește jocul de bază 7 Wonders Duel și așază tabla Pantheon lângă tablă.',
      'Amestecă jetoanele de mitologie și ofrandă, apoi adaugă cărțile de divinitate, Marile Temple și cele două minuni noi conform fișei de configurare.',
    ],
    setupEn: [
      'Set up the 7 Wonders Duel base game and place the Pantheon board next to the main board.',
      'Shuffle the mythology and offering tokens, then add the deity cards, Grand Temples and two new wonders as shown on the setup sheet.',
    ],
    flowRo: [
      'Zeii au puteri unice: Isis poate construi o minune din descartări, Zeus poate elimina o carte din structură, Tanit aduce doisprezece bani, Enki oferă un jeton de progres, iar Minerva oprește pionul conflictului.',
      'În Era a III-a, trei dintre cele cinci Mari Temple înlocuiesc cărțile de breaslă; un templu poate fi construit gratuit dacă ai jetonul de mitologie al culturii potrivite.',
      'Folosește ofrandele pentru a invoca divinitățile potrivite momentului și urmărește în continuare victoria militară, științifică sau punctele de la final.',
    ],
    flowEn: [
      'The gods have unique powers: Isis can build a wonder from the discard pile, Zeus can remove a card from the pyramid, Tanit provides twelve coins, Enki offers a progress token and Minerva stops the conflict pawn.',
      'In Age III, three of the five Grand Temples replace the guild cards; a temple can be built for free if you hold the matching culture’s mythology token.',
      'Spend offerings to invoke the right deity at the right moment while still watching for military victory, scientific supremacy or final points.',
    ],
    scoringRo:
      'Se păstrează cele trei căi de victorie din jocul de bază, iar Marile Temple adaugă 5, 12 sau 21 de puncte în funcție de câte temple ai construit. La final, se adună și punctele oferite de efectele zeilor activați.',
    scoringEn:
      'The three victory routes from the base game remain, while the Grand Temples add 5, 12 or 21 points depending on how many you built. Add the points granted by activated gods when scoring the end of the game.',
    tipsRo: [
      'Alege zeii în funcție de resursele și minunile pe care le ai deja pregătite, nu doar după puterea lor aparentă.',
      'Marii Timpli pot compensa o lipsă de puncte la final, mai ales dacă reușești să construiești două sau trei.',
      'Păstrează o ofrandă pentru momentul în care adversarul se apropie de o victorie militară sau științifică.',
    ],
    tipsEn: [
      'Choose gods based on the resources and wonders you already have ready, not just their apparent power.',
      'Grand Temples can make up for a weak final score, especially if you manage to build two or three.',
      'Save an offering for the moment your opponent gets close to a military or scientific victory.',
    ],
    mistakesRo: [
      'Să folosești toate ofrandele pe zei scumpi fără să urmărești planul de punctaj sau de apărare.',
      'Să uiți că un Mare Templu poate fi gratuit cu jetonul de mitologie al culturii sale.',
      'Să ignori axa militară crezând că puterile zeilor te pot salva oricând.',
    ],
    mistakesEn: [
      'Spending every offering on expensive gods without tracking your scoring or defence plan.',
      'Forgetting that a Grand Temple can be free with the matching culture’s mythology token.',
      'Ignoring the military track because you expect the gods’ powers to rescue you at any time.',
    ],
    variantsRo: [
      'Poți combina Pantheon cu extensia Agora dacă ambii jucători cunosc bine jocul de bază.',
      'Pentru o primă partidă, folosește doar o parte dintre zei sau joacă fără Marile Temple.',
    ],
    variantsEn: [
      'You can combine Pantheon with the Agora expansion when both players know the base game well.',
      'For a first play, use only some of the gods or leave out the Grand Temples.',
    ],
    youtubeId: '1wG34BYnd1U',
    youtubeTitle: 'How to Play 7 Wonders Duel: Pantheon',
    youtubeChannel: 'Nights Around a Table',
  },
  {
    slug: '7-wonders-duel-agora',
    name: '7 Wonders Duel: Agora',
    aliases: ['7 wonders duel agora', '7 wonders duel: agora'],
    kind: 'expansion',
    requires: '7 Wonders Duel',
    year: 2020,
    players: { min: 2, max: 2 },
    playTime: { min: 30, max: 30 },
    age: 10,
    designer: 'Antoine Bauza & Bruno Cathala',
    publisher: 'Repos Production',
    complexity: 3,
    taglineRo: 'Cucerește Senatul: influență în șase camere, senatori, conspirații și o nouă cale de victorie politică.',
    taglineEn: 'Win the Senate: influence in six chambers, senators, conspiracies and a new political victory route.',
    descriptionRo:
      'Agora adaugă tabla Senatului, cu șase camere, și un sistem de influență și cărți de senator. Stăpânirea majorității camerelor aduce victoria politică imediată, iar legile, conspirațiile și noile minuni deschid strategii suplimentare.',
    descriptionEn:
      'Agora adds the six-chamber Senate board together with influence and senator cards. Controlling a majority of chambers brings an immediate political victory, while decrees, conspiracies and new wonders open up extra strategies.',
    ruleRo:
      'Ia cărți de senator și plasează cuburi de influență în camerele Senatului pentru a prelua controlul acestora; senatorii și decretele îți oferă bonusuri, iar conspirațiile pot schimba rapid echilibrul.',
    ruleEn:
      'Take senator cards and place influence cubes into the Senate chambers to gain control of them; senators and decrees grant bonuses, while conspiracy cards can quickly swing the balance.',
    componentsRo: [
      'Tabla Senatului cu șase camere',
      '24 de cuburi de influență (12 din bronz și 12 din argint) și 13 cărți de senator (7 politicieni și 6 conspiratori)',
      '16 cărți de conspirație, 16 jetoane de decret, două minuni noi, jetoane de progres și militare, fișă de ajutor și regulament',
    ],
    componentsEn: [
      'Senate board with six chambers',
      '24 influence cubes (12 bronze and 12 silver) and 13 senator cards (7 politicians and 6 conspirators)',
      '16 conspiracy cards, 16 decree tokens, two new wonders, progress and military tokens, player aid and rulebook',
    ],
    setupRo: [
      'Desfășoară tabla Senatului lângă tabla jocului de bază și așază cuburile de influență în rezerva comună.',
      'Amestecă pachetele de senatori, conspirații și decrete conform regulamentului și adaugă cele două minuni noi la oferta de minuni.',
    ],
    setupEn: [
      'Lay out the Senate board next to the base game board and place the influence cubes in the common supply.',
      'Shuffle the senator, conspiracy and decree decks as described in the rulebook and add the two new wonders to the wonder pool.',
    ],
    flowRo: [
      'Cărțile de senator te ajută să plasezi influență și să câștigi controlul camerelor; controlul majorității camerelor Senatului îți aduce victoria politică imediată.',
      'Decretele și conspirațiile oferă efecte puternice sau penalități, iar noile minuni pot schimba ritmul unei Ere întregi.',
      'La finalul Erei a III-a, dacă nu s-a încheiat jocul prin Senat, victorie militară sau științifică, se calculează punctajul obișnuit.',
    ],
    flowEn: [
      'Senator cards help you place influence and win control of chambers; controlling a majority of Senate chambers grants an immediate political victory.',
      'Decrees and conspiracies provide powerful effects or penalties, while the new wonders can change the pace of an entire Age.',
      'At the end of Age III, if the game has not ended through the Senate, military or science, the usual score decides the winner.',
    ],
    scoringRo:
      'Controlul majorității camerelor Senatului oferă victorie politică imediată. Dacă jocul continuă, se aplică punctajul standard din 7 Wonders Duel, ajustat de decretele și efectele cărților din Agora.',
    scoringEn:
      'Controlling a majority of Senate chambers grants an immediate political victory. If the game continues, standard 7 Wonders Duel scoring applies, adjusted by decrees and card effects from Agora.',
    tipsRo: [
      'Nu porni o cursă pentru Senat fără să-ți asiguri resursele: fiecare senator consumă un loc din piramidă.',
      'Urmărește camerele în care adversarul are deja majoritate și contestă-le înainte să devină o victorie imediată.',
      'Conspirațiile sunt bune pentru a întrerupe o combinație militară sau științifică.',
    ],
    tipsEn: [
      'Do not start a Senate race without securing resources: every senator uses up a spot in the pyramid.',
      'Watch the chambers where your opponent already holds a majority and contest them before they become an instant win.',
      'Conspiracies are useful for interrupting a military or science combo.',
    ],
    mistakesRo: [
      'Să te concentrezi doar pe Senat și să lași adversarul să acumuleze șase simboluri științifice.',
      'Să ignori decretele deja active atunci când planifici următoarea achiziție.',
      'Să cheltuiești influența pe camere pe care nu le poți păstra până la finalul Erei.',
    ],
    mistakesEn: [
      'Focusing only on the Senate and letting your opponent collect six science symbols.',
      'Ignoring already active decrees when planning your next purchase.',
      'Spending influence on chambers you cannot hold by the end of the Age.',
    ],
    variantsRo: [
      'Agora poate fi combinat cu Pantheon, dar prima partidă este mai clară cu un singur modul activ.',
      'Stabilește înainte de joc dacă victoria politică prin majoritatea camerelor este permisă din prima partidă.',
    ],
    variantsEn: [
      'Agora can be combined with Pantheon, though the first play is clearer with only one module active.',
      'Agree before the game whether the political majority victory is allowed in your first play.',
    ],
    youtubeId: '9WnaubVEW8E',
    youtubeTitle: 'How to play 7 Wonders Duel: Agora board game - Full teach - Peaky Boardgamer',
    youtubeChannel: 'Peaky Boardgamer',
  },
];

export const WONDERS_DUEL_SEEDS: NewGameSeed[] = buildFamilySeeds(WONDERS, WONDERS_BRIEFS);

const AZUL_BRIEFS: SeedBrief[] = [
  {
    slug: 'azul-duel',
    name: 'Azul Duel',
    aliases: ['azul duel', 'azul 2 jucatori'],
    kind: 'spin-off',
    year: 2025,
    players: { min: 2, max: 2 },
    playTime: { min: 30, max: 45 },
    age: 10,
    designer: 'Michael Kiesling',
    publisher: 'Next Move Games',
    complexity: 2,
    taglineRo: 'Alege țiglele potrivite între Soare și Lună și construiește mozaicul perfect pentru tavanul palatului.',
    taglineEn: 'Pick the right tiles between Sun and Moon and build the perfect mosaic for the palace ceiling.',
    descriptionRo:
      'Azul Duel păstrează eleganța jocului Azul și o transformă într-o confruntare pentru doi jucători: timp de cinci runde, iei țigle din zonele Soare–Lună, le așezi pe cupola ta și punctezi rândurile, coloanele și diagonalele complete, în timp ce țiglele rămase nefolosite aduc penalități.',
    descriptionEn:
      'Azul Duel keeps the elegance of Azul and turns it into a two-player duel: over five rounds you take tiles from the Sun–Moon areas, place them on your dome and score completed rows, columns and diagonals while unused tiles bring penalties.',
    ruleRo:
      'La fiecare tură alegi o acțiune disponibilă: iei o țiglă de pe cupolă, iei toate țiglele de o singură culoare din zona Soare, iei culoarea de sus din zona Lună sau iei un jeton bonus dezvăluit; fiecare jucător are două astfel de alegeri pe rundă.',
    ruleEn:
      'On each turn, choose an available action: take a tile from the dome, take all tiles of one colour from the Sun area, take the top colour from the Moon area or take a revealed bonus chip; each player has two such choices per round.',
    componentsRo: [
      'Tablă de joc cu zonele Soare–Lună și cupola palatului',
      'Țigle de faianță colorate și șabloane pentru modelele de pe cupolă',
      'Jetoane bonus, marcatorul primului jucător și regulament',
    ],
    componentsEn: [
      'Game board with the Sun–Moon areas and the palace dome',
      'Coloured ceramic tiles and patterns for the dome',
      'Bonus chips, first-player marker and rulebook',
    ],
    setupRo: [
      'Așază tabla în centrul mesei și pregătește rezerva de țigle și jetoane bonus.',
      'Fiecare jucător primește cupola sa, iar marcatorul primului jucător stabilește ordinea; țiglele se amestecă și se așază conform regulamentului.',
    ],
    setupEn: [
      'Place the board in the centre of the table and prepare the tile and bonus-chip supply.',
      'Each player takes their dome, the first-player marker sets the turn order, and the tiles are shuffled and placed as shown in the rulebook.',
    ],
    flowRo: [
      'Țiglele alese se plasează pe șabloanele de pe cupolă; în momentul în care un rând sau o coloană este complet, încasezi punctele de vecinătate, iar țiglele rămase nefolosite te costă la finalul rundei.',
      'Jetoanele bonus pot completa un șablon și pot schimba ritmul rundei, așa că urmărește ce jetoane sunt dezvăluite.',
      'După cinci runde, se acordă punctele de final: 3 puncte pentru fiecare rând complet, 7 pentru fiecare coloană completă și 10 pentru fiecare diagonală completă de șase țigle.',
    ],
    flowEn: [
      'Chosen tiles go onto the patterns on your dome; when a row or column is complete you score adjacency points, while tiles left unused cost you points at the end of the round.',
      'Bonus chips can complete a pattern and change the pace of a round, so keep an eye on which chips are revealed.',
      'After five rounds, score the endgame: 3 points for each completed row, 7 for each completed column and 10 for each completed six-tile diagonal.',
    ],
    scoringRo:
      'Pe parcursul jocului primești puncte pentru plasarea țiglelor lângă cele deja așezate și pierzi puncte pentru țiglele rămase nefolosite. La finalul celor cinci runde se adaugă 3 puncte pe rând complet, 7 pe coloană completă și 10 pe diagonală completă de șase țigle; la egalitate câștigă deținătorul marcatorului primului jucător.',
    scoringEn:
      'During play you score for placing tiles adjacent to tiles already on your dome and lose points for unused tiles. After five rounds add 3 points per completed row, 7 per completed column and 10 per completed six-tile diagonal; ties go to the holder of the first-player marker.',
    tipsRo: [
      'Nu lua țigle doar pentru culoare: verifică dacă poți completa un rând sau o coloană fără să acumulezi prea multe țigle reziduale.',
      'Zonele Soare și Lună se schimbă în fiecare rundă; planifică-ți cele două alegeri împreună, nu separat.',
      'Jetoanele bonus sunt valoroase atunci când îți lipsesc exact una sau două țigle pentru un model complet.',
    ],
    tipsEn: [
      'Do not take tiles just for their colour: check whether you can complete a row or column without piling up leftover tiles.',
      'The Sun and Moon areas change every round; plan your two picks together rather than separately.',
      'Bonus chips are especially valuable when you are one or two tiles short of completing a pattern.',
    ],
    mistakesRo: [
      'Să acumulezi țigle pe care nu le poți plasa și să pierzi puncte la finalul rundei.',
      'Să ignori diagonala de șase țigle, care oferă cea mai mare recompensă de final.',
      'Să lase adversarul să controleze o culoare întreagă din zona Soare fără a-i lua țiglele potrivite.',
    ],
    mistakesEn: [
      'Accumulating tiles you cannot place and losing points at the end of the round.',
      'Ignoring the six-tile diagonal, which gives the biggest endgame reward.',
      'Letting your opponent take an entire colour from the Sun area without claiming the tiles you need.',
    ],
    variantsRo: [
      'Pentru o partidă de învățare, joacă doar trei runde și numără doar rândurile și coloanele complete.',
      'Modul avansat de punctaj poate fi folosit după ce ambii jucători stăpânesc plasarea țiglelor.',
    ],
    variantsEn: [
      'For a learning game, play only three rounds and score just completed rows and columns.',
      'The advanced scoring mode works well once both players are comfortable with tile placement.',
    ],
    youtubeId: 'FtKr_089ECI',
    youtubeTitle: 'Azul Duel - How To Play',
    youtubeChannel: 'Watch It Played',
  },
];

export const AZUL_DUEL_SEEDS: NewGameSeed[] = buildFamilySeeds(AZUL, AZUL_BRIEFS);

const SPLENDOR_BRIEFS: SeedBrief[] = [
  {
    slug: 'splendor-duel',
    name: 'Splendor Duel',
    aliases: ['splendor duel'],
    kind: 'spin-off',
    year: 2022,
    players: { min: 2, max: 2 },
    playTime: { min: 30, max: 30 },
    age: 10,
    designer: 'Marc André & Bruno Cathala',
    publisher: 'Space Cowboys',
    complexity: 2,
    taglineRo: 'Confruntă-ți rivalul pentru pietre prețioase, perle și privilegii regale într-un duel rapid pentru prestigiu.',
    taglineEn: 'Face your rival for gems, pearls and royal privileges in a fast duel for prestige.',
    descriptionRo:
      'Splendor Duel păstrează colecția de bijuterii din Splendor, dar o transformă într-un joc exclusiv pentru doi jucători, cu o tablă comună de jetoane, cărți pe trei niveluri și trei moduri imediate de a câștiga: 20 de prestigiu, 10 coroane sau 10 prestigiu într-o singură culoare.',
    descriptionEn:
      'Splendor Duel keeps Splendor’s jewel collecting but turns it into a two-player-only game with a shared token board, cards across three levels and three instant ways to win: 20 prestige, 10 crowns or 10 prestige in a single colour.',
    ruleRo:
      'La fiecare tură alegi o singură acțiune obligatorie: iei până la trei jetoane adiacente care nu sunt aur dintr-o linie dreaptă, iei un jeton de aur și rezervi o carte de bijuterii sau cumperi o carte din piramidă ori din rezerva ta.',
    ruleEn:
      'On each turn, choose one mandatory action: take up to three adjacent non-gold tokens in a straight line, take one gold token and reserve a jewel card, or buy a card from the pyramid or your reserve.',
    componentsRo: [
      'Tabla comună cu 25 de spații pentru jetoane',
      'Cărți de bijuterii pe trei niveluri și cărți regale',
      'Jetoane cu pietre prețioase, perle și aur, suluri de privilegiu, pungă și regulament',
    ],
    componentsEn: [
      'Shared board with 25 token spaces',
      'Jewel cards across three levels and royal cards',
      'Gem, pearl and gold tokens, privilege scrolls, bag and rulebook',
    ],
    setupRo: [
      'Așază tabla comună în centru și pregătește jetoanele din pungă conform numărului de jucători.',
      'Aranjează cărțile de bijuterii pe cele trei niveluri ale piramidei; primul jucător este ales aleatoriu, iar cel de-al doilea începe cu un privilegiu.',
    ],
    setupEn: [
      'Place the shared board in the centre and prepare the tokens from the bag for two players.',
      'Lay out the jewel cards on the three pyramid levels; the first player is chosen at random and the second player starts with one privilege.',
    ],
    flowRo: [
      'Înainte de acțiunea obligatorie poți cheltui un privilegiu pentru a lua un jeton care nu este aur, apoi poți reface provizia din pungă oferind adversarului un privilegiu.',
      'Cărțile cumpărate îți dau bonusuri de culoare, puncte de prestigiu și puteri speciale; coroana de pe unele cărți este importantă pentru câștigarea cărților regale la a treia și a șasea coroană.',
      'La finalul turei nu poți păstra mai mult de zece jetoane, deci planifică achizițiile astfel încât să nu irosești resurse.',
    ],
    flowEn: [
      'Before the mandatory action you may spend a privilege to take a non-gold token, then refill the board from the bag and give your opponent a privilege.',
      'Bought cards provide colour bonuses, prestige points and special powers; crowns on cards matter for earning royal cards at the third and sixth crown.',
      'At the end of your turn you may keep no more than ten tokens, so plan purchases carefully to avoid wasting resources.',
    ],
    scoringRo:
      'Câștigi imediat când ajungi la cel puțin 20 de prestigiu, la 10 coroane sau la 10 prestigiu într-o singură culoare. Dacă nimeni nu atinge aceste praguri, jocul continuă până când un jucător le îndeplinește.',
    scoringEn:
      'You win immediately upon reaching at least 20 prestige, 10 crowns or 10 prestige in one colour. If nobody reaches one of these thresholds, play continues until a player does.',
    tipsRo: [
      'Perlele sunt rare și adesea decid jocul: ia-le când sunt alăturate fără să blochezi prea multe jetoane.',
      'Urmărește coroanele adverse; dacă adversarul are deja cinci coroane, pregătește-te să blochezi a șasea sau să câștigi prin prestigiu.',
      'Cărțile regale oferă puteri puternice; merită să sacrifici o acțiune pentru a ajunge la pragul de coroane.',
    ],
    tipsEn: [
      'Pearls are scarce and often decide the game: take them when adjacent without locking too many other tokens.',
      'Track your opponent’s crowns; if they already have five, plan to block the sixth or win through prestige.',
      'Royal cards offer strong powers; it is often worth spending a turn to reach the crown threshold.',
    ],
    mistakesRo: [
      'Să aduni peste zece jetoane și să fii obligat să elimini resursele de care aveai nevoie.',
      'Să cumperi cărți scumpe fără să urmărești una dintre cele trei condiții de victorie.',
      'Să oferi adversarului prea multe privilegii prin refacerea repetată a proviziei.',
    ],
    mistakesEn: [
      'Collecting more than ten tokens and having to discard resources you actually need.',
      'Buying expensive cards without committing to one of the three victory conditions.',
      'Giving your opponent too many privileges by repeatedly refilling the board.',
    ],
    variantsRo: [
      'Poți adăuga extensia The Counterfeiters pentru cărți regale noi și modul asimetric al Falsificatorilor.',
      'Pentru o partidă mai scurtă, stabilește ca prag de victorie doar 15 prestigiu și 8 coroane.',
    ],
    variantsEn: [
      'Add The Counterfeiters expansion for new royal cards and the asymmetric Counterfeiters module.',
      'For a shorter game, agree to win at 15 prestige and 8 crowns instead.',
    ],
    youtubeId: 'h8dhfJGspJI',
    youtubeTitle: 'Splendor Duel - How To Play',
    youtubeChannel: 'Watch It Played',
  },
  {
    slug: 'splendor-duel-counterfeiters',
    name: 'Splendor Duel: The Counterfeiters',
    aliases: ['splendor duel counterfeiters', 'splendor duel les faussaires'],
    kind: 'expansion',
    requires: 'Splendor Duel',
    year: 2026,
    players: { min: 2, max: 2 },
    playTime: { min: 30, max: 30 },
    age: 10,
    designer: 'Marc André & Bruno Cathala',
    publisher: 'Space Cowboys',
    complexity: 2,
    taglineRo: 'Joacă după propriile reguli: cărți regale noi, pietre false și roluri asimetrice care rescriu duelul bijuteriilor.',
    taglineEn: 'Play by your own rules: new royal cards, fake gems and asymmetric roles that rewrite the jewel duel.',
    descriptionRo:
      'The Counterfeiters adaugă opt cărți regale noi și modul Falsificatorilor: fiecare jucător primește un rol diferit, iar jetoanele de pietre false și cărțile de falsificare schimbă modul în care colectezi și cheltuiești pietrele prețioase.',
    descriptionEn:
      'The Counterfeiters adds eight new royal cards and the Counterfeiters module: each player receives a different role, while paste gem tokens and counterfeit cards change how you collect and spend precious stones.',
    ruleRo:
      'Extensia introduce opt cărți regale noi și componentele Falsificatorilor: patru jetoane de pietre false (paste) și cărți de falsificare. Amestecă sau înlocuiește componentele indicate de regulament, apoi joacă Splendor Duel după regulile de bază, aplicând efectele noilor cărți și roluri.',
    ruleEn:
      'The expansion introduces eight new royal cards and the Counterfeiters components: four paste gem tokens and counterfeit cards. Mix in or replace the components specified by the rulebook, then play Splendor Duel with the base rules while applying the new cards and role effects.',
    componentsRo: [
      'Opt cărți regale noi',
      'Patru jetoane de pietre false (paste) și cărțile specifice Falsificatorilor',
      'Fișă de reguli pentru modul Counterfeiters',
    ],
    componentsEn: [
      'Eight new royal cards',
      'Four paste gem tokens and the Counterfeiters cards',
      'Rules sheet for the Counterfeiters module',
    ],
    setupRo: [
      'Pregătește jocul de bază Splendor Duel conform regulamentului său.',
      'Adaugă cărțile regale noi și componentele Falsificatorilor conform fișei extensiei, apoi fiecare jucător primește rolul indicat.',
    ],
    setupEn: [
      'Set up the Splendor Duel base game according to its rulebook.',
      'Add the new royal cards and Counterfeiters components as shown on the expansion sheet, then each player takes their assigned role.',
    ],
    flowRo: [
      'Noile cărți regale se obțin prin coroane ca în jocul de bază, dar aduc efecte suplimentare care pot accelera una dintre cele trei căi de victorie.',
      'Modul Falsificatorilor folosește jetoanele de pietre false și cărțile de falsificare pentru a crea avantaje asimetrice și pentru a schimba valoarea unor jetoane.',
      'La finalul turei se aplică în continuare limita de zece jetoane și condițiile standard de victorie: 20 prestigiu, 10 coroane sau 10 prestigiu într-o culoare.',
    ],
    flowEn: [
      'The new royal cards are earned through crowns as in the base game, but add extra effects that can speed up one of the three victory routes.',
      'The Counterfeiters module uses paste gem tokens and counterfeit cards to create asymmetric advantages and change the value of certain tokens.',
      'At the end of a turn the ten-token limit and standard victory conditions still apply: 20 prestige, 10 crowns or 10 prestige in one colour.',
    ],
    scoringRo:
      'Se aplică aceleași condiții de victorie imediată ca în Splendor Duel, cu modificările aduse de noile cărți regale și de modul Falsificatorilor. Dacă apar efecte care acordă prestigiu sau coroane suplimentare, ele se calculează imediat după rezolvarea lor.',
    scoringEn:
      'The same immediate victory conditions as in Splendor Duel apply, modified by the new royal cards and the Counterfeiters module. Any extra prestige or crowns granted by their effects count as soon as they are resolved.',
    tipsRo: [
      'Citește înainte de partidă efectele noilor cărți regale și decide împreună cu adversarul ce roluri folosiți.',
      'Jetoanele false pot părea utile, dar verifică mereu dacă te ajută să atingi o condiție de victorie reală.',
      'Extensia favorizează strategiile asimetrice: specializați-vă pe direcții diferite și forțați adversarul să reacționeze.',
    ],
    tipsEn: [
      'Read the new royal card effects before playing and agree with your opponent which roles to use.',
      'Paste tokens may look useful, but always check whether they help you reach a real victory condition.',
      'The expansion rewards asymmetric plans: specialise in different directions and force your opponent to react.',
    ],
    mistakesRo: [
      'Să amesteci noile cărți regale fără să citești efectele care modifică ritmul jocului.',
      'Să folosești jetoanele false ca și cum ar fi pietre reale în toate situațiile.',
      'Să ignori faptul că ambele roluri trebuie anunțate clar înainte de prima tură.',
    ],
    mistakesEn: [
      'Shuffling in the new royal cards without reading the effects that change the game’s pace.',
      'Treating paste tokens as real gems in every situation.',
      'Failing to announce both roles clearly before the first turn.',
    ],
    variantsRo: [
      'Poți juca doar cu cele opt cărți regale noi, fără modul Falsificatorilor, pentru o tranziție mai simplă.',
      'Pentru o partidă avansată, folosește extensia împreună cu toate componentele de bază ale Splendor Duel.',
    ],
    variantsEn: [
      'You can play with only the eight new royal cards and leave out the Counterfeiters module for a gentler first step.',
      'For an advanced game, use the expansion with all the Splendor Duel base components.',
    ],
    youtubeId: 'IWLLP-EwAS8',
    youtubeTitle: '$13 Expansion That Fixed Splendor Duel | The Counterfeiters Rules + Review',
    youtubeChannel: 'TheRulebook',
  },
];

export const SPLENDOR_DUEL_SEEDS: NewGameSeed[] = buildFamilySeeds(SPLENDOR, SPLENDOR_BRIEFS);

const CODENAMES_BRIEFS: SeedBrief[] = [
  {
    slug: 'codenames-duet',
    name: 'Codenames: Duet',
    aliases: ['codenames duet', 'codenames duo'],
    kind: 'spin-off',
    year: 2017,
    players: { min: 2, max: 2 },
    playTime: { min: 15, max: 30 },
    age: 11,
    designer: 'Vlaada Chvátil & Scot Eaton',
    publisher: 'Czech Games Edition',
    complexity: 2,
    taglineRo: 'Doi spioni, un singur obiectiv: găsiți împreună toți agenții cu indicii de un singur cuvânt, fără să atingeți asasinii.',
    taglineEn: 'Two spies, one goal: find all your agents together with one-word clues and never touch an assassin.',
    descriptionRo:
      'Codenames: Duet este jocul cooperativ pentru doi jucători din familia Codenames. Pe o grilă de 25 de cuvinte, fiecare vede o parte diferită a cartonașului-cheie, cu nouă agenți verzi și trei asasini, și trebuie să se ghideze reciproc cu indicii de un singur cuvânt și un număr pentru a descoperi cei 15 agenți comuni.',
    descriptionEn:
      'Codenames: Duet is the cooperative two-player game in the Codenames family. On a 5x5 grid of 25 words, each player sees a different side of the key card with nine green agents and three assassins, and they guide each other with one-word clues and a number to uncover all 15 shared agents.',
    ruleRo:
      'Așază 25 de cărți cu cuvinte într-o grilă 5×5 și pune cartonașul-cheie în suport, astfel încât fiecare jucător să vadă o față diferită. Un jucător dă un indiciu format dintr-un singur cuvânt și un număr, iar celălalt atinge cărțile pentru a găsi agenții verzi.',
    ruleEn:
      'Lay out 25 word cards in a 5x5 grid and place the key card in the holder so each player sees a different side. One player gives a one-word clue plus a number, and the other touches cards to find the green agents.',
    componentsRo: [
      'Cărți cu cuvinte cod și suport pentru cartonașul-cheie',
      'Cărți-cheie cu două fețe (nouă agenți verzi și trei asasini pe fiecare parte)',
      'Cartonașe pentru agenți și asasini, marcator de start, clepsidră și regulament',
    ],
    componentsEn: [
      'Codename cards and a holder for the key card',
      'Double-sided key cards (nine green agents and three assassins on each side)',
      'Agent and assassin tokens, starting marker, timer and rulebook',
    ],
    setupRo: [
      'Amestecă pachetul de cuvinte și așază 25 de cărți cu fața în sus într-o grilă de 5×5.',
      'Inserează un cartonaș-cheie în suport, cu o față orientată spre fiecare jucător, și pregătește cartonașele de agenți, asasinii și cronometrul.',
    ],
    setupEn: [
      'Shuffle the word deck and lay out 25 cards face up in a 5x5 grid.',
      'Insert a key card into the holder with one side facing each player, then prepare the agent tokens, assassins and timer.',
    ],
    flowRo: [
      'Un jucător dă primul indiciu, apoi rolurile alternează: cel care primește indiciul poate continua să ghicească atâta timp cât nimerește agenți verzi.',
      'Dacă atinge un spectator (cuvânt neutru), tura sa se încheie; dacă atinge un asasin, echipa pierde imediat.',
      'Continuați să vă dați indicii și să descoperiți agenții până când toți cei 15 agenți sunt găsiți sau timpul expiră.',
    ],
    flowEn: [
      'One player gives the first clue, then the roles alternate: the player receiving the clue may keep guessing as long as they hit green agents.',
      'Touching a bystander (neutral word) ends that guessing turn; touching an assassin makes the team lose immediately.',
      'Keep giving clues and revealing agents until all 15 agents are found or time runs out.',
    ],
    scoringRo:
      'Jocul este cooperativ: câștigați împreună dacă reușiți să descoperiți toți cei 15 agenți fără să atingeți vreun asasin înainte de expirarea timpului. Dacă atingeți un asasin sau timpul se termină, echipa pierde.',
    scoringEn:
      'The game is cooperative: you win together by revealing all 15 agents without touching an assassin before time runs out. If you touch an assassin or the timer expires, the team loses.',
    tipsRo: [
      'Gândiți-vă la cuvinte care leagă mai mulți agenți verzi de pe ambele fețe ale cartonașului-cheie.',
      'Numărul din indiciu poate fi mai mare decât numărul de agenți pe care speri să-i găsești imediat; oferă partenerului o direcție clară.',
      'Evitați indiciile care ar putea trimite partenerul către un asasin sau către un cuvânt neutru.',
    ],
    tipsEn: [
      'Look for words that connect several green agents on both sides of the key card.',
      'The number in your clue can exceed the agents you expect to find immediately; give your partner a clear direction.',
      'Avoid clues that could lead your partner toward an assassin or a neutral bystander.',
    ],
    mistakesRo: [
      'Să dați indicii prea vagi care se potrivesc cu prea multe cuvinte de pe grilă.',
      'Să uitați că partenerul vede o altă față a cartonașului-cheie și nu are aceleași informații.',
      'Să continuați să ghiciți fără să țineți cont de cuvintele neutre deja atinse.',
    ],
    mistakesEn: [
      'Giving clues that are too vague and could fit too many words on the grid.',
      'Forgetting that your partner sees another side of the key card and does not share your information.',
      'Continuing to guess without accounting for neutral words already touched.',
    ],
    variantsRo: [
      'Puteți folosi cartonașele de misiune și nivelurile de dificultate din regulament pentru partide mai scurte sau mai dificile.',
      'Pentru o variantă mai relaxată, jucați fără cronometru și numărați doar indiciile folosite.',
    ],
    variantsEn: [
      'Use the mission cards and difficulty levels from the rulebook for shorter or tougher games.',
      'For a relaxed variant, play without the timer and simply count the clues used.',
    ],
    youtubeId: 'siaNZYg3MhY',
    youtubeTitle: 'CODENAMES Duet: Official How to Play Video',
    youtubeChannel: 'Czech Games Edition',
  },
];

export const CODENAMES_DUET_SEEDS: NewGameSeed[] = buildFamilySeeds(CODENAMES, CODENAMES_BRIEFS);

const EVERDELL_BRIEFS: SeedBrief[] = [
  {
    slug: 'everdell-duo',
    name: 'Everdell Duo',
    aliases: ['everdell duo', 'everdell 2 jucatori'],
    kind: 'spin-off',
    year: 2025,
    players: { min: 1, max: 2 },
    playTime: { min: 30, max: 30 },
    age: 10,
    designer: 'James A. Wilson & Clarissa A. Wilson',
    publisher: 'Starling Games',
    complexity: 3,
    taglineRo: 'Construiește-ți orașul printre creaturile pădurii în patru anotimpuri, singur sau împreună cu un prieten.',
    taglineEn: 'Build your city among woodland creatures over four seasons, solo or together with a friend.',
    descriptionRo:
      'Everdell Duo este versiunea autonomă pentru unul sau doi jucători a jocului Everdell. Plasează lucrători pentru resurse, joacă animale și construcții din mână ori din pajiștea care atinge jetonul Soare/Lună, îndeplinește evenimente și adună puncte la finalul celor patru anotimpuri sau îndeplinește obiectivele modului cooperativ.',
    descriptionEn:
      'Everdell Duo is the standalone one-or-two-player version of Everdell. Place workers to gather resources, play critters and constructions from your hand or the meadow touching the Sun/Moon token, complete events and score after four seasons or fulfil the cooperative chapter goals.',
    ruleRo:
      'În fiecare tură plasează un lucrător pentru a obține resurse sau joacă o carte din mână ori din pajiște; din pajiște poți juca doar cărțile care ating jetonul Soare sau Lună, iar la fiecare tură muți jetoanele pentru a schimba cărțile disponibile.',
    ruleEn:
      'On each turn, place a worker to gather resources or play a card from your hand or the meadow; from the meadow you may play only cards touching the Sun or Moon token, and each turn you move the tokens to change which cards are available.',
    componentsRo: [
      'Tablă de joc cu pădure, pajiște și pistă de anotimpuri',
      'Cărți de animale și construcții, cărți de eveniment și cărți de capitol',
      'Meeples de lucrători, resurse, jetoane Soare/Lună și regulament',
    ],
    componentsEn: [
      'Game board with forest, meadow and season track',
      'Critter and construction cards, event cards and chapter cards',
      'Worker meeples, resources, Sun/Moon tokens and rulebook',
    ],
    setupRo: [
      'Așază tabla și așază jetoanele Soare și Lună pe pajiște conform regulamentului.',
      'Amestecă pachetele de animale, construcții și evenimente, pregătește resursele și lucrătorii fiecărui jucător și alege modul competitiv sau cooperativ.',
    ],
    setupEn: [
      'Lay out the board and place the Sun and Moon tokens on the meadow as shown in the rulebook.',
      'Shuffle the critter, construction and event decks, prepare each player’s resources and workers, and choose competitive or cooperative play.',
    ],
    flowRo: [
      'Executorii tăi aduc resurse din pădure, iar cu ele construiești orașul jucând cărți care îți oferă noi lucrători, resurse sau puncte și declanșează efectele clădirilor.',
      'Evenimentele și mutarea jetoanelor Soare/Lună creează noi combinații: o carte devine accesibilă doar când unul dintre jetoane ajunge lângă ea.',
      'După patru anotimpuri, în modul competitiv se adună punctele, iar în cel cooperativ verificați îndeplinirea cerințelor capitolului jucat.',
    ],
    flowEn: [
      'Your workers gather resources from the forest, which you use to build your city by playing cards that grant workers, resources or points and trigger building effects.',
      'Events and the moving Sun/Moon tokens create new combinations: a card becomes available only when one of the tokens touches it.',
      'After four seasons, add up scores in competitive mode, or check the chapter requirements in cooperative mode.',
    ],
    scoringRo:
      'În modul competitiv câștigă jucătorul cu cele mai multe puncte după patru anotimpuri, din cărți, evenimente și bonusuri. În modul cooperativ câștigați împreună dacă îndepliniți obiectivele capitolului ales înainte de finalul anotimpurilor.',
    scoringEn:
      'In competitive mode, the player with the most points after four seasons wins, scoring cards, events and bonuses. In cooperative mode, you win together by meeting the chosen chapter’s objectives before the seasons end.',
    tipsRo: [
      'Planifică ce cărți din pajiște vor fi atinse de Soare sau Lună în turele următoare.',
      'Nu subcontracta prea multe resurse: lucrătorii sunt limitați, iar o carte bine aleasă poate aduce un lanț de efecte.',
      'În modul cooperativ, împărțiți resursele astfel încât fiecare să poată închide orașul fără să blocheze planul partenerului.',
    ],
    tipsEn: [
      'Plan which meadow cards will be touched by the Sun or Moon in upcoming turns.',
      'Do not overcommit workers: they are limited, and a well-chosen card can trigger a chain of effects.',
      'In cooperative mode, share resources so both players can finish their city without blocking the partner’s plan.',
    ],
    mistakesRo: [
      'Să joci din pajiște o carte care nu atinge jetonul Soare sau Lună.',
      'Să uită să muți jetoanele la fiecare tură, blocând astfel ritmul jocului.',
      'Să cheltuiești toate resursele pe cărți scumpe fără să păstrezi lucrători pentru finalul sezonului.',
    ],
    mistakesEn: [
      'Playing a meadow card that is not touching the Sun or Moon token.',
      'Forgetting to move the tokens every turn, which breaks the game’s pace.',
      'Spending all resources on expensive cards without keeping workers for the final season.',
    ],
    variantsRo: [
      'Modul cooperativ oferă scenarii cu cerințe diferite pentru fiecare capitol.',
      'Poți juca solo, controlând un singur oraș și urmărind obiectivele capitolului.',
    ],
    variantsEn: [
      'The cooperative mode offers scenarios with different requirements for each chapter.',
      'You can play solo, controlling one city and pursuing the chapter’s objectives.',
    ],
    youtubeId: 'OhLCVcopiOs',
    youtubeTitle: 'Everdell Duo - BGG How to Play',
    youtubeChannel: 'BoardGameGeek',
  },
];

export const EVERDELL_DUO_SEEDS: NewGameSeed[] = buildFamilySeeds(EVERDELL, EVERDELL_BRIEFS);

const CARCASSONNE_BRIEFS: SeedBrief[] = [
  {
    slug: 'carcassonne-castle',
    name: 'Carcassonne: The Castle',
    aliases: ['carcassonne the castle', 'carcassonne castle'],
    kind: 'spin-off',
    year: 2003,
    players: { min: 2, max: 2 },
    playTime: { min: 30, max: 45 },
    age: 8,
    designer: 'Reiner Knizia & Klaus-Jürgen Wrede',
    publisher: 'Hans im Glück',
    complexity: 2,
    taglineRo: 'Construiește castelul din interiorul zidurilor și du-ți meepleșii înaintea rivalului pe pista de punctaj.',
    taglineEn: 'Build the castle inside the walls and race your opponent around the scoring wall.',
    descriptionRo:
      'În Carcassonne: The Castle, toate țiglele trebuie plasate în interiorul zidurilor, iar zidul este chiar pista de punctaj. Urmașii tăi sunt heralzi pe drumuri, cavaleri pe turnuri, scutieri pe case și negustori pe curți, iar la final donjonul cel mai mare și cea mai mare zonă continuă neconstruită pot schimba rezultatul.',
    descriptionEn:
      'In Carcassonne: The Castle all tiles must be placed inside the walls, and the wall itself is the scoring track. Your followers are heralds on paths, knights on towers, squires on houses and merchants on courtyards, while the largest keep and the biggest contiguous undeveloped area can swing the final score.',
    ruleRo:
      'În fiecare tură tragi o țiglă, o plasezi în interiorul zidului lipită de țiglele existente, apoi poți așeza un urmaș pe un drum, turn, casă sau curte liberă; când construiești complet zona ocupată, primești punctele și îți recuperezi urmașul.',
    ruleEn:
      'On each turn draw a tile, place it inside the wall adjacent to existing tiles, then optionally place a follower on a free path, tower, house or courtyard; when you complete the occupied feature you score it and take your follower back.',
    componentsRo: [
      'Cadrul-zid al castelului, folosit și ca pistă de punctaj',
      'Țigle de peisaj și țigle bonus de pe zid',
      'Pioni de lemn: heralzi, cavaleri, scutieri și negustori, plus regulament',
    ],
    componentsEn: [
      'Castle wall frame, also used as the scoring track',
      'Landscape tiles and bonus tiles from the wall',
      'Wooden followers: heralds, knights, squires and merchants, plus rulebook',
    ],
    setupRo: [
      'Construiește cadrul-zid și așază țigla de start în interior, la locul indicat.',
      'Amestecă țiglele de peisaj și împarte fiecărui jucător urmașii; fiecare marcator pornește de la începutul pistei de pe zid.',
    ],
    setupEn: [
      'Assemble the wall frame and place the starting tile inside at the marked spot.',
      'Shuffle the landscape tiles and give each player their followers; both markers start at the beginning of the wall track.',
    ],
    flowRo: [
      'Drumurile, turnurile, casele și curțile complete aduc puncte imediat; negustorii dintr-o curte cu piață valorează mai mult.',
      'Pe măsură ce înaintezi pe zid, primești țigle bonus care pot dubla o structură, pot puncta o structură neterminată sau pot oferi alte avantaje.',
      'La finalul jocului, donjonul cel mai mare (cea mai mare casă finalizată) punctează cea mai mare zonă continuă neconstruită din interiorul zidului.',
    ],
    flowEn: [
      'Completed paths, towers, houses and courtyards score immediately; merchants in a courtyard with a market are worth more.',
      'As you advance along the wall you collect bonus tiles that can double a feature, score an unfinished feature or grant other advantages.',
      'At the end of the game, the largest keep (the largest completed house) scores the largest contiguous undeveloped area inside the walls.',
    ],
    scoringRo:
      'Primești puncte pentru fiecare drum, turn, casă și curte finalizată, plus punctele de pe pista zidului și bonusurile oferite de țiglele de pe zid. La final se adaugă punctele pentru cea mai mare zonă continuă neconstruită, iar câștigă jucătorul cu cele mai multe puncte.',
    scoringEn:
      'You score for each completed path, tower, house and courtyard, plus points from the wall track and bonuses earned from wall tiles. At the end add the points for the largest contiguous undeveloped area; the highest total wins.',
    tipsRo: [
      'Nu lăsa singur un turn sau o casă mare: adversarul poate închide zona și lua punctele.',
      'Țintește țiglele bonus de pe zid care dublează structura pe care o construiești deja.',
      'Urmărește spațiile rămase neacoperite din interior: la final pot valora mult dacă ai donjonul cel mai mare.',
    ],
    tipsEn: [
      'Do not leave a large tower or house unoccupied: your opponent can close the feature and take the points.',
      'Aim for wall bonus tiles that double the feature you are already building.',
      'Watch the remaining empty spaces inside the walls: they can be valuable at the end if you own the largest keep.',
    ],
    mistakesRo: [
      'Să plasezi țigle în afara zidului sau fără să respecți orientarea drumurilor și caselor.',
      'Să plasezi prea mulți urmași pe structuri care nu se pot finaliza.',
      'Să ignori pista zidului și țiglele bonus până la finalul partidei.',
    ],
    mistakesEn: [
      'Placing tiles outside the wall or without matching paths and houses correctly.',
      'Putting too many followers on features that cannot be completed.',
      'Ignoring the wall track and bonus tiles until the game is over.',
    ],
    variantsRo: [
      'Poți adăuga extensia Falcon pentru cuiburi de șoimi și capele.',
      'Pentru o partidă de învățare, joacă fără negustori și fără țiglele bonus de pe zid.',
    ],
    variantsEn: [
      'Add the Falcon expansion for falcon nests and chapels.',
      'For a learning game, play without merchants and without the wall bonus tiles.',
    ],
    youtubeId: 'l9ck1dAHyVk',
    youtubeTitle: 'Carcassonne: The Castle — How to Play 🎲 and Is It a Gem? 💎',
    youtubeChannel: 'Board Gems',
  },
  {
    slug: 'carcassonne-castle-falcon',
    name: 'Carcassonne: The Castle – Falcon Expansion',
    aliases: ['carcassonne castle falcon', 'carcassonne the castle falcon expansion'],
    kind: 'expansion',
    requires: 'Carcassonne: The Castle',
    year: 2013,
    players: { min: 2, max: 2 },
    playTime: { min: 30, max: 30 },
    age: 13,
    designer: 'Reiner Knizia & Klaus-Jürgen Wrede',
    publisher: 'Hans im Glück',
    complexity: 2,
    taglineRo: 'Cuiburi de șoimi și capele noi în castel: o extensie print-and-play care adaugă noi alegeri tactice duelului.',
    taglineEn: 'Falcon nests and new chapels in the castle: a print-and-play expansion adding fresh tactical choices to the duel.',
    descriptionRo:
      'Falcon Expansion este o extensie print-and-play gratuită pentru Carcassonne: The Castle: prințul descoperă pasiunea pentru șoimărit, iar în castel apar numeroase cuiburi de șoimi și posibilitatea de a construi capele, oferind oportunități și provocări suplimentare.',
    descriptionEn:
      'Falcon Expansion is a free print-and-play expansion for Carcassonne: The Castle: the prince takes up falconry, falcon nests appear throughout the castle and chapels can now be built, adding further opportunities and challenges.',
    ruleRo:
      'Descarcă și tipărește țiglele Falcon, amestecă-le cu țiglele de bază și respectă regulile speciale de plasare și punctare pentru cuiburile de șoimi și capele; restul jocului se desfășoară după regulile din Carcassonne: The Castle.',
    ruleEn:
      'Download and print the Falcon tiles, mix them with the base tiles and follow the special placement and scoring rules for falcon nests and chapels; the rest of the game plays by the Carcassonne: The Castle rules.',
    componentsRo: [
      'Țigle print-and-play cu cuiburi de șoimi și capele',
      'Reguli pentru extensia Falcon',
    ],
    componentsEn: [
      'Print-and-play tiles featuring falcon nests and chapels',
      'Rules for the Falcon expansion',
    ],
    setupRo: [
      'Tipărește țiglele extensiei și pregătește Carcassonne: The Castle conform regulamentului de bază.',
      'Amestecă țiglele Falcon în pachetul de țigle al jocului de bază, conform regulilor extensiei.',
    ],
    setupEn: [
      'Print the expansion tiles and set up Carcassonne: The Castle according to the base rulebook.',
      'Mix the Falcon tiles into the base game tile deck as described in the expansion rules.',
    ],
    flowRo: [
      'Țiglele cu cuiburi de șoimi aduc noi posibilități de plasare și punctare și pot schimba modul în care îți planifici turnurile.',
      'Capelele oferă noi structuri de finalizat și punctat în interiorul zidurilor, influențând lupta pentru zonele neconstruite.',
      'Restul regulilor rămân cele din Carcassonne: The Castle, inclusiv pista zidului, țiglele bonus și donjonul final.',
    ],
    flowEn: [
      'Tiles with falcon nests introduce new placement and scoring options and can change how you plan your towers.',
      'Chapels add new features to complete and score inside the walls, affecting the race for undeveloped spaces.',
      'All other rules stay as in Carcassonne: The Castle, including the wall track, bonus tiles and final keep scoring.',
    ],
    scoringRo:
      'Se păstrează punctajul din Carcassonne: The Castle, la care se adaugă punctele specifice cuiburilor de șoimi și capelelor conform regulilor extensiei; câștigă jucătorul cu cele mai multe puncte la finalul partidei.',
    scoringEn:
      'Carcassonne: The Castle scoring remains unchanged, with additional falcon nest and chapel points as described in the expansion rules; the player with the most points at the end wins.',
    tipsRo: [
      'Tipărește țiglele la aceeași scară ca jocul de bază pentru a păstra compatibilitatea.',
      'Nu sacrifica toate țiglele de bază pentru un cuib de șoim dacă nu poți proteja zona ulterior.',
      'Anunță de la început ce reguli Falcon folosiți, mai ales dacă jucați și cu alte variante.',
    ],
    tipsEn: [
      'Print the tiles at the same scale as the base game to keep them compatible.',
      'Do not sacrifice every base tile for a falcon nest if you cannot protect the area later.',
      'Announce which Falcon rules you use from the start, especially if you combine it with other variants.',
    ],
    mistakesRo: [
      'Să amesteci țiglele Falcon fără să citești regulile speciale ale extensiei.',
      'Să uiți că extensia cere jocul de bază Carcassonne: The Castle.',
      'Să plasezi o țiglă de cuib de șoim fără să respecți conexiunile cu drumurile și turnurile existente.',
    ],
    mistakesEn: [
      'Mixing in the Falcon tiles without reading the expansion’s special rules.',
      'Forgetting that the expansion requires the Carcassonne: The Castle base game.',
      'Placing a falcon nest tile without matching connections to existing paths and towers.',
    ],
    variantsRo: [
      'Poți selecta doar o parte dintre țiglele Falcon pentru a reduce complexitatea primei partide.',
      'Extensia poate fi combinată cu jocul de bază complet sau cu varianta fără negustori.',
    ],
    variantsEn: [
      'You can use only some of the Falcon tiles to reduce the complexity of a first game.',
      'The expansion can be combined with the complete base game or with the no-merchants variant.',
    ],
    noteRo:
      'Extensie print-and-play gratuită pentru Carcassonne: The Castle, disponibilă ca download; necesită țiglele jocului de bază.',
    noteEn:
      'Free print-and-play expansion for Carcassonne: The Castle available as a download; requires the base game tiles.',
    youtubeId: 'l9ck1dAHyVk',
    youtubeTitle: 'Carcassonne: The Castle — How to Play 🎲 and Is It a Gem? 💎',
    youtubeChannel: 'Board Gems',
  },
  {
    slug: 'carcassonne-fur-2',
    name: 'Carcassonne für 2',
    aliases: ['carcassonne for 2', 'carcassonne 2 jucatori', 'carcassonne zwei spieler'],
    kind: 'edition',
    year: 2017,
    players: { min: 2, max: 2 },
    playTime: { min: 25, max: 25 },
    age: 7,
    designer: 'Klaus-Jürgen Wrede',
    publisher: 'Hans im Glück',
    complexity: 1,
    taglineRo: 'Carcassonne în variantă compactă pentru doi jucători: 48 de țigle, 12 meepleși și regulile clasice într-o cutie metalică.',
    taglineEn: 'Carcassonne in a compact two-player edition: 48 tiles, 12 meeples and the classic rules in a metal box.',
    descriptionRo:
      'Carcassonne für 2 este ediția autonomă pentru doi jucători a clasicului Carcassonne, livrată într-o cutie metalică și cuprinzând 48 de țigle și 12 meepleși. Păstrează plasarea de țigle, formarea drumurilor și orașelor și lupta pentru puncte, într-un format mai scurt și mai accesibil.',
    descriptionEn:
      'Carcassonne für 2 is the standalone two-player edition of classic Carcassonne, packed in a metal box with 48 tiles and 12 meeples. It keeps tile placement, road and city building and the race for points in a shorter, more accessible format.',
    ruleRo:
      'În fiecare tură tragi o țiglă și o plasezi lângă cele existente, cu drumurile conectate la drumuri, orașele la orașe și mănăstirile libere; apoi poți așeza unul dintre meepleșii tăi pe o zonă din țigla plasată.',
    ruleEn:
      'On each turn draw a tile and place it next to existing tiles, matching roads to roads, cities to cities and keeping cloisters clear; then you may place one of your meeples on a feature of the placed tile.',
    componentsRo: [
      '48 de țigle de peisaj',
      '12 meepleși (câte șase pentru fiecare jucător)',
      'Cutie metalică și regulament',
    ],
    componentsEn: [
      '48 landscape tiles',
      '12 meeples (six for each player)',
      'Metal box and rulebook',
    ],
    setupRo: [
      'Așază țigla de start în centrul mesei și amestecă restul țiglelor într-un teanc cu fața în jos.',
      'Fiecare jucător primește câte șase meepleși și pregătește pista de punctaj.',
    ],
    setupEn: [
      'Place the starting tile in the centre of the table and shuffle the remaining tiles face down.',
      'Each player takes six meeples and prepares the scoring track.',
    ],
    flowRo: [
      'Când un drum sau un oraș este complet, jucătorul care deține cel mai mult meeple pe el primește punctele, iar meepleșii se întorc în rezervă.',
      'O mănăstire finalizată aduce puncte când are toate cele opt țigle vecine; la finalul jocului, zonele neterminate se punctează după regulile standard.',
      'Jocul se termină când nu mai există țigle de tras, iar jucătorii numără punctele de pe pistă și de la țăranii de pe pajiști.',
    ],
    flowEn: [
      'When a road or city is completed, the player with the most meeples on it scores the points and those meeples return to the reserve.',
      'A completed cloister scores when all eight surrounding tiles are in place; at the end, unfinished features score according to the standard rules.',
      'The game ends when no tiles remain to be drawn, and players count their points from the track and from farmers in the fields.',
    ],
    scoringRo:
      'Drumurile complete valorează un punct pe țiglă, orașele complete două puncte pe țiglă (plus doi bonus pentru fiecare blazon), iar mănăstirile complete nouă puncte. La final se adaugă punctele pentru zonele neterminate și pentru țăranii care hrănesc orașe finalizate; câștigă totalul cel mai mare.',
    scoringEn:
      'Completed roads score one point per tile, completed cities two points per tile (plus two for each coat of arms), and completed cloisters nine points. At the end add points for unfinished features and for farmers supplying completed cities; the highest total wins.',
    tipsRo: [
      'Încearcă să închizi rapid orașele mici înainte ca adversarul să plaseze meepleși în ele.',
      'Ține un meeple liber pentru o mănăstire sau un drum pe care le poți finaliza sigur.',
      'Nu risipi toți meepleșii pe pajiști la începutul jocului: fermierii pot rămâne blocați până la final.',
    ],
    tipsEn: [
      'Try to close small cities quickly before your opponent puts meeples into them.',
      'Keep a meeple free for a cloister or road you can safely complete.',
      'Do not commit all your meeples to fields early: farmers can stay locked until the end of the game.',
    ],
    mistakesRo: [
      'Să plasezi o țiglă fără să respecți conexiunile de drumuri și orașe.',
      'Să uiți să recuperezi meepleșii din zonele finalizate.',
      'Să ignori țăranii și punctele lor de la finalul jocului.',
    ],
    mistakesEn: [
      'Placing a tile without matching road and city connections.',
      'Forgetting to take back meeples from completed features.',
      'Ignoring farmers and their endgame points.',
    ],
    variantsRo: [
      'Ediția poate fi combinată cu țiglele din Carcassonne de bază sau cu extensii compatibile, dacă folosiți regulile standard.',
      'Pentru copiii mici, jucați fără țărani și numărați doar orașele, drumurile și mănăstirile.',
    ],
    variantsEn: [
      'The edition can be combined with tiles from base Carcassonne or compatible expansions when using the standard rules.',
      'For younger children, play without farmers and count only cities, roads and cloisters.',
    ],
    youtubeId: 'yxM-cx6p4LE',
    youtubeTitle: 'Carcassonne für 2 & Carcassonne Big Box 2017 | Verlag: Hans im Glück',
    youtubeChannel: 'Mikes Gaming Net - Brettspiele',
  },
];

export const CARCASSONNE_DUEL_SEEDS: NewGameSeed[] = buildFamilySeeds(CARCASSONNE, CARCASSONNE_BRIEFS);

const SABOTEUR_BRIEFS: SeedBrief[] = [
  {
    slug: 'saboteur-duel',
    name: 'Saboteur: The Duel',
    aliases: ['saboteur duel', 'saboteur the duel'],
    kind: 'spin-off',
    year: 2014,
    players: { min: 1, max: 2 },
    playTime: { min: 30, max: 30 },
    age: 8,
    designer: 'Frédéric Moyersoen',
    publisher: 'AMIGO',
    complexity: 2,
    taglineRo: 'Singur sau în duel, sapă tunelul spre aur, repară-ți unealta și păzește-te de trolul lacom.',
    taglineEn: 'Solo or in a duel, dig toward the gold, repair your gear and watch out for the greedy troll.',
    descriptionRo:
      'Saboteur: The Duel este versiunea autonomă pentru unul sau doi jucători a jocului Saboteur. Cărțile de drum formează un labirint către șase cărți-țintă cu cantități variabile de aur, cărțile de acțiune îți blochează adversarul sau îți repară echipamentul, iar un trol lacom te costă aur pentru a-ți permite să avansezi.',
    descriptionEn:
      'Saboteur: The Duel is the standalone one-or-two-player version of Saboteur. Path cards build a maze toward six goal cards holding varying amounts of gold, action cards block your opponent or repair your gear, and a greedy troll charges gold before letting you advance.',
    ruleRo:
      'La fiecare tură joci o carte de drum sau de acțiune: cărțile de drum extind tunelul către una dintre cele șase ținte cu aur, iar cărțile de acțiune îl împiedică pe adversar sau îți repară echipamentul stricat.',
    ruleEn:
      'On each turn play a path or action card: path cards extend the tunnel toward one of the six gold goals, while action cards hinder your opponent or repair your broken equipment.',
    componentsRo: [
      '74 de cărți de drum și acțiune',
      '10 jetoane și 2 cartonașe de pitic',
      'Regulament',
    ],
    componentsEn: [
      '74 path and action cards',
      '10 tokens and 2 dwarf tiles',
      'Rulebook',
    ],
    setupRo: [
      'Pregătește pachetul de cărți, cartonașele de pitic și jetoanele; alege modul solo sau duel.',
      'Așază cele șase cărți-țintă cu aur la capătul tunelului și împarte cărțile conform regulamentului.',
    ],
    setupEn: [
      'Prepare the card deck, dwarf tiles and tokens; choose solo or duel mode.',
      'Place the six gold goal cards at the far end of the tunnel and deal cards according to the rulebook.',
    ],
    flowRo: [
      'Extinde tunelul cu cărți de drum și îndreaptă-l către țintele cu cea mai multă aur, ținând cont de conflictele cu adversarul în modul duel.',
      'Cărțile de acțiune pot strica echipamentul adversarului sau îți pot repara propriile unelte; trolul lacom reține o parte din aur când vrei să avansezi.',
      'În modul solo încerci să strângi cât mai mult aur, iar în duel câștigă jucătorul care adună mai mult aur decât celălalt la finalul jocului.',
    ],
    flowEn: [
      'Extend the tunnel with path cards and steer it toward the richest goals, while handling the conflicts with your opponent in duel mode.',
      'Action cards can break your opponent’s equipment or repair your own tools; the greedy troll takes a share of the gold whenever you try to advance.',
      'In solo mode you try to collect as much gold as possible, while in a duel the player with more gold at the end wins.',
    ],
    scoringRo:
      'Tot aurul colectat din țintele atinse se adună la scorul tău. În solo stabilești un record personal, iar în duel câștigă jucătorul cu mai mult aur decât adversarul; trolul îți scade din câștig atunci când trebuie plătit.',
    scoringEn:
      'All gold collected from reached goal cards adds to your score. In solo you chase a personal best, while in a duel the player with more gold than their opponent wins; the troll reduces your haul whenever he must be paid.',
    tipsRo: [
      'Nu deschide prea multe drumuri către țintele bogate înainte să ai cărțile de reparație necesare.',
      'În duel, blochează echipamentul adversarului exact când se apropie de o țintă valoroasă.',
      'Calculează dacă merită să plătești trolul sau să ocolești printr-un drum mai lung spre altă țintă.',
    ],
    tipsEn: [
      'Do not open too many paths toward rich goals before you have the repair cards you need.',
      'In a duel, break your opponent’s equipment right when they approach a valuable goal.',
      'Work out whether paying the troll is worth it or whether a longer detour to another goal is cheaper.',
    ],
    mistakesRo: [
      'Să joci cărți de drum fără să verifici dacă tunelul mai poate ajunge la o țintă cu aur.',
      'Să uiți să plătești trolul și să încerci să avansezi fără aurul necesar.',
      'Să ignori cărțile de acțiune care pot întoarce un duel în ultima tură.',
    ],
    mistakesEn: [
      'Playing path cards without checking whether the tunnel can still reach a gold goal.',
      'Forgetting to pay the troll and trying to advance without the required gold.',
      'Ignoring action cards that can turn a duel around on the last turn.',
    ],
    variantsRo: [
      'Modul solo transformă jocul într-o cursă pentru cel mai mare tezaur.',
      'Poți juca duelul cu un număr redus de ținte pentru o partidă mai scurtă.',
    ],
    variantsEn: [
      'Solo mode turns the game into a race for the biggest treasure.',
      'You can play the duel with fewer goal cards for a shorter game.',
    ],
    youtubeId: '7TYIGfccp04',
    youtubeTitle: 'How to play Saboteur The Duel?',
    youtubeChannel: 'Frederic Moyersoen',
  },
];

export const SABOTEUR_DUEL_SEEDS: NewGameSeed[] = buildFamilySeeds(SABOTEUR, SABOTEUR_BRIEFS);

const LIGRETTO_BRIEFS: SeedBrief[] = [
  {
    slug: 'ligretto-2',
    name: 'Ligretto 2',
    aliases: ['ligretto duo', 'ligretto two player', 'ligretto 2 jucatori'],
    kind: 'edition',
    year: 2004,
    players: { min: 2, max: 2 },
    playTime: { min: 10, max: 10 },
    age: 8,
    designer: 'Uncredited',
    publisher: 'Schmidt Spiele',
    complexity: 1,
    taglineRo: 'Ligretto în variantă oficială pentru doi jucători: cărți joker, pistă de punctaj și viteză maximă.',
    taglineEn: 'Ligretto in an official two-player edition: joker cards, a scoring track and maximum speed.',
    descriptionRo:
      'Ligretto 2 este versiunea oficială pentru doi jucători a jocului Ligretto de la Schmidt Spiele. Păstrează mecanica în care toți jucătorii așază cărți simultan, dar adaugă reguli speciale pentru doi jucători, cărți joker și o pistă de punctaj; poate fi combinat cu vechiul Ligretto Schmidt.',
    descriptionEn:
      'Ligretto 2 is the official two-player version of Schmidt Spiele’s Ligretto. It keeps the mechanic where everyone plays cards simultaneously, but adds special two-player rules, joker cards and a scoring track; it can be combined with the original Schmidt Ligretto.',
    ruleRo:
      'Fiecare jucător își pregătește teancul de start și rândul de cărți vizibile, apoi încearcă să scape de cărți plasându-le simultan pe teancurile comune, în ordinea 1–10; cărțile joker și pista de punctaj adaugă reguli speciale pentru doi jucători.',
    ruleEn:
      'Each player prepares their starting stack and row of visible cards, then races to empty their cards by placing them simultaneously on the shared piles in order from 1 to 10; joker cards and the scoring track add special two-player rules.',
    componentsRo: [
      'Cărți Ligretto pentru două seturi de culori și cărți joker',
      'Pistă de punctaj',
      'Regulament pentru versiunea de doi jucători',
    ],
    componentsEn: [
      'Ligretto cards for two colour sets and joker cards',
      'Scoring track',
      'Two-player rulebook',
    ],
    setupRo: [
      'Amestecă fiecare set de cărți și pregătește teancurile și rândurile de start conform regulamentului.',
      'Așază pista de punctaj între cei doi jucători și stabilește primul jucător.',
    ],
    setupEn: [
      'Shuffle each card set and prepare the starting stacks and rows according to the rulebook.',
      'Place the scoring track between the two players and decide who starts.',
    ],
    flowRo: [
      'Ambele persoane joacă simultan, fără ture: plasezi cărți pe teancurile comune sau pe propriul teanc dacă numărul se potrivește.',
      'Cărțile joker pot înlocui numerele necesare și pot debloca o secvență; regulile speciale pentru doi jucători decid cum se folosesc.',
      'Runda se termină când un jucător scapă de toate cărțile; se notează punctele pe pistă și se joacă runde până la atingerea pragului stabilit.',
    ],
    flowEn: [
      'Both players play simultaneously with no turns: place cards on the shared piles or your own stack whenever the number matches.',
      'Joker cards can stand in for needed numbers and unlock a sequence; the special two-player rules explain how they are used.',
      'The round ends when a player empties their cards; record points on the track and play rounds until the agreed target is reached.',
    ],
    scoringRo:
      'Se punctează fiecare rundă câștigată și cărțile rămase în mâna celorlalți jucători, conform regulilor Ligretto 2, iar scorul se notează pe pista dedicată. Jucătorul care atinge primul pragul de puncte stabilit câștigă.',
    scoringEn:
      'Each round won and the cards left in the other player’s hand are scored according to the Ligretto 2 rules, with points recorded on the dedicated track. The first player to reach the agreed target wins.',
    tipsRo: [
      'Nu bloca teancul propriu cu o carte de care nu ai nevoie imediat; păstrează-ți opțiunile pentru teancurile comune.',
      'Când apare un joker, decide rapid pe ce teanc îl folosești ca să nu pierzi ritmul.',
      'Urmărește ce numere lipsesc din teancurile comune ca să știi ce carte să cauți în mână.',
    ],
    tipsEn: [
      'Do not clog your own stack with a card you do not need immediately; keep options open for the shared piles.',
      'When a joker appears, decide quickly which pile to use it on so you do not lose momentum.',
      'Watch which numbers are missing from the shared piles so you know what to look for in your hand.',
    ],
    mistakesRo: [
      'Să aștepți rândul în loc să joci simultan: în Ligretto ritmul este totul.',
      'Să uiți că jokerul are reguli speciale și să îl tratezi ca pe o carte obișnuită.',
      'Să amesteci cărțile celor două seturi fără să respecți culorile jucătorilor.',
    ],
    mistakesEn: [
      'Waiting for a turn instead of playing simultaneously: in Ligretto, pace is everything.',
      'Forgetting that joker cards have special rules and treating them as ordinary cards.',
      'Mixing the two colour sets without keeping track of each player’s cards.',
    ],
    variantsRo: [
      'Poți combina setul Ligretto 2 cu un set Ligretto Schmidt original pentru mai mulți jucători.',
      'Stabiliți un prag de puncte mai mic pentru o partidă rapidă sau mai mare pentru un meci lung.',
    ],
    variantsEn: [
      'You can combine the Ligretto 2 set with an original Schmidt Ligretto set for more players.',
      'Agree on a lower point target for a quick game or a higher one for a longer match.',
    ],
    youtubeId: 'xVLdZc5iDU8',
    youtubeTitle: 'how to play LIGRETTO (official gameplay and rules) | SPIELREGELN TV',
    youtubeChannel: 'SPIELREGELN TV',
  },
];

export const LIGRETTO_DUEL_SEEDS: NewGameSeed[] = buildFamilySeeds(LIGRETTO, LIGRETTO_BRIEFS);

const EXPLODING_BRIEFS: SeedBrief[] = [
  {
    slug: 'exploding-kittens-2-player',
    name: 'Exploding Kittens: 2-Player Edition',
    aliases: ['exploding kittens 2 player', 'exploding kittens two player', 'exploding kittens 2 jucatori'],
    kind: 'edition',
    year: 2022,
    players: { min: 2, max: 2 },
    playTime: { min: 20, max: 20 },
    age: 7,
    designer: 'Matthew Inman & Elan Lee',
    publisher: 'Exploding Kittens',
    complexity: 1,
    taglineRo: 'Rulota rusească cu pisici, în variantă compactă pentru doi: trage cărți, evită pisica explozivă și contraatacă.',
    taglineEn: 'Kitty-powered Russian roulette in a compact two-player edition: draw cards, dodge the exploding kitten and hit back.',
    descriptionRo:
      'Exploding Kittens: 2-Player Edition este varianta compactă și ușor de transportat a jocului Exploding Kittens, făcută special pentru doi jucători. Tragi cărți până când apare o pisică explozivă; dacă nu o poți dezamorsa cu Defuse, explodezi și pierzi, așa că folosește cărțile de acțiune ca să-ți forțezi adversarul să tragă.',
    descriptionEn:
      'Exploding Kittens: 2-Player Edition is the compact, travel-friendly version of Exploding Kittens made specifically for two players. Draw cards until an exploding kitten appears; if you cannot defuse it you explode and lose, so use action cards to force your opponent to draw instead.',
    ruleRo:
      'La fiecare tură tragi o carte din teanc; dacă este Exploding Kitten și nu ai o carte Defuse, explodezi și pierzi. Cărțile de acțiune te lasă să sari peste tura ta, să vezi cărțile următoare, să amesteci teancul sau să forțezi adversarul să tragă în locul tău.',
    ruleEn:
      'On each turn draw a card from the deck; if it is an Exploding Kitten and you have no Defuse card, you explode and lose. Action cards let you skip your turn, peek at upcoming cards, shuffle the deck or force your opponent to draw instead.',
    componentsRo: [
      'Pachet compact de cărți Exploding Kittens pentru doi jucători',
      'Cărți Exploding Kitten, Defuse și acțiuni (Skip, Attack, See the Future etc.)',
      'Regulament',
    ],
    componentsEn: [
      'Compact Exploding Kittens card deck for two players',
      'Exploding Kitten, Defuse and action cards (Skip, Attack, See the Future, etc.)',
      'Rulebook',
    ],
    setupRo: [
      'Amestecă pachetul și împarte mâinile inițiale conform regulamentului.',
      'Pregătește cărțile Defuse și adaugă pisicile explozive în teanc conform numărului de jucători.',
    ],
    setupEn: [
      'Shuffle the deck and deal the starting hands as described in the rulebook.',
      'Prepare the Defuse cards and add the Exploding Kittens to the deck according to the player count.',
    ],
    flowRo: [
      'Tragi o carte, apoi poți juca oricâte cărți de acțiune dorești înainte de a încheia tura sau de a forța adversarul să tragă.',
      'Dacă tragi o pisică explozivă, folosește o carte Defuse (laser sau belly rub) ca să o dezamorsezi și să o replasezi în teanc; fără Defuse pierzi imediat.',
      'Continuă până când un jucător rămâne singurul care nu a explodat.',
    ],
    flowEn: [
      'Draw a card, then play any number of action cards before ending your turn or forcing your opponent to draw.',
      'If you draw an Exploding Kitten, use a Defuse card (laser or belly rub) to disarm it and put it back in the deck; without a Defuse you lose immediately.',
      'Continue until one player remains who has not exploded.',
    ],
    scoringRo:
      'Nu există puncte: câștigă ultimul jucător care nu a explodat. Dacă tragi o pisică explozivă fără carte Defuse, pierzi, iar adversarul tău câștigă partida.',
    scoringEn:
      'There are no points: the last player who has not exploded wins. If you draw an Exploding Kitten without a Defuse card, you lose and your opponent wins.',
    tipsRo: [
      'Păstrează o carte Defuse pentru momentele în care teancul devine periculos.',
      'Cărțile de tip Attack sau Skip sunt excelente când adversarul are puține cărți în mână.',
      'Nu arunca toate cărțile de acțiune într-o singură tură: s-ar putea să ai nevoie de ele imediat după.',
    ],
    tipsEn: [
      'Keep a Defuse card for when the deck gets dangerous.',
      'Attack and Skip cards are excellent when your opponent has few cards in hand.',
      'Do not dump all your action cards in one turn: you may need them right afterwards.',
    ],
    mistakesRo: [
      'Să uiți să folosești Defuse înainte de a trage din nou și să explodezi.',
      'Să joci See the Future fără să ții minte ce carte urmează.',
      'Să presupui că pisica explozivă a fost deja eliminată din teanc.',
    ],
    mistakesEn: [
      'Forgetting to use Defuse before drawing again and exploding.',
      'Playing See the Future without remembering which card comes next.',
      'Assuming the Exploding Kitten has already been removed from the deck.',
    ],
    variantsRo: [
      'Poate fi combinat cu ediția originală Exploding Kittens pentru mai mulți jucători sau mai multe cărți.',
      'Pentru o partidă mai blândă, folosiți mai multe cărți Defuse sau mai puține pisici explozive.',
    ],
    variantsEn: [
      'It can be combined with the original Exploding Kittens edition for more players or more cards.',
      'For a gentler game, use extra Defuse cards or fewer Exploding Kittens.',
    ],
    youtubeId: 'x1sTcp5RTbo',
    youtubeTitle: "How To Play Exploding Kittens *2 Player Edition*",
    youtubeChannel: "Bower's Game Corner",
  },
  {
    slug: 'exploding-kittens-duels',
    name: 'Exploding Kittens: Duels',
    aliases: ['exploding kittens duels', 'exploding kittens duel'],
    kind: 'spin-off',
    year: 2024,
    players: { min: 2, max: 2 },
    playTime: { min: 10, max: 10 },
    age: 7,
    designer: 'Matthew Inman, Elan Lee & Shane Small',
    publisher: 'Exploding Kittens',
    complexity: 1,
    taglineRo: 'Dueluri fulger de zece minute: dezamorsează pisicile explozive, păcălește-ți rivalul și urcă în Battle Brackets.',
    taglineEn: 'Ten-minute lightning duels: defuse exploding kittens, outsmart your rival and climb the Battle Brackets.',
    descriptionRo:
      'Exploding Kittens: Duels este varianta rapidă pentru doi jucători a jocului Exploding Kittens, cu partide de aproximativ zece minute. Include douăzeci de Battle Brackets și un mod de turneu pentru până la opt prieteni, astfel încât poți transforma o seară întreagă într-o competiție eliminatorie.',
    descriptionEn:
      'Exploding Kittens: Duels is the fast two-player version of Exploding Kittens, with games lasting around ten minutes. It includes twenty Battle Brackets and a tournament mode for up to eight friends, so you can turn an evening into an elimination competition.',
    ruleRo:
      'Tragi cărți până când apare o pisică explozivă; dacă nu o poți dezamorsa cu o carte Defuse (laser sau belly rub), explodezi și pierzi. Cărțile de acțiune te lasă să sari peste tura ta, să privești în secret o carte înainte de a trage sau să forțezi celălalt jucător să tragă în locul tău.',
    ruleEn:
      'Draw cards until an Exploding Kitten appears; if you cannot defuse it with a Defuse card (laser or belly rub), you explode and lose. Action cards let you skip your turn, secretly peek at a card before drawing or force the other player to draw instead.',
    componentsRo: [
      'Pachet de cărți Exploding Kittens: Duels pentru doi jucători',
      '20 de Battle Brackets pentru turnee eliminatorii',
      'Regulament',
    ],
    componentsEn: [
      'Exploding Kittens: Duels card deck for two players',
      '20 Battle Brackets for elimination tournaments',
      'Rulebook',
    ],
    setupRo: [
      'Amestecă pachetul și împarte mâinile inițiale conform regulamentului.',
      'Pregătește cărțile Defuse și pisicile explozive; dacă organizezi un turneu, alege și pregătește Battle Brackets-ul.',
    ],
    setupEn: [
      'Shuffle the deck and deal the starting hands according to the rulebook.',
      'Prepare the Defuse cards and Exploding Kittens; if you are running a tournament, choose and prepare the Battle Bracket.',
    ],
    flowRo: [
      'La fiecare tură tragi o carte și poți juca apoi cărți de acțiune pentru a-ți proteja mâna sau a-ți sabota adversarul.',
      'O pisică explozivă poate fi dezamorsată doar cu Defuse; dacă nu ai una, explodezi și duelul se încheie.',
      'În modul turneu, câștigătorii avansează în Battle Bracket până când rămâne un singur campion dintre cei până la opt jucători.',
    ],
    flowEn: [
      'On each turn draw a card, then play action cards to protect your hand or sabotage your opponent.',
      'An Exploding Kitten can only be defused with a Defuse card; if you have none, you explode and the duel ends.',
      'In tournament mode, winners advance through the Battle Bracket until one champion remains among up to eight players.',
    ],
    scoringRo:
      'Fiecare duel se câștigă de ultimul jucător care nu a explodat. În turneu, câștigătorii avansează în Battle Bracket, iar campionul este cel care câștigă toate duelurile până la final.',
    scoringEn:
      'Each duel is won by the last player who has not exploded. In a tournament, winners advance through the Battle Bracket and the champion is the player who wins every duel until the final.',
    tipsRo: [
      'Ține cont de câte cărți au rămas în teanc: cu cât teancul e mai mic, cu atât riscul crește.',
      'Folosește cărțile de tip See the Future înainte de a forța adversarul să tragă.',
      'Într-un turneu, economisește-ți cărțile puternice pentru rundele eliminatorii.',
    ],
    tipsEn: [
      'Keep count of how many cards remain in the deck: the smaller it gets, the greater the risk.',
      'Use See the Future cards before forcing your opponent to draw.',
      'In a tournament, save your strongest cards for the elimination rounds.',
    ],
    mistakesRo: [
      'Să joci prea multe cărți de acțiune și să rămâi fără apărare când apare pisica explozivă.',
      'Să uiți că un Defuse trebuie folosit imediat ce tragi pisica explozivă.',
      'Să neglijezi Battle Bracket-ul și să pierzi urma câștigătorilor în turneu.',
    ],
    mistakesEn: [
      'Playing too many action cards and leaving yourself defenceless when the Exploding Kitten appears.',
      'Forgetting that a Defuse must be used immediately after drawing the Exploding Kitten.',
      'Losing track of the Battle Bracket during a tournament.',
    ],
    variantsRo: [
      'Modul turneu funcționează cu până la opt jucători folosind Battle Brackets-urile incluse.',
      'Puteți juca și dueluri simple, fără bracket, pentru partide foarte scurte.',
    ],
    variantsEn: [
      'Tournament mode supports up to eight players using the included Battle Brackets.',
      'You can also play simple duels without a bracket for very short games.',
    ],
    youtubeId: 'rcVpTb-iPoQ',
    youtubeTitle: 'Exploding Kittens - How to Play',
    youtubeChannel: 'Exploding Kittens',
  },
];

export const EXPLODING_KITTENS_DUEL_SEEDS: NewGameSeed[] = buildFamilySeeds(EXPLODING, EXPLODING_BRIEFS);

const BANG_BRIEFS: SeedBrief[] = [
  {
    slug: 'bang-duel-renegades',
    name: 'BANG! The Duel: Renegades',
    aliases: ['bang the duel renegades', 'bang duel renegades', 'bang renegades'],
    kind: 'expansion',
    requires: 'BANG! The Duel',
    year: 2019,
    players: { min: 2, max: 3 },
    playTime: { min: 30, max: 30 },
    age: 8,
    designer: 'Emiliano Sciarra',
    publisher: 'dV Giochi',
    complexity: 2,
    taglineRo: 'Patru moduri noi pentru duelul western: echipe, întăriri, resurse și o confruntare în trei în stil mexican.',
    taglineEn: 'Four new modes for the western duel: teams, reinforcements, resources and a three-player Mexican standoff.',
    descriptionRo:
      'BANG! The Duel: Renegades extinde duelul BANG! cu patru moduri noi de joc — trei pentru doi jucători (două moduri „The Third Group” și „Reinforcements”) și unul pentru trei jucători („Mexican Standout”). Adaugă un pachet de cărți Resource cu margine verde, un tip special de echipament, pentru partide mai variate și mai tactice.',
    descriptionEn:
      'BANG! The Duel: Renegades expands BANG! The Duel with four new play modes — three for two players (two “The Third Group” modes and “Reinforcements”) and one for three players (“Mexican Standout”). It adds a deck of green-bordered Resource cards, a special kind of equipment, for more varied and tactical games.',
    ruleRo:
      'Extensia adaugă patru moduri de joc și cărți Resource cu margine verde; acestea se așază pe personajul din spatele tău sau pe personajul activ al adversarului ca orice echipament, dar pot fi folosite abia începând cu tura următoare celei în care au intrat în joc.',
    ruleEn:
      'The expansion adds four play modes and green-bordered Resource cards; they are placed on your rearguard character or your opponent’s active character like any equipment, but can only be used starting from the turn after they entered play.',
    componentsRo: [
      'Pachet de cărți Resource cu margine verde',
      'Cărți și componente pentru cele patru moduri de joc',
      'Regulamentul extensiei',
    ],
    componentsEn: [
      'Deck of green-bordered Resource cards',
      'Cards and components for the four play modes',
      'Expansion rulebook',
    ],
    setupRo: [
      'Pregătește jocul de bază BANG! The Duel conform regulamentului acestuia.',
      'Alege unul dintre cele patru moduri și adaugă cărțile Resource și componentele necesare conform fișei extensiei.',
    ],
    setupEn: [
      'Set up the BANG! The Duel base game according to its rulebook.',
      'Choose one of the four modes and add the Resource cards and required components as described on the expansion sheet.',
    ],
    flowRo: [
      'Cărțile Resource se joacă pe personajul din spatele tău sau pe personajul activ al adversarului, ca echipament special, și devin utilizabile din tura următoare.',
      'Fiecare mod schimbă modul în care se formează echipele sau se câștigă jocul: The Third Group aduce un al treilea grup, Reinforcements întărește apărarea, iar Mexican Standout extinde duelul la trei jucători.',
      'La finalul fiecărui mod se aplică condițiile de victorie menționate în regulamentul extensiei.',
    ],
    flowEn: [
      'Resource cards are played on your rearguard character or your opponent’s active character as special equipment, and become usable from the next turn.',
      'Each mode changes how teams or victory work: The Third Group adds a third group, Reinforcements bolsters defence, and Mexican Standout opens the duel to three players.',
      'At the end of each mode apply the victory conditions listed in the expansion rulebook.',
    ],
    scoringRo:
      'Fiecare dintre cele patru moduri are propria condiție de victorie, detaliată în regulamentul extensiei; câștigă jucătorul sau echipa care o îndeplinește prima.',
    scoringEn:
      'Each of the four modes has its own victory condition detailed in the expansion rulebook; the player or team that fulfils it first wins.',
    tipsRo: [
      'Citește bine modul ales înainte de a așeza cărțile Resource: fiecare mod le folosește diferit.',
      'Nu uita că o carte Resource intrată în joc abia poate fi folosită din tura următoare.',
      'În modurile cu echipe, discută dinainte cu partenerul cine controlează personajele active.',
    ],
    tipsEn: [
      'Read the chosen mode carefully before placing Resource cards: each mode uses them differently.',
      'Remember that a Resource card just put into play cannot be used until the following turn.',
      'In team modes, agree with your partner beforehand on who controls the active characters.',
    ],
    mistakesRo: [
      'Să folosești o carte Resource în aceeași tură în care ai jucat-o.',
      'Să amesteci regulile modurilor sau să aplici condiția de victorie a jocului de bază în locul celei din extensie.',
      'Să uiți să pregătești cărțile Resource specifice modului ales.',
    ],
    mistakesEn: [
      'Using a Resource card in the same turn you played it.',
      'Mixing up the mode rules or applying the base game’s victory condition instead of the expansion one.',
      'Forgetting to prepare the Resource cards specific to the chosen mode.',
    ],
    variantsRo: [
      'Cele patru moduri: The Third Group (două variante pentru 2 jucători), Reinforcements (2 jucători) și Mexican Standout (3 jucători).',
      'Poți juca și duelul de bază BANG! The Duel folosind doar cărțile Resource ca echipament suplimentar, dacă ambii jucători sunt de acord.',
    ],
    variantsEn: [
      'The four modes: The Third Group (two two-player variants), Reinforcements (2 players) and Mexican Standout (3 players).',
      'You can also play the base BANG! The Duel using only the Resource cards as extra equipment if both players agree.',
    ],
    noteRo:
      'Extensie pentru BANG! The Duel: adaugă patru moduri noi și cărți Resource; necesită jocul de bază.',
    noteEn:
      'Expansion for BANG! The Duel: adds four new modes and Resource cards; requires the base game.',
    youtubeId: 'jeci-AT59R0',
    youtubeTitle: 'Bang! The Duel and Bang! The Duel: Renegades - Unboxings and First Looks',
    youtubeChannel: 'The Gaming Gang',
  },
];

export const BANG_DUEL_SEEDS: NewGameSeed[] = buildFamilySeeds(BANG, BANG_BRIEFS);

export const DUEL_SEEDS: NewGameSeed[] = [
  ...WONDERS_DUEL_SEEDS,
  ...AZUL_DUEL_SEEDS,
  ...SPLENDOR_DUEL_SEEDS,
  ...CODENAMES_DUET_SEEDS,
  ...EVERDELL_DUO_SEEDS,
  ...CARCASSONNE_DUEL_SEEDS,
  ...SABOTEUR_DUEL_SEEDS,
  ...LIGRETTO_DUEL_SEEDS,
  ...EXPLODING_KITTENS_DUEL_SEEDS,
  ...BANG_DUEL_SEEDS,
];
