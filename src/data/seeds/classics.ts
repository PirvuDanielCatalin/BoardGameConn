import type { NewGameSeed } from '../game-seed';
import { buildFamilySeeds, type FamilyConfig, type SeedBrief } from './compact-seed';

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

const CARCASSONNE_BIG_BOX_CONFIG: FamilyConfig = {
  artKey: 'meeples',
  palette: { bg: '#e3b04b', accent: '#2f6b4f', ink: '#1f2a1c', soft: '#fff6df' },
  youtube: {
    id: 'x8iyvM0vAxY',
    title: 'TDG: Carcassonne Big Box',
    channel: 'The Discriminating Gamer',
  },
  defaultPlayers: { min: 2, max: 6 },
  defaultPlayTime: { min: 45, max: 120 },
  defaultAge: 7,
  defaultYear: 2017,
  designer: 'Klaus-Jürgen Wrede',
  publisher: 'Z-Man Games / Hans im Glück',
  complexity: 2,
  categoriesRo: ['Strategie', 'Plasare de țigle', 'Familie', 'Colecție'],
  categoriesEn: ['Strategy', 'Tile Placement', 'Family', 'Collection'],
  descriptionRo:
    'Carcassonne Big Box este ediția de colecție care reunește jocul de bază Carcassonne și 11 extensii și mini-extensii într-o singură cutie. Poți construi cetatea medievală cu regulile simple ale jocului de bază sau poți adăuga modulele preferate — de la Hanul și Catedrala și Negustori și Constructori până la Râu, Abate, Mașini zburătoare, Feriboturi, Mesageri, Mine de aur, Magul și Vrăjitoarea, Tâlhari și Cercuri din lanuri.',
  descriptionEn:
    'Carcassonne Big Box is the collector’s edition gathering the Carcassonne base game and 11 expansions and mini expansions in one box. You can build the medieval city with the simple base rules or add your favourite modules — from Inns & Cathedrals and Traders & Builders to The River, The Abbot, The Flying Machines, The Ferries, The Messengers, The Gold Mines, Mage & Witch, The Robbers and The Crop Circles.',
  ruleRo:
    'În fiecare tură tragi un cartonaș, îl plasezi lângă cetate astfel încât marginile să se potrivească, apoi poți așeza un meeple pe un drum, oraș, mănăstire sau câmp pentru a puncta teritoriul.',
  ruleEn:
    'On each turn draw a tile, place it next to the city so its edges match, then optionally place a meeple on a road, city, monastery or field to score that territory.',
  componentsRo: [
    'Jocul de bază Carcassonne cu cartonașe de teren, tablă de punctaj și meepli în mai multe culori',
    '11 extensii și mini-extensii: Hanul și Catedrala, Negustori și Constructori, Abatele, Râul, Mașinile zburătoare, Feriboturile, Mesagerii, Minele de aur, Magul și Vrăjitoarea, Tâlharii și Cercurile din lanuri',
    'Peste 150 de cartonașe, meepli speciali (abate, constructor, porc, moșier), regulamente și fișe de referință',
  ],
  componentsEn: [
    'The Carcassonne base game with terrain tiles, score track and meeples in several colours',
    '11 expansions and mini expansions: Inns & Cathedrals, Traders & Builders, The Abbot, The River, The Flying Machines, The Ferries, The Messengers, The Gold Mines, Mage & Witch, The Robbers and The Crop Circles',
    'More than 150 tiles, special meeples (abbot, builder, pig, robber), rulebooks and reference sheets',
  ],
  flowRo: [
    'Trage un cartonaș, orientează-l și plasează-l astfel încât cel puțin o muchie să se potrivească cu cartonașele deja așezate.',
    'Decide dacă plasezi un meeple pe segmentul nou creat — drum, oraș, mănăstire sau câmp — respectând regulile de ocupare.',
    'Punctează imediat teritoriile finalizate și retrage meeplii; fermierii rămân pe câmpuri până la sfârșitul jocului.',
    'Continuă până se termină cartonașele, apoi calculează punctele finale pentru teritoriile neterminate și pentru fermieri.',
  ],
  flowEn: [
    'Draw a tile, rotate it and place it so at least one edge matches the tiles already on the table.',
    'Decide whether to place a meeple on a newly created feature — road, city, monastery or field — following the occupation rules.',
    'Score completed features immediately and return those meeples; farmers stay on fields until the end of the game.',
    'Continue until the tiles run out, then score unfinished features and farmers for the final total.',
  ],
  scoringRo:
    'Drumurile finalizate valorează 1 punct pe cartonaș, orașele 2 puncte pe cartonaș plus bonusurile din extensii, mănăstirile 9 puncte când sunt înconjurate complet, iar fermierii punctează orașele finalizate adiacente câmpurilor lor.',
  scoringEn:
    'Completed roads score 1 point per tile, cities score 2 points per tile plus expansion bonuses, monasteries score 9 points when fully surrounded, and farmers score completed cities adjacent to their fields.',
  tipsRo: [
    'Începe cu jocul de bază și adaugă doar unul sau două module pe partidă, ca să nu îngreunezi regulile pentru toți jucătorii.',
    'Plasează fermierii cu grijă: câmpurile par neimportante, dar la final pot decide diferența dintre două cetăți mari.',
    'Nu risipi toți meeplii pe teritorii care se pot bloca; păstrează unul liber pentru o ocazie de punctaj rapidă.',
    'Urmărește cartonașele din extensii care schimbă finalul (Hanul și Catedrala, Minele de aur) și pregătește-ți orașele din timp.',
  ],
  tipsEn: [
    'Start with the base game and add only one or two modules per session so the rules stay accessible to everyone.',
    'Place farmers carefully: fields look minor, but at the end they can decide the difference between two large cities.',
    'Do not spend every meeple on features that may become blocked; keep one free for a quick scoring opportunity.',
    'Watch expansion tiles that change the endgame (Inns & Cathedrals, The Gold Mines) and prepare your cities in advance.',
  ],
  mistakesRo: [
    'Să plasezi un cartonaș fără ca cel puțin o muchie să se potrivească cu terenul vecin.',
    'Să așezi un meeple pe un teritoriu deja ocupat de alt jucător sau să uiți să retragi meepleii de pe teritoriile finalizate.',
    'Să amesteci regulile mai multor extensii fără să citești fișele de referință și să aplici bonusuri care nu sunt active în partida respectivă.',
  ],
  mistakesEn: [
    'Placing a tile without at least one edge matching the neighbouring terrain.',
    'Putting a meeple on a feature already occupied by another player or forgetting to return meeples from completed features.',
    'Mixing rules from several expansions without checking the reference sheets and applying bonuses that are not active in that game.',
  ],
  variantsRo: [
    'Jocul de bază se poate juca separat; fiecare extensie sau mini-extensie poate fi adăugată independent sau în combinații stabilite înainte de start.',
    'Pentru partide mai scurte, folosiți doar jocul de bază și Râul; pentru partide mai complexe, combinați Hanul și Catedrala cu Negustori și Constructori și modulele preferate.',
    'Unele module au reguli specifice pentru 6 jucători sau pentru jocul cu abate; consultați fișa fiecărei extensii.',
  ],
  variantsEn: [
    'The base game can be played on its own; each expansion or mini expansion can be added independently or in combinations agreed before the start.',
    'For shorter sessions, use only the base game and The River; for richer games, combine Inns & Cathedrals with Traders & Builders and your favourite modules.',
    'Some modules have specific rules for six players or for playing with the Abbot; check each expansion sheet.',
  ],
  expansionNoteRo: 'Extensie sau ediție Carcassonne: verifică regulile specifice ale produsului înainte de a o combina cu jocul de bază.',
  expansionNoteEn: 'Carcassonne expansion or edition: check the product’s specific rules before combining it with the base game.',
};

