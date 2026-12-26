import type { NewGameSeed } from '../game-seed';

/** Jocuri de bază adăugate în al doilea lot: Saboteur: The Lost Mines, Pandemic, Poker, Taboo, Alias. */
export const BASE_B_SEEDS: NewGameSeed[] = [
  {
    slug: 'saboteur-lost-mines',
    players: { min: 3, max: 9 },
    playTime: { min: 45, max: 45 },
    age: 10,
    year: 2015,
    designer: 'Frédéric Moyersoen',
    publisher: 'AMIGO',
    complexity: 2,
    artKey: 'dwarves',
    palette: { bg: '#3b2a20', accent: '#d8a33c', ink: '#1b120c', soft: '#f4e6c8' },
    youtube: {
      id: 'aaatgZhBB9Q',
      title: 'How to Play Board Game - Saboteur: The Lost Mines',
      channel: 'RWHShadow',
    },
    ro: {
      name: 'Saboteur: The Lost Mines',
      aliases: [
        'saboteur the lost mines',
        'saboteur: the lost mines',
        'saboteur lost mines',
        'saboteur minereurile pierdute',
        'minereurile pierdute',
        'pitici sapatori',
      ],
      tagline: 'Pitici pe muchie de cuțit: extinde galeriile, scoate comorile și demască trădătorii din clanul tău.',
      description:
        'Saboteur: The Lost Mines este un joc autonom din universul Saboteur: fiecare pitic aparține unui clan, dar rolul secret poate fi loial, egoist sau sabotor. Construiți împreună drumuri prin galerii, biruiți capcane și troli, deschideți minele cu aur, argint și pietre prețioase, apoi împărțiți comoara după clanuri. Cine strânge cei mai mulți puncte de victorie după două runde câștigă.',
      complexityLabel: 'Ușor',
      categories: ['Deducție', 'Trădare', 'Familie', 'Cărți'],
      components: [
        '40 cărți de drum și 23 cărți de acțiune, plus 2 cărți de start și 10 cărți de identitate secrete ale piticilor',
        '4 plăci de mină (trei cu comori și una păzită de dragon), 12 cărți de comoară, 1 jeton cu dragon',
        '10 pitici cu suporturi, 1 marcaj de prim jucător și regulament',
      ],
      setup: [
        'Amestecă separat cărțile de drum/acțiune, cărțile de identitate și plăcile de mină; pune comoara pe trei teancuri în funcție de simbol.',
        'Așază cele 2 cărți de start în centrul mesei, cu plăcile de mină și teancurile de comori la îndemână.',
        'Împarte câte o identitate secretă și un pitic fiecărui jucător; fiecare trebuie să aibă o identitate de clan diferită.',
        'Amestecă cele 63 de cărți de drum și acțiune, pune 10 deoparte în cutie, apoi împarte 5 cărți fiecărui jucător (4 dacă sunteți 7–9) și stabilește primul jucător.',
      ],
      turns: [
        {
          title: '1. Joacă sau aruncă o carte',
          text: 'În fiecare tură poți juca o carte de drum sau de acțiune potrivită, ori poți renunța la cărți pentru a-ți reîmprospăta mâna; cartea de acțiune are două opțiuni și alegi una singură.',
        },
        {
          title: '2. Mișcă piticul',
          text: 'După ce ai jucat sau ai aruncat cărți, mută-ți piticul până la 3 cărți de-a lungul drumurilor deja construite, fără să treci prin obstacole neînlăturate, troli sau pietre.',
        },
        {
          title: '3. Deschide o mină',
          text: 'Dacă ajungi pe o mină nedescoperită, întoarce placa și oprește mișcarea acolo; primești o comoară potrivită, iar dacă rămâi pe mină până la finalul următoarei ture mai iei una.',
        },
        {
          title: '4. Trage cărți și continuă',
          text: 'La finalul turei tragi din teanc până ajungi la mâna de 5 cărți; runda se încheie când se epuizează teancul, când toate comorile au fost luate sau când nicio mină nu mai poate fi atinsă.',
        },
      ],
      rules: [
        {
          title: 'Roluri secrete',
          text: 'Piticii loiali vor ca ambele echipe/clanuri să prospere, cei egoiști păstrează tot ce găsesc pentru ei, iar sabotorii lucrează pentru clanul advers și pot pune bețe în roate.',
        },
        {
          title: 'Obstacole, troli și capcane',
          text: 'Un obstacol se înlătură doar cu unealta potrivită; trolul blochează legătura pe care stă, iar capcana te costă o carte aruncată la întâmplare de vecinul din stânga.',
        },
        {
          title: 'Campfire și ritm',
          text: 'Dacă începi mișcarea pe un campfire poți merge până la 5 cărți; fără cărți în mână la începutul turei nu te poți mișca și pierzi tura.',
        },
        {
          title: 'Finalul rundei',
          text: 'După ce se termină runda îți dezvălui identitatea; piticii egoiști păstrează valoarea comorilor proprii, ceilalți împart comoara pe clanuri, iar sabotorii se alătură clanului opus.',
        },
      ],
      scoring: [
        'Pitici egoiști primesc valoarea comorilor adunate personal; restul membrilor unui clan împart punctele totale ale comorii clanului, restul mergând la cel care a adus cea mai valoroasă comoară.',
        'Deținătorul jetonului cu dragon pierde 2 puncte de victorie din runda respectivă (sau doar 1 dacă avea mai puțin de 2).',
        'Se joacă două runde, apoi câștigă jucătorul cu cele mai multe puncte de victorie cumulate.',
      ],
      tips: [
        'Urmărește cine construiește drumuri spre mine și cine le blochează: tiparul mișcărilor trădează rapid sabotorii.',
        'Nu deschide toate minele singur dacă ai o identitate egoistă; lasă și pe alții să investească efort, apoi revendică tu comoara.',
        'Salvează o unealtă pentru trol sau capcană înainte să intri în galeria adâncă.',
      ],
      mistakes: [
        'Să crezi că sabotorii câștigă separat: la punctaj ei se alătură clanului advers, deci trebuie să citești corect interesele.',
        'Să uiți că una dintre cele patru mine este păzită de dragon și nu conține comoară.',
        'Să nu respecți limita de mișcare de 3 cărți sau să încerci să treci prin obstacole neînlăturate.',
      ],
      variants: [
        'Puteți juca o singură rundă pentru o partidă scurtă sau trei runde dacă doriți un câștigător mai clar.',
        'Grupoasele pot alege să joace fără rolurile egoiste, păstrând doar pitici loiali și sabotori.',
      ],
      note: 'Joc autonom în universul Saboteur; nu are nevoie de Saboteur de bază, deși reia tema piticilor și a drumurilor.',
    },
    en: {
      name: 'Saboteur: The Lost Mines',
      aliases: ['saboteur lost mines', 'lost mines', 'dwarf mining game'],
      tagline: 'Dwarves on a knife edge: extend the galleries, haul out the treasure and unmask the traitors in your clan.',
      description:
        'Saboteur: The Lost Mines is a standalone game in the Saboteur universe: every dwarf belongs to a clan, but their secret role may be loyal, selfish or a saboteur. Build paths through the galleries together, overcome traps and trolls, open the gold, silver and gem mines, then divide the loot by clan. The player with the most victory points after two rounds wins.',
      complexityLabel: 'Easy',
      categories: ['Deduction', 'Betrayal', 'Family', 'Card Game'],
      components: [
        '40 path cards and 23 action cards, plus 2 starting cards and 10 secret dwarf identity cards',
        '4 mine tiles (three with treasure and one guarded by the dragon), 12 treasure cards, 1 dragon token',
        '10 dwarf figures with bases, 1 starting-player marker and the rulebook',
      ],
      setup: [
        'Shuffle the path/action cards, identity cards and mine tiles separately; sort the treasure cards into three face-down stacks by symbol.',
        'Place the 2 starting cards in the centre of the table, with the mine tiles and treasure stacks within reach.',
        'Deal one secret identity card and one dwarf figure to each player; each player should belong to a different clan where possible.',
        'Shuffle the 63 path and action cards, return 10 to the box, then deal 5 cards to each player (4 with 7–9 players) and choose the starting player.',
      ],
      turns: [
        {
          title: '1. Play or discard a card',
          text: 'On your turn you may play a matching path or action card, or discard cards to refresh your hand; each action card offers two options and you choose only one.',
        },
        {
          title: '2. Move your dwarf',
          text: 'After playing or discarding, move your dwarf up to 3 cards along paths already built, without crossing unresolved obstacles, trolls or rocks.',
        },
        {
          title: '3. Open a mine',
          text: 'If you reach an unexplored mine, flip its tile and stop there; take the matching treasure, and if you remain on the mine until the end of your next turn you take another.',
        },
        {
          title: '4. Draw cards and continue',
          text: 'At the end of your turn draw back up to 5 cards; the round ends when the draw pile is empty, all treasures are taken, or no mine can be reached any more.',
        },
      ],
      rules: [
        {
          title: 'Secret roles',
          text: 'Loyal dwarves want both clans to prosper, selfish dwarves keep whatever they collect for themselves, and saboteurs work for the opposing clan and can hinder progress.',
        },
        {
          title: 'Obstacles, trolls and traps',
          text: 'An obstacle is removed only with the right tool; a troll blocks the connection it sits on, and a trap costs you a random card discarded by the player on your left.',
        },
        {
          title: 'Campfires and movement',
          text: 'Starting your move on a campfire lets you move up to 5 cards; with no cards in hand at the start of your turn you cannot move and lose the turn.',
        },
        {
          title: 'End of the round',
          text: 'Reveal identities when the round ends: selfish dwarves score their own treasure, everyone else pools treasure by clan, and saboteurs join the opposite clan for scoring.',
        },
      ],
      scoring: [
        'Selfish dwarves score the value of treasures they collected themselves; the other members of a clan split its pooled treasure points, with leftovers going to the player who collected the most valuable treasure.',
        'The holder of the dragon token loses 2 victory points from that round (or only 1 if they had fewer than 2).',
        'Play two rounds, then the player with the most total victory points wins.',
      ],
      tips: [
        'Watch who builds toward mines and who blocks them: movement patterns quickly expose saboteurs.',
        'Do not open every mine alone if you are selfish; let others invest effort, then claim the treasure yourself.',
        'Keep a tool card for a troll or trap before heading deep into a gallery.',
      ],
      mistakes: [
        'Thinking saboteurs score separately: when scoring they join the opposing clan, so read everyone’s incentives carefully.',
        'Forgetting that one of the four mines is guarded by the dragon and holds no treasure.',
        'Ignoring the 3-card movement limit or trying to cross unresolved obstacles.',
      ],
      variants: [
        'Play a single round for a quick game, or three rounds for a clearer overall winner.',
        'Groups can leave out the selfish roles and play with only loyal dwarves and saboteurs.',
      ],
      note: 'A standalone game in the Saboteur universe; it does not require the original Saboteur, though it revisits the dwarves-and-paths theme.',
    },
  },
  {
    slug: 'pandemic',
    players: { min: 2, max: 4 },
    playTime: { min: 45, max: 45 },
    age: 8,
    year: 2008,
    designer: 'Matt Leacock',
    publisher: 'Z-Man Games',
    complexity: 3,
    artKey: 'virus',
    palette: { bg: '#102f3a', accent: '#38a3a5', ink: '#07161b', soft: '#e6f7f4' },
    youtube: {
      id: 'ojkScPkdgsk',
      title: 'Pandemic - How To Play',
      channel: 'Watch It Played',
    },
    ro: {
      name: 'Pandemic',
      aliases: ['pandemie', 'pandemic board game', 'pandemic cooperativ'],
      tagline: 'Echipă de specialiști contra ceasului: oprește patru boli înainte ca lumea să fie copleșită.',
      description:
        'Pandemic este jocul cooperativ în care doi până la patru jucători formează o echipă de specialiști ce luptă împotriva a patru boli globale. Vă deplasați între orașe, tratați cuburi de infecție, construiți stații de cercetare și descoperiți leacuri, în timp ce cărțile de epidemiologie accelerează răspândirea. Câștigați împreună doar dacă vindecați toate cele patru boli; pierdeți dacă apar 8 focare, se termină cuburile unei boli sau se epuizează cărțile jucătorilor.',
      complexityLabel: 'Mediu',
      categories: ['Cooperativ', 'Strategie', 'Știință', 'Familie'],
      components: [
        '48 de cărți de oraș, 48 de cărți de infecție, 6 cărți de epidemie și 5 cărți de evenimente',
        '7 cărți de rol cu pioni, 4 markere de leac, 4 stații de cercetare, markere pentru focare și rata de infecție',
        '96 de cuburi de boală (24 roșii, albastre, negre și galbene), 1 tablă cu harta lumii și regulament',
      ],
      setup: [
        'Alegeți un nivel de dificultate (4, 5 sau 6 cărți de epidemie) și amestecați-le în teancul de cărți de oraș; împărțiți apoi cărțile jucătorilor.',
        'Fiecare jucător ia un rol la întâmplare, pionul și cartea de rol corespunzătoare, apoi se așază la Atlanta, unde există prima stație de cercetare.',
        'Amestecă teancul de infecție, întoarce 9 cărți și pune câte 3 cuburi în fiecare oraș indicat, apoi amestecă acele cărți înapoi în teancul de infecție.',
        'Pune markerele de focare și de rată a infecției pe valorile inițiale, iar cele 4 markere de leac lângă tablă; fiecare jucător trage 4 cărți de oraș (2 dacă jucăți doar în 2).',
      ],
      turns: [
        {
          title: '1. Fă 4 acțiuni',
          text: 'În fiecare tură ai exact 4 acțiuni: te poți deplasa cu un pas, trata boala din orașul tău, construi o stație de cercetare, schimba o carte cu un jucător aflat în același oraș sau descoperi un leac la o stație.',
        },
        {
          title: '2. Trage 2 cărți',
          text: 'Tragi două cărți de oraș; dacă apare o carte Epidemic, crește rata infecției, infectează orașul de jos al teancului de infecție cu 3 cuburi și amestecă teancul de infecție aruncat înapoi deasupra.',
        },
        {
          title: '3. Infectează orașele',
          text: 'Întoarce atâtea cărți de infecție câte indică rata actuală a infecției; fiecare carte primește un cub. Dacă un oraș ajunge la al patrulea cub de aceeași boală, izbucnește un focar care răspândește câte un cub în toate orașele conectate.',
        },
        {
          title: '4. Verifică finalul',
          text: 'Câștigați imediat dacă descoperiți al patrulea leac; pierdeți dacă ajungeți la 8 focare, dacă un cub dintr-o boală se termină sau dacă nu mai aveți cărți de tras.',
        },
      ],
      rules: [
        {
          title: 'Descoperirea leacului',
          text: 'La o stație de cercetare, aruncă 5 cărți de oraș de aceeași culoare pentru a vindeca boala respectivă; după vindecare, poți elimina toate cuburile acelei boli din oraș cu o singură acțiune.',
        },
        {
          title: 'Focare în lanț',
          text: 'Cubul care depășește limita de 3 declanșează un focar în oraș; fiecare vecin primește câte un cub, ceea ce poate provoca focare în lanț. Fiecare focar avansează markerul de focare.',
        },
        {
          title: 'Rolurile specialiștilor',
          text: 'Fiecare rol are o abilitate unică: Cercetătorul descoperă leacul cu 4 cărți, Medicii vindecă toate cuburile, omul de știință poate juca cărți în afara turei și alții își optimizează mișcarea sau schimbul de cărți.',
        },
        {
          title: 'Schimbul de cărți',
          text: 'Poți da sau lua o carte de oraș doar de la un jucător aflat în același oraș, cu excepția abilităților care permit altfel; mâna maximă este de 7 cărți la finalul turei.',
        },
      ],
      scoring: [
        'Pandemic nu folosește puncte: echipa câștigă împreună în momentul descoperirii celui de-al patrulea leac.',
        'Dificultatea se măsoară prin numărul de cărți de epidemie: 4 pentru începători, 5 pentru intermediar, 6 pentru expert.',
      ],
      tips: [
        'Planificați împreună ordinea acțiunilor: o singură acțiune de tratare bine țintită poate preveni un focar în lanț.',
        'Nu lăsați un oraș la 3 cuburi fără să știți când urmează în teancul de infecție; cărțile aruncate se văd și pot fi urmărite.',
        'Concentrați cărțile de o culoare la un singur jucător și apropiați-vă de o stație de cercetare înainte de a strânge setul complet.',
      ],
      mistakes: [
        'Să uitați că un focar se declanșează la al patrulea cub, nu la al cincilea, și că focarele în lanț pot avansa rapid markerul.',
        'Să risipiți acțiunile mutându-vă fără plan sau construind prea multe stații de cercetare devreme.',
        'Să uitați să extrageți cărțile de oraș din joc când sunt folosite pentru leac sau să depășiți limita de 7 cărți în mână.',
      ],
      variants: [
        'Modul solo permite unui singur jucător să controleze mai multe roluri sau un rol dublu, cu reguli speciale de mână.',
        'Puteți introduce rolurile și provocările din expansiunile On the Brink, In the Lab sau State of Emergency pentru dificultate suplimentară.',
      ],
    },
    en: {
      name: 'Pandemic',
      aliases: ['pandemic board game', 'cooperative disease game'],
      tagline: 'A specialist team against the clock: stop four diseases before the world is overwhelmed.',
      description:
        'Pandemic is the cooperative game in which two to four players form a team of specialists fighting four global diseases. Travel between cities, treat infection cubes, build research stations and discover cures while Epidemic cards accelerate the spread. You win together only by curing all four diseases; you lose if there are 8 outbreaks, a disease runs out of cubes, or the player deck runs dry.',
      complexityLabel: 'Medium',
      categories: ['Cooperative', 'Strategy', 'Science', 'Family'],
      components: [
        '48 city cards, 48 infection cards, 6 Epidemic cards and 5 Event cards',
        '7 role cards with pawns, 4 cure markers, 4 research stations, outbreak and infection-rate markers',
        '96 disease cubes (24 each red, blue, black and yellow), 1 world map board and the rulebook',
      ],
      setup: [
        'Choose a difficulty (4, 5 or 6 Epidemic cards) and shuffle them into the player deck; then deal the player cards.',
        'Each player takes a random role card, its matching pawn and card, and places the pawn in Atlanta, where the first research station sits.',
        'Shuffle the infection deck, flip 9 cards and place 3 cubes in each named city, then shuffle those cards back into the infection deck.',
        'Set the outbreak and infection-rate markers to their starting values, place the 4 cure markers beside the board, and deal 4 city cards to each player (2 in a two-player game).',
      ],
      turns: [
        {
          title: '1. Take 4 actions',
          text: 'Each turn you get exactly 4 actions: move one step, treat disease in your city, build a research station, share a card with a player in the same city, or discover a cure at a research station.',
        },
        {
          title: '2. Draw 2 cards',
          text: 'Draw two city cards; if an Epidemic appears, raise the infection rate, infect the bottom city of the infection deck with 3 cubes, and shuffle the infection discard pile back on top.',
        },
        {
          title: '3. Infect cities',
          text: 'Flip as many infection cards as the current infection rate; each city receives one cube. If a city gets a fourth cube of one disease, an outbreak occurs and spreads one cube to every connected city.',
        },
        {
          title: '4. Check the end',
          text: 'You win immediately upon discovering the fourth cure; you lose if the outbreak marker reaches 8, a disease runs out of cubes, or you cannot draw a card.',
        },
      ],
      rules: [
        {
          title: 'Discovering a cure',
          text: 'At a research station, discard 5 city cards of the same colour to cure that disease; once cured, one action removes all cubes of that disease from a single city.',
        },
        {
          title: 'Chain outbreaks',
          text: 'A cube beyond the limit of 3 triggers an outbreak in that city; each neighbour receives one cube, which can cause chain outbreaks. Every outbreak advances the outbreak marker.',
        },
        {
          title: 'Specialist roles',
          text: 'Each role has a unique ability: the Scientist cures with 4 cards, the Medic treats all cubes at once, the Researcher can give cards outside their turn, and others optimise movement or sharing.',
        },
        {
          title: 'Sharing cards',
          text: 'You may give or take a city card only with a player in the same city, unless a role ability says otherwise; the hand limit is 7 cards at the end of your turn.',
        },
      ],
      scoring: [
        'Pandemic has no points: the team wins together the moment the fourth cure is discovered.',
        'Difficulty is set by the number of Epidemic cards: 4 for beginner, 5 for standard, 6 for heroic.',
      ],
      tips: [
        'Plan the order of actions together: one well-timed treatment can prevent a chain outbreak.',
        'Do not leave a city at 3 cubes without tracking when it may come up in the infection deck; discards are public and can be counted.',
        'Gather colour sets in one player’s hand and meet at a research station before completing a set.',
      ],
      mistakes: [
        'Forgetting that an outbreak triggers on the fourth cube, not the fifth, and that chain outbreaks advance the marker fast.',
        'Wasting actions on unfocused movement or building too many research stations too early.',
        'Forgetting to remove city cards from the game when curing, or ending a turn above the 7-card hand limit.',
      ],
      variants: [
        'Solo play lets one player control multiple roles or a double role with special hand rules.',
        'Add roles and challenges from the On the Brink, In the Lab or State of Emergency expansions for extra difficulty.',
      ],
    },
  },
  {
    slug: 'poker',
    players: { min: 2, max: 10 },
    playTime: { min: 60, max: 180 },
    age: 18,
    designer: 'Tradițional',
    publisher: 'Tradițional',
    complexity: 3,
    artKey: 'poker',
    palette: { bg: '#123524', accent: '#d4af37', ink: '#08170e', soft: '#f7f1dc' },
    youtube: {
      id: 'pSRGErzzIo4',
      title: 'How to Play Poker for Beginners',
      channel: 'PokerStars Learn',
    },
    ro: {
      name: 'Poker',
      aliases: ['texas holdem', 'holdem', 'poker texas', 'poker clasic'],
      tagline: 'Cărți, nervi și probabilități: Texas Hold’em, cel mai jucat poker de turneu și cash game.',
      description:
        'Pokerul Texas Hold’em este jocul de cărți în care fiecare jucător primește două cărți ascunse și construiește cea mai bună mână de cinci cărți folosind cele cinci cărți comune de pe masă. Pariezi pe mai multe runde de licitație, bluffezi, calculezi șansele și încerci să câștigi potul sau să elimini adversarii de la masă. Ghidul de față descrie varianta clasică cu jetoane, fără bani reali.',
      complexityLabel: 'Mediu',
      categories: ['Cărți', 'Strategie', 'Probabilități', 'Adulți'],
      components: [
        'Un pachet standard de 52 de cărți (fără jokeri)',
        'Jetoane de poker pentru mize și poturi, eventual două pachete pentru mâini mai rapide',
        'Un dealer button (buton) pentru a marca dealerul, plus opțional un cronometru și un carnet de scor',
      ],
      setup: [
        'Stabilește miza mică și miza mare (de exemplu 1/2 jetoane) și alege un dealer; butonul se mută cu un loc la dreapta după fiecare mână.',
        'Fiecare jucător primește un stack de jetoane; jucătorul din stânga mizei mari pune miza mică (small blind), iar următorul pune miza mare (big blind).',
        'Fiecare jucător primește două cărți ascunse, împărțite una câte una, cu fața în jos.',
        'Se joacă runde de licitație înainte de flop, pe flop (3 cărți comune), turn (a 4-a) și river (a 5-a), cu pariuri și ridicări posibile în fiecare rundă.',
      ],
      turns: [
        {
          title: '1. Preflop',
          text: 'După ce vezi cele două cărți, jucătorul din stânga mizei mari vorbește primul: poate arunca (fold), plăti miza (call), ridica (raise) sau, dacă nimeni nu a mai mizat, verifica (check).',
        },
        {
          title: '2. Flop, turn și river',
          text: 'Dealerul întoarce 3 cărți comune (flop), apoi câte una pe turn și river; între ele au loc runde de pariere, începând cu primul jucător activ din stânga dealerului.',
        },
        {
          title: '3. Confruntarea',
          text: 'Dacă rămân cel puțin doi jucători după river, are loc ultima rundă de pariere; apoi se dezvăluie cărțile și fiecare își formează cea mai bună mână din cele 7 cărți disponibile.',
        },
        {
          title: '4. Împărțirea potului',
          text: 'Câștigătorul ia potul; la egalitate potul se împarte. Jucătorul care a aruncat cartea pierde sumele puse în pot în mâna respectivă.',
        },
      ],
      rules: [
        {
          title: 'Ordinea mâinilor',
          text: 'De la cea mai puternică la cea mai slabă: chinta royală, chinta de culoare (straight flush), careu, full house, culoare, chintă, trei de-un fel, două perechi, o pereche și carte mare.',
        },
        {
          title: 'Blind-uri și acțiuni',
          text: 'Mizele minime și ridicările urmează structura stabilită; o ridicare trebuie să fie cel puțin egală cu ridicarea anterioară sau cu miza mare, iar un jucător nu poate paria mai mult decât are la masă (all-in).',
        },
        {
          title: 'Ordinea de acțiune',
          text: 'Preflop vorbește primul jucător din stânga mizei mari; postflop începe primul jucător activ din stânga dealerului. Ultimul care a ridicat are dreptul la ultima acțiune în runda respectivă.',
        },
        {
          title: 'Bluff și eticheta',
          text: 'Poți paria cu o mână slabă pentru a-i face pe ceilalți să arunce, dar nu ai voie să oferi indicii despre cărțile tale sau să întârzii intenționat jocul.',
        },
      ],
      scoring: [
        'Nu există puncte clasice: scopul este să câștigi jetoanele celorlalți jucători.',
        'Într-un turneu, jucătorul care rămâne fără jetoane este eliminat, iar câștigătorul este ultimul rămas cu jetoane.',
      ],
      tips: [
        'Joacă puține mâini la început și intră în pot doar cu mâini puternice sau cu poziție bună la masă.',
        'Urmărește dimensiunea potului și șansele (pot odds): dacă trebuie să plătești prea mult pentru o șansă mică, aruncă.',
        'Poziția contează: fiind ultimul la acțiune vezi ce fac ceilalți înainte să te decizi.',
      ],
      mistakes: [
        'Să joci prea multe mâini slabe doar pentru că „poate pică ceva” pe flop.',
        'Să ignorezi poziția și să parii fără plan, sau să faci bluff-uri împotriva unor adversari care nu aruncă niciodată.',
        'Să nu calculezi stack-ul și să rămâi fără jetoane într-o mână în care nu ai șanse reale.',
      ],
      variants: [
        'În loc de Texas Hold’em se pot juca și Omaha, Seven-Card Stud sau variante cu joc închis, cu reguli proprii de cărți și pariuri.',
        'Pentru seriile de familie se poate juca doar cu jetoane fără valoare bănească, iar mizele se pot reduce pentru a învăța mai ușor.',
      ],
      note: 'Conținut educativ despre pokerul de jetoane; jocul pe bani reali este reglementat diferit în fiecare țară și nu este recomandat minorilor.',
    },
    en: {
      name: 'Poker',
      aliases: ['texas holdem', 'holdem', 'texas hold em poker'],
      tagline: 'Cards, nerve and probability: Texas Hold’em, the most played tournament and cash-game poker.',
      description:
        'Texas Hold’em poker is the card game where each player receives two private cards and builds the best five-card hand using the five shared community cards. You bet through several rounds, bluff, calculate odds and try to win the pot or eliminate opponents from the table. This guide covers the classic chip version played without real money.',
      complexityLabel: 'Medium',
      categories: ['Cards', 'Strategy', 'Probability', 'Adult'],
      components: [
        'One standard 52-card deck (no jokers)',
        'Poker chips for bets and pots, optionally two decks for faster hands',
        'One dealer button and, optionally, a timer and a scorepad',
      ],
      setup: [
        'Set the small and big blind (for example 1/2 chips) and choose a dealer; the button moves one seat clockwise after each hand.',
        'Give every player a chip stack; the player left of the big blind posts the small blind and the next player posts the big blind.',
        'Deal two private cards to each player, one at a time, face down.',
        'Play betting rounds before the flop, on the flop (3 community cards), turn (4th) and river (5th), with bets and raises allowed in each round.',
      ],
      turns: [
        {
          title: '1. Preflop',
          text: 'After looking at your two cards, the player left of the big blind acts first: fold, call, raise, or check if no one has bet yet.',
        },
        {
          title: '2. Flop, turn and river',
          text: 'The dealer turns over 3 community cards (the flop), then one on the turn and one on the river; a betting round takes place before each reveal, starting with the first active player left of the dealer.',
        },
        {
          title: '3. Showdown',
          text: 'If at least two players remain after the river, the final betting round takes place; then cards are revealed and each player makes the best five-card hand from their seven available cards.',
        },
        {
          title: '4. Splitting the pot',
          text: 'The winner takes the pot; ties split it. A player who folds loses whatever they already put into the pot for that hand.',
        },
      ],
      rules: [
        {
          title: 'Hand rankings',
          text: 'From strongest to weakest: royal flush, straight flush, four of a kind, full house, flush, straight, three of a kind, two pair, one pair and high card.',
        },
        {
          title: 'Blinds and actions',
          text: 'Minimum bets and raises follow the agreed structure; a raise must be at least the previous raise or the big blind, and a player can never bet more than their stack (all-in).',
        },
        {
          title: 'Order of play',
          text: 'Preflop the player left of the big blind acts first; postflop the first active player left of the dealer acts first. The last raiser gets the final action in that round.',
        },
        {
          title: 'Bluffing and etiquette',
          text: 'You may bet a weak hand to make others fold, but you may not reveal information about your cards or deliberately slow the game down.',
        },
      ],
      scoring: [
        'There are no classic points: the goal is to win the other players’ chips.',
        'In a tournament, a player who loses all chips is eliminated, and the last player with chips is the winner.',
      ],
      tips: [
        'Play few hands at first and enter pots mainly with strong hands or good table position.',
        'Track pot size and pot odds: if you must pay too much for a small chance to improve, fold.',
        'Position matters: acting last lets you see what everyone else does before you decide.',
      ],
      mistakes: [
        'Playing too many weak hands just because something might hit on the flop.',
        'Ignoring position and betting without a plan, or bluffing players who never fold.',
        'Losing track of stack sizes and committing all your chips with little chance of winning.',
      ],
      variants: [
        'Instead of Texas Hold’em you can play Omaha, Seven-Card Stud or closed poker variants, each with its own cards and betting rules.',
        'Family evenings can use valueless chips and lower stakes to make learning easier.',
      ],
      note: 'Educational content about chip poker; real-money gambling is regulated differently in each country and is not recommended for minors.',
    },
  },
  {
    slug: 'taboo',
    players: { min: 4, max: 10 },
    playTime: { min: 20, max: 60 },
    age: 13,
    year: 1989,
    designer: 'Brian Hersch',
    publisher: 'Hasbro',
    complexity: 1,
    artKey: 'charades',
    palette: { bg: '#2a1440', accent: '#ffcc33', ink: '#12071d', soft: '#fff2c4' },
    youtube: {
      id: '4QeA4nrcQV0',
      title: 'How to Play Taboo',
      channel: 'Triple S Games',
    },
    ro: {
      name: 'Taboo',
      aliases: ['taboo joc', 'tabu', 'jocul cu cuvinte interzise'],
      tagline: 'Explică repede, fără cuvintele interzise: echipa ta ghicește, adversarii apasă claxonul.',
      description:
        'Taboo este jocul de petrecere în care trebuie să-i faci pe colegii tăi să ghicească un cuvânt fără a rosti cuvântul țintă sau cele cinci cuvinte interzise de pe carte. Echipele se întrec contra cronometru, iar orice indiciu verbal, gest sau cuvânt tabu este sancționat cu claxonul și dă cartea echipei adverse. Câștigă echipa cu cele mai multe puncte.',
      complexityLabel: 'Ușor',
      categories: ['Petrecere', 'Cuvinte', 'Echipe', 'Familie'],
      components: [
        '162 de cărți cu peste 640 de cuvinte de ghicit și câte cinci cuvinte interzise pentru fiecare (ediția modernă)',
        '1 claxon/squeaker, 1 nisiparniță, 1 suport/cutie de cărți și carnet de scor',
        '1 zar „game-changer” în edițiile recente și ghid de joc',
      ],
      setup: [
        'Împărțiți-vă în două echipe egale și așezați-vă astfel încât coechipierii să fie alternați la masă.',
        'Alegeți o culoare/side de pe cărți pentru joc, amestecați pachetul și puneți-l cu fața în jos lângă suport.',
        'Stabiliți un descriitor pentru prima echipă, iar un jucător din echipa adversă ia claxonul și supraveghează descriitorul.',
        'Pregătiți cronometrul și carnetul de scor; fiecare tură durează 60 de secunde, iar jocul se poate încheia după un număr stabilit de runde sau la un scor țintă.',
      ],
      turns: [
        {
          title: '1. Descrie cuvântul',
          text: 'Descriitorul întoarce o carte și încearcă să își facă echipa să rostească cuvântul de sus, folosind orice cuvinte în afară de cuvântul țintă și cele cinci cuvinte interzise.',
        },
        {
          title: '2. Fără gesturi sau indicii interzise',
          text: 'Nu sunt permise gesturile, sunetele, „sună ca”, „începe cu litera”, ortografierea sau pluraluri/abrevieri care conțin cuvântul interzis; cântatul este permis.',
        },
        {
          title: '3. Punctează sau sancționează',
          text: 'Fiecare ghicire corectă valorează 1 punct și se pune deoparte; dacă descriitorul spune un cuvânt tabu, adversarul apasă claxonul, iar cartea trece la echipa adversă.',
        },
        {
          title: '4. Schimbă echipa',
          text: 'Când se termină timpul, descriitorul se oprește, se numără punctele și următoarea echipă primește 60 de secunde; puteți sări peste cuvinte grele, dar cartea trece la adversari.',
        },
      ],
      rules: [
        {
          title: 'Cuvinte interzise',
          text: 'Nu poți rosti nicio parte a cuvântului țintă sau a cuvintelor tabu, nici forme derivate, pluraluri sau abrevieri care le conțin.',
        },
        {
          title: 'Punctaj și sancțiuni',
          text: 'O ghicire corectă aduce 1 punct echipei care ghicește; o încălcare a regulilor sau un cuvânt tabu dă cartea echipei adverse, care poate primi punctul dacă ghicește cuvântul.',
        },
        {
          title: 'Rolul echipei adverse',
          text: 'Un jucător din echipa adversă urmărește cartea și apasă claxonul imediat ce se încalcă regula; celelalte persoane pot privi și ele cartea.',
        },
        {
          title: 'Sfârșitul jocului',
          text: 'Jocul continuă pentru un număr stabilit de ture sau până la un scor țintă; la final câștigă echipa cu cele mai multe puncte.',
        },
      ],
      scoring: [
        'Fiecare cuvânt ghicit corect în timpul turei valorează 1 punct pentru echipa care ghicește.',
        'Cărțile sărite sau sancționate cu claxonul merg la echipa adversă, care poate încasa punctul dacă ghicește cuvântul.',
      ],
      tips: [
        'Mergi de la idei generale la indicii concrete și evită sinonimele care conțin cuvintele tabu.',
        'Dacă un cuvânt se blochează, sari repede mai departe: fiecare secundă contează.',
        'Stabiliți un semnal discret pentru „mai departe” și folosiți pluralul sau diminutivele cu atenție.',
      ],
      mistakes: [
        'Să spui „sună ca” sau să faci gesturi, ceea ce aduce imediat claxonul.',
        'Să pierzi timpul pe un singur cuvânt greu în loc să treci la următorul.',
        'Să nu urmărești cartea ca adversar și să ratezi cuvintele tabu sau să accepți răspunsuri aproape corecte.',
      ],
      variants: [
        'Zarul game-changer poate schimba regula turei (de exemplu, fără sinonime sau cu indicii doar în șoaptă).',
        'Pentru grupuri mici se poate juca cu un singur descriitor și toți ceilalți ghicesc, iar tabu-ul rămâne valabil.',
      ],
    },
    en: {
      name: 'Taboo',
      aliases: ['taboo game', 'taboo party game', 'forbidden words game'],
      tagline: 'Explain fast without the forbidden words: your team guesses, opponents hit the buzzer.',
      description:
        'Taboo is the party game where you get your teammates to guess a word without saying the target word or the five forbidden words on the card. Teams race against the clock, and any verbal slip, gesture or forbidden word is punished with the buzzer and hands the card to the opposing team. The team with the most points wins.',
      complexityLabel: 'Easy',
      categories: ['Party', 'Word Game', 'Teams', 'Family'],
      components: [
        '162 cards with over 640 guess words, each with five forbidden words (modern edition)',
        '1 buzzer/squeaker, 1 sand timer, 1 card holder/box and a scorepad',
        '1 game-changer die in recent editions and the game guide',
      ],
      setup: [
        'Split into two even teams and sit so that teammates alternate around the table.',
        'Choose one colour/side of the cards for the game, shuffle the deck and place it face down by the holder.',
        'Choose a describer for the first team; a player from the opposing team takes the buzzer and watches the describer.',
        'Prepare the timer and scorepad; each turn lasts 60 seconds and the game ends after an agreed number of rounds or at a target score.',
      ],
      turns: [
        {
          title: '1. Describe the word',
          text: 'The describer turns over a card and tries to make their team say the top guess word using any words except the target word and the five forbidden words.',
        },
        {
          title: '2. No gestures or banned clues',
          text: 'Gestures, sound effects, “sounds like”, “starts with the letter”, spelling or plurals/abbreviations containing a forbidden word are banned; singing is allowed.',
        },
        {
          title: '3. Score or buzz',
          text: 'Each correct guess is worth 1 point and is set aside; if the describer says a taboo word, an opponent buzzes and the card goes to the opposing team.',
        },
        {
          title: '4. Switch teams',
          text: 'When time runs out the describer stops, points are counted and the other team gets 60 seconds; you may pass on hard words, but the card goes to the opponents.',
        },
      ],
      rules: [
        {
          title: 'Forbidden words',
          text: 'You may not say any part of the target word or the taboo words, nor derivatives, plurals or abbreviations that contain them.',
        },
        {
          title: 'Scoring and penalties',
          text: 'A correct guess gives the guessing team 1 point; a rule break or taboo word gives the card to the opposing team, which scores if it guesses the word.',
        },
        {
          title: 'The opposing team’s job',
          text: 'An opponent watches the card and buzzes as soon as a rule is broken; other players may also see the card.',
        },
        {
          title: 'Ending the game',
          text: 'Play continues for an agreed number of turns or until a target score; the team with the most points at the end wins.',
        },
      ],
      scoring: [
        'Every word guessed correctly during the turn is worth 1 point for the guessing team.',
        'Passed or buzzed cards go to the opposing team, which can claim the point if it guesses the word.',
      ],
      tips: [
        'Move from general ideas to concrete clues and avoid synonyms containing the taboo words.',
        'If a word stalls, pass quickly: every second counts.',
        'Agree on a quiet signal for “next” and use plurals or diminutives carefully.',
      ],
      mistakes: [
        'Saying “sounds like” or gesturing, which immediately triggers the buzzer.',
        'Spending the whole turn on one hard word instead of moving on.',
        'Not watching the card as an opponent and missing taboo words or accepting near-miss answers.',
      ],
      variants: [
        'The game-changer die can alter the turn rule (for example, no synonyms or whispers only).',
        'Small groups can use one describer while everyone else guesses, keeping the taboo rules.',
      ],
    },
  },
  {
    slug: 'alias',
    players: { min: 4, max: 12 },
    playTime: { min: 30, max: 60 },
    age: 11,
    year: 1990,
    designer: 'Mikko Koivusalo',
    publisher: 'Tactic',
    complexity: 1,
    artKey: 'charades',
    palette: { bg: '#1d2d50', accent: '#f6c445', ink: '#0b1428', soft: '#eef4ff' },
    youtube: {
      id: '94foNcvHXWY',
      title: 'How to play Alias? Tutorial & rules in brief',
      channel: 'Joculescu by howtoplay',
    },
    ro: {
      name: 'Alias',
      aliases: ['alias joc', 'alias board game', 'joc de explicat cuvinte'],
      tagline: 'Echipe, cronometru și cuvinte explicate altfel: primul care ajunge la Finish câștigă.',
      description:
        'Alias este jocul de petrecere în care explici cuvinte coechipierilor folosind sinonime, antonime sau definiții, fără să rostești cuvântul și fără să folosești părți ale acestuia. Echipa avansează pe tabla de joc cu atâtea căsuțe câte cuvinte a ghicit în 60 de secunde, iar spațiile speciale și zarul aduc bonusuri sau pedepse. Primul care ajunge la Finish câștigă.',
      complexityLabel: 'Ușor',
      categories: ['Petrecere', 'Cuvinte', 'Echipe', 'Familie'],
      components: [
        '400 de cărți: 290 de cărți cu cuvinte, 96 de cărți cu celebrități, 8 cărți smiley și 6 cărți de poziție',
        'Tabla de joc cu spinner pentru bonusuri, 6 pioni, 1 nisiparniță, 1 spinner',
        'Regulament și carnet de scor (opțional)',
      ],
      setup: [
        'Formați echipe de cel puțin doi jucători; fiecare echipă alege un pion și îl plasează la Start.',
        'Așezați cărțile cu cuvinte, cărțile cu celebrități și cărțile smiley în teancuri separate, cu fața în jos, lângă tablă.',
        'Fiecare echipă alege un număr de la 1 la 8 pentru spinnerul de bonus și scrie pe o carte de celebritate 8 nume cunoscute (opțional, în funcție de ediție).',
        'Stabiliți cine explică primul; cronometrul se pornește pentru 60 de secunde la fiecare tură.',
      ],
      turns: [
        {
          title: '1. Explică în 60 de secunde',
          text: 'Explicatorul trage o carte și descrie cuvântul cu numărul ales folosind sinonime, antonime sau indicii, fără să rostească cuvântul sau o parte din el.',
        },
        {
          title: '2. Ghicește și avansează',
          text: 'Când echipa ghicește, cartea se pune deoparte și explicarea continuă cu următorul cuvânt; la finalul turei echipa avansează pe tablă câte spații a ghicit.',
        },
        {
          title: '3. Bonusuri și spații speciale',
          text: 'Dacă pionul ajunge pe un spațiu special, echipa poate învârti spinnerul pentru un bonus (de exemplu, explicarea cuvintelor în moduri amuzante sau avans suplimentar).',
        },
        {
          title: '4. Schimbă echipa',
          text: 'Când timpul se termină, echipa următoare primește rândul; dacă se ghicește după expirarea timpului, echipa adversă poate primi mișcarea.',
        },
      ],
      rules: [
        {
          title: 'Ce este interzis',
          text: 'Nu poți rosti cuvântul de ghicit sau o parte a acestuia, nu poți folosi traduceri directe ale cuvântului și nici gesturi sau desene.',
        },
        {
          title: 'Cărți speciale',
          text: 'Cărțile cu celebrități și câte smiley cer explicarea unor nume cunoscute sau a unor cuvinte în moduri jucăușe, conform simbolului de pe carte.',
        },
        {
          title: 'Cuvinte ratate',
          text: 'Poți sări peste un cuvânt greu, dar cartea se întoarce la fundul teancului și nu aduce puncte; timpul nu se oprește.',
        },
        {
          title: 'Sfârșitul cursei',
          text: 'Prima echipă care ajunge la spațiul Finish câștigă; dacă două echipe ar ajunge simultan, se joacă un tur de departajare.',
        },
      ],
      scoring: [
        'Fiecare cuvânt ghicit corect în timpul turei avansează echipa cu un spațiu pe tablă.',
        'Spațiile speciale și spinnerul pot oferi avantaje suplimentare sau pot trimite echipa înapoi, conform regulilor ediției.',
      ],
      tips: [
        'Alege cuvintele ușoare primele și lasă cele grele la finalul turei.',
        'Exprimă-te simplu și schimbă direcția: dacă o idee nu funcționează în 3 secunde, încearcă altă definiție.',
        'Ascultă-ți coechipierii: aproape-ghicirile îți arată ce asociere au în minte.',
      ],
      mistakes: [
        'Să spui o parte din cuvânt sau să folosești un cuvânt din familia lui, ceea ce anulează ghicirea.',
        'Să insiști pe un singur cuvânt și să pierzi 20 de secunde din tură.',
        'Să uiți să muți pionul pe tablă sau să aplici greșit bonusul de pe spațiul special.',
      ],
      variants: [
        'Alias Party adaugă cuvinte și provocări suplimentare, iar Alias Junior folosește cuvinte mai simple pentru copii.',
        'Puteți juca fără tabla de joc, numărând punctele pe hârtie, sau în echipe de câte trei pentru mai multă interacțiune.',
      ],
    },
    en: {
      name: 'Alias',
      aliases: ['alias board game', 'word explanation party game', 'alias party game'],
      tagline: 'Teams, timer and words explained differently: first to reach Finish wins.',
      description:
        'Alias is the party game where you explain words to your teammates using synonyms, opposites or definitions, without saying the word or any part of it. Your team moves around the board by as many spaces as words guessed in 60 seconds, while special spaces and the spinner bring bonuses or penalties. The first team to reach Finish wins.',
      complexityLabel: 'Easy',
      categories: ['Party', 'Word Game', 'Teams', 'Family'],
      components: [
        '400 cards: 290 word cards, 96 celebrity cards, 8 smiley cards and 6 position cards',
        'Game board with bonus spinner, 6 pawns, 1 sand timer and 1 spinner',
        'Rulebook and optional scorepad',
      ],
      setup: [
        'Form teams of at least two players; each team picks a pawn and places it at Start.',
        'Place the word, celebrity and smiley decks in separate face-down piles near the board.',
        'Each team chooses a number from 1 to 8 for the bonus spinner and writes 8 famous names on a celebrity card (optional, depending on edition).',
        'Choose who explains first; start the 60-second timer for each turn.',
      ],
      turns: [
        {
          title: '1. Explain in 60 seconds',
          text: 'The explainer draws a card and describes the word with the chosen number using synonyms, opposites or clues, without saying the word or any part of it.',
        },
        {
          title: '2. Guess and advance',
          text: 'When the team guesses correctly, set the card aside and continue with the next word; at the end of the turn the team advances as many spaces as words guessed.',
        },
        {
          title: '3. Bonuses and special spaces',
          text: 'If the pawn lands on a special space, the team may spin the spinner for a bonus (for example, explaining words in funny ways or moving extra spaces).',
        },
        {
          title: '4. Switch teams',
          text: 'When time runs out the next team takes its turn; if a word is guessed after time expires, the opposing team may claim the move.',
        },
      ],
      rules: [
        {
          title: 'What is forbidden',
          text: 'You may not say the guess word or any part of it, use direct translations of the word, or use gestures or drawings.',
        },
        {
          title: 'Special cards',
          text: 'Celebrity and smiley cards ask you to explain famous names or words in playful ways, following the symbol on the card.',
        },
        {
          title: 'Passing words',
          text: 'You may pass on a hard word, but the card returns to the bottom of the deck and scores nothing; the timer keeps running.',
        },
        {
          title: 'Ending the race',
          text: 'The first team to reach the Finish space wins; if two teams would arrive together, play a tie-break turn.',
        },
      ],
      scoring: [
        'Each word guessed correctly during the turn moves the team one space on the board.',
        'Special spaces and the spinner can grant extra bonuses or send the team back, according to the edition’s rules.',
      ],
      tips: [
        'Take easy words first and leave hard ones for the end of the turn.',
        'Keep language simple and switch direction: if a clue is not working after 3 seconds, try another definition.',
        'Listen to your teammates: near-guesses show you their associations.',
      ],
      mistakes: [
        'Saying part of the word or a word from its family, which cancels the guess.',
        'Sticking to one word and losing 20 seconds of the turn.',
        'Forgetting to move the pawn or misapplying the bonus on a special space.',
      ],
      variants: [
        'Alias Party adds extra words and challenges, while Alias Junior uses simpler words for children.',
        'You can play without the board by keeping score on paper, or in teams of three for more interaction.',
      ],
    },
  },
];
