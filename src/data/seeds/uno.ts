import type { NewGameSeed } from '../game-seed';
import { buildFamilySeeds, type FamilyConfig, type SeedBrief } from './compact-seed';

const CONFIG: FamilyConfig = {
  artKey: 'cards-wild',
  palette: { bg: '#d94f3d', accent: '#efb640', ink: '#16231c', soft: '#fff3d6' },
  youtube: {
    id: 'SVHksNjjhUI',
    title: 'UNO - How To Play Correctly! - A Full Tutorial',
    channel: 'Watch It Played',
  },
  defaultPlayers: { min: 2, max: 10 },
  defaultPlayTime: { min: 30, max: 30 },
  defaultAge: 7,
  designer: 'Merle Robbins',
  publisher: 'Mattel',
  complexity: 1,
  categoriesRo: ['Familie', 'Cărți', 'Petrecere'],
  categoriesEn: ['Family', 'Card Game', 'Party'],
  descriptionRo:
    'Toate variantele UNO păstrează formula ușor de învățat a jocului clasic: potrivești culoarea, numărul sau simbolul, gestionezi cărțile speciale și încerci să rămâi primul fără cărți în mână.',
  descriptionEn:
    'Every UNO variant keeps the easy-to-learn core of the classic game: match colour, number or symbol, manage action cards and race to be the first player with an empty hand.',
  ruleRo:
    'Joacă o carte care se potrivește cu cea de sus prin culoare, număr sau simbol; dacă nu poți, trage din teanc conform regulii ediției și joacă imediat dacă este permis.',
  ruleEn:
    'Play a card matching the top discard by colour, number or symbol; if you cannot, draw according to the edition’s rule and play immediately when allowed.',
  componentsRo: [
    'Pachet de cărți UNO cu simboluri speciale și culori distincte',
    'Regulament ilustrat cu reguli pentru numărul de jucători',
  ],
  componentsEn: [
    'UNO deck with special symbols and distinct colours',
    'Illustrated rulebook covering the supported player counts',
  ],
  flowRo: [
    'Amestecă pachetul, împarte mâinile inițiale și întoarce prima carte ca punct de pornire.',
    'În sensul acelor de ceasornic, fiecare jucător joacă o carte potrivită sau trage, aplicând imediat efectele cărților speciale.',
    'Când un jucător rămâne cu o singură carte strigă „UNO!”, iar primul care scapă de toate cărțile câștigă runda.',
  ],
  flowEn: [
    'Shuffle the deck, deal the starting hands and turn the first card to start the discard pile.',
    'Going clockwise, each player plays a matching card or draws, resolving action-card effects immediately.',
    'When a player is down to one card they call “UNO!”, and the first player to empty their hand wins the round.',
  ],
  scoringRo: 'Câștigă runda primul jucător care rămâne fără cărți; la meciuri se pot aduna punctele cărților rămase în mâinile celorlalți.',
  scoringEn: 'The first player to empty their hand wins the round; in matches, players may tally the points left in opponents’ hands.',
  tipsRo: [
    'Păstrează o carte Wild pentru momentul în care nu mai ai nicio potrivire sau vrei să schimbi culoarea în favoarea ta.',
    'Nu te grăbi să joci Draw Two sau Skip: uneori este mai valoros să întrerupi jucătorul care are puține cărți.',
    'Anunță „UNO!” clar și imediat după ce ai jucat penultima carte, ca să nu primești penalitate.',
  ],
  tipsEn: [
    'Hold a Wild card for a moment when you have no match or want to shift the colour in your favour.',
    'Do not rush to play Draw Two or Skip: sometimes it is better to interrupt the player close to going out.',
    'Call “UNO!” clearly and immediately after playing your penultimate card to avoid a penalty.',
  ],
  mistakesRo: [
    'Să uiți să strigi „UNO!” după penultima carte sau să anunți prea târziu.',
    'Să joci Wild Draw Four când ai în mână o carte de aceeași culoare, acolo unde ediția impune verificarea.',
    'Să aplici regulile diferitelor ediții amestecate, de exemplu să impui stacking acolo unde nu este prevăzut.',
  ],
  mistakesEn: [
    'Forgetting to call “UNO!” after your penultimate card or calling too late.',
    'Playing Wild Draw Four while holding a card of the matching colour where the edition requires a check.',
    'Mixing rules from different editions, for example allowing stacking when the edition does not.',
  ],
  variantsRo: [
    'Pentru runde mai scurte se poate juca până la un număr stabilit de puncte sau cu o singură mână câștigătoare.',
    'Regulile de acumulare a penalităților și de întoarcere la dublu se stabilesc înainte de începutul jocului, în funcție de ediție.',
  ],
  variantsEn: [
    'For shorter sessions, play to an agreed point total or to a single winning hand.',
    'Agree on draw-stacking and two-player Reverse rules before starting, depending on the edition.',
  ],
  expansionNoteRo:
    'Extensie sau supliment pentru UNO: verifică jocul de bază indicat pe cutie înainte de a amesteca noile componente.',
  expansionNoteEn:
    'UNO expansion or add-on: check the base game listed on the box before mixing in the new components.',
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

const ADDONS: SeedBrief[] = [
  B(
    'uno-add-on-speed',
    'UNO Add-On: Speed',
    'Pachetul adaugă reguli și cărți de viteză pentru runde mai rapide și mai agitate.',
    'This add-on pack brings speed rules and cards for faster, more frantic rounds.',
    { kind: 'expansion', requires: 'UNO', age: 7 },
  ),
  B(
    'uno-add-on-swap',
    'UNO Add-On: Swap',
    'Pachetul Swap introduce schimburi de mâini și componente noi pentru și mai multă interacțiune.',
    'The Swap add-on introduces hand swaps and new components for extra player interaction.',
    { kind: 'expansion', requires: 'UNO', age: 7 },
  ),
  B(
    'uno-add-on-stack',
    'UNO Add-On: Stack',
    'Pachetul Stack extinde regulile de acumulare a penalităților cu cărți și opțiuni dedicate.',
    'The Stack add-on expands penalty-stacking rules with dedicated cards and options.',
    { kind: 'expansion', requires: 'UNO', age: 7 },
  ),
];

const GAMEPLAY: SeedBrief[] = [
  B('uno-flip', 'UNO Flip!', 'Cărțile au două fețe, iar o carte Flip întoarce pachetul pe partea întunecată cu penalități mai mari.', 'Cards are double-sided, and a Flip card turns the deck to the darker side with harsher penalties.', { year: 2019 }),
  B('uno-flip-attack', 'UNO Flip Attack', 'Combină cărțile cu două fețe cu lansatorul Attack pentru runde cu pedepse și mai spectaculoase.', 'Combines double-sided cards with the Attack launcher for rounds with even bigger punishments.', { year: 2024 }),
  B('uno-attack', 'UNO Attack!', 'Varianta electronică cu lansator care aruncă automat cărți în momentele nepotrivite.', 'The electronic variant with a launcher that fires cards at the worst possible moments.', { year: 1998 }),
  B('uno-attack-mega-hit', 'UNO Attack! Mega Hit', 'Lansatorul Mega Hit dozează cărțile în rafale și adaugă haos în fiecare tură.', 'The Mega Hit launcher fires cards in bursts and adds chaos to every turn.', { year: 2013 }),
  B('uno-attack-jurassic-world-dominion', 'UNO Attack! Jurassic World Dominion', 'Ediția Attack cu tematică Jurassic World Dominion și lansator de penalități.', 'An Attack edition themed around Jurassic World Dominion with a penalty launcher.', { year: 2022 }),
  B('uno-show-em-no-mercy', 'UNO Show ’Em No Mercy', 'Varianta fără milă: cumplări, acumulări, reguli eliminatoare și o finală brutală pentru ultimul rămas.', 'The ruthless version: draw-stacking, merciless rules, elimination and a brutal last-player finish.', { year: 2023, players: { min: 2, max: 6 }, playTime: { min: 40, max: 60 } }),
  B('uno-show-em-no-mercy-expansion', 'UNO Show ’Em No Mercy Expansion Pack', 'Pachetul adaugă și mai multe cărți crude și reguli pentru UNO Show ’Em No Mercy.', 'This pack adds even more brutal cards and rules for UNO Show ’Em No Mercy.', { kind: 'expansion', requires: 'UNO Show ’Em No Mercy', players: { min: 2, max: 6 } }),
  B('uno-show-em-no-mercy-attack', 'UNO Show ’Em No Mercy Attack', 'Combinație între Show ’Em No Mercy și lansatorul Attack, cu penalități extinse.', 'A crossover between Show ’Em No Mercy and the Attack launcher with expanded penalties.', { year: 2025, players: { min: 2, max: 6 }, playTime: { min: 40, max: 60 } }),
  B('uno-flex', 'UNO Flex!', 'Cărțile flexibile se pot juca și cu altă culoare grație simbolurilor flexibile.', 'Flex cards can change colour through flexible symbols and special rules.', { year: 2018 }),
  B('uno-all-wild', 'UNO All Wild', 'Fiecare carte este Wild, astfel că fiecare tură începe cu o decizie de culoare și blocare.', 'Every card is Wild, so every turn begins with a colour and block decision.', { year: 2020 }),
  B('uno-wild-twists', 'UNO Wild Twists', 'Toate cărțile au efecte alternative și reguli Wild care transformă fiecare potrivire.', 'Every card has alternate effects and Wild rules that change each match.', { year: 2023 }),
  B('uno-party', 'UNO Party!', 'Ediția pentru grupuri mari adaugă reguli de petrecere și cărți pentru până la zece jucători.', 'The big-group edition adds party rules and cards for up to ten players.', { year: 2018, players: { min: 4, max: 10 } }),
  B('uno-teams', 'UNO Teams!', 'Jucătorii formează echipe și împart mâinile pentru a se ajuta să iasă primii din joc.', 'Players form teams and share hands to help each other go out first.', { year: 2019, players: { min: 4, max: 10 } }),
  B('uno-quatro', 'UNO Quatro', 'Joc de așezare pe grilă în care potrivești culori și numere pe patru direcții.', 'A grid-placement game where you match colours and numbers in four directions.', { year: 2023, players: { min: 2, max: 4 }, playTime: { min: 20, max: 30 } }),
  B('uno-deluxe', 'UNO Deluxe', 'Ediția de lux a jocului clasic, cu componente durabile și cutie de colecție.', 'The deluxe edition of the classic game with durable components and a collector box.', { kind: 'edition' }),
  B('uno-remix', 'UNO Remix', 'Cărțile Remix permit schimbarea valorilor și adaptarea mâinii la fiecare tură.', 'Remix cards let you change values and adapt your hand every turn.', { year: 2019 }),
  B('uno-ultimate-marvel', 'UNO Ultimate Marvel', 'Ediția Marvel cu eroi, puteri speciale și cărți tematice pentru meciuri spectaculoase.', 'The Marvel edition features heroes, special powers and themed cards for spectacular matches.', { kind: 'edition' }),
  B('uno-play-with-pride', 'UNO Play with Pride', 'Ediția arc-en-ciel cu ambalaj și cărți în culorile mândriei, bazată pe regulile clasice.', 'A rainbow edition with Pride-coloured cards and packaging built on the classic rules.', { kind: 'edition' }),
  B('uno-50th-anniversary', 'UNO 50th Anniversary', 'Ediția aniversară de colecție care sărbătorește 50 de ani de UNO.', 'A collector anniversary edition celebrating 50 years of UNO.', { kind: 'edition' }),
  B('uno-triple-play', 'UNO Triple Play', 'Trei teancuri și un dispozitiv electronic care decid ce teancuri sunt active în fiecare tură.', 'Three discard piles and an electronic unit determine which piles are active each turn.', { year: 2020, players: { min: 2, max: 6 } }),
  B('uno-flip-express', 'UNO Flip Express', 'Versiune compactă de călătorie a lui UNO Flip, cu cărți cu două fețe și runde rapide.', 'A compact travel version of UNO Flip with double-sided cards and quick rounds.'),
  B('uno-showdown-supercharged', 'UNO Showdown Supercharged', 'Ediția Showdown cu un dispozitiv electronic și provocări rapide între jucători.', 'The Showdown edition with an electronic unit and fast challenges between players.', { players: { min: 2, max: 6 } }),
  B('uno-electronic', 'UNO Electronic', 'Ediția electronică adaugă sunete și efecte care semnalează UNO, penalitățile și schimbările de direcție.', 'The electronic edition adds sounds and effects for UNO calls, penalties and direction changes.'),
  B('uno-express', 'UNO Express', 'Format de călătorie cu pachet compact și reguli simplificate pentru runde rapide.', 'A travel format with a compact deck and simplified rules for fast rounds.'),
  B('uno-wild-jackpot', 'UNO Wild Jackpot', 'Fiecare Wild declanșează un jackpot cu recompense și penalități pentru toți jucătorii.', 'Each Wild triggers a jackpot with rewards and penalties for all players.', { players: { min: 2, max: 6 } }),
  B('uno-tiki-twist', 'UNO Tiki Twist', 'Ediția cu tematică tropicală introduce jetoane și reguli Tiki care răsucesc jocul.', 'The tropical Tiki edition introduces tokens and rules that twist the game.'),
  B('uno-dare', 'UNO Dare', 'Combină UNO cu provocări de curaj: cărțile Dare îți pot cere să îndeplinești sarcini amuzante.', 'Combines UNO with dares: Dare cards can ask you to complete funny challenges.', { age: 13 }),
  B('uno-dare-adults-only', 'UNO Dare Adults Only', 'Versiunea pentru adulți a lui UNO Dare, cu provocări îndrăznețe și conținut 18+.', 'The adults-only version of UNO Dare with bold dares and 18+ content.', { age: 18 }),
  B('uno-royal-revenge', 'UNO Royal Revenge', 'Regalii și răzbunarea vin la masă: cărți speciale pentru schimburi și pedepse regale.', 'Royals and revenge join the table with special cards for swaps and royal penalties.'),
  B('uno-moo', 'UNO Moo', 'Versiunea pentru cei mici cu animale de fermă, culori și potriviri simple.', 'The preschool version with farm animals, colours and simple matching.', { players: { min: 2, max: 5 }, playTime: { min: 15, max: 15 }, age: 3 }),
  B('uno-power-grab', 'UNO Power Grab', 'Cărțile de putere permit să furi cărți sau să controlezi teancul în favoarea ta.', 'Power cards let you steal cards or control the draw pile in your favour.'),
  B('uno-blast', 'UNO Blast', 'Ediția cu explozii de culoare și cărți speciale care schimbă rapid ritmul rundei.', 'An edition with colour blasts and special cards that quickly change the pace.'),
  B('uno-dice', 'UNO Dice', 'Versiunea cu zaruri a lui UNO: arunci zarurile și potrivești culorile pentru a scăpa de cărți.', 'The dice version of UNO: roll the dice and match colours to shed your cards.', { players: { min: 2, max: 10 }, playTime: { min: 20, max: 30 } }),
  B('uno-reflex', 'UNO Reflex', 'Joc electronic de reflexe în care trebuie să apeși la momentul potrivit când se aprinde culoarea.', 'An electronic reflex game where you tap at the right moment when the colour lights up.', { players: { min: 2, max: 6 }, playTime: { min: 20, max: 20 } }),
  B('uno-roboto', 'UNO Roboto', 'RoboBot dictează reguli și schimbări de sens, transformând fiecare rundă într-o surpriză.', 'RoboBot calls rules and direction changes, turning every round into a surprise.', { players: { min: 2, max: 6 }, playTime: { min: 20, max: 30 } }),
  B('uno-spin', 'UNO Spin', 'Include un spinner care decide câte cărți tragi sau ce culoare trebuie să urmezi.', 'Includes a spinner that decides how many cards you draw or which colour to follow.'),
  B('uno-spin-to-go', 'UNO Spin To Go', 'Versiune de călătorie cu spinner integrat și pachet compact.', 'A travel version with an integrated spinner and compact deck.'),
  B('uno-tippo', 'UNO Tippo', 'Joc de echilibru cu cărți UNO: construiește un turn fără să-l dărâmi.', 'A UNO balancing game: build a tower without knocking it down.', { players: { min: 2, max: 6 }, playTime: { min: 15, max: 20 } }),
  B('uno-h2o', 'UNO H2O', 'Cărțile rezistente la apă permit jocul la piscină sau pe plajă fără grija deteriorării.', 'Waterproof cards let you play at the pool or beach without worrying about damage.'),
  B('uno-flash', 'UNO Flash', 'Ediția electronică rapidă cu lumini și sunete care marchează momentele cheie.', 'A fast electronic edition with lights and sounds marking key moments.', { players: { min: 2, max: 6 } }),
  B('uno-blitzo', 'UNO Blitzo', 'Joc de viteză în care jucătorii trebuie să potrivească rapid cărțile și să scape primii.', 'A speed game where players must match cards quickly and go out first.'),
  B('uno-bingo', 'UNO Bingo', 'Combinație între bingo și UNO, cu cartele și cărți de apelat pentru potriviri rapide.', 'A mix of bingo and UNO with cards and callers for fast matches.', { players: { min: 2, max: 6 }, playTime: { min: 20, max: 30 } }),
  B('uno-madness', 'UNO Madness', 'Reguli haotice, schimbări de culoare și cărți-surpriză pentru grupuri energice.', 'Chaotic rules, colour changes and surprise cards for energetic groups.'),
  B('uno-hearts', 'UNO Hearts', 'Versiunea cu tematică a inimilor, cu potriviri și cărți speciale pentru runde pline de culoare.', 'A heart-themed version with matching and special cards for colourful rounds.'),
  B('uno-giant', 'UNO Giant / King Size', 'Cărți supradimensionate pentru joc la podea, la petreceri și la evenimente.', 'Oversized cards for floor play, parties and events.', { kind: 'edition' }),
  B('uno-stacko', 'UNO Stacko', 'Joc de îndemânare cu blocuri UNO: scoate și așază piese fără să dărâmi turnul.', 'A UNO dexterity game: remove and stack blocks without toppling the tower.', { players: { min: 2, max: 10 }, playTime: { min: 15, max: 20 }, age: 6 }),
  B('uno-rummy-up', 'UNO Rummy Up', 'Combină UNO cu rummy: formează serii și seturi pentru a-ți reduce mâna.', 'Combines UNO with rummy: form runs and sets to reduce your hand.', { players: { min: 2, max: 4 }, playTime: { min: 30, max: 30 } }),
  B('uno-junior', 'UNO Junior', 'Versiunea simplificată pentru copii mici, cu potriviri de imagini și numere.', 'The simplified version for young children with picture and number matching.', { players: { min: 2, max: 4 }, playTime: { min: 15, max: 15 }, age: 3 }),
  B('uno-wild-tiles', 'UNO Wild Tiles', 'Joc de așezare cu țigle și simboluri Wild, în care potrivești culorile pe rând.', 'A tile-laying game with Wild symbols where you match colours in turn.', { players: { min: 2, max: 4 }, playTime: { min: 20, max: 30 } }),
  B('uno-dominoes', 'UNO Dominoes', 'Domino-uri colorate UNO care se potrivesc prin culoare sau număr.', 'Colourful UNO dominoes matched by colour or number.', { players: { min: 2, max: 4 }, playTime: { min: 20, max: 30 } }),
  B('uno-golf', 'UNO Golf / UNO Zero', 'Variantă cu scor de golf în care carte fără valoare sau zerourile aduc cele mai bune rezultate.', 'A golf-scoring variant where low-value cards and zeros give the best results.', { players: { min: 2, max: 6 } }),
  B('uno-duo', 'UNO Duo', 'Joc special pentru doi jucători, cu reguli dedicate și cărți pentru dueluri rapide.', 'A dedicated two-player game with special rules and cards for fast duels.', { players: { min: 2, max: 2 }, playTime: { min: 15, max: 20 } }),
  B('uno-championship-tournament', 'UNO Championship Series Tournament Set', 'Set pentru turnee și joc competitiv, cu reguli oficiale și componente pentru meciuri organizate.', 'A tournament set for organised play with official rules and competitive components.', { kind: 'edition' }),
  B('uno-championship-expanded', 'UNO Championship Series Expanded Tournament Set', 'Versiunea extinsă a setului de turneu, cu mai multe carduri și opțiuni pentru evenimente mari.', 'The expanded tournament set with more cards and options for large events.', { kind: 'edition' }),
  B('uno-liars', "Liar's UNO", 'Joc de bluff în care poți ascunde ce carte ai jucat și poți provoca pe ceilalți să te suspecteze.', 'A bluffing game where you can hide which card you played and dare others to doubt you.', { year: 2024 }),
  B('uno-pop', 'UNO Pop', 'Versiunea cu bile și capsulă pop pentru runde rapide și tactile.', 'A version with balls and a pop capsule for fast, tactile rounds.', { players: { min: 2, max: 6 }, playTime: { min: 20, max: 30 } }),
  B('uno-go', 'UNO Go!', 'Format compact și rapid de UNO, gândit pentru drumuri și pauze scurte.', 'A compact, fast UNO format designed for travel and short breaks.'),
  B('uno-elite', 'UNO Elite', 'Ediția premium cu cărți de calitate superioară și cutie de colecție.', 'A premium edition with higher-quality cards and a collector box.', { kind: 'edition' }),
  B('uno-house-rules', 'UNO House Rules', 'Setul care pune în valoare regulile casei: jucătorii pot alege variante și reguli proprii.', 'A set that celebrates house rules: players can choose variants and their own tweaks.'),
  B('uno-retro', 'UNO Retro', 'Ediția cu design nostalgic, inspirată de aspectul primelor pachete UNO.', 'A nostalgic edition inspired by the look of the earliest UNO decks.', { kind: 'edition' }),
  B('uno-gold', 'UNO Gold', 'Ediția aurie de colecție, cu finisaje speciale și cutie elegantă.', 'A gold collector edition with special finishes and an elegant box.', { kind: 'edition' }),
  B('uno-platinum', 'UNO Platinum', 'Ediția platinum premium, cu componente de colecție și prezentare de lux.', 'A premium platinum edition with collector components and luxury presentation.', { kind: 'edition' }),
  B('uno-80th-ruby-red', 'UNO 80th Ruby Red', 'Ediția rubiniu aniversară pentru 80 de ani, cu design de colecție.', 'An 80th-anniversary ruby edition with collectible design.', { kind: 'edition' }),
  B('uno-left-hand', 'UNO Left Hand', 'Ediția pentru stângaci, cu cărți și simboluri gândite pentru jocul cu mâna stângă.', 'A left-handed edition with cards and symbols designed for left-hand play.', { kind: 'edition' }),
];

const THEMED: Array<[string, string, string, string]> = [
  ['uno-super-mario', 'UNO Super Mario', 'Aventura Super Mario ajunge în UNO, cu personaje, puteri și cărți tematice din Regatul Ciupercă.', 'The Super Mario adventure comes to UNO with characters, powers and themed cards from the Mushroom Kingdom.'],
  ['uno-mario-kart', 'UNO Mario Kart', 'Cursele Mario Kart transformă fiecare tură într-o cursă pentru prima ieșire din joc.', 'Mario Kart races turn every turn into a dash to be first out of cards.'],
  ['uno-minecraft', 'UNO Minecraft', 'Creeperi, resurse și crafting în ediția UNO Minecraft pentru jucători de toate vârstele.', 'Creepers, resources and crafting in the UNO Minecraft edition for players of all ages.'],
  ['uno-star-wars', 'UNO Star Wars', 'Ediția Star Wars aduce personaje, nave și cărți speciale din galaxia îndepărtată.', 'The Star Wars edition brings characters, ships and special cards from a galaxy far, far away.'],
  ['uno-harry-potter', 'UNO Harry Potter', 'Magie, case și cărți speciale în ediția UNO Harry Potter pentru vrăjitori și mugli.', 'Magic, houses and special cards in the UNO Harry Potter edition for witches, wizards and Muggles.'],
  ['uno-dragon-ball-z', 'UNO Dragon Ball Z', 'Luptători, energii și cărți tematice Dragon Ball Z pentru dueluri pline de putere.', 'Fighters, energy and Dragon Ball Z themed cards for high-powered duels.'],
  ['uno-one-piece', 'UNO One Piece', 'Echipa Straw Hat și căutarea comorii în ediția UNO One Piece.', 'The Straw Hat crew and the treasure hunt in the UNO One Piece edition.'],
  ['uno-f1', 'UNO F1', 'Viteză, echipe și cărți de curse în ediția oficială UNO Formula 1.', 'Speed, teams and racing cards in the official UNO Formula 1 edition.'],
  ['uno-wwe', 'UNO WWE', 'Superstars, intrări spectaculoase și cărți tematice WWE în fiecare rundă.', 'WWE Superstars, spectacular entrances and themed cards in every round.'],
  ['uno-nfl', 'UNO NFL', 'Echipe, culori și cărți tematice NFL pentru iubitorii de fotbal american.', 'NFL teams, colours and themed cards for American football fans.'],
  ['uno-amazing-spider-man', 'UNO Amazing Spider-Man', 'Peter Parker și eroii Marvel într-o ediție UNO plină de acțiune.', 'Peter Parker and Marvel heroes in an action-packed UNO edition.'],
  ['uno-batman', 'UNO Batman', 'Gotham, eroi și cărți tematice Batman pentru runde cu multă strategie.', 'Gotham, heroes and Batman-themed cards for rounds full of strategy.'],
  ['uno-barbie', 'UNO Barbie', 'Universul Barbie, culori pastelate și cărți tematice pentru o seară distractivă.', 'The Barbie world, pastel colours and themed cards for a fun game night.'],
  ['uno-wicked', 'UNO Wicked', 'Elphaba, Glinda și lumea Oz în ediția UNO Wicked.', 'Elphaba, Glinda and the world of Oz in the UNO Wicked edition.'],
  ['uno-wednesday', 'UNO Wednesday', 'Academia Nevermore și familia Addams în ediția UNO Wednesday.', 'Nevermore Academy and the Addams family in the UNO Wednesday edition.'],
  ['uno-beetlejuice', 'UNO Beetlejuice', 'Spirite, haz și personaje din Beetlejuice într-o ediție UNO de colecție.', 'Spirits, laughs and Beetlejuice characters in a collectible UNO edition.'],
  ['uno-kpop-demon-hunters', 'UNO KPop Demon Hunters', 'Demonii și idoli KPop se întâlnesc în ediția UNO KPop Demon Hunters.', 'Demons and KPop idols meet in the UNO KPop Demon Hunters edition.'],
  ['uno-masters-of-the-universe', 'UNO Masters of the Universe', 'Eternia, eroii și răufăcătorii în UNO Masters of the Universe.', 'Eternia, heroes and villains in UNO Masters of the Universe.'],
  ['uno-disney-toy-story-5', 'UNO Disney Pixar Toy Story 5', 'Woody, Buzz și jucăriile revin în ediția UNO Toy Story 5.', 'Woody, Buzz and the toys return in the UNO Toy Story 5 edition.'],
  ['uno-moana-2', 'UNO Moana 2', 'Oceanul, insulele și eroii din Moana 2 în ediția UNO tematică.', 'The ocean, islands and heroes of Moana 2 in a themed UNO edition.'],
  ['uno-lilo-stitch', 'UNO Lilo & Stitch', 'Ohana înseamnă familie: Lilo și Stitch aduc cărți tematice în UNO.', 'Ohana means family: Lilo and Stitch bring themed cards to UNO.'],
  ['uno-jurassic-world-rebirth', 'UNO Jurassic World Rebirth', 'Dinozauri și expediții în ediția UNO Jurassic World Rebirth.', 'Dinosaurs and expeditions in the UNO Jurassic World Rebirth edition.'],
  ['uno-avatar', 'UNO Fandom Avatar', 'Ediția Fandom dedicată universului Avatar, cu artă tematică și cărți speciale.', 'A Fandom edition dedicated to the Avatar universe with themed art and special cards.'],
  ['uno-elf', 'UNO Fandom Elf', 'Buddy și spiritele Crăciunului în ediția Fandom Elf.', 'Buddy and Christmas elves in the Fandom Elf edition.'],
  ['uno-gremlins', 'UNO Fandom Gremlins', 'Mogwai și gremlinii într-o ediție tematică plină de surprize.', 'Mogwai and the gremlins in a themed edition full of surprises.'],
  ['uno-nightmare-before-christmas', 'UNO Fandom The Nightmare Before Christmas', 'Halloween Town și Crăciunul lui Jack Skellington în ediția Fandom.', 'Halloween Town and Jack Skellington’s Christmas in a Fandom edition.'],
  ['uno-zelda', 'UNO Zelda', 'Legend of Zelda și eroii Hyrule în ediția UNO pentru fani.', 'The Legend of Zelda and the heroes of Hyrule in an UNO edition for fans.'],
];

const DOS: SeedBrief[] = [
  B('dos', 'DOS', 'Spin-off-ul oficial UNO cu două teancuri: potrivește culorile sau numerele și scapă de cărți.', 'The official UNO spin-off with two discard piles: match colours or numbers and shed your cards.', { kind: 'spin-off', year: 2018 }),
  B('dos-second-edition', 'DOS Second Edition', 'Ediția a doua DOS rafinează regulile cu două teancuri și adaugă noi cărți de acțiune.', 'The second edition of DOS refines the two-pile rules and adds new action cards.', { kind: 'spin-off', year: 2024 }),
];

const themed = THEMED.map(([slug, name, ro, en]) =>
  B(slug, name, ro, en, { kind: 'edition' }),
);

export const UNO_SEEDS: NewGameSeed[] = buildFamilySeeds(CONFIG, [
  ...ADDONS,
  ...GAMEPLAY,
  ...themed,
  ...DOS,
]);