const CATAN_BIG_BOX_CONFIG: FamilyConfig = {
  artKey: 'board',
  palette: { bg: '#2f6f8f', accent: '#d98f3d', ink: '#1b2a26', soft: '#f4ecd8' },
  youtube: {
    id: 'oiQ6SgBzfqY',
    title: 'Catan - How To Play',
    channel: 'Watch It Played',
  },
  defaultPlayers: { min: 3, max: 6 },
  defaultPlayTime: { min: 60, max: 120 },
  defaultAge: 10,
  defaultYear: 2025,
  designer: 'Klaus Teuber',
  publisher: 'Kosmos / Asmodee',
  complexity: 3,
  categoriesRo: ['Strategie', 'Negociere', 'Managementul resurselor', 'Familie', 'Colecție'],
  categoriesEn: ['Strategy', 'Negotiation', 'Resource Management', 'Family', 'Collection'],
  descriptionRo:
    'Catan: Big Box este ediția aniversară 2025 care reunește jocul de bază Catan, extensia pentru 5–6 jucători, scenariul Frenemies și scenariile speciale de Crăciun și Paște. Construiește drumuri, așezări și orașe pe insula din hexagoane, negociază resurse și adaptează-ți strategia la modulele alese.',
  descriptionEn:
    'Catan: Big Box is the 2025 anniversary edition gathering the Catan base game, the 5–6 player extension, the Frenemies scenario and the special Christmas and Easter scenarios. Build roads, settlements and cities on the hex island, trade resources and adapt your strategy to the chosen modules.',
  ruleRo:
    'La fiecare tură arunci zarurile pentru producție, negociezi resurse cu ceilalți jucători sau cu banca și construiești drumuri, așezări și orașe ori cumperi cărți de dezvoltare; câștigă primul care atinge pragul de puncte de victorie.',
  ruleEn:
    'On each turn roll the dice for production, trade resources with other players or the bank and build roads, settlements and cities or buy development cards; the first player to reach the victory-point target wins.',
  componentsRo: [
    'Jocul de bază Catan cu hexagoane, jetoane numerotate, porturi, cărți și piese de construcție',
    'Extensia pentru 5–6 jucători cu piese și jetoane suplimentare',
    'Scenariul Frenemies („Cei mai buni prieteni”) și scenariile Moș Crăciun și Iepurașul de Paști',
    'Zaruri, cadru marin, regulamente și fișe de scenarii',
  ],
  componentsEn: [
    'The Catan base game with hexes, number tokens, harbours, cards and building pieces',
    'The 5–6 player extension with extra pieces and tokens',
    'The Frenemies scenario and the Santa Claus and Easter Bunny scenarios',
    'Dice, sea frame, rulebooks and scenario sheets',
  ],
  flowRo: [
    'Aruncă zarurile: fiecare hexagon cu numărul ieșit produce resurse pentru jucătorii prezenți acolo.',
    'Negociază resurse cu ceilalți jucători sau cu banca, apoi construiește drumuri, așezări și orașe ori cumpără cărți de dezvoltare.',
    'Mută hoțul când apare 7, rezolvă efectele cărților și ale scenariului activ și verifică dacă ai atins pragul de victorie.',
    'La 6 jucători folosiți extensia 5–6 și regulile ei de construcție între ture; la finalul jocului numărați punctele de victorie.',
  ],
  flowEn: [
    'Roll the dice: each hex showing the rolled number produces resources for the players present there.',
    'Trade resources with other players or the bank, then build roads, settlements and cities or buy development cards.',
    'Move the robber on a 7, resolve card and scenario effects and check whether you reached the victory target.',
    'With six players use the 5–6 extension and its between-turn building rules; count victory points at the end.',
  ],
  scoringRo:
    'Așezările valorează 1 punct, orașele 2 puncte, cărțile de punct de victorie adaugă puncte, iar bonusurile pentru Drumul cel mai lung și Armata cea mai mare se acordă conform regulilor. Câștigă jucătorul cu cele mai multe puncte la sfârșitul rundei în care s-a atins pragul.',
  scoringEn:
    'Settlements are worth 1 point, cities 2 points, victory-point cards add points, and Longest Road and Largest Army bonuses are awarded according to the rules. The player with the most points at the end of the round in which the target is reached wins.',
  tipsRo: [
    'Alege pozițiile inițiale lângă combinații probabile de 6 și 8, dar păstrează diversitatea resurselor pentru a nu depinde de un singur tip.',
    'Negociază doar când schimbul îți apropie planul concret de construcție sau de dezvoltare.',
    'Nu risipi cărțile de dezvoltare înainte să verifici dacă o carte de punct sau un cavaler îți poate decide partida.',
    'Cu extensia 5–6 jucători, construiește imediat după tura ta dacă ai resursele necesare: ritmul mai alert al jocului pedepsește pasivitatea.',
  ],
  tipsEn: [
    'Pick starting spots near probable 6 and 8 combinations while keeping resource diversity so you do not depend on a single type.',
    'Trade only when the exchange advances a concrete building or development plan.',
    'Do not waste development cards before checking whether a victory card or knight can decide the game.',
    'With the 5–6 player extension, build immediately after your turn if you have the resources: the faster pace punishes passivity.',
  ],
  mistakesRo: [
    'Să uiți că la 7 jucătorii cu mai mult de 7 cărți în mână trebuie să arunce jumătate.',
    'Să construiești fără să respecți distanța minimă dintre așezări și regulile de drum.',
    'Să accepți schimburi care îi oferă adversarului exact resursa de care are nevoie pentru a câștiga.',
    'Să amesteci componentele scenariilor de Crăciun sau Paște fără să citești fișa modulului activ.',
  ],
  mistakesEn: [
    'Forgetting that on a 7 players holding more than 7 cards must discard half.',
    'Building without respecting settlement distance rules or valid road connections.',
    'Accepting trades that hand an opponent the exact resource they need to win.',
    'Mixing Christmas or Easter scenario components without reading the active module sheet.',
  ],
  variantsRo: [
    'Poți juca doar jocul de bază sau adăuga extensia 5–6 jucători, Frenemies ori scenariile sărbătorești, individual sau combinate.',
    'Scenariile de Crăciun și Paște înlocuiesc anumite reguli și componente; alegeți modulele înainte de așezarea insulei.',
    'Pentru o partidă mai echilibrată, folosiți schema de așezare recomandată pentru numărul de jucători și evitați combinarea tuturor scenariilor în același joc.',
  ],
  variantsEn: [
    'You can play just the base game or add the 5–6 player extension, Frenemies or the holiday scenarios individually or combined.',
    'The Christmas and Easter scenarios replace some rules and components; choose the modules before setting up the island.',
    'For a more balanced game, use the recommended setup layout for your player count and avoid combining every scenario at once.',
  ],
  expansionNoteRo: 'Extensie sau ediție Catan: verifică regulile produsului și componentele incluse înainte de a o combina cu jocul de bază.',
  expansionNoteEn: 'Catan expansion or edition: check the product’s rules and included components before combining it with the base game.',
};

