import type { NewGameSeed } from '../game-seed';
import { buildFamilySeeds, type FamilyConfig, type SeedBrief } from './compact-seed';

const CONFIG: FamilyConfig = {
  artKey: 'board',
  palette: { bg: '#1f5c63', accent: '#e3a33b', ink: '#102b2e', soft: '#f7efdf' },
  youtube: {
    id: '00YbrFbhqow',
    title: 'Istanbul - How To Play',
    channel: 'Watch It Played',
  },
  defaultPlayers: { min: 2, max: 5 },
  defaultPlayTime: { min: 40, max: 80 },
  defaultAge: 10,
  designer: 'Rüdiger Dorn',
  publisher: 'Pegasus Spiele',
  complexity: 3,
  categoriesRo: ['Strategie', 'Plasare de țigle', 'Cursă', 'Negustori', 'Familie'],
  categoriesEn: ['Strategy', 'Tile Placement', 'Race', 'Merchant', 'Family'],
  descriptionRo:
    'Istanbul este un joc de strategie și plasare de țigle în care negustorii își croiesc drum prin bazarul orașului pentru a aduna mărfuri, a recruta asistenți și a cumpăra rubine. Fiecare mutare contează: alegi pe ce loc să te oprești, cât de mult încarci caruciorul și când investești în avantaje care te apropie de victorie.',
  descriptionEn:
    'Istanbul is a strategy and tile-placement game in which merchants carve their route through the city bazaar to gather goods, recruit assistants and buy rubies. Every move matters: you choose where to stop, how much to load into your wheelbarrow and when to invest in advantages that bring you closer to victory.',
  ruleRo:
    'La fiecare tură îți muți negustorul cu unul sau două locuri pe rețeaua de țigle, poți lăsa un asistent în urmă pentru a sări ulterior la el, apoi execută acțiunea locului unde ajungi.',
  ruleEn:
    'On each turn move your merchant one or two spaces along the tile network, optionally leave an assistant behind to jump back to later, then perform the action of the place you land on.',
  componentsRo: [
    '16 țigle de locuri numerotate, 2 țigle de start și 16 țigle de moschee',
    '5 caruciore de negustor, pioni de negustor și asistenți, jetoane de mărfuri și monede lira',
    '32 de rubine, 26 de cărți bonus, 12 jetoane de cerere, 2 zaruri și regulament',
  ],
  componentsEn: [
    '16 numbered place tiles, 2 starting tiles and 16 mosque tiles',
    '5 merchant wheelbarrows, merchant and assistant pawns, goods tokens and lira coins',
    '32 rubies, 26 bonus cards, 12 demand tiles, 2 dice and the rulebook',
  ],
  flowRo: [
    'Mută-ți negustorul cu 1 sau 2 locuri adiacente; dacă părăsești un loc poți lăsa acolo un asistent, iar mai târziu poți folosi un asistent pentru a te deplasa direct la el.',
    'Execută acțiunea locului pe care te oprești: încarcă mărfuri, vinde-le la piață, mărește capacitatea caruciorului, ia un jeton de moschee ori cumpără rubine.',
    'Dacă ajungi pe un loc ocupat de alt negustor, plătește-i acestuia taxa cerută, apoi continuă cu efectul locului.',
    'La sfârșitul turei păstrează doar resursele permise; când un jucător atinge pragul de rubine, se încheie runda curentă și se face evaluarea finală.',
  ],
  flowEn: [
    'Move your merchant 1 or 2 adjacent spaces; when leaving a place you may leave an assistant there, and later use an assistant to move directly to that place.',
    'Perform the action of the place where you stop: load goods, sell them at the market, enlarge your wheelbarrow, take a mosque tile or buy rubies.',
    'If you land on a place occupied by another merchant, pay that player the required fee before resolving the place action.',
    'At the end of your turn keep only the allowed resources; when a player reaches the ruby target, finish the current round and score the game.',
  ],
  scoringRo:
    'Câștigă jucătorul care adună cele mai multe rubine după runda finală. În jocul de bază, primul care ajunge la 5 rubine declanșează finalul (6 la 2 jucători și 6 când se folosește o extensie); la egalitate contează lira rămasă, apoi mărfurile din carucior și cărțile bonus.',
  scoringEn:
    'The player with the most rubies after the final round wins. In the base game, the first player to reach 5 rubies triggers the end (6 with 2 players and 6 when using an expansion); ties are broken by remaining lira, then goods in the wheelbarrow and bonus cards.',
  tipsRo: [
    'Folosește asistenții ca puncte de întoarcere: un asistent bine plasat îți economisește o mutare între două locuri complementare.',
    'Nu încărca caruciorul fără plan: mărfurile care nu pot fi vândute rapid blochează capacitatea și îți încetinesc ritmul.',
    'Urmărește ce rubine sunt aproape de a fi cumpărate de adversari și grăbește-te să închizi runda de joc în avantajul tău.',
  ],
  tipsEn: [
    'Use assistants as return points: a well-placed assistant saves a move between two complementary places.',
    'Do not load the wheelbarrow without a plan: goods you cannot sell quickly block capacity and slow you down.',
    'Watch which rubies opponents are close to buying and hurry to close the final round on your terms.',
  ],
  mistakesRo: [
    'Să uiți că negustorul se mișcă doar pe rețeaua de locuri și că nu poți trece prin locuri neocupate fără a respecta traseul.',
    'Să cheltuiești toată lira pe licitații sau pe asistenți fără să-ți păstrezi resursele pentru următoarea achiziție importantă.',
    'Să crezi că atingerea pragului de rubine încheie imediat jocul: runda curentă se termină, iar ceilalți jucători mai pot recupera diferența.',
  ],
  mistakesEn: [
    'Forgetting that the merchant moves along the place network and must follow a valid route.',
    'Spending all your lira on assistants or auctions without keeping resources for the next important purchase.',
    'Thinking that reaching the ruby target ends the game immediately: the current round is completed and rivals can still catch up.',
  ],
  variantsRo: [
    'Poți combina extensiile Mocha & Baksheesh și Letters & Seals, cu pragul de 6 rubine și bazarul extins.',
    'Varianta Great Bazaar din Letters & Seals adaugă Catacombele și un aranjament alternativ al locurilor.',
    'Pentru partide mai scurte se poate reduce numărul de rubine necesar, de comun acord înainte de start.',
  ],
  variantsEn: [
    'You can combine Mocha & Baksheesh and Letters & Seals, using the 6-ruby target and the expanded bazaar.',
    'The Great Bazaar variant from Letters & Seals adds the Catacombs and an alternative place layout.',
    'For shorter games, players may agree to lower the ruby target before starting.',
  ],
  expansionNoteRo:
    'Extensie pentru Istanbul: necesită jocul de bază {base} și se poate combina cu celelalte extensii conform regulilor lor.',
  expansionNoteEn:
    'An Istanbul expansion: requires the base game {base} and can be combined with the other expansions according to their rules.',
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

export const ISTANBUL_SEEDS: NewGameSeed[] = buildFamilySeeds(CONFIG, [
  B(
    'istanbul',
    'Istanbul',
    'Străbate bazarul cu negustorul tău, adună mărfuri și asistenți și fii primul care adună rubinele pentru victorie.',
    'Travel the bazaar with your merchant, gather goods and assistants, and be first to collect the rubies needed to win.',
    {
      year: 2014,
      aliases: ['Istambul', 'Istanbul board game', 'Istanbul joc de societate', 'Istanbul bazaar game'],
      ruleRo:
        'Mută negustorul 1–2 locuri pe rețea, execută acțiunea locului și adună rubine; primul care atinge 5 rubine (6 la 2 jucători sau cu extensii) declanșează runda finală.',
      ruleEn:
        'Move your merchant 1–2 places across the network, resolve the place action and collect rubies; the first to reach 5 rubies (6 with 2 players or with expansions) triggers the final round.',
    },
  ),
  B(
    'istanbul-mocha-baksheesh',
    'Istanbul: Mocha & Baksheesh',
    'Cafeaua schimbă bazarul: locuri noi, taverne, cărți de breaslă și bariere pentru o cursă și mai aprigă după rubine.',
    'Coffee changes the bazaar: new places, taverns, guild cards and barriers for an even sharper race for rubies.',
    {
      kind: 'expansion',
      requires: 'Istanbul',
      year: 2015,
      aliases: ['Mocha & Baksheesh', 'Istanbul: Mocha si Baksheesh', 'Istambul Mocha Baksheesh', 'Istanbul Mocha'],
      componentsRo: [
        '6 țigle de locuri noi și revizuite, care extind bazarul la 20 de locuri',
        '8 țigle de tavernă, 20 de cărți de breaslă și 18 cărți bonus',
        '30 de pungi de cafea, 1 țiglă de bacșiș, 1 barieră, 5 rubine și fișa de reguli',
      ],
      componentsEn: [
        '6 new and revised place tiles that expand the bazaar to 20 places',
        '8 tavern tiles, 20 guild cards and 18 bonus cards',
        '30 bags of coffee, 1 baksheesh tile, 1 barrier, 5 rubies and the rules sheet',
      ],
      ruleRo:
        'Extensia adaugă cafeaua, tavernele, cărțile de breaslă și barierele și urcă pragul de victorie la 6 rubine indiferent de numărul de jucători.',
      ruleEn:
        'The expansion adds coffee, taverns, guild cards and barriers and raises the victory target to 6 rubies regardless of player count.',
      flowRo: [
        'Așază cele 20 de locuri și pune cafeaua, tavernele, bariera și cărțile de breaslă la îndemâna tuturor.',
        'Mută negustorul ca de obicei, apoi folosește acțiunea locului: poți livra cafea, cumpăra un card de breaslă sau interacționa cu o tavernă.',
        'Bariera și țigla de bacșiș modifică accesul și costurile pe anumite rute; planifică-ți traseul în jurul lor.',
        'Primul jucător care ajunge la 6 rubine declanșează finalul rundei, după care se face evaluarea standard.',
      ],
      flowEn: [
        'Lay out the 20 places and keep coffee, taverns, the barrier and guild cards within reach.',
        'Move your merchant as usual, then use the place action: you can deliver coffee, buy a guild card or interact with a tavern.',
        'The barrier and baksheesh tile change access and costs along certain routes; plan your path around them.',
        'The first player to reach 6 rubies triggers the end of the round, followed by standard scoring.',
      ],
    },
  ),
  B(
    'istanbul-letters-seals',
    'Istanbul: Letters & Seals',
    'Scrisori, sigilii, chioșcuri și însoțitori transformă bazarul într-o rețea de alianțe și livrări rapide.',
    'Letters, seals, kiosks and companions turn the bazaar into a network of alliances and fast deliveries.',
    {
      kind: 'expansion',
      requires: 'Istanbul',
      year: 2016,
      aliases: ['Letters & Seals', 'Istanbul: Letters and Seals', 'Istambul Letters Seals', 'Istanbul Scrisori si Sigilii'],
      componentsRo: [
        '5 țigle de locuri noi (21–25), inclusiv Catedrala și Catacombele',
        'Scrisori, sigilii, țigle de chioșc și cinci însoțitori',
        'Cărți bonus și fișa de reguli pentru combinarea cu jocul de bază',
      ],
      componentsEn: [
        '5 new place tiles (21–25), including the Cathedral and Catacombs',
        'Letters, seals, kiosk tiles and five companions',
        'Bonus cards and a rules sheet for combining with the base game',
      ],
      ruleRo:
        'Extensia aduce scrisori, sigilii, chioșcuri și însoțitori, extinde bazarul la 24 de locuri (25 în varianta Great Bazaar) și încheie jocul la 6 rubine.',
      ruleEn:
        'The expansion brings letters, seals, kiosks and companions, expands the bazaar to 24 places (25 in the Great Bazaar variant) and ends the game at 6 rubies.',
      flowRo: [
        'Adaugă locurile 21–24 la bazar; Catacombele 25 se folosesc doar în varianta Great Bazaar.',
        'Folosește scrisorile și sigiliile pentru a obține rubine, mutări suplimentare sau alte avantaje, respectând regulile fiecărui loc.',
        'Însoțitorii și chioșcurile îți permit să îți adaptezi traseul și să controlezi mai bine livrările.',
        'Primul jucător care ajunge la 6 rubine declanșează finalul rundei și evaluarea.',
      ],
      flowEn: [
        'Add places 21–24 to the bazaar; the Catacombs 25 are used only in the Great Bazaar variant.',
        'Use letters and seals to gain rubies, extra moves or other advantages, following each place’s rules.',
        'Companions and kiosks let you adapt your route and control deliveries more effectively.',
        'The first player to reach 6 rubies triggers the end of the round and final scoring.',
      ],
    },
  ),
  B(
    'istanbul-caravan-leader',
    'Istanbul: Caravan Leader Mini Expansion',
    'Mini-extensia promoțională cu cămila neagră aduce rolul de Caravan Leader, care poate schimba mâinile pe parcursul jocului.',
    'The promotional mini expansion with the black camel introduces the Caravan Leader role, which can change hands during the game.',
    {
      kind: 'promo',
      requires: 'Istanbul',
      year: 2016,
      playTime: { min: 40, max: 80 },
      aliases: ['Caravan Leader', 'Istanbul: Caravan Leader', 'Istambul Caravan Leader'],
      componentsRo: [
        'O cămilă neagră (sau țiglă) care marchează rolul de Caravan Leader',
        'Fișa de reguli a mini-extensiei',
      ],
      componentsEn: [
        'A black camel (or tile) marking the Caravan Leader role',
        'The mini-expansion rules sheet',
      ],
      ruleRo:
        'Cămila neagră pornește la Caravanserai fără stăpân; la sfârșitul turei în care execuți acțiunea de acolo o iei și devii Caravan Leader, iar rolul poate trece la alt jucător mai târziu.',
      ruleEn:
        'The black camel starts at the Caravanserai without an owner; at the end of the turn in which you perform that action, take it and become the Caravan Leader, and the role can pass to another player later.',
      flowRo: [
        'Pune cămila neagră la Caravanserai înainte de începerea jocului.',
        'Când folosești acțiunea Caravanseraiului, ia cămila la sfârșitul turei și așaz-o în fața ta: ești noul Caravan Leader.',
        'Dacă alt jucător folosește ulterior aceeași acțiune, cămila trece la el și rolul se schimbă.',
        'Continuă jocul conform regulilor de bază sau ale extensiilor active.',
      ],
      flowEn: [
        'Place the black camel at the Caravanserai before the game begins.',
        'When you use the Caravanserai action, take the camel at the end of your turn and place it in front of you: you are the new Caravan Leader.',
        'If another player later uses that action, the camel passes to them and the role changes hands.',
        'Continue playing according to the base game or the active expansion rules.',
      ],
      noteRo: 'Mini-extensie promoțională inclusă în Istanbul: Big Box; poate fi adăugată și la jocul de bază sau la celelalte extensii.',
      noteEn: 'Promotional mini expansion included in Istanbul: Big Box; it can also be added to the base game or the other expansions.',
    },
  ),
  B(
    'istanbul-big-box',
    'Istanbul: Big Box',
    'Cutia mare reunește jocul de bază, ambele extensii majore și mini-extensia Caravan Leader într-o singură ediție de colecție.',
    'The big box gathers the base game, both major expansions and the Caravan Leader mini expansion in one collector’s edition.',
    {
      kind: 'edition',
      year: 2018,
      playTime: { min: 40, max: 90 },
      aliases: ['Istanbul Big Box', 'Istambul Big Box', 'Istanbul Big Box 2018'],
      componentsRo: [
        'Jocul de bază Istanbul cu locuri, caruciore, mărfuri, lira și rubine',
        'Extensiile Mocha & Baksheesh și Letters & Seals',
        'Mini-extensia Caravan Leader și varianta Great Bazaar cu 25 de locuri',
        'Toate componentele pentru 2–5 jucători într-o cutie de colecție',
      ],
      componentsEn: [
        'The Istanbul base game with places, wheelbarrows, goods, lira and rubies',
        'The Mocha & Baksheesh and Letters & Seals expansions',
        'The Caravan Leader mini expansion and the Great Bazaar variant with 25 places',
        'All components for 2–5 players in one collector’s box',
      ],
      ruleRo:
        'Poți juca doar jocul de bază, oricare extensie sau combinații ale acestora; când folosești extensii, pragul de victorie este 6 rubine, iar bazarul poate avea 20 sau 25 de locuri.',
      ruleEn:
        'You can play just the base game, either expansion or any combination; when using expansions, the victory target is 6 rubies and the bazaar can have 20 or 25 places.',
      flowRo: [
        'Alege configurația: joc de bază, Mocha & Baksheesh, Letters & Seals sau ambele extensii împreună.',
        'Pregătește bazarul cu numărul corespunzător de locuri și adaugă modulele alese (cafea, taverne, scrisori, sigilii, însoțitori).',
        'Joacă după regulile modulului activ, urmărind să fie primul care atinge 6 rubine când există extensii.',
        'Încheie runda după declanșarea finalului și compară rubinele, lira, mărfurile rămase și cărțile bonus.',
      ],
      flowEn: [
        'Choose the configuration: base game, Mocha & Baksheesh, Letters & Seals or both expansions together.',
        'Set up the bazaar with the matching number of places and add the selected modules (coffee, taverns, letters, seals, companions).',
        'Play by the active module rules, aiming to be first to reach 6 rubies when expansions are in play.',
        'Finish the round after the end is triggered and compare rubies, lira, remaining goods and bonus cards.',
      ],
      noteRo: 'Compilație din 2018: include jocul de bază, Mocha & Baksheesh, Letters & Seals și Caravan Leader; componentele pot fi folosite separat sau combinate.',
      noteEn: '2018 compilation: includes the base game, Mocha & Baksheesh, Letters & Seals and Caravan Leader; components can be used separately or combined.',
    },
  ),
]);
