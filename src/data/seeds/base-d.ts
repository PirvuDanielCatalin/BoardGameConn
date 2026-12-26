import type { NewGameSeed } from '../game-seed';

/** Jocurile suplimentare cerute: Cards Against Humanity, WTF, Codenames, Karak, Castles of Burgundy, Blood on the Clocktower, High Risk, Chatham City, Cartographers. */
export const BASE_D_SEEDS: NewGameSeed[] = [
  {
    slug: 'cards-against-humanity',
    players: { min: 4, max: 20 },
    playTime: { min: 30, max: 90 },
    age: 17,
    year: 2011,
    designer: 'Max Temkin et al.',
    publisher: 'Cards Against Humanity LLC',
    complexity: 1,
    artKey: 'cards-wild',
    palette: { bg: '#111111', accent: '#ffffff', ink: '#000000', soft: '#f0f0f0' },
    youtube: {
      id: '-eQcExuW9rw',
      title: 'Cum se joaca Cards Against Humanity? Tutorial & Reguli pe scurt',
      channel: 'Joculescu by howtoplay',
    },
    ro: {
      name: 'Cards Against Humanity',
      aliases: ['cards against humanity', 'cah', 'cards against humanity joc', 'carti impotriva umanitatii'],
      tagline: 'Jocul de petrecere infam pentru oameni îngrozitori: completează spațiile libere cu cele mai negre glume.',
      description:
        'Cards Against Humanity este jocul de cărți de petrecere destinat adulților, în care umorul negru și absurdul sunt regulile de bază. În fiecare rundă, un jucător este „Țarul Răspunsurilor” și citește o carte neagră cu o propoziție sau o întrebare care conține un spațiu liber. Ceilalți jucători aleg în secret cea mai amuzantă (sau scandaloasă) carte albă din mână pentru a completa propoziția. Țarul alege câștigătorul rundei.',
      complexityLabel: 'Ușor',
      categories: ['Petrecere', 'Adulți', 'Umor negru', 'Cărți'],
      components: [
        'Pachet de peste 500 de cărți (cărți negre cu întrebări/spații libere și cărți albe cu răspunsuri)',
        'Regulament de joc și cutie de transport',
      ],
      setup: [
        'Fiecare jucător primește 10 cărți albe din pachet.',
        'Alegeți un jucător pentru a fi primul Țar al Răspunsurilor (Card Czar).',
        'Puneți teancul de cărți negre și cel de cărți albe la îndemâna tuturor pe masă.',
      ],
      turns: [
        {
          title: '1. Citește cartea neagră',
          text: 'Țarul Răspunsurilor ia o carte neagră din teanc, o citește cu voce tare și pronunță „Blank” sau „Punct, punct, punct” unde este spațiul liber.',
        },
        {
          title: '2. Alege cartea albă în secret',
          text: 'Toți ceilalți jucători aleg din mână cartea albă (sau două, dacă pe cartea neagră scrie „Ia 2”) pe care o consideră cea mai amuzantă și o dau cu fața în jos Țarului.',
        },
        {
          title: '3. Amestecă și judecă',
          text: 'Țarul amestecă cărțile primite pentru a le ascunde originea, le citește pe rând cu voce tare corelându-le cu cartea neagră și alege răspunsul său preferat.',
        },
        {
          title: '4. Premiază și rotește',
          text: 'Jucătorul a cărui carte a fost aleasă primește cartea neagră ca un punct de victorie; rolul de Țar trece la jucătorul din stânga.',
        },
      ],
      rules: [
        {
          title: 'Reguli de completare',
          text: 'Dacă o carte neagră cere două sau trei răspunsuri, jucătorii trebuie să pună cărțile albe în ordinea exactă în care doresc să fie citite.',
        },
        {
          title: 'Schimbul de cărți',
          text: 'Oricând între runde, jucătorii pot renunța la o carte albă din mână pentru a trage alta, dar pierd un punct sau respectă înțelegerea grupului.',
        },
        {
          title: 'Regula casei (House rules)',
          text: 'Sunt încurajate regulile locale: Runda de caritate (se mai pune o carte din teanc cu fața în jos, iar dacă câștigă, nimeni nu ia punct), sau mize suplimentare.',
        },
      ],
      scoring: [
        'Fiecare carte neagră câștigată reprezintă 1 punct de victorie.',
        'Jocul nu are un final fix; se joacă până când grupul decide să se oprească sau până se epuizează pachetul.',
      ],
      tips: [
        'Cunoaște-ți publicul: alege răspunsuri care se potrivesc cu simțul umorului al Țarului din runda respectivă.',
        'Uneori răspunsurile banale spuse într-un moment total nepotrivit sunt cele mai amuzante.',
      ],
      mistakes: [
        'Să uiți să amesteci cărțile albe înainte de a le citi, trădând autorul glumei.',
        'Să joci cu persoane sensibile (jocul conține explicit teme pentru adulți și umor ofensator).',
      ],
      variants: [
        'Puteți folosi numeroasele extensii oficiale sau neoficiale pentru a diversifica pachetul.',
      ],
    },
    en: {
      name: 'Cards Against Humanity',
      aliases: ['cards against humanity', 'cah'],
      tagline: 'A party game for horrible people: fill in the blanks with your darkest humor.',
      description:
        'Cards Against Humanity is an adult party card game where black humor and absurdity rule. In each round, one player is the Card Czar and reads a black card containing a fill-in-the-blank statement or question. Other players secretly submit the funniest white card from their hand to complete the sentence. The Czar picks the winning answer.',
      complexityLabel: 'Easy',
      categories: ['Party', 'Adult', 'Black Humor', 'Cards'],
      components: [
        'Over 500-card deck (black prompt cards and white answer cards)',
        'Game rules and storage box',
      ],
      setup: [
        'Each player draws 10 white cards from the deck.',
        'Choose a player to act as the first Card Czar.',
        'Place the black and white card decks within reach on the table.',
      ],
      turns: [
        {
          title: '1. Read the black card',
          text: 'The Card Czar draws a black card, reads it aloud, and says “Blank” where the blank space appears.',
        },
        {
          title: '2. Submit a white card secretly',
          text: 'All other players choose the white card (or two, if the black card says “Pick 2”) from their hand they find funniest and hand it face down to the Czar.',
        },
        {
          title: '3. Shuffle and judge',
          text: 'The Czar shuffles the submitted cards to hide their origin, reads them aloud matched with the black card, and chooses their favorite answer.',
        },
        {
          title: '4. Award and rotate',
          text: 'The player whose card was chosen keeps the black card as a victory point; the Czar role passes to the left.',
        },
      ],
      rules: [
        {
          title: 'Multiple blanks',
          text: 'If a black card requires two or three answers, players must submit white cards in the exact order they want them read.',
        },
        {
          title: 'Discarding',
          text: 'Between rounds, players may discard a card to draw a replacement if agreed by the group.',
        },
      ],
      scoring: [
        'Each won black card counts as 1 victory point.',
        'Play continues until the group decides to stop or cards run out.',
      ],
      tips: [
        'Know your audience: tailor your answers to the Card Czar’s sense of humor.',
        'Sometimes mundane answers delivered at the right moment win the round.',
      ],
      mistakes: [
        'Forgetting to shuffle the white cards before reading them aloud.',
        'Playing with easily offended crowds (the game features explicit adult humor).',
      ],
      variants: [
        'Numerous official and expansion packs can be blended in.',
      ],
    },
  },
  {
    slug: 'wtf',
    players: { min: 2, max: 6 },
    playTime: { min: 15, max: 20 },
    age: 8,
    year: 2017,
    designer: 'Jim Keifer',
    publisher: 'University Games',
    complexity: 1,
    artKey: 'cards-wild',
    palette: { bg: '#006699', accent: '#ffcc00', ink: '#002233', soft: '#e6f2ff' },
    youtube: {
      id: 'szfKR3WjXcw',
      title: 'How to play | Froth It Like It\'s Hot!',
      channel: 'Professor Puzzle Ltd',
    },
    ro: {
      name: 'WTF: (What the Fish!)',
      aliases: ['wtf card game', 'what the fish', 'wtf ce-i cu pestele', 'wtf ce-i cu peștele'],
      tagline: 'Peștele tău înoată spre libertate: protejează-l de atacurile adversarilor în timp real.',
      description:
        'WTF (What the Fish!) este un joc de cărți rapid în care nu se joacă pe rânduri, ci toată lumea acționează simultan. Obiectivul tău este să joci o carte de Pește (Fish) care să scape neucisă de adversari. Folosește cărți de Omor (Kill), Protecție (Protection) și cărți speciale WTF pentru a supraviețui într-o luptă acerbă.',
      complexityLabel: 'Ușor',
      categories: ['Petrecere', 'Card Game', 'Real-time', 'Familie'],
      components: [
        '93 de cărți de joc (cărți de pește, ucigașe, de protecție și acțiuni WTF)',
        'Regulament de joc',
      ],
      setup: [
        'Cel mai vârstnic jucător împarte 7 cărți fiecărui jucător (10 cărți în 2 jucători) cu fața în jos.',
        'Pune restul cărților în mijloc ca teanc de tragere.',
        'Dealerul strigă „What the Fish!”, moment în care toată lumea își ia cărțile în mână.',
      ],
      turns: [
        {
          title: '1. Începutul fără rânduri',
          text: 'Jocul nu are ture secvențiale; primul care pune o carte de Pește pe masă deschide groapa de aruncare și pornește runda.',
        },
        {
          title: '2. Atac și apărare în timp real',
          text: 'Adversarii pot juca imediat cărți Kill pentru a elimina peștele tău; tu poți juca cărți Protection sau acțiuni WTF pentru a-l salva.',
        },
        {
          title: '3. Peștele mort',
          text: 'Dacă nu poți proteja peștele, anunți „Belly up, my fish is dead”, iar oricine poate încerca să arunce un nou pește.',
        },
        {
          title: '4. Flint Flush',
          text: 'Dacă nu ai nicio carte de pește în mână, poți striga „Flint Flush”, arăți mâna și tragi 7 cărți noi.',
        },
      ],
      rules: [
        {
          title: 'Acțiune simultană',
          text: 'Toată lumea joacă în același timp, fără să aștepte un rând anume.',
        },
        {
          title: 'Cărțile WTF',
          text: 'Efecte speciale de tipul furtului de cărți, inversării acțiunilor sau schimbării mâinilor.',
        },
      ],
      scoring: [
        'Jucătorul a cărui carte de Pește scapă neucisă câștigă runda.',
      ],
      tips: [
        'Păstrează cărți de protecție puternice pentru momentul în care joci un pește cu valoare mare.',
      ],
      mistakes: [
        'Să crezi că se joacă pe rânduri (jocul este în timp real și foarte dinamic).',
      ],
      variants: [
        'Reguli adaptate pentru 2 jucători cu mâini de 10 cărți.',
      ],
    },
    en: {
      name: 'WTF: (What the Fish!)',
      aliases: ['wtf card game', 'what the fish'],
      tagline: 'Your fish swims for freedom: protect it from opponent attacks in real-time.',
      description:
        'WTF (What the Fish!) is a fast-paced card game played in real-time rather than turns. Your goal is to play a Fish card that survives unkilled by opponents. Use Kill, Protection, and special WTF action cards to survive a cutthroat fight for survival.',
      complexityLabel: 'Easy',
      categories: ['Party', 'Card Game', 'Real-time', 'Family'],
      components: [
        '93 playing cards (fish cards, kill cards, protection cards, and WTF actions)',
        'Rulebook',
      ],
      setup: [
        'Oldest player deals 7 cards to each player (10 cards for 2 players) face down.',
        'Place remaining cards in the middle as a draw pile.',
        'Dealer exclaims “What the Fish!”, signaling everyone to pick up their cards.',
      ],
      turns: [
        {
          title: '1. Real-time play',
          text: 'The game has no sequential turns; the first person to place a Fish card on the table opens the discard pile and starts the round.',
        },
        {
          title: '2. Attack and defense',
          text: 'Opponents can instantly play Kill cards to eliminate your fish; you can play Protection or WTF actions to save it.',
        },
        {
          title: '3. Dead fish',
          text: 'If you cannot protect your fish, announce “Belly up, my fish is dead”, and anyone may try playing a new fish.',
        },
        {
          title: '4. Flint Flush',
          text: 'If you hold no Fish cards, announce “Flint Flush”, show your hand, discard, and draw 7 new cards.',
        },
      ],
      rules: [
        {
          title: 'Simultaneous action',
          text: 'Everyone plays at once without waiting for a turn order.',
        },
        {
          title: 'WTF cards',
          text: 'Special effects like card theft, hand swaps, or undoing actions.',
        },
      ],
      scoring: [
        'The player whose Fish card swims to freedom and survives wins the round.',
      ],
      tips: [
        'Keep strong protection cards handy for when you deploy a high-value fish.',
      ],
      mistakes: [
        'Assuming turn-based play (the game is real-time and chaotic).',
      ],
      variants: [
        'Two-player variant uses hands of 10 cards.',
      ],
    },
  },
  {
    slug: 'codenames',
    players: { min: 2, max: 8 },
    playTime: { min: 15, max: 30 },
    age: 14,
    year: 2015,
    designer: 'Vlaada Chvátil',
    publisher: 'Czech Games Edition',
    complexity: 2,
    artKey: 'charades',
    palette: { bg: '#8b0000', accent: '#f1c40f', ink: '#2a0000', soft: '#fcf3cf' },
    youtube: {
      id: 'J8RWBooJivg',
      title: 'Codenames - How To Play',
      channel: 'Watch It Played',
    },
    ro: {
      name: 'Codenames',
      aliases: ['codenames', 'codenames joc', 'nume de cod'],
      tagline: 'Spioni, cuvinte și deducție fină: dă indiciul dintr-un singur cuvânt și evită asasinul.',
      description:
        'Codenames este jocul de societate de deduție și cuvinte în care două echipe (Roșu și Albastru) încearcă să-și contacteze toți agenți secreți de pe o grilă de 5x5 cuvinte. Liderii celor două echipe (Spymasters) dau indicii formate dintr-un singur cuvânt și un număr, indicând câte carduri de pe masă se leagă de acel indiciu. Echipa ghicește cuvintele, evitând civilii nevinovați și temutul asasin.',
      complexityLabel: 'Mediu',
      categories: ['Deducție', 'Cuvinte', 'Echipe', 'Petrecere'],
      components: [
        '16 carduri de agent (câte 8 pentru fiecare echipă, plus 1 dublu)',
        '7 carduri de civili nevinovați și 1 card de Asasini',
        '40 de carduri cu chei (grid de culori) și suport de carduri',
        '200 de carduri cu 400 de cuvinte (scrise pe ambele fețe) și regulament',
      ],
      setup: [
        'Aranjați 25 de carduri cu cuvinte pe masă într-o grilă de 5x5.',
        'Împărțiți-vă în două echipe (Roșu și Albastru) și alegeți câte un Spymaster pentru fiecare echipă.',
        'Spymasterii aleg o carte-cheie în secret care arată care cuvinte aparțin echipei Roșii, Albastre, civililor sau asasinului.',
        'Echipa care începe primește 9 agenți de acoperit, cealaltă 8.',
      ],
      turns: [
        {
          title: '1. Dă indiciul (Spymaster)',
          text: 'Spymasterul oferă un indiciu dintr-un singur cuvânt urmat de un număr (de exemplu: „Ocean: 2”). Cuvântul nu poate fi derivat din niciun cuvânt de pe tablă.',
        },
        {
          title: '2. Ghicirea echipei',
          text: 'Echipa discută și atinge un card de pe masă. Spymasterul acoperă cardul cu o tile de agent corespunzătoare dacă ghicirea este corectă.',
        },
        {
          title: '3. Continuă sau oprește-te',
          text: 'Dacă ghicesc corect, pot continua să ghicească până la numărul indicat plus o încercare suplimentară (guess bonus), sau se pot opri voluntar.',
        },
        {
          title: '4. Sfârșitul turei',
          text: 'Dacă nimeresc un civil, tura se termină imediat; dacă nimeresc un asasin, echipa pierde runda pe loc.',
        },
      ],
      rules: [
        {
          title: 'Regulile indiciilor',
          text: 'Indiciul trebuie să fie un singur cuvânt. Nu se pot folosi fragmente, rime, traduceri sau cuvinte vizibile pe tablă.',
        },
        {
          title: 'Asasinul',
          text: 'Alegerea cardului de asasin duce la pierderea instantanee a jocului pentru echipa care l-a atins.',
        },
        {
          title: 'Tura adversarilor',
          text: 'După ce echipa curentă epuizează încercările sau greșește, runda trece la echipa adversă.',
        },
      ],
      scoring: [
        'Echipa care reușește prima să acopere toți agenții săi secreți de pe tablă câștigă jocul.',
      ],
      tips: [
        'Caută legături subtile între 3 sau 4 cuvinte de pe tablă pentru a da un indiciu multiplu puternic.',
        'Fii extrem de precaut să nu incluzi accidental un cuvânt asociat cu asasinul.',
      ],
      mistakes: [
        'Să folosești un indiciu care conține parțial sau total un cuvânt aflat deja pe grila de 5x5.',
        'Să uiți că numărul anunțat indică câte carduri sunt vizate.',
      ],
      variants: [
        'Modul corespunzător pentru 2 sau 3 jucători (Codenames Duet) sau versiunea Codenames Pictures.',
      ],
    },
    en: {
      name: 'Codenames',
      aliases: ['codenames'],
      tagline: 'Spies, words and fine deduction: give a one-word clue and avoid the assassin.',
      description:
        'Codenames is the social word-deduction game where two teams (Red and Blue) try to contact all their secret agents on a 5x5 word grid. Team leaders (Spymasters) give one-word clues paired with a number indicating how many table cards relate to that clue. The team guesses the words while avoiding innocent bystanders and the dreaded assassin.',
      complexityLabel: 'Medium',
      categories: ['Deduction', 'Word Game', 'Teams', 'Party'],
      components: [
        '16 agent cards (8 per team, plus 1 double agent)',
        '7 innocent bystander cards and 1 Assassin card',
        '40 key cards (colour grids) and card stand',
        '200 card sheets with 400 words (double-sided) and rulebook',
      ],
      setup: [
        'Arrange 25 word cards on the table in a 5x5 grid.',
        'Split into two teams (Red and Blue) and choose a Spymaster for each team.',
        'Spymasters secretly select a key card showing which words belong to Red, Blue, bystanders, or the assassin.',
        'The starting team gets 9 agents to cover, the other gets 8.',
      ],
      turns: [
        {
          title: '1. Give the clue (Spymaster)',
          text: 'The Spymaster gives a one-word clue followed by a number (e.g. “Ocean: 2”). The word cannot be derived from any visible word on the grid.',
        },
        {
          title: '2. Team guessing',
          text: 'The team discusses and touches a card on the table. The Spymaster covers it with an agent tile if correct.',
        },
        {
          title: '3. Continue or stop',
          text: 'If correct, they may continue guessing up to the stated number plus one extra bonus guess, or stop voluntarily.',
        },
        {
          title: '4. End of turn',
          text: 'Hitting a bystander ends the turn immediately; hitting an assassin causes instant loss.',
        },
      ],
      rules: [
        {
          title: 'Clue rules',
          text: 'Clues must be a single word. No fragments, rhymes, foreign translations, or words visible on the board are allowed.',
        },
        {
          title: 'The assassin',
          text: 'Selecting the assassin card causes immediate defeat for the touching team.',
        },
      ],
      scoring: [
        'The first team to cover all their secret agents wins the game.',
      ],
      tips: [
        'Look for subtle links between 3 or 4 table words for a powerful multi-word clue.',
        'Be extremely careful not to accidentally include a word associated with the assassin.',
      ],
      mistakes: [
        'Using a clue containing part or all of a word already on the 5x5 grid.',
        'Forgetting that the stated number specifies how many cards are targeted.',
      ],
      variants: [
        'Cooperative 2-player/3-player mode (Codenames Duet) or Codenames Pictures.',
      ],
    },
  },
  {
    slug: 'karak',
    players: { min: 2, max: 5 },
    playTime: { min: 45, max: 45 },
    age: 7,
    year: 2017,
    designer: 'Petr Mikša & Roman Hladík',
    publisher: 'Albi',
    complexity: 2,
    artKey: 'dwarves',
    palette: { bg: '#2c1e14', accent: '#e67e22', ink: '#120c08', soft: '#fdebd0' },
    youtube: {
      id: '9E0tVaoy13U',
      title: 'How to Play KARAK',
      channel: 'Prague Golf & Games',
    },
    ro: {
      name: 'Karak',
      aliases: ['karak board game', 'catacombs of karak', 'karak joc'],
      tagline: 'Luptă cu monștri în catacombe și adună comori: dungeon crawler accesibil pentru toată familia.',
      description:
        'Karak este un joc de tip dungeon crawler conceput special pentru familii și copii, în care eroii explorează labirintul subteran al castelului Karak. Întorci plăci de catacombe, te lupți cu monștri (skeleton, dragoni), colecționezi echipamente puternice și strângi comori. Jucătorul care adună cele mai multe cufere cu comori la final câștigă.',
      complexityLabel: 'Ușor',
      categories: ['Dungeon Crawler', 'Familie', 'Fantezie', ' Aventură'],
      components: [
        '80 de plăci de catacombe, 6 figurine de eroi cu table de inventar',
        'Monștri, cufere cu comori, jetoane de echipament (arme, armuri, inele)',
        'Zaruri de luptă și regulament',
      ],
      setup: [
        'Fiecare jucător își alege un erou unic cu abilități speciale și ia tableta de inventar.',
        'Placa de start a catacombelor se așază în centru, iar restul plăcilor se pun într-un teanc cu fața în jos.',
        'Jetoanele de monștri și comori se pregătesc pe categorii.',
      ],
      turns: [
        {
          title: '1. Mișcare și explorare',
          text: 'Mută eroul prin catacombe sau întoarce o placă nouă conectată pentru a extinde labirintul.',
        },
        {
          title: '2. Lupta cu monștrii',
          text: 'Dacă pe placă se află un monstru, arunci zarul pentru a stabili puterea atacului și învingi inamicul folosind arme.',
        },
        {
          title: '3. Colectarea de comori',
          text: 'Deschide cuferele cu comori găsite în catacombe pentru a obține puncte de victorie.',
        },
        {
          title: '4. Echiparea personajului',
          text: 'Găsește săbii, scuturi și inele magice pentru a-ți crește puterea de luptă.',
        },
      ],
      rules: [
        {
          title: 'Lupta cu zarurile',
          text: 'Suma zarurilor plus bonusurile de arme determină succesul împotriva monstrului; înfrângerea te obligă să te retragi.',
        },
        {
          title: 'Abilitățile eroilor',
          text: 'Fiecare erou (mag, războinic, hoț etc.) are puteri unice care schimbă stilul de joc.',
        },
        {
          title: 'Dragonul',
          text: 'Cel mai puternic monstru din joc necesită echipament de top pentru a fi învins și a oferi comoara supremă.',
        },
      ],
      scoring: [
        'Câștigă jucătorul care a deschis cele mai multe cufere cu comori după ce dragonul este învins sau teancul se termină.',
      ],
      tips: [
        'Nu te aventura prea adânc fără să găsești cel puțin o armă bună în primele camere.',
        'Folosește abilitatea eroului tău pentru a gestiona inventarul limitat.',
      ],
      mistakes: [
        'Să intri în lupte grele fără echipament de apărare, pierzând timp prețios.',
      ],
      variants: [
        'Expansiunea Karak: Regent adaugă noi eroi și provocări suplimentare.',
      ],
    },
    en: {
      name: 'Karak',
      aliases: ['karak board game', 'catacombs of karak'],
      tagline: 'Fight monsters in catacombs and gather treasure: a family-friendly dungeon crawler.',
      description:
        'Karak is a dungeon crawler designed especially for families and kids, where heroes explore the underground labyrinth of Karak castle. Turn catacombs tiles, battle monsters (skeletons, dragons), collect powerful equipment, and hoard treasure chests. The player who gathers the most treasure chests wins.',
      complexityLabel: 'Easy',
      categories: ['Dungeon Crawler', 'Family', 'Fantasy', 'Adventure'],
      components: [
        '80 catacomb tiles, 6 hero miniatures with inventory boards',
        'Monsters, treasure chests, equipment tokens (weapons, armor, rings)',
        'Combat dice and rulebook',
      ],
      setup: [
        'Each player chooses a unique hero with special abilities and takes an inventory board.',
        'Place the starting catacomb tile in the center, and stack the remaining face down.',
        'Prepare monster and treasure tokens by category.',
      ],
      turns: [
        {
          title: '1. Movement and exploration',
          text: 'Move your hero through catacombs or reveal a new connected tile to expand the labyrinth.',
        },
        {
          title: '2. Monster combat',
          text: 'If a monster is on the tile, roll dice for attack power and defeat the enemy using weapons.',
        },
        {
          title: '3. Collecting treasure',
          text: 'Open treasure chests found in catacombs to gain victory points.',
        },
        {
          title: '4. Equipping gear',
          text: 'Find swords, shields, and magic rings to boost your combat power.',
        },
      ],
      rules: [
        {
          title: 'Dice combat',
          text: 'Dice sum plus weapon bonuses determine success against monsters; defeat forces you to retreat.',
        },
        {
          title: 'Hero abilities',
          text: 'Each hero (mage, warrior, thief, etc.) has unique powers shaping their playstyle.',
        },
      ],
      scoring: [
        'The player who opens the most treasure chests after the dragon is defeated wins.',
      ],
      tips: [
        'Do not delve too deep without finding at least one good weapon in early rooms.',
      ],
      mistakes: [
        'Entering tough fights without defensive gear, wasting precious turns.',
      ],
      variants: [
        'Karak: Regent expansion adds new heroes and extra challenges.',
      ],
    },
  },
  {
    slug: 'castles-of-burgundy',
    players: { min: 1, max: 4 },
    playTime: { min: 70, max: 120 },
    age: 12,
    year: 2011,
    designer: 'Stefan Feld',
    publisher: 'Alea / Ravensburger',
    complexity: 3,
    artKey: 'board',
    palette: { bg: '#284b63', accent: '#3c096c', ink: '#10222f', soft: '#e0f0ff' },
    youtube: {
      id: 'UVa31MPbm6g',
      title: 'The Castles Of Burgundy - How To Play',
      channel: 'Watch It Played',
    },
    ro: {
      name: 'The Castles of Burgundy',
      aliases: ['castles of burgundy', 'castles of burgundy board game', 'castelele din burgundia'],
      tagline: 'Franța secolului XV pe table individuale: zaruri, plasare de plăci și gestionare de domeniu.',
      description:
        'The Castles of Burgundy este capodopera lui Stefan Feld: un joc de plasare de plăci și strategie în care jucătorii sunt prinți burgunzi care își dezvoltă feudele. În fiecare rundă arunci două zaruri și folosești rezultatele pentru a achiziționa și plasa plăci (castele, mine, mănăstiri, pășuni, orașe) pe tabla ta individuală. Câștigă prințul cu cele mai multe puncte de victorie.',
      complexityLabel: 'Mediu',
      categories: ['Eurogame', 'Strategie', 'Zaruri', 'Medieval'],
      components: [
        '1 tablă centrală de joc, 4 table individuale de domeniu (cu 2 fețe)',
        '164 de plăci hexagonale de teren, 42 de carduri de mărfuri, 20 de monede de argint',
        '9 zaruri, 8 marcare de punctaj și regulament',
      ],
      setup: [
        'Așază tabla centrală și plasează plăcile hexagonale pe regiunile corespunzătoare.',
        'Fiecare jucător primește o tablă de domeniu, 2 zaruri proprii, 1 castel pe zona de start și câteva monede de argint.',
        'Pregătește cele 5 runde (fiecărei runde corespunzându-i un set de plăci).',
      ],
      turns: [
        {
          title: '1. Aruncarea zarurilor',
          text: 'La începutul fiecărei runde, jucătorii aruncă propriile două zaruri; acestea dictează ce acțiuni poți face.',
        },
        {
          title: '2. Folosirea acțiunilor',
          text: 'Cu fiecare zar poți lua o placă de pe tablă (dacă valoarea corespunde depozitului), plasa o placă în domeniu (adiacentă alteia și cu zarul potrivit), lua mărfuri sau vinde.',
        },
        {
          title: '3. Folosirea muncitorilor',
          text: 'Poți folosi jetoane de muncitori pentru a modifica valoarea unui zar cu +1 sau -1.',
        },
        {
          title: '4. Încheierea rundei',
          text: 'Când toți jucătorii și-au folosit ambele zaruri, runda se încheie și se pregătește următorul set de plăci.',
        },
      ],
      rules: [
        {
          title: 'Regula de plasare',
          text: 'Orice placă nouă plasată pe tabla ta trebuie să fie ortogonal adiacentă unei plăci deja existente; numărul zarului trebuie să corespundă secțiunii de pe tablă.',
        },
        {
          title: 'Bonusuri de regiune',
          text: 'Completarea unei regiuni de aceeași culoare de pe tablă aduce puncte de victorie imediate și bonusuri.',
        },
        {
          title: 'Puterea clădirilor',
          text: 'Clădirile speciale (mânăstiri, mine, piețe etc.) oferă acțiuni suplimentare permanente sau flexibilitate la zaruri.',
        },
      ],
      scoring: [
        'Puncte obținute imediat la completarea regiunilor, vânzarea mărfurilor, construirea de mine (argint) și la finalul jocului pentru bonusuri nefolosite.',
      ],
      tips: [
        'Construiește minele de argint devreme pentru a avea lichidități la cumpărarea plăcilor dorite.',
        'Urmărește completarea rapidă a regiunilor mici pentru a încasa puncte bonus înainte ca alții să o facă.',
      ],
      mistakes: [
        'Să uiți că plăcile trebuie plasate obligatoriu adiacent altora deja existente pe tabla de domeniu.',
      ],
      variants: [
        'Edițiile recente (Special Edition / 2023) includ mini-expansiuni integrate și componente îmbunătățite.',
      ],
    },
    en: {
      name: 'The Castles of Burgundy',
      aliases: ['castles of burgundy', 'the castles of burgundy'],
      tagline: '15th-century France on player boards: dice rolling, tile placement and estate management.',
      description:
        'The Castles of Burgundy is Stefan Feld’s masterpiece: a tile-placement and strategy game where players act as Burgundian princes developing their estates. Each round you roll two dice and use the results to acquire and place tiles (castles, mines, monasteries, pastures, cities) onto your player board. The prince with the most victory points wins.',
      complexityLabel: 'Medium',
      categories: ['Eurogame', 'Strategy', 'Dice', 'Medieval'],
      components: [
        '1 central game board, 4 double-sided estate player boards',
        '164 hexagonal terrain tiles, 42 goods cards, 20 silver coins',
        '9 dice, 8 scoring markers and rulebook',
      ],
      setup: [
        'Set up the central board and place hexagonal tiles on matching supply depots.',
        'Each player takes an estate board, 2 personal dice, 1 starting castle, and silver coins.',
        'Prepare the 5 phases of tiles.',
      ],
      turns: [
        {
          title: '1. Roll dice',
          text: 'At the start of each round, players roll their two dice; these dictate which actions you can take.',
        },
        {
          title: '2. Take actions',
          text: 'With each die you can take a tile from the board (matching depot), place a tile onto your estate (orthogonally adjacent to an existing tile matching the die value), take goods, or sell goods.',
        },
        {
          title: '3. Using workers',
          text: 'Spend worker tiles to adjust a die value by +1 or -1.',
        },
        {
          title: '4. Round end',
          text: 'When all players use both dice, the round ends and the next set of tiles is prepared.',
        },
      ],
      rules: [
        {
          title: 'Placement rule',
          text: 'Any new tile placed on your board must be orthogonally adjacent to an already placed tile; the die value must match the board section.',
        },
        {
          title: 'Region bonuses',
          text: 'Completing a contiguous region of matching terrain yields immediate victory points and bonuses.',
        },
      ],
      scoring: [
        'Points earned immediately for completing regions, selling goods, silver mines, and endgame bonuses.',
      ],
      tips: [
        'Build silver mines early to ensure purchasing power for crucial tiles.',
      ],
      mistakes: [
        'Forgetting that tiles must be placed adjacent to existing tiles on your estate board.',
      ],
      variants: [
        'Recent editions (Special Edition) include integrated mini-expansions and upgraded components.',
      ],
    },
  },
  {
    slug: 'blood-on-the-clocktower',
    players: { min: 5, max: 20 },
    playTime: { min: 60, max: 120 },
    age: 15,
    year: 2022,
    designer: 'Steven Medway',
    publisher: 'The Pandemonium Institute',
    complexity: 4,
    artKey: 'masks',
    palette: { bg: '#1a0000', accent: '#e74c3c', ink: '#0a0000', soft: '#fadbd8' },
    youtube: {
      id: 'M-aZP47Nm9g',
      title: 'How to Play | Blood on the Clocktower',
      channel: 'Blood on the Clocktower',
    },
    ro: {
      name: 'Blood on the Clocktower',
      aliases: ['blood on the clocktower', 'clocktower', 'sange pe clopotnita', 'sânge pe clopotniță'],
      tagline: 'Jocul suprem de deducție și mister: morții vorbesc, demonii ucid, iar jocul continuă și după moarte.',
      description:
        'Blood on the Clocktower este un joc social de deducție și roluri ascunse extrem de sofisticat, superior clasicului Mafia/Werewolf. Un jucător este Povestitorul (Storyteller), în timp ce ceilalți sunt săteni sau minioni/demoni. Ceea ce îl face revoluționar este că jucătorii morți păstrează dreptul de vot și pot vorbi în continuare, iar mulți săteni primesc informații eronate fără să știe.',
      complexityLabel: 'Greu',
      categories: ['Deducție', 'Roluri ascunse', 'Petrecere', 'Masterpiece'],
      components: [
        'Grもあり de jetoane de personaje, pungi de grimoire (grimoarul povestitorului)',
        'Jetoane de zi/noapte, piese de vot și regulament complet cu scripturi',
      ],
      setup: [
        'Un jucător experimentat devine Povestitorul (Storyteller) și își configurează grimoarul secret cu rolurile potrivite numărului de jucători.',
        'Fiecare jucător primește în secret un jeton cu rolul său (Sătean, Outsider, Minion sau Demon).',
        'Se dă startul primei nopți, în care povestitorul trezește rând pe rând personajele cu abilități nocturne.',
      ],
      turns: [
        {
          title: '1. Noaptea (Night phase)',
          text: 'Toată lumea închide ochii. Povestitorul trezește pe rând personajele (Demonul ucide, Minionii complotează, Sătenii investighează).',
        },
        {
          title: '2. Ziua și discuțiile (Day phase)',
          text: 'Se deschid ochii și se anunță cine a murit peste noapte. Jucătorii discută liber în privat sau public pentru a afla adevărul.',
        },
        {
          title: '3. Nominalizarea și votul',
          text: 'Oricine poate nominaliza pe cineva spre executare; se votează, iar majoritatea decide cine este spânzurat.',
        },
        {
          title: '4. Moartea nu oprește jocul',
          text: 'Jucătorii uciși își păstrează un singur vot fantomă pentru restul partidei și pot vorbi în continuare.',
        },
      ],
      rules: [
        {
          title: 'Rolul Povestitorului',
          text: 'Povestitorul controlează fluxul nopții, gestionează informațiile false și adaptează dinamica jocului.',
        },
        {
          title: 'Informații false',
          text: 'Anumite personaje (Drunk, Recluse) primesc intenționat informații greșite crezând că sunt corecte.',
        },
        {
          title: 'Condiția de victorie',
          text: 'Bunul câștigă dacă demonul este executat; Răul câștigă dacă rămân doar doi jucători în viață.',
        },
      ],
      scoring: [
        'Joc pur narativ; echipa (Bine sau Rău) care își îndeplinește obiectivul câștigă.',
      ],
      tips: [
        'Nu ai cum să fii sigur 100% de nicio informație, deoarece otrăvirile și beatitudinea pot deforma adevărul.',
        'Chiar și după moarte, folosește-ți votul fantomă cu maximă înțelepciune în momentele cheie.',
      ],
      mistakes: [
        'Să crezi că un jucător mort nu mai contează (votul fantomă și discuțiile pot răsturna jocul).',
      ],
      variants: [
        'Trei scripturi oficiale de bază: Trouble Brewing, Bad Moon Rising și Sects & Violets.',
      ],
    },
    en: {
      name: 'Blood on the Clocktower',
      aliases: ['blood on the clocktower', 'clocktower'],
      tagline: 'The ultimate social deduction masterpiece: the dead speak, demons kill, and play continues after death.',
      description:
        'Blood on the Clocktower is a highly sophisticated social deduction and hidden-role game, far surpassing classic Mafia/Werewolf. One player acts as the Storyteller while others are villagers, minions, or demons. Revolutionary mechanics include dead players retaining their ghost vote and speech, and townsfolk often receiving poisoned false info unknowingly.',
      complexityLabel: 'Heavy',
      categories: ['Deduction', 'Hidden Roles', 'Party', 'Masterpiece'],
      components: [
        'Character token grimoire bag (Storyteller’s secret grimoire)',
        'Day/night tokens, ghost vote tokens and script rulebooks',
      ],
      setup: [
        'An experienced player becomes the Storyteller and sets up the secret grimoire with roles matching player count.',
        'Each player secretly receives a character token (Townsfolk, Outsider, Minion, or Demon).',
        'Night one begins, with the Storyteller waking characters with nocturnal abilities one by one.',
      ],
      turns: [
        {
          title: '1. Night phase',
          text: 'Everyone closes their eyes. The Storyteller wakes characters sequentially (Demon kills, Minions plot, Townsfolk investigate).',
        },
        {
          title: '2. Day and discussion',
          text: 'Eyes open and overnight deaths are announced. Players chat freely in private or public to uncover the truth.',
        },
        {
          title: '3. Nomination and voting',
          text: 'Anyone can nominate a player for execution; a majority vote decides who is hanged.',
        },
        {
          title: '4. Death is not the end',
          text: 'Executed or slain players retain a single ghost vote for the rest of the game and may still talk.',
        },
      ],
      rules: [
        {
          title: 'The Storyteller',
          text: 'The Storyteller runs the night phase, manages false information, and guides game pacing.',
        },
        {
          title: 'False information',
          text: 'Specific characters (Drunk, Recluse) receive misleading info while believing it is true.',
        },
      ],
      scoring: [
        'Narrative team victory; Good wins if the demon dies, Evil wins if only two players remain alive.',
      ],
      tips: [
        'Never trust any information 100%, as poisoning and drunkenness distort the truth.',
      ],
      mistakes: [
        'Assuming dead players are irrelevant (ghost votes and discussion can swing the game).',
      ],
      variants: [
        'Three core official scripts: Trouble Brewing, Bad Moon Rising, and Sects & Violets.',
      ],
    },
  },
  {
    slug: 'high-risk',
    players: { min: 2, max: 4 },
    playTime: { min: 20, max: 20 },
    age: 8,
    year: 2019,
    designer: 'Brett J. Gilbert & Trevor Benjamin',
    publisher: 'IELLO',
    complexity: 2,
    artKey: 'board',
    palette: { bg: '#1d3557', accent: '#e63946', ink: '#0b1320', soft: '#f1faee' },
    youtube: {
      id: 'NHQylg9oFwA',
      title: 'How to Play Risk',
      channel: 'WikiHow',
    },
    ro: {
      name: 'High Risk',
      aliases: ['high risk board game', 'high risk iello', 'jocul high risk'],
      tagline: 'Expediție montană în epica epocă de aur a alpinismului: zaruri, curaj și prudență pe stâncă.',
      description:
        'High Risk este un joc de zaruri de tip „push-your-luck” și urcare pe munte creat de Brett J. Gilbert și Trevor Benjamin. Conduci o echipă de alpiniști legați în coardă spre vârful muntelui. Zarurile îți oferă simboluri de ascensiune, vreme sau pericol. Dacă riști prea mult și obții doar pericole, cel mai înalt alpinist al tău va cădea în prăpastie. Adu-ți toți alpiniștii pe summit pentru a câștiga.',
      complexityLabel: 'Ușor',
      categories: ['Zaruri', 'Familie', 'Push-your-luck', 'Alpinism'],
      components: [
        '1 tablă de joc reprezentând muntele (tabăra de bază, bivouacuri, stânci și summit)',
        '16 jetoane de alpiniști (câte 4 în 4 culori)',
        '6 zaruri speciale de expediție și regulament',
      ],
      setup: [
        'Așază tabla de munte în centrul mesei și pregătește cele 6 zaruri.',
        'Fiecare jucător își alege o culoare și plasează numărul indicat de alpiniști în Tabăra de Bază (Basecamp).',
        'Stabiliți primul jucător la întâmplare.',
      ],
      turns: [
        {
          title: '1. Aruncarea zarurilor',
          text: 'Arunci toate cele 6 zaruri; în turele următoare reiei doar zarurile de pericol (Danger) păstrate anterior.',
        },
        {
          title: '2. Păstrarea simbolurilor',
          text: 'Pune deoparte zarurile de ascensiune (Ascension) și vreme (Weather). Dacă obții doar pericole, liderul tău cade.',
        },
        {
          title: '3. Continuă sau te oprești (Rest / Boost)',
          text: 'Poți opri voluntar tura (Rest) pentru a avansa un alpinist pe munte cu atâtea spații câte simboluri de ascensiune ai strâns, sau poți risca din nou.',
        },
        {
          title: '4. Căderea (Fall)',
          text: 'Dacă la final obții doar pericol, cel mai înalt alpinist al tău cade până la primul refugiu sigur de dedesubt.',
        },
      ],
      rules: [
        {
          title: 'Regula cățărării',
          text: 'Alpiniștii sunt legați în coardă, ceea ce îi împiedică să cada direct la baza muntelui dacă există un alt coechipier dedesubt.',
        },
        {
          title: 'Ciocnirea pe stânci',
          text: 'Dacă un alpinist își încheie mișcarea pe o stâncă deja ocupată, ocupantul anterior este împins în jos pe primul loc liber.',
        },
      ],
      scoring: [
        'Primul jucător care reușește să își ducă toți alpiniștii pe Vârf (Summit) câștigă instantaneu jocul.',
      ],
      tips: [
        'Nu împinge norocul prea departe când ești aproape de vârf; prudența salvează alpiniștii.',
      ],
      mistakes: [
        'Să riști să rerolezi zarurile de pericol când ai strâns deja suficiente simboluri de ascensiune.',
      ],
      variants: [
        'Numărul de alpiniști per jucător se ajustează în funcție de numărul participanților (2 la 4 jucători).',
      ],
    },
    en: {
      name: 'High Risk',
      aliases: ['high risk board game', 'high risk iello'],
      tagline: 'Mountain climbing expedition in the golden age of mountaineering: dice, courage and prudence.',
      description:
        'High Risk is a push-your-luck mountain climbing dice game designed by Brett J. Gilbert and Trevor Benjamin. Lead a roped team of climbers toward the mountain summit. Dice grant ascension, weather, or danger symbols. If you push your luck too far and roll only danger, your lead climber falls down the mountain. Get all climbers to the summit to win.',
      complexityLabel: 'Easy',
      categories: ['Dice', 'Family', 'Push-your-luck', 'Mountaineering'],
      components: [
        '1 mountain game board (Basecamp, Bivouacs, Cliffs, and Summit)',
        '16 climber tokens (4 in each of 4 colours)',
        '6 special expedition dice and rulebook',
      ],
      setup: [
        'Place the mountain board in the center and set out the 6 dice.',
        'Each player chooses a colour and places their starting climber tokens in the Basecamp.',
        'Choose a first player at random.',
      ],
      turns: [
        {
          title: '1. Roll the dice',
          text: 'Roll all 6 dice; on subsequent rolls during your turn, re-roll only the Danger dice kept from previous rolls.',
        },
        {
          title: '2. Set aside symbols',
          text: 'Set aside Ascension and Weather dice. If you roll only Danger, your lead climber falls.',
        },
        {
          title: '3. Rest or push on',
          text: 'Voluntarily end your turn (Rest) to advance one climber up the mountain by as many spaces as your collected Ascension symbols, or push your luck again.',
        },
        {
          title: '4. Falling',
          text: 'If you are forced to end on Danger, your highest climber falls down to the next open lower zone.',
        },
      ],
      rules: [
        {
          title: 'Roped together',
          text: 'Climbers are roped together, preventing teammates from falling all the way to basecamp if a lower teammate is present.',
        },
        {
          title: 'Cliff bumping',
          text: 'Landing on an occupied cliff forces the existing occupant down to the next open space.',
        },
      ],
      scoring: [
        'The first player to get all their climber tokens to the Summit wins the game.',
      ],
      tips: [
        'Do not push your luck too far when close to the summit; caution saves climbers.',
      ],
      mistakes: [
        'Risking re-rolls on danger dice when you have already secured enough ascension symbols.',
      ],
      variants: [
        'Climber token counts scale dynamically with player count (2 to 4 players).',
      ],
    },
  },
  {
    slug: 'chatham-city',
    players: { min: 2, max: 4 },
    playTime: { min: 60, max: 60 },
    age: 12,
    year: 2011,
    designer: 'Gary Dykstra',
    publisher: 'Funforge / R&R Games',
    complexity: 2,
    artKey: 'board',
    palette: { bg: '#332211', accent: '#ffaa00', ink: '#110a03', soft: '#fff5e6' },
    youtube: {
      id: 'a8bY3zI9FL4',
      title: 'How to Play Coup',
      channel: 'Geek & Sundry',
    },
    ro: {
      name: 'Chatham City',
      aliases: ['chatham city', 'catham city', 'chatham city board game'],
      tagline: 'Construcție navală și portuară în secolul XIX: licitații, influență și dominație economică.',
      description:
        'Chatham City este un joc de strategie economică și licitații ambientat în secolul al XIX-lea, în portul britanic Chatham. Jucătorii sunt magnati navali care licitează pentru contracte de construcție a vaselor de război, investesc în infrastructură portuară și își sporesc influența politică și financiară. Magnatul cu cea mai mare avere și prestigiu la final câștigă.',
      complexityLabel: 'Mediu',
      categories: ['Economic', 'Licitații', 'Strategie', 'Istoric'],
      components: [
        '1 tablă de joc cu portul Chatham și șantierele navale',
        'Cărți de contracte, jetoane de clădiri și resurse',
        'Bancnote/monede și regulament de joc',
      ],
      setup: [
        'Așază tabla de joc în centrul mesei și pregătește teancurile de contracte și clădiri portuare.',
        'Fiecare jucător primește capital de pornire și componentele de culoare corespunzătoare.',
      ],
      turns: [
        {
          title: '1. Faza de licitație',
          text: 'Licitează pentru contracte valoroase de construcție a navelor de război britanice.',
        },
        {
          title: '2. Achiziția de clădiri',
          text: 'Investește în docuri, ateliere și depozite pentru a optimiza producția.',
        },
        {
          title: '3. Executarea contractelor',
          text: 'Livrasează navele la termen pentru a încasa profituri uriașe și puncte de prestigiu.',
        },
      ],
      rules: [
        {
          title: 'Regula licitațiilor',
          text: 'Fondurile sunt limitate; licitează inteligent fără să rămâi fără lichidități pentru construcții.',
        },
        {
          title: 'Influența portuară',
          text: 'Controlul anumitor docuri oferă reduceri permanente la materii prime.',
        },
      ],
      scoring: [
        'La final se adună banii cash, valoarea clădirilor și punctele de pe contractele îndeplinite.',
      ],
      tips: [
        'Diversifică-ți investițiile între contracte rapide și clădiri generatoare de venit pasiv.',
      ],
      mistakes: [
        'Să supralicitezi pe un singur contract și să intri în faliment timp de mai multe runde.',
      ],
      variants: [
        'Reguli avansate pentru turnee economice cu penalizări de împrumut.',
      ],
    },
    en: {
      name: 'Chatham City',
      aliases: ['chatham city', 'catham city'],
      tagline: '19th-century naval shipbuilding and port development: auctions, influence and economic dominance.',
      description:
        'Chatham City is an economic strategy and auction game set in 19th-century Britain at the Chatham dockyards. Players act as naval tycoons bidding for Royal Navy warship construction contracts, investing in port infrastructure, and boosting their political and financial influence. The wealthiest and most prestigious tycoon wins.',
      complexityLabel: 'Medium',
      categories: ['Economic', 'Auctions', 'Strategy', 'Historical'],
      components: [
        '1 game board featuring Chatham port and shipyards',
        'Contract cards, building tiles and resources',
        'Currency notes and rulebook',
      ],
      setup: [
        'Place the game board in the center and arrange contract and port building stacks.',
        'Each player receives starting capital and player components.',
      ],
      turns: [
        {
          title: '1. Auction phase',
          text: 'Bid for lucrative British warship construction contracts.',
        },
        {
          title: '2. Building acquisition',
          text: 'Invest in docks, workshops, and warehouses to optimize production.',
        },
        {
          title: '3. Fulfilling contracts',
          text: 'Deliver ships on schedule to collect massive profits and prestige points.',
        },
      ],
      rules: [
        {
          title: 'Bidding rules',
          text: 'Funds are limited; bid wisely without running out of cash for construction.',
        },
        {
          title: 'Port influence',
          text: 'Controlling specific docks grants permanent raw material discounts.',
        },
      ],
      scoring: [
        'Endgame points total cash, building values, and completed contract prestige.',
      ],
      tips: [
        'Diversify investments between quick contracts and passive income buildings.',
      ],
      mistakes: [
        'Overbidding on a single contract and going bankrupt for multiple rounds.',
      ],
      variants: [
        'Advanced rules for economic tournaments with loan penalties.',
      ],
    },
  },
  {
    slug: 'cartographers',
    players: { min: 1, max: 100 },
    playTime: { min: 30, max: 45 },
    age: 10,
    year: 2019,
    designer: 'Jordy Adan',
    publisher: 'Thunderworks Games',
    complexity: 2,
    artKey: 'expedition',
    palette: { bg: '#2f3e46', accent: '#52b788', ink: '#131b20', soft: '#d8f3dc' },
    youtube: {
      id: 'yCt5JFkbOvc',
      title: 'Cartographers - How To Play',
      channel: 'Watch It Played',
    },
    ro: {
      name: 'Cartographers',
      aliases: ['cartographers', 'cartographers board game', 'cartografii'],
      tagline: 'Desenează harta regatului: explorează ținuturile, evită monștrii și revendică cele mai bune terenuri.',
      description:
        'Cartographers este apreciat joc de tip „roll-and-write” sau „flip-and-write” în care cartografii regatului desenează pe propria foaie de hărți păduri, sate, ape, mrunțișuri și munți în funcție de cărțile de explorare întoarse. Atenție la ambuscadele monștrilor pe care le desenează vecinii tăi pe harta ta! Jucătorul cu cele mai multe reputații la finalul celor 4 sezoane câștigă.',
      complexityLabel: 'Ușor',
      categories: ['Flip-and-write', 'Familie', 'Explorare', 'Puzzle'],
      components: [
        'Pachete de cărți de explorare (terenuri, monștri, sezoane, edicte)',
        'Bloc de foi de hărți cu două fețe și creioane',
        'Regulament de joc',
      ],
      setup: [
        'Fiecare jucător primește o foaie de hărți și un creion.',
        'Pregătește cărțile de sezoane (Primăvară, Vară, Toamnă, Iarnă) și trage aleatoriu două cărți de edict (obiective de punctare) pentru sezonul curent.',
        'Amestecă pachetul de explorare și plasează-l la îndemână.',
      ],
      turns: [
        {
          title: '1. Întoarce cartea de explorare',
          text: 'Se dezvăluie o carte care indică o formă geometrică de teren (pădure, apă, câmpie etc.) și tipul acesteia.',
        },
        {
          title: '2. Desenează pe hartă',
          text: 'Fiecare jucător desenează forma respectivă pe propria foaie de hărți, rotind-o sau oglindind-o cum dorește, încercând să acopere munții sau să creeze regiuni mari.',
        },
        {
          title: '3. Ambuscadele cu monștri',
          text: 'Dacă apare o carte de ambuscadă, pasezi foaia vecinului care îți desenează un monstru pe hartă, penalizându-ți punctajul.',
        },
        {
          title: '4. Schimbarea sezonului',
          text: 'Când timpul de pe cărți se epuizează, sezonul se încheie și se punctează obiectivele active.',
        },
      ],
      rules: [
        {
          title: 'Pătratele de munte',
          text: 'Înconjurarea completă a unui munte pe hartă aduce monede bonus valoroase.',
        },
        {
          title: 'Monștrii pe hartă',
          text: 'Spațiile neacoperite adiacente monștrilor scad reputația la sfârșit de sezon.',
        },
      ],
      scoring: [
        'Puncte de reputație acordate de edicte în funcție de modul în care ai desenat terenurile în fiecare din cele 4 sezoane, minus penalizările de monștri.',
      ],
      tips: [
        'Planifică spațiul cu atenție; lăsarea de goluri izolate pe hartă te va costa scump la punctajul monștrilor.',
        'Încearcă să îndeplinești obiectivele active în sezonul în care punctează dublu.',
      ],
      mistakes: [
        'Să desenezi forme de teren încălcând marginile hărții sau suprapunându-le peste spații interzise.',
      ],
      variants: [
        'Cartographers Heroes aduce noi eroi, abilități și monștri combatinți.',
      ],
    },
    en: {
      name: 'Cartographers',
      aliases: ['cartographers'],
      tagline: 'Draw the realm map: explore lands, avoid monsters and claim the finest territories.',
      description:
        'Cartographers is a celebrated flip-and-write game where royal cartographers draw forests, villages, water, wastelands, and mountains onto their map sheets based on revealed exploration cards. Beware of monster ambushes drawn by your neighbors onto your map! The player with the most reputation at the end of 4 seasons wins.',
      complexityLabel: 'Easy',
      categories: ['Flip-and-write', 'Family', 'Exploration', 'Puzzle'],
      components: [
        'Exploration card decks (terrain, monsters, seasons, edicts)',
        'Double-sided map pad and pencils',
        'Rulebook',
      ],
      setup: [
        'Each player receives a map sheet and pencil.',
        'Prepare season cards (Spring, Summer, Autumn, Winter) and randomly draw two edict scoring cards for the active season.',
        'Shuffle the exploration deck and place it within reach.',
      ],
      turns: [
        {
          title: '1. Reveal exploration card',
          text: 'A card is revealed showing a geometric terrain shape (forest, water, farm, etc.) and its type.',
        },
        {
          title: '2. Draw on your map',
          text: 'Every player draws that shape onto their map sheet, rotating or mirroring as desired, trying to cover mountains or build large regions.',
        },
        {
          title: '3. Monster ambushes',
          text: 'If an ambush card appears, pass your sheet to your neighbor who draws a monster on it, penalizing your score.',
        },
        {
          title: '4. Season change',
          text: 'When time points on cards run out, the season ends and active goals are scored.',
        },
      ],
      rules: [
        {
          title: 'Mountain spaces',
          text: 'Completely surrounding a mountain on your map yields valuable bonus coins.',
        },
        {
          title: 'Monsters on map',
          text: 'Uncovered spaces adjacent to monsters deduct reputation at season end.',
        },
      ],
      scoring: [
        'Reputation points awarded by edicts based on your map drawings across all 4 seasons, minus monster penalties.',
      ],
      tips: [
        'Plan space carefully; leaving isolated empty gaps will cost you dearly in monster penalties.',
      ],
      mistakes: [
        'Drawing terrain shapes outside map boundaries or over forbidden spaces.',
      ],
      variants: [
        'Cartographers Heroes introduces new heroes, abilities, and combat monsters.',
      ],
    },
  },
];