const TI_E_SCRIS_CONFIG: FamilyConfig = {
  artKey: 'charades',
  palette: { bg: '#d2552f', accent: '#1f4b3f', ink: '#2b1a12', soft: '#fff3df' },
  youtube: {
    id: 'cXYxavZKEeI',
    title: 'Ti-e Scris in Frunte!',
    channel: 'AS Toys',
  },
  defaultPlayers: { min: 2, max: 6 },
  defaultPlayTime: { min: 20, max: 30 },
  defaultAge: 7,
  designer: 'AS Games',
  publisher: 'AS Games',
  complexity: 1,
  categoriesRo: ['Petrecere', 'Familie', 'Cuvinte', 'Ghicitori', 'Mimă'],
  categoriesEn: ['Party', 'Family', 'Word Game', 'Guessing', 'Charades'],
  descriptionRo:
    'Ti-e scris în frunte este un joc de petrecere în care fiecare jucător are pe frunte un cartonaș pe care ceilalți îl văd, dar el nu. Cu ajutorul întrebărilor cu răspuns „da” sau „nu”, al sunetelor sau al mimului, jucătorii trebuie să ghicească ce au pe frunte înainte să se scurgă clepsidra.',
  descriptionEn:
    'Ti-e scris în frunte is a party game in which each player has a card on their forehead that everyone else can see but they cannot. Using yes-or-no questions, sounds or mime, players must guess what is on their forehead before the hourglass runs out.',
  ruleRo:
    'Pune un cartonaș pe banda jucătorului activ astfel încât ceilalți să-l vadă, pornește clepsidra și lasă-l să pună întrebări cu răspuns da/nu sau să imite sunete ori gesturi până ghicește cuvântul.',
  ruleEn:
    'Place a card on the active player’s headband so everyone else can see it, start the hourglass and let them ask yes-or-no questions or use sounds and gestures until they guess the word.',
  componentsRo: [
    '72 de cartonașe ilustrate cu cuvinte și imagini',
    '6 benzi pentru frunte, 24 de jetoane pentru punctaj și 1 clepsidră',
    'Regulamentul ilustrat al jocului',
  ],
  componentsEn: [
    '72 illustrated cards with words and pictures',
    '6 headbands, 24 scoring tokens and 1 hourglass',
    'The illustrated rulebook',
  ],
  flowRo: [
    'Amestecă cartonașele și pune-le cu fața în jos; fiecare jucător primește o bandă și ține jetoanele la îndemână.',
    'Jucătorul activ își pune un cartonaș pe frunte fără să-l privească, apoi ceilalți pornesc clepsidra.',
    'Pune întrebări la care ceilalți răspund doar „da” sau „nu”, imită sunete ori mimează, în funcție de modul ales, până ghicește cuvântul sau se termină timpul.',
    'La fiecare răspuns corect primește un jeton; trece la următorul jucător și continuați până la numărul de runde stabilit.',
  ],
  flowEn: [
    'Shuffle the cards and place them face down; each player takes a headband and keeps their scoring tokens handy.',
    'The active player puts a card on their forehead without looking at it, then the others start the hourglass.',
    'Ask questions answered only with “yes” or “no”, make sounds or mime, depending on the chosen mode, until the word is guessed or time runs out.',
    'Each correct guess earns a token; pass to the next player and continue for the agreed number of rounds.',
  ],
  scoringRo:
    'Fiecare cuvânt ghicit valorează un jeton; după rundele stabilite câștigă jucătorul sau echipa cu cele mai multe jetoane. La egalitate se poate juca o rundă decisivă.',
  scoringEn:
    'Every correctly guessed word is worth one token; after the agreed rounds, the player or team with the most tokens wins. Ties can be settled with a final round.',
  tipsRo: [
    'Începe cu întrebări largi („Sunt animal?”, „Sunt obiect?”) și îngustează treptat; nu pierde timpul cu întrebări prea specifice.',
    'Urmărește reacțiile celorlalți: ezitarea sau zâmbetul pot indica un răspuns „da” sau „nu” valoros.',
    'În modul mimă, combină gesturile mari cu sunete simple; ceilalți trebuie doar să răspundă la întrebări, nu să ghicească în locul tău.',
  ],
  tipsEn: [
    'Start with broad questions (“Am I an animal?”, “Am I an object?”) and narrow down gradually; do not waste time on overly specific questions.',
    'Watch other players’ reactions: a pause or a smile can reveal a valuable “yes” or “no”.',
    'In mime mode, combine big gestures with simple sounds; the others should only answer questions, not guess for you.',
  ],
  mistakesRo: [
    'Să privești cartonașul din greșeală sau să lași ceilalți să spună cuvântul în loc să răspundă doar „da” sau „nu”.',
    'Să uiți să pornești clepsidra ori să continui să întrebi după ce timpul s-a scurs.',
    'Să folosești întrebări care sugerează direct cuvântul în locul unor întrebări cu răspuns închis.',
  ],
  mistakesEn: [
    'Looking at the card by mistake or letting the others say the word instead of answering only “yes” or “no”.',
    'Forgetting to start the hourglass or continuing to ask questions after time has run out.',
    'Asking questions that give away the word instead of closed yes-or-no questions.',
  ],
  variantsRo: [
    'Moduri de joc: ghicește cu întrebări, cu sunete sau cu mimă; se poate juca individual sau pe echipe.',
    'Există ediții pentru copii și ediții cu mai multe cartonașe; regulile de vârstă și componentele pot varia în funcție de cutie.',
  ],
  variantsEn: [
    'Game modes: guess with questions, with sounds or with mime; you can play individually or in teams.',
    'There are children’s editions and editions with more cards; age recommendations and components can vary by box.',
  ],
  expansionNoteRo: 'Joc de petrecere autonom: nu necesită alte componente în afară de cele din cutie.',
  expansionNoteEn: 'Standalone party game: it needs no components beyond those in the box.',
};

