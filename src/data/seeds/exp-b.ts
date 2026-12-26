import type { NewGameSeed } from '../game-seed';

export const EXP_B_SEEDS: NewGameSeed[] = [
  {
    slug: '7-wonders-leaders',
    players: { min: 3, max: 7 },
    playTime: { min: 30, max: 40 },
    age: 10,
    year: 2011,
    designer: 'Antoine Bauza',
    publisher: 'Repos Production',
    complexity: 3,
    artKey: 'wonders',
    palette: { bg: '#4a3b2c', accent: '#d4af37', ink: '#1c150e', soft: '#fbf5e6' },
    youtube: {
      id: 'f6QrBlHfGSQ',
      title: 'How To Play - 7 WONDERS: LEADERS',
      channel: 'Prague Golf & Games',
    },
    ro: {
      name: '7 Wonders: Leaders',
      aliases: ['7 wonders leaders', '7 w leaders', 'lideri 7 wonders', '7 minuni lideri'],
      tagline: 'Personalități istorice la cârma civilizației tale: investește în lideri și obține avantaje unice.',
      description:
        '7 Wonders: Leaders este prima extensie pentru celebrul joc 7 Wonders. Introduce cărți de lideri (filozofi, generali, oameni de știință și împărați) care pot fi recrutați la începutul fiecărei vârste plătind monede, folosiți pentru a construi etape ale Minunii sau vânduți pentru 3 monede. Liderii oferă efecte permanente sau puncte de victorie suplimentare fără a schimba condițiile de victorie de bază.',
      complexityLabel: 'Mediu',
      categories: ['Strategie', ' 카드', 'Antichitate', 'Extensie'],
      components: [
        '55 de cărți de lider (standard, expert și bonus pentru Cities)',
        '2 table de Minune noi (Roma și Abu Simbel) și 18 monede cu valoarea 6',
        'Carnet de scor și regulament',
      ],
      setup: [
        'Urmează regulile de bază, dar fiecare jucător primește câte 6 monede la început în loc de 3.',
        'La începutul jocului, împarte în secret câte 4 cărți de lider fiecărui jucător prin mecanismul de draft (alegi una, dai restul mai departe).',
        'La începutul fiecărei Vârste (I, II, III), fiecare jucător are o fază de recrutare în care alege un lider din mâna rămasă.',
        'Păstrează restul liderilor cu fața în jos până la următoarea Vârstă.',
      ],
      turns: [
        {
          title: '1. Faza de selecție (draft)',
          text: 'Înainte de Vârsta I, fiecare jucător își alege un lider din cele 4 primite și pasează restul mâinii vecinului, până când rămâne cu 4 lideri pentru tot jocul.',
        },
        {
          title: '2. Faza de recrutare',
          text: 'La începutul fiecărei Vârste, alege un lider din mâna ta. Poți să îl recrutezi plătind costul în monede, să îl folosești ca etapă de Minune sau să îl vinzi pentru 3 monede.',
        },
        {
          title: '3. Desfășurarea Vârstei',
          text: 'După recrutare, Vârsta se joacă normal după regulile 7 Wonders; liderul recrutat oferă bonusuri permanente sau efecte active în orașul tău.',
        },
        {
          title: '4. Vârsta a III-a și finalul',
          text: 'În Vârsta a III-a recrutezi ultimul lider rămas, iar la final punctezi punctele aduse de lideri alături de celelalte clădiri.',
        },
      ],
      rules: [
        {
          title: 'Costul liderilor',
          text: 'Recrutarea unui lider se face plătind costul său în monede către rezervă; prețul depinde adesea de Vârstă sau este fix, în funcție de carte.',
        },
        {
          title: 'Vânzarea și Minunea',
          text: 'Poți plasa un lider sub Minune pentru a construi o etapă sau îl poți vinde direct pentru 3 monede, exact ca o carte de Vârstă obișnuită.',
        },
        {
          title: 'Roma și Abu Simbel',
          text: 'Noile table de Minune oferă spații și puteri dedicate interacțiunii cu liderii, putând fi folosite în locul celor din jocul de bază.',
        },
        {
          title: 'Compatibilitate',
          text: 'Liderii se combină perfect cu extensiile Cities și Armada, extinzând complexitatea strategică.',
        },
      ],
      scoring: [
        'Liderii aduc puncte directe de victorie, monede sau multiplicatori la finalul jocului, înscriși pe rândul dedicat din carnetul de scor.',
        'Condițiile de victorie militară și științifică rămân neschimbate, liderii adăugând doar un plus de flexibilitate strategică.',
      ],
      tips: [
        'Alege lideri care se potrivesc cu strategia ta de culori (știință, armată sau comerț) încă din faza de draft.',
        'Nu subestima monede; ai nevoie de lichiditate pentru a recruta lideri scumpi în Vârsta a II-a și a III-a.',
        'Dacă nu ai bani sau nu te ajută liderul în mână, vinde-l pentru 3 monede sau folosește-l la Minune.',
      ],
      mistakes: [
        'Să uiți că ai primit 6 monede la început în loc de 3.',
        'Să recrutezi lideri care nu au sinergie cu clădirile tale doar pentru că au puncte mari.',
        'Să ignori faza de draft a liderilor, lăsând adversarilor combinații imbatabile.',
      ],
      variants: [
        'Pentru primele jocuri cu extensia, folosiți doar liderii standard și excludeți cărțile de expert.',
        'Poți juca cu toate extensiile combinate (Leaders, Cities, Armada) folosind foaia de scor extinsă.',
      ],
      note: 'Extensie oficială pentru 7 Wonders; necesită jocul de bază și nu poate fi jucată de sine stătător.',
    },
    en: {
      name: '7 Wonders: Leaders',
      aliases: ['7 wonders leaders', 'leaders expansion'],
      tagline: 'Historical figures at the helm of your civilization: invest in leaders and gain unique advantages.',
      description:
        '7 Wonders: Leaders is the first expansion for the acclaimed 7 Wonders. It introduces leader cards (philosophers, generals, scientists and emperors) that can be recruited at the start of each Age by paying coins, used to build Wonder stages, or sold for 3 coins. Leaders provide permanent effects and bonus victory points without altering base win conditions.',
      complexityLabel: 'Medium',
      categories: ['Strategy', 'Card Game', 'Antiquity', 'Expansion'],
      components: [
        '55 leader cards (Standard, Expert, and Cities bonus cards)',
        '2 new Wonder boards (Rome and Abu Simbel) and 18 coins worth 6',
        'Score pad and rulebook',
      ],
      setup: [
        'Follow base setup, but each player starts with 6 coins instead of 3.',
        'At the start of the game, draft 4 leader cards simultaneously by keeping one and passing the rest.',
        'At the beginning of each Age, recruit one leader from your remaining hand.',
        'Keep unchosen leaders face down until the next Age recruitment phase.',
      ],
      turns: [
        {
          title: '1. Selection draft',
          text: 'Before Age I, draft 4 leader cards from an initial hand of 4 passed between players, keeping 4 for the game.',
        },
        {
          title: '2. Recruitment phase',
          text: 'At the start of each Age, select a leader: recruit by paying its coin cost, use it as a Wonder stage, or sell it for 3 coins.',
        },
        {
          title: '3. Age gameplay',
          text: 'After recruitment, play the Age normally; your recruited leader grants ongoing bonuses or active effects in your city.',
        },
        {
          title: '4. Age III and endgame',
          text: 'Recruit your final leader in Age III, then score leader points alongside your buildings at the end.',
        },
      ],
      rules: [
        {
          title: 'Leader costs',
          text: 'Recruit a leader by paying their coin cost to the reserve; costs vary by card and Age.',
        },
        {
          title: 'Selling and Wonders',
          text: 'You may tuck a leader under your Wonder board for staging or discard it for 3 coins, just like a regular Age card.',
        },
        {
          title: 'Rome and Abu Simbel',
          text: 'The new Wonder boards offer unique interactions with leaders and can replace base boards.',
        },
        {
          title: 'Compatibility',
          text: 'Leaders integrate smoothly with Cities and Armada expansions for deeper tactical play.',
        },
      ],
      scoring: [
        'Leaders grant direct victory points, coins, or end-game set bonuses scored on the dedicated row of the score pad.',
        'Military and science victory rules remain unchanged.',
      ],
      tips: [
        'Draft leaders that synergize with your chosen strategy (science, military or commerce) early.',
        'Maintain coin liquidity; you need cash to recruit expensive leaders in Ages II and III.',
        'If a leader does not fit your build, sell them for 3 coins or use them for a Wonder stage.',
      ],
      mistakes: [
        'Forgetting the starting coin count of 6 instead of 3.',
        'Drafting leaders without building synergy simply because their point value is high.',
        'Ignoring leader draft priorities and handing opponents overpowered combinations.',
      ],
      variants: [
        'For initial games with this expansion, use only Standard leaders and exclude Experts.',
        'Combine with Cities and Armada using the full combined score pad.',
      ],
      note: 'Official expansion for 7 Wonders; requires the base game and is not standalone.',
    },
  },
  {
    slug: '7-wonders-cities',
    players: { min: 3, max: 7 },
    playTime: { min: 35, max: 45 },
    age: 10,
    year: 2012,
    designer: 'Antoine Bauza',
    publisher: 'Repos Production',
    complexity: 3,
    artKey: 'wonders',
    palette: { bg: '#232b30', accent: '#ff6b6b', ink: '#0f1315', soft: '#f2f4f6' },
    youtube: {
      id: 'nV-4qaCABnI',
      title: 'How To Play - 7 WONDERS: CITIES',
      channel: 'Prague Golf & Games',
    },
    ro: {
      name: '7 Wonders: Cities',
      aliases: ['7 wonders cities', '7 w cities', 'orase 7 wonders'],
      tagline: 'Diplomație, datori si clădiri negre în anticitate: navighează prin intrigi și spionează rivalii.',
      description:
        '7 Wonders: Cities adaugă cărțile negre de clădiri care introduc noi mecanici precum datoriile, spionajul, diplomația și jetoanele de interacțiune directă. Cu două table de Minune noi (Byzantium și Petra) și opțiunea de joc pe echipe, Cities adâncește interacțiunea între jucători și sporește importanța fluxului de monede.',
      complexityLabel: 'Mediu',
      categories: ['Strategie', 'Card Game', 'Intrigă', 'Extensie'],
      components: [
        '42 de cărți de oraș (cărți negre împărțite pe cele 3 Vârste)',
        '2 table de Minune (Byzantium și Petra), 4 jetoane de diplomație și 26 de jetoane de datorie (-1 și -5)',
        'Monede de valoare 6 și carnet de scor',
      ],
      setup: [
        'Pregătește pachetele de Vârstă I, II și III adăugând cărțile negre corespunzătoare numărului de jucători, alături de cărțile purpurii obișnuite.',
        'Așază jetoanele de datorie și de diplomație în centrul mesei.',
        'Împarte câte o tabletă de Minune și 6 monede fiecărui jucător.',
        'Distribuie mâinile de cărți de Vârstă I incluzând cărțile negre amestecate în pachet.',
      ],
      turns: [
        {
          title: '1. Cărți negre în draft',
          text: 'În timpul draftului din fiecare Vârstă, tragi și cărți negre care oferă efecte speciale de spionaj, monede, pierderi provocate adversarilor sau jetoane de diplomație.',
        },
        {
          title: '2. Efectul de diplomație',
          text: 'Anumite cărți negre îți dau un jeton de diplomație: te scutesc de conflictele militare cu vecinii în runda respectivă.',
        },
        {
          title: '3. Datorii și monede',
          text: 'Unele clădiri obligă adversarii să piardă monede sau să contracteze jetoane de datorie cu valoare negativă (-1 sau -5 puncte la final).',
        },
        {
          title: '4. Finalul și echipele',
          text: 'La finalul Vârstei a III-a se adună punctele de pe clădirile negre, datoriile și interacțiunile de pe tablă; variantă de echipă disponibilă.',
        },
      ],
      rules: [
        {
          title: 'Clădirile negre',
          text: 'Se construiesc ca orice clădire plătind costul în resurse sau monede; efectele lor afectează ambii vecini sau întreg tableul.',
        },
        {
          title: 'Jetoanele de datorie',
          text: 'Dacă nu poți plăti un cost impus de o carte negru sau de un efect, iei un jeton de datorie care scade punctele la final.',
        },
        {
          title: 'Diplomația',
          text: 'Un jeton de diplomație plasat pe conflictul militar cu un vecin anulează confruntarea militară de la sfârșitul Vârstei pentru acea graniță.',
        },
        {
          title: 'Jocul pe echipe',
          text: 'Extensia include reguli oficiale pentru a juca în echipe de 2, combinând resursele și scorul.',
        },
      ],
      scoring: [
        'Cărțile negre aduc puncte directe, monede și bonusuri de final de joc.',
        'Jetoanele de datorie scad puncte (-1 sau -5 fiecare), penalizând jucătorii care au ignorat lichiditățile.',
      ],
      tips: [
        'Fii atent la datoriile pe care le provoci adversarilor; pot decide câștigătorul în partide strânse.',
        'Folosește diplomația când vecinul tău este extrem de puternic militar și nu vrei să pierzi jetoane de înfrângere.',
        'Cărțile negre oferă adesea mult aur, facilitând achizițiile scumpe din Vârsta a III-a.',
      ],
      mistakes: [
        'Să ignori monedele și să fii obligat să iei jetoane de datorie grele.',
        'Să nu amesteci corect cărțile negre în pachetele fiecărei Vârste.',
        'Să uiți că diplomația anulează doar conflictul militar de la sfârșitul Vârstei respective.',
      ],
      variants: [
        'Modul pe echipe pentru 4 sau 6 jucători schimbă complet dinamica partidei.',
        'Se poate combina cu Leaders și Armada.',
      ],
      note: 'Extensie oficială 7 Wonders; necesită jocul de bază.',
    },
    en: {
      name: '7 Wonders: Cities',
      aliases: ['7 wonders cities', 'cities expansion'],
      tagline: 'Diplomacy, debt and black buildings in antiquity: navigate intrigues and spy on your rivals.',
      description:
        '7 Wonders: Cities adds black building cards introducing new mechanics such as debt, espionage, diplomacy and direct interaction tokens. Featuring two new Wonder boards (Byzantium and Petra) and a team variant, Cities deepens player interaction and raises the importance of coin flow.',
      complexityLabel: 'Medium',
      categories: ['Strategy', 'Card Game', 'Intrigue', 'Expansion'],
      components: [
        '42 city cards (black cards split across the 3 Ages)',
        '2 Wonder boards (Byzantium and Petra), 4 diplomacy tokens and 26 debt tokens (-1 and -5)',
        'Coins worth 6 and score pad',
      ],
      setup: [
        'Prepare Age I, II and III decks by shuffling in the black cards matching the player count alongside purple cards.',
        'Place debt and diplomacy tokens in the table center.',
        'Distribute Wonder boards and 6 coins to each player.',
        'Deal Age I hands including the shuffled black cards.',
      ],
      turns: [
        {
          title: '1. Black cards in draft',
          text: 'During each Age draft, black cards offer espionage effects, coins, penalties for rivals, or diplomacy tokens.',
        },
        {
          title: '2. Diplomacy effect',
          text: 'Specific black cards grant a diplomacy token, exempting you from military conflicts with neighbours that Age.',
        },
        {
          title: '3. Debt and coins',
          text: 'Certain buildings force opponents to lose coins or take negative debt tokens (-1 or -5 points at endgame).',
        },
        {
          title: '4. Endgame and teams',
          text: 'Score black building points, debts and board interactions after Age III; team variant fully supported.',
        },
      ],
      rules: [
        {
          title: 'Black buildings',
          text: 'Built like any card by paying resource or coin costs; their effects target both neighbours or all players.',
        },
        {
          title: 'Debt tokens',
          text: 'Failing to pay a card cost or effect forces you to take a debt token, losing points at the end.',
        },
        {
          title: 'Diplomacy',
          text: 'Placing a diplomacy token cancels military conflict resolution with that neighbour at the end of the Age.',
        },
        {
          title: 'Team play',
          text: 'Includes official rules for 2-player team partnerships sharing resources and scores.',
        },
      ],
      scoring: [
        'Black cards provide direct points, coins and end-game bonuses.',
        'Debt tokens deduct points (-1 or -5 each), penalizing players who ignored cash flow.',
      ],
      tips: [
        'Target rival cash flow with debt cards to swing close games.',
        'Use diplomacy when your neighbour has overwhelming military strength.',
        'Black cards often yield high coin income, funding expensive Age III structures.',
      ],
      mistakes: [
        'Ignoring coin income and incurring severe debt penalties.',
        'Failing to shuffle black cards into each Age deck correctly.',
        'Forgetting diplomacy only cancels military conflict at the end of that specific Age.',
      ],
      variants: [
        'Team mode for 4 or 6 players alters table dynamics.',
        'Fully combinable with Leaders and Armada.',
      ],
      note: 'Official 7 Wonders expansion; requires base game.',
    },
  },
  {
    slug: '7-wonders-armada',
    players: { min: 3, max: 7 },
    playTime: { min: 40, max: 50 },
    age: 10,
    year: 2018,
    designer: 'Antoine Bauza',
    publisher: 'Repos Production',
    complexity: 4,
    artKey: 'wonders',
    palette: { bg: '#10343a', accent: '#48cae4', ink: '#071618', soft: '#e0fbfc' },
    youtube: {
      id: 'YdQk4m41ua4',
      title: 'LudoChrono - 7 Wonders Armada - English Version',
      channel: 'LudovoxEN',
    },
    ro: {
      name: '7 Wonders: Armada',
      aliases: ['7 wonders armada', '7 w armada', 'armada 7 wonders', 'flote 7 wonders'],
      tagline: 'Cucerește mările cu flote navale și santiere proprii: construiește corăbii pe 4 culori.',
      description:
        '7 Wonders: Armada adaugă table individuale de Șantier naval și figurine de corăbii pe patru culori (roșu, galben, albastru, verde). Pe măsură ce investești în flote, avansezi pe piste navale care oferă bonusuri, bani sau puncte, și participi la conflicte navale separate de cele terestre. Cu cărți de Vârstă Armada și cărți de Insule, jocul adaugă un strat profund de strategie maritimă.',
      complexityLabel: 'Greu',
      categories: ['Strategie', 'Card Game', 'Navigație', 'Extensie'],
      components: [
        '1 tabletă de Minune (Siracusa) și 7 table de Șantier naval',
        '28 figurine de flote (câte 7 în 4 culori)',
        '40 jetoane de conflict naval (victorii și înfrângeri) și 8 jetoane de conflict militar',
        '24 cărți de Vârstă Armada, 27 cărți de Insule și carnet de scor',
      ],
      setup: [
        'Fiecare jucător primește o tabletă de Șantier naval și 4 corăbii de culori diferite plasate pe spațiile de start.',
        'Amestecă pachetele de cărți Armada pentru fiecare Vârstă și adaugă-le în pachetele de bază.',
        'Așază cărțile de Insule (pe nivele I, II, III) în teancuri pe masă.',
        'Pregătește jetoanele de conflict naval și militar.',
      ],
      turns: [
        {
          title: '1. Investiția în flote',
          text: 'Când construiești o carte de o anumită culoare (sau prin acțiuni speciale), poți plăti costul naval de pe șantierul tău pentru a avansa corabia corespunzătoare pe pista navală.',
        },
        {
          title: '2. Efectele pistelor navale',
          text: 'Avansarea pe o pistă navală îți aduce monede, puncte, puteri de explorare sau posibilitatea de a trage cărți de Insule.',
        },
        {
          title: '3. Conflictele navale',
          text: 'La sfârșitul fiecărei Vârste, pe lângă luptele terestre, se evaluează puterea navală a fiecărui jucător împotriva tuturor celorlalți sau în funcție de clasament.',
        },
        {
          title: '4. Explorarea insulelor',
          text: 'Când ajungi pe spațiile de insulă de pe piste, tragi o carte de Insulă care oferă beneficii majore.',
        },
      ],
      rules: [
        {
          title: 'Costul de construcție navală',
          text: 'Fiecare avans pe o pistă navală costă resurse sau monede indicate pe tableta ta de Șantier naval.',
        },
        {
          title: 'Piste colorate',
          text: 'Roșu (militar naval), Galben (comerț naval), Albastru (civil naval), Verde (știință navală); avansul oferă puncte și interacțiuni.',
        },
        {
          title: 'Conflictele navale',
          text: 'Spre deosebire de armata terestră care luptă doar cu vecinii, marina luptă cu toți ceilalți jucători de la masă.',
        },
        {
          title: 'Insulele',
          text: 'Cărțile de Insulă se obțin prin progrese navale și aduc avantaje unice de scor.',
        },
      ],
      scoring: [
        'Puncte de pe avansurile navale, jetoanele de victorie navală (1, 3, 5, 7 puncte) și cărțile de Insule.',
        'Penalizări pentru înfrângeri navale (-1, -2, -3 puncte).',
      ],
      tips: [
        'Nu neglija marina: punctele de la finalul Vârstei a III-a din conflictele navale pot decide între locurile fruntașe.',
        'Investește devreme în pista galbenă pentru a genera monede constante.',
        'Corelează culorile clădirilor construite cu pistele navale pe care vrei să avansezi.',
      ],
      mistakes: [
        'Să crezi că marina se aplică doar vecinilor (lupta navală este globală, cu toată masa).',
        'Să ignori costurile navale și să rămâi blocat la începutul pistelor.',
        'Să nu tragi cărți de Insule când avansezi pe spațiile dedicate.',
      ],
      variants: [
        'Modul pe echipe combină flotele și scorurile navale.',
        'Se poate juca cu toate cele 4 extensii reunite (Leaders, Cities, Armada, Edifice).',
      ],
      note: 'Extensie complexă pentru 7 Wonders; necesită jocul de bază.',
    },
    en: {
      name: '7 Wonders: Armada',
      aliases: ['7 wonders armada', 'armada expansion'],
      tagline: 'Conquer the seas with naval fleets and shipyards: build ships across 4 colours.',
      description:
        '7 Wonders: Armada adds individual Shipyard boards and fleet miniatures in four colours (red, yellow, blue, green). As you invest in fleets, you advance on naval tracks offering bonuses, coins, or points, and participate in naval conflicts separate from land battles. Featuring Armada Age cards and Island cards, it adds deep maritime strategy.',
      complexityLabel: 'Heavy',
      categories: ['Strategy', 'Card Game', 'Maritime', 'Expansion'],
      components: [
        '1 Wonder board (Siracusa) and 7 Shipyard boards',
        '28 fleet miniatures (7 in each of 4 colours)',
        '40 naval conflict tokens (victories and defeats) and 8 military conflict tokens',
        '24 Armada Age cards, 27 Island cards and score pad',
      ],
      setup: [
        'Each player takes a Shipyard board and 4 fleet ships placed on start spaces.',
        'Shuffle Armada Age cards for each Age into base decks.',
        'Place Island cards (levels I, II, III) in piles on the table.',
        'Prepare naval and military conflict tokens.',
      ],
      turns: [
        {
          title: '1. Fleet investment',
          text: 'When building a card of a matching colour, you may pay the naval cost on your Shipyard to advance that ship on its track.',
        },
        {
          title: '2. Track effects',
          text: 'Track advancement grants coins, points, exploration powers, or Island card draws.',
        },
        {
          title: '3. Naval conflicts',
          text: 'At the end of each Age, naval power is evaluated against all table players, alongside land battles.',
        },
        {
          title: '4. Island exploration',
          text: 'Reaching island spaces on tracks lets you draw an Island card with major benefits.',
        },
      ],
      rules: [
        {
          title: 'Naval build cost',
          text: 'Each track advance costs resources or coins shown on your Shipyard board.',
        },
        {
          title: 'Coloured tracks',
          text: 'Red (naval military), Yellow (naval commerce), Blue (naval civic), Green (naval science).',
        },
        {
          title: 'Global naval conflict',
          text: 'Unlike land armies that fight only neighbours, navies fight every player at the table.',
        },
        {
          title: 'Islands',
          text: 'Island cards provide unique scoring advantages.',
        },
      ],
      scoring: [
        'Points from naval track advances, naval victory tokens (1, 3, 5, 7 pts) and Island cards.',
        'Penalties for naval defeats (-1, -2, -3 pts).',
      ],
      tips: [
        'Do not neglect the navy: end-game Age III naval conflict points swing leaderboards.',
        'Invest early in the yellow track for steady coin income.',
        'Match building colours with the naval tracks you wish to advance.',
      ],
      mistakes: [
        'Assuming naval conflicts target only neighbours (naval combat is global).',
        'Ignoring naval build costs and stalling early on tracks.',
        'Forgetting to draw Island cards when landing on designated spaces.',
      ],
      variants: [
        'Team mode combines fleet progression and naval scoring.',
        'Fully compatible with all four major expansions combined.',
      ],
      note: 'Complex 7 Wonders expansion; requires base game.',
    },
  },
  {
    slug: '7-wonders-edifice',
    players: { min: 3, max: 7 },
    playTime: { min: 35, max: 45 },
    age: 10,
    year: 2022,
    designer: 'Antoine Bauza',
    publisher: 'Repos Production',
    complexity: 3,
    artKey: 'wonders',
    palette: { bg: '#3a2e2b', accent: '#e09f3e', ink: '#161210', soft: '#fcf8f5' },
    youtube: {
      id: 'f7J1h1OL23w',
      title: '7 Wonders - Edifice Review: We Built This City',
      channel: 'The Dice Tower',
    },
    ro: {
      name: '7 Wonders: Edifice',
      aliases: ['7 wonders edifice', '7 w edifice', 'edifice 7 wonders', 'cladiri monumentale 7 wonders'],
      tagline: 'Construiește edificii comunale: colaborează la proiecte mari pentru profit sau suferă penalizări.',
      description:
        '7 Wonders: Edifice adaugă posibilitatea de a participa la construirea unor edificii comunale impresionante în timpul fiecărei Vârste. Nu ești obligat să contribui, dar ești responsabil pentru succesul sau eșecul proiectelor. Edificiile aduc recompense uriașe celor care participă și penalizări (datorii) celor care le ignoră, adăugând un strat nou de planificare strategică.',
      complexityLabel: 'Mediu',
      categories: ['Strategie', 'Card Game', 'Arhitectură', 'Extensie'],
      components: [
        '2 table de Minune noi (Ur și Carthage)',
        '15 cărți de Edificiu (câte 5 pentru fiecare Vârstă)',
        '24 jetoane de participare (câte 8 pentru fiecare Vârstă)',
        '15 jetoane de datorie și 12 jetoane de conflict militar, plus monede și carnet de scor',
      ],
      setup: [
        'Pregătește pachetele de Edificii pentru fiecare Vârstă și extrage aleatoriu câte un edificiu pentru Vârstele I, II și III, plasându-le în centru cu fața „Proiect” în sus.',
        'Așază jetoanele de participare corespunzătoare pe fiecare carte de edificiu în funcție de numărul de jucători.',
        'Așază jetoanele de datorie și monede în centrul mesei.',
        'Împarte tablele de Minune și cărțile conform regulilor de bază.',
      ],
      turns: [
        {
          title: '1. Proiectul edificiul',
          text: 'La începutul fiecărei Vârste, un edificiu comunal este expus ca proiect pe masă, având un cost de participare și o recompensă.',
        },
        {
          title: '2. Participarea voluntară',
          text: 'În timpul Vârstei, când construiești o etapă a Minunii sau folosești o acțiune dedicată, poți plăti costul de participare pentru a lua un jeton de participare de pe edificiu.',
        },
        {
          title: '3. Finalul Vârstei și construcția',
          text: 'La sfârșitul Vârstei, dacă toate jetoanele de participare au fost luate, edificiul este construit și toți participanții primesc recompensa.',
        },
        {
          title: '4. Eșecul și datoriile',
          text: 'Dacă rămân jetoane pe edificiu, proiectul eșuează, iar cei care nu au participat primesc un jeton de datorie cu penalizare în puncte.',
        },
      ],
      rules: [
        {
          title: 'Costul de participare',
          text: 'Participarea la un edificiu costă resurse sau monede plătite la momentul plasării jetoanelor de participare.',
        },
        {
          title: 'Recompense și penalizări',
          text: 'Participanții obțin puncte, monede sau efecte permanente; neparticiparea la un proiect eșuat aduce jetoane de datorie (-2, -3 sau -5 puncte).',
        },
        {
          title: 'Ur și Carthage',
          text: 'Noile table de Minune aduc interacțiuni specifice cu edificiul și moduri alternative de construcție.',
        },
        {
          title: 'Modularitate',
          text: 'Edifice se poate juca cu jocul de bază sau combinat cu orice altă extensie.',
        },
      ],
      scoring: [
        'Puncte directe de la edificii construite cu succes și recompense pe parcursul jocului.',
        'Penalizări severe de la jetoanele de datorie dacă proiectele eșuează și tu ai stat deoparte.',
      ],
      tips: [
        'Nu rata participarea la proiecte dacă ceilalți investesc; altfel riști să încasezi datoriile usturătoare.',
        'Planifică-ți resursele astfel încât să poți lua un jeton de participare fără să-ți compromiți Minunea.',
        'Dacă observi că nimeni nu participă la un edificiu dificil, pregătește resursele pentru a încerca să salvezi proiectul în ultima clipă.',
      ],
      mistakes: [
        'Să ignori complet edificiul și să aduni jetoane de datorie la sfârșitul Vârstelor.',
        'Să crezi că participarea este obligatorie (este opțională, dar are consecințe).',
        'Să nu verifici numărul corect de jetoane de participare pentru numărul vostru de jucători.',
      ],
      variants: [
        'Se poate combina cu Leaders, Cities și Armada pentru experiența supremă 7 Wonders.',
        'Reguli speciale pentru optimizarea timpului în 3-7 jucători.',
      ],
      note: 'Extensie oficială modernă 7 Wonders; necesită jocul de bază.',
    },
    en: {
      name: '7 Wonders: Edifice',
      aliases: ['7 wonders edifice', 'edifice expansion'],
      tagline: 'Build communal edifices: collaborate on major projects for profit or suffer penalties.',
      description:
        '7 Wonders: Edifice introduces the opportunity to participate in constructing impressive communal edifices during each Age. Participation is optional, but you bear responsibility for project success or failure. Edifices grant massive rewards to participants and debt penalties to those who ignore them, adding a fresh layer of strategic planning.',
      complexityLabel: 'Medium',
      categories: ['Strategy', 'Card Game', 'Architecture', 'Expansion'],
      components: [
        '2 new Wonder boards (Ur and Carthage)',
        '15 Edifice cards (5 for each Age)',
        '24 participation pawns (8 for each Age)',
        '15 debt tokens and 12 military conflict tokens, plus coins and score pad',
      ],
      setup: [
        'Prepare Edifice decks for each Age and draw one random Edifice per Age, placing them in the center Project side up.',
        'Place matching participation pawns on each Edifice card according to player count.',
        'Place debt tokens and coins in the table center.',
        'Distribute Wonder boards and cards per base rules.',
      ],
      turns: [
        {
          title: '1. Edifice project',
          text: 'At the start of each Age, a communal edifice is displayed with a participation cost and reward.',
        },
        {
          title: '2. Voluntary participation',
          text: 'During the Age, when building a Wonder stage or using designated actions, you may pay the participation cost to claim a pawn.',
        },
        {
          title: '3. Age end and construction',
          text: 'At the end of the Age, if all participation pawns are claimed, the edifice is built and all participants collect rewards.',
        },
        {
          title: '4. Failure and debt',
          text: 'If pawns remain on the edifice, the project fails and non-participants receive a penalty debt token.',
        },
      ],
      rules: [
        {
          title: 'Participation cost',
          text: 'Joining an edifice project requires paying resources or coins when claiming your pawn.',
        },
        {
          title: 'Rewards and penalties',
          text: 'Participants gain points, coins or ongoing effects; failing to join a failed project incurs debt tokens (-2, -3 or -5 points).',
        },
        {
          title: 'Ur and Carthage',
          text: 'New Wonder boards offer unique edifice interactions and alternative building methods.',
        },
        {
          title: 'Modularity',
          text: 'Edifice plays with the base game alone or combined with any other expansion.',
        },
      ],
      scoring: [
        'Direct points from successfully constructed edifices.',
        'Severe deductions from debt tokens if projects fail and you sat out.',
      ],
      tips: [
        'Do not skip participation if others are investing; otherwise you risk crippling debt tokens.',
        'Plan resources to claim a participation pawn without stalling your Wonder build.',
        'If no one else joins a tough edifice, stepping in can salvage the project.',
      ],
      mistakes: [
        'Ignoring edifices entirely and collecting stackable debt penalties at Age ends.',
        'Assuming participation is mandatory (it is voluntary, but carries consequences).',
        'Failing to set out the correct number of participation pawns for your player count.',
      ],
      variants: [
        'Combinable with Leaders, Cities, and Armada for the ultimate 7 Wonders experience.',
        'Optimized setup guidelines for 3-7 players.',
      ],
      note: 'Modern official 7 Wonders expansion; requires base game.',
    },
  },
  {
    slug: 'pandemic-on-the-brink',
    players: { min: 2, max: 4 },
    playTime: { min: 45, max: 60 },
    age: 8,
    year: 2009,
    designer: 'Matt Leacock & Tom Lehmann',
    publisher: 'Z-Man Games',
    complexity: 4,
    artKey: 'virus',
    palette: { bg: '#1f3a28', accent: '#52b788', ink: '#0b160e', soft: '#e8f5e9' },
    youtube: {
      id: 'OAF-VtnveRs',
      title: '[How to Play] Pandemic: On the Brink Expansion',
      channel: 'The Hobbyist',
    },
    ro: {
      name: 'Pandemic: On the Brink',
      aliases: ['pandemic on the brink', 'on the brink', 'pandemic in prag la limita', 'pandemic extensia 1'],
      tagline: 'Extensia esențială pentru Pandemic: 5-6 jucători, eprubete de laborator, tulpini virulente și Bioteroristul.',
      description:
        'Pandemic: On the Brink este prima mare extensie pentru Pandemic. Adaugă componente pentru un al cincilea jucător, 7 roluri noi, 8 evenimente și trei provocări formidabile: tulpini virulente (Virulent Strain), mutația mortală (Mutation) și modul competitiv/asimetric în care un jucător devine Bioteroristul. Extensia oferă flexibilitate maximă și crește considerabil complexitatea cooperativă.',
      complexityLabel: 'Greu',
      categories: ['Cooperativ', 'Strategie', 'Știință', 'Extensie'],
      components: [
        '7 role noi cu pioni și cărți, 8 cărți de Eveniment și 6 cărți de Epidemie pentru tulpini virulente',
        'Componente pentru a juca în 5 jucători (pion și culori suplimentare)',
        'Bioterorist pad, bloc de note, eprubete de cultură și jetoane de boală',
      ],
      setup: [
        'Alegeți nivelul de dificultate și oricare dintre cele trei provocări incluse în cutie.',
        'Dacă jucați cu tulpini virulente, amestecați cele 8 cărți speciale de epidemie în teancul de infecție.',
        'Dacă jucați cu Bioteroristul, un jucător preia rolul secret care sabotează eforturile echipei medicale.',
        'Configurați tabla după regulile de bază ale jocului Pandemic.',
      ],
      turns: [
        {
          title: '1. Acțiunile specialiștilor',
          text: 'Fiecare rol nou aduce puteri unice (de exemplu, Directorul de câmp, Virologul, Generalistul sau Pilotul) care optimizează tratarea bolilor.',
        },
        {
          title: '2. Tulpini virulente',
          text: 'Când se trage o carte de epidemie Virulent Strain, boala respectivă capătă o mutație cronică severă (de exemplu, necesită mai multe cărți pentru leac sau dublează infecțiile).',
        },
        {
          title: '3. Turnul Bioteroristului',
          text: 'Dacă jucați cu Bioteroristul, acesta își notează mișcările în secret pe blocnotes și infectează orașe fără ca echipa să știe exact unde se află.',
        },
        {
          title: '4. Condiții de victorie',
          text: 'Echipa câștigă descoperind toate leacurile, dar pierde dacă Bioteroristul își duce planul la bun sfârșit sau dacă se activează condițiile de eșec standard.',
        },
      ],
      rules: [
        {
          title: 'Provocarea Virulent Strain',
          text: 'Fiecare focar sau epidemie a tulpinii virulente afectează grav o culoare de boală, adăugând reguli unice greu de contracarat.',
        },
        {
          title: 'Provocarea Mutation',
          text: 'O a cincea boală purpurie apare pe tablă și se răspândește prin orașele cu două cuburi; poate fi învinsă doar prin cercetare dedicată.',
        },
        {
          title: 'Modul Bioterorist',
          text: 'Un jucător devine adversarul echipei, mișcându-se clandestin și plasând infecții până când este capturat sau își atinge obiectivul.',
        },
        {
          title: 'Jocul în 5 jucători',
          text: 'Include toate componentele necesare pentru a adăuga un al cincilea specialist la masă.',
        },
      ],
      scoring: [
        'Joc pur cooperativ; succesul se măsoară prin vindecarea completă a bolilor în fața noilor amenințări.',
        'Scorul final depinde de dificultatea aleasă și de provocările combinate.',
      ],
      tips: [
        'Virologul este extrem de puternic pentru a elimina cuburi de boală folosind cărți potrivite.',
        'Dacă jucați cu Bioteroristul, trimiteți un jucător să patruleze aeroporturile și orașele majore pentru a-l depista.',
        'Adaptati-vă imediat când se activează efectul de tulpină virulentă; ignorarea lui duce rapid la înfrângere.',
      ],
      mistakes: [
        'Să subestimați mutația purpurie care poate duce la pierderea automată dacă se epuizează cuburile.',
        'Să lăsați Bioteroristul să acționeze neobservat în centrele de cercetare.',
      ],
      variants: [
        'Puteți combina provocările sau le puteți juca separat pentru a modula dificultatea.',
      ],
      note: 'Prima extensie oficială Pandemic; necesită jocul de bază.',
    },
    en: {
      name: 'Pandemic: On the Brink',
      aliases: ['pandemic on the brink', 'on the brink expansion'],
      tagline: 'The essential Pandemic expansion: 5 players, petri dishes, virulent strains and the Bio-Terrorist.',
      description:
        'Pandemic: On the Brink is the first major expansion for Pandemic. It adds components for a 5th player, 7 new roles, 8 events, and three formidable challenges: Virulent Strains, the Mutation scenario, and a competitive/asymmetric mode where one player becomes the Bio-Terrorist. It offers maximum flexibility and raises cooperative complexity.',
      complexityLabel: 'Heavy',
      categories: ['Cooperative', 'Strategy', 'Science', 'Expansion'],
      components: [
        '7 new roles with pawns and cards, 8 Event cards, and 6 Virulent Strain Epidemic cards',
        'Components for 5-player support (extra pawn and player colours)',
        'Bio-Terrorist notepad, petri dishes and disease tokens',
      ],
      setup: [
        'Choose difficulty and any combination of the three boxed challenges.',
        'For Virulent Strains, shuffle the 8 special epidemic cards into the infection deck.',
        'For Bio-Terrorist mode, one player takes the secret role opposing the medical team.',
        'Setup board per base Pandemic rules.',
      ],
      turns: [
        {
          title: '1. Specialist actions',
          text: 'New roles (Field Director, Virologist, Generalist, Pilot, etc.) bring unique abilities optimizing disease treatment.',
        },
        {
          title: '2. Virulent strains',
          text: 'When a Virulent Strain epidemic is drawn, that disease suffers a severe chronic mutation (e.g. requiring more cards to cure or doubling infections).',
        },
        {
          title: '3. Bio-Terrorist turn',
          text: 'The Bio-Terrorist secretly records movements on a notepad, infecting cities without the team knowing their exact location.',
        },
        {
          title: '4. Win conditions',
          text: 'The team wins by discovering all cures, but loses if the Bio-Terrorist succeeds or standard loss conditions trigger.',
        },
      ],
      rules: [
        {
          title: 'Virulent Strain challenge',
          text: 'Each outbreak or epidemic of the virulent strain triggers severe chronic rules for that disease colour.',
        },
        {
          title: 'Mutation challenge',
          text: 'A fifth purple disease appears on the board spreading through cities with two cubes; defeated through dedicated research.',
        },
        {
          title: 'Bio-Terrorist mode',
          text: 'A competitive player opposes the team, moving covertly until caught or achieving their sabotage goal.',
        },
        {
          title: '5-player support',
          text: 'Includes all components needed to add a fifth specialist.',
        },
      ],
      scoring: [
        'Cooperative win/loss; success is measured by curing all diseases against new threats.',
      ],
      tips: [
        'The Virologist is exceptionally strong at clearing disease cubes using matching cards.',
        'When playing with the Bio-Terrorist, station a player in major transit hubs to intercept them.',
        'Adapt immediately when a virulent strain triggers; ignoring it leads to rapid defeat.',
      ],
      mistakes: [
        'Underestimating the purple mutation which triggers defeat if its cubes run out.',
        'Allowing the Bio-Terrorist to sabotage research stations unhindered.',
      ],
      variants: [
        'Mix and match challenges to tune difficulty.',
      ],
      note: 'First official Pandemic expansion; requires base game.',
    },
  },
  {
    slug: 'pandemic-in-the-lab',
    players: { min: 2, max: 4 },
    playTime: { min: 45, max: 60 },
    age: 8,
    year: 2013,
    designer: 'Matt Leacock & Tom Lehmann',
    publisher: 'Z-Man Games',
    complexity: 4,
    artKey: 'virus',
    palette: { bg: '#102a43', accent: '#00b4d8', ink: '#071321', soft: '#e0f7fa' },
    youtube: {
      id: 'QaXbgZmsNbo',
      title: '[How to Play] Pandemic: In the Lab Expansion',
      channel: 'The Hobbyist',
    },
    ro: {
      name: 'Pandemic: In the Lab',
      aliases: ['pandemic in the lab', 'in the lab', 'pandemic in laborator'],
      tagline: 'Cercetare științifică avansată: secvențiază ADN-ul bolilor și testează leacurile pe eprubete.',
      description:
        'Pandemic: In the Lab este a doua extensie pentru Pandemic. În loc să arunci simplu 5 cărți la o stație, acum intri fizic în laborator: caracterizezi bolile, procesezi eprubetele pe un nou panou de laborator, testezi și secvențiezi ADN-ul pentru a descoperi leacuri. Include opțiuni de joc solo și pe echipe.',
      complexityLabel: 'Greu',
      categories: ['Cooperativ', 'Știință', 'Strategie', 'Extensie'],
      components: [
        '1 tablă de laborator, 5 fiole de leac și 14 carduri de secvență',
        '4 role revizuite și 5 carduri de referință pentru laborator',
        'Componente pentru mod solo și joc pe echipe',
      ],
      setup: [
        'Înlocuiește acțiunea simplă de descoperire a leacului cu noua tablă de laborator și cardurile de secvență.',
        'Fiecare jucător își alege rolul (inclusiv variante revizuite compatibile cu laboratorul).',
        'Așază fiolele de leac, cuburile de boală și cardurile de secvență pe noua zonă de laborator.',
      ],
      turns: [
        {
          title: '1. Acțiuni în laborator',
          text: 'Când te afli la o stație de cercetare, poți efectua acțiuni de laborator: Caracterizează o boală, Procesează eprubete, Testează un leac sau Secvențiază ADN-ul.',
        },
        {
          title: '2. Procesarea eprubetelor',
          text: 'Mută cuburile de boală pe placa de laborator de-a lungul săgeților, potrivindu-le cu cerințele cardurilor de secvență.',
        },
        {
          title: '3. Secvențierea',
          text: 'Trage și manipulează carduri de secvență pentru a asorta culorile bolilor cu fiolele de leac.',
        },
        {
          title: '4. Descoperirea leacului',
          text: 'După ce ai finalizat secvența corectă în laborator, leacul este oficial descoperit și marcat pe tablă.',
        },
      ],
      rules: [
        {
          title: 'Mecanica de laborator',
          text: 'Înlocuiește complet vechea metodă de descriere a leacurilor, adăugând un puzzle științific interactiv.',
        },
        {
          title: 'Jocul pe echipe',
          text: 'Două echipe de oameni de știință concurează sau colaborează pentru a salva lumea mai repede.',
        },
        {
          title: 'Modul solo',
          text: 'Reguli dedicate pentru o experiență de un singur jucător extrem de provocatoare.',
        },
      ],
      scoring: [
        'Joc cooperativ; succesul este validat de secvențierea reușită a tuturor celor 4 leacuri.',
      ],
      tips: [
        'Coordonați-vă mutările astfel încât un jucător să aducă cărți de oraș în timp ce altul manipulează eprubetele în laborator.',
        'Folosiți rolurile revizuite care au acțiuni bonus gratuite pentru laborator.',
      ],
      mistakes: [
        'Să încercați să descoperiți leacul prin metoda veche din jocul de bază atunci când folosiți tabla de laborator.',
      ],
      variants: [
        'Modul pe echipe pentru 4 sau 6 jucători aduce o competiție științifică fascinantă.',
      ],
      note: 'A doua extensie oficială Pandemic; necesită jocul de bază și este compatibilă cu On the Brink.',
    },
    en: {
      name: 'Pandemic: In the Lab',
      aliases: ['pandemic in the lab', 'in the lab expansion'],
      tagline: 'Advanced scientific research: sequence disease DNA and test cures with petri dish tubes.',
      description:
        'Pandemic: In the Lab is the second expansion for Pandemic. Instead of simply discarding 5 cards at a station, you now step physically into the lab: characterize diseases, process samples on a new lab board, test cures, and sequence DNA to discover cures. Includes solo and team play options.',
      complexityLabel: 'Heavy',
      categories: ['Cooperative', 'Science', 'Strategy', 'Expansion'],
      components: [
        '1 lab board, 5 cure vials and 14 sequence cards',
        '4 revised roles and 5 lab reference cards',
        'Components for solo and team play modes',
      ],
      setup: [
        'Replace the basic cure action with the new lab board and sequence cards.',
        'Choose roles (including lab-compatible revised variants).',
        'Place cure vials, disease cubes and sequence cards on the lab area.',
      ],
      turns: [
        {
          title: '1. Lab actions',
          text: 'When at a research station, perform lab actions: Characterize a Disease, Process a Sample, Test a Cure, or Sequence a Disease.',
        },
        {
          title: '2. Sample processing',
          text: 'Move disease cubes across the lab board along arrows, matching sequence card requirements.',
        },
        {
          title: '3. Sequencing',
          text: 'Draw and manipulate sequence cards to match disease colours with cure vials.',
        },
        {
          title: '4. Discovering the cure',
          text: 'Completing the correct sequence in the lab officially discovers and marks the cure on the board.',
        },
      ],
      rules: [
        {
          title: 'Lab mechanic',
          text: 'Completely replaces the base curing method with an interactive scientific puzzle.',
        },
        {
          title: 'Team play',
          text: 'Two teams of scientists collaborate or compete to save the world faster.',
        },
        {
          title: 'Solo mode',
          text: 'Dedicated rules for a deeply challenging single-player experience.',
        },
      ],
      scoring: [
        'Cooperative win/loss; success is validated by successfully sequencing all 4 cures.',
      ],
      tips: [
        'Coordinate moves so one player brings city cards while another manipulates lab samples.',
        'Utilize revised roles granting free bonus lab actions.',
      ],
      mistakes: [
        'Attempting to use base-game curing rules while playing with the lab board.',
      ],
      variants: [
        'Team play mode for 4 or 6 players creates a fascinating scientific race.',
      ],
      note: 'Second official Pandemic expansion; requires base game and is compatible with On the Brink.',
    },
  },
  {
    slug: 'pandemic-state-of-emergency',
    players: { min: 2, max: 4 },
    playTime: { min: 45, max: 60 },
    age: 8,
    year: 2015,
    designer: 'Matt Leacock & Tom Lehmann',
    publisher: 'Z-Man Games',
    complexity: 4,
    artKey: 'virus',
    palette: { bg: '#2b1b17', accent: '#e76f51', ink: '#100a09', soft: '#fdf0ed' },
    youtube: {
      id: 'SW1NXIc43vQ',
      title: '[How to Play] Pandemic: State of Emergency Expansion',
      channel: 'The Hobbyist',
    },
    ro: {
      name: 'Pandemic: State of Emergency',
      aliases: ['pandemic state of emergency', 'state of emergency', 'stare de urgenta pandemic'],
      tagline: 'Stare de urgență globală: carantine, super-bacterii și expansiunea Hinterlands.',
      description:
        'Pandemic: State of Emergency este a treia extensie pentru Pandemic. Introduce trei module noi care pot fi jucate separat sau combinate: modulele de Carantine (Quarantines) ce opresc răspândirea cuburilor, Superbug Challenge (o boală imună care produce focar letal) și Hinterlands (regiuni izolate unde bolile se răspândesc prin animale). Extensia aduce și noi roluri și evenimente.',
      complexityLabel: 'Greu',
      categories: ['Cooperativ', 'Strategie', 'Supraviețuire', 'Extensie'],
      components: [
        '5 roluri noi și 4 cărți de referință, 7 cărți de Eveniment',
        '6 jetoane de carantină, 2 table Hinterlands, 18 discuri transparente și 1 zar Hinterlands',
        'Componente pentru Superbug Challenge',
      ],
      setup: [
        'Alegeți oricare dintre cele trei module noi (Quarantines, Superbug, Hinterlands) sau combinați-le.',
        'Pregătiți rolurile noi și cărțile de Eveniment specifice extensiei.',
        'Așază tablele Hinterlands și jetoanele de carantină în zona de joc.',
      ],
      turns: [
        {
          title: '1. Folosirea carantinelor',
          text: 'Plasează markere de carantină în orașe pentru a opri plasarea cuburilor de infecție suplimentare.',
        },
        {
          title: '2. Provocarea Superbug',
          text: 'Luptă împotriva unei super-bacterii care nu poate fi tratată normal; trebuie să construiești fabrici de vaccinuri și să distribui doze.',
        },
        {
          title: '3. Hinterlands',
          text: 'Gestionarea zonelor izolate unde bolile sărace se răspândesc prin animale în marile orașe.',
        },
        {
          title: '4. Verificarea urgenței',
          text: 'Câștigați sau pierdeți în funcție de obiectivele modulelor alese.',
        },
      ],
      rules: [
        {
          title: 'Modul Quarantines',
          text: 'Jetoanele de carantină blochează primirea cuburilor de infecție, protejând regiunile critice.',
        },
        {
          title: 'Modul Superbug',
          text: 'O a cincea boală letală necesită fabrici de vaccinuri și doze speciale pentru eradicare.',
        },
        {
          title: 'Modul Hinterlands',
          text: 'Extinde harta către regiuni rurale unde bolile apar din surse animalesecundare.',
        },
      ],
      scoring: [
        'Joc cooperativ; victoria se obține prin îndeplinirea cerințelor modulelor alese.',
      ],
      tips: [
        'Folosește carantinele pe orașele nodale cu risc mare de focar în lanț.',
        'În Superbug Challenge, prioritatea este construirea rapidă a fabricilor de vaccinuri.',
      ],
      mistakes: [
        'Să ignori sursele din Hinterlands, lăsând bolile să inunde orașele conectate.',
      ],
      variants: [
        'Toate cele 3 module pot fi jucate împreună pentru dificultate maximă.',
      ],
      note: 'A treia extensie oficială Pandemic; necesită jocul de bază.',
    },
    en: {
      name: 'Pandemic: State of Emergency',
      aliases: ['pandemic state of emergency', 'state of emergency expansion'],
      tagline: 'Global state of emergency: quarantines, superbugs and the Hinterlands expansion.',
      description:
        'Pandemic: State of Emergency is the third expansion for Pandemic. It introduces three new modules playable separately or combined: Quarantines halting cube spread, the Superbug Challenge (an immune disease creating lethal outbreaks), and Hinterlands (isolated regions where diseases spread via animals). Also includes new roles and events.',
      complexityLabel: 'Heavy',
      categories: ['Cooperative', 'Strategy', 'Survival', 'Expansion'],
      components: [
        '5 new roles and 4 reference cards, 7 Event cards',
        '6 quarantine markers, 2 Hinterlands boards, 18 transparent disks and 1 Hinterlands die',
        'Components for the Superbug Challenge',
      ],
      setup: [
        'Choose any combination of the three new modules (Quarantines, Superbug, Hinterlands).',
        'Prepare new roles and extension-specific Event cards.',
        'Place Hinterlands boards and quarantine tokens in play areas.',
      ],
      turns: [
        {
          title: '1. Using quarantines',
          text: 'Place quarantine markers in cities to block incoming infection cubes.',
        },
        {
          title: '2. Superbug challenge',
          text: 'Fight a superbug immune to normal cures; you must build vaccine factories and distribute doses.',
        },
        {
          title: '3. Hinterlands',
          text: 'Manage isolated rural regions where diseases spread via animal vectors into major cities.',
        },
        {
          title: '4. Emergency check',
          text: 'Win or lose depending on chosen module objectives.',
        },
      ],
      rules: [
        {
          title: 'Quarantine module',
          text: 'Quarantine tokens block incoming infection cubes, shielding critical regions.',
        },
        {
          title: 'Superbug module',
          text: 'A fifth lethal disease requires vaccine factories and special doses for eradication.',
        },
        {
          title: 'Hinterlands module',
          text: 'Extends the map to rural areas where diseases emerge from secondary animal sources.',
        },
      ],
      scoring: [
        'Cooperative win/loss; victory achieved by fulfilling chosen module requirements.',
      ],
      tips: [
        'Use quarantines on nodal cities with high chain-outbreak risk.',
        'In Superbug Challenge, prioritize rapid vaccine factory construction.',
      ],
      mistakes: [
        'Ignoring Hinterlands sources, allowing diseases to flood connected cities.',
      ],
      variants: [
        'All 3 modules can be played together for ultimate difficulty.',
      ],
      note: 'Third official Pandemic expansion; requires base game.',
    },
  },
];
