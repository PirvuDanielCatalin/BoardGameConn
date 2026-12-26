import type { NewGameSeed } from '../game-seed';

export const EXP_D2_SEEDS: NewGameSeed[] = [
  {
    slug: 'carcassonne-jousts-crests',
    players: { min: 2, max: 6 },
    playTime: { min: 45, max: 60 },
    age: 7,
    year: 2025,
    designer: 'Klaus-Jürgen Wrede',
    publisher: 'Hans im Glück',
    complexity: 2,
    artKey: 'meeples',
    palette: { bg: '#4a3b2c', accent: '#d4af37', ink: '#1c150e', soft: '#fbf5e6' },
    youtube: {
      id: 'H64l2eC5Ovs',
      title: 'WHAT\'s NEW Carcassonne Expansion 6: Count, King, and Robber',
      channel: 'Table Talks',
    },
    ro: {
      name: 'Carcassonne: Turniruri și Steme',
      aliases: [
        'jousts and crests',
        'count king and robber',
        'carcassonne expansion 6',
        'carcassonne turniruri si steme',
        'contele regele si hotul',
      ],
      tagline: 'Turnirul Regal în Carcassonne: nominalizează cavalerii și ridică statui în onoarea ta.',
      description:
        'Carcassonne: Turniruri și Steme (cunoscut anterior ca Count, King & Robber) introduce Turnirul Regal și competiția pentru cele mai mari orașe și drumuri din regiune. Nominalizează-ți cavalerii și călătorii pentru a obține premii valoroase, iar dacă câștigi, o statuie cu emblema ta va fi ridicată în cinstea ta. Extensia necesită jocul de bază Carcassonne.',
      complexityLabel: 'Ușor',
      categories: ['Familie', 'Strategie', 'Medieval', 'Extensie'],
      components: [
        '9 plăci de teren noi (cu simboluri de turnir)',
        '1 tile de Turnir (cu/fără râu, două fețe), 12 plăci de premiu',
        '30 de embleme (câte 5 în 6 culori) și 1 Coroană',
      ],
      setup: [
        'Amestecă cele 9 plăci de teren în teancul de bază.',
        'Așază tile-ul de Turnir pe masă alături de plăcile de premiu și pregătește seturile de embleme colorate pentru fiecare jucător.',
        'Distribuie regulamentul și asigură-te că joci cu jocul de bază Carcassonne.',
      ],
      turns: [
        {
          title: '1. Plasarea plăcii',
          text: 'Extrage și plasează o placă de teren respectând continuitatea drumurilor și orașelor.',
        },
        {
          title: '2. Nominalizarea la turnir',
          text: 'Când plasezi un meeple pe un element de turnir, îl poți nominaliza pentru Turnirul Regal în vederea obținerii de premii.',
        },
        {
          title: '3. Evaluarea premiilor',
          text: 'Când se finalizează o caracteristică legată de turnir, se acordă plăci de premiu valoroase.',
        },
        {
          title: '4. Ridicarea statuii',
          text: 'Învingătorii primesc dreptul de a ridica statui cu emblema lor pe tabla de premii.',
        },
      ],
      rules: [
        {
          title: 'Turnirul Regal',
          text: 'Jucătorii își trimit cavalerii și călătorii în cele mai mari structuri pentru a concura la turnir.',
        },
        {
          title: 'Embleme și Coroană',
          text: 'Emblemele marchează realizările jucătorilor pe parcursul partidei, aducând puncte suplimentare la final.',
        },
      ],
      scoring: [
        'Puncte de victorie acordate de plăcile de premiu și statuile cu embleme la sfârșitul jocului.',
      ],
      tips: [
        'Participă devreme la turniruri pentru a prinde cele mai valoroase premii înainte ca ceilalți să domine.',
      ],
      mistakes: [
        'Să confunzi regulile vechi cu ediția revizuită 2025 v3.1 (Turniruri și Steme).',
      ],
      variants: [
        'Se poate combina cu alte extensii Carcassonne.',
      ],
      note: 'Carcassonne: Turniruri și Steme este o extensie și necesită jocul de bază Carcassonne. În ediția 2025 v3.1 a fost redenumită din Count, King & Robber.',
    },
    en: {
      name: 'Carcassonne: Jousts & Crests',
      aliases: [
        'jousts and crests',
        'count king and robber',
        'carcassonne expansion 6',
      ],
      tagline: 'The Royal Tournament in Carcassonne: nominate knights and raise statues in your honor.',
      description:
        'Carcassonne: Jousts & Crests (formerly Count, King & Robber) introduces the Royal Tournament and competition for the region largest cities and roads. Nominate your knights and travelers for valuable prizes, and if you win, a statue bearing your emblem will be raised in your honor. Requires base Carcassonne.',
      complexityLabel: 'Easy',
      categories: ['Family', 'Strategy', 'Medieval', 'Expansion'],
      components: [
        '9 new land tiles (featuring tournament symbols)',
        '1 Tournament tile (two-sided), 12 Prize tiles',
        '30 emblems (sets of 5 in 6 colours) and 1 Crown',
      ],
      setup: [
        'Shuffle the 9 land tiles into the base stack.',
        'Place the Tournament tile and Prize tiles alongside emblem sets for each player.',
        'Ensure base Carcassonne is ready.',
      ],
      turns: [
        {
          title: '1. Tile placement',
          text: 'Draw and place a land tile following road and city continuity rules.',
        },
        {
          title: '2. Tournament nomination',
          text: 'When placing a meeple on a tournament feature, nominate them for the Royal Tournament.',
        },
        {
          title: '3. Awarding prizes',
          text: 'When tournament-linked features complete, distribute valuable prize tiles.',
        },
        {
          title: '4. Raising statues',
          text: 'Winners earn the right to erect statues with their emblems on prize boards.',
        },
      ],
      rules: [
        {
          title: 'Royal Tournament',
          text: 'Players send knights and travelers to major structures to compete in the tournament.',
        },
        {
          title: 'Emblems and Crown',
          text: 'Emblems mark player achievements throughout the game, yielding endgame points.',
        },
      ],
      scoring: [
        'Victory points awarded by prize tiles and emblem statues at game end.',
      ],
      tips: [
        'Enter tournaments early to secure prime prize tiles before rivals dominate.',
      ],
      mistakes: [
        'Confusing older rules with the 2025 v3.1 revised edition (Jousts & Crests).',
      ],
      variants: [
        'Combinable with other Carcassonne expansions.',
      ],
      note: 'Carcassonne: Jousts & Crests is an expansion and requires base Carcassonne. Renamed from Count, King & Robber in the 2025 v3.1 edition.',
    },
  },
  {
    slug: 'carcassonne-siege-defense',
    players: { min: 2, max: 6 },
    playTime: { min: 45, max: 60 },
    age: 7,
    year: 2025,
    designer: 'Klaus-Jürgen Wrede',
    publisher: 'Hans im Glück',
    complexity: 2,
    artKey: 'meeples',
    palette: { bg: '#3a2b25', accent: '#e76f51', ink: '#140e0c', soft: '#fdf0ed' },
    youtube: {
      id: 'SCH_HMow5yw',
      title: 'Carcassonne Expansion 7: Siege & Defense - How to Play',
      channel: 'Cardboard Crash Course',
    },
    ro: {
      name: 'Carcassonne: Asediu și Apărare',
      aliases: [
        'siege and defense',
        'the catapult',
        'carcassonne expansion 7',
        'carcassonne asediu si aparare',
      ],
      tagline: 'Asedii barbare și catapulte zburătoare: investește apărători și protejează-ți teritoriul.',
      description:
        'Carcassonne: Asediu și Apărare (cunoscut anterior ca The Catapult) introduce atacurile inamice și posturile de apărare fortificate. Investește meeple ca apărători în fortărețe și folosește catapultele pentru a lansa proiectile, dar ai grijă: contribuțiile slabe la apărare te pot costa caracteristici valoroase. Extensia necesită jocul de bază Carcassonne.',
      complexityLabel: 'Ușor',
      categories: ['Familie', 'Strategie', 'Medieval', 'Extensie'],
      components: [
        '18 plăci de teren noi (cu simboluri de asediu)',
        '2 plăci de Fortăreață (două fețe), 3 catapulte',
        '12 meeple standard (câte 2 în 6 culori)',
      ],
      setup: [
        'Amestecă cele 18 plăci de teren în teancul de bază.',
        'Așază plăcile de Fortăreață și catapultele pe masă.',
        'Pregătește meeple-ii suplimentari pentru fiecare jucător.',
      ],
      turns: [
        {
          title: '1. Plasarea plăcii de asediu',
          text: 'Extrage și plasează o placă de teren cu simbol de asediu.',
        },
        {
          title: '2. Investirea apărătorilor',
          text: 'Investește meeple ca apărători la posturile de fortăreață pentru a întări apărarea.',
        },
        {
          title: '3. Folosirea catapultelor',
          text: 'Folosește catapultele pentru acțiuni speciale de lansare și atac în timpul partidei.',
        },
        {
          title: '4. Rezolvarea asediului',
          text: 'Evaluează contribuția la apărare; cine contribuie prea puțin riscă să piardă caracteristici.',
        },
      ],
      rules: [
        {
          title: 'Posturile de apărare',
          text: 'Fortărețele cer sprijinul meeple-ilor; o apărare slabă penalizează jucătorii neglijenți.',
        },
        {
          title: 'Mecanica de catapulteră',
          text: 'Lansarea de jetoane aduce o componentă fizică de îndemânare în Carcassonne.',
        },
      ],
      scoring: [
        'Puncte obținute din apărarea reușită a fortărețelor și penalizări pentru eșecuri.',
      ],
      tips: [
        'Contribuie la apărare încă de la primele semne de asediu pentru a evita pierderea punctelor.',
      ],
      mistakes: [
        'Să ignori fortărețele crezând că Asediul se rezolvă de la sine.',
      ],
      variants: [
        'Se poate juca cu sau fără catapultele fizice, conform preferințelor grupului.',
      ],
      note: 'Carcassonne: Asediu și Apărare este o extensie și necesită jocul de bază. Redenumită din The Catapult în ediția 2025 v3.1.',
    },
    en: {
      name: 'Carcassonne: Siege & Defense',
      aliases: [
        'siege and defense',
        'the catapult',
        'carcassonne expansion 7',
      ],
      tagline: 'Barbarian sieges and flying catapults: invest defenders and protect your territory.',
      description:
        'Carcassonne: Siege & Defense (formerly The Catapult) introduces enemy attacks and fortified defense posts. Invest meeple as defenders in fortresses and use catapults to launch projectiles, but beware: weak contributions to defense may cost you valuable features. Requires base Carcassonne.',
      complexityLabel: 'Easy',
      categories: ['Family', 'Strategy', 'Medieval', 'Expansion'],
      components: [
        '18 new land tiles (featuring siege symbols)',
        '2 Fortress tiles (two-sided), 3 catapults',
        '12 standard meeple (2 in each of 6 colours)',
      ],
      setup: [
        'Shuffle the 18 land tiles into the base stack.',
        'Place Fortress tiles and catapults on the table.',
        'Prepare additional meeple for each player.',
      ],
      turns: [
        {
          title: '1. Siege tile placement',
          text: 'Draw and place a land tile bearing a siege symbol.',
        },
        {
          title: '2. Investing defenders',
          text: 'Invest meeple as defenders at fortress posts to reinforce defense.',
        },
        {
          title: '3. Using catapults',
          text: 'Use catapults for special launching and attack actions during play.',
        },
        {
          title: '4. Resolving sieges',
          text: 'Evaluate defense contributions; insufficient contribution risks feature loss.',
        },
      ],
      rules: [
        {
          title: 'Defense posts',
          text: 'Fortresses require meeple support; weak defense penalizes negligent players.',
        },
        {
          title: 'Catapult mechanic',
          text: 'Launching tokens adds a physical skill element to Carcassonne.',
        },
      ],
      scoring: [
        'Points earned from successful fortress defense and penalties for failures.',
      ],
      tips: [
        'Contribute to defense early at the first sign of siege to avoid losing points.',
      ],
      mistakes: [
        'Ignoring fortresses assuming sieges resolve automatically.',
      ],
      variants: [
        'Playable with or without physical catapults per group preference.',
      ],
      note: 'Carcassonne: Siege & Defense is an expansion requiring base Carcassonne. Renamed from The Catapult in the 2025 v3.1 edition.',
    },
  },
  {
    slug: 'carcassonne-castles-bridges',
    players: { min: 2, max: 6 },
    playTime: { min: 45, max: 60 },
    age: 7,
    year: 2025,
    designer: 'Klaus-Jürgen Wrede',
    publisher: 'Hans im Glück',
    complexity: 2,
    artKey: 'meeples',
    palette: { bg: '#2b3a42', accent: '#48cae4', ink: '#0f1418', soft: '#e0fbfc' },
    youtube: {
      id: 'GQXOXyQezrY',
      title: 'Carcassonne Expansion 8: Castles & Bridges - How to Play',
      channel: 'Cardboard Crash Course',
    },
    ro: {
      name: 'Carcassonne: Castele și Poduri',
      aliases: [
        'castles and bridges',
        'bridges castles and bazaars',
        'carcassonne expansion 8',
        'carcassonne castele si poduri',
      ],
      tagline: 'Poduri peste obstacole și castele elegante: curte nobiliară și hambare pentru fermieri.',
      description:
        'Carcassonne: Castele și Poduri (cunoscut anterior ca Bridges, Castles & Bazaars) aduce poduri care permit drumurilor să treacă peste obstacole, castele unde cavalerii sunt curtați de domnițe și hambare unde fermierii punctează independent de orașe. Extensia aduce o flexibilitate urbană uriașă și necesită jocul de bază Carcassonne.',
      complexityLabel: 'Ușor',
      categories: ['Familie', 'Strategie', 'Medieval', 'Extensie'],
      components: [
        '16 plăci de teren noi',
        '6 plăci de Hambar, 6 plăci de Castel și 12 Poduri din lemn',
      ],
      setup: [
        'Amestecă cele 16 plăci de teren în teancul de bază.',
        'Așază podurile, hambarnaele și castelele la îndemâna tuturor.',
      ],
      turns: [
        {
          title: '1. Plasarea plăcii cu pod',
          text: 'Când plasezi o placă, poți folosi un pod din lemn pentru a extinde un drum peste obstacole.',
        },
        {
          title: '2. Construirea de castele',
          text: 'Transformă orașe mici în castele pentru a profita de punctele adiacente.',
        },
        {
          title: '3. Plasarea hambarelor',
          text: 'Fermierii pot folosi hambare pentru a puncta direct pe câmp.',
        },
        {
          title: '4. Finalizarea caracteristicilor',
          text: 'Încheie drumurile și castelele conform regulilor extinse.',
        },
      ],
      rules: [
        {
          title: 'Podurile din lemn',
          text: 'Permit continuarea drumurilor peste plăci adiacente.',
        },
        {
          title: 'Castele și hambare',
          text: 'Castelele transformă orașele mici în puncte de scor, iar hambarele oferă alternative agricole puternice.',
        },
      ],
      scoring: [
        'Puncte acordate de castele, drumuri extinse cu poduri și hambare la finalul jocului.',
      ],
      tips: [
        'Folosește podurile pentru a ocoli blocajele create de adversari pe drumuri.',
      ],
      mistakes: [
        'Să plasezi poduri fără respectarea continuității drumului.',
      ],
      variants: [
        'Se combină excelent cu orice altă extensie Carcassonne.',
      ],
      note: 'Carcassonne: Castele și Poduri este o extensie care necesită jocul de bază. Redenumită din Bridges, Castles & Bazaars în ediția 2025 v3.1.',
    },
    en: {
      name: 'Carcassonne: Castles & Bridges',
      aliases: [
        'castles and bridges',
        'bridges castles and bazaars',
        'carcassonne expansion 8',
      ],
      tagline: 'Bridges over obstacles and elegant castles: noble courts and barns for farmers.',
      description:
        'Carcassonne: Castles & Bridges (formerly Bridges, Castles & Bazaars) brings wooden bridges allowing roads to span obstacles, castles where knights are courted by maidens, and barns where farmers score independently of cities. Adds immense urban flexibility. Requires base Carcassonne.',
      complexityLabel: 'Easy',
      categories: ['Family', 'Strategy', 'Medieval', 'Expansion'],
      components: [
        '16 new land tiles',
        '6 Barn tiles, 6 Castle tiles and 12 wooden Bridges',
      ],
      setup: [
        'Shuffle the 16 land tiles into the base stack.',
        'Place bridges, barns and castles within everyone\'s reach.',
      ],
      turns: [
        {
          title: '1. Tile placement with bridge',
          text: 'When placing a tile, you may use a wooden bridge to extend a road across obstacles.',
        },
        {
          title: '2. Building castles',
          text: 'Transform small cities into castles to capitalize on adjacent points.',
        },
        {
          title: '3. Placing barns',
          text: 'Farmers can use barns to score directly from fields.',
        },
        {
          title: '4. Feature completion',
          text: 'Close roads and castles per extended rules.',
        },
      ],
      rules: [
        {
          title: 'Wooden bridges',
          text: 'Allow roads to continue across adjacent tiles.',
        },
        {
          title: 'Castles and barns',
          text: 'Castles convert small cities into scoring hubs, while barns offer powerful farming alternatives.',
        },
      ],
      scoring: [
        'Points awarded by castles, bridge-extended roads, and endgame barns.',
      ],
      tips: [
        'Use bridges to bypass roadblocks set up by opponents on roads.',
      ],
      mistakes: [
        'Placing bridges without maintaining road continuity.',
      ],
      variants: [
        'Combines wonderfully with any other Carcassonne expansion.',
      ],
      note: 'Carcassonne: Castles & Bridges is an expansion requiring base Carcassonne. Renamed from Bridges, Castles & Bazaars in the 2025 v3.1 edition.',
    },
  },
  {
    slug: 'carcassonne-sheep-shepherds',
    players: { min: 2, max: 6 },
    playTime: { min: 45, max: 60 },
    age: 7,
    year: 2025,
    designer: 'Klaus-Jürgen Wrede',
    publisher: 'Hans im Glück',
    complexity: 2,
    artKey: 'meeples',
    palette: { bg: '#2f4f4f', accent: '#f4a261', ink: '#0f1a1a', soft: '#eef8f8' },
    youtube: {
      id: 'DKz6NzYle1Q',
      title: 'Carcassonne Expansion 9: Sheep & Shepherds - How to Play',
      channel: 'Cardboard Crash Course',
    },
    ro: {
      name: 'Carcassonne: Oi și Păstori',
      aliases: [
        'sheep and shepherds',
        'hills and sheep',
        'carcassonne expansion 9',
        'carcassonne oi si pastori',
      ],
      tagline: 'Pășuni pline de turme și lupi înrolați: crește-ți turma, dar ferește-te de lupi.',
      description:
        'Carcassonne: Oi și Păstori (cunoscut anterior ca Hills & Sheep) aduce animale, podgorii și ciobani în peisaj. Trimite-ți ciobanul să pască gâște și să mărească turma de oi pentru puncte bonus, dar nu risca prea mult: când apare un lupulet famat, turma ta poate fugi. Extensia necesită jocul de bază Carcassonne.',
      complexityLabel: 'Ușor',
      categories: ['Familie', 'Strategie', 'Medieval', 'Extensie'],
      components: [
        '19 plăci de teren noi',
        '16 jetoane de Turmă, 2 jetoane de Lup și 1 săculeț de pânză',
        '6 ciobani',
      ],
      setup: [
        'Amestecă cele 19 plăci în teancul de bază.',
        'Pune jetoanele de turmă în săculețul de pânză.',
        'Pregătește ciobanii pentru fiecare jucător.',
      ],
      turns: [
        {
          title: '1. Plasarea plăcii de pășune',
          text: 'Când plasezi o placă cu pășune, poți trimite un cioban să aibă grija turmei.',
        },
        {
          title: '2. Extinderea turmei',
          text: 'La fiecare tură ulterioară în care nu plasezi meeple, poți extinde turma sau o poți strânge pentru puncte.',
        },
        {
          title: '3. Riscul cu lupii',
          text: 'Tragerea din săculeț poate aduce un lup care sperie turma dacă nu ai strâns-o la timp.',
        },
        {
          title: '4. Punctarea turmei',
          text: 'Strânge turma în țarc pentru a încasa punctele acumulate.',
        },
      ],
      rules: [
        {
          title: 'Ciobanul și turma',
          text: 'O mecanică excelentă de presiune pe risc: cu cât ții turma mai mult, cu atât punctezi mai mult, dar crește riscul apariției lupului.',
        },
        {
          title: 'Săculețul de pânză',
          text: 'Jetoanele de turmă se trag aleatoriu din săculeț.',
        },
      ],
      scoring: [
        'Puncte acordate pentru fiecare oaie din turma strânsă în siguranță la finalul pășunatului sau al jocului.',
      ],
      tips: [
        'Nu ține turma la nesfârșit în câmp; strânge-o înainte ca lupul să distrugă tot progresul.',
      ],
      mistakes: [
        'Să uiți că lupul anulează complet turma descoperită din sectorul respectiv.',
      ],
      variants: [
        'Se combină perfect cu elementele de fermă din alte extensii.',
      ],
      note: 'Carcassonne: Oi și Păstori este o extensie care necesită jocul de bază. Redenumită din Hills & Sheep în ediția 2025 v3.1.',
    },
    en: {
      name: 'Carcassonne: Sheep & Shepherds',
      aliases: [
        'sheep and shepherds',
        'hills and sheep',
        'carcassonne expansion 9',
      ],
      tagline: 'Pastures full of flocks and prowling wolves: grow your flock, but beware the wolf.',
      description:
        'Carcassonne: Sheep & Shepherds (formerly Hills & Sheep) brings animals, vineyards and shepherds to the landscape. Send your shepherd to herd geese and grow flocks for bonus points, but do not risk too much: when a wolf appears, your flock may scatter. Requires base Carcassonne.',
      complexityLabel: 'Easy',
      categories: ['Family', 'Strategy', 'Medieval', 'Expansion'],
      components: [
        '19 new land tiles',
        '16 Flock tokens, 2 Wolf tokens and 1 cloth bag',
        '6 Shepherds',
      ],
      setup: [
        'Shuffle the 19 tiles into the base stack.',
        'Place Flock tokens into the cloth bag.',
        'Prepare Shepherds for each player.',
      ],
      turns: [
        {
          title: '1. Meadow tile placement',
          text: 'When placing a pasture tile, you may send a shepherd to tend the flock.',
        },
        {
          title: '2. Growing the flock',
          text: 'On each subsequent turn without placing a meeple, you may grow your flock or cash it in for points.',
        },
        {
          title: '3. Wolf risk',
          text: 'Drawing from the bag can reveal a wolf that scatters your flock if not cashed in.',
        },
        {
          title: '4. Scoring the flock',
          text: 'Bring your flock into the fold to cash in accumulated points.',
        },
      ],
      rules: [
        {
          title: 'Shepherd and flock',
          text: 'A great push-your-luck mechanic: the longer you keep the flock out, the more it scores, but wolf risk grows.',
        },
        {
          title: 'Cloth bag',
          text: 'Flock tokens are drawn randomly from the bag.',
        },
      ],
      scoring: [
        'Points awarded for each sheep in safely penned flocks at cash-in or game end.',
      ],
      tips: [
        'Do not keep flocks out indefinitely; cash them in before a wolf wipes out progress.',
      ],
      mistakes: [
        'Forgetting that wolves completely wipe out exposed flocks in their sector.',
      ],
      variants: [
        'Combines seamlessly with farming elements from other expansions.',
      ],
      note: 'Carcassonne: Sheep & Shepherds is an expansion requiring base Carcassonne. Renamed from Hills & Sheep in the 2025 v3.1 edition.',
    },
  },
  {
    slug: 'carcassonne-circus-artists',
    players: { min: 2, max: 6 },
    playTime: { min: 45, max: 60 },
    age: 7,
    year: 2025,
    designer: 'Klaus-Jürgen Wrede',
    publisher: 'Hans im Glück',
    complexity: 2,
    artKey: 'meeples',
    palette: { bg: '#3a1f33', accent: '#ff007f', ink: '#140b12', soft: '#fce4ec' },
    youtube: {
      id: '_gihGuNxMZw',
      title: 'How to Play Carcassonne Under The Big Top',
      channel: 'TeamEpicMeow+',
    },
    ro: {
      name: 'Carcassonne: Circ și Artiști',
      aliases: [
        'circus and artists',
        'under the big top',
        'carcassonne expansion 10',
        'carcassonne circ si artisti',
      ],
      tagline: 'Circul ambulant vizitează regiunea: acrobați, dresori și Marele Cort.',
      description:
        'Carcassonne: Circ și Artiști (cunoscut anterior ca Under the Big Top) aduce atmosfera circului ambulant în satele și castelele din Carcassonne. Organizează spectacole impresionante, stivuiește meeple ca artiști în piramide spectaculoase și apropie-te de Directorul de Circ pentru puncte uriașe. Extensia necesită jocul de bază Carcassonne.',
      complexityLabel: 'Ușor',
      categories: ['Familie', 'Strategie', 'Medieval', 'Extensie'],
      components: [
        '20 plăci de teren noi',
        '1 Mare Cort (Big Top), 16 jetoane de Spectacol, 6 Directori de Circ (Ringmistresses)',
        '12 meeple standard (câte 2 în 6 culori)',
      ],
      setup: [
        'Amestecă cele 20 de plăci în teancul de bază.',
        'Așază Marele Cort și jetoanele de spectacol pe masă.',
        'Pregătește Directorii de Circ și meeple-ii suplimentari.',
      ],
      turns: [
        {
          title: '1. Plasarea plăcii de circ',
          text: 'Când extragi o placă de circ, o plasezi pe tablă și muți Marele Cort pe aceasta.',
        },
        {
          title: '2. Spectacole și acrobați',
          text: 'Meeple-ii pot fi plasați ca acrobați sau artiști în piramide în jurul cortului.',
        },
        {
          title: '3. Directorul de circ',
          text: 'Directorul de Circ aduce puncte bonus pentru caracteristicile din apropierea sa.',
        },
        {
          title: '4. Punctarea spectacolului',
          text: 'Când se muta cortul, se punctează jetoanele de spectacol adunate sub cort.',
        },
      ],
      rules: [
        {
          title: 'Mecanica de circ',
          text: 'Marele Cort se mută pe măsură ce apar noi plăci de circ, activând punctări spectaculoase pentru jetoanele adunate dedesubt.',
        },
        {
          title: 'Piramida de artiști',
          text: 'Stivuirea meeple-ilor aduce puncte în funcție de înălțimea piramidei.',
        },
      ],
      scoring: [
        'Puncte acordate de jetoanele de spectacol adunate de Marele Cort și piramidele de acrobați.',
      ],
      tips: [
        'Plasarea inteligentă a Directorului de Circ lângă orașe și mănăstiri mari garantează un scor masiv.',
      ],
      mistakes: [
        'Să uiți să muți Marele Cort pe noua placă de circ extrasă.',
      ],
      variants: [
        'Se combină perfect cu toate celelalte extensii Carcassonne.',
      ],
      note: 'Carcassonne: Circ și Artiști este o extensie și necesită jocul de bază. Redenumită din Under the Big Top în ediția 2025 v3.1.',
    },
    en: {
      name: 'Carcassonne: Circus & Artists',
      aliases: [
        'circus and artists',
        'under the big top',
        'carcassonne expansion 10',
      ],
      tagline: 'The traveling circus visits the region: acrobats, animal trainers and the Big Top.',
      description:
        'Carcassonne: Circus & Artists (formerly Under the Big Top) brings the atmosphere of a traveling circus to the villages and castles of Carcassonne. Put on impressive shows, stack meeple as artists in spectacular pyramids, and station Ringmistresses nearby for massive points. Requires base Carcassonne.',
      complexityLabel: 'Easy',
      categories: ['Family', 'Strategy', 'Medieval', 'Expansion'],
      components: [
        '20 new land tiles',
        '1 Big Top, 16 Performance tokens, 6 Ringmistresses',
        '12 standard meeple (2 in each of 6 colours)',
      ],
      setup: [
        'Shuffle the 20 tiles into the base stack.',
        'Place the Big Top and Performance tokens on the table.',
        'Prepare Ringmistresses and additional meeple.',
      ],
      turns: [
        {
          title: '1. Circus tile placement',
          text: 'When you draw a circus tile, place it and move the Big Top onto it.',
        },
        {
          title: '2. Shows and acrobats',
          text: 'Meeple can be placed as acrobats or artists forming pyramids around the tent.',
        },
        {
          title: '3. Ringmistress',
          text: 'The Ringmistress grants bonus points for features near her position.',
        },
        {
          title: '4. Scoring the show',
          text: 'When the Big Top moves, score performance tokens collected beneath it.',
        },
      ],
      rules: [
        {
          title: 'Circus mechanic',
          text: 'The Big Top moves as new circus tiles appear, triggering high-scoring payouts for accumulated tokens.',
        },
        {
          title: 'Artist pyramids',
          text: 'Stacking meeple yields points based on pyramid height.',
        },
      ],
      scoring: [
        'Points awarded by performance tokens gathered by the Big Top and acrobat pyramids.',
      ],
      tips: [
        'Placing your Ringmistress near large cities and monasteries guarantees a massive score.',
      ],
      mistakes: [
        'Forgetting to move the Big Top onto newly drawn circus tiles.',
      ],
      variants: [
        'Combines seamlessly with all other Carcassonne expansions.',
      ],
      note: 'Carcassonne: Circus & Artists is an expansion requiring base Carcassonne. Renamed from Under the Big Top in the 2025 v3.1 edition.',
    },
  },
];