const JUMANJI_CONFIG: FamilyConfig = {
  artKey: 'expedition',
  palette: { bg: '#2f5d3a', accent: '#e0a33b', ink: '#13251a', soft: '#f7efd7' },
  youtube: {
    id: 'uiyL_Sz0lSA',
    title: 'Jumanji - Review and How to Play',
    channel: 'Gamers Closet',
  },
  defaultPlayers: { min: 2, max: 4 },
  defaultPlayTime: { min: 45, max: 45 },
  defaultAge: 8,
  defaultYear: 1995,
  designer: 'Milton Bradley',
  publisher: 'Milton Bradley / Hasbro',
  complexity: 1,
  categoriesRo: ['Familie', 'Aventură', 'Cursă', 'Zaruri', 'Film'],
  categoriesEn: ['Family', 'Adventure', 'Race', 'Dice', 'Movie'],
  descriptionRo:
    'Jumanji este jocul de societate inspirat de cartea și filmul cu același nume: jucătorii înaintează pe tabla junglei, trag cărți de pericol și încearcă să ajungă primii în centru înainte ca grila Doomsday să fie completată. Fiecare carte decodată poate declanșa o încercare de salvare cu zarurile, clepsidra și rinocerul.',
  descriptionEn:
    'Jumanji is the board game inspired by the book and film of the same name: players advance across the jungle board, draw danger cards and try to reach the centre first before the Doomsday Grid fills up. Each decoded card can trigger a rescue attempt using the dice, hourglass and rhino.',
  ruleRo:
    'Aruncă zarul cu 8 fețe, mută-ți pionul, trage o carte de pericol și decodează simbolul cu decodorul roșu; unele pericole declanșează o încercare de salvare cu zarurile, clepsidra și rinocerul. Primul care ajunge în centru și strigă „Jumanji!” câștigă, dacă grila Doomsday nu s-a umplut înainte.',
  ruleEn:
    'Roll the eight-sided die, move your pawn, draw a danger card and decode its symbol with the red decoder; some dangers trigger a rescue attempt with the dice, hourglass and rhino. The first player to reach the centre and shout “Jumanji!” wins, provided the Doomsday Grid has not filled first.',
  componentsRo: [
    'Tabla de joc ilustrată cu jungla și centrul Jumanji',
    '4 pioni, 1 figurină de rinocer, 1 clepsidră, 1 zar cu 8 fețe și 4 zaruri de salvare',
    '30 de cărți de pericol, decodorul roșu, grila Doomsday și regulamentul',
  ],
  componentsEn: [
    'The illustrated jungle board with the Jumanji centre',
    '4 pawns, 1 rhino figure, 1 hourglass, 1 eight-sided die and 4 rescue dice',
    '30 danger cards, the red decoder, the Doomsday Grid and the rulebook',
  ],
  flowRo: [
    'Așază tabla și pune fiecare pion la intrare; amestecă cărțile de pericol și ține rinocerul, clepsidra și zarurile de salvare la îndemână.',
    'Aruncă zarul cu 8 fețe și mută pionul pe următorul spațiu liber; apoi trage o carte de pericol și decodează simbolul cu decodorul roșu.',
    'Aplică efectul cărții: mutări, pierderea turei sau o încercare de salvare cu zarurile și clepsidra; dacă pericolele umplu grila Doomsday, toți jucătorii pot pierde.',
    'Primul jucător care ajunge în centru și anunță „Jumanji!” câștigă, cu excepția cazului în care grila s-a completat înainte.',
  ],
  flowEn: [
    'Set up the board and place each pawn at the entrance; shuffle the danger cards and keep the rhino, hourglass and rescue dice handy.',
    'Roll the eight-sided die and move your pawn to the next space; then draw a danger card and decode its symbol with the red decoder.',
    'Apply the card effect: movement, losing a turn or a rescue attempt with the dice and hourglass; if dangers fill the Doomsday Grid, all players can lose.',
    'The first player to reach the centre and call “Jumanji!” wins, unless the grid filled first.',
  ],
  scoringRo:
    'Nu există puncte: câștigă primul care ajunge în centrul tablei și strigă „Jumanji!”. Dacă grila Doomsday se umple înainte, jocul se încheie cu toți jucătorii învinși.',
  scoringEn:
    'There are no points: the first player to reach the centre of the board and shout “Jumanji!” wins. If the Doomsday Grid fills first, the game ends with every player defeated.',
  tipsRo: [
    'Urmărește ce spații declanșează cărți de pericol și planifică mutările pentru a nu ateriza pe ele când grila este aproape plină.',
    'La probele de salvare, citește simbolurile de pe zarurile de salvare și folosește clepsidra cu calm: repeziciunea nu ajută dacă nu respecți combinația.',
    'În jocurile în familie, explică efectul fiecărei cărți înainte de a continua; ritmul rămâne alert și fără blocaje.',
  ],
  tipsEn: [
    'Watch which spaces trigger danger cards and plan your moves to avoid landing on them when the grid is nearly full.',
    'During rescue attempts, read the symbols on the rescue dice and use the hourglass calmly: speed does not help if you ignore the combination.',
    'In family games, explain each card’s effect before continuing; the pace stays lively without confusion.',
  ],
  mistakesRo: [
    'Să uiți să decodezi simbolul cărții de pericol cu decodorul roșu.',
    'Să crezi că ajungerea în centru este automată: mai întâi trebuie să treci de efectele cărților și de condițiile de salvare.',
    'Să ignori grila Doomsday sau să amesteci cărțile deja trase înapoi în teanc în timpul aceleiași partide.',
  ],
  mistakesEn: [
    'Forgetting to decode the danger card symbol with the red decoder.',
    'Thinking that reaching the centre is automatic: you must first resolve card effects and rescue conditions.',
    'Ignoring the Doomsday Grid or shuffling already drawn cards back into the deck during the same game.',
  ],
  variantsRo: [
    'Regulile pentru 2 jucători au o adaptare la zarurile de salvare și clepsidră; consultați regulamentul ediției.',
    'Reeditările Cardinal/Hasbro pot schimba numărul de cărți sau componentele; potriviți regulile după lista din cutie.',
  ],
  variantsEn: [
    'The two-player rules adapt the rescue dice and hourglass; check the edition’s rulebook.',
    'Cardinal/Hasbro reprints may change the card count or components; follow the list in your box.',
  ],
  expansionNoteRo: 'Joc autonom: nu necesită alte componente în afară de cele din cutie.',
  expansionNoteEn: 'Standalone game: it needs no components beyond those in the box.',
};

