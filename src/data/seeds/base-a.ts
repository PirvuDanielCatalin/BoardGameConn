import type { NewGameSeed } from '../game-seed';

/**
 * Base game seeds A: Splendor, Catan, Exploding Kittens, Lost Ruins of Arnak, 7 Wonders.
 */
export const BASE_A_SEEDS: NewGameSeed[] = [
  {
    slug: 'splendor',
    players: { min: 2, max: 4 },
    playTime: { min: 30, max: 30 },
    age: 10,
    year: 2014,
    designer: 'Marc André',
    publisher: 'Space Cowboys',
    complexity: 2,
    artKey: 'gems',
    palette: { bg: '#7a1f2b', accent: '#e3b341', ink: '#2a1416', soft: '#fbf1dc' },
    youtube: {
      id: 'rue8-jvbc9I',
      title: 'Splendor - How To Play',
      channel: 'Watch It Played',
    },
    ro: {
      name: 'Splendor',
      aliases: ['splendor joc', 'splendor board game', 'negustorii de nestemate'],
      tagline:
        'Adună nestemate, construiește-ți un motor de dezvoltare și atrage nobilii în Renașterea europeană.',
      description:
        'Splendor este un joc de strategie și gestionare a resurselor în care interpretezi rolul unui negustor de nestemate din perioada Renașterii. Cumperi cărți de dezvoltare care îți oferă atât puncte de prestigiu, cât și reduceri permanente la achizițiile viitoare, rezervi cărți cu ajutorul jetoanelor de aur și strângi bonusurile cerute de nobili. Primul jucător care ajunge la 15 puncte declanșează finalul rundei, iar câștigătorul este cel cu cele mai multe puncte de prestigiu.',
      complexityLabel: 'Ușor',
      categories: ['Strategie', 'Gestionarea resurselor', 'Familie', 'Construirea unui motor'],
      components: [
        '90 de cărți de dezvoltare împărțite pe 3 niveluri: 40 la nivelul 1, 30 la nivelul 2 și 20 la nivelul 3',
        '40 de jetoane de nestemate: câte 7 pentru smarald, safir, rubin, diamant și onix, plus 5 jetoane de aur (joker)',
        '10 jetoane de nobili, fiecare valorând 3 puncte de prestigiu',
        'Regulamentul ilustrat al jocului',
      ],
      setup: [
        'Amestecă separat cărțile fiecărui nivel și întoarce 4 cărți cu fața în sus din fiecare teanc, în rândul de cărți de la mijlocul mesei.',
        'Amestecă jetoanele de nobili și dezvăluie câte unul în plus față de numărul de jucători (3 la 2 jucători, 4 la 3 jucători, 5 la 4 jucători); restul se scot din joc.',
        'Sortează jetoanele de nestemate în șase grămezi distincte, la îndemâna tuturor. La 2 jucători se scot câte 3 jetoane din fiecare culoare de nestemate, iar la 3 jucători câte 2; jetoanele de aur rămân toate.',
        'Stabilește primul jucător. Fiecare începe cu 0 puncte, fără cărți și fără jetoane în față; câștigă cel care are cele mai multe puncte de prestigiu la finalul rundei în care cineva atinge 15 puncte.',
      ],
      turns: [
        {
          title: '1. Ia nestemate sau rezervă o carte',
          text: 'Alege una dintre acțiunile permise: ia 3 jetoane de nestemate de culori diferite, ia 2 jetoane de aceeași culoare (doar dacă în grămadă erau cel puțin 4 înainte de a lua) sau rezervă o carte de pe masă ori din vârful unui teanc și ia un jeton de aur, dacă mai există unul. Nu poți avea mai mult de 3 cărți rezervate.',
        },
        {
          title: '2. Cumpără o carte de dezvoltare',
          text: 'Plătește costul unei cărți de pe masă sau dintr-o carte rezervată, folosind jetoanele de nestemate din fața ta, jetoanele de aur ca înlocuitori universali și reducerile permanente oferite de cărțile deja cumpărate. Jetoanele cheltuite se întorc în grămezile lor, iar cartea cumpărată se așază în fața ta, sortată pe culori.',
        },
        {
          title: '3. Completează rândul de cărți',
          text: 'După ce ai cumpărat o carte, trage imediat alta din teancul nivelului corespunzător și pune-o în locul liber. Dacă teancul s-a terminat, locul rămâne gol până la finalul jocului.',
        },
        {
          title: '4. Verifică vizita nobililor și limita de jetoane',
          text: 'La finalul turei tale, dacă bonusurile permanente de pe cărțile tale acoperă cerințele unui nobil, acesta te vizitează automat și primești jetonul. Poți primi cel mult un nobil pe tură, iar dacă ai mai multe variante alegi tu pe care îl iei. Apoi, dacă ai peste 10 jetoane, returnează surplusul în grămezi.',
        },
      ],
      rules: [
        {
          title: 'Bonusurile permanente',
          text: 'Fiecare carte de dezvoltare are un simbol de nestemată în colț, care funcționează ca o reducere permanentă de 1 pentru achizițiile viitoare de acea culoare. Bonusurile nu se cheltuiesc niciodată și pot reduce costul unei cărți până la zero jetoane plătite.',
        },
        {
          title: 'Aurul este doar un înlocuitor',
          text: 'Jetoanele de aur pot înlocui orice culoare în momentul plății costului unei cărți, dar nu sunt bonusuri permanente și nu contează la cerințele nobililor. După ce sunt folosite, se întorc în grămada de aur.',
        },
        {
          title: 'Vizita nobililor',
          text: 'Un nobil valorând 3 puncte de prestigiu vine în vizită dacă ai cel puțin combinația de bonusuri de culoare indicată pe jetonul său, indiferent de jetoanele de nestemate din fața ta. Vizita nu consumă acțiunea și nu poate fi refuzată. Jetoanele de nobili luați nu se înlocuiesc.',
        },
        {
          title: 'Sfârșitul jocului',
          text: 'Când un jucător ajunge la cel puțin 15 puncte de prestigiu, se termină runda curentă, astfel încât toți jucătorii să fi efectuat același număr de ture. Câștigă cel cu cele mai multe puncte; la egalitate câștigă cel cu cele mai puține cărți de dezvoltare cumpărate, iar dacă egalitatea persistă, cel cu cele mai puține cărți rezervate.',
        },
        {
          title: 'Limita de 10 jetoane',
          text: 'La finalul fiecărei ture, un jucător nu poate păstra mai mult de 10 jetoane de nestemate și aur în total. Excesul trebuie returnat imediat în grămezile corespunzătoare, la alegerea jucătorului.',
        },
      ],
      scoring: [
        'Cărțile de dezvoltare valorează punctele de prestigiu tipărite în colțul din stânga sus, de la 0 la 5 puncte.',
        'Fiecare nobil atras valorează 3 puncte de prestigiu.',
        'Primul jucător care atinge 15 puncte nu câștigă automat: se încheie runda, iar cel cu cele mai multe puncte la final câștigă.',
        'La egalitate câștigă jucătorul cu cele mai puține cărți de dezvoltare cumpărate; dacă egalitatea persistă, cel cu cele mai puține cărți rezervate.',
      ],
      tips: [
        'Construiește-ți motorul economic din nivelul 1: câteva cărți ieftine care produc bonusuri de culoare îți permit să cumperi cărți scumpe aproape gratuit mai târziu.',
        'Alege din timp un nobil țintă și orientează-ți achizițiile spre combinația lui de bonusuri, fără să ignori cărțile cu puncte mari de la nivelurile 2 și 3.',
        'Nu neglija jetoanele de aur: un aur păstrat pentru momentul potrivit poate debloca o carte de 4-5 puncte sau o rezervă strategică.',
        'Urmărește limita de 10 jetoane și cheltuiește regulat: jetoanele strânse fără scop te împiedică să iei altele și îți încetinesc motorul.',
        'Rezervă o carte pe care o vrea un adversar apropiat de victorie: îl obligi să plătească mai mult sau să schimbe planul, iar aurul primit îți dă flexibilitate.',
      ],
      mistakes: [
        'Să plătești costul complet al unei cărți, uitând să scazi bonusurile permanente pe care le ai deja.',
        'Să crezi că jetoanele de aur devin bonusuri permanente sau că pot fi folosite pentru a atrage nobili: aurul doar plătește costuri, iar nobilii cer exclusiv bonusuri de culoare.',
        'Să iei două nestemate de aceeași culoare când în grămadă erau mai puțin de 4 jetoane înainte de a lua.',
        'Să depășești 10 jetoane la sfârșitul turei sau să uiți să verifici vizita nobililor.',
        'Să crezi că atingerea pragului de 15 puncte încheie imediat jocul, fără a lăsa ceilalți jucători să termine runda.',
      ],
      variants: [
        'Cities of Splendor (2017) adaugă patru module separate: The Cities, The Trading Posts, The Orient și The Strongholds; pot fi combinate cu jocul de bază.',
        'Pentru o partidă mai scurtă, puteți coborî pragul de victorie la 10 sau 12 puncte ori puteți juca fără nobili.',
        'Splendor Duel este un joc separat pentru 2 jucători, cu reguli proprii, iar Splendor: Marvel este o versiune tematică Marvel a jocului de bază.',
      ],
    },
    en: {
      name: 'Splendor',
      aliases: ['splendor board game', 'gem merchant game', 'splendor 2014'],
      tagline:
        'Collect gemstones, build an engine of development cards, and attract Renaissance nobles to your trading house.',
      description:
        'Splendor is a strategy and resource management game in which you play a Renaissance gem merchant. You buy development cards that grant both prestige points and permanent discounts on future purchases, reserve cards with gold jokers, and gather the bonuses required by nobles. The first player to reach 15 points triggers the end of the round, and the player with the most prestige points wins.',
      complexityLabel: 'Easy',
      categories: ['Strategy', 'Engine Building', 'Resource Management', 'Family', 'Renaissance Trade'],
      components: [
        '90 development cards in 3 tiers: 40 level 1, 30 level 2, and 20 level 3 cards',
        '40 gemstone tokens: 7 each of emerald, sapphire, ruby, diamond, and onyx, plus 5 gold joker tokens',
        '10 noble tiles, each worth 3 prestige points',
        'The illustrated rulebook',
      ],
      setup: [
        'Shuffle each card tier separately and reveal 4 cards face up from each deck in the central card row.',
        'Shuffle the noble tiles and reveal one more than the number of players (3 for 2 players, 4 for 3 players, 5 for 4 players); return the rest to the box.',
        'Sort the gem tokens into six separate piles within reach of everyone. With 2 players, remove 3 tokens of each gem color; with 3 players, remove 2 of each gem color. All gold tokens stay in play.',
        'Choose the starting player. Everyone begins with 0 points, no cards, and no tokens; the game ends after the round in which someone reaches 15 prestige points.',
      ],
      turns: [
        {
          title: '1. Take gemstones or reserve a card',
          text: 'Choose one allowed action: take 3 gem tokens of different colors, take 2 tokens of the same color (only if at least 4 were in that pile before taking), or reserve a card from the row or the top of a deck and take a gold token if one is available. You may hold at most 3 reserved cards.',
        },
        {
          title: '2. Buy a development card',
          text: 'Pay the cost of a card from the row or from your reserved cards using gem tokens, gold tokens as wild substitutes, and the permanent discounts from cards you already own. Spent tokens return to their piles, and the purchased card goes face up in front of you, sorted by color.',
        },
        {
          title: '3. Refill the card row',
          text: 'After buying a card, immediately draw a replacement from the matching tier deck and place it in the empty slot. If that deck is exhausted, the slot stays empty for the rest of the game.',
        },
        {
          title: '4. Check noble visits and the token limit',
          text: 'At the end of your turn, if your permanent card bonuses meet a noble tile requirement, that noble visits you automatically and you take the tile. You may receive at most one noble per turn, choosing among eligible nobles. Then return excess tokens if you hold more than 10.',
        },
      ],
      rules: [
        {
          title: 'Permanent bonuses',
          text: 'Every development card shows a gem symbol that acts as a permanent discount of 1 for future purchases of that color. Bonuses are never spent and can reduce a card cost all the way to zero tokens.',
        },
        {
          title: 'Gold is only a substitute',
          text: 'Gold tokens can replace any color when paying for a card, but they are not permanent bonuses and do not count toward noble requirements. Once spent, they return to the gold pile.',
        },
        {
          title: 'Noble visits',
          text: 'A noble worth 3 prestige points visits you if you have at least the combination of colored card bonuses shown on its tile, regardless of which gem tokens you hold. The visit is not an action and cannot be refused. Noble tiles are not replenished.',
        },
        {
          title: 'End of the game',
          text: 'When a player reaches 15 or more prestige points, finish the current round so every player has taken the same number of turns. The highest score wins; ties are broken by fewest development cards purchased, then by fewest reserved cards.',
        },
        {
          title: 'Ten-token limit',
          text: 'At the end of each turn, a player may hold no more than 10 gem and gold tokens in total. Any excess must be returned to the appropriate piles immediately, chosen by that player.',
        },
      ],
      scoring: [
        'Development cards are worth the prestige points printed in their upper-left corner, from 0 to 5 points.',
        'Each noble you attract is worth 3 prestige points.',
        'Reaching 15 points does not win immediately: finish the round, and the highest total at the end wins.',
        'Ties are broken by fewest development cards purchased; if still tied, by fewest reserved cards.',
      ],
      tips: [
        'Build your economic engine early with level 1 cards: a few cheap cards that produce colored bonuses let you buy expensive cards almost for free later.',
        'Pick a target noble in advance and steer your purchases toward its bonus combination, while still watching high-point cards in tiers 2 and 3.',
        'Do not overlook gold tokens: saving one for the right moment can unlock a 4-5 point card or a key strategic reservation.',
        'Watch the 10-token limit and spend regularly: hoarding tokens without a plan clogs your options and slows your engine.',
        'Reserve a card a rival needs for victory: you force them to pay more or change plans, and the gold token gives you flexibility.',
      ],
      mistakes: [
        'Paying a card full cost while forgetting to subtract the permanent discounts from cards you already own.',
        'Thinking gold tokens become permanent bonuses or count toward nobles: gold only pays costs, while nobles require colored bonuses.',
        'Taking two tokens of the same color when fewer than 4 were in that pile before taking.',
        'Ending a turn with more than 10 tokens or forgetting to check for a noble visit.',
        'Assuming that reaching 15 points ends the game immediately instead of letting the round finish.',
      ],
      variants: [
        'Cities of Splendor (2017) adds four separate modules: The Cities, The Trading Posts, The Orient, and The Strongholds; these can be combined with the base game.',
        'For a shorter game, lower the victory threshold to 10 or 12 points, or play without nobles.',
        'Splendor Duel is a separate two-player game with its own rules, and Splendor: Marvel is a Marvel-themed version of the base game.',
      ],
    },
  },
  {
    slug: 'catan',
    players: { min: 3, max: 4 },
    playTime: { min: 60, max: 120 },
    age: 10,
    year: 1995,
    designer: 'Klaus Teuber',
    publisher: 'Kosmos / Catan Studio',
    complexity: 3,
    artKey: 'board',
    palette: { bg: '#2f6f8f', accent: '#d98f3d', ink: '#1b2a26', soft: '#f4ecd8' },
    youtube: {
      id: 'oiQ6SgBzfqY',
      title: 'Catan - How To Play',
      channel: 'Watch It Played',
    },
    ro: {
      name: 'Catan',
      aliases: ['Coloniștii din Catan', 'The Settlers of Catan', 'Settlers of Catan', 'Catan joc de societate'],
      tagline:
        'Fondează așezări, extinde drumuri și orașe și negociază resurse pe insula Catan până la 10 puncte de victorie.',
      description:
        'Catan este jocul clasic de negociere și dezvoltare în care coloniștii tăi extind o insulă formată din hexagoane de teren. Aruncarea zarurilor produce resurse pentru toți jucătorii care au așezări sau orașe lângă hexagoanele cu numărul potrivit, iar comerțul dintre jucători este motorul partidei. Construiește drumuri, așezări și orașe, cumpără cărți de dezvoltare, mută hoțul și fii primul care adună 10 puncte de victorie în propria tură.',
      complexityLabel: 'Mediu',
      categories: ['Strategie', 'Negociere', 'Gestionarea resurselor', 'Colonizare', 'Familie'],
      components: [
        '19 hexagoane de teren: 4 pădure (lemn), 4 pășuni (lână), 4 ogoare (grâu), 3 dealuri (cărămidă), 3 munți (minereu) și 1 deșert',
        '6 piese de cadru marin, 9 piese de port și 18 jetoane circulare numerotate (2-12, fără 7)',
        '95 de cărți de resurse (19 din fiecare tip) și 25 de cărți de dezvoltare (14 cavaleri, 6 de progres și 5 de puncte de victorie)',
        'Piese de lemn pentru 4 jucători: 16 orașe, 20 de așezări și 60 de drumuri, plus pionul hoțului',
        '8 zaruri, 2 cărți speciale (Drumul cel mai lung și Armata cea mai mare), 4 cărți cu costuri de construcție și regulamentul',
      ],
      setup: [
        'Asamblează cadrul marin și așază cele 19 hexagoane în cadrul insulei, respectând schema recomandată pentru începători sau o configurație aleatoare echilibrată.',
        'Așază jetoanele numerotate pe hexagoane (cu 6 și 8 cât mai departe una de alta în jocul de începători) și pune hoțul pe hexagonul de deșert.',
        'Așază porturile pe marginea insulei, apoi fiecare jucător își alege culoarea și ia cele 5 așezări, 4 orașe și 15 drumuri.',
        'În ordine inversă, fiecare jucător plasează două așezări și câte două drumuri: prima așezare și primul drum, apoi a doua așezare și al doilea drum. Pentru a doua așezare primește imediat câte o carte de resursă de pe fiecare hexagon adiacent.',
        'Amestecă cărțile de dezvoltare și pune-le cu fața în jos; ține cărțile de resurse, zarurile și cărțile speciale la îndemână. Stabilește primul jucător.',
      ],
      turns: [
        {
          title: '1. Aruncă zarurile și produ resursele',
          text: 'Aruncă cele două zaruri. Dacă suma este 2-12 (dar nu 7), fiecare jucător care are o așezare adiacentă unui hexagon cu acel număr primește 1 carte de resursă de pe hexagon, iar fiecare oraș adiacent primește 2 cărți. Hexagonul blocat de hoț nu produce nimic.',
        },
        {
          title: '2. Rezolvă aruncarea de 7',
          text: 'La aruncarea de 7 nu se produce nicio resursă. Fiecare jucător care are peste 7 cărți de resursă aruncă jumătate, rotunjit în jos. Jucătorul activ mută apoi hoțul pe un alt hexagon și fură o carte de resursă aleasă la întâmplare de la un jucător cu așezare sau oraș adiacent hexagonului.',
        },
        {
          title: '3. Negociază',
          text: 'Poți propune orice schimb de resurse altor jucători, oricând în timpul turei tale. De asemenea, poți schimba cu banca 4 resurse identice pentru 1 resursă aleasă sau poți folosi un port: 3:1 pentru orice resursă la portul generic ori 2:1 pentru resursa indicată la un port specializat.',
        },
        {
          title: '4. Construiește',
          text: 'Plătește costurile și construiește: drum = 1 cărămidă + 1 lemn; așezare = 1 cărămidă + 1 lemn + 1 grâu + 1 lână; oraș (îmbunătățirea unei așezări) = 2 grâu + 3 minereu; carte de dezvoltare = 1 grâu + 1 lână + 1 minereu. Așezarea nouă trebuie legată de rețeaua ta de drumuri și să respecte regula distanței.',
        },
        {
          title: '5. Joacă o carte de dezvoltare',
          text: 'Poți juca cel mult o carte de dezvoltare pe tură, iar nu în aceeași tură în care ai cumpărat-o. Cavalerul mută hoțul și îți permite să furi o resursă; Construcția de drumuri dă 2 drumuri gratuite; Anul belșugului aduce 2 resurse; Monopolul îți dă toate cărțile unui tip de resursă de la ceilalți. Cărțile de puncte de victorie se păstrează ascunse până la victorie.',
        },
      ],
      rules: [
        {
          title: 'Regula distanței',
          text: 'O așezare nouă nu poate fi plasată pe o intersecție adiacentă unei alte așezări sau oraș, indiferent cărui jucător aparține. Trebuie să existe cel puțin un drum între ele, iar așezarea ta trebuie să fie conectată la rețeaua ta de drumuri.',
        },
        {
          title: 'Drumul cel mai lung',
          text: 'Drumul cel mai lung valorează 2 puncte de victorie și este acordat jucătorului cu o rețea continuă de cel puțin 5 drumuri. Un drum este întrerupt dacă pe intersecția intermediară se află o așezare sau un oraș al altui jucător. La egalitate, cartea nu aparține nimănui până când un jucător are un drum strict mai lung.',
        },
        {
          title: 'Armata cea mai mare',
          text: 'Primul jucător care are cel puțin 3 cavaleri jucați primește cartea Armata cea mai mare, valorează 2 puncte de victorie. Cartea rămâne la el până când alt jucător joacă mai mulți cavaleri decât el. La egalitate, cartea nu aparține nimănui.',
        },
        {
          title: 'Hoțul',
          text: 'Hoțul blochează producția hexagonului pe care se află. Se mută doar când cineva aruncă 7 sau joacă un cavaler, și trebuie mutat pe un alt hexagon (nu poate rămâne pe loc). Jucătorul care mută hoțul poate fura o carte aleasă la întâmplare de la un jucător cu clădire adiacentă.',
        },
        {
          title: 'Sfârșitul jocului',
          text: 'Primul jucător care adună 10 puncte de victorie în timpul propriei ture câștigă imediat. Cărțile de puncte de victorie din mână pot fi dezvăluite la momentul victoriei pentru a atinge pragul. Unele scenarii și extensii pot schimba condițiile sau durata partidei.',
        },
      ],
      scoring: [
        'Așezare: 1 punct de victorie; oraș: 2 puncte de victorie; fiecare carte de dezvoltare cu punct de victorie: 1 punct.',
        'Drumul cel mai lung: 2 puncte de victorie; Armata cea mai mare: 2 puncte de victorie.',
        'Primul jucător care ajunge la 10 puncte de victorie în propria tură câștigă; cărțile de victorie din mână se dezvăluie atunci.',
        'Punctele de pe tabla de punctaj se calculează la finalul turei, dar victoria se declară imediat ce pragul este atins în timpul turei tale.',
      ],
      tips: [
        'Alege intersecții cu numere 6 sau 8 și cu acces la mai multe tipuri de resurse: diversitatea contează mai mult decât o singură resursă abundentă.',
        'Nu subestima porturile 2:1: un port specializat transformă o resursă comună pentru tine în orice altceva ai nevoie.',
        'Negociază activ și menține relații bune cu ambele părți: o ofertă echilibrată pentru vecinul care are nevoie de o resursă îți aduce progres rapid.',
        'Ține cont de hoț și de numerele care pot fi aruncate: nu depinde de un singur hexagon, mai ales de unul cu 6 sau 8 pe care adversarii vor muta hoțul.',
        'Transformă așezările în orașe devreme, mai ales pe hexagoane cu numere mari, pentru a dubla producția și a accelera construcția.',
      ],
      mistakes: [
        'Să așezi o așezare lângă altă așezare sau oraș, încălcând regula distanței.',
        'Să crezi că poți schimba 4:1 cu banca în afara propriei ture sau că poți folosi portul altui jucător fără a avea o clădire acolo.',
        'Să joci o carte de dezvoltare în aceeași tură în care ai cumpărat-o sau să joci mai mult de una pe tură.',
        'Să uiți că pe aruncarea de 7 jucătorii cu peste 7 cărți trebuie să arunce jumătate (rotunjit în jos) și că hoțul blochează producția.',
        'Să crezi că poți câștiga cu 10 puncte în afara turei tale: victoria se declară doar în propria tură.',
      ],
      variants: [
        'Extensia 5-6 jucători adaugă piese și reguli pentru până la 6 jucători, inclusiv faza specială de construcție între ture.',
        'Extensiile Seafarers, Cities & Knights, Traders & Barbarians și Explorers & Pirates adaugă insule, cavaleri, orașe sau obiective noi.',
        'Reguli de casă: hoțul prietenos (fără furt la primele aruncări de 7) sau plasarea numerelor după schema recomandată pentru începători.',
      ],
      note: 'Jocul a apărut în 1995 sub numele The Settlers of Catan și este cunoscut astăzi ca Catan. Fișa descrie jocul de bază pentru 3-4 jucători.',
    },
    en: {
      name: 'Catan',
      aliases: ['The Settlers of Catan', 'Settlers of Catan', 'Catan board game'],
      tagline:
        'Found settlements, extend roads and cities, and trade resources across the island of Catan on your way to 10 victory points.',
      description:
        'Catan is the classic negotiation and development game in which your settlers expand an island made of terrain hexes. Dice rolls produce resources for every player with settlements or cities beside matching numbered hexes, and trading between players drives the game. Build roads, settlements, and cities, buy development cards, move the robber, and be the first to reach 10 victory points on your own turn.',
      complexityLabel: 'Medium',
      categories: ['Strategy', 'Negotiation', 'Resource Management', 'Settlement Building', 'Dice', 'Family'],
      components: [
        '19 terrain hexes: 4 forest (lumber), 4 pasture (wool), 4 fields (grain), 3 hills (brick), 3 mountains (ore), and 1 desert',
        '6 sea frame pieces, 9 harbor pieces, and 18 circular number tokens (2-12, no 7)',
        '95 resource cards (19 of each type) and 25 development cards (14 knights, 6 progress cards, and 5 victory point cards)',
        'Wooden pieces for 4 players: 16 cities, 20 settlements, and 60 roads, plus the robber pawn',
        '8 dice, 2 special cards (Longest Road and Largest Army), 4 building cost cards, and the rulebook',
      ],
      setup: [
        'Assemble the sea frame and place the 19 terrain hexes inside it, using the recommended beginner layout or a balanced random setup.',
        'Place the number tokens on the hexes (keep 6s and 8s apart in a beginner game) and put the robber on the desert hex.',
        'Place the harbors around the coast, then each player chooses a color and takes their 5 settlements, 4 cities, and 15 roads.',
        'In reverse order, each player places two settlements and two roads: first settlement and first road, then second settlement and second road. For the second settlement, collect one resource card from each adjacent hex.',
        'Shuffle the development cards face down and keep resource cards, dice, and special cards within reach. Choose the starting player.',
      ],
      turns: [
        {
          title: '1. Roll dice and produce resources',
          text: 'Roll the two dice. On a total of 2-12 other than 7, every player with a settlement adjacent to a hex with that number takes 1 resource card from it, while each adjacent city takes 2. A hex blocked by the robber produces nothing.',
        },
        {
          title: '2. Resolve a roll of 7',
          text: 'On a 7 no resources are produced. Every player holding more than 7 resource cards discards half, rounded down. The active player then moves the robber to a different hex and steals one random resource card from a player with a settlement or city adjacent to that hex.',
        },
        {
          title: '3. Trade',
          text: 'You may propose any resource trade to other players at any time during your turn. You may also trade 4 identical resources to the bank for 1 resource of your choice, or use a harbor: 3:1 for any resource at a generic harbor, or 2:1 for the specified resource at a specialized harbor.',
        },
        {
          title: '4. Build',
          text: 'Pay costs to build: road = 1 brick + 1 lumber; settlement = 1 brick + 1 lumber + 1 grain + 1 wool; city (upgrading one of your settlements) = 2 grain + 3 ore; development card = 1 grain + 1 wool + 1 ore. A new settlement must connect to your road network and obey the distance rule.',
        },
        {
          title: '5. Play a development card',
          text: 'You may play at most one development card per turn, and not on the turn you bought it. A Knight moves the robber and lets you steal a resource; Road Building grants 2 free roads; Year of Plenty gives 2 resources; Monopoly takes all cards of one resource type from the other players. Victory point cards stay hidden until you win.',
        },
      ],
      rules: [
        {
          title: 'Distance rule',
          text: 'A new settlement cannot be placed on an intersection adjacent to any existing settlement or city, regardless of owner. There must be at least one road between them, and your settlement must connect to your own road network.',
        },
        {
          title: 'Longest Road',
          text: 'Longest Road is worth 2 victory points and goes to the player with a continuous network of at least 5 roads. A road is broken if another player has a settlement or city on an intermediate intersection. In a tie, nobody holds the card until one player has a strictly longer road.',
        },
        {
          title: 'Largest Army',
          text: 'The first player to have at least 3 played knights receives Largest Army, worth 2 victory points. It stays with that player until another player plays more knights than they have. In a tie, nobody holds the card.',
        },
        {
          title: 'The robber',
          text: 'The robber blocks production on its hex. It moves only when someone rolls a 7 or plays a Knight, and it must move to a different hex. The player who moves it may steal one random card from a player with a building adjacent to the new hex.',
        },
        {
          title: 'End of the game',
          text: 'The first player to reach 10 victory points during their own turn wins immediately. Hidden victory point cards may be revealed at that moment to reach the threshold. Some scenarios and expansions change the victory condition or game length.',
        },
      ],
      scoring: [
        'Settlement: 1 victory point; city: 2 victory points; each development card showing a victory point: 1 point.',
        'Longest Road: 2 victory points; Largest Army: 2 victory points.',
        'The first player to reach 10 victory points on their own turn wins; hidden victory point cards are revealed then.',
        'Scores on the score track are tallied at the end of a turn, but victory is declared as soon as the threshold is reached during your turn.',
      ],
      tips: [
        'Pick intersections with 6s or 8s and access to several resource types: diversity matters more than one abundant resource.',
        'Do not underestimate 2:1 harbors: a specialized harbor turns a resource you have in surplus into whatever you need.',
        'Trade actively and keep good relations with both neighbors: a fair offer to the player who needs one resource brings you faster progress.',
        'Respect the robber and dice odds: do not depend on a single hex, especially a 6 or 8 that rivals will happily block.',
        'Upgrade settlements to cities early, especially on high-number hexes, to double production and speed up construction.',
      ],
      mistakes: [
        'Placing a settlement adjacent to another settlement or city, breaking the distance rule.',
        'Thinking you can trade 4:1 with the bank outside your own turn or use another player harbor without a building there.',
        'Playing a development card on the same turn you bought it, or playing more than one per turn.',
        'Forgetting that on a roll of 7 players over 7 cards discard half (rounded down) and that the robber blocks production.',
        'Assuming you can win with 10 points outside your turn: victory is declared only during your own turn.',
      ],
      variants: [
        'The 5-6 Player Extension adds pieces and rules for up to 6 players, including the special building phase between turns.',
        'The Seafarers, Cities & Knights, Traders & Barbarians, and Explorers & Pirates expansions add islands, knights, cities, or new objectives.',
        'House rules: a friendly robber (no stealing on the first few rolls of 7) or placing numbers with the recommended beginner layout.',
      ],
      note: 'The game was released in 1995 as The Settlers of Catan and is now known as Catan. This entry describes the 3-4 player base game.',
    },
  },
  {
    slug: 'exploding-kittens',
    players: { min: 2, max: 5 },
    playTime: { min: 15, max: 15 },
    age: 7,
    year: 2015,
    designer: 'Elan Lee, Matthew Inman & Shane Small',
    publisher: 'Exploding Kittens',
    complexity: 1,
    artKey: 'kittens',
    palette: { bg: '#e0506b', accent: '#ffd166', ink: '#2b1522', soft: '#fff0f3' },
    youtube: {
      id: 'rcVpTb-iPoQ',
      title: 'Exploding Kittens - How to Play',
      channel: 'Exploding Kittens',
    },
    ro: {
      name: 'Exploding Kittens',
      aliases: ['Pisicile explozive', 'Pisici explozive', 'Exploding Kittens original'],
      tagline:
        'Un rulet rusesc cu pisici: trage o carte, evită pisicile explozive și rămâi ultimul supraviețuitor.',
      description:
        'Exploding Kittens este un joc de cărți de petrecere apărut în 2015 în urma unei campanii Kickstarter de succes, creat de Elan Lee, Matthew Inman (The Oatmeal) și Shane Small. Fiecare jucător trage pe rând cărți dintr-un pachet în care se ascund pisici explozive; dacă dai peste una fără o carte Defuse, ești eliminat. Restul cărților te ajută să eviți pericolul, să sari peste ture, să furi cărți sau să întorci acțiunile împotriva celorlalți. Ultimul jucător rămas în joc câștigă.',
      complexityLabel: 'Foarte ușor',
      categories: ['Petrecere', 'Cărți', 'Umor', 'Eliminare', 'Noroc'],
      components: [
        '56 de cărți de joc în ediția originală',
        '4 cărți Exploding Kitten și 6 cărți Defuse',
        '20 de cărți Pisică, câte 4 din fiecare dintre cele 5 tipuri: Tacocat, Beard Cat, Rainbow-Ralphing Cat, Cattermelon și Hairy Potato Cat',
        'Cărți de acțiune: 4 Attack, 4 Skip, 4 Favor, 4 Shuffle, 5 See the Future și 5 Nope',
        'Regulamentul ilustrat în stilul benzii desenate The Oatmeal',
      ],
      setup: [
        'Scoate din pachet toate cele 4 cărți Exploding Kitten și toate cele 6 cărți Defuse; pune-le deoparte.',
        'Dă fiecărui jucător câte 1 carte Defuse, apoi amestecă restul cărților și împarte câte 7 cărți cu fața în jos fiecăruia (mână inițială de 8 cărți cu tot cu Defuse).',
        'Pune înapoi în pachet cărțile Defuse rămase: la 2-3 jucători doar 2, restul se scot; la 4-5 jucători toate cele rămase.',
        'Adaugă în pachet un număr de cărți Exploding Kitten egal cu numărul de jucători minus 1 (de exemplu 3 pisici la 4 jucători) și scoate restul; amestecă bine pachetul.',
        'Așază pachetul cu fața în jos ca teanc de tragere, lasă loc pentru teancul de aruncări și alege primul jucător; jocul continuă în sensul acelor de ceasornic.',
      ],
      turns: [
        {
          title: '1. Joacă orice cărți dorești',
          text: 'În tura ta poți juca oricâte cărți vrei din mână, în orice ordine, sau poți să nu joci niciuna. Cărțile jucate se așază cu fața în sus pe teancul de aruncări și își aplică imediat efectul. Nu ești obligat să spui ce cărți ai în mână.',
        },
        {
          title: '2. Încheie tura trăgând o carte',
          text: 'După ce ai terminat de jucat, tragi cartea de deasupra teancului. Dacă este o carte obișnuită, o adaugi în mână. Dacă este un Exploding Kitten, o arăți imediat tuturor: fără Defuse ești eliminat, cu Defuse o oprești și o reintroduci în teanc.',
        },
        {
          title: '3. Aplică efectele speciale',
          text: 'Attack forțează următorul jucător să ia 2 ture și încheie tura ta fără a trage; Skip încheie tura fără a trage; Favor te lasă să ceri o carte de la alt jucător; Shuffle amestecă teancul; See the Future îți arată primele 3 cărți; Nope anulează orice acțiune.',
        },
        {
          title: '4. Rămâi ultimul jucător',
          text: 'Jucătorul eliminat își aruncă toate cărțile din mână, inclusiv pisica explodată. Jocul continuă până când rămâne un singur jucător activ, iar acesta câștigă. Nu există limită de cărți în mână, iar cine rămâne fără cărți continuă să joace și să tragă în tura următoare.',
        },
      ],
      rules: [
        {
          title: 'Nope',
          text: 'Nope anulează orice acțiune, cu excepția unui Exploding Kitten sau a unui Defuse, și poate fi jucat oricând, chiar și în afara turei tale, înainte ca acțiunea să înceapă. Un Nope poate fi anulat de alt Nope și așa mai departe; cartea anulată se pierde la aruncări.',
        },
        {
          title: 'Attack și Skip',
          text: 'Attack încheie tura ta fără a trage și îl obligă pe următorul jucător să ia 2 ture la rând; dacă acesta joacă la rândul lui Attack, următorul va lua turele rămase plus 2 (4, apoi 6 și tot așa). Skip încheie tura fără a trage. Folosit ca apărare împotriva unui Attack, un Skip anulează doar una dintre cele două ture, iar două Skip-uri le anulează pe amândouă.',
        },
        {
          title: 'See the Future și Shuffle',
          text: 'See the Future îți permite să privești în secret primele 3 cărți din teanc și să le pui înapoi exact în aceeași ordine. Shuffle amestecă temeinic teancul de tragere și este utilă mai ales când știi că o pisică explozivă este aproape de suprafață.',
        },
        {
          title: 'Favor și combouri de pisici',
          text: 'Favor obligă un alt jucător să îți dea o carte din mână, pe care o alege el. Cărțile Pisică nu au efect singure: două cărți identice jucate împreună (Two of a Kind, valabil pentru orice pereche cu același titlu) îți permit să furi o carte aleasă la întâmplare de la un jucător, iar trei cărți identice (Three of a Kind) te lasă să numești o carte și să o iei de la un jucător dacă o are.',
        },
        {
          title: 'Defuse și reintroducerea pisicii',
          text: 'Când tragi un Exploding Kitten având Defuse, arăți ambele cărți, arunci Defuse la aruncări și reintroduci pisica în secret oriunde în teancul de tragere, inclusiv deasupra. Pisica rămâne în joc și poate exploda din nou mai târziu.',
        },
      ],
      scoring: [
        'Jocul nu are punctaj: ultimul jucător care nu a explodat câștigă partida.',
        'Se poate juca în meciuri: cine câștigă mai multe runde stabilite dinainte (de exemplu 3 din 5) este câștigător.',
        'Eliminarea se întâmplă imediat ce tragi un Exploding Kitten fără Defuse în mână.',
      ],
      tips: [
        'Nu risipi cărțile Defuse: păstrează-le pentru momentul în care chiar tragi o pisică, nu le juca din greșeală ca pe alte cărți.',
        'Folosește See the Future înainte de a trage și, dacă vezi o pisică în primele 3 cărți, joacă Shuffle sau Attack pentru a evita pericolul.',
        'Ține un Nope pentru un Attack sau Favor important și nu uita că Nope poate fi jucat și în afara turei tale.',
        'Combourile de pisici sunt o armă bună: două cărți identice fură o carte la întâmplare, ceea ce poate scoate Defuse din mâna unui adversar.',
        'Urmărește câte pisici au fost reintroduse în teanc și în ce parte a teancului: informația de la See the Future valorează enorm.',
      ],
      mistakes: [
        'Să crezi că poți rearanja cărțile văzute cu See the Future: trebuie puse înapoi în aceeași ordine.',
        'Să uiți că Nope nu poate anula un Exploding Kitten sau un Defuse.',
        'Să folosești Skip ca apărare împotriva unui Attack crezând că anulează toate cele două ture: anulează doar una.',
        'Să nu arăți imediat un Exploding Kitten tras sau să îți ascunzi cărțile din mână.',
        'Să crezi că Defuse rămâne în joc după folosire: atât Defuse, cât și pisica ajung la aruncări, iar pisica se reintroduce în teanc.',
      ],
      variants: [
        'Extensii: Imploding Kittens (până la 6 jucători, 20 de cărți), Streaking Kittens (15 cărți) și Barking Kittens (20 de cărți).',
        'Ediții alternative: NSFW Edition cu aceleași reguli și artă diferită, Party Pack pentru până la 10 jucători (înlocuiește Attack cu Slap) și Zombie Kittens ca joc de sine stătător.',
        'Pentru runde mai scurte, scoateți unele cărți de acțiune sau stabiliți un număr de runde pentru meci.',
      ],
      note: 'Ediția originală are 56 de cărți și se joacă cu 2-5 jucători. Unele tipăriri mai vechi împărțeau 4 cărți în loc de 7; regulamentul modern folosește 7 cărți plus un Defuse pentru fiecare jucător.',
    },
    en: {
      name: 'Exploding Kittens',
      aliases: ['Exploding Kittens Original Edition', 'EK original', 'Exploding Kittens card game'],
      tagline:
        'A kitty-powered version of Russian roulette: draw a card, dodge the exploding kittens, and be the last player standing.',
      description:
        'Exploding Kittens is a party card game launched in 2015 through a record-breaking Kickstarter campaign, created by Elan Lee, Matthew Inman (The Oatmeal), and Shane Small. Players take turns drawing cards from a deck hiding exploding kittens; draw one without a Defuse card and you are out. Every other card helps you avoid danger, skip turns, steal cards, or turn actions against the others. The last player left in the game wins.',
      complexityLabel: 'Very Easy',
      categories: ['Party', 'Card Game', 'Humor', 'Take That', 'Elimination', 'Luck'],
      components: [
        '56 playing cards in the original edition',
        '4 Exploding Kitten cards and 6 Defuse cards',
        '20 Cat cards, 4 each of 5 types: Tacocat, Beard Cat, Rainbow-Ralphing Cat, Cattermelon, and Hairy Potato Cat',
        'Action cards: 4 Attack, 4 Skip, 4 Favor, 4 Shuffle, 5 See the Future, and 5 Nope',
        'An illustrated rulebook in The Oatmeal comic style',
      ],
      setup: [
        'Remove all 4 Exploding Kitten cards and all 6 Defuse cards from the deck and set them aside.',
        'Give each player 1 Defuse card, then shuffle the remaining deck and deal 7 cards face down to each player (an 8-card starting hand including the Defuse).',
        'Put the remaining Defuse cards back into the deck: with 2-3 players use only 2 and remove the rest; with 4-5 players use all remaining Defuse cards.',
        'Add Exploding Kitten cards equal to the number of players minus 1 to the deck (for example, 3 kittens in a 4-player game) and remove the rest; shuffle the deck thoroughly.',
        'Place the deck face down as the Draw Pile, leave room for a Discard Pile, and choose a starting player; play proceeds clockwise.',
      ],
      turns: [
        {
          title: '1. Play any cards you want',
          text: 'On your turn you may play any number of cards from your hand in any order, or none at all. Played cards go face up onto the Discard Pile and resolve immediately. You are never required to reveal what else is in your hand.',
        },
        {
          title: '2. End your turn by drawing a card',
          text: 'When you are done playing cards, draw the top card of the Draw Pile. If it is a regular card, add it to your hand. If it is an Exploding Kitten, show it immediately: without a Defuse you are eliminated; with a Defuse you survive and secretly reinsert the kitten into the deck.',
        },
        {
          title: '3. Apply special effects',
          text: 'Attack forces the next player to take 2 turns and ends your turn without drawing; Skip ends your turn without drawing; Favor makes another player give you a card; Shuffle randomizes the deck; See the Future shows you the top 3 cards; Nope cancels any action.',
        },
        {
          title: '4. Be the last player standing',
          text: 'An eliminated player discards their whole hand, including the exploding kitten. Play continues until only one active player remains, and that player wins. There is no hand limit, and a player with no cards simply draws on their next turn.',
        },
      ],
      rules: [
        {
          title: 'Nope',
          text: 'Nope stops any action except an Exploding Kitten or a Defuse, and may be played at any time, even outside your turn, before the action begins. A Nope can be Noped in turn, and so on; the canceled card is lost to the Discard Pile.',
        },
        {
          title: 'Attack and Skip',
          text: 'Attack ends your turn without drawing and forces the next player to take 2 turns in a row; if that player plays Attack, the next target takes the remaining turns plus 2 more (4, then 6, and so on). Skip ends your turn without drawing. Played defensively against an Attack, one Skip cancels only one of the two turns, while two Skips cancel both.',
        },
        {
          title: 'See the Future and Shuffle',
          text: 'See the Future lets you privately view the top 3 cards of the Draw Pile and put them back in the exact same order. Shuffle thoroughly randomizes the Draw Pile, which is especially useful when you know an Exploding Kitten is near the top.',
        },
        {
          title: 'Favor and cat combos',
          text: 'Favor forces another player to give you 1 card from their hand, chosen by them. Cat cards do nothing alone: playing two matching cards with the same title as a pair (Two of a Kind) lets you steal a random card from another player, and three matching cards (Three of a Kind) let you name a card and take it from a player who has it.',
        },
        {
          title: 'Defuse and reinserting the kitten',
          text: 'If you draw an Exploding Kitten while holding a Defuse, show both cards, discard the Defuse, and secretly reinsert the kitten anywhere in the Draw Pile, including on top. The kitten stays in the game and can explode again later.',
        },
      ],
      scoring: [
        'The game has no point scoring: the last player who has not exploded wins the game.',
        'You can play matches: the first player to win a set number of rounds (for example 3 out of 5) takes the match.',
        'Elimination happens immediately when you draw an Exploding Kitten without a Defuse in hand.',
      ],
      tips: [
        'Do not waste Defuse cards: save them for when you actually draw a kitten, and never play them casually like other cards.',
        'Use See the Future before drawing, and if you see a kitten among the top 3 cards, play Shuffle or Attack to dodge danger.',
        'Hold a Nope for an important Attack or Favor, and remember that Nope can be played outside your own turn.',
        'Cat combos are powerful: two matching cards steal a random card and can pull a Defuse out of a rival hand.',
        'Track how many kittens have been reinserted and where they might be: information from See the Future is extremely valuable.',
      ],
      mistakes: [
        'Thinking you can reorder the cards seen with See the Future: they must go back in the same order.',
        'Forgetting that Nope cannot cancel an Exploding Kitten or a Defuse.',
        'Using one Skip against an Attack and assuming it cancels both turns: it cancels only one.',
        'Failing to reveal a drawn Exploding Kitten immediately or hiding cards in your hand.',
        'Thinking a Defuse stays in play after use: both the Defuse and the kitten go to the discard pile, and the kitten is reinserted into the deck.',
      ],
      variants: [
        'Expansions: Imploding Kittens (up to 6 players, 20 cards), Streaking Kittens (15 cards), and Barking Kittens (20 cards).',
        'Alternate editions: the NSFW Edition with the same rules and different art, the Party Pack for up to 10 players (Attack is replaced by Slap), and Zombie Kittens as a standalone game.',
        'For shorter rounds, remove some action cards or agree on a fixed number of rounds for a match.',
      ],
      note: 'The original edition contains 56 cards and plays with 2-5 players. Some older printings dealt 4 cards instead of 7; modern rules use 7 cards plus one Defuse per player.',
    },
  },
  {
    slug: 'lost-ruins-of-arnak',
    players: { min: 1, max: 4 },
    playTime: { min: 30, max: 120 },
    age: 12,
    year: 2020,
    designer: 'Mín & Elwen',
    publisher: 'Czech Games Edition',
    complexity: 4,
    artKey: 'expedition',
    palette: { bg: '#1f5f52', accent: '#d6a84b', ink: '#14251f', soft: '#eef4e8' },
    youtube: {
      id: 'f_jPp8EohkQ',
      title: 'Lost Ruins of Arnak- How to Play',
      channel: 'Gaming Rules!',
    },
    ro: {
      name: 'Lost Ruins of Arnak',
      aliases: ['Ruinele pierdute din Arnak', 'Arnak', 'Lost Ruins of Arnak joc'],
      tagline:
        'Explorează o insulă pierdută, construiește-ți pachetul de cărți și urcă pe traseul cercetării în cinci runde de expediție.',
      description:
        'Lost Ruins of Arnak combină deck-building-ul cu plasarea de muncitori și explorarea într-o expediție pe o insulă misterioasă. În fiecare rundă îți extinzi mâna la cinci cărți, trimiți arheologi să descopere situri, înfrunți gardieni, aduni idoli, resurse și cărți, angajezi și îmbunătățești asistenți și avansezi pe traseul cercetării spre Templul Pierdut. După cinci runde, cele mai multe puncte de victorie decid câștigătorul.',
      complexityLabel: 'Avansat',
      categories: ['Strategie', 'Deck building', 'Plasarea muncitorilor', 'Explorare', 'Gestionarea resurselor'],
      components: [
        '1 tablă principală cu două fețe (Templul Păsării și Templul Șarpelui), 1 tablă de aprovizionare și 10 plăci de situri pe două fețe',
        '4 table de jucător pe două fețe, 8 figuri de arheolog (câte 2 pentru fiecare jucător), jetoane de cercetare (lupă și caiet) în fiecare culoare și 1 marker al primului jucător',
        '27 de jetoane de monede, 27 de jetoane de busole, 16 jetoane de tablete și 19 cărți Fear',
        '16 jetoane de idoli, 24 de jetoane de templu, 15 jetoane de gardieni și 12 plăci de asistenți',
        '40 de cărți de obiecte, 35 de cărți de artefacte, cărți de bază în patru culori și regulamentul',
      ],
      setup: [
        'Alege partea Templul Păsării a tablei principale pentru prima partidă. Amestecă plăcile de sit de nivel 1 și de nivel 2 și pune-le cu fața în jos pe tabla de aprovizionare; amestecă separat plăcile de gardieni și pune-le cu fața în jos.',
        'Așază idolii pe siturile de pe insulă: siturile de nivel 1 primesc câte 1 idol cu fața în sus, iar cele de nivel 2 câte 1 idol cu fața în sus și 1 cu fața în jos. În funcție de numărul de jucători, blochează spațiile indicate pe tablă.',
        'Pe traseul cercetării, formează grămezile de jetoane de templu (câte una pentru fiecare jucător), pregătește teancul de bonusuri pentru Templul Pierdut și distribuirea bonusurilor pe spații; pune asistenții în 3 grămezi de câte 4, cu partea argintie în sus.',
        'Amestecă pachetele de artefacte și obiecte și așază rândul de cărți: 1 artefact în stânga markerului lunii și 5 obiecte în dreapta lui.',
        'Fiecare jucător alege o culoare și ia tabla proprie, 2 arheologi, jetoanele de cercetare (lupă și caiet) și pachetul inițial de 6 cărți: 2 Funding, 2 Exploration și 2 Fear. Amestecă pachetul și pune-l cu fața în jos.',
        'Resursele de start depind de ordinea turei: primul jucător primește 2 monede, al doilea 1 monedă și 1 busolă, al treilea 2 monede și 1 busolă, al patrulea 1 monedă și 2 busole. Primul jucător ia markerul de start.',
      ],
      turns: [
        {
          title: '1. Trage până la 5 cărți',
          text: 'Jocul se desfășoară în 5 runde. La începutul fiecărei runde, fiecare jucător trage din pachet până când are 5 cărți în mână; dacă pachetul nu are destule, trage tot ce se poate.',
        },
        {
          title: '2. Alege o acțiune principală',
          text: 'În fiecare tură efectuezi exact o acțiune principală: descoperi un sit nou, sapi la un sit, înfrunți un gardian, cumperi o carte, joci o carte, cercetezi sau pasezi. Poți efectua oricâte acțiuni gratuite dorești înainte, după sau în timpul acțiunii principale.',
        },
        {
          title: '3. Explorează și cercetează',
          text: 'Ca să descoperi un sit nou, folosește valoarea de deplasare a cărților pentru a-ți muta un arheolog pe un sit nedescoperit, întoarce placa de sit și trezește gardianul. Cercetarea mută lupă sau caietul pe traseu; caietul nu poate depăși niciodată lupă. Când lupa ajunge în Templul Pierdut, poți cheltui cercetări ulterioare pentru jetoane de templu.',
        },
        {
          title: '4. Înfruntă gardieni și folosește asistenți',
          text: 'Un gardian se înfruntă plătind costul indicat pe placa lui, cu ajutorul resurselor și al cărților; primești 5 puncte de victorie și, dacă dorești, efectul său special. Asistenții argintii sau aurii oferă acțiuni gratuite, se întorc pe o parte după folosire și se refac la finalul rundeicând se pregătește runda următoare.',
        },
        {
          title: '5. Pregătește runda următoare',
          text: 'La finalul rundei, fiecare jucător își retrage arheologii; pentru fiecare arheolog care se întoarce de la un sit cu gardian primește 1 carte Fear. Cărțile din zona de joc se amestecă la baza pachetului, asistenții se refac, rândul de cărți se ajustează (se exilă câte o carte de pe fiecare parte a markerului lunii și se completează rândul), iar markerul de start trece la jucătorul din stânga. După runda a 5-a urmează scorul final.',
        },
      ],
      rules: [
        {
          title: 'Resurse, cărți și cumpărări',
          text: 'Resursele sunt monedele, busolele și tabletele. O carte din mână poate fi folosită fie pentru valoarea ei de deplasare, fie pentru efectul ei, niciodată pentru ambele. Un obiect cumpărat ajunge la baza pachetului tău, pe când un artefact merge în zona ta de joc și permite rezolvarea imediată a efectului său.',
        },
        {
          title: 'Descoperire și gardieni',
          text: 'Când descoperi un sit nou, plasezi acolo un arheolog, întorci placa de sit și aduci gardianul aferent. Gardianul nu te afectează imediat, dar dacă la finalul rundei un arheolog se întoarce de la un sit care încă are gardian, primești 1 carte Fear. Înfruntarea gardianului costă resursele indicate și aduce 5 puncte de victorie.',
        },
        {
          title: 'Templul Pierdut și jetoanele de templu',
          text: 'Când lupa ta ajunge în rândul Templul Pierdut, ocupi cel mai valoros spațiu liber (23, 21, 20 sau 19 puncte) și alegi un bonus din teancul special. Cercetările ulterioare făcute cu lupa în Templul Pierdut permit cumpărarea de jetoane de templu de 2, 6 sau 11 puncte, plătind costurile indicate. Caietul nu poate intra niciodată în Templul Pierdut.',
        },
        {
          title: 'Idoli, asistenți și Fear',
          text: 'Idolii oferă efecte imediate și puncte pentru căsuțele de idol neacoperite de pe tabla ta. Asistenții pot fi folosiți o dată pe rundă, iar cercetarea îi poate angaja sau promova de la argintiu la auriu. Cărțile Fear nu au efect, dar pot fi folosite pentru valoarea lor de deplasare; fiecare Fear rămas în pachet scade punctajul final.',
        },
        {
          title: 'Sfârșitul jocului',
          text: 'Jocul se încheie după runda a 5-a, după ce toți arheologii se întorc și se adaugă Fear-ul pentru gardienii rămași. Se calculează punctele din cercetare, temple, gardieni, idoli, cărți și Fear. La egalitate câștigă jucătorul care a ajuns primul la Templul Pierdut; dacă nimeni nu a ajuns, cel cu scorul de cercetare mai mare.',
        },
      ],
      scoring: [
        'Jetoanele de cercetare valorează punctele din rândul în care se află; lupa din Templul Pierdut valorează 19-23 de puncte în funcție de ordinea sosirii, iar caietul rămâne pe rândurile inferioare.',
        'Fiecare gardian înfruntat valorează 5 puncte; fiecare jeton de templu valorează 2, 6 sau 11 puncte; căsuțele de idol neacoperite de pe tabla ta aduc punctele bonus indicate.',
        'Cărțile de obiect și artefact valorează punctele din colțul lor; fiecare carte Fear scade 1 punct, iar fiecare jeton Fear scade 2 puncte.',
        'La egalitate câștigă jucătorul care a ajuns primul la Templul Pierdut; dacă nimeni nu a ajuns acolo, câștigă cel cu scorul de cercetare mai mare.',
      ],
      tips: [
        'Nu ignora cercetarea: urcarea pe traseu aduce puncte sigure și deblochează asistenți, bonusuri și accesul la jetoanele de templu.',
        'Înfruntă gardienii devreme: fiecare gardian valorează 5 puncte și te scapă de Fear-ul pe care l-ai primi la finalul runde',
        'Cumpără artefacte când poți: efectul lor imediat poate extinde tura, iar punctele lor se adună la final.',
        'Gestionează Fear-ul: fie folosește cărțile Fear pentru deplasare, fie exilează-le prin efecte speciale pentru a evita punctele negative.',
        'Planifică runda a 5-a: ultima rundă este ultima șansă de a mai cumpăra jetoane de templu sau de a trimite arheologi la situri valoroase.',
      ],
      mistakes: [
        'Să crezi că caietul poate urca deasupra lupei pe traseul de cercetare: caietul nu poate depăși niciodată lupa.',
        'Să uiți că arheologii care se întorc de la un sit cu gardian aduc câte un Fear la finalul runde',
        'Să crezi că poți folosi o carte din mână atât pentru valoarea de deplasare, cât și pentru efect în aceeași acțiune.',
        'Să crezi că obiectele cumpărate intră direct în mână: ele ajung la baza pachetului.',
        'Să lași prea mulți gardieni netrecuți până la finalul jocului sau să neglijezi bonusurile din căsuțele de idol.',
      ],
      variants: [
        'Expansiunea Expedition Leaders adaugă lideri cu abilități asimetrice și pachete de start diferite; The Missing Expedition adaugă lideri noi și o campanie pentru 1-2 jucători.',
        'Varianta solo folosește o tablă și un pachet de cărți pentru un adversar artificial, cu reguli speciale pentru 2 jucători.',
        'Partea Templul Șarpelui a tablei principale și plăcile de sit de nivel 2 oferă reguli avansate; pentru prima partidă se recomandă Templul Păsării.',
      ],
      note: 'Jocul se desfășoară pe durata a 5 runde și suportă 1-4 jucători. Durata variază mult în funcție de numărul de jucători și de experiența lor.',
    },
    en: {
      name: 'Lost Ruins of Arnak',
      aliases: ['Arnak', 'Lost Ruins of Arnak board game', 'Ruins of Arnak'],
      tagline:
        'Explore a forgotten island, build your deck, and climb the research track across five rounds of expedition.',
      description:
        'Lost Ruins of Arnak blends deck-building, worker placement, and exploration into an expedition across a mysterious island. Each round you draw up to five cards, send archaeologists to discover sites, overcome guardians, collect idols, resources, and cards, recruit and upgrade assistants, and advance along the research track toward the Lost Temple. After five rounds, the most victory points wins.',
      complexityLabel: 'Advanced',
      categories: ['Strategy', 'Deck Building', 'Worker Placement', 'Exploration', 'Resource Management'],
      components: [
        '1 main board double-sided with the Bird Temple and Snake Temple, 1 supply board, and 10 double-sided site tiles',
        '4 double-sided player boards, 8 archaeologist figures (2 per player), research tokens (magnifying glass and notebook) in each color, and 1 starting player marker',
        '27 coin tokens, 27 compass tokens, 16 tablet tokens, and 19 Fear cards',
        '16 idol tiles, 24 temple tiles, 15 guardian tiles, and 12 assistant tiles',
        '40 item cards, 35 artifact cards, basic cards in four colors, and the rulebook',
      ],
      setup: [
        'Use the Bird Temple side of the main board for your first game. Shuffle the level 1 and level 2 site tiles separately and place them face down on the supply board; shuffle the guardian tiles and place them face down.',
        'Assign idols to the island sites: level 1 sites get 1 face-up idol, while level 2 sites get 1 face-up and 1 face-down idol. Depending on player count, block the action spaces indicated on the board.',
        'On the research track, build the temple tile stacks (one stack per player as indicated), prepare the Lost Temple bonus stack, and distribute research bonus tiles to the marked spaces; set up assistants in 3 stacks of 4, silver side up.',
        'Shuffle the artifact and item decks and set out the card row: 1 artifact to the left of the moon staff and 5 items to its right.',
        'Each player chooses a color and takes their player board, 2 archaeologists, their research tokens (magnifying glass and notebook), and a starting deck of 6 cards: 2 Funding, 2 Exploration, and 2 Fear. Shuffle the deck and place it face down.',
        'Starting resources depend on turn order: first player gets 2 coins, second gets 1 coin and 1 compass, third gets 2 coins and 1 compass, and fourth gets 1 coin and 2 compasses. The first player takes the starting marker.',
      ],
      turns: [
        {
          title: '1. Draw up to 5 cards',
          text: 'The game lasts 5 rounds. At the start of each round, every player draws from their deck until they hold 5 cards; if the deck does not have enough cards, draw all that remain.',
        },
        {
          title: '2. Choose one main action',
          text: 'On each turn you perform exactly one main action: discover a new site, dig at a site, overcome a guardian, buy a card, play a card, research, or pass. You may also perform any number of free actions before, after, or during your main action.',
        },
        {
          title: '3. Explore and research',
          text: 'To discover a new site, use card travel values to move an archaeologist onto an undiscovered site, flip its tile, and awaken its guardian. Research moves your magnifying glass or notebook up the track; the notebook can never move above the magnifying glass. When the magnifying glass reaches the Lost Temple, later research can buy temple tiles.',
        },
        {
          title: '4. Overcome guardians and use assistants',
          text: 'Overcome a guardian by paying the cost shown on its tile with resources and cards; this earns 5 victory points and, optionally, its special boon. Silver or gold assistants provide free actions, exhaust when used, and refresh at the end of the round during setup for the next roundcând the next round is prepared.',
        },
        {
          title: '5. Prepare the next round',
          text: 'At the end of a round, each player returns their archaeologists; every archaeologist returning from a site that still has a guardian adds 1 Fear card. Cards in play are shuffled to the bottom of your deck, assistants refresh, the card row is adjusted (exile the cards on either side of the moon staff and refill), and the starting marker passes left. After round 5, proceed to final scoring.',
        },
      ],
      rules: [
        {
          title: 'Resources, cards, and buying',
          text: 'The resources are coins, compasses, and tablets. A card in hand can be used either for its travel value or for its effect, never both. A bought item goes to the bottom of your deck, while an artifact goes to your play area and lets you resolve its effect immediately.',
        },
        {
          title: 'Discovery and guardians',
          text: 'When you discover a new site, you place an archaeologist there, flip its site tile, and reveal its guardian. The guardian does not affect you immediately, but at the end of the round each archaeologist returning from a site that still has a guardian gives you 1 Fear card. Overcoming a guardian costs the listed resources and earns 5 victory points.',
        },
        {
          title: 'The Lost Temple and temple tiles',
          text: 'When your magnifying glass reaches the Lost Temple row, you take the highest remaining space (23, 21, 20, or 19 points) and choose a bonus from the special stack. Further research with the magnifying glass at the Lost Temple buys temple tiles worth 2, 6, or 11 points by paying the listed costs. The notebook can never enter the Lost Temple.',
        },
        {
          title: 'Idols, assistants, and Fear',
          text: 'Idols grant immediate effects and score points for uncovered idol slots on your player board. Assistants can be used once per round, and research can recruit them or upgrade them from silver to gold. Fear cards have no effect but can be used for their travel value; each Fear left in your deck costs victory points at the end.',
        },
        {
          title: 'End of the game',
          text: 'The game ends after round 5, once all archaeologists have returned and Fear has been added for remaining guardians. Score research, temple tiles, guardians, idols, cards, and Fear. Ties go to the player who reached the Lost Temple first; if nobody did, the player with the higher research score wins.',
        },
      ],
      scoring: [
        'Research tokens score the points of the row they occupy; the magnifying glass in the Lost Temple scores 19-23 points depending on arrival order, while the notebook stays on lower rows.',
        'Each overcome guardian is worth 5 points; each temple tile is worth 2, 6, or 11 points; uncovered idol slots on your player board score their printed bonuses.',
        'Item and artifact cards score the points in their corner; each Fear card costs 1 point, and each Fear tile costs 2 points.',
        'Ties go to the player who reached the Lost Temple first; if nobody did, the player with the higher research score wins.',
      ],
      tips: [
        'Do not neglect research: climbing the track gives reliable points and unlocks assistants, bonuses, and access to temple tiles.',
        'Overcome guardians early: each guardian is worth 5 points and prevents the Fear you would gain at the end of the round.',
        'Buy artifacts when you can: their immediate effects can extend your turn, and their points count at the end.',
        'Manage Fear: either use Fear cards for travel or exile them with special effects to avoid negative points.',
        'Plan round 5 carefully: the last round is your final chance to buy temple tiles or send archaeologists to valuable sites.',
      ],
      mistakes: [
        'Thinking the notebook can move above the magnifying glass on the research track: it never can.',
        'Forgetting that archaeologists returning from a site with a guardian add 1 Fear card at the end of the round.',
        'Assuming a card can be used for both its travel value and its effect in the same action.',
        'Thinking purchased items go straight into your hand: they go to the bottom of your deck.',
        'Leaving too many guardians untouched until the end of the game or ignoring idol slot bonuses.',
      ],
      variants: [
        'The Expedition Leaders expansion adds leaders with asymmetric abilities and different starting decks; The Missing Expedition adds new leaders and a campaign for 1-2 players.',
        'The solo variant uses a board and deck for an artificial opponent, with special rules for 2 players.',
        'The Snake Temple side of the main board and level 2 site tiles offer advanced rules; the Bird Temple is recommended for a first game.',
      ],
      note: 'The game lasts 5 rounds and supports 1-4 players. Playing time varies greatly with player count and experience.',
    },
  },
  {
    slug: '7-wonders',
    players: { min: 3, max: 7 },
    playTime: { min: 30, max: 30 },
    age: 10,
    year: 2010,
    designer: 'Antoine Bauza',
    publisher: 'Repos Production',
    complexity: 3,
    artKey: 'wonders',
    palette: { bg: '#3b3f8c', accent: '#e0a94f', ink: '#181a33', soft: '#f2efe2' },
    youtube: {
      id: 'QVLUu7qkLWI',
      title: '7 Wonders (Second Edition) - How To Play',
      channel: 'Watch It Played',
    },
    ro: {
      name: '7 Wonders',
      aliases: ['Șapte Minuni', '7 Minuni', 'Seven Wonders', '7 Wonders board game'],
      tagline:
        'Construiește un oraș-antichitate, ridică o minune și echilibrează știința, armata și comerțul în trei epoci.',
      description:
        '7 Wonders este jocul de draft de cărți în care fiecare jucător conduce o civilizație antică și își dezvoltă orașul de-a lungul a trei Epoci. În fiecare tură alegi o carte din mână, o joci ca clădire, o folosești pentru a ridica o etapă a minunii tale sau o vinzi pentru monede, apoi pasezi restul mâinii vecinului. Armatele se confruntă cu vecinii la finalul fiecărei Epoci, iar știința, clădirile civile, breaslele și minunile aduc puncte de victorie la finalul jocului.',
      complexityLabel: 'Mediu',
      categories: ['Strategie', 'Draft de cărți', 'Civilizații', 'Familie', 'Gestionarea resurselor'],
      components: [
        '7 table de minuni pe două fețe (Zi și Noapte), fiecare cu un simbol de resursă inițială și etape de construcție',
        '148 de cărți de Epocă: 49 pentru Epoca I, 49 pentru Epoca a II-a și 50 pentru Epoca a III-a',
        '78 de monede (54 de valoare 1 și 24 de valoare 3) și 48 de jetoane de conflict militar (24 de înfrângeri -1 și câte 8 victorii +1, +3 și +5)',
        'Blocul de scor, fișele cu descrierea efectelor, lista cărților și lanțurilor și regulamentul',
      ],
      setup: [
        'Separă cărțile în trei pachete de Epocă și păstrează doar cărțile cu numărul minim de jucători mai mic sau egal cu numărul de jucători.',
        'Pentru Epoca a III-a, scoate cărțile violet (breasle), trage aleatoriu numărul de jucători plus 2 astfel de cărți și adaugă-le la pachetul Epocii a III-a; restul se scot din joc.',
        'Amestecă fiecare pachet de Epocă și pune-le cu fața în jos. Fiecare jucător trage aleatoriu o tablă de minune, alege fața Zi sau Noapte și primește 3 monede.',
        'Pune jetoanele de conflict militar și monedele rămase în rezervă; la începutul fiecărei Epoci se împart câte 7 cărți fiecărui jucător.',
      ],
      turns: [
        {
          title: '1. Alege o carte din mână',
          text: 'La începutul fiecărei Epoci primești 7 cărți. În fiecare dintre cele 6 ture ale Epocii alegi simultan o carte din mână și o plasezi cu fața în jos în fața ta; ceilalți jucători fac același lucru.',
        },
        {
          title: '2. Joacă sau vinde cartea',
          text: 'Când toți au ales, dezvăluiți cărțile și fiecare jucător face una dintre acțiuni: construiește clădirea plătind costul, folosește cartea pentru a ridica următoarea etapă a minunii plătind costul minunii sau aruncă cartea pentru a lua 3 monede. Nu poți construi niciodată două clădiri cu același nume.',
        },
        {
          title: '3. Pasează mâna',
          text: 'După ce toți au acționat, pasezi cărțile rămase vecinului din stânga în Epocile I și III, respectiv vecinului din dreapta în Epoca a II-a. La a șasea și ultima tură a Epocii primești 2 cărți, joci una și arunci cealaltă fără a primi monede.',
        },
        {
          title: '4. Rezolvă conflictele militare',
          text: 'La finalul fiecărei Epoci compară puterea militară cu cei doi vecini ai tăi. Dacă ești mai puternic decât un vecin, iei jetonul de victorie al Epocii (+1 în Epoca I, +3 în Epoca a II-a, +5 în Epoca a III-a); dacă ești mai slab, iei un jeton de înfrângere de -1; la egalitate nu iei nimic.',
        },
        {
          title: '5. Treci la Epoca următoare',
          text: 'După conflictele Epocii a III-a jocul se încheie și se calculează punctajul final. Între Epoci, cărțile rămase se scot din joc, se amestecă pachetul Epocii următoare și se împart din nou câte 7 cărți fiecărui jucător.',
        },
      ],
      rules: [
        {
          title: 'Producția și comerțul cu resurse',
          text: 'Fiecare simbol de resursă din orașul tău produce 1 resursă pe tură și poate fi folosit la fiecare tură, în fiecare Epocă; resursele nu se consumă permanent. Poți cumpăra resurse de la cei doi vecini cu 2 monede bucata, dar nu din clădirile galbene sau de pe etapele minunilor și nici din clădirile construite de vecin în aceeași tură.',
        },
        {
          title: 'Lanțuri și costuri',
          text: 'Unele cărți au cost zero, altele costă monede sau resurse. Din Epoca a II-a, simbolurile de lanț de pe unele cărți permit construirea gratuită a unei clădiri dacă ai deja clădirea cu simbolul corespunzător din Epoca anterioară. Oricum poți plăti costul normal dacă nu ai lanțul.',
        },
        {
          title: 'Știința',
          text: 'Clădirile verzi oferă simboluri științifice din trei domenii. La final, fiecare set de simboluri identice valorează din ce în ce mai mult (1, 4, 9, 16 puncte pentru 1-4 simboluri identice), iar fiecare set complet de trei simboluri diferite aduce 7 puncte.',
        },
        {
          title: 'Militarul',
          text: 'Puterea militară se compară doar cu cei doi vecini ai tăi, nu cu toți jucătorii. Jetoanele de victorie valorează 1 punct în Epoca I, 3 puncte în Epoca a II-a și 5 puncte în Epoca a III-a, iar fiecare jeton de înfrângere scade 1 punct. La egalitate nu se acordă jetoane.',
        },
        {
          title: 'Minuni și tezaur',
          text: 'Etapele minunii se ridică de la stânga la dreapta, în orice moment al jocului, folosind orice carte din mână pusă cu fața în jos sub tablă; construirea minunii este opțională. Monedele rămase valorează 1 punct pentru fiecare set complet de 3 monede.',
        },
      ],
      scoring: [
        'Clădiri albastre: punctele tipărite; clădiri galbene: puncte și monede conform efectului; clădiri violet: puncte în funcție de condiție.',
        'Știință: 1, 4, 9, 16 puncte pentru 1-4 simboluri identice, plus 7 puncte pentru fiecare set complet de trei simboluri diferite.',
        'Militar: jetoanele de victorie din Epocile I, II și III valorează 1, 3, respectiv 5 puncte; fiecare jeton de înfrângere scade 1 punct.',
        'Minuni: punctele etapelor construite; tezaur: 1 punct pentru fiecare set de 3 monede.',
        'La egalitate câștigă jucătorul cu mai multe monede; dacă egalitatea rămâne, jucătorii împart victoria.',
      ],
      tips: [
        'Alege o minune ale cărei etape se potrivesc cu resursele tale inițiale și cu planul de clădiri: o etapă de minune poate aduce puncte sau un efect puternic.',
        'Urmărește ce resurse au vecinii: comerțul cu ei este mai ieftin decât să construiești singur toate tipurile de resurse, dar vecinii pot refuza indirect prin prețul de 2 monede.',
        'Nu neglija știința: combinația dintre simboluri identice și seturi de trei diferite poate aduce zeci de puncte la final.',
        'Militarul se calculează doar față de cei doi vecini: o armată moderată care îi depășește pe amândoi în fiecare Epocă poate fi mai eficientă decât una uriașă.',
        'La ultima tură a Epocii, când primești 2 cărți și trebuie să arunci una, alege cu grijă ce carte abandonezi și ce efect lași să ajungă la vecinul care passează.',
      ],
      mistakes: [
        'Să crezi că resursele produse se consumă: fiecare simbol de resursă poate fi folosit la fiecare tură, în fiecare Epocă.',
        'Să încerci să cumperi resurse de la jucători care nu îți sunt vecini sau resurse produse de clădiri galbene și etape de minune.',
        'Să uiți că la a șasea și ultima tură a Epocii primești 2 cărți, joci una și arunci cealaltă fără a primi monede.',
        'Să calculezi știința doar ca seturi sau doar ca simboluri identice: se adună ambele componente.',
        'Să crezi că poți construi două clădiri cu același nume sau că poți ridica etapele minunii în altă ordine decât de la stânga la dreapta.',
      ],
      variants: [
        'Extensia Leaders adaugă o etapă de draft pentru lideri și noi cărți; Cities introduce datorii, diplomație și clădiri negre.',
        'Armada adaugă explorarea navală și porturi, iar Babel oferă module cu turnuri și proiecte comune.',
        'Se pot folosi fețele Zi sau Noapte ale tablelor de minuni, amestecate sau alese liber; pentru primele partide este recomandată fața Zi.',
        '7 Wonders Duel este un joc separat pentru 2 jucători, cu reguli proprii.',
      ],
      note: 'Ediția a doua (Second Edition, 2020) păstrează mecanica de bază și aduce grafică actualizată. Jocul de bază este pentru 3-7 jucători.',
    },
    en: {
      name: '7 Wonders',
      aliases: ['Seven Wonders', '7 Wonders board game', 'Seven Wonders board game'],
      tagline:
        'Build an ancient city, raise a wonder, and balance science, military, and trade across three Ages.',
      description:
        '7 Wonders is a card-drafting game in which each player leads an ancient civilization and develops a city across three Ages. On each turn you choose a card from your hand, play it as a building, use it to construct a stage of your wonder, or sell it for coins, then pass the rest of your hand to a neighbor. Armies clash with neighbors at the end of every Age, while science, civic buildings, guilds, and wonders score victory points at the end of the game.',
      complexityLabel: 'Medium',
      categories: ['Strategy', 'Card Drafting', 'Ancient Civilizations', 'Family', 'Resource Management'],
      components: [
        '7 double-sided wonder boards (Day and Night sides), each with a starting resource symbol and construction stages',
        '148 Age cards: 49 for Age I, 49 for Age II, and 50 for Age III',
        '78 coins (54 worth 1 and 24 worth 3) and 48 military conflict tokens (24 defeats at -1 and 8 each of +1, +3, and +5 victories)',
        'The score pad, effect reference sheets, card and chain list, and rulebook',
      ],
      setup: [
        'Separate the cards into three Age decks and keep only cards whose minimum player count is less than or equal to the number of players.',
        'For Age III, remove the purple guild cards, randomly draw a number of them equal to the number of players plus 2, and add them to the Age III deck; return the rest to the box.',
        'Shuffle each Age deck and place it face down. Each player randomly takes a wonder board, chooses the Day or Night side, and takes 3 coins.',
        'Place the military conflict tokens and remaining coins in the reserve; at the start of each Age, deal 7 cards to each player.',
      ],
      turns: [
        {
          title: '1. Choose a card from your hand',
          text: 'You start each Age with 7 cards. During each of the 6 turns of an Age, simultaneously choose one card from your hand and place it face down in front of you; the other players do the same.',
        },
        {
          title: '2. Play or sell the card',
          text: 'Once everyone has chosen, reveal the cards and each player takes one action: construct the building by paying its cost, use the card to build the next stage of your wonder by paying the wonder cost, or discard it to take 3 coins. You can never construct two buildings with the same name.',
        },
        {
          title: '3. Pass your hand',
          text: 'After everyone has acted, pass the remaining cards to the neighbor on your left in Ages I and III, or on your right in Age II. On the sixth and final turn of an Age you receive 2 cards, play one, and discard the other without taking coins.',
        },
        {
          title: '4. Resolve military conflicts',
          text: 'At the end of each Age compare your military strength with both neighbors. If you are stronger than a neighbor, take that Age victory token (+1 in Age I, +3 in Age II, +5 in Age III); if weaker, take a -1 defeat token; if equal, take nothing.',
        },
        {
          title: '5. Move to the next Age',
          text: 'After the Age III conflicts the game ends and final scoring begins. Between Ages, discard any remaining cards, shuffle the next Age deck, and deal 7 cards to each player again.',
        },
      ],
      rules: [
        {
          title: 'Resource production and trade',
          text: 'Each resource symbol in your city produces 1 resource per turn and can be used every turn of every Age; resources are never permanently consumed. You may buy resources from either neighbor for 2 coins each, but not from yellow cards, wonder stages, or buildings a neighbor constructed on the same turn.',
        },
        {
          title: 'Chains and costs',
          text: 'Some cards cost nothing, while others cost coins or resources. From Age II onward, chain symbols let you construct a building for free if you already have the matching chain symbol from an earlier card. You can always pay the normal cost instead if you lack the chain.',
        },
        {
          title: 'Science',
          text: 'Green cards provide scientific symbols in three fields. At the end, identical symbols score increasingly more (1, 4, 9, 16 points for 1-4 matching symbols), and each complete set of three different symbols is worth 7 points.',
        },
        {
          title: 'Military',
          text: 'Military strength is compared only with your two neighbors, not with every player. Victory tokens are worth 1 point in Age I, 3 in Age II, and 5 in Age III, while each defeat token costs 1 point. Ties award nothing.',
        },
        {
          title: 'Wonders and treasure',
          text: 'Wonder stages are built from left to right at any time during the game, using any card from your hand placed face down under the board; building your wonder is optional. Coins left at the end are worth 1 point for each complete set of 3.',
        },
      ],
      scoring: [
        'Blue cards: printed victory points; yellow cards: points and coins according to their effects; purple cards: points based on their conditions.',
        'Science: 1, 4, 9, 16 points for 1-4 identical symbols, plus 7 points for each complete set of three different symbols.',
        'Military: victory tokens from Ages I, II, and III are worth 1, 3, and 5 points; each defeat token costs 1 point.',
        'Wonders: points from constructed stages; treasure: 1 point for each complete set of 3 coins.',
        'Ties go to the player with the most coins; if still tied, the tied players share the victory.',
      ],
      tips: [
        'Choose a wonder whose stages fit your starting resource and building plan: a wonder stage can provide points or a powerful effect.',
        'Watch what resources your neighbors produce: trading with them is cheaper than producing every resource yourself, though each purchase costs 2 coins.',
        'Do not neglect science: combining matching symbols with sets of three different symbols can yield dozens of points at the end.',
        'Military is scored only against your two neighbors: a modest army that beats both of them in every Age can be more efficient than a huge one.',
        'On the last turn of an Age, when you receive 2 cards and must discard one, think carefully about which card to abandon and what effect you leave to the neighbor you pass to.',
      ],
      mistakes: [
        'Thinking produced resources are consumed: each resource symbol can be used on every turn of every Age.',
        'Trying to buy resources from non-neighbor players or resources produced by yellow cards and wonder stages.',
        'Forgetting that on the sixth and final turn of an Age you receive 2 cards, play one, and discard the other without taking coins.',
        'Scoring science only as sets or only as matching symbols: both components are added together.',
        'Assuming you can build two buildings with the same name or construct wonder stages out of left-to-right order.',
      ],
      variants: [
        'The Leaders expansion adds a leader draft and new cards; Cities introduces debt, diplomacy, and black cards.',
        'Armada adds naval exploration and ports, while Babel offers modules with towers and shared projects.',
        'You can use the Day or Night sides of the wonder boards, either mixed or freely chosen; the Day side is recommended for early games.',
        '7 Wonders Duel is a separate two-player game with its own rules.',
      ],
      note: 'The Second Edition (2020) keeps the core gameplay and features updated art. The base game plays with 3-7 players.',
    },
  },
];
