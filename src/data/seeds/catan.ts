import type { NewGameSeed } from '../game-seed';
import { buildFamilySeeds, type FamilyConfig, type SeedBrief } from './compact-seed';

const CONFIG: FamilyConfig = {
  artKey: 'board',
  palette: { bg: '#2f6f8f', accent: '#d98f3d', ink: '#1b2a26', soft: '#f4ecd8' },
  youtube: {
    id: 'oiQ6SgBzfqY',
    title: 'Catan - How To Play',
    channel: 'Watch It Played',
  },
  defaultPlayers: { min: 3, max: 4 },
  defaultPlayTime: { min: 60, max: 120 },
  defaultAge: 10,
  designer: 'Klaus Teuber',
  publisher: 'Kosmos / Catan Studio',
  complexity: 3,
  categoriesRo: ['Strategie', 'Negociere', 'Gestionarea resurselor', 'Familie'],
  categoriesEn: ['Strategy', 'Negotiation', 'Resource Management', 'Family'],
  descriptionRo:
    'Universul Catan se învârte în jurul construirii de drumuri, așezări și orașe pe o insulă din hexagoane, al producției de resurse decisive de zaruri și al negocierii directe dintre jucători.',
  descriptionEn:
    'The world of Catan revolves around building roads, settlements and cities on a hex island, producing resources with dice and negotiating directly with other players.',
  ruleRo:
    'La fiecare tură arunci zarurile pentru producție, apoi poți schimba resurse și construi sau cumpăra cărți de dezvoltare; primul jucător care ajunge la pragul de puncte de victorie al scenariului câștigă.',
  ruleEn:
    'On each turn roll for production, then trade resources and build or buy development cards; the first player to reach the scenario’s victory-point target wins.',
  componentsRo: [
    'Hexagoane de teren, jetoane numerotate și cadru marin cu porturi',
    'Cărți de resurse, cărți de dezvoltare și piese de lemn pentru drumuri, așezări și orașe',
  ],
  componentsEn: [
    'Terrain hexes, number tokens and a sea frame with harbours',
    'Resource cards, development cards and wooden roads, settlements and cities',
  ],
  flowRo: [
    'Aruncă zarurile: fiecare hexagon cu numărul ieșit produce resurse pentru jucătorii prezenți acolo.',
    'Negociază resurse cu ceilalți jucători sau cu banca, apoi construiește drumuri, așezări, orașe ori cumpără cărți de dezvoltare.',
    'Mută hoțul când apare 7, rezolvă efectele cărților și verifică dacă ai atins pragul de victorie.',
  ],
  flowEn: [
    'Roll the dice: each hex showing the rolled number produces resources for the players present there.',
    'Trade resources with other players or the bank, then build roads, settlements, cities or buy development cards.',
    'Move the robber when a 7 is rolled, resolve card effects and check whether you reached the victory target.',
  ],
  scoringRo: 'Așezările valorează 1 punct, orașele 2 puncte, iar cărțile de puncte de victorie și bonusurile de Drumul cel mai lung ori Armata cea mai mare adaugă puncte suplimentare.',
  scoringEn: 'Settlements are worth 1 point, cities 2 points, while victory-point cards and Longest Road or Largest Army bonuses add further points.',
  tipsRo: [
    'Alege pozițiile inițiale lângă combinații de numere probabile 6 și 8, dar urmărește și diversitatea resurselor.',
    'Negociază doar când tranzacția îți apropie planul concret de construcție sau de dezvoltare.',
    'Nu risipi cărțile de dezvoltare înainte să verifici dacă o carte de punct sau un cavaler îți poate decide partida.',
  ],
  tipsEn: [
    'Pick starting spots near probable 6 and 8 numbers while keeping resource diversity in mind.',
    'Trade only when the exchange advances a concrete building or development plan.',
    'Do not waste development cards before checking whether a victory card or knight can decide the game.',
  ],
  mistakesRo: [
    'Să uiți că la 7 jucătorii cu mai mult de 7 cărți în mână trebuie să arunce jumătate.',
    'Să construiești fără să respecți distanța minimă dintre așezări și să superi regulile de drum.',
    'Să accepți schimburi care îi oferă adversarului exact resursa de care are nevoie pentru a câștiga.',
  ],
  mistakesEn: [
    'Forgetting that on a 7 players holding more than 7 cards must discard half.',
    'Building without respecting settlement distance rules or valid road connections.',
    'Accepting trades that hand an opponent the exact resource they need to win.',
  ],
  variantsRo: [
    'Se pot folosi hărți alternative, scenarii sau reguli de comerț între jucători stabilite de comun acord înainte de start.',
    'Pentru jocuri mai echilibrate, alege numerele și porturile conform schemei recomandate pentru începători.',
  ],
  variantsEn: [
    'Use alternate maps, scenarios or agreed trading rules before the game begins.',
    'For a balanced setup, arrange numbers and harbours using the recommended beginner layout.',
  ],
  expansionNoteRo:
    'Este o extensie sau un scenariu Catan și necesită jocul de bază {base}, plus eventualele extensii menționate pe cutie.',
  expansionNoteEn:
    'This is a Catan expansion or scenario and requires the base game {base} plus any expansions listed on the box.',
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

const EXTENSIONS: SeedBrief[] = [
  B('catan-5-6-players', 'Catan: Extensia 5–6 jucători', 'Extensia extinde insula pentru cinci și șase coloniști, cu piese și jetoane suplimentare.', 'This extension opens the island to five and six settlers with extra pieces and tokens.', { kind: 'expansion', requires: 'Catan', players: { min: 5, max: 6 }, year: 1996 }),
  B('catan-seafarers', 'Catan: Seafarers', 'Pânzele se ridică: construiește corăbii și descoperă insule noi dincolo de mare.', 'Hoist the sails: build ships and discover new islands across the sea.', { kind: 'expansion', requires: 'Catan', year: 1997, playTime: { min: 90, max: 150 } }),
  B('catan-seafarers-5-6', 'Catan: Seafarers 5–6 jucători', 'Extensia de cinci–șase jucători pentru Seafarers adaugă corăbii, insule și porturi noi.', 'The five–six player extension for Seafarers adds ships, islands and new harbours.', { kind: 'expansion', requires: 'Catan + Seafarers', players: { min: 5, max: 6 }, year: 1999, playTime: { min: 90, max: 150 } }),
  B('catan-cities-knights', 'Catan: Orașe și Cavaleri', 'Orașele devin cetăți, cavalerii apără insula, iar comerțul și progresul decid bătălia pentru puncte.', 'Cities become fortresses, knights defend the island, and trade and progress drive the race for points.', { kind: 'expansion', requires: 'Catan', year: 1999, age: 12, complexity: 4, playTime: { min: 90, max: 150 } }),
  B('catan-cities-knights-5-6', 'Catan: Orașe și Cavaleri 5–6 jucători', 'Extensia pentru cinci–șase jucători a Orașelor și Cavalerilor aduce cetăți și cavaleri suplimentari.', 'The five–six player extension for Cities & Knights adds more fortresses and knights.', { kind: 'expansion', requires: 'Catan + Cities & Knights', players: { min: 5, max: 6 }, age: 12, complexity: 4, year: 2000, playTime: { min: 90, max: 150 } }),
  B('catan-traders-barbarians', 'Catan: Negustori și Barbari', 'Colecție de scenarii și module care aduce caravane, râuri, pește, evenimente și barbari.', 'A collection of scenarios and modules bringing caravans, rivers, fish, events and barbarians.', { kind: 'expansion', requires: 'Catan', year: 2008, age: 12, playTime: { min: 90, max: 150 } }),
  B('catan-traders-barbarians-5-6', 'Catan: Negustori și Barbari 5–6 jucători', 'Extensia pentru cinci–șase jucători a Negustorilor și Barbarilor completează modulele cu piese noi.', 'The five–six player extension for Traders & Barbarians completes the modules with new pieces.', { kind: 'expansion', requires: 'Catan + Traders & Barbarians', players: { min: 5, max: 6 }, age: 12, year: 2008, playTime: { min: 90, max: 150 } }),
  B('catan-explorers-pirates', 'Catan: Exploratori și Pirați', 'Porniți pe mare cu corăbii, echipaje și insule necunoscute într-o cursă pentru colonii și comori.', 'Set sail with ships, crews and unknown islands in a race for colonies and treasures.', { kind: 'expansion', requires: 'Catan', year: 2013, age: 12, complexity: 4, playTime: { min: 90, max: 150 } }),
  B('catan-explorers-pirates-5-6', 'Catan: Exploratori și Pirați 5–6 jucători', 'Extensia lărgește echipajele Exploratorilor și Piraților pentru cinci sau șase căpitani.', 'This extension widens the Explorers & Pirates crews for five or six captains.', { kind: 'expansion', requires: 'Catan + Explorers & Pirates', players: { min: 5, max: 6 }, age: 12, complexity: 4, year: 2015, playTime: { min: 90, max: 150 } }),
];

const SCENARIOS: SeedBrief[] = [
  B('catan-oil-springs', 'Catan: Oil Springs', 'Scenariul descoperirii petrolului aduce câștiguri rapide, dar și poluare și catastrofe ecologice.', 'The oil discovery scenario brings quick profits along with pollution and ecological disasters.', { kind: 'expansion', requires: 'Catan', year: 2011, age: 12, playTime: { min: 60, max: 120 } }),
  B('catan-frenemies', 'Catan: Frenemies', 'Alianțele se schimbă la fiecare rând: prietenii de azi devin rivalii care luptă pentru aceleași porturi.', 'Alliances shift every turn: today’s friends become rivals fighting for the same harbours.', { kind: 'expansion', requires: 'Catan', year: 2022, playTime: { min: 60, max: 120 } }),
  B('catan-legend-sea-robbers', 'Catan: Legenda Jefuitorilor Mării', 'Patru capitole cooperative și competitive pornesc în căutarea comorii pierdute a mării.', 'Four linked chapters, cooperative and competitive, set out after a lost sea treasure.', { kind: 'expansion', requires: 'Catan + Seafarers', year: 2015, playTime: { min: 90, max: 150 } }),
  B('catan-legend-conquerors', 'Catan: Legenda Cuceritorilor', 'Cuceritorii amenință insula, iar jucătorii trebuie să coordoneze apărarea și expansiunea.', 'Conquerors threaten the island while players balance defence and expansion.', { kind: 'expansion', requires: 'Catan + Cities & Knights', year: 2018, age: 12, complexity: 4, playTime: { min: 90, max: 150 } }),
  B('catan-treasures-dragons-adventurers', 'Catan: Comori, Dragoni și Aventurieri', 'Aventura adaugă dragoni, comori și eroi care transformă explorarea în campanie.', 'The adventure adds dragons, treasures and heroes that turn exploration into a campaign.', { kind: 'expansion', requires: 'Catan', year: 2019, playTime: { min: 60, max: 120 } }),
  B('catan-helpers', 'Catan: The Helpers', 'Personajele ajutătoare oferă abilități speciale și direcționează strategia fiecărui jucător.', 'Helper characters offer special abilities and steer each player’s strategy.', { kind: 'expansion', requires: 'Catan', year: 2020, playTime: { min: 60, max: 120 } }),
  B('catan-hawaii', 'Catan: Hawaii', 'Scenariu Seafarers cu insule vulcanice, porturi și resurse adaptate arhipelagului Hawaii.', 'A Seafarers scenario with volcanic islands, harbours and resources adapted to Hawai’i.', { kind: 'expansion', requires: 'Catan + Seafarers', year: 2021, playTime: { min: 90, max: 150 } }),
  B('catan-soccer-fever', 'Catan: Soccer Fever', 'Fotbalul ajunge pe insulă: construiește stadioane și susține echipa favorită în turneu.', 'Football comes to the island: build stadiums and support your favourite team through the tournament.', { kind: 'expansion', requires: 'Catan', year: 2024, playTime: { min: 60, max: 90 } }),
  B('catan-rickshaw-run', 'Catan: Rickshaw Run', 'Cursa cu ricșe în ritm alert combină construcția și negocierea într-un scenariu rapid.', 'A fast-paced rickshaw race combines building and trading in a quick scenario.', { kind: 'expansion', requires: 'Catan', year: 2025, playTime: { min: 60, max: 90 } }),
];

const HISTORIES: SeedBrief[] = [
  B('catan-histories-settlers-stone-age', 'Catan Histories: Settlers of the Stone Age', 'Călătorește în timp până în epoca de piatră și întemeiază primele așezări umane.', 'Travel back to the Stone Age and found humanity’s earliest settlements.', { kind: 'spin-off', year: 2002, playTime: { min: 60, max: 90 } }),
  B('catan-histories-struggle-for-rome', 'Catan Histories: Struggle for Rome', 'Roma apune, iar triburile se luptă pentru influență, orașe și moștenirea imperiului.', 'Rome falls while tribes fight for influence, cities and the empire’s legacy.', { kind: 'spin-off', year: 2005, age: 12, playTime: { min: 60, max: 120 } }),
  B('catan-histories-settlers-america', 'Catan Histories: Settlers of America – Trails to Rails', 'Coloniști pornesc spre vest cu trenuri și cale ferată, într-o cursă pentru orașe și resurse.', 'Settlers head west with trains and rails in a race for cities and resources.', { kind: 'spin-off', year: 2010, age: 12, playTime: { min: 60, max: 120 } }),
  B('catan-histories-merchants-of-europe', 'Catan Histories: Merchants of Europe', 'Negustorii deschid rute prin orașele Europei medievale, concurând pentru piețe și privilegii.', 'Merchants open routes through medieval European cities, competing for markets and privileges.', { kind: 'spin-off', year: 2012, age: 12, playTime: { min: 60, max: 120 } }),
  B('catan-histories-rise-of-inkas', 'Catan Histories: Rise of the Inkas', 'Imperiul Inca se ridică, înflorește și cade în trei ere succesive, fiecare cu noi provocări.', 'The Inca Empire rises, flourishes and falls across three eras, each with fresh challenges.', { kind: 'spin-off', year: 2018, age: 12, playTime: { min: 90, max: 120 } }),
  B('catan-histories-dawn-of-humankind', 'Catan Histories: Dawn of Humankind', 'Cronica primelor comunități umane: descoperă unelte, focul și expansiunea din Africa.', 'The story of early human communities: discover tools, fire and expansion out of Africa.', { kind: 'spin-off', year: 2024, age: 12, playTime: { min: 60, max: 120 } }),
];

const STANDALONE: SeedBrief[] = [
  B('catan-junior', 'Catan Junior', 'Versiunea pentru copii aduce pirați, corăbii și insule cu reguli simple și runde scurte.', 'The children’s version brings pirates, ships and islands with simple rules and short rounds.', { kind: 'spin-off', year: 2011, players: { min: 2, max: 4 }, playTime: { min: 30, max: 30 }, age: 6, complexity: 1 }),
  B('catan-starfarers', 'Catan: Starfarers', 'Setezii călătoresc printre stele, construiesc nave, colonizează planete și negociază cu agenți cosmic.', 'Settlers travel among the stars, build ships, colonise planets and negotiate with cosmic factions.', { kind: 'spin-off', year: 2019, age: 12, playTime: { min: 90, max: 150 } }),
  B('catan-starfarers-5-6', 'Catan: Starfarers 5–6 jucători', 'Extensia aduce nave și coloniști suplimentari pentru cinci sau șase exploratori galactici.', 'The extension adds extra ships and settlers for five or six galactic explorers.', { kind: 'expansion', requires: 'Catan: Starfarers', players: { min: 5, max: 6 }, age: 12, year: 2021, playTime: { min: 90, max: 150 } }),
  B('catan-starfarers-new-encounters', 'Catan: Starfarers – New Encounters', 'Noi planete, evenimente și întâlniri cosmice pentru extinderea campaniei Starfarers.', 'New planets, events and cosmic encounters extend the Starfarers campaign.', { kind: 'expansion', requires: 'Catan: Starfarers', age: 12, year: 2022, playTime: { min: 90, max: 150 } }),
  B('catan-starfarers-duel', 'Catan: Starfarers Duel', 'Duel cosmic pentru doi jucători, cu nave, planete și o cursă strânsă pentru control.', 'A cosmic two-player duel with ships, planets and a tight race for control.', { kind: 'spin-off', players: { min: 2, max: 2 }, playTime: { min: 30, max: 45 }, age: 10, year: 2023, complexity: 2 }),
  B('catan-new-energies', 'Catan: New Energies', 'Insula se confruntă cu alegerile energetice: dezvoltă energie curată sau arde combustibili poluanți.', 'The island faces energy choices: build clean power or burn polluting fuels.', { kind: 'spin-off', year: 2024, age: 12, playTime: { min: 90, max: 120 } }),
  B('catan-game-of-thrones', 'Catan: A Game of Thrones', 'Lupta pentru Westeros transformă Catan într-un joc de alianțe, ierni și bătălii pentru tron.', 'The struggle for Westeros turns Catan into a game of alliances, winters and battles for the throne.', { kind: 'spin-off', year: 2017, age: 14, playTime: { min: 60, max: 120 } }),
  B('catan-on-the-road', 'Catan: On the Road', 'Ediția compactă de călătorie aduce construcția și comerțul Catan în format portabil.', 'The compact travel edition brings Catan building and trading to a portable format.', { kind: 'spin-off', year: 2026, players: { min: 2, max: 4 }, playTime: { min: 45, max: 60 } }),
  B('catan-dice-game', 'Catan Dice Game', 'Jocul cu zaruri al Catan: aruncă, alege resursele și construiește pentru cel mai bun scor.', 'The Catan dice game: roll, choose resources and build for the highest score.', { kind: 'spin-off', year: 2007, players: { min: 1, max: 4 }, playTime: { min: 30, max: 30 }, age: 7, complexity: 1 }),
  B('catan-3d-edition', 'Catan: 3D Edition', 'Insula prinde viață în trei dimensiuni, cu hexagoane sculptate și piese detaliate.', 'The island comes alive in three dimensions with sculpted hexes and detailed pieces.', { kind: 'edition', year: 2024 }),
  B('catan-3d-seafarers-cities-knights', 'Catan 3D Edition: Seafarers + Cities & Knights', 'Pachetul 3D adaugă mările, cetățile și cavalerii la ediția sculptată a insulei.', 'The 3D bundle adds the seas, fortresses and knights to the sculpted island edition.', { kind: 'edition', year: 2024, age: 12, complexity: 4, playTime: { min: 90, max: 150 } }),
  B('catan-rivals', 'Rivals for Catan', 'Joc pentru doi jucători în care fiecare construiește un principat rival pe aceeași insulă.', 'A two-player game where each player builds a rival principality on the same island.', { kind: 'spin-off', year: 2010, players: { min: 2, max: 2 }, playTime: { min: 30, max: 60 }, complexity: 2 }),
  B('catan-rivals-age-of-enlightenment', 'Rivals for Catan: Age of Enlightenment', 'Extensia aduce edificii, progres și strategii dedicate epocii luminării.', 'The expansion adds buildings, progress and strategies for the Age of Enlightenment.', { kind: 'expansion', requires: 'Rivals for Catan', players: { min: 2, max: 2 }, playTime: { min: 30, max: 60 }, year: 2012, complexity: 2 }),
  B('catan-rivals-age-of-darkness', 'Rivals for Catan: Age of Darkness', 'Epoca întunecată aduce amenințări, ciumă și alegeri dramatice pentru cele două principate.', 'The Age of Darkness brings threats, plague and dramatic choices for the two principalities.', { kind: 'expansion', requires: 'Rivals for Catan', players: { min: 2, max: 2 }, playTime: { min: 30, max: 60 }, year: 2011, complexity: 2 }),
  B('catan-traveler', 'Catan: Traveler', 'Versiunea de călătorie cu cutie practică și componente compacte pentru partide în deplasare.', 'The travel version with a practical box and compact components for games on the move.', { kind: 'edition', players: { min: 3, max: 4 }, playTime: { min: 60, max: 120 } }),
];

export const CATAN_SEEDS: NewGameSeed[] = buildFamilySeeds(CONFIG, [
  ...EXTENSIONS,
  ...SCENARIOS,
  ...HISTORIES,
  ...STANDALONE,
]);