const MONOPOLY_BUILDER_CONFIG: FamilyConfig = {
  artKey: 'board',
  palette: { bg: '#1f6f54', accent: '#e9b13a', ink: '#102b21', soft: '#f4efdf' },
  youtube: {
    id: 'g1UPEiqa6JU',
    title: 'How to Play Monopoly Builder (Monopoly with buildings!)',
    channel: 'Tabletop Duo',
  },
  defaultPlayers: { min: 2, max: 4 },
  defaultPlayTime: { min: 60, max: 60 },
  defaultAge: 8,
  defaultYear: 2021,
  designer: 'Hasbro',
  publisher: 'Hasbro',
  complexity: 2,
  categoriesRo: ['Economic', 'Construire', 'Familie', 'Monopoly', 'Strategie'],
  categoriesEn: ['Economic', 'Building', 'Family', 'Monopoly', 'Strategy'],
  descriptionRo:
    'Monopoly Builder este un spin-off autonom al Monopoly în care jucătorii cumpără proprietăți, colectează resurse și construiesc etaje pe Insula Monopoly din centrul tablei. Scopul nu este să falimentezi adversarii, ci să ridici cea mai valoroasă clădire, să controlezi seturi de proprietăți și să aduni bani până când cineva construiește penthouse-ul.',
  descriptionEn:
    'Monopoly Builder is a standalone Monopoly spin-off in which players buy properties, collect resources and build floors on Monopoly Island in the centre of the board. The goal is not to bankrupt your rivals but to raise the most valuable building, control property sets and collect money until someone builds the penthouse.',
  ruleRo:
    'La fiecare tură arunci zarurile, te miști pe tablă, cumperi proprietăți sau colectezi resurse, apoi poți construi etaje pe clădirile tale de pe Insula Monopoly. Când cineva construiește penthouse-ul, jocul se încheie și se punctează clădirile, banii și seturile de proprietăți.',
  ruleEn:
    'On each turn roll the dice, move around the board, buy properties or collect resources, then build floors on your buildings on Monopoly Island. When someone builds the penthouse, the game ends and players score their buildings, money and property sets.',
  componentsRo: [
    'Tabla de joc cu Insula Monopoly în centru',
    '4 pioni, 2 zaruri, 4 cărți de referință, 16 cărți de titlu de proprietate, 20 de cărți Șansă și 2 cărți Bonus de constructor',
    '80 de jetoane de resurse din carton, 48 de blocuri de construcție din plastic, penthouse din plastic, bani și tăvițe',
  ],
  componentsEn: [
    'The game board with Monopoly Island in the centre',
    '4 pawns, 2 dice, 4 reference cards, 16 title deed cards, 20 Chance cards and 2 Builder’s Bonus cards',
    '80 cardboard resource chips, 48 plastic builder blocks, a plastic penthouse, money and trays',
  ],
  flowRo: [
    'Aruncă zarurile și mută pionul; execută acțiunea spațiului — cumpără proprietatea, plătește chirie ori primește resurse.',
    'Colectează resursele indicate de proprietățile deținute și completează-ți rezerva; schimbă resurse doar dacă regulile o permit.',
    'Construiește pe Insula Monopoly: fiecare etaj costă resursele cerute, iar clădirile trebuie amplasate corect, respectând cerințele pentru nivelurile superioare.',
    'Când un jucător construiește penthouse-ul, se declanșează finalul; termină runda și calculează scorul final.',
  ],
  flowEn: [
    'Roll the dice and move your pawn; resolve the space action — buy the property, pay rent or collect resources.',
    'Collect resources shown by the properties you own and replenish your supply; trade resources only when the rules allow it.',
    'Build on Monopoly Island: each floor costs the required resources, and buildings must be placed correctly while meeting the requirements for higher levels.',
    'When a player builds the penthouse, the endgame is triggered; finish the round and calculate final scores.',
  ],
  scoringRo:
    'Punctajul final adună valoarea clădirilor construite, punctele pentru seturile de proprietăți și bonusurile pentru cele mai multe clădiri conectate și pentru cei mai mulți bani; la egalitate câștigă jucătorul cu mai mulți bani.',
  scoringEn:
    'Final scoring adds the value of constructed buildings, points for property sets and bonuses for the most connected buildings and the most money; ties go to the player with the most money.',
  tipsRo: [
    'Construiește etaje devreme: fiecare nivel crește valoarea clădirii, dar resursele limitate te pot bloca să ajungi la penthouse.',
    'Urmărește proprietățile care produc tipurile de resurse de care ai nevoie pentru etajele superioare.',
    'Nu ignora Șansa: o carte potrivită poate debloca o construcție sau poate grăbi finalul.',
  ],
  tipsEn: [
    'Build floors early: each level increases the building’s value, but limited resources can stop you from reaching the penthouse.',
    'Watch which properties produce the resource types you need for upper floors.',
    'Do not ignore Chance: the right card can unlock a construction or speed up the endgame.',
  ],
  mistakesRo: [
    'Să cheltuiești toate resursele pe etaje ieftine fără să păstrezi combinația necesară pentru etajele superioare.',
    'Să crezi că Monopoly Builder se joacă cu regulile clasice de faliment: aici contează clădirile și scorul final.',
    'Să uiți să declanșezi finalul după construirea penthouse-ului sau să continui runda fără evaluare.',
  ],
  mistakesEn: [
    'Spending all resources on cheap floors without keeping the combination required for higher floors.',
    'Assuming Monopoly Builder uses classic bankruptcy rules: here buildings and final scoring decide the winner.',
    'Forgetting to trigger the endgame after the penthouse is built or continuing the round without scoring.',
  ],
  variantsRo: [
    'Pentru partide mai scurte, puteți reduce numărul de etaje necesare sau stabili un prag de puncte înainte de start.',
    'Ediția poate include variante pentru jucătorii mai mici; verificați regulamentul cutiei.',
  ],
  variantsEn: [
    'For shorter games, you can reduce the number of required floors or agree on a target score before starting.',
    'The edition may include variants for younger players; check the rulebook in your box.',
  ],
  expansionNoteRo: 'Joc autonom: nu necesită alte componente în afară de cele din cutie.',
  expansionNoteEn: 'Standalone game: it needs no components beyond those in the box.',
};

export const CARCASSONNE_BIG_BOX_SEEDS: NewGameSeed[] = buildFamilySeeds(
  CARCASSONNE_BIG_BOX_CONFIG,
  [
    B(
      'carcassonne-big-box',
      'Carcassonne Big Box',
      'Colecția completă Carcassonne: jocul de bază și 11 extensii pentru cetăți medievale mereu noi.',
      'The complete Carcassonne collection: the base game and 11 expansions for ever-changing medieval cities.',
      {
        kind: 'edition',
        year: 2017,
        aliases: ['Carcassone Big Box', 'Carcassonne Big Box 2017', 'Carcassonne Big Box 3.0'],
        noteRo:
          'Carcassonne Big Box (2017) reunește jocul de bază și 11 extensii/mini-extensii; poate fi jucat cu oricare combinație de module și include componente pentru până la 6 jucători.',
        noteEn:
          'Carcassonne Big Box (2017) gathers the base game and 11 expansions/mini expansions; it can be played with any combination of modules and includes components for up to six players.',
      },
    ),
  ],
);

export const CATAN_BIG_BOX_SEEDS: NewGameSeed[] = buildFamilySeeds(CATAN_BIG_BOX_CONFIG, [
  B(
    'catan-big-box',
    'Catan: Big Box',
    'Ediția aniversară 2025 reunește Catan, extensia 5–6 jucători, Frenemies și scenariile de Crăciun și Paște.',
    'The 2025 anniversary edition brings together Catan, the 5–6 player extension, Frenemies and the Christmas and Easter scenarios.',
    {
      kind: 'edition',
      year: 2025,
      aliases: ['Catan Big Box', 'Catan Big Box 2025', 'Catan Editia Aniversara 30 de ani', 'Catan 30th Anniversary Big Box'],
      setupRo: [
        'Alege scenariul: jocul de bază, Frenemies sau unul dintre scenariile sărbătorești; pregătește doar componentele necesare.',
        'Așază hexagoanele conform schemei pentru numărul de jucători, adaugă porturile și jetoanele numerotate.',
        'Fiecare jucător primește piese de construcție și cărți de resurse conform regulamentului; la 5–6 jucători folosește componentele extensiei.',
        'Așază hoțul, zarurile și banca la îndemână și stabilește primul jucător.',
      ],
      setupEn: [
        'Choose the scenario: base game, Frenemies or one of the holiday scenarios; prepare only the components you need.',
        'Lay out the hexes using the layout for your player count, add the harbours and number tokens.',
        'Each player takes building pieces and resource cards as described in the rulebook; with 5–6 players use the extension components.',
        'Place the robber, dice and bank within reach and determine the starting player.',
      ],
      noteRo:
        'Ediția aniversară 2025 include jocul de bază, extensia 5–6 jucători, Frenemies („Cei mai buni prieteni”) și scenariile Moș Crăciun și Iepurașul de Paști; conținutul poate diferi față de Big Box-urile anterioare, verifică lista de pe cutie.',
      noteEn:
        'The 2025 anniversary edition includes the base game, the 5–6 player extension, Frenemies and the Santa Claus and Easter Bunny scenarios; contents may differ from earlier Big Box editions, so check the box list.',
    },
  ),
]);

export const TI_E_SCRIS_FRUNT_SEEDS: NewGameSeed[] = buildFamilySeeds(TI_E_SCRIS_CONFIG, [
  B(
    'ti-e-scris-in-frunte',
    'Ti-e scris în frunte',
    'Toată lumea vede cartonașul de pe fruntea ta: pune întrebări, imită sunete sau mimează și ghicește cuvântul înainte de clepsidră.',
    'Everyone can see the card on your forehead: ask questions, make sounds or mime and guess the word before the hourglass runs out.',
    {
      aliases: ['Ti-e scris in frunte', 'Ti e scris in frunte', 'Tie scris in frunte', 'Scris in frunte', 'Ti-e scris in frunte AS Games'],
      setupRo: [
        'Amestecă teancurile de cartonașe și pune-le cu fața în jos, la îndemâna tuturor.',
        'Fiecare jucător ia o bandă pentru frunte și ține jetoanele de punctaj într-o grămadă în fața sa.',
        'Alege modul de joc — întrebări, sunete sau mimă — și pune clepsidra la vedere.',
        'Stabilește primul jucător și ordinul de joc; restul cartonașelor rămân în teanc.',
      ],
      setupEn: [
        'Shuffle the card decks and place them face down within everyone’s reach.',
        'Each player takes a headband and keeps scoring tokens in a pile in front of them.',
        'Choose the game mode — questions, sounds or mime — and place the hourglass where everyone can see it.',
        'Choose the first player and turn order; the remaining cards stay in the deck.',
      ],
      noteRo:
        'Joc de petrecere în limba română publicat de AS Games. Conținutul și vârsta recomandată pot varia între ediții (de exemplu 72 sau 98 de cartonașe, variante pentru copii de la 5 ani).',
      noteEn:
        'Romanian-language party game published by AS Games. Contents and recommended age can vary between editions (for example 72 or 98 cards, children’s versions from age 5).',
    },
  ),
]);

export const JUMANJI_SEEDS: NewGameSeed[] = buildFamilySeeds(JUMANJI_CONFIG, [
  B(
    'jumanji',
    'Jumanji',
    'Aruncă zarul, înfruntă pericolele din junglă și fii primul care ajunge în centru strigând „Jumanji!”.',
    'Roll the die, face the jungle dangers and be first to reach the centre shouting “Jumanji!”.',
    {
      year: 1995,
      aliases: ['Jumanji board game', 'Jumanji 1995', 'Jumanji Milton Bradley', 'Jumanji joc de societate'],
      setupRo: [
        'Deschide tabla și așaz-o pe masă; fiecare jucător alege un pion și îl pune la intrarea în junglă.',
        'Amestecă cele 30 de cărți de pericol și pune-le cu fața în jos; ține decodorul roșu la îndemână.',
        'Pune rinocerul, clepsidra și cele patru zaruri de salvare lângă tablă; grila Doomsday rămâne vizibilă.',
        'Stabilește primul jucător; la 2 jucători folosiți regulile speciale din regulamentul ediției.',
      ],
      setupEn: [
        'Open the board and place it on the table; each player chooses a pawn and puts it at the jungle entrance.',
        'Shuffle the 30 danger cards and place them face down; keep the red decoder handy.',
        'Place the rhino, hourglass and four rescue dice next to the board; keep the Doomsday Grid visible.',
        'Determine the starting player; with 2 players use the edition’s special rules.',
      ],
      noteRo:
        'Ediția Milton Bradley din 1995 este cea clasică; reeditările Cardinal/Hasbro pot avea componente și reguli ușor diferite. Jocul este asociat cu filmul și cartea omonimă.',
      noteEn:
        'The 1995 Milton Bradley edition is the classic one; Cardinal/Hasbro reprints may have slightly different components and rules. The game is associated with the film and book of the same name.',
    },
  ),
]);

export const MONOPOLY_BUILDER_SEEDS: NewGameSeed[] = buildFamilySeeds(MONOPOLY_BUILDER_CONFIG, [
  B(
    'monopoly-builder',
    'Monopoly Builder',
    'Construiește zgârie-nori pe Insula Monopoly, adună resurse și câștigă cu cea mai valoroasă clădire, nu cu falimentul rivalilor.',
    'Build skyscrapers on Monopoly Island, gather resources and win with the most valuable building rather than bankrupting your rivals.',
    {
      year: 2021,
      aliases: ['Monopoly: Builder', 'Monopoly Builder joc', 'Monopoly Builder board game', 'Monopoly construit'],
      setupRo: [
        'Deschide tabla și montează Insula Monopoly în centru; fiecare jucător alege un pion și o culoare de resurse.',
        'Amestecă teancurile de cărți de titlu, Șansă și Bonus de constructor și pune-le lângă tablă.',
        'Pune banii, jetoanele de resurse și blocurile de construcție la banca comună; fiecare primește componentele de start indicate de regulament.',
        'Ține penthouse-ul la vedere și stabilește primul jucător.',
      ],
      setupEn: [
        'Open the board and assemble Monopoly Island in the centre; each player chooses a pawn and a resource colour.',
        'Shuffle the title deed, Chance and Builder’s Bonus decks and place them next to the board.',
        'Put the money, resource chips and builder blocks in the shared bank; each player takes the starting components listed in the rulebook.',
        'Keep the penthouse visible and determine the starting player.',
      ],
      noteRo:
        'Spin-off autonom Monopoly lansat în 2021, cu reguli proprii de construire și punctaj; nu necesită jocul clasic Monopoly.',
      noteEn:
        'A standalone Monopoly spin-off released in 2021 with its own building and scoring rules; it does not require the classic Monopoly game.',
    },
  ),
]);

export const CLASSICS_SEEDS: NewGameSeed[] = [
  ...CARCASSONNE_BIG_BOX_SEEDS,
  ...CATAN_BIG_BOX_SEEDS,
  ...TI_E_SCRIS_FRUNT_SEEDS,
  ...JUMANJI_SEEDS,
  ...MONOPOLY_BUILDER_SEEDS,
];
