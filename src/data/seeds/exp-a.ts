import type { NewGameSeed } from '../game-seed';

export const EXP_A_SEEDS: NewGameSeed[] = [
  {
    slug: 'wingspan-european',
    players: { min: 1, max: 5 },
    playTime: { min: 40, max: 70 },
    age: 10,
    year: 2019,
    designer: 'Elizabeth Hargrave',
    publisher: 'Stonemaier Games',
    complexity: 3,
    artKey: 'birds',
    palette: { bg: '#6f9f8a', accent: '#d9a441', ink: '#1b2f28', soft: '#eef6f1' },
    youtube: {
      id: '_4RgWn4pxZU',
      title: 'How To Play - Wingspan: European Expansion',
      channel: 'Watch It Played',
    },
    ro: {
      name: 'Wingspan: European Expansion',
      aliases: [
        'wingspan europe',
        'wingspan european',
        'wingspan expansiunea europeană',
        'wingspan expansiunea europeana',
        'extensia europeană wingspan',
        'wingspan europa',
        'wingspan european expansion',
        'wingspan europe expansion',
        'wingspan europeean',
      ],
      tagline: '81 de păsări europene noi, puteri teal de sfârșit de rundă și păsări care ocupă două spații.',
      description:
        'Prima extensie pentru Wingspan aduce 81 de păsări din Europa care se amestecă direct în teancul de bază. Noua mecanica principală o reprezintă cele 20 de păsări cu puteri teal, care se activează la sfârșitul fiecărei runde înainte de punctarea obiectivului, plus păsările „sideways” care acoperă două spații și costurile alternative ale păsărilor de vânătoare și pescuit. Extensia adaugă și obiective, cărți bonus, ouă violet, hrană, o tavă personalizată și componente pentru Automa.',
      complexityLabel: 'Mediu',
      categories: ['Motor building', 'Colecție', 'Extensie', 'Strategie'],
      components: [
        '81 de cărți cu păsări europene (toate noi și unice)',
        '5 cărți bonus și 5 plăci de obiectiv de sfârșit de rundă',
        '15 ouă violet și 38 de jetoane de hrană',
        '4 cărți Automa (2 dintre ele sunt cărți bonus) și 1 piesă de referință pentru sfârșitul rundei',
        '1 carnețel de scor (multijucător pe o parte, solo pe cealaltă)',
        '1 tavă personalizată pentru cărți, cu capac, și regulament',
      ],
      setup: [
        'Amestecă cele 81 de cărți de păsări în teancul de păsări al jocului de bază și amestecă cele 5 cărți bonus în teancul de bonusuri.',
        'Amestecă cele 5 plăci de obiectiv noi cu plăcile de obiectiv din jocul de bază, apoi alege 4 plăci pentru rundele jocului, conform regulilor de bază.',
        'Adaugă cele 15 ouă violet și cele 38 de jetoane de hrană în rezervele generale. Așază piesa de referință pentru sfârșitul rundei lângă tabla de obiective; este recomandată partea verde a tablei.',
        'Fiecare jucător primește planșeta, cuburile, hrana de start și cărțile de start conform jocului de bază; nu se folosesc planșete noi în această extensie.',
        'Pentru solo, adaugă cele 4 cărți Automa la pachetul Automa și folosește partea solo a carnețelului de scor. Alege primul jucător și parcurge 4 runde.',
      ],
      turns: [
        {
          title: '1. Joacă o pasăre',
          text: 'Alegi acțiunea de bază „Joacă o pasăre”, plătești costul și ouăle cerute de coloană și așezi pasărea în habitatul potrivit. Unele păsări au cost marcat cu asterisc și oferă un cost alternativ, de exemplu hrană plătită cu cărți din mână sau așezarea păsării peste o altă pasăre.',
        },
        {
          title: '2. Ia hrană (pădure)',
          text: 'Pui un cub pe prima poziție liberă din rândul pădurii, iei zarurile indicate din hrănitor, aruncă din nou zarurile rămase și activezi apoi, opțional, abilitățile maro din pădure, de la dreapta la stânga.',
        },
        {
          title: '3. Ouă (câmpie)',
          text: 'Pui un cub pe rândul câmpiei, iei numărul indicat de ouă, le distribui respectând capacitatea păsărilor și activezi abilitățile maro din câmpie, de la dreapta la stânga.',
        },
        {
          title: '4. Trage cărți (mlaștină)',
          text: 'Pui un cub pe rândul mlaștinii, tragi numărul indicat de cărți din tavă sau din teanc, completezi tava și activezi abilitățile maro din mlaștină.',
        },
        {
          title: '5. Sfârșitul rundei',
          text: 'Când toți jucătorii termină runda, se activează mai întâi puterile teal ale păsărilor, apoi se punctează obiectivul rundei, se scot cuburile, se schimbă cărțile din tavă și trece markerul de primul jucător. Cuburile rămân pe rânduri până la punctarea obiectivului, deoarece unele puteri și obiective le numără.',
        },
      ],
      rules: [
        {
          title: 'Puteri de sfârșit de rundă (teal)',
          text: 'Puterile teal se rezolvă după ce toți jucătorii și-au terminat turele din rundă, dar înainte de punctarea obiectivului. Se rezolvă în ordine de la primul jucător al rundei, iar dacă ai mai multe păsări teal alegi ordinea. Aceste puteri nu declanșează abilitățile roz „o dată între ture”.',
        },
        {
          title: 'Păsări sideways',
          text: 'Long-tailed Tit, European Roller, Common Blackbird și Grey Heron se așază lateral și acoperă două spații din același habitat, plătind costul mai mic de ouă. Contează ca o singură pasăre pentru obiectivele care numără păsări, dar ca două spații ocupate pentru obiectivele cu coloane completate. Următoarea pasăre din habitat se așază la dreapta lor.',
        },
        {
          title: 'Costuri alternative și păsări de vânătoare',
          text: 'Păsările cu asterisc în cost au o abilitate specială de plată: pot fi jucate peste o altă pasăre de-a ta (pasărea acoperită devine carte împăturită sub ea) sau pot folosi cărți din mână ca parte a costului. Cărțile deja împăturite sub pasărea acoperită rămân acolo, iar ouăle de pe ea se aruncă.',
        },
        {
          title: 'Interacțiune și resurse excedentare',
          text: 'Extensia introduce puteri care iau hrană sau cărți de la adversari, precum și păsări care profită de cărțile sau hrana în exces. Când o putere cere un anumit tip de hrană, respectă textul cardului; jucătorul păgubit primește compensația indicată de abilitate.',
        },
        {
          title: 'Obiective și bonusuri noi',
          text: 'Cele 5 plăci de obiectiv noi și cele 5 cărți bonus se combina cu cele de bază. Obiectivele pot număra hrană în rezervă, cărți în mână, păsări fără ouă, coloane completate, păsări cu cărți împăturite sau costul total de hrană al păsărilor jucate.',
        },
      ],
      scoring: [
        'Punctele de pe păsări, cărțile bonus, obiectivele de rundă și câte 1 punct pentru fiecare ou, hrană stocată pe păsări și carte împăturită.',
        'Obiectivele noi se punctează după rezolvarea puterilor teal, care pot schimba numărul de păsări, ouă sau cărți numărate.',
        'Păsările sideways contează ca o singură pasăre pentru obiectivele de tip „cele mai multe păsări”, dar acoperă două spații pentru coloanele completate.',
        'La egalitate după punctajul final câștigă jucătorul cu cele mai multe jetoane de hrană nefolosite; dacă egalitatea persistă, victoria se împarte.',
      ],
      tips: [
        'Joacă păsările teal devreme: fiecare rundă în care rămân pe planșetă este o activare suplimentară, iar unele pot decide obiectivul imediat înainte de punctare.',
        'Urmărește obiectivul rundei când alegi ce păstrezi: uneori merită să păstrezi cărți în mână sau hrană în rezervă până la sfârșitul rundei.',
        'Păsările sideways umplu rapid coloanele și deblochează acțiuni mai bune, dar te costă un spațiu de pasăre; folosește-le când vânezi obiective de coloane sau cuiburi.',
        'Costurile alternative cu cărți din mână sunt o modalitate eficientă de a juca păsări scumpe fără să risipești hrana necesară altor păsări.',
        'Nu scoate cuburile din rânduri înainte de sfârșitul rundei: ele sunt necesare pentru unele puteri teal și obiective noi.',
      ],
      mistakes: [
        'Să punctezi obiectivul rundei înainte de a rezolva puterile teal; ordinea corectă este puteri teal, apoi punctajul obiectivului.',
        'Să declanșezi puterile teal în timpul turei altui jucător sau să le activezi abilitățile roz „o dată între ture”.',
        'Să numeri o pasăre sideways drept două păsări sau să o așezi acoperind un singur spațiu.',
        'Să uiți că poți alege ordinea propriilor puteri teal și că acestea se rezolvă în ordinea jucătorilor începând cu primul jucător al rundei.',
        'Să arunci cărțile împăturite sub pasărea acoperită atunci când joci o pasăre peste ea; rămân împăturite și valorează puncte.',
      ],
      variants: [
        'Poate fi combinată cu păsările și cărțile bonus din jocul de bază și din celelalte expansiuni Wingspan, conform instrucțiunilor de amestecare.',
        'Modul solo Automa: adaugă cele 4 cărți Automa la pachetul solo și folosește partea solo a carnețelului de scor.',
        'Partea verde a tablei de obiective este recomandată pentru jocul competitiv cu extensia; partea albastră oferă o variantă mai relaxată de punctare.',
      ],
      note:
        'Necesită jocul de bază Wingspan; nu este o extensie independentă. Se joacă cu 1–5 jucători și adaugă păsări, bonusuri, obiective, hrană, ouă, tavă și componente Automa în jocul de bază.',
    },
    en: {
      name: 'Wingspan: European Expansion',
      aliases: [
        'wingspan europe',
        'wingspan european',
        'wingspan european expansion',
        'wingspan europe expansion',
        'wingspan europa',
        'wingspan european birds',
        'european wingspan',
        'wingspan europeean',
      ],
      tagline: '81 new European birds, teal round-end powers, and birds that cover two habitat spaces.',
      description:
        'The first expansion for Wingspan adds 81 unique birds from Europe that shuffle directly into the base bird deck. Its headline mechanism is a set of 20 birds with teal round-end powers, resolved at the end of each round before the round-end goal is scored, alongside sideways birds that cover two spaces and alternative costs for hunting and fishing birds. The expansion also adds new goal tiles, bonus cards, purple eggs, food, a custom card tray, and Automa components.',
      complexityLabel: 'Medium',
      categories: ['Engine building', 'Collection', 'Expansion', 'Strategy'],
      components: [
        '81 European bird cards (all new and unique)',
        '5 bonus cards and 5 round-end goal tiles',
        '15 purple egg miniatures and 38 food tokens',
        '4 Automa cards (2 of which are bonus cards) and 1 end-of-round reference tile',
        '1 scorepad (multiplayer on one side, solo on the other)',
        '1 custom card tray with lid and 1 rulebook',
      ],
      setup: [
        'Shuffle the 81 expansion bird cards into the base game bird deck, and shuffle the 5 new bonus cards into the bonus deck.',
        'Mix the 5 new goal tiles with the base game goal tiles, then select 4 goal tiles for the game as usual.',
        'Add the 15 purple eggs and 38 food tokens to the general supplies. Place the end-of-round reference tile near the goal board; the green side of the goal board is recommended.',
        'Each player takes their player mat, action cubes, starting food, and starting cards as in the base game; the expansion does not add new player mats.',
        'For solo play, add the 4 Automa cards to the Automa deck and use the solo side of the scorepad. Choose a first player and play 4 rounds.',
      ],
      turns: [
        {
          title: '1. Play a bird',
          text: 'Take the base game Play a Bird action, pay the bird food cost and the eggs required by its column, and place it in the matching habitat. Some birds have an asterisk cost with an alternative payment, such as paying with cards from hand or playing the bird on top of another bird you already have.',
        },
        {
          title: '2. Gain food (forest)',
          text: 'Place an action cube on the leftmost open forest space, take the indicated dice from the birdfeeder, reroll the remaining dice, then optionally resolve brown forest powers from right to left.',
        },
        {
          title: '3. Lay eggs (grassland)',
          text: 'Place an action cube on the grassland row, take the indicated eggs, distribute them within each bird egg limit, and resolve brown grassland powers from right to left.',
        },
        {
          title: '4. Draw bird cards (wetland)',
          text: 'Place an action cube on the wetland row, draw the indicated number of bird cards from the tray or deck, refill the tray, and resolve brown wetland powers.',
        },
        {
          title: '5. End of round',
          text: 'When every player has finished the round, resolve teal bird powers first, then score the round-end goal, remove action cubes, discard and refill the bird tray, and pass the first-player token. Action cubes stay in their rows until goal scoring because some new powers and goals count them.',
        },
      ],
      rules: [
        {
          title: 'Round-end (teal) powers',
          text: 'Teal powers resolve after all players have completed their turns in the round, but before the round-end goal is scored. Resolve them in player order starting with that round first player; if you have several teal birds, choose their order. Teal powers do not trigger pink once-between-turns powers.',
        },
        {
          title: 'Sideways birds',
          text: 'Long-tailed Tit, European Roller, Common Blackbird, and Grey Heron are placed sideways and cover two spaces in one habitat while paying the lower egg cost. They count as 1 bird for goals that count birds, but as 2 filled spaces for completed-column goals. The next bird played in that habitat goes to their right.',
        },
        {
          title: 'Alternative costs and hunting birds',
          text: 'Birds with an asterisk in their cost have a special payment option: they may be played on top of another bird of yours (the covered bird becomes a tucked card) or use cards from hand as part of their cost. Cards already tucked under the covered bird stay tucked, while eggs on the covered bird are discarded.',
        },
        {
          title: 'Interaction and surplus resources',
          text: 'The expansion introduces powers that take food or cards from opponents, as well as birds that benefit from excess cards or food. When a power asks for a specific food type, follow the card text; the player who lost a resource receives the compensation specified by the ability.',
        },
        {
          title: 'New goals and bonuses',
          text: 'The 5 new goal tiles and 5 new bonus cards mix with the base game ones. New goals include food in supply, cards in hand, birds with no eggs, completed columns, birds with tucked cards, and the total food cost of played birds.',
        },
      ],
      scoring: [
        'Victory points on birds, bonus cards, round-end goals, plus 1 point for each egg, cached food token, and tucked card.',
        'New round-end goals are scored after teal powers resolve, since those powers can change the birds, eggs, or cards counted.',
        'A sideways bird counts as 1 bird for bird-count goals but fills 2 spaces for the completed-columns goal.',
        'If tied after final scoring, the player with the most unused food tokens wins; if still tied, the victory is shared.',
      ],
      tips: [
        'Play teal birds early: each round they remain on your mat is another activation, and some can swing the round-end goal just before it is scored.',
        'Watch the current round goal when deciding what to keep; sometimes holding cards in hand or food in supply until round end is worth points.',
        'Sideways birds fill columns quickly and unlock stronger actions, but they consume an extra habitat space; use them when chasing column or nest goals.',
        'Alternative costs paid with cards from hand are an efficient way to play expensive birds without draining food needed for other birds.',
        'Do not clear action cubes before the round ends: some teal powers and new goals count where the cubes are sitting.',
      ],
      mistakes: [
        'Scoring the round-end goal before resolving teal powers; the correct order is teal powers, then goal scoring.',
        'Resolving teal powers during another player turn or treating them as pink once-between-turns abilities.',
        'Counting a sideways bird as 2 birds or placing it so that it covers only one space.',
        'Forgetting that you choose the order of your own teal powers and that players resolve theirs in player order starting with the round first player.',
        'Discarding the cards tucked under a covered bird when you play a new bird on top of it; they stay tucked and still score.',
      ],
      variants: [
        'Shuffle these birds and bonus cards with the base game and any other Wingspan expansions according to the mixing rules.',
        'Solo Automa mode: add the 4 Automa cards to the solo deck and use the solo side of the scorepad.',
        'The green side of the goal board is recommended for competitive play with the expansion; the blue side offers a more relaxed scoring experience.',
      ],
      note:
        'Requires the Wingspan base game; this is not a standalone expansion. It plays 1–5 players and adds birds, bonus cards, goal tiles, food, eggs, a card tray, and Automa components to the base game.',
    },
  },
  {
    slug: 'wingspan-oceania',
    players: { min: 1, max: 5 },
    playTime: { min: 40, max: 70 },
    age: 10,
    year: 2020,
    designer: 'Elizabeth Hargrave',
    publisher: 'Stonemaier Games',
    complexity: 3,
    artKey: 'birds',
    palette: { bg: '#2f8f9d', accent: '#f4c95d', ink: '#0f2a30', soft: '#e8f6f8' },
    youtube: {
      id: 'wWx7bLkGlnY',
      title: 'How To Play - Wingspan: Oceania Expansion',
      channel: 'Watch It Played',
    },
    ro: {
      name: 'Wingspan: Oceania Expansion',
      aliases: [
        'wingspan oceania',
        'wingspan oceanica',
        'wingspan australia',
        'expansiunea oceania wingspan',
        'extensia oceania',
        'wingspan oceania expansion',
        'wingspan nouvelle zelande',
        'wingspan noua zeelanda',
      ],
      tagline: '95 de păsări din Oceania, nectar ca hrană sălbatică și planșete noi cu acțiunea Reset.',
      description:
        'A doua extensie Wingspan explorează păsările din Australia, Noua Zeelandă și Pacific. Ea introduce nectarul, o hrană sălbatică ce poate înlocui orice hrană când plătești o pasăre, o abilitate „orice hrană” sau o îmbunătățire de pe planșetă. Nectarul cheltuit rămâne pe planșeta ta și la finalul jocului aduce 5 puncte pentru locul 1 și 2 puncte pentru locul 2 în fiecare habitat, în timp ce nectarul nefolosit se întoarce în rezervă la sfârșitul fiecărei runde. Extensia aduce și planșete redesenate, zaruri noi, puteri de sfârșit de joc și un mod cooperativ împotriva Automarazzi.',
      complexityLabel: 'Mediu',
      categories: ['Motor building', 'Colecție', 'Extensie', 'Strategie'],
      components: [
        '95 de cărți cu păsări din Oceania (toate noi și unice)',
        '5 cărți bonus și 4 plăci de obiectiv de sfârșit de rundă',
        '15 ouă galbene și 69 de jetoane de nectar',
        '5 zaruri noi de hrană și 5 planșete noi de jucător',
        '1 piesă de referință și 1 carnețel de scor',
        '1 regulament de bază cu anexă, 1 regulament Automa și 7 cărți Automa',
      ],
      setup: [
        'Amestecă cele 95 de cărți de păsări în teancul de păsări al jocului de bază și amestecă cele 5 cărți bonus și cele 4 plăci de obiectiv cu cele de bază.',
        'Înlocuiește toate cele 5 zaruri de hrană și toate planșetele jucătorilor cu cele din Oceania. Adaugă nectarul și ouăle galbene în rezerve.',
        'Fiecare jucător alege cărțile și hrana de start ca de obicei, folosind doar cele 5 tipuri standard de hrană (fără nectar); apoi fiecare primește câte 1 jeton de nectar.',
        'Așază piesa de referință lângă tabla de obiective. Pe noile planșete, coloanele 2 și 4 din pădure și mlaștină includ opțiuni de resetare, iar fiecare habitat are spațiu pentru nectarul cheltuit.',
        'Completează configurarea ca în jocul de bază: hrănitor, tavă cu 3 păsări, marker de primul jucător și 4 runde. Pentru solo sau co-op, folosește regulile Automa din extensie.',
      ],
      turns: [
        {
          title: '1. Joacă o pasăre',
          text: 'Plătește costul păsării; poți folosi nectar ca hrană sălbatică pentru orice simbol de hrană. Nectarul cheltuit pentru pasăre se pune pe spațiul de nectar cheltuit al habitatului respectiv, nu înapoi în rezervă. Unele păsări cer nectar în mod explicit în cost.',
        },
        {
          title: '2. Ia hrană (pădure)',
          text: 'Pui un cub pe rândul pădurii; în coloanele 2 și 4 poți arunca 1 hrană pentru a reseta hrănitorul înainte de a lua zarurile. Ia zarurile indicate, aruncă din nou zarurile rămase și activează puterile maro. Dacă folosești nectar pentru o îmbunătățire, pune-l pe spațiul de nectar al pădurii.',
        },
        {
          title: '3. Ouă (câmpie)',
          text: 'Pui un cub pe rândul câmpiei și iei numărul indicat de ouă, respectând limita fiecărei păsări. Noile planșete oferă un progres mai puternic pe coloane, iar unele îmbunătățiri pot fi plătite cu nectar, care se înregistrează în câmpie.',
        },
        {
          title: '4. Trage cărți (mlaștină)',
          text: 'Pui un cub pe rândul mlaștinii; în coloanele 2 și 4 poți arunca 1 hrană pentru a reseta tava de păsări înainte de a trage. Trage cărțile indicate, completează tava și activează puterile maro din mlaștină.',
        },
        {
          title: '5. Sfârșitul rundei',
          text: 'La sfârșitul rundei se rezolvă mai întâi eventuele puteri teal din extensia europeană, apoi se aruncă tot nectarul nefolosit din rezerva personală, se punctează obiectivul, se scot cuburile, se reîmprospătează tava și trece primul jucător. După runda 4 se activează puterile galbene de sfârșit de joc înainte de punctajul final.',
        },
      ],
      rules: [
        {
          title: 'Nectarul este hrană sălbatică',
          text: 'Poți folosi nectar pentru orice cost de hrană al unei păsări, pentru abilitățile care cer „orice hrană” și pentru îmbunătățirile de pe planșetă. Nu poate înlocui o hrană specifică cerută de o abilitate și nu poate fi luat în locul hranei atunci când o abilitate cere exact un anumit tip.',
        },
        {
          title: 'Nectar cheltuit și nectar nefolosit',
          text: 'Nectarul cheltuit se păstrează pe planșetă până la finalul jocului și contează pentru majoritatea din habitatul respectiv. Nectarul care rămâne în rezerva ta personală la sfârșitul rundei se întoarce în rezervă și nu se reportează.',
        },
        {
          title: 'Acțiunea Reset și planșetele noi',
          text: 'În pădure, poți arunca 1 hrană pentru a reseta hrănitorul înainte de a lua zarurile; în mlaștină, poți arunca 1 hrană pentru a reseta tava înainte de a trage cărți. Noile planșete au beneficii de acțiune îmbunătățite, de la 1 la 4, și spații pentru nectarul cheltuit.',
        },
        {
          title: 'Puteri de sfârșit de joc (galbene)',
          text: 'Păsările cu abilități galbene se activează o singură dată la finalul jocului, după toate etapele de sfârșit de rundă ale rundei 4. Dacă ai mai multe, alegi ordinea; aceste puteri nu declanșează abilitățile roz.',
        },
        {
          title: 'Păsări și obiective noi',
          text: 'Extensia include păsări care nu pot zbura și care sunt considerate sălbatice pentru orice condiție de anvergură, precum și obiective noi de rundă și cărți bonus dedicate. Când folosești nectarul pentru o abilitate de pasăre sau o îmbunătățire, urmează regulile specifice ale cardului și plasează nectarul în habitatul corect.',
        },
      ],
      scoring: [
        'Punctajul standard: păsări, bonusuri, obiective de rundă, ouă, hrană stocată pe păsări și cărți împăturite.',
        'La finalul jocului, în fiecare habitat separat, jucătorul cu cel mai mult nectar cheltuit primește 5 puncte, iar locul 2 primește 2 puncte; este nevoie de cel puțin 1 nectar pentru a te califica.',
        'La egalitate pentru un loc, jucătorii împart punctele locurilor ocupate și rotunjesc în jos; nectarul cheltuit rămâne pe planșetă până la punctaj.',
        'Puterile galbene de sfârșit de joc se rezolvă înainte de calculul final și pot schimba numărul de păsări, ouă sau resurse punctate.',
      ],
      tips: [
        'Cheltuie nectarul înainte de sfârșitul rundei: nectarul nefolosit se pierde, dar cel cheltuit poate aduce puncte mari la final.',
        'Nu trebuie să câștigi toate habitatele: locul 2 în fiecare habitat valorează 2 puncte și poate fi mai ieftin decât bătălia pentru primul loc.',
        'Folosește Reset în pădure sau mlaștină când hrănitorul ori tava sunt blocate; aruncarea unei hranei poate debloca o acțiune mult mai bună.',
        'Noile planșete sunt mai puternice pe coloanele avansate; planifică-ți cuburile astfel încât să ajungi repede la beneficiile mari și la upgrade-uri.',
        'Păsările cu puteri galbene pot schimba scorul final; joacă-le din timp și păstrează resursele care le activează.',
      ],
      mistakes: [
        'Să păstrezi nectarul nefolosit peste sfârșitul rundei; trebuie aruncat înapoi în rezervă.',
        'Să returnezi nectarul cheltuit în rezervă; el rămâne pe spațiul habitatului și se punctează la final.',
        'Să folosești nectarul ca înlocuitor pentru o hrană specifică cerută de o abilitate sau să îl iei în locul altei hranei.',
        'Să uiți să înlocuiești zarurile și planșetele de bază cu cele din Oceania sau să adaugi nectarul la start înainte de a alege hrana standard.',
        'Să punctezi nectarul la fiecare rundă sau să uiți că doar primul și al doilea loc din fiecare habitat primesc puncte.',
      ],
      variants: [
        'Poate fi combinată cu păsările și cărțile bonus din jocul de bază și din alte expansiuni; noile planșete pot fi folosite și fără celelalte elemente ale Oceaniei, dacă preferi.',
        'Modul solo Automa cu regulile și cele 7 cărți Automa incluse; există și varianta cooperativă Automarazzi, în care echipa lucrează împotriva unui adversar automat.',
        'Ordinea de sfârșit de rundă se combină cu expansiunea europeană: puteri teal, apoi aruncarea nectarului nefolosit, apoi obiectivul rundei.',
      ],
      note:
        'Necesită jocul de bază Wingspan; nu este o extensie independentă. Se joacă cu 1–5 jucători și include reguli solo/cooperativă Automa, dar și planșete și zaruri noi care pot fi folosite cu jocul de bază.',
    },
    en: {
      name: 'Wingspan: Oceania Expansion',
      aliases: [
        'wingspan oceania',
        'wingspan oceania expansion',
        'wingspan oceanica',
        'wingspan australia',
        'wingspan new zealand',
        'wingspan nouvelle zelande',
        'wingspan noua zeelanda',
        'oceania wingspan',
      ],
      tagline: '95 birds from Oceania, wild nectar food, and new player mats with Reset actions.',
      description:
        'The second Wingspan expansion explores the birds of Australia, New Zealand, and the Pacific. It introduces nectar, a wild food that can replace any food when paying for a bird, an any-food ability, or a player mat upgrade. Spent nectar remains on your mat and scores 5 points for first and 2 points for second in each habitat at game end, while unspent nectar returns to the supply at the end of every round. The expansion also adds redesigned player mats, new dice, game-end powers, and a cooperative Automarazzi mode.',
      complexityLabel: 'Medium',
      categories: ['Engine building', 'Collection', 'Expansion', 'Strategy'],
      components: [
        '95 Oceania bird cards (all new and unique)',
        '5 bonus cards and 4 round-end goal tiles',
        '15 yellow egg miniatures and 69 nectar tokens',
        '5 new food dice and 5 new player mats',
        '1 reference tile and 1 scorepad',
        '1 core rulebook with appendix, 1 Automa rulebook, and 7 Automa cards',
      ],
      setup: [
        'Shuffle the 95 bird cards into the base bird deck, and mix the 5 bonus cards and 4 goal tiles with the base game ones.',
        'Replace all 5 base food dice and all player mats with the Oceania versions. Add the nectar tokens and yellow eggs to the supplies.',
        'Each player selects starting cards and food as usual, using the 5 standard food types only (no nectar); then every player gains 1 nectar.',
        'Place the reference tile near the goal board. On the new mats, columns 2 and 4 in the forest and wetland rows include Reset options, and each habitat has space for spent nectar.',
        'Finish setup as in the base game: birdfeeder, 3-card bird tray, first-player token, and 4 rounds. For solo or co-op, use the Automa rules included in the expansion.',
      ],
      turns: [
        {
          title: '1. Play a bird',
          text: 'Pay the bird food cost; nectar can be used as wild food for any food symbol. Nectar spent on a bird goes onto the spent-nectar space of that habitat on your mat rather than back to the supply. Some birds explicitly require nectar in their cost.',
        },
        {
          title: '2. Gain food (forest)',
          text: 'Place an action cube on the forest row; in columns 2 and 4 you may discard 1 food to reset the birdfeeder before taking dice. Take the indicated dice, reroll the remaining dice, and resolve brown powers. If you spend nectar on an upgrade, place it on the forest spent-nectar space.',
        },
        {
          title: '3. Lay eggs (grassland)',
          text: 'Place an action cube on the grassland row and take the indicated eggs, respecting each bird egg limit. The new mats offer stronger column progression, and some upgrades may be paid with nectar, which is recorded in the grassland habitat.',
        },
        {
          title: '4. Draw bird cards (wetland)',
          text: 'Place an action cube on the wetland row; in columns 2 and 4 you may discard 1 food to reset the bird tray before drawing. Draw the indicated cards, refill the tray, and resolve brown wetland powers.',
        },
        {
          title: '5. End of round',
          text: 'At round end, first resolve any teal powers from the European Expansion, then discard all unspent nectar from personal supplies, score the goal, remove cubes, refill the tray, and pass the first-player token. After round 4, resolve yellow game-end powers before final scoring.',
        },
      ],
      rules: [
        {
          title: 'Nectar is wild food',
          text: 'Nectar can pay any bird food cost, any-food bird ability, and player mat upgrade. It cannot replace a specific food required by an ability, and it cannot be taken instead of food when an effect asks for an exact food type.',
        },
        {
          title: 'Spent nectar versus unspent nectar',
          text: 'Spent nectar stays on your mat until the end of the game and counts toward habitat majorities. Nectar remaining in your personal supply at the end of a round returns to the general supply and does not carry over.',
        },
        {
          title: 'Reset action and new mats',
          text: 'In the forest, you may discard 1 food to reset the birdfeeder before taking dice; in the wetland, you may discard 1 food to reset the bird tray before drawing cards. The new mats have improved action benefits from 1 to 4 and dedicated spaces for spent nectar.',
        },
        {
          title: 'Game-end (yellow) powers',
          text: 'Birds with yellow abilities activate once at game end, after all end-of-round steps of round 4. If you have several, you choose their order; these powers do not trigger pink powers.',
        },
        {
          title: 'New birds and goals',
          text: 'The expansion includes flightless birds, which are wild for any wingspan condition, along with new round-end goal tiles and dedicated bonus cards. When you spend nectar on a bird ability or upgrade, follow the card rules and place the nectar in the matching habitat.',
        },
      ],
      scoring: [
        'Standard scoring: birds, bonus cards, round-end goals, eggs, food cached on birds, and tucked cards.',
        'At game end, in each habitat separately, the player with the most spent nectar scores 5 points and second place scores 2; you need at least 1 nectar in that habitat to qualify.',
        'Ties for a nectar place split the combined points for the tied places and round down; spent nectar stays on the mats until scoring.',
        'Yellow game-end powers resolve before final scoring and can change the birds, eggs, or resources that score.',
      ],
      tips: [
        'Spend nectar before the end of the round: unspent nectar is lost, while spent nectar can be worth major points at game end.',
        'You do not need to win every habitat: second place in each habitat is worth 2 points and is often cheaper than fighting for first.',
        'Use Reset in the forest or wetland when the feeder or tray is stuck; discarding one food can unlock a much better action.',
        'The new mats are stronger in advanced columns; plan your cubes to reach the big benefits and upgrades quickly.',
        'Yellow game-end birds can swing the final score; play them early and keep the resources they need.',
      ],
      mistakes: [
        'Keeping unspent nectar from one round to the next; it must return to the supply at round end.',
        'Returning spent nectar to the supply; it stays on the habitat space and scores at game end.',
        'Using nectar to replace a specific food required by an ability or taking nectar instead of another food.',
        'Forgetting to replace the base dice and player mats with the Oceania ones, or adding nectar at setup before choosing standard starting food.',
        'Scoring nectar every round or forgetting that only first and second place in each habitat score points.',
      ],
      variants: [
        'Shuffle the birds and bonus cards with the base game and other expansions; the new mats may also be used without the other Oceania elements if you prefer.',
        'Solo Automa mode using the included Automa rulebook and 7 Automa cards; there is also the cooperative Automarazzi variant in which a team plays against a game-controlled opponent.',
        'When combining with the European Expansion, use the end-of-round order: teal powers, then discard unspent nectar, then score the round goal.',
      ],
      note:
        'Requires the Wingspan base game; this is not a standalone expansion. It plays 1–5 players and includes solo/cooperative Automa rules plus new mats and dice that can be used with the base game.',
    },
  },
  {
    slug: 'wingspan-asia',
    players: { min: 1, max: 7 },
    playTime: { min: 40, max: 70 },
    age: 10,
    year: 2022,
    designer: 'Elizabeth Hargrave',
    publisher: 'Stonemaier Games',
    complexity: 3,
    artKey: 'birds',
    palette: { bg: '#b45f4d', accent: '#f0c36a', ink: '#2e1a15', soft: '#fbf1ec' },
    youtube: {
      id: 'MHE8JUIiHCc',
      title: 'Wingspan: Asia - How To Play (With Monique!)',
      channel: 'Watch It Played',
    },
    ro: {
      name: 'Wingspan: Asia',
      aliases: [
        'wingspan asia',
        'wingspan asia expansion',
        'wingspan asia extensie',
        'expansiunea asia wingspan',
        'extensia asia',
        'wingspan duet',
        'wingspan flock',
        'wingspan asia standalone',
        'wingspan asiatic',
        'wingspan asia romania',
      ],
      tagline: '90 de păsări asiatice, modul Duet pentru 2 jucători și Flock pentru 6–7 jucători.',
      description:
        'Wingspan: Asia este în același timp un joc independent pentru 1–2 jucători în modul Duet, o extensie de cărți pentru Wingspan și un mod Flock care ridică jocul la 6–7 jucători. Aduce 90 de păsări asiatice, 14 cărți bonus, două planșete față-verso, harta Duet cu jetoane și obiective dedicate, cadranul de ordine Flock și componente Automa. În Duet, fiecare pasăre jucată mută un jeton pe hartă, iar grupul continuu cel mai mare valorează puncte la final; în Flock, doi jucători sunt activi simultan, în două grupuri cu hrănitoare și tăvi separate, dar cu obiective și interacțiuni comune.',
      complexityLabel: 'Mediu',
      categories: ['Motor building', 'Colecție', 'Extensie', 'Standalone', 'Strategie'],
      components: [
        '90 de cărți cu păsări asiatice și 14 cărți bonus (11 noi și 3 repetate din jocul de bază, cu liste actualizate)',
        '2 planșete față-verso pentru jucători, 16 cuburi de acțiune (8 pe culoare) și 30 de ouă din lemn',
        '1 hartă Duet, 6 plăci față-verso de obiectiv Duet, 30 de jetoane Duet (15 pe jucător) și 2 ghiduri swift-start',
        '1 cadran față-verso pentru ordinea jucătorilor în Flock și 1 tablă de obiective Flock față-verso',
        '81 de jetoane de hrană, 5 zaruri de hrană, hrănitor, tavă, piesă de referință, carnețel de scor și marker de primul jucător',
        '18 cărți Automa, regulament și anexă',
      ],
      setup: [
        'Alege modul: pentru 1–2 jucători poți juca independent Duet; pentru 3–5 jucători folosești jocul de bază Wingspan și adaugi cărțile Asia; pentru 6–7 jucători folosești modul Flock, care necesită componentele jucătorilor din jocul de bază.',
        'Amestecă cele 90 de păsări în teancul ales și cele 14 cărți bonus în teancul de bonusuri. Adaugă ouăle, hrana, hrănitorul și tava; în jocul standard cu baza, păstrează totuși componentele de bază necesare.',
        'Pentru Duet: așază harta între cei 2 jucători, alege la întâmplare 4 dintre cele 6 plăci de obiectiv Duet și pune-le în cele 4 spații de sub hartă. Fiecare jucător pune câte un jeton Duet pe fiecare dintre cele 15 spații de păsări de pe planșeta sa.',
        'Pentru Duet, fiecare jucător primește planșeta, cuburile, hrana și cărțile de start conform regulilor de bază; ghidurile swift-start pot fi folosite pentru a învăța primele ture.',
        'Pentru Flock: împarte jucătorii în două grupuri fixe (3+3 pentru 6 jucători sau 3+4 pentru 7), fiecare cu propria tavă și propriul hrănitor. Așază cadranul cu partea pentru 6 sau 7 jucători în sus, respectă ordinea culorilor, folosește tabla de obiective Flock și pune steaua pe primul jucător.',
      ],
      turns: [
        {
          title: '1. Joacă o pasăre',
          text: 'Ia acțiunea de bază „Joacă o pasăre” și plătește costul. În Duet, imediat după ce joci pasărea, mută un jeton Duet de pe planșeta ta pe un spațiu liber de pe hartă care corespunde habitatului și simbolului de cuib al păsării; dacă spațiul are un bonus, aplică-l imediat. Dacă nu poți sau nu vrei să plasezi jetonul, pune-l pe spațiul de reset.',
        },
        {
          title: '2. Ia hrană (pădure)',
          text: 'Pui un cub pe rândul pădurii, iei zarurile indicate din hrănitorul tău, aruncă din nou zarurile rămase și activezi puterile maro. În Flock folosești doar hrănitorul grupului tău; în Duet poți folosi ulterior un jeton din spațiul de reset pentru a reseta hrănitorul.',
        },
        {
          title: '3. Ouă (câmpie)',
          text: 'Pui un cub pe rândul câmpiei, iei numărul indicat de ouă, le distribui respectând limita fiecărei păsări și activezi puterile maro din câmpie.',
        },
        {
          title: '4. Trage cărți (mlaștină)',
          text: 'Pui un cub pe rândul mlaștinii, tragi cărțile indicate din tava sau teancul grupului tău, completezi tava și activezi puterile maro. În Duet poți folosi spațiul de reset pentru a reseta tava.',
        },
        {
          title: '5. Sfârșitul rundei și Flock',
          text: 'La sfârșitul rundei se rezolvă puterile teal, se punctează obiectivul, se scot cuburile, se reîmprospătează tava și trece primul jucător. În Flock, cei doi jucători indicați de cadran acționează simultan; când ambii termină, se rotește cadranul. Toți jucătorii concurează individual la obiectivele comune, nu ca echipe.',
        },
      ],
      rules: [
        {
          title: 'Obiectivele Duet',
          text: 'La sfârșitul fiecărei runde, doar jucătorul care contribuie cel mai mult la obiectiv primește punctele de deasupra plăcii; al doilea primește 0 puncte, dar ia markerul de primul jucător pentru runda următoare. La egalitate, ambii primesc punctele, iar markerul merge la jucătorul care nu îl avea în runda respectivă.',
        },
        {
          title: 'Harta Duet și grupul continuu',
          text: 'Fiecare pasăre jucată mută câte un jeton pe hartă, pe un spațiu liber compatibil cu habitatul și cuibul. La finalul jocului, numără Numai cel mai mare grup de jetoane ale tale legate prin linii tipărite pe hartă; fiecare jeton din acel grup valorează 1 punct. Bonusurile imediate de pe hartă se aplică în momentul plasării.',
        },
        {
          title: 'Spațiul de reset',
          text: 'Dacă nu poți sau nu vrei să plasezi jetonul pe un spațiu compatibil, pune-l pe spațiul de reset. Într-o tură ulterioară poți scoate acel jeton pentru a reseta hrănitorul sau tava, exact ca la o acțiune de reset din jocul de bază.',
        },
        {
          title: 'Modul Flock (6–7 jucători)',
          text: 'Flock necesită componentele din jocul de bază. Grupurile sunt fixe (3+3 sau 3+4) și nu împart hrana, ouăle sau tava; fiecare grup are propriul hrănitor și propria tavă. Se ghidează după cadranul de ordine, cu 2 jucători activi simultan. Toată masa împarte obiectivele de rundă, cărțile bonus, puterile roz și puterile care interacționează cu alți jucători; punctajul rămâne individual.',
        },
        {
          title: 'Compatibilitate și moduri de joc',
          text: 'Cărțile de păsări și bonus din Asia pot fi combinate cu jocul de bază și cu alte expansiuni, iar harta Duet poate fi folosită cu orice păsări și bonusuri. Asia oferă un mod independent pentru 1–2 jucători (Duet sau Automa solo), un mod standard cu baza pentru 3–5 jucători și Flock pentru 6–7 jucători.',
        },
      ],
      scoring: [
        'Punctajul standard: păsări, cărți bonus, obiective de rundă, ouă, hrană stocată pe păsări și cărți împăturite.',
        'În Duet, obiectivele de rundă acordă puncte doar câștigătorului; al doilea primește 0, dar devine primul jucător în runda următoare. La egalitate, ambii primesc punctele obiectivului.',
        'În Duet, la finalul jocului primești 1 punct pentru fiecare jeton din cel mai mare grup continuu de jetoane ale tale de pe hartă; grupurile mai mici nu se adună.',
        'În Flock, toți jucătorii sunt punctați individual față de obiectivele comune. La egalitate la punctajul final câștigă jucătorul cu cele mai multe jetoane de hrană nefolosite, apoi victoria se împarte.',
      ],
      tips: [
        'În Duet, construiește lanțuri conectate pe hartă încă din primele păsări; un bonus imediat nu merită dacă îți izolează jetoanele de grupul principal.',
        'Uneori este strategic să nu câștigi un obiectiv Duet: locul 2 îți dă 0 puncte, dar îți asigură primul jucător în runda următoare.',
        'În Flock, comunică cu grupul tău și urmărește hrănitorul și tava proprie; nu conta pe resursele celuilalt grup.',
        'Folosește spațiul de reset când tava sau hrănitorul sunt blocate, mai ales înainte de o rundă în care obiectivul cere o acțiune anume.',
        'Amestecă păsările Asia cu baza și cu alte expansiuni; cele 3 cărți bonus repetate au liste actualizate și pot completa colecția existentă.',
      ],
      mistakes: [
        'Să acorzi puncte și locului 2 la obiectivele Duet; doar câștigătorul primește puncte, iar locul 2 ia markerul de primul jucător.',
        'Să aduni toate grupurile de jetoane Duet la final; contează doar cel mai mare grup continuu legat prin linii.',
        'Să plasezi jetoane Duet pe orice spațiu sau să uiți că simbolul de cuib și habitatul trebuie să corespundă păsării jucate.',
        'Să tratezi grupurile din Flock ca echipe sau să împărți punctele între membri; fiecare jucător concurează individual.',
        'Să joci Flock cu 6–7 persoane fără componentele din jocul de bază sau să folosești plăcile de obiectiv Duet în locul celor standard/Flock.',
      ],
      variants: [
        'Mod independent Duet pentru 2 jucători sau solo cu Automa; cu jocul de bază poți juca standard cu 3–5 jucători sau Flock cu 6–7.',
        'Amestecă păsările și cărțile bonus Asia cu orice combo de expansiuni Wingspan și folosește harta Duet cu orice set de păsări și bonusuri.',
        'Pentru 2 jucători cu jocul de bază poți alege și regulile standard în loc de Duet; ghidurile swift-start sunt o variantă de învățare pentru primele ture.',
      ],
      note:
        'Poate fi jucat independent pentru 1–2 jucători în modul Duet (sau solo cu Automa). Pentru 3–5 jucători în modul standard și pentru Flock cu 6–7 jucători sunt necesare componentele din jocul de bază Wingspan. Cărțile se pot combina cu baza și cu alte expansiuni.',
    },
    en: {
      name: 'Wingspan: Asia',
      aliases: [
        'wingspan asia',
        'wingspan asia expansion',
        'wingspan asia standalone',
        'wingspan duet',
        'wingspan flock',
        'asia wingspan',
        'wingspan asia extensie',
        'wingspan asiatic',
        'wingspan asia romania',
      ],
      tagline: '90 Asian birds, a two-player Duet mode, and 6–7 player Flock play.',
      description:
        'Wingspan: Asia is at once a standalone 1–2 player Duet game, a card expansion for Wingspan, and a Flock mode that raises the player count to 6–7. It adds 90 Asian birds, 14 bonus cards, two double-sided player mats, a Duet map with tokens and dedicated goals, a Flock turn-order dial and goal board, and Automa components. In Duet, each bird played moves a token on the map and your largest connected group scores at game end; in Flock, two players are active at once in two fixed groups with separate feeders and trays, while goals and interaction remain shared.',
      complexityLabel: 'Medium',
      categories: ['Engine building', 'Collection', 'Expansion', 'Standalone', 'Strategy'],
      components: [
        '90 Asian bird cards and 14 bonus cards (11 new plus 3 repeated from the base game with updated lists)',
        '2 double-sided player mats, 16 action cubes (8 per color), and 30 wooden eggs',
        '1 Duet map, 6 double-sided Duet goal tiles, 30 Duet tokens (15 per player), and 2 swift-start guides',
        '1 double-sided Flock turn-order dial and 1 double-sided Flock round-end goal board',
        '81 food tokens, 5 food dice, birdfeeder, bird tray, reference tile, scorepad, and first-player token',
        '18 Automa cards, rulebook, and appendix',
      ],
      setup: [
        'Choose the mode: play standalone Duet for 1–2 players; use the Wingspan base game with Asia cards for 3–5 players; or use Flock for 6–7 players, which requires the base game player components.',
        'Shuffle the 90 bird cards into the chosen bird deck and the 14 bonus cards into the bonus deck. Add the eggs, food, birdfeeder, and tray; in standard play with the base game, keep the required base components.',
        'For Duet: place the map between the 2 players, randomly choose 4 of the 6 Duet goal tiles, and put them in the 4 slots below the map. Each player places 1 Duet token on each of the 15 bird slots on their player mat.',
        'For Duet, each player takes their mat, cubes, starting food, and starting cards as in the base rules; the swift-start guides can be used to teach the first turns.',
        'For Flock: split players into two fixed groups (3+3 for 6 players or 3+4 for 7), each with its own bird tray and birdfeeder. Set the dial to the correct 6 or 7 player side, distribute colors in dial order, use the Flock goal board, and point the star at the first player.',
      ],
      turns: [
        {
          title: '1. Play a bird',
          text: 'Take the base Play a Bird action and pay its cost. In Duet, after playing the bird, move one Duet token from your mat to an open map space matching the bird habitat and nest symbol; apply any printed bonus immediately. If you cannot or choose not to place it, put the token on the reset space.',
        },
        {
          title: '2. Gain food (forest)',
          text: 'Place an action cube on the forest row, take the indicated dice from your feeder, reroll the remaining dice, and resolve brown powers. In Flock you use only your group feeder; in Duet you may later spend a reset-space token to reset the birdfeeder.',
        },
        {
          title: '3. Lay eggs (grassland)',
          text: 'Place an action cube on the grassland row, take the indicated eggs, distribute them within each bird egg limit, and resolve brown powers.',
        },
        {
          title: '4. Draw bird cards (wetland)',
          text: 'Place an action cube on the wetland row, draw the indicated cards from your group tray or deck, refill the tray, and resolve brown powers. In Duet, a reset-space token can reset the bird tray.',
        },
        {
          title: '5. End of round and Flock turns',
          text: 'At round end, resolve teal powers, score the goal, remove cubes, refill the tray, and pass the first-player token. In Flock, the two players indicated by the dial act simultaneously; when both finish, rotate the dial. All players compete individually for the shared goals, not as teams.',
        },
      ],
      rules: [
        {
          title: 'Duet round-end goals',
          text: 'At the end of each round, only the player who contributes most to the goal scores the points above its tile; second place scores 0 but takes the first-player token for the next round. On a tie, both players score the goal points and the token goes to the player who did not have it that round.',
        },
        {
          title: 'Duet map and connected groups',
          text: 'Each bird played moves one token onto the map on an open space matching its habitat and nest. At game end, count only your largest group of tokens connected by printed lines on the map; each token in that group is worth 1 point. Printed map bonuses apply immediately when the token is placed.',
        },
        {
          title: 'The reset space',
          text: 'If you cannot or do not want to place a token on a matching space, put it on the reset space. On a later turn you may remove that token to reset the birdfeeder or the bird tray, functioning as the reset action from the base game.',
        },
        {
          title: 'Flock mode (6–7 players)',
          text: 'Flock requires the base Wingspan player components. Groups are fixed (3+3 or 3+4) and do not share food, eggs, or trays; each group has its own birdfeeder and bird tray. The dial tracks 2 simultaneous active players. The whole table shares round-end goals, bonus cards, pink powers, and powers that affect other players, while scoring remains individual.',
        },
        {
          title: 'Compatibility and play modes',
          text: 'Asia bird and bonus cards can be mixed with the base game and other expansions, and the Duet map works with any bird and bonus cards. Asia provides a standalone 1–2 player mode (Duet or solo Automa), standard base-game play for 3–5, and Flock for 6–7.',
        },
      ],
      scoring: [
        'Standard scoring: birds, bonus cards, round-end goals, eggs, cached food on birds, and tucked cards.',
        'In Duet, only the winner of each round-end goal scores its points; second place gets 0 but becomes first player next round. Ties give both players the goal points.',
        'In Duet, at game end score 1 point for each token in your largest connected group on the map; smaller groups do not add to it.',
        'In Flock, all players score individually against the shared goals. If tied after final scoring, the player with the most unused food tokens wins, then the victory is shared.',
      ],
      tips: [
        'In Duet, build connected chains on the map from the first birds; an immediate bonus is not worth isolating your tokens from your main group.',
        'Sometimes it is smart not to win a Duet goal: second place scores 0 but secures the first-player token for the next round.',
        'In Flock, communicate with your group and track your own feeder and tray; do not count on the other group resources.',
        'Use the reset space when the tray or feeder is stuck, especially before a round whose goal needs a specific action.',
        'Mix Asia birds with the base game and other expansions; the 3 repeated bonus cards have updated lists and slot into an existing collection.',
      ],
      mistakes: [
        'Awarding points to second place on Duet goals; only the winner scores points, while second place takes the first-player token.',
        'Adding all Duet token groups at game end; only the largest connected group counts.',
        'Placing Duet tokens on any space or ignoring that the habitat and nest symbol must match the bird played.',
        'Treating Flock groups as teams or splitting scores among members; every player competes individually.',
        'Playing Flock with 6–7 people without the base game components, or using Duet goal tiles instead of standard/Flock goals.',
      ],
      variants: [
        'Standalone Duet for 2 players or solo Automa; with the base game, play standard 3–5 player Wingspan or 6–7 player Flock.',
        'Mix Asia bird and bonus cards with any combination of Wingspan expansions and use the Duet map with any bird and bonus set.',
        'With 2 players and the base game you may use standard rules instead of Duet; the swift-start guides are a teaching variant for the first turns.',
      ],
      note:
        'Can be played standalone for 1–2 players in Duet mode (or solo with Automa). Standard play for 3–5 players and Flock mode for 6–7 players require the Wingspan base game components. The cards can be mixed with the base game and other expansions.',
    },
  },
  {
    slug: 'wingspan-americas',
    players: { min: 1, max: 5 },
    playTime: { min: 40, max: 70 },
    age: 10,
    year: 2026,
    designer: 'Elizabeth Hargrave',
    publisher: 'Stonemaier Games',
    complexity: 3,
    artKey: 'birds',
    palette: { bg: '#3f8f6b', accent: '#e86a5a', ink: '#142a20', soft: '#eef8f2' },
    youtube: {
      id: 'A51MDsXi8IA',
      title: 'Wingspan: Americas Expansion - Unboxing',
      channel: 'David Niecikowski, PhD',
    },
    ro: {
      name: 'Wingspan: Americas Expansion',
      aliases: [
        'wingspan americas',
        'wingspan america',
        'wingspan americi',
        'wingspan latin america',
        'expansiunea americas wingspan',
        'expansiunea americi',
        'extensia americas',
        'wingspan americas expansion',
        'wingspan colibri',
        'wingspan hummingbirds',
      ],
      tagline: '111 păsări din Americi, colibri în grădina comună și trasee personale de punctaj.',
      description:
        'A patra extensie Wingspan explorează Mexicul, America Centrală, America de Sud și Caraibele. Mecanica centrală este modulul colibri: 40 de mini-cărți care se așază pe spații speciale de pe planșeta ta și se rotesc între grădina comună și habitatele tale la fiecare activare de rând. Atragerea unui colibri îți oferă imediat un beneficiu, iar returnarea lui în grădină avansează unul dintre cele cinci trasee de colibri, care valorează puncte (inclusiv valori negative) la finalul jocului. Extensia aduce și 111 păsări noi, obiective, bonusuri, ouă, nectar suplimentar și componente Automa.',
      complexityLabel: 'Mediu',
      categories: ['Motor building', 'Colecție', 'Extensie', 'Strategie'],
      components: [
        '111 cărți cu păsări americane, 8 cărți bonus și 5 plăci de obiectiv față-verso',
        '40 de mini-cărți cu colibri și 1 tablă pentru grădina de colibri',
        '5 suprastructuri față-verso pentru planșetele jucătorilor și 5 trasee față-verso de colibri',
        '25 de jetoane de colibri, 15 ouă din lemn și 8 jetoane de nectar suplimentare',
        '1 piesă de referință actualizată, 1 carnețel de scor și 1 tavă pentru cărți mici și mari',
        'Componente Automa: 12 cărți de colibri, 2 cărți rezumat, 1 carte bonus, 1 carte de urmărire, 2 cărți de punctaj și regulament',
      ],
      setup: [
        'Configurează jocul de bază Wingspan (1–5 jucători) sau Wingspan Asia ca joc de 1–2 jucători, apoi amestecă păsările, bonusurile și obiectivele Americas în teancurile potrivite. Adaugă ouăle și jetoanele de nectar din extensie.',
        'Așază tabla grădinii de colibri în centrul mesei, amestecă cele 40 de mini-cărți de colibri și pune 5 cu fața în sus pe spațiile grădinii.',
        'Fiecare jucător ia o suprastructură și o așază pe partea stângă a planșetei, cu partea potrivită în sus (cu nectar dacă folosește nectarul din Oceania, fără nectar în caz contrar). Trage la întâmplare 1 colibri și pune-l pe spațiul de colibri al câmpiei de pe planșetă.',
        'Fiecare jucător primește un traseu de colibri, alege una dintre fețele sale și plasează cele 5 jetoane de colibri pe spațiile START ale celor cinci coloane.',
        'Alege primul jucător și începe jocul. La finalul fiecărei ture completează spațiile goale din grădină, iar la finalul rundei golește și reîmprospătează grădina odată cu tava. După runda 4 rezolvă puterile de sfârșit de joc și punctează traseele.',
      ],
      turns: [
        {
          title: '1. Joacă o pasăre',
          text: 'Ia acțiunea de bază „Joacă o pasăre”, plătește costul și respectă cerințele de ouă. Unele păsări americane interacționează direct cu colibrii sau cu traseele, deci verifică textul cardului înainte de a alege acțiunea.',
        },
        {
          title: '2. Ia hrană (pădure)',
          text: 'Pui un cub pe rândul pădurii, iei zarurile indicate, aruncă din nou zarurile rămase și activezi puterile maro. La finalul acțiunii de rând, efectuează obligatoriu acțiunea de colibri pentru pădure.',
        },
        {
          title: '3. Ouă (câmpie)',
          text: 'Pui un cub pe rândul câmpiei, iei ouăle indicate, le distribui respectând limita păsărilor și activezi puterile maro. La finalul acțiunii de rând, efectuează obligatoriu acțiunea de colibri pentru câmpie.',
        },
        {
          title: '4. Trage cărți (mlaștină)',
          text: 'Pui un cub pe rândul mlaștinii, tragi cărțile indicate din tavă sau din teanc, completezi tava și activezi puterile maro. La finalul acțiunii de rând, efectuează obligatoriu acțiunea de colibri pentru mlaștină.',
        },
        {
          title: '5. Acțiunea de colibri',
          text: 'După fiecare acțiune de rând (pădure, câmpie sau mlaștină), verifică spațiul de colibri al habitatului. Dacă este gol, atrage un colibri din grădină sau din teanc și primești imediat beneficiul lui. Dacă este ocupat, returnează colibriul în grădină și avansează pe traseu; o pictogramă de pe traseu poate acorda o acțiune suplimentară de colibri în orice habitat.',
        },
      ],
      rules: [
        {
          title: 'Acțiunea de colibri este obligatorie',
          text: 'După ce termini o acțiune de rând din pădure, câmpie sau mlaștină, trebuie să faci acțiunea de colibri a acelui habitat. Acțiunea „Joacă o pasăre” nu activează un rând, deci nu declanșează automat o acțiune de colibri; unele puteri de pasăre pot cere expres atragerea sau returnarea unui colibri.',
        },
        {
          title: 'Atragerea unui colibri',
          text: 'Cu spațiul gol, alegi fie colibriul vizibil de sus dintr-un teanc al grădinii, fie tragi orbește din teanc. Îl plasezi pe spațiul gol și primești imediat beneficiul din colțul cardului. Nu poți atrage într-un spațiu ocupat și nu primești beneficiul colibriului de start la configurare.',
        },
        {
          title: 'Returnarea și traseele',
          text: 'Cu spațiul ocupat, returnează colibriul pe orice spațiu din grădină, putând acoperi un alt colibri. Apoi avansează un jeton pe traseu în coloana corespunzătoare either colibriului returnat or celui acoperit. Când jetonul trece sau ajunge pe o pictogramă de colibri, primești o acțiune suplimentară de colibri în orice habitat; pictogramele contează doar la urcare, nu la coborâre.',
        },
        {
          title: 'Colibri ca păsări',
          text: 'Colibrii sunt tratați ca păsări pentru obiectivele de rundă, obiectivele de final, bonusuri și numărările de păsări, dar cardul lor nu are puteri, cost sau cerință de ou și nu oferă puncte proprii. Spațiile goale de colibri contează pentru puteri care numără spații goale, dar sunt ignorate de puterile care vizează primul spațiu liber al habitatului.',
        },
        {
          title: 'Grădina și compatibilitatea',
          text: 'La finalul fiecărei ture completează spațiile goale ale grădinii, iar la finalul rundei aruncă toți colibrii și reîmprospătează grădina odată cu tava. Nu poți atrage în aceeași tură un colibri pe care l-ai returnat. Americas este compatibil cu celelalte expansiuni și cu Automa, dar modulul colibri nu se scalează pentru Flock cu 6–7 jucători.',
        },
      ],
      scoring: [
        'Punctajul standard: păsări, bonusuri, obiective, ouă, hrană stocată pe păsări și cărți împăturite; colibrii contează ca păsări pentru condițiile relevante.',
        'La finalul jocului, fiecare dintre cele 5 jetoane de pe traseul tău de colibri valorează punctele tipărite pentru spațiul final al coloanei sale; unele valori sunt negative, altele pozitive.',
        'Cele 5 plăci de obiectiv față-verso pot număra colibrii sau progresul pe trasee; colibrii în sine nu au puncte proprii pe card.',
        'La egalitate după punctajul final câștigă jucătorul cu cele mai multe jetoane de hrană nefolosite; dacă egalitatea persistă, victoria se împarte.',
      ],
      tips: [
        'Activează toate cele trei rânduri pentru a roti colibrii și a avansa pe trasee; fiecare dintre cele 5 coloane de traseu contează la final, inclusiv valorile negative.',
        'Când returnezi un colibri, poți alege coloana lui sau a colibriului pe care îl acoperi în grădină; folosește această alegere pentru a avansa exact traseul de care ai nevoie.',
        'Colibrii vizibili din grădină îți arată beneficiul imediat; ia unul potrivit nevoii curente sau trage orbește dacă grădina nu oferă nimic util.',
        'Colibriul de start nu îți dă beneficiul la configurare, dar poate fi returnat mai târziu pentru a avansa pe traseu.',
        'Pictogramele de pe trasee pot declanșa acțiuni suplimentare de colibri; planifică ordinea rândurilor pentru a profita de lanțurile de atragere și returnare.',
      ],
      mistakes: [
        'Să uiți acțiunea de colibri după o activare de rând sau să o faci înainte de a termina puterile maro ale rândului.',
        'Să uiți să completezi grădina la finalul turei sau să o reîmprospătezi la finalul rundei odată cu tava.',
        'Să tratezi colibrii ca păsări cu puteri, cost, ouă sau puncte pe card; ei contează ca păsări doar pentru condițiile care numără păsări.',
        'Să avansezi pe traseul greșit sau să declanșezi pictograma și când cobori pe traseu; pictogramele se activează doar La urcare.',
        'Să încerci să atragi în aceeași tură colibriul pe care l-ai returnat sau să folosești modulul colibri în Flock cu 6–7 jucători.',
      ],
      variants: [
        'Poți juca fără modulul colibri: folosește cele 89 de păsări care nu interacționează cu colibrii și ignoră grădina, traseele, suprastructurile și cardurile care menționează colibrii.',
        'Variantă oficială pentru durată: înainte de joc, fiecare jucător scoate câte 1 cub de acțiune, păstrând ritmul mai apropiat de Wingspan-ul de bază.',
        'Combină păsările și bonusurile cu baza și cu alte expansiuni; cele 89 de păsări fără colibri pot fi folosite și în Flock, deși modulul colibri nu este destinat lui.',
      ],
      note:
        'Necesită jocul de bază Wingspan (1–5 jucători) sau Wingspan Asia jucat ca joc de 1–2 jucători; nu este independent. Include modulul colibri cu grădină, suprastructuri, trasee și componente Automa; modulul colibri nu este compatibil cu Flock 6–7, dar cele 89 de păsări fără colibri pot fi folosite acolo.',
    },
    en: {
      name: 'Wingspan: Americas Expansion',
      aliases: [
        'wingspan americas',
        'wingspan americas expansion',
        'wingspan america',
        'wingspan latin america',
        'wingspan hummingbirds',
        'wingspan hummingbird expansion',
        'wingspan colibri',
        'wingspan americi',
        'wingspan americas extensie',
      ],
      tagline: '111 birds from the Americas, hummingbirds in a shared garden, and personal scoring tracks.',
      description:
        'The fourth Wingspan expansion explores Mexico, Central America, South America, and the Caribbean. Its central mechanism is the hummingbird module: 40 mini cards that occupy special spaces on your mat and move between the shared garden and your habitats whenever you activate a row. Attracting a hummingbird grants an immediate benefit, while returning one to the garden advances one of five hummingbird tracks that score points (including negative values) at game end. The expansion also adds 111 new birds, goal tiles, bonus cards, eggs, extra nectar, and Automa components.',
      complexityLabel: 'Medium',
      categories: ['Engine building', 'Collection', 'Expansion', 'Strategy'],
      components: [
        '111 Americas bird cards, 8 bonus cards, and 5 double-sided goal tiles',
        '40 hummingbird mini cards and 1 hummingbird garden board',
        '5 double-sided player mat overlays and 5 double-sided hummingbird tracks',
        '25 hummingbird tokens, 15 wooden eggs, and 8 extra nectar tokens',
        '1 updated reference tile, 1 scorepad, and 1 card tray for small and large cards',
        'Automa components: 12 hummingbird cards, 2 summary cards, 1 bonus card, 1 tracker card, 2 scoring cards, and a rulebook',
      ],
      setup: [
        'Set up the Wingspan base game (1–5 players) or Wingspan Asia as a 1–2 player game, then shuffle the Americas birds, bonus cards, and goal tiles into the matching decks. Add the expansion eggs and nectar tokens.',
        'Place the hummingbird garden board in the middle of the table, shuffle the 40 hummingbird mini cards, and deal 5 face up onto the garden spaces.',
        'Each player takes an overlay and places it on the left side of their player mat with the matching side up (nectar side if using Oceania nectar, otherwise the non-nectar side). Draw 1 random hummingbird and place it on the grassland hummingbird space.',
        'Each player takes a hummingbird track, chooses one of its sides, and places all 5 hummingbird tokens on the START spaces of the five columns.',
        'Choose a first player and begin. Refill empty garden spaces at the end of each turn, and discard and refill the entire garden at round end along with the bird tray. After round 4, resolve game-end powers and score the tracks.',
      ],
      turns: [
        {
          title: '1. Play a bird',
          text: 'Take the base Play a Bird action, pay its cost, and meet the egg requirement. Some Americas birds interact with hummingbirds or tracks, so check the card text before choosing the action.',
        },
        {
          title: '2. Gain food (forest)',
          text: 'Place an action cube on the forest row, take the indicated dice, reroll the remaining dice, and resolve brown powers. At the end of the row action, you must perform the forest hummingbird action.',
        },
        {
          title: '3. Lay eggs (grassland)',
          text: 'Place an action cube on the grassland row, take the indicated eggs, distribute them within bird egg limits, and resolve brown powers. At the end of the row action, you must perform the grassland hummingbird action.',
        },
        {
          title: '4. Draw bird cards (wetland)',
          text: 'Place an action cube on the wetland row, draw the indicated cards from the tray or deck, refill the tray, and resolve brown powers. At the end of the row action, you must perform the wetland hummingbird action.',
        },
        {
          title: '5. Hummingbird action',
          text: 'After every forest, grassland, or wetland row action, check that habitat hummingbird space. If it is empty, attract a hummingbird from the garden or deck and immediately gain its benefit. If it is occupied, return that hummingbird to the garden and advance on your track; an icon on the track may grant an extra hummingbird action in any habitat.',
        },
      ],
      rules: [
        {
          title: 'The hummingbird action is mandatory',
          text: 'After completing a forest, grassland, or wetland row action, you must take that habitat hummingbird action. The Play a Bird action does not activate a row, so it does not automatically trigger a hummingbird action; some bird powers explicitly instruct you to attract or return a hummingbird.',
        },
        {
          title: 'Attracting a hummingbird',
          text: 'When the space is empty, take either the top face-up hummingbird from a garden stack or a blind card from the deck. Place it on the empty space and immediately gain the benefit in the card corner. You cannot attract into an occupied space and do not gain your starting hummingbird benefit during setup.',
        },
        {
          title: 'Returning and advancing tracks',
          text: 'When the space is occupied, return that hummingbird to any garden space, possibly covering another hummingbird. Then advance one token on your track in the column matching either the returned hummingbird or the covered one. If a token reaches or passes a hummingbird icon while moving up, take an extra hummingbird action in any habitat; icons trigger only when moving up, never down.',
        },
        {
          title: 'Hummingbirds as birds',
          text: 'Hummingbirds count as birds for round goals, end-game goals, bonus cards, and bird counts, but their cards have no powers, cost, or egg requirement and score no points themselves. Empty hummingbird slots count for powers that count empty slots, but are ignored by powers that refer to the leftmost empty slot of a habitat.',
        },
        {
          title: 'Garden upkeep and compatibility',
          text: 'Refill empty garden spaces at the end of every turn, and at round end discard all garden hummingbirds and refill alongside the bird tray. You cannot attract a hummingbird you returned earlier in the same turn. Americas works with other expansions and Automa, but the hummingbird module does not scale to Flock for 6–7 players.',
        },
      ],
      scoring: [
        'Standard scoring: birds, bonus cards, goals, eggs, cached food, and tucked cards; hummingbirds count as birds wherever bird counts matter.',
        'At game end, each of the 5 tokens on your hummingbird track scores the value printed to the right of its final space; some values are negative and some are positive.',
        'The 5 double-sided goal tiles may count hummingbirds or track progress; hummingbird cards themselves have no printed victory points.',
        'If tied after final scoring, the player with the most unused food tokens wins; if still tied, the victory is shared.',
      ],
      tips: [
        'Activate all three rows to cycle hummingbirds and advance tracks; all five track columns score at game end, including negative values.',
        'When returning a hummingbird, choose the column of either the returned bird or the covered garden bird; use this choice to advance exactly the track you need.',
        'Visible garden hummingbirds show their immediate benefit; take one that fits your current need, or draw blind if the garden offers nothing useful.',
        'Your starting hummingbird gives no benefit during setup, but you can return it later to advance its track.',
        'Track icons can trigger extra hummingbird actions; plan row order to chain attractions and returns.',
      ],
      mistakes: [
        'Forgetting the hummingbird action after a row activation, or taking it before completing the row brown powers.',
        'Forgetting to refill the garden at the end of the turn or to clear and refill it at round end with the bird tray.',
        'Treating hummingbirds as birds with powers, costs, eggs, or printed points; they count as birds only for conditions that count birds.',
        'Advancing the wrong track column or triggering track icons when moving down; icons trigger only when moving up.',
        'Trying to attract a hummingbird you returned earlier in the same turn, or using the hummingbird module in 6–7 player Flock mode.',
      ],
      variants: [
        'Play without the hummingbird module: use the 89 birds that do not interact with hummingbirds and ignore the garden, tracks, overlays, and cards that mention hummingbirds.',
        'Official playtime variant: before the game, each player removes 1 action cube to keep the pace closer to base Wingspan.',
        'Mix the birds and bonus cards with the base game and other expansions; the 89 non-hummingbird birds can also be used in Flock, although the hummingbird module is not designed for it.',
      ],
      note:
        'Requires the Wingspan base game (1–5 players) or Wingspan Asia played as a 1–2 player game; it is not standalone. Includes the hummingbird module with garden, overlays, tracks, and Automa components; the hummingbird module does not work with 6–7 player Flock, but the 89 birds without hummingbird interactions can be used there.',
    },
  },
  {
    slug: 'splendor-cities',
    players: { min: 2, max: 4 },
    playTime: { min: 30, max: 45 },
    age: 10,
    year: 2017,
    designer: 'Marc André',
    publisher: 'Space Cowboys',
    complexity: 2,
    artKey: 'gems',
    palette: { bg: '#5b4b8a', accent: '#e0b84c', ink: '#1e1830', soft: '#f2eefb' },
    youtube: {
      id: 'E-7-9VfpiEs',
      title: 'Cities of Splendor How To Play',
      channel: 'Tom Sidener (The Lonely Gamer)',
    },
    ro: {
      name: 'Cities of Splendor',
      aliases: [
        'splendor cities of splendor',
        'cities of splendor',
        'splendor cities',
        'splendor orașe',
        'splendor orase',
        'splendor cetăți',
        'splendor cetati',
        'splendor trading posts',
        'splendor orient',
        'splendor strongholds',
        'extensia cities of splendor',
        'expansiune splendor orașe',
      ],
      tagline: 'Patru module separate pentru Splendor: orașe-obiectiv, posturi comerciale, cărți Orient și fortărețe.',
      description:
        'Cities of Splendor este o colectie de patru module pentru jocul de bază Splendor, fiecare jucat separat. Modul Cities înlocuiește nobilii cu orașe-obiectiv care cer prestigiu și bonusuri de culoare și schimbă condiția de victorie. Trading Posts adaugă cinci puteri permanente pe tabla Route to the Orient, Orient aduce 30 de cărți cu efecte speciale, iar Strongholds introduce turnuri care ocupă cărți vizibile și permit achiziții suplimentare prin Conquest. Nu este un joc independent și nu se combină modulele din această cutie în aceeași partidă.',
      complexityLabel: 'Ușor',
      categories: ['Extensie', 'Colecție', 'Set collection', 'Strategie'],
      components: [
        '7 plăci de oraș față-verso (14 orașe diferite)',
        '1 tablă „Route to the Orient” pentru Trade Posts și 20 de steme (5 pe culoare)',
        '30 de cărți Orient (10 pentru fiecare nivel)',
        '12 fortărețe (3 pe culoare)',
        '1 piesă First Player, care amintește că jucătorul din dreapta primului este ultimul în runda finală',
        '1 regulament',
      ],
      setup: [
        'Configurează jocul de bază Splendor pentru 2–4 jucători, apoi alege exact unul dintre cele patru module; modulele din această cutie se joacă separat, nu împreună.',
        'Pentru Cities: nu folosi piese nobil. Amestecă cele 7 plăci de oraș și alege 3, așezând fiecare cu o parte aleasă la întâmplare în sus; restul plăcilor se scot din joc.',
        'Pentru Trading Posts: pune tabla Route to the Orient la îndemâna tuturor și dă fiecărui jucător câte 5 steme de aceeași culoare. Fiecare jucător poate ocupa fiecare spațiu de putere o singură dată.',
        'Pentru Orient: amestecă separat cele 10 cărți Orient de fiecare nivel, scoate câte 2 cu fața în sus în dreapta cărților de bază de același nivel și pune restul de 8 cărți din fiecare nivel într-un teanc Oriente la dreapta.',
        'Pentru Strongholds: fiecare jucător primește 3 fortărețe de aceeași culoare și le păstrează în fața sa. Așază piesa First Player în fața primului jucător; vecinul din dreapta lui va juca ultimul în runda finală.',
      ],
      turns: [
        {
          title: '1. Alege acțiunea de bază',
          text: 'În tura ta alegi una dintre acțiunile de bază Splendor: ia 3 jetoane de culori diferite, ia 2 jetoane de aceeași culoare dacă sunt cel puțin 4 în rezervă, rezervă o carte și ia un jeton aur sau cumpără o carte dezvoltare plătind costul redus de bonusurile tale.',
        },
        {
          title: '2. Cumpără sau rezervă o carte',
          text: 'O carte cumpărată îți oferă punctele de prestigiu și un bonus permanent de culoare. La modul Orient, fiecare nivel are 4 cărți de bază plus 2 cărți Orient vizibile; orice carte cumpărată sau rezervată se înlocuiește din teancul ei original.',
        },
        {
          title: '3. Verifică nobilii sau orașele',
          text: 'La finalul turei, în jocul de bază poți primi vizita unui nobil dacă ai bonusurile cerute. În modul Cities nu se folosesc nobili: verifici în schimb dacă îndeplinești cerințele de prestigiu și bonusuri ale unuia dintre cele 3 orașe vizibile.',
        },
        {
          title: '4. Activează modulul ales',
          text: 'La Trading Posts, după verificarea nobilului, ocupi un spațiu de putere dacă îndeplinești cerința. La Strongholds, imediat după fiecare achiziție alegi să plasezi sau să muți o fortăreață proprie ori să elimini fortăreața solitară a unui adversar, înainte de a înlocui cartea cumpărată.',
        },
        {
          title: '5. Conquest și sfârșitul jocului',
          text: 'La Strongholds, dacă toate cele 3 fortărețe ale tale sunt pe aceeași carte, după acțiunea normală poți cumpăra acea carte plătind costul obișnuit, apoi iei fortărețele înapoi și plasezi ori elimini una înainte de verificarea nobililor și a limitei de 10 jetoane. În Cities, când cineva îndeplinește un oraș, runda curentă se încheie și se stabilește câștigătorul.',
        },
      ],
      rules: [
        {
          title: 'Modul Cities',
          text: 'Nu se folosesc nobili; se folosesc 3 plăci de oraș alese aleatoriu. La finalul turei iei automat un oraș dacă ai cel puțin prestigiul indicat și bonusurile de culoare cerute; dacă îndeplinești mai multe, alegi unul singur și îl păstrezi. Când un jucător ia un oraș, runda curentă se termină; dacă doar un jucător a luat oraș, câștigă; dacă mai mulți, câștigă cel cu cele mai multe puncte de prestigiu dintre ei.',
        },
        {
          title: 'Modul Trading Posts: puterile',
          text: 'Tabla Route to the Orient are cinci puteri: 3 roșii + 1 alb => după o achiziție iei 1 jeton de gemă (nu în tura în care ocupi puterea și poți lua un jeton tocmai cheltuit); 2 albi => când iei 2 jetoane de aceeași culoare iei și 1 de altă culoare; 3 albastre + 1 negru => fiecare aur al tău valorează 2 jetoane de aceeași culoare; 5 verzi + 1 nobil => primești 5 prestigiu o singură dată; 3 negri => primești 1 prestigiu pentru fiecare stemă plasată.',
        },
        {
          title: 'Modul Orient: efecte imediate',
          text: 'Cărțile Orient se cumpără ca cele de bază, dar au efecte speciale. Nivelul 1 oferă fie 2 aur virtuali pentru o singură achiziție (apoi cartea se aruncă), fie asocierea permanentă la o carte deja cumpărată pentru a copia bonusul ei. Nivelul 2 poate asocia cartea și apoi lua gratuit o carte de nivel 1 vizibilă, poate oferi 2 bonusuri de aceeași culoare sau poate rezerva un nobil. Nivelul 3 poate lua gratuit o carte de nivel 2 vizibilă sau poate fi cumpărat aruncând 2 bonusuri de culoarea indicată în loc de jetoane.',
        },
        {
          title: 'Modul Orient: rezervarea nobililor',
          text: 'O carte Orient care rezervă un nobil îți permite să iei un nobil disponibil și să îl pui cu fața în jos în fața ta; de acum doar tu poți primi vizita acelui nobil dacă îndeplinești cerințele. Nu primești jeton aur pentru această rezervare și nu există limită la numărul de nobili rezervați. Cărțile cumpărate sau rezervate se înlocuiesc întotdeauna din teancul lor original.',
        },
        {
          title: 'Modul Strongholds',
          text: 'La fiecare achiziție, înainte de a înlocui cartea, fie plasezi sau muți o fortăreață proprie pe o carte vizibilă care nu are fortăreața unui adversar (poți suprapune peste 1–2 fortărețe proprii), fie elimini singura fortăreață a unui adversar de pe o carte. O carte cu fortăreață poate fi cumpărată sau rezervată doar de proprietarul fortăreței; când o cumperi sau o rezervi, îți iei fortărețele înapoi. Cu toate 3 fortărețele pe aceeași carte, poți folosi Conquest pentru o achiziție suplimentară după acțiunea normală.',
        },
      ],
      scoring: [
        'Punctajul de bază: punctele de prestigiu ale cărților cumpărate și ale nobililor; la 15 prestigiu se încheie runda curentă, iar la egalitate câștigă jucătorul cu mai puține cărți dezvoltare.',
        'În Cities nu se punctează nobilii; câștigătorul este stabilit între jucătorii care îndeplinesc un oraș la finalul rundei, după cele mai multe puncte de prestigiu.',
        'În Trading Posts, puterea de 5 verzi + 1 nobil oferă 5 prestigiu o singură dată, iar puterea de 3 negri oferă 1 prestigiu pentru fiecare stemă plasată pe tablă; ambele pot declanșa sfârșitul jocului.',
        'În Orient și Strongholds, cărțile și nobilii se punctează normal; cărțile asociate pot crește bonusurile și prestigiul, iar fortărețele nu au puncte proprii.',
      ],
      tips: [
        'În Cities, alege devreme orașul vizat și verifică atât pragul de prestigiu, cât și combinația exactă de bonusuri; 15 prestigiu singur nu mai este suficient.',
        'În Trading Posts, puterea de 2 albi este excelentă pentru a accelera achizițiile: la fiecare luare de 2 jetoane identice primești și un al treilea jeton de altă culoare.',
        'Puterea de 3 roșii + 1 alb îți rambursează un jeton după fiecare achiziție, iar 3 albastre + 1 negru transformă aurul în resursă dublă pentru cărțile scumpe.',
        'În Orient, carte de nivel 1 cu 2 aur virtuali este ideală pentru o achiziție mare, iar rezervarea unui nobil important îți poate bloca adversarii.',
        'În Strongholds, ascunde 3 fortărețe pe o carte valoroasă pentru Conquest și elimină fortărețele singulare ale adversarilor pentru a le încetini planurile.',
      ],
      mistakes: [
        'Să combini două sau mai multe module din această cutie în aceeași partidă; regulile cer ca ele să fie jucate separat.',
        'În Cities, să crezi că 15 prestigiu încheie jocul sau să mai folosești nobilii; modul înlocuiește nobilii și cere îndeplinirea unui oraș.',
        'În Trading Posts, să iei jetonul oferit de puterea de 3 roșii + 1 alb în chiar tura în care ocupi puterea sau să iei aur în loc de gemă.',
        'În Orient, să înlocuiești cărțile cumpărate din alt nivel decât teancul lor original sau să încerci să cumperi o carte „Associate” fără a avea deja o carte cu bonus.',
        'În Strongholds, să plasezi o fortăreață peste adversar sau să încerci să elimini un adversar care are 2–3 fortărețe pe aceeași carte; poți elimina doar o fortăreață singură.',
      ],
      variants: [
        'Alege exact un modul pentru fiecare partidă: Cities, Trading Posts, Orient sau Strongholds; nu le combina în cadrul acestei extensii.',
        'Pentru Cities, poți alege manual fețele plăcilor de oraș în loc să le iei aleatoriu, de exemplu fețele mai simple pentru începători.',
        'Mini-campanie casnică: joacă pe rând câte o partidă cu fiecare dintre cele patru module și compară rezultatele pentru a descoperi stilul preferat.',
      ],
      note:
        'Necesită jocul de bază Splendor; nu este o extensie independentă. Cele patru module din cutie — Cities, Trading Posts, Orient și Strongholds — trebuie jucate câte unul singur, nu combinate între ele.',
    },
    en: {
      name: 'Cities of Splendor',
      aliases: [
        'cities of splendor',
        'splendor cities',
        'splendor city expansion',
        'splendor trading posts',
        'splendor orient',
        'splendor strongholds',
        'cities of splendor expansion',
        'splendor orase',
        'splendor orasele',
      ],
      tagline: 'Four separate Splendor modules: city objectives, trading posts, Orient cards, and strongholds.',
      description:
        'Cities of Splendor is a collection of four modules for the Splendor base game, each played separately. Cities replaces nobles with city objectives that require prestige and colored bonuses and changes the victory condition. Trading Posts adds five permanent powers on the Route to the Orient board, Orient adds 30 cards with special effects, and Strongholds introduces towers that claim face-up cards and enable an extra purchase through Conquest. It is not standalone, and the four modules in this box cannot be combined in one game.',
      complexityLabel: 'Easy',
      categories: ['Expansion', 'Collection', 'Set collection', 'Strategy'],
      components: [
        '7 double-sided city tiles (14 different cities)',
        '1 Route to the Orient board for Trading Posts and 20 coats of arms (5 per color)',
        '30 Orient cards (10 per level)',
        '12 strongholds (3 per color)',
        '1 First Player tile reminding that the player to the right of the starting player goes last in the final round',
        '1 rulebook',
      ],
      setup: [
        'Set up the Splendor base game for 2–4 players, then choose exactly one of the four modules; the modules in this box are played separately, never combined.',
        'For Cities: do not use noble tiles. Shuffle the 7 city tiles and place 3 of them with a random side face up; return the remaining tiles to the box.',
        'For Trading Posts: place the Route to the Orient board within reach and give each player 5 coats of arms of one color. Each player may occupy each power space only once.',
        'For Orient: shuffle the 10 Orient cards of each level separately, reveal 2 face up to the right of the matching base cards, and place the remaining 8 cards of each level in an Orient deck to the right.',
        'For Strongholds: each player takes 3 strongholds of one color and keeps them in front of them. Place the First Player tile before the starting player; their right-hand neighbor will be last in the final round.',
      ],
      turns: [
        {
          title: '1. Choose a base action',
          text: 'On your turn, choose one of the base Splendor actions: take 3 gem tokens of different colors, take 2 tokens of the same color if at least 4 are available, reserve a card and take a gold token, or purchase a development card at the cost reduced by your bonuses.',
        },
        {
          title: '2. Purchase or reserve a card',
          text: 'A purchased card gives its prestige points and a permanent color bonus. With Orient, each level has 4 base cards plus 2 face-up Orient cards; any purchased or reserved card is replaced from its original pile.',
        },
        {
          title: '3. Check nobles or cities',
          text: 'At the end of your turn in the base game, you may receive a noble visit if you have the required bonuses. In Cities, nobles are not used: instead check whether you meet the prestige and colored-bonus requirements of one of the 3 face-up city tiles.',
        },
        {
          title: '4. Resolve the chosen module',
          text: 'With Trading Posts, after the noble check you place a coat of arms on a power space whose requirement you meet. With Strongholds, immediately after every purchase you either place or move one of your strongholds or remove an opponent lone stronghold, before the purchased card is replaced.',
        },
        {
          title: '5. Conquest and end of game',
          text: 'With Strongholds, if all 3 of your strongholds are on one card, after your normal action you may purchase that card at its usual cost, take back your strongholds, and place or remove one before the noble check and the 10-token limit. With Cities, when a player fulfills a city, the current round finishes and the winner is determined.',
        },
      ],
      rules: [
        {
          title: 'Cities module',
          text: 'Nobles are not used; 3 randomly chosen city tiles are used instead. At the end of your turn you automatically take a city if you have at least its printed prestige and the required color bonuses; if you qualify for several, choose only one and keep it. When a player takes a city, finish the current round; if only one player took a city, that player wins; if several did, the one with the most prestige among them wins.',
        },
        {
          title: 'Trading Posts powers',
          text: 'The Route to the Orient board has five powers: 3 red + 1 white => after a purchase, take 1 gem token (not on the turn you place the coat of arms, and it may be a token you just spent); 2 white => when taking 2 tokens of the same color, also take 1 of another color; 3 blue + 1 black => each of your gold tokens is worth 2 tokens of the same color; 5 green + 1 noble => gain 5 prestige once; 3 black => gain 1 prestige for each coat of arms you placed.',
        },
        {
          title: 'Orient module: immediate effects',
          text: 'Orient cards are bought like base cards but have special effects. Level 1 gives either 2 virtual gold for a single purchase (then the card is discarded) or permanently associates with a card you already own to copy its bonus. Level 2 can associate and then take a face-up level 1 card for free, grant 2 bonuses of one color, or reserve a noble. Level 3 can take a face-up level 2 card for free or be bought by discarding 2 bonuses of the indicated color instead of paying tokens.',
        },
        {
          title: 'Orient module: reserving nobles',
          text: 'An Orient card that reserves a noble lets you take an available noble and place it face down in front of you; from then on, only you can receive that noble if you meet its requirements. You do not gain a gold token for this reservation, and there is no limit on how many nobles you can reserve. Purchased or reserved cards are always replaced from their original pile.',
        },
        {
          title: 'Strongholds module',
          text: 'With every purchase, before replacing the card, either place or move one of your strongholds onto a face-up card that has no opposing stronghold (you may stack on 1–2 of your own strongholds), or remove an opponent single stronghold from a card. A card with a stronghold can only be purchased or reserved by its owner; when you buy or reserve it, you take your strongholds back. With all 3 strongholds on one card, use Conquest for an extra purchase after your normal action.',
        },
      ],
      scoring: [
        'Base scoring: prestige on purchased cards and nobles; reaching 15 prestige finishes the current round, and ties go to the player with fewer development cards.',
        'In Cities, nobles do not score; the winner is determined among players who qualify for a city at the end of the round, with the most prestige winning.',
        'In Trading Posts, the 5 green + 1 noble power grants 5 prestige once, and the 3 black power grants 1 prestige for every coat of arms you placed; either can trigger the end of the game.',
        'In Orient and Strongholds, cards and nobles score normally; associated cards can increase bonuses and prestige, while strongholds have no victory points of their own.',
      ],
      tips: [
        'In Cities, pick your target city early and check both its prestige threshold and exact bonus colors; reaching 15 prestige alone no longer wins.',
        'In Trading Posts, the 2 white power accelerates your economy: every time you take 2 tokens of the same color, you also get a third of another color.',
        'The 3 red + 1 white power refunds a token after every purchase, while 3 blue + 1 black turns gold into a double-value resource for expensive cards.',
        'In Orient, the level 1 card giving 2 virtual gold is ideal for one big purchase, and reserving a key noble can deny it to your opponents.',
        'In Strongholds, stack all 3 strongholds on a valuable card for Conquest and remove opponents lone strongholds to slow their plans.',
      ],
      mistakes: [
        'Combining two or more modules from this box in one game; the rules require them to be played separately.',
        'In Cities, thinking 15 prestige ends the game or still using nobles; the module replaces nobles and requires fulfilling a city.',
        'In Trading Posts, taking the token from the 3 red + 1 white power on the same turn you place it, or taking gold instead of a gem.',
        'In Orient, replacing purchased cards from the wrong level pile or trying to buy an Associate card without already owning a card with a bonus.',
        'In Strongholds, placing a stronghold on top of an opponent or trying to remove an opponent with 2–3 strongholds on one card; you can only remove a single stronghold.',
      ],
      variants: [
        'Choose exactly one module per game: Cities, Trading Posts, Orient, or Strongholds; do not combine them within this expansion.',
        'For Cities, you may choose city tile sides manually instead of randomly, for example using simpler sides when teaching beginners.',
        'Home campaign variant: play one game with each of the four modules in turn and compare results to find your favorite style.',
      ],
      note:
        'Requires the Splendor base game; this is not standalone. The four modules in the box — Cities, Trading Posts, Orient, and Strongholds — must be played one at a time, not combined with one another.',
    },
  },
  {
    slug: 'splendor-silk-road',
    players: { min: 2, max: 4 },
    playTime: { min: 30, max: 45 },
    age: 10,
    year: 2024,
    designer: 'Marc André',
    publisher: 'Space Cowboys',
    complexity: 2,
    artKey: 'gems',
    palette: { bg: '#8a5a3c', accent: '#e3c16f', ink: '#2b1a10', soft: '#fbf3e8' },
    youtube: {
      id: 'Gntu-NBo02k',
      title: 'how to play Splendor - the Silk Road expansion',
      channel: 'The Game Reporter',
    },
    ro: {
      name: 'Splendor: The Silk Road',
      aliases: [
        'splendor silk road',
        'splendor drumul mătăsii',
        'splendor drumul matasii',
        'silk road splendor',
        'splendor drumul matasei',
        'splendor orase',
        'splendor orașe',
        'splendor trading posts',
        'splendor posturi comerciale',
        'extensia silk road splendor',
        'splendor silk road expansiune',
      ],
      tagline: 'Două module noi pentru Splendor: orașe-obiectiv revizuite și posturi comerciale cu puteri permanente.',
      description:
        'Splendor: The Silk Road aduce două module pentru jocul de bază, care pot fi jucate separat sau împreună. Modul Cities revizuiește orașele-obiectiv: nu mai există cărți exclusive, iar cândcineva îndeplinește un oraș se încheie runda și se compară toți jucătorii calificați. Modul Trading Posts adaugă cinci puteri permanente pe care le obții pe măsură ce îndeplinești anumite combinații de cărți. Extensia poate fi combinată cu celălalt modul din cutie și cu alte extensii Splendor compatibile.',
      complexityLabel: 'Ușor',
      categories: ['Extensie', 'Colecție', 'Set collection', 'Strategie'],
      components: [
        '7 plăci de oraș față-verso (14 orașe diferite)',
        '20 de plăci Trading Post (4 copii pentru fiecare dintre cele 5 puteri)',
        '1 piesă nobil suplimentară (3 puncte)',
        '1 regulament',
      ],
      setup: [
        'Configurează jocul de bază Splendor pentru 2–4 jucători. Poți adăuga unul dintre module sau ambele, conform descrierii de mai jos.',
        'Pentru Cities: scoate toți nobilii din joc. Amestecă cele 7 plăci de oraș, alege 3 la întâmplare și așază fiecare cu o parte aleasă aleatoriu în sus; restul plăcilor se scot din joc.',
        'Pentru Trading Posts: formează 5 teancuri de plăci Trading Post, câte unul pentru fiecare dintre cele 5 puteri. Fiecare teanc conține un număr de plăci egal cu numărul de jucători.',
        'Așază teancurile de Trading Post lângă cărțile de bază, sub rândul de nobili sau de orașe, astfel încât să fie vizibile tuturor.',
        'Dacă folosești ambele module, păstrează doar orașele (fără nobili) și verifică la finalul turei mai întâi cerințele pentru Trading Post, apoi cele pentru oraș.',
      ],
      turns: [
        {
          title: '1. Alege acțiunea de bază',
          text: 'În tura ta alegi una dintre acțiunile de bază: ia 3 jetoane de culori diferite, ia 2 jetoane de aceeași culoare dacă sunt cel puțin 4 disponibile, rezervă o carte și ia un aur sau cumpără o carte dezvoltare plătind costul redus de bonusuri.',
        },
        {
          title: '2. Cumpără sau rezervă o carte',
          text: 'Cumpărarea unei cărți îți adaugă prestigiul și bonusul permanent de culoare. Dacă ai puterea potrivită de Trading Post, efectul ei se aplică imediat, de exemplu iei un jeton suplimentar după achiziție sau folosești aurul ca resursă dublă.',
        },
        {
          title: '3. Verifică nobilii sau orașele',
          text: 'În jocul standard, la finalul turei verifici dacă îndeplinești cerințele unui nobil. În modul Cities nu se folosesc nobili: verifici dacă ai prestigiul și cărțile cerute de oricare dintre cele 3 orașe vizibile.',
        },
        {
          title: '4. Obține un Trading Post',
          text: 'La finalul turei, după verificarea nobilului (sau a orașului, dacă ambele module sunt în joc), verifici dacă îndeplinești cerințele unei plăci Trading Post pe care nu o ai deja. Dacă da, iei una singură și o pui în fața ta; puterea ei rămâne activă până la finalul jocului.',
        },
        {
          title: '5. Declanșează finalul jocului',
          text: 'Fără Cities, jocul se încheie la 15 prestigiu ca de obicei; puterea de 5 verzi poate declanșa și ea finalul. Cu Cities, când un jucător îndeplinește un oraș, se încheie runda curentă, apoi se compară toți jucătorii care îndeplinesc un oraș.',
        },
      ],
      rules: [
        {
          title: 'Cities: reguli revizuite',
          text: 'Nu se folosesc nobili; se aleg 3 plăci de oraș cu parte aleatorie. Un oraș cere un anumit prestigiu și anumite cărți de culoare, iar cerințele de 4, 5 sau 6 cărți de aceeași culoare nu pot folosi culoarea deja cerută explicit pe aceeași placă. Când un jucător îndeplinește un oraș, se termină runda; la finalul ei, toți jucătorii care îndeplinesc orice oraș sunt comparați, chiar dacă mai mulți folosesc același oraș.',
        },
        {
          title: 'Trading Posts: cele cinci puteri',
          text: '3 roșii + 1 alb => imediat după cumpărarea unei cărți, înainte de a o înlocui, iei orice 1 jeton, cu excepția aurului; poate fi un jeton tocmai cheltuit. 2 albi => după ce iei 2 jetoane de aceeași culoare, iei 1 jeton de altă culoare (fără aur). 3 negri => când rezervi din unul dintre cele 3 teancuri, tragi 2 cărți, păstrezi 1 ca rezervă și pui pe cealaltă în josul teancului. 3 albastre + 1 negru => când cumperi, fiecare aur valorează 2 jetoane de aceeași culoare. 5 verzi => primești 1 prestigiu pentru fiecare Trading Post pe care îl ai, inclusiv acesta.',
        },
        {
          title: 'Cum se obțin și se folosesc puterile',
          text: 'Poți lua maximum 1 plasă Trading Post pe tură și nu poți lua o putere pe care o ai deja. Poți avea mai multe plăci Trading Post în fața ta, iar fiecare putere este permanentă. Puterea de 3 albastre + 1 negru se aplică la plată, dar aurul rămâne valorat 1 jeton pentru limita de 10 jetoane la finalul turei; dacă plătești mai mult decât costul, nu primești restul înapoi.',
        },
        {
          title: 'Combinarea cu alte extensii',
          text: 'Modul Trading Posts poate fi combinat cu Orient: puterea de 3 negri care trage 2 cărți și rezervă 1 se aplică și celor trei teancuri Orient, iar cele 2 jetoane de aur virtual din Orient pot fi folosite cu puterea care dublează valoarea aurului. Dacă arunci o carte și nu mai îndeplinești cerința unei plăci Trading Post deja obținute, păstrezi totuși placa.',
        },
        {
          title: 'Finalul jocului și departajarea',
          text: 'Cu Cities, la finalul rundei în care cineva a îndeplinit un oraș, câștigă jucătorul calificat cu cele mai multe puncte de prestigiu; la egalitate câștigă cel cu mai puține cărți în fața sa, iar dacă egalitatea persistă, victoria se împarte. Când se joacă ambele module, verifică Trading Post înainte de oraș.',
        },
      ],
      scoring: [
        'Punctajul de bază: prestigiul cărților și al nobililor; la 15 prestigiu se încheie runda curentă, iar la egalitate câștigă jucătorul cu mai puține cărți.',
        'Cu Cities, câștigătorul este ales dintre jucătorii care îndeplinesc un oraș la finalul rundei, după prestigiu, apoi după numărul mai mic de cărți; dacă rămân egali, împart victoria.',
        'Puterea de 5 verzi adaugă 1 prestigiu pentru fiecare Trading Post deținut, inclusiv ea însăși, și poate declanșa finalul jocului.',
        'Celelalte puteri Trading Post nu oferă puncte direct, ci resurse și acțiuni mai eficiente; cărțile și nobiliii se punctează în continuare normal.',
      ],
      tips: [
        'În Cities, urmărește cele trei orașe și construiește către cerințele exacte; nu te baza doar pe acumularea de prestigiu.',
        'Puterea de 2 albi este foarte puternică la început: la fiecare acțiune de 2 jetoane identice primești un al treilea jeton de altă culoare.',
        'Puterea de 3 negri te ajută să cauți o culoare anume atunci când rezervi orbește, iar 3 roșii + 1 alb îți oferă un jeton înapoi după fiecare achiziție.',
        'Puterea de 5 verzi valorează tot mai mult pe măsură ce colecționezi Trading Post-uri; ia-o când ai deja mai multe plăci.',
        'Când combini Cities cu Trading Posts, verifică mai întâi cerințele de Trading Post și folosește puterile ca să atingi mai repede orașul țintă.',
      ],
      mistakes: [
        'Să crezi că orașele din această versiune sunt exclusive ca în Cities of Splendor 2017; toți jucătorii care îndeplinesc cerințele unui oraș sunt comparați la finalul rundei.',
        'Să iei mai mult de o placă Trading Post pe tură sau o putere pe care o ai deja.',
        'Să uiți că puterea de 3 roșii + 1 alb nu se aplică în tura în care ocupi puterea și că jetonul luat nu poate fi aur.',
        'La puterea de 3 negri, să arăți cărțile trase sau să pui cartea nefolosită în alt loc decât în josul teancului din care ai tras.',
        'La puterea de 3 albastre + 1 negru, să crezi că aurul cheltuit valorează 2 și pentru limita de 10 jetoane sau că primești înapoi jetoanele plătite în plus.',
      ],
      variants: [
        'Joacă doar modul Cities cu jocul de bază, pentru o cursă spre obiective de oraș și o condiție de victorie diferită.',
        'Joacă doar modul Trading Posts cu jocul de bază, pentru puteri permanente și un motor de resurse mai puternic.',
        'Combină ambele module între ele și/sau cu alte extensii Splendor compatibile, respectând regulile de verificare și înlocuire comune.',
      ],
      note:
        'Necesită jocul de bază Splendor; nu este o extensie independentă. Conține două module — Cities și Trading Posts — care pot fi jucate individual cu jocul de bază sau combinate între ele și cu alte extensii Splendor compatibile.',
    },
    en: {
      name: 'Splendor: The Silk Road',
      aliases: [
        'splendor silk road',
        'splendor the silk road',
        'silk road splendor',
        'splendor silk road expansion',
        'splendor drumul matasii',
        'splendor trading posts',
        'splendor cities 2024',
        'splendor orase',
      ],
      tagline: 'Two new Splendor modules: revised city objectives and trading posts with permanent powers.',
      description:
        'Splendor: The Silk Road adds two modules for the base game that can be played separately or together. Cities revises city objectives: there are no exclusive tiles anymore, and when someone fulfills a city the round finishes and all qualifying players are compared. Trading Posts adds five permanent powers earned by meeting specific card combinations. The expansion can be combined with the other module in the box and with other compatible Splendor expansions.',
      complexityLabel: 'Easy',
      categories: ['Expansion', 'Collection', 'Set collection', 'Strategy'],
      components: [
        '7 double-sided city tiles (14 different cities)',
        '20 Trading Post tiles (4 copies of each of the 5 powers)',
        '1 extra Noble tile (3 points)',
        '1 rulebook',
      ],
      setup: [
        'Set up the Splendor base game for 2–4 players. You may add one module or both, as described below.',
        'For Cities: remove all Noble tiles from play. Shuffle the 7 city tiles, randomly choose 3, and place each with a random side face up; return the remaining tiles to the box.',
        'For Trading Posts: form 5 stacks of Trading Post tiles, one for each of the 5 powers. Each stack contains a number of tiles equal to the number of players.',
        'Place the Trading Post stacks near the base cards, below the Noble or City row, so that everyone can see them.',
        'If using both modules, keep only the Cities (no Nobles) and at the end of each turn check Trading Post requirements first and City requirements afterward.',
      ],
      turns: [
        {
          title: '1. Choose a base action',
          text: 'On your turn choose one of the base actions: take 3 gem tokens of different colors, take 2 tokens of the same color if at least 4 are available, reserve a card and take a gold token, or purchase a development card at the cost reduced by your bonuses.',
        },
        {
          title: '2. Purchase or reserve a card',
          text: 'Buying a card adds its prestige and permanent color bonus. If you own the matching Trading Post power, apply it immediately, for example taking an extra token after a purchase or using gold as a double-value resource.',
        },
        {
          title: '3. Check Nobles or Cities',
          text: 'In standard play, check at turn end whether you meet a Noble requirement. In Cities, Nobles are not used: instead check whether you have the prestige and cards required by any of the 3 face-up cities.',
        },
        {
          title: '4. Gain a Trading Post',
          text: 'At the end of your turn, after checking for a Noble (or a City when both modules are in play), check whether you meet the requirements of a Trading Post tile you do not already have. If you do, take exactly one and place it in front of you; its power lasts until the end of the game.',
        },
        {
          title: '5. Trigger the end of the game',
          text: 'Without Cities, the game ends at 15 prestige as usual; the 5 green power can also trigger the end. With Cities, when a player fulfills a city, finish the current round, then compare all players who fulfill a city.',
        },
      ],
      rules: [
        {
          title: 'Cities: revised rules',
          text: 'No Nobles are used; choose 3 city tiles with random sides. A city requires a set prestige total and specific colored cards, and a 4, 5, or 6 same-color requirement cannot use a color already named on that tile. When a player fulfills a city, finish the round; at round end, all players who fulfill any city are compared, even if several qualify for the same city.',
        },
        {
          title: 'Trading Posts: the five powers',
          text: '3 red + 1 white => immediately after purchasing any card, before replacing it, take any 1 non-gold token, which may be one you just spent. 2 white => after taking 2 tokens of the same color, take 1 token of another color (no gold). 3 black => when reserving from one of the 3 decks, draw the top 2 cards, keep 1 as your reserve, and put the other on the bottom of that deck. 3 blue + 1 black => when purchasing, each gold you spend is worth 2 tokens of the same color. 5 green => gain 1 prestige for each Trading Post you own, including this one.',
        },
        {
          title: 'Gaining and using Trading Posts',
          text: 'You may take at most 1 Trading Post tile per turn and cannot take a power you already own. You may have several Trading Post tiles in front of you, and each power is permanent. The 3 blue + 1 black power applies when paying, but gold still counts as 1 token toward the 10-token limit at turn end; if you overpay, you do not get the extra back.',
        },
        {
          title: 'Combining with other expansions',
          text: 'Trading Posts can be combined with Orient: the 3 black power that draws 2 cards and reserves 1 applies to all three Orient decks, and the 2 virtual gold pieces from Orient can be used with the power that doubles gold value. If discarding a card means you no longer meet a Trading Post requirement, you still keep the tile.',
        },
        {
          title: 'End of game and tiebreaks',
          text: 'With Cities, at the end of the round in which someone fulfills a city, the qualifying player with the most prestige wins; on a tie, the player with fewer cards in their play area wins; if still tied, the victory is shared. When both modules are used, check Trading Posts before Cities.',
        },
      ],
      scoring: [
        'Base scoring: prestige from cards and Nobles; reaching 15 prestige finishes the current round, and ties go to the player with fewer cards.',
        'With Cities, the winner is chosen among players who fulfill a city at the end of the round, by most prestige and then fewest cards; if still tied, they share the victory.',
        'The 5 green power adds 1 prestige for each Trading Post owned, including itself, and can trigger the end of the game.',
        'The other Trading Post powers give no direct points, only resources and more efficient actions; cards and Nobles still score normally.',
      ],
      tips: [
        'In Cities, watch all three cities and build toward their exact requirements; do not rely on prestige alone.',
        'The 2 white power is very strong early: every time you take 2 tokens of one color, you also get a third token of another color.',
        'The 3 black power helps you dig for a needed color when reserving blindly, while 3 red + 1 white refunds a token after every purchase.',
        'The 5 green power gets better as you collect more Trading Posts; take it once you already own several tiles.',
        'When combining Cities with Trading Posts, check Trading Post requirements first and use the powers to reach your target city faster.',
      ],
      mistakes: [
        'Assuming cities work like the exclusive cities in Cities of Splendor 2017; in this version all players who qualify for a city are compared at round end.',
        'Taking more than one Trading Post tile per turn or taking a power you already own.',
        'Forgetting that the 3 red + 1 white power does not apply on the turn you take it and that its token cannot be gold.',
        'With 3 black, showing the two drawn cards or putting the unwanted card anywhere other than the bottom of the deck you drew from.',
        'With 3 blue + 1 black, thinking spent gold counts as 2 toward the 10-token limit or that overpaid tokens are returned.',
      ],
      variants: [
        'Play only the Cities module with the base game for a race toward city objectives and a different victory condition.',
        'Play only the Trading Posts module with the base game for permanent powers and a stronger resource engine.',
        'Combine both modules with each other and/or with other compatible Splendor expansions, following their shared checking and replacement rules.',
      ],
      note:
        'Requires the Splendor base game; this is not standalone. It contains two modules — Cities and Trading Posts — that can be played individually with the base game or combined with each other and with other compatible Splendor expansions.',
    },
  },
  {
    slug: 'splendor-sun-never-sets',
    players: { min: 2, max: 4 },
    playTime: { min: 30, max: 45 },
    age: 10,
    year: 2024,
    designer: 'Marc André',
    publisher: 'Space Cowboys',
    complexity: 2,
    artKey: 'gems',
    palette: { bg: '#a34a3a', accent: '#f2c14e', ink: '#2e130f', soft: '#fbeee9' },
    youtube: {
      id: 'UOn5_mwhNmg',
      title: 'Splendor: The Sun Never Sets, Rules overview of the 2 expansions for Splendor',
      channel: 'Game4LifeBG',
    },
    ro: {
      name: 'Splendor: The Sun Never Sets',
      aliases: [
        'splendor sun never sets',
        'splendor soarele nu apune',
        'splendor soarele nu apune niciodată',
        'splendor soarele nu apune niciodata',
        'the sun never sets splendor',
        'splendor orient 2024',
        'splendor strongholds 2024',
        'splendor orient și strongholds',
        'splendor orient strongholds',
        'splendor fortărețe',
        'splendor intarite',
        'splendor expansiune 2024',
      ],
      tagline: 'Orientul revizuit cu 30 de cărți și Strongholds cu fortărețe pentru Splendor.',
      description:
        'Splendor: The Sun Never Sets conține două module pentru jocul de bază: The Orient și The Strongholds. The Orient aduce 30 de cărți cu efecte imediate, două vizibile la fiecare nivel lângă cele patru cărți de bază, inclusiv aur virtual, asocieri de bonusuri, cărți gratuite de nivel inferior și achiziții prin aruncarea a două cărți. The Strongholds aduce câte trei fortărețe pentru fiecare jucător, care ocupă cărțile vizibile și permit o achiziție suplimentară prin Conquest atunci când toate trei sunt pe aceeași carte. Modulele pot fi jucate separat sau împreună, cu jocul de bază.',
      complexityLabel: 'Ușor',
      categories: ['Extensie', 'Colecție', 'Set collection', 'Strategie'],
      components: [
        '30 de cărți Orient (10 pentru fiecare nivel)',
        '12 fortărețe (3 pe culoare)',
        '1 piesă nobil suplimentară (3 puncte)',
        '1 regulament',
      ],
      setup: [
        'Configurează jocul de bază Splendor pentru 2–4 jucători. Poți adăuga unul sau ambele module din această cutie.',
        'Pentru The Orient: amestecă separat cele trei teancuri de câte 10 cărți Orient, apoi scoate câte 2 cărți cu fața în sus la dreapta cărților de bază de același nivel, lăsând un spațiu între ele.',
        'Pune teancul de cărți Orient rămas pentru fiecare nivel în partea dreaptă a rândului său, lângă cele 2 cărți vizibile; la începutul fiecărei ture rândul trebuie să aibă 4 cărți de bază și 2 Orient vizibile, dacă teancul nu s-a epuizat.',
        'Pentru The Strongholds: fiecare jucător primește 3 fortărețe de aceeași culoare și le așază în fața sa, în zona de joc.',
        'Completează configurarea de bază: jetoane, nobili, primul jucător și limita de 10 jetoane la finalul turei. Dacă folosești ambele module, aplică simultan cele două configurări.',
      ],
      turns: [
        {
          title: '1. Alege acțiunea de bază',
          text: 'În tura ta alegi una dintre acțiunile de bază Splendor: ia 3 jetoane de culori diferite, ia 2 jetoane de aceeași culoare dacă sunt cel puțin 4, rezervă o carte și ia un aur sau cumpără o carte dezvoltare.',
        },
        {
          title: '2. Cumpără sau rezervă o carte',
          text: 'Cumpărarea unei cărți îți aduce prestigiu și un bonus permanent; rezervarea îți dă un jeton aur. În Orient, fiecare rând are 4 cărți de bază și 2 cărți Orient vizibile, iar orice carte cumpărată sau rezervată se înlocuiește din teancul ei corespunzător.',
        },
        {
          title: '3. Aplică efectele Orient',
          text: 'Unele cărți Orient au efecte imediate când sunt cumpărate: 2 aur virtuali pentru achiziția curentă, asocierea permanentă la o carte cu bonus, luarea gratuită a unei cărți de nivel inferior, 2 bonusuri de aceeași culoare sau achiziția prin aruncarea a 2 cărți de culoarea indicată. Aplică efectul înainte de a înlocui cărțile din piață.',
        },
        {
          title: '4. Realizează acțiunea Strongholds',
          text: 'De fiecare dată când cumperi o carte, înainte de a o înlocui, fie plasezi sau muți una dintre fortărețele tale pe o carte vizibilă fără fortăreață adversă (poți suprapune peste 1–2 fortărețe proprii), fie elimini singura fortăreață a unui adversar de pe o carte.',
        },
        {
          title: '5. Verifică nobilii și Conquest',
          text: 'La finalul turei verifici dacă primești un nobil și respecți limita de 10 jetoane. Dacă toate cele 3 fortărețe ale tale sunt pe o singură carte, poți folosi Conquest după acțiunea normală pentru a cumpăra acea carte la costul obișnuit; această achiziție are loc înainte de verificarea numărului de jetoane și înainte de vizita nobilului.',
        },
      ],
      rules: [
        {
          title: 'The Orient: piața și înlocuirea',
          text: 'La începutul fiecărei ture, fiecare nivel are 4 cărți de bază și 2 cărți Orient vizibile, dacă teancurile nu s-au epuizat. Cărțile cumpărate sau rezervate se înlocuiesc din teancul lor de bază sau Orient, nu din alt rând sau alt teanc. Cărțile Orient păstrează regulile de bază, cu excepția efectelor descrise pe ele.',
        },
        {
          title: 'Orient nivelul 1',
          text: 'O carte de nivel 1 nu are culoare. În timpul acțiunii „Cumpără o carte dezvoltare” o poți arunca din zona ta pentru a obține 2 jetoane de aur virtual, care trebuie folosite în acea achiziție; pot înlocui aceeași culoare de două ori sau două culori diferite, iar dacă folosești doar unul, al doilea se pierde. Alternativ, o carte de nivel 1 se poate asocia permanent cu o carte deja deținută care are bonus: pentru tot restul jocului, culoarea și bonusul ei sunt considerate identice cu cele ale cărții alese. Nu poți cumpăra o astfel de carte dacă nu ai deja o carte cu bonus, iar alegerea se face înainte de a trage înlocuitorul.',
        },
        {
          title: 'Orient nivelurile 2 și 3',
          text: 'O carte de nivel 2 cu efect de asociere se asociază întâi cu o carte a ta, apoi îți permite să iei gratuit o carte vizibilă de nivel 1 din piață, de bază sau Orient, fără a plăti costul, aplicându-i efectele; această a doua carte nu contează ca achiziție. Alt tip de nivel 2 oferă 2 bonusuri de culoarea indicată și contează în continuare ca o singură carte. Nivelul 3 poate lua gratuit o carte vizibilă de nivel 2 sau poate fi cumpărat aruncând 2 cărți de culoarea indicată din zona ta în loc să plătești jetoane; arunci prioritar cărțile considerate de acea culoare și păstrezi nobilii, chiar dacă nu mai îndeplinești cerințele lor.',
        },
        {
          title: 'The Strongholds: plasare și ocupație',
          text: 'La fiecare achiziție, înainte de a înlocui cartea, fie plasezi sau muți o fortăreață proprie pe o carte vizibilă care nu are fortăreața unui adversar, fie elimini exact o fortăreață a unui adversar de pe o carte. O carte cu fortăreață poate fi cumpărată sau rezervată doar de jucătorul care și-a plasat fortărețele acolo; când o cumperi sau o rezervi, îți iei fortărețele înapoi. Fortărețele pot fi plasate și pe cărțile Orient.',
        },
        {
          title: 'Conquest și combinații',
          text: 'Când toate cele 3 fortărețe ale tale sunt pe o singură carte, după acțiunea standard poți cumpăra acea carte plătind costul obișnuit, îți iei fortărețele înapoi și înlocuiești cartea; Conquest are loc înainte de verificarea limitei de 10 jetoane și înainte de nobil. Poți folosi jetoanele obținute în tură sau efectele cărților pentru plată. O carte cu fortăreața unui adversar nu poate fi luată gratuit prin efectul unei cărți Orient, iar o carte Orient care oferă o a doua carte gratuită nu permite plasarea unei fortărețe pentru acea a doua carte, fiindcă nu este o achiziție.',
        },
      ],
      scoring: [
        'Punctajul de bază: prestigiul cărților și al nobililor; la 15 prestigiu se încheie runda curentă, iar la egalitate câștigă jucătorul cu mai puține cărți dezvoltare.',
        'Cărțile Orient păstrează punctele de prestigiu tipărite; cele asociate contribuie la bonusuri ca și cartea cu care sunt asociate, iar cărțile cu 2 bonusuri contează în continuare ca o singură carte.',
        'Fortărețele nu oferă puncte de victorie directe; ele blochează accesul adversarilor la cărți și facilitează achiziții suplimentare prin Conquest.',
        'La finalul rundei declanșate de atingerea a 15 prestigiu, câștigătorul este jucătorul cu cele mai multe puncte de prestigiu, departajat de numărul mai mic de cărți dezvoltare.',
      ],
      tips: [
        'În Orient, păstrează o carte de nivel 1 cu 2 aur virtuali pentru o achiziție scumpă: poate plăti aceeași culoare de două ori sau două culori diferite.',
        'Asocierea unei cărți de nivel 1 la o carte cu bonus îți mărește permanent un bonus de culoare și poate accelera nobilii sau achizițiile mari.',
        'Cărțile de nivel 2 cu 2 bonusuri sunt foarte eficiente: oferă dublu bonus, dar ocupă un singur loc în numărul de cărți pentru departajare.',
        'În Strongholds, strânge cele 3 fortărețe pe o carte valoroasă pentru Conquest și reține că poți plăti cu jetoanele obținute în aceeași tură înainte de verificarea limitei de 10.',
        'Când adversarul are o fortăreață pe o carte pe care vrei să o iei gratuit cu Orient, nu poți lua cartea; plănuiește în jurul acestei blocări.',
      ],
      mistakes: [
        'Să cauți cărți Orient care rezervă un nobil; această abilitate din versiunea 2017 nu mai există în Orientul din 2024.',
        'Să crezi că cei 2 aur virtuali de pe cartea de nivel 1 rămân după achiziție sau contează pentru limita de jetoane; sunt folosiți doar în acea achiziție, apoi cartea se aruncă.',
        'La nivelul 3, să încerci să plătești cu jetoane sau să arunci cărți rezervate; trebuie să arunci 2 cărți de culoarea indicată din zona ta, iar cărțile asociate de acea culoare se aruncă prioritar.',
        'În Strongholds, să plasezi o fortăreață peste adversar, să elimini un adversar cu 2–3 fortărețe sau să crezi că efectul Orient care ia o carte gratuită permite plasarea unei fortărețe.',
        'Să uiți că o carte cu fortăreața unui adversar nu poate fi luată gratuit cu o carte Orient sau să verifici nobilul înainte de a rezolva Conquest.',
      ],
      variants: [
        'Joacă doar modul The Orient cu jocul de bază, pentru un rând de piață mai mare și efecte speciale de carte.',
        'Joacă doar modul The Strongholds cu jocul de bază, pentru ocupație, interacțiune și achiziții suplimentare prin Conquest.',
        'Combină cele două module între ele și/sau cu alte extensii Splendor compatibile, respectând regulile speciale de interacțiune dintre Orient și Strongholds.',
      ],
      note:
        'Necesită jocul de bază Splendor; nu este o extensie independentă. Conține două module — The Orient și The Strongholds — care pot fi jucate individual cu jocul de bază sau combinate între ele și cu alte extensii Splendor compatibile.',
    },
    en: {
      name: 'Splendor: The Sun Never Sets',
      aliases: [
        'splendor sun never sets',
        'splendor the sun never sets',
        'the sun never sets splendor',
        'splendor orient 2024',
        'splendor strongholds 2024',
        'splendor orient and strongholds',
        'splendor soarele nu apune',
        'splendor strongholds',
        'splendor fortarete',
      ],
      tagline: 'A revised Orient with 30 cards and Strongholds with towers for Splendor.',
      description:
        'Splendor: The Sun Never Sets contains two modules for the base game: The Orient and The Strongholds. The Orient adds 30 cards with immediate effects, with two face up at each level next to the four base cards, including virtual gold, bonus associations, free lower-level cards, and purchases paid by discarding two cards. The Strongholds gives each player three strongholds that claim face-up cards and enable an extra Conquest purchase when all three stand on one card. The modules can be played separately or together with the base game.',
      complexityLabel: 'Easy',
      categories: ['Expansion', 'Collection', 'Set collection', 'Strategy'],
      components: [
        '30 Orient cards (10 per level)',
        '12 strongholds (3 per color)',
        '1 extra Noble tile (3 points)',
        '1 rulebook',
      ],
      setup: [
        'Set up the Splendor base game for 2–4 players. You may add one or both modules from this box.',
        'For The Orient: shuffle the three 10-card Orient decks separately, then reveal 2 cards face up to the right of the matching base cards at each level, leaving a gap between them.',
        'Place each remaining Orient deck at the far right of its row, next to its 2 face-up cards; at the start of each turn a row should have 4 base cards and 2 face-up Orient cards unless its deck is depleted.',
        'For The Strongholds: each player takes 3 strongholds of one color and places them in their play area.',
        'Complete the base setup: tokens, Nobles, first player, and the 10-token limit at turn end. If using both modules, apply both setups together.',
      ],
      turns: [
        {
          title: '1. Choose a base action',
          text: 'On your turn choose one of the base Splendor actions: take 3 gem tokens of different colors, take 2 tokens of the same color if at least 4 are available, reserve a card and take a gold token, or purchase a development card.',
        },
        {
          title: '2. Purchase or reserve a card',
          text: 'Buying a card grants prestige and a permanent bonus; reserving gives a gold token. With Orient, each row has 4 base cards and 2 face-up Orient cards, and any purchased or reserved card is replaced from its matching deck.',
        },
        {
          title: '3. Resolve Orient effects',
          text: 'Some Orient cards have immediate effects when purchased: 2 virtual gold for the current purchase, permanent association with a bonus card, taking a lower-level card for free, 2 bonuses of one color, or buying by discarding 2 cards of the indicated color. Resolve the effect before replacing cards in the display.',
        },
        {
          title: '4. Perform the Strongholds action',
          text: 'Every time you purchase a card, before replacing it, either place or move one of your strongholds onto a face-up card with no opposing stronghold (you may stack on 1–2 of your own strongholds), or remove an opponent single stronghold from a card.',
        },
        {
          title: '5. Check Nobles and Conquest',
          text: 'At turn end check for a Noble visit and respect the 10-token limit. If all 3 of your strongholds are on a single card, you may use Conquest after your normal action to purchase that card at its usual cost; this purchase happens before checking the token limit and before the Noble visit.',
        },
      ],
      rules: [
        {
          title: 'The Orient: display and refill',
          text: 'At the start of each turn, each level has 4 base cards and 2 face-up Orient cards unless a deck is depleted. Purchased or reserved cards are replaced from their own base or Orient deck, never from another row or deck. Orient cards follow the base rules unless their text says otherwise.',
        },
        {
          title: 'Orient level 1',
          text: 'A level 1 Orient card has no color. During the Purchase a Development Card action, you may discard it from your play area to gain 2 virtual gold that must be used during that purchase; they can replace the same color twice or two different colors, and if only one is used the second is lost. Alternatively, a level 1 card can be permanently associated with a card you own that has a bonus: for the rest of the game its color and bonus are considered the same as the chosen card. You cannot buy it without already owning a bonus card, and you choose before drawing the replacement.',
        },
        {
          title: 'Orient levels 2 and 3',
          text: 'A level 2 card with the associate effect first associates with one of your cards, then lets you take a face-up level 1 card from the display, base or Orient, for free without paying its cost and apply its effects; this second card is not a purchase. The other level 2 type grants 2 bonuses of the indicated color and still counts as only 1 card. A level 3 card can take a face-up level 2 card for free, or be purchased by discarding 2 cards of the indicated color from your play area instead of paying tokens; discard cards considered that color first and keep your Nobles even if you no longer meet their requirements.',
        },
        {
          title: 'The Strongholds: placement and occupation',
          text: 'With every purchase, before replacing the card, either place or move one of your strongholds onto a face-up card with no opposing stronghold, or remove exactly one opponent stronghold from a card. A card with a stronghold can only be purchased or reserved by the player who placed strongholds there; when you buy or reserve it, take your strongholds back. Strongholds may also be placed on Orient cards.',
        },
        {
          title: 'Conquest and combinations',
          text: 'When all 3 of your strongholds are on a single card, after your standard action you may purchase that card at its usual cost, take back your strongholds, and replace the card; Conquest happens before the 10-token check and before the Noble visit. You may spend tokens gained during the turn or triggered by card effects. A card with an opponent stronghold cannot be taken for free by an Orient card effect, and an Orient card that grants a second card for free does not allow placing a stronghold for that second card because it is not a purchase.',
        },
      ],
      scoring: [
        'Base scoring: prestige from cards and Nobles; reaching 15 prestige finishes the current round, and ties go to the player with fewer development cards.',
        'Orient cards keep their printed prestige; associated cards contribute bonuses as the chosen card, and cards with 2 bonuses still count as only 1 card.',
        'Strongholds have no direct victory points; they block opponents from cards and enable extra purchases through Conquest.',
        'At the end of the round triggered by reaching 15 prestige, the player with the most prestige wins, with fewest development cards as the tiebreaker.',
      ],
      tips: [
        'In Orient, save a level 1 card with 2 virtual gold for a big purchase: it can pay the same color twice or two different colors.',
        'Associating a level 1 card with a bonus card permanently increases one color bonus and can accelerate Nobles or expensive purchases.',
        'Level 2 cards giving 2 bonuses are very efficient: they provide a double bonus while taking only one card slot for tiebreaks.',
        'In Strongholds, stack all 3 strongholds on a valuable card for Conquest, and remember you can pay with tokens gained during the same turn before the 10-token check.',
        'If an opponent has a stronghold on a card you want to take for free with Orient, you cannot take it; plan around that block.',
      ],
      mistakes: [
        'Looking for Orient cards that reserve a Noble; that ability from the 2017 version is not part of the 2024 Orient module.',
        'Thinking the 2 virtual gold from a level 1 card carry over after the purchase or count toward the token limit; they are used only for that purchase, then the card is discarded.',
        'At level 3, trying to pay with tokens or discard reserved cards; you must discard 2 cards of the indicated color from your play area, prioritizing associated cards considered that color.',
        'With Strongholds, placing on an opponent, trying to remove an opponent with 2–3 strongholds, or thinking a free Orient card effect allows a stronghold placement.',
        'Forgetting that a card with an opponent stronghold cannot be taken for free by an Orient card, or checking for a Noble before resolving Conquest.',
      ],
      variants: [
        'Play only The Orient module with the base game for a larger card display and special card effects.',
        'Play only The Strongholds module with the base game for occupation, interaction, and extra Conquest purchases.',
        'Combine the two modules with each other and/or with other compatible Splendor expansions, following the special Orient and Strongholds interaction rules.',
      ],
      note:
        'Requires the Splendor base game; this is not standalone. It contains two modules — The Orient and The Strongholds — that can be played individually with the base game or combined with each other and with other compatible Splendor expansions.',
    },
  },
  {
    slug: 'exploding-kittens-imploding',
    players: { min: 2, max: 5 },
    playTime: { min: 15, max: 25 },
    age: 7,
    year: 2015,
    designer: 'Exploding Kittens',
    publisher: 'Exploding Kittens',
    complexity: 1,
    artKey: 'kittens',
    palette: { bg: '#3a3f58', accent: '#ff8a5c', ink: '#141726', soft: '#eef0f8' },
    youtube: {
      id: 'txHH2TvIXn8',
      title: 'how to play Exploding Kittens - Imploding Kittens',
      channel: 'The Game Reporter',
    },
    ro: {
      name: 'Exploding Kittens: Imploding Kittens',
      aliases: [
        'imploding kittens',
        'exploding kittens imploding',
        'exploding kittens imploding kittens',
        'exploding kittens extensia imploding',
        'expansiunea imploding kittens',
        'imploding kittens expansion',
        'pisici explozive imploding',
        'pisicile explozive imploding',
        'exploding kittens expansion 1',
        'imploding',
      ],
      tagline: '20 de cărți noi, pisica Imploding care nu poate fi defuzată și conul rușinii.',
      description:
        'Imploding Kittens este prima extensie pentru Exploding Kittens și adaugă 20 de cărți plus un Cone of Shame fizic pentru indicarea direcției de joc. Noutatea centrală este pisica Imploding: când este trasă cu fața în jos, o pui înapoi în teanc cu fața în sus, fără a te salva cu Defuse; când este trasă cu fața în sus, explodezi imediat și nu poate fi oprită cu Defuse sau Nope. Extensia adaugă și cărți Reverse, Draw from the Bottom, Feral Cat, Alter the Future (3x) și Targeted Attack (2x), care pot întoarce direcția, schimba ținta atacurilor sau privi și reordona primele trei cărți.',
      complexityLabel: 'Ușor',
      categories: ['Petrecere', 'Card game', 'Extensie', 'Familie'],
      components: [
        '1 carte Imploding Kitten',
        '4 cărți Reverse',
        '4 cărți Draw from the Bottom',
        '4 cărți Feral Cat și 4 cărți Alter the Future (3x)',
        '3 cărți Targeted Attack (2x)',
        '1 Cone of Shame fizic pentru indicarea direcției de joc',
      ],
      setup: [
        'Este necesar jocul de bază Exploding Kittens. Amestecă cele 20 de cărți ale extensiei în pachetul de bază, cu excepția cazului în care regulile de configurare cer separarea pisicilor.',
        'Scoate din pachet toate cărțile Exploding Kitten și toate Defuse. Dă fiecărui jucător câte 1 Defuse; amestecă înapoi în teanc 2 dintre Defusele rămase (sau câte rămân, dacă sunt mai puține) și scoate restul din joc.',
        'Amestecă pachetul, apoi dă fiecărui jucător câte 7 cărți cu fața în jos; cu Defusele primite, fiecare are 8 cărți în mână. Păstrează mâna secretă.',
        'Introdu în teanc pisica Imploding și atâtea Exploding Kittens cât este necesar pentru ca numărul total de pisici (Imploding + Exploding) să fie cu 1 mai mic decât numărul jucătorilor. Scoate Exploding Kittens în plus.',
        'Amestecă teancul și pune-l cu fața în jos în centru. Așază Cone of Shame la îndemână, alege primul jucător și joacă în sensul acelor de ceasornic.',
      ],
      turns: [
        {
          title: '1. Joacă cărți sau pasează',
          text: 'În tura ta poți juca oricâte cărți vrei, în orice ordine, sau poți să nu joci nicio carte. Cărțile cu efecte speciale se aplică imediat, iar lanțurile de Nope pot anula sau anula anulări, conform regulilor de bază.',
        },
        {
          title: '2. Termină tura trăgând o carte',
          text: 'Dacă nu ai jucat o carte care încheie tura fără să tragi, tragi cartea de sus a teancului. Dacă este Exploding Kitten, folosești un Defuse pentru a-l pune secret înapoi oriunde în teanc; fără Defuse, ești eliminat.',
        },
        {
          title: '3. Întâlnește pisica Imploding',
          text: 'Dacă tragi Imploding Kitten cu fața în jos, nu folosești Defuse: o pui secret înapoi în teancul de tragere cu fața în sus, oriunde dorești. Când este trasă cu fața în sus, explodezi imediat și ești eliminat; nu poate fi oprită cu Defuse sau Nope.',
        },
        {
          title: '4. Folosește cărțile noi',
          text: 'Reverse întoarce ordinea jocului și încheie tura fără să tragi; Draw from the Bottom încheie tura trăgând cartea de jos; Alter the Future (3x) îți lasă să privești și să rearanjezi primele 3 cărți, apoi continui tura; Feral Cat funcționează doar ca orice carte de pisică fără efect; Targeted Attack îți încheie tura și obligă orice jucător ales, inclusiv pe tine, să joace 2 ture la rând.',
        },
        {
          title: '5. Atacuri și eliminare',
          text: 'Dacă victimă unui Attack sau Targeted Attack joacă o carte de atac, atacurile se cumulează și turele rămase trec la următorul jucător, plus 2 ture suplimentare. Ultimul jucător care nu a explodat câștigă jocul.',
        },
      ],
      rules: [
        {
          title: 'Imploding Kitten',
          text: 'Pisica Imploding are două stări. Când este trasă cu fața în jos, o pui înapoi cu fața în sus, fără Defuse, ascunzând locul ales; când este trasă cu fața în sus, explodezi imediat, fără posibilitatea de a folosi Defuse sau Nope. Dacă este cu fața în sus deasupra teancului și cineva joacă Shuffle, amestecă teancul sub masă pentru a nu ști dacă pisica ajunge din nou deasupra.',
        },
        {
          title: 'Targeted Attack și cumularea',
          text: 'Targeted Attack (2x) îți încheie tura fără să tragi și obligă jucătorul ales, inclusiv tu, să ia 2 ture la rând. Dacă victima joacă orice carte de atac, atacurile se cumulează: următorul jucător preia turele curente și rămase plus 2 ture noi. Dacă victima termină o tură și apoi joacă un atac, transferă doar tura rămasă plus 2.',
        },
        {
          title: 'Reverse, Draw from the Bottom și Feral Cat',
          text: 'Reverse schimbă direcția jocului și încheie tura fără tragere; cu 2 jucători acționează ca Skip, iar după un Attack încheie doar una dintre cele 2 ture. Draw from the Bottom încheie tura trăgând cartea de jos a teancului. Feral Cat poate fi folosită ca orice carte de pisică fără efect, dar nu poate fi folosită ca Shuffle, Attack sau altă carte non-pisică.',
        },
        {
          title: 'Alter the Future și limita de pisici',
          text: 'Alter the Future (3x) îți permite să privești în secret primele 3 cărți, să le rearanjezi cum vrei și să le pui înapoi cu fața în jos; apoi continui tura, deci încă trebuie să tragi la final sau să închei tura printr-o altă carte. Imploding Kitten nu poate fi ținută în mână cu Streaking Kitten; dacă joci cu Streaking, numărul total de pisici (Imploding + Exploding) devine egal cu numărul jucătorilor.',
        },
        {
          title: 'Cone of Shame',
          text: 'Primul jucător care uită a cui este tura sau în ce direcție se joacă devine indicatorul uman de direcție și poartă Cone of Shame pentru restul jocului. Rotește conul astfel încât săgeata să arate direcția corectă; de fiecare dată când se joacă Reverse, rotește conul în noua direcție.',
        },
      ],
      scoring: [
        'Exploding Kittens nu folosește puncte de victorie: câștigă ultimul jucător rămas în joc.',
        'Un jucător este eliminat când trage un Exploding Kitten fără Defuse sau când trage Imploding Kitten cu fața în sus, indiferent de Defuse.',
        'Când un jucător este eliminat, cărțile lui se pun cu fața în jos, iar pisica care l-a eliminat rămâne vizibilă pentru toți.',
        'Jocul se termină imediat când a mai rămas un singur jucător neeliminat; nu există punctaj final sau departajare.',
      ],
      tips: [
        'Cu Alter the Future poți pune o pisică mai adânc în teanc sau poți pregăti următoarea carte pentru tine înainte de a trage.',
        'Când tragi Imploding Kitten cu fața în jos, poți alege locul unde o pui cu fața în sus; pune-o acolo unde îi îngreunezi viața următorului jucător.',
        'Targeted Attack poate viza orice jucător, inclusiv pe tine; uneori merită să îți forțezi propriile ture ca să scapi de o carte sau să eviți o pisică.',
        'Reverse este util ca să închei tura fără să tragi; după un Attack îți scapă doar de una dintre cele două ture.',
        'Feral Cat completează perechi sau triplete de pisici și nu poate fi folosită ca Shuffle, Attack sau altă carte cu efect.',
      ],
      mistakes: [
        'Să încerci să folosești Defuse sau Nope pe Imploding Kitten trasă cu fața în sus; jucătorul explodează imediat.',
        'Să folosești Defuse pe Imploding Kitten trasă cu fața în jos; trebuie doar să o pui înapoi cu fața în sus, fără a te salva.',
        'Să crezi că Reverse după un Attack încheie toate turele victimei sau că Reverse cu 2 jucători nu funcționează ca Skip.',
        'Să tratezi Targeted Attack ca pe un atac doar împotriva altui jucător sau să uiți să cumulezi turele când victima răspunde cu un alt atac.',
        'Să folosești Feral Cat ca pe o carte cu efect sau să uiți că Alter the Future nu încheie tura: după rearanjare continui și trebuie să tragi.',
      ],
      variants: [
        'Mod oficial cu 6 jucători: fișa listează 2–5 jucători, dar cartea Imploding Kitten permite oficial până la 6 jucători cu pachetul de bază.',
        'Meci rapid: înainte de a introduce pisicile, scoate la întâmplare aproximativ o treime din teanc; vei juca cu circa două treimi din pachet.',
        'Combină extensia cu Streaking Kittens și/sau Barking Kittens; cu Streaking, numărul total de pisici devine egal cu numărul jucătorilor.',
      ],
      note:
        'Necesită jocul de bază Exploding Kittens; nu este o extensie independentă. Fișa indică 2–5 jucători conform specificației, deși Imploding Kitten permite oficial până la 6 jucători cu pachetul de bază.',
    },
    en: {
      name: 'Exploding Kittens: Imploding Kittens',
      aliases: [
        'imploding kittens',
        'exploding kittens imploding',
        'exploding kittens imploding kittens',
        'imploding kittens expansion',
        'exploding kittens expansion 1',
        'exploding kittens first expansion',
        'exploding kittens imploding expansion',
        'pisici explozive imploding',
        'pisicile explozive imploding',
      ],
      tagline: '20 new cards, an Imploding Kitten that cannot be defused, and the Cone of Shame.',
      description:
        'Imploding Kittens is the first expansion for Exploding Kittens and adds 20 cards plus a physical Cone of Shame for tracking play direction. Its centerpiece is the Imploding Kitten: drawn face down, you put it back face up without using a Defuse; drawn face up, you explode immediately and it cannot be stopped by Defuse or Nope. The expansion also adds Reverse, Draw from the Bottom, Feral Cat, Alter the Future (3x), and Targeted Attack (2x), which can reverse direction, redirect attacks, or let you view and reorder the top three cards.',
      complexityLabel: 'Easy',
      categories: ['Party', 'Card game', 'Expansion', 'Family'],
      components: [
        '1 Imploding Kitten card',
        '4 Reverse cards',
        '4 Draw from the Bottom cards',
        '4 Feral Cat cards and 4 Alter the Future (3x) cards',
        '3 Targeted Attack (2x) cards',
        '1 physical Cone of Shame direction indicator',
      ],
      setup: [
        'The Exploding Kittens base game is required. Shuffle the 20 expansion cards into the base deck, unless the setup rules call for separating the Kittens.',
        'Remove all Exploding Kitten and Defuse cards from the deck. Deal 1 Defuse to each player; shuffle 2 of the remaining Defuses back into the deck (or as many as remain, if fewer) and remove the rest from the game.',
        'Shuffle the deck and deal 7 cards face down to each player; with the Defuse, each player holds 8 cards. Keep your hand secret.',
        'Insert the Imploding Kitten and enough Exploding Kittens so the total number of Kittens (Imploding + Exploding) is 1 fewer than the number of players. Remove any extra Exploding Kittens.',
        'Shuffle the draw pile and place it face down in the middle. Keep the Cone of Shame nearby, choose a first player, and play clockwise.',
      ],
      turns: [
        {
          title: '1. Play cards or pass',
          text: 'On your turn you may play any number of cards in any order or play none. Action cards resolve immediately, and chains of Nope can cancel actions or cancel other Nopes according to the base rules.',
        },
        {
          title: '2. End your turn by drawing',
          text: 'If you did not play a card that ends your turn without drawing, draw the top card of the deck. If it is an Exploding Kitten, play a Defuse to secretly reinsert it anywhere in the deck; without a Defuse you are eliminated.',
        },
        {
          title: '3. Meet the Imploding Kitten',
          text: 'If you draw the Imploding Kitten face down, do not use a Defuse: secretly put it back into the draw pile face up anywhere you choose. If it is drawn face up, you explode immediately and are out; it cannot be stopped by Defuse or Nope.',
        },
        {
          title: '4. Use the new cards',
          text: 'Reverse flips play order and ends your turn without drawing; Draw from the Bottom ends your turn by drawing the bottom card; Alter the Future (3x) lets you privately view and reorder the top 3 cards, then continue your turn; Feral Cat works only as any powerless Cat card; Targeted Attack ends your turn and makes any chosen player, including yourself, take 2 turns in a row.',
        },
        {
          title: '5. Attacks and elimination',
          text: 'If the victim of an Attack or Targeted Attack plays any Attack card, attacks stack and the remaining turns transfer to the next player plus 2 more turns. The last player who has not exploded wins the game.',
        },
      ],
      rules: [
        {
          title: 'Imploding Kitten',
          text: 'The Imploding Kitten has two states. Drawn face down, you put it back face up without a Defuse and keep the chosen location secret; drawn face up, you explode immediately with no Defuse or Nope allowed. If it is face up on top of the deck and a Shuffle is played, shuffle the deck under the table so nobody knows whether the Kitten returns to the top.',
        },
        {
          title: 'Targeted Attack and stacking',
          text: 'Targeted Attack (2x) ends your turn without drawing and makes the chosen player, including yourself, take 2 turns in a row. If the victim plays any Attack card, attacks stack: the next player takes the current and remaining turns plus 2 new turns. If the victim finishes one turn and then attacks, they pass only the remaining turn plus 2.',
        },
        {
          title: 'Reverse, Draw from the Bottom, and Feral Cat',
          text: 'Reverse changes play direction and ends your turn without drawing; with 2 players it acts as Skip, and after an Attack it ends only one of the 2 owed turns. Draw from the Bottom ends your turn by drawing the bottom card. Feral Cat can be used as any powerless Cat card, but never as Shuffle, Attack, or another non-Cat card.',
        },
        {
          title: 'Alter the Future and Kitten totals',
          text: 'Alter the Future (3x) lets you privately view the top 3 cards, rearrange them in any order, and return them face down; then you continue your turn, so you still must draw or end the turn with another card. The Imploding Kitten cannot be held with Streaking Kitten; if playing with Streaking, the total number of Kittens (Imploding + Exploding) equals the number of players.',
        },
        {
          title: 'Cone of Shame',
          text: 'The first player to forget whose turn it is or which way play is going becomes the human direction indicator and wears the Cone of Shame for the rest of the game. Rotate the cone so its arrow points in the correct direction; whenever Reverse is played, rotate the cone to show the new direction.',
        },
      ],
      scoring: [
        'Exploding Kittens uses no victory points: the last player still in the game wins.',
        'A player is eliminated by drawing an Exploding Kitten without a Defuse, or by drawing the Imploding Kitten face up regardless of Defuse.',
        'When a player is eliminated, their remaining cards go face down and the Kitten that eliminated them stays visible to everyone.',
        'The game ends immediately when only one player remains; there is no final scoring or tiebreak.',
      ],
      tips: [
        'Use Alter the Future to bury a Kitten deeper or set up the next card for yourself before drawing.',
        'When you draw the Imploding Kitten face down, you choose where it goes face up; place it where it makes life hardest for the next player.',
        'Targeted Attack can target anyone, including yourself; sometimes forcing your own extra turns helps you play cards or dodge a Kitten.',
        'Reverse is useful for ending your turn without drawing; after an Attack it only escapes one of your two turns.',
        'Feral Cat completes pairs or triples of Cats and cannot be used as Shuffle, Attack, or another action card.',
      ],
      mistakes: [
        'Trying to use Defuse or Nope on an Imploding Kitten drawn face up; the player explodes immediately.',
        'Using Defuse on an Imploding Kitten drawn face down; you only put it back face up and do not defuse anything.',
        'Thinking Reverse after an Attack ends all the victim turns, or that Reverse with 2 players does not act as Skip.',
        'Treating Targeted Attack as targeting only other players, or forgetting to stack turns when the victim answers with another Attack.',
        'Using Feral Cat as an action card or forgetting Alter the Future does not end your turn: after reordering you continue and must still draw.',
      ],
      variants: [
        'Official 6-player mode: this listing shows 2–5 players, but the Imploding Kitten officially allows up to 6 players with the base game.',
        'Faster game: before inserting the Kittens, randomly remove about one third of the deck; you will play with roughly two thirds of the cards.',
        'Combine with Streaking Kittens and/or Barking Kittens; with Streaking, the total number of Kittens equals the number of players.',
      ],
      note:
        'Requires the Exploding Kittens base game; this is not standalone. The listing shows 2–5 players per specification, although Imploding Kitten officially supports up to 6 players with the base game.',
    },
  },
  {
    slug: 'exploding-kittens-streaking',
    players: { min: 2, max: 5 },
    playTime: { min: 15, max: 25 },
    age: 7,
    year: 2018,
    designer: 'Exploding Kittens',
    publisher: 'Exploding Kittens',
    complexity: 1,
    artKey: 'kittens',
    palette: { bg: '#7a3f8f', accent: '#ffd166', ink: '#24122b', soft: '#f7eefb' },
    youtube: {
      id: 'Em80PxR9tnU',
      title: 'how to play Exploding Kittens - Streaking Kittens',
      channel: 'The Game Reporter',
    },
    ro: {
      name: 'Exploding Kittens: Streaking Kittens',
      aliases: [
        'streaking kittens',
        'exploding kittens streaking',
        'exploding kittens streaking kittens',
        'exploding kittens extensia streaking',
        'expansiunea streaking kittens',
        'streaking kittens expansion',
        'pisici explozive streaking',
        'pisicile explozive streaking',
        'exploding kittens expansion 2',
        'streaking',
      ],
      tagline: '15 cărți noi, pisica Streaking care poate ascunde o pisică Exploding, Super Skip și blestemul Cat Butt.',
      description:
        'Streaking Kittens este a doua extensie pentru Exploding Kittens și aduce 15 cărți, inclusiv o pisică Streaking care îți permite să ții secretă o pisică Exploding în mână fără să explodezi, cât timp Streaking rămâne la tine. Extensia cere să adaugi o pisică Exploding în plus, astfel încât numărul total de pisici să fie egal cu numărul jucătorilor. Noile cărți includ Super Skip, See the Future (5x), Alter the Future (5x), Swap Top and Bottom, Garbage Collection, Catomic Bomb, Mark și Curse of the Cat Butt.',
      complexityLabel: 'Ușor',
      categories: ['Petrecere', 'Card game', 'Extensie', 'Familie'],
      components: [
        '1 carte Streaking Kitten și 1 carte Exploding Kitten',
        '1 carte Super Skip',
        '1 carte See the Future (5x) și 1 carte Alter the Future (5x)',
        '3 cărți Swap Top and Bottom și 1 carte Garbage Collection',
        '1 carte Catomic Bomb și 3 cărți Mark',
        '2 cărți Curse of the Cat Butt și regulament',
      ],
      setup: [
        'Este necesar jocul de bază Exploding Kittens. Scoate din pachet pisicile Exploding și cărțile Defuse, conform regulilor de bază.',
        'Scoate separat cele 2 pisici din extensie: Streaking Kitten rămâne în joc, iar Exploding Kitten din extensie se pune deoparte pentru pasul de introducere a pisicilor.',
        'Dă fiecărui jucător câte 1 Defuse. Amestecă Defusele rămase împreună cu cele 14 cărți rămase din Streaking Kittens în pachetul principal; pune înapoi în teanc 2 dintre Defusele în plus (sau câte rămân) și scoate restul.',
        'Dă fiecărui jucător câte 7 cărți cu fața în jos; împreună cu Defusele, fiecare are 8 cărți. Introdu în teanc atâtea pisici Exploding încât numărul total de pisici să fie egal cu numărul jucătorilor, adică cu 1 mai mult decât în jocul normal; scoate Exploding Kittens în plus.',
        'Amestecă teancul, pune-l cu fața în jos în centru, alege primul jucător și joacă normal. Dacă folosești și Imploding Kittens, numărul total de pisici (Imploding + Exploding) trebuie să fie egal cu numărul jucătorilor.',
      ],
      turns: [
        {
          title: '1. Joacă cărți sau pasează',
          text: 'În tura ta poți juca oricâte cărți vrei sau nicio carte, apoi de obicei tragi cartea de sus a teancului. Cărțile noi precum Super Skip pot încheia tura fără tragere, iar Nope poate anula efectele conform regulilor de bază.',
        },
        {
          title: '2. Tragere și pisici Exploding',
          text: 'Dacă tragi un Exploding Kitten, folosești un Defuse pentru a-l pune secret înapoi oriunde în teanc; fără Defuse, ești eliminat. Dacă ai Streaking Kitten în mână, poți ține în schimb 1 Exploding Kitten secret în mână fără să explodezi.',
        },
        {
          title: '3. Gestionarea Streaking Kitten',
          text: 'Cât timp Streaking Kitten este în mâna ta, poți ascunde 1 Exploding Kitten. Dacă Streaking Kitten părăsește mâna ta din orice motiv, Exploding Kitten ținut explodează și trebuie să o defuzezi sau să mori. Dacă alt jucător fură sau primește Exploding Kitten din mâna ta, acela explodează. Streaking nu permite ținerea pisicii Imploding.',
        },
        {
          title: '4. Cărțile noi de control',
          text: 'Super Skip încheie tura fără tragere și, dacă ai de executat mai multe ture, le încheie pe toate. See the Future (5x) privește primele 5 cărți și le pune înapoi în aceeași ordine; Alter the Future (5x) le privește și le rearanjează; Swap Top and Bottom schimbă prima cu ultima carte fără să le privești; Garbage Collection face fiecare jucător cu cărți să introducă secret 1 carte în teancul de tragere, apoi amestecă teancul.',
        },
        {
          title: '5. Catomic Bomb, Mark și blestemul',
          text: 'Catomic Bomb scoate toate pisicile Exploding vizibile din teancul de tragere, amestecă teancul și pune pisicile Exploding cu fața în jos deasupra; apoi tura se încheie fără tragere (dacă există și Imploding, aceasta rămâne în teanc). Mark alege o carte la întâmplare din mâna unui jucător și o ține cu fața spre ceilalți până când este jucată sau furată. Curse of the Cat Butt obligă jucătorul vizat să amestece cărțile cu fața în jos și să nu le privească până nu trage cu succes fără să explodeze.',
        },
      ],
      rules: [
        {
          title: 'Streaking Kitten în detaliu',
          text: 'Poți ține cel mult 1 Exploding Kitten în mână, doar cât timp Streaking Kitten este și ea în mână. Dacă Streaking părăsește mâna, Exploding ținut explodează imediat și trebuie Defuse sau ești eliminat. Dacă un alt jucător îți fură sau primește Exploding Kitten din mână, acesta explodează la el. Dacă ești obligat să joci Exploding Kitten din mână, explodezi. Streaking nu permite ținerea pisicii Imploding.',
        },
        {
          title: 'Catomic Bomb',
          text: 'Catomic Bomb scoate toate pisicile Exploding din teancul de tragere, astfel încât toți să le vadă, apoi amestecă restul teancului și pune pisicile Exploding cu fața în jos deasupra. Tura se încheie fără a trage o carte. Dacă joci cu Imploding Kittens, pisica Imploding nu este scoasă de Catomic Bomb; rămâne în teanc.',
        },
        {
          title: 'Blestemul Cat Butt',
          text: 'Jucătorul vizat de Curse of the Cat Butt își amestecă imediat cărțile cu fața în jos pe masă și nu le mai poate privi până când trage cu succes o carte fără să explodeze. Când vrea să joace o carte, alege la întâmplare și o joacă cu fața în sus; dacă este jucabilă, se aplică, iar dacă nu (de exemplu o carte de pisică singură), cartea se pierde. Dacă trage un Exploding Kitten fără Streaking, nu contează ca tragere reușită: trebuie să joace cărți fără să le privească până când folosește un Defuse; după defuzare iese din blestem.',
        },
        {
          title: 'Mark, Swap Top and Bottom și Garbage Collection',
          text: 'Mark alege un jucător țintă și marchează o carte aleasă la întâmplare din mâna lui, întoarsă cu fața spre ceilalți; cartea rămâne în mână și se poate uita, dar rămâne marcată până este jucată sau furată. Swap Top and Bottom schimbă prima și ultima carte a teancului fără să le privească. Garbage Collection cere fiecărui jucător care are cărți, inclusiv celui care a jucat-o, să introducă secret 1 carte din mână în teancul de tragere; apoi se amestecă tot teancul, iar o Exploding Kitten ținută cu Streaking poate fi oferită.',
        },
        {
          title: 'See the Future, Alter the Future și Super Skip',
          text: 'See the Future (5x) îți permite să privești în secret primele 5 cărți și să le pui înapoi în exact aceeași ordine. Alter the Future (5x) îți permite să le privești, să le rearanjezi cum vrei și să le pui înapoi cu fața în jos; apoi continui tura. Super Skip încheie tura fără a trage o carte și încheie toate turele pe care le mai ai de executat din cauza unui Attack sau Targeted Attack.',
        },
      ],
      scoring: [
        'Exploding Kittens nu folosește puncte de victorie: câștigă ultimul jucător rămas în joc.',
        'Cu Streaking Kittens, numărul total de pisici Exploding din teanc este egal cu numărul jucătorilor; la jocul cu Imploding, numărul total de pisici (Imploding + Exploding) este egal cu numărul jucătorilor.',
        'Un jucător este eliminat dacă trage un Exploding Kitten fără Defuse sau dacă Streaking Kitten părăsește mâna în timp ce ține o pisică Exploding și nu o poate defuza.',
        'Nu există departajare: jocul se termină imediat când rămâne un singur jucător neeliminat.',
      ],
      tips: [
        'Streaking Kitten este un scut excelent: poți ține o pisică Exploding în mână, dar ai grijă la cărțile care îți fură sau îți cer cărți din mână.',
        'Dacă alt jucător încearcă să îți fure o carte, o pisică Exploding din mâna ta explodează la el; uneori este avantajos să păstrezi una.',
        'Catomic Bomb este devastatoare când știi că urmează pisici Exploding: le pune pe toate deasupra, dar încheie tura ta fără tragere.',
        'Curse of the Cat Butt este puternică împotriva unui jucător cu multe cărți; aplică blestemul înainte ca el să își pregătească următoarea tragere.',
        'Super Skip te salvează complet de atacurile cumulate; păstrează-l pentru momentul în care ai de executat 2 sau mai multe ture.',
      ],
      mistakes: [
        'Să uiți să adaugi pisica Exploding suplimentară: cu Streaking Kittens, numărul total de pisici este egal cu numărul jucătorilor, nu cu numărul jucătorilor minus 1.',
        'Să crezi că Streaking Kitten permite ținerea pisicii Imploding sau a mai mult de o pisică Exploding.',
        'Să uiți că atunci când Streaking Kitten părăsește mâna, Exploding Kitten ținut explodează, sau că un jucător care fură Exploding Kitten explodează la el.',
        'Să folosești Catomic Bomb ca să scoți și pisica Imploding sau să mai tragi o carte în aceeași tură; pisica Imploding rămâne în teanc, iar tura se încheie fără tragere.',
        'Să privești cărțile în timp ce ești blestemat de Curse of the Cat Butt sau să crezi că o carte nevalidă jucată orbește se întoarce în mână; cartea se pierde.',
      ],
      variants: [
        'Combină cu Imploding Kittens: numărul total de pisici (Imploding + Exploding) trebuie să fie egal cu numărul jucătorilor, iar Catomic Bomb lasă pisica Imploding în teanc.',
        'Meci rapid: înainte de a introduce pisicile, scoate la întâmplare aproximativ o treime din teanc, apoi adaugă numărul corect de pisici.',
        'Combină toate cele trei extensii Exploding Kittens, respectând regulile de configurare ale lui Streaking și Barking și interacțiunile speciale ale blestemului cu cărțile Barking.',
      ],
      note:
        'Necesită jocul de bază Exploding Kittens; nu este o extensie independentă. Se joacă cu 2–5 jucători și adaugă 15 cărți plus o pisică Exploding suplimentară, astfel încât numărul total de pisici să fie egal cu numărul jucătorilor.',
    },
    en: {
      name: 'Exploding Kittens: Streaking Kittens',
      aliases: [
        'streaking kittens',
        'exploding kittens streaking',
        'exploding kittens streaking kittens',
        'streaking kittens expansion',
        'exploding kittens expansion 2',
        'exploding kittens second expansion',
        'exploding kittens streaking expansion',
        'pisici explozive streaking',
        'pisicile explozive streaking',
      ],
      tagline: '15 new cards, a Streaking Kitten that can hide an Exploding Kitten, Super Skip, and the Cat Butt curse.',
      description:
        'Streaking Kittens is the second expansion for Exploding Kittens and adds 15 cards, including a Streaking Kitten that lets you secretly hold one Exploding Kitten without exploding as long as the Streaking Kitten stays with you. The expansion requires adding an extra Exploding Kitten so the total number of Kittens equals the number of players. New cards include Super Skip, See the Future (5x), Alter the Future (5x), Swap Top and Bottom, Garbage Collection, Catomic Bomb, Mark, and Curse of the Cat Butt.',
      complexityLabel: 'Easy',
      categories: ['Party', 'Card game', 'Expansion', 'Family'],
      components: [
        '1 Streaking Kitten card and 1 Exploding Kitten card',
        '1 Super Skip card',
        '1 See the Future (5x) card and 1 Alter the Future (5x) card',
        '3 Swap Top and Bottom cards and 1 Garbage Collection card',
        '1 Catomic Bomb card and 3 Mark cards',
        '2 Curse of the Cat Butt cards and a rulebook',
      ],
      setup: [
        'The Exploding Kittens base game is required. Remove the Exploding Kitten and Defuse cards from the deck as normal.',
        'Separate the 2 Kittens from the expansion: Streaking Kitten stays in play, while the expansion Exploding Kitten is set aside for the Kitten insertion step.',
        'Deal 1 Defuse to each player. Shuffle the remaining Defuses together with the 14 remaining Streaking Kittens cards into the main deck; shuffle 2 of the extra Defuses back in (or as many as remain) and remove the rest.',
        'Deal 7 cards face down to each player; with the Defuse, each player holds 8 cards. Insert enough Exploding Kittens so the total number of Kittens equals the number of players, 1 more than normal; remove any extra Exploding Kittens.',
        'Shuffle the draw pile, place it face down in the center, choose a first player, and play normally. If also using Imploding Kittens, the total number of Kittens (Imploding + Exploding) must equal the number of players.',
      ],
      turns: [
        {
          title: '1. Play cards or pass',
          text: 'On your turn play any number of cards or none, then normally draw the top card of the deck. New cards such as Super Skip can end your turn without drawing, and Nope can cancel effects according to the base rules.',
        },
        {
          title: '2. Drawing and Exploding Kittens',
          text: 'If you draw an Exploding Kitten, play a Defuse to secretly reinsert it anywhere in the deck; without a Defuse you are eliminated. If you have Streaking Kitten in hand, you may instead secretly hold 1 Exploding Kitten without exploding.',
        },
        {
          title: '3. Managing Streaking Kitten',
          text: 'While Streaking Kitten is in your hand, you may hide 1 Exploding Kitten. If Streaking Kitten leaves your hand for any reason, the held Exploding Kitten explodes and you must Defuse it or die. If another player steals or receives an Exploding Kitten from your hand, they explode. Streaking does not allow holding the Imploding Kitten.',
        },
        {
          title: '4. New control cards',
          text: 'Super Skip ends your turn without drawing and ends all owed turns if you have multiple. See the Future (5x) privately views the top 5 cards and returns them in the same order; Alter the Future (5x) views and rearranges them; Swap Top and Bottom swaps the top and bottom cards without looking; Garbage Collection has every player with cards secretly insert 1 card into the draw pile, then shuffles the pile.',
        },
        {
          title: '5. Catomic Bomb, Mark, and the curse',
          text: 'Catomic Bomb removes all Exploding Kittens from the draw pile visibly, shuffles the pile, and returns the Exploding Kittens face down on top; then your turn ends without drawing (with Imploding, it stays in the pile). Mark randomly marks 1 card in a target hand face-out until it is played or stolen. Curse of the Cat Butt makes the target shuffle their hand face down and keep it hidden until they successfully draw without exploding.',
        },
      ],
      rules: [
        {
          title: 'Streaking Kitten in detail',
          text: 'You may hold at most 1 Exploding Kitten in hand, only while Streaking Kitten is also in hand. If Streaking leaves your hand, the held Exploding Kitten explodes immediately and must be Defused or you are eliminated. If another player steals or receives an Exploding Kitten from your hand, it explodes on them. If you are forced to play an Exploding Kitten from hand, you explode. Streaking does not allow holding the Imploding Kitten.',
        },
        {
          title: 'Catomic Bomb',
          text: 'Catomic Bomb removes all Exploding Kittens from the draw pile so everyone can see them, then shuffles the rest of the pile and returns the Exploding Kittens face down on top. Your turn ends without drawing a card. If playing with Imploding Kittens, the Imploding Kitten is not removed by Catomic Bomb and remains in the pile.',
        },
        {
          title: 'Curse of the Cat Butt',
          text: 'The target of Curse of the Cat Butt immediately shuffles their cards face down on the table and cannot look at them until they successfully draw a card without exploding. When they choose to play a card, they pick randomly and play it face up; if playable it resolves, and if not (for example a lone Cat card) the card is lost. Drawing an Exploding Kitten without Streaking does not count as a successful draw: they must keep playing cards blindly until they play a Defuse; after defusing they are no longer cursed. If they play an Exploding Kitten while cursed, they explode immediately and must Defuse blindly or die.',
        },
        {
          title: 'Mark, Swap Top and Bottom, and Garbage Collection',
          text: 'Mark chooses a target player and marks 1 random card in their hand face-out to the others; the card stays in hand and can be looked at by its owner, but remains marked until played or stolen. Swap Top and Bottom swaps the top and bottom cards of the draw pile without looking. Garbage Collection requires every player with cards, including the player who played it, to secretly insert 1 card from hand into the draw pile; then shuffle the whole pile, and an Exploding Kitten held with Streaking may be contributed.',
        },
        {
          title: 'See the Future, Alter the Future, and Super Skip',
          text: 'See the Future (5x) lets you privately view the top 5 cards and return them in the exact same order. Alter the Future (5x) lets you view, rearrange them freely, and return them face down, then continue your turn. Super Skip ends your turn without drawing and ends all turns you still owe from an Attack or Targeted Attack.',
        },
      ],
      scoring: [
        'Exploding Kittens uses no victory points: the last player still in the game wins.',
        'With Streaking Kittens, the total number of Exploding Kittens in the deck equals the number of players; when combined with Imploding, the total Kittens (Imploding + Exploding) equals the number of players.',
        'A player is eliminated by drawing an Exploding Kitten without a Defuse, or if Streaking Kitten leaves their hand while they hold an Exploding Kitten and cannot Defuse it.',
        'There is no tiebreak: the game ends immediately when only one player remains.',
      ],
      tips: [
        'Streaking Kitten is an excellent shield: you can hold an Exploding Kitten in hand, but beware of cards that steal or demand cards from your hand.',
        'If another player tries to steal a card from you, an Exploding Kitten in your hand explodes on them; sometimes it pays to keep one.',
        'Catomic Bomb is devastating when you know Exploding Kittens are coming: it stacks them all on top, but ends your turn without drawing.',
        'Curse of the Cat Butt is strong against a player with many cards; apply it before they prepare their next draw.',
        'Super Skip completely escapes stacked attacks; save it for when you owe 2 or more turns.',
      ],
      mistakes: [
        'Forgetting to add the extra Exploding Kitten: with Streaking Kittens, the total number of Kittens equals the number of players, not players minus 1.',
        'Thinking Streaking Kitten allows holding the Imploding Kitten or more than one Exploding Kitten.',
        'Forgetting that when Streaking Kitten leaves your hand the held Exploding Kitten explodes, or that a player who steals an Exploding Kitten explodes on it.',
        'Using Catomic Bomb to remove the Imploding Kitten or drawing a card afterward; the Imploding Kitten stays in the pile and the turn ends without drawing.',
        'Looking at your cards while cursed by Curse of the Cat Butt or thinking an unplayable blind card returns to hand; the card is lost.',
      ],
      variants: [
        'Combine with Imploding Kittens: the total number of Kittens (Imploding + Exploding) must equal the number of players, and Catomic Bomb leaves the Imploding Kitten in the pile.',
        'Faster game: before inserting the Kittens, randomly remove about one third of the deck, then add the correct number of Kittens.',
        'Combine all three Exploding Kittens expansions, following the Streaking and Barking setup rules and the special curse interactions with Barking cards.',
      ],
      note:
        'Requires the Exploding Kittens base game; this is not standalone. It plays 2–5 players and adds 15 cards plus an extra Exploding Kitten so the total number of Kittens equals the number of players.',
    },
  },
  {
    slug: 'exploding-kittens-barking',
    players: { min: 2, max: 5 },
    playTime: { min: 15, max: 25 },
    age: 7,
    year: 2020,
    designer: 'Exploding Kittens',
    publisher: 'Exploding Kittens',
    complexity: 1,
    artKey: 'kittens',
    palette: { bg: '#b5651d', accent: '#ffd166', ink: '#2e1a08', soft: '#fdf3e3' },
    youtube: {
      id: 'i0moRv6Ki_Y',
      title: 'Barking Kittens 2-Minute Tutorial & Review',
      channel: 'PD Reviews',
    },
    ro: {
      name: 'Exploding Kittens: Barking Kittens',
      aliases: [
        'barking kittens',
        'exploding kittens barking',
        'exploding kittens barking kittens',
        'exploding kittens extensia barking',
        'expansiunea barking kittens',
        'barking kittens expansion',
        'pisici explozive barking',
        'pisicile explozive barking',
        'exploding kittens expansion 3',
        'tower of power',
        'turnul puterii',
      ],
      tagline: '20 de cărți plus coroana Tower of Power, cu un Stash protejat și pisici care se vânează.',
      description:
        'Barking Kittens este a treia extensie pentru Exploding Kittens și adaugă 20 de cărți plus coroana purtabilă Tower of Power. La configurare se formează un Stash de 6 cărți acoperite de coroană, iar cine joacă Tower of Power o pune pe cap și mută Stash-ul în interiorul coroanei; de acolo cărțile sunt protejate de furturi, dar nu mai pot fi luate în mână la alegere. Extensia aduce și Barking Kitten, I\'ll Take That, Bury, Alter the Future (3x) NOW, Potluck, Personal Attack (3x), Share the Future (3x) și Super Skip.',
      complexityLabel: 'Ușor',
      categories: ['Petrecere', 'Card game', 'Extensie', 'Familie'],
      components: [
        '2 cărți Barking Kitten și 1 carte Tower of Power',
        '2 cărți Alter the Future (3x) NOW și 2 cărți Bury',
        '4 cărți I\'ll Take That și 1 carte Super Skip',
        '2 cărți Potluck și 4 cărți Personal Attack (3x)',
        '2 cărți Share the Future (3x)',
        '1 coroană Tower of Power din material textil cu velcro și regulament',
      ],
      setup: [
        'Este necesar jocul de bază Exploding Kittens. Asamblează coroana Tower of Power prinzând benzile velcro și pune-o deoparte.',
        'Scoate din extensie cartea Tower of Power și amestecă celelalte 19 cărți în pachetul jocului de bază.',
        'Urmează regulile jocului de bază pentru a scoate pisicile Exploding și a împărți Defusele; oprește-te înainte de a împărți cărțile jucătorilor.',
        'Amestecă pachetul și împarte 6 cărți cu fața în jos într-o grămadă pe masă. Pune coroana Tower of Power deasupra acestei grămezi; aceasta este Stash-ul.',
        'Pune cartea Tower of Power înapoi în pachet și amestecă. Completează apoi pașii rămași ai jocului de bază, începând cu împărțirea cărților, și joacă normal.',
      ],
      turns: [
        {
          title: '1. Joacă cărți sau pasează',
          text: 'În tura ta poți juca oricâte cărți vrei sau nicio carte, apoi de obicei tragi cartea de sus a teancului. Cărțile Barking Kittens pot încheia tura fără tragere sau pot schimba ce se întâmplă cu următoarea carte trasă.',
        },
        {
          title: '2. Joacă un Barking Kitten',
          text: 'Joacă Barking Kitten cu fața în sus în fața ta și cere celălalt Barking Kitten. Dacă un jucător îl are în mână sau îl are deja cu fața în sus în fața lui, acela este ținta și trebuie să joace un Defuse sau să explodeze. Dacă nimeni nu are celălalt Kitten, lasă-l cu fața în sus în fața ta; nu mai face parte din mână și nu îl poți juca din nou. Dacă ai ambele pisici, joacă-le împreună pentru a alege orice țintă.',
        },
        {
          title: '3. Tower of Power și Stash-ul',
          text: 'Când joci Tower of Power, pune coroana pe cap, ia cărțile din Stash și, fără să te uiți la ele, introdu-le în coroană. Coroana te protejează împotriva tuturor formelor de furt: dacă cineva îți fură o carte, ia la întâmplare din coroană în locul mâinii, până când coroana se golește. Nu poți muta cărțile din coroană în mână la alegere și porți coroana până la finalul jocului.',
        },
        {
          title: '4. Cărți de interacțiune',
          text: 'I\'ll Take That se pune cu fața în sus în fața altui jucător; următoarea dată când trage o carte, o privește în secret și ți-o dă ție. Dacă este un Exploding Kitten, trebuie să îl defuzezi sau să explodezi; jocul continuă ca și cum acel jucător a tras și și-a încheiat tura. Super Skip încheie imediat toate turele pe care le ai de executat, fără să tragi. Bury te face să tragi o carte, să o privești și să o pui secret oriunde în teanc, apoi tura se încheie.',
        },
        {
          title: '5. Cărți de haos',
          text: 'Alter the Future (3x) NOW poate fi jucată oricând înainte de începerea unei acțiuni, chiar dacă nu e rândul tău, dar nu în mijlocul unei acțiuni; privești și rearanjezi primele 3 cărți. Share the Future (3x) face același lucru, apoi arată ordinea doar următorului jucător. Potluck pornește de la tine și fiecare jucător cu cărți pune 1 carte cu fața în jos deasupra teancului. Personal Attack (3x) se joacă pe tine însuți și îți dă 3 ture la rând, care se cumulează cu alte atacuri.',
        },
      ],
      rules: [
        {
          title: 'Barking Kitten în detaliu',
          text: 'Barking Kitten nu poate fi anulată cu Nope. Dacă ținta joacă Defuse, ea nu mai pune cartea înapoi în teanc ca la un Exploding Kitten obișnuit; pur și simplu se salvează, iar ambele Barking Kittens se aruncă la finalul turei. Dacă nimeni nu are cealaltă pisică, Barking Kitten rămâne cu fața în sus în fața ta, nu face parte din mână și nu poate fi jucată din nou; când altcineva joacă a doua pisică, devii țintă. Dacă intri în posesia ambelor, le joci împreună și alegi orice țintă. Chiar și după ce joci Barking Kitten, tura ta continuă.',
        },
        {
          title: 'Protecția coroanei Tower of Power',
          text: 'Coroana protejează împotriva tuturor formelor de furt: Favor, perechi de pisici, combinații speciale sau orice alt efect care îți fură o carte. Cât timp coroana are cărți, hoțul ia o carte la întâmplare din coroană; când coroana este goală, furtul se face din mână ca de obicei. Nu poți muta niciodată cărțile din coroană în mână la alegere; ele pot ieși doar când sunt furate. Porți coroana până la finalul jocului.',
        },
        {
          title: 'I\'ll Take That și Bury',
          text: 'I\'ll Take That se joacă în fața unui jucător care nu are deja una; următoarea carte pe care o trage acel jucător ți-o dă ție, iar tu o privești. Dacă este Exploding Kitten, trebuie să îl defuzezi sau să explodezi. Jocul continuă ca și cum jucătorul vizat ar fi tras și și-ar fi încheiat tura. Bury te face să tragi o carte, să o privești și să o pui înapoi oriunde în teanc, apoi tura se încheie; nu poți juca Bury dacă ai o carte I\'ll Take That în fața ta. Dacă Bury atinge Imploding Kitten, păstrează orientarea cu care ai tras-o.',
        },
        {
          title: 'Super Skip, Personal Attack și cumularea',
          text: 'Super Skip încheie imediat tura fără tragere și anulează toate turele suplimentare pe care le mai ai de executat. Personal Attack (3x) se joacă pe tine însuți: continui tura curentă normal, apoi mai ai 2 ture la rând. Dacă joci Personal Attack plus un alt Attack, atacurile se cumulează: de exemplu, Personal Attack (3x) urmat de un Attack obișnuit face ca victima Attack-ului să execute 5 ture.',
        },
        {
          title: 'Alter the Future NOW, Share the Future și Potluck',
          text: 'Alter the Future (3x) NOW poate fi jucată oricând înainte de începerea unei acțiuni, chiar și în afara turei tale, dar niciodată în mijlocul unei acțiuni (de exemplu în timp ce se amestecă teancul). Share the Future (3x) privește și rearanjează primele 3 cărți, arată noua ordine doar următorului jucător și le pune cu fața în jos înapoi. Potluck pornește de la tine în direcția de joc și fiecare jucător care are cărți pune câte 1 carte cu fața în jos deasupra teancului de tragere.',
        },
      ],
      scoring: [
        'Exploding Kittens nu folosește puncte de victorie: câștigă ultimul jucător rămas în joc.',
        'Un jucător este eliminat dacă trage un Exploding Kitten fără Defuse sau dacă este ținta unui Barking Kitten și nu poate juca Defuse.',
        'Cărțile din coroana Tower of Power sunt protejate de furt, dar nu valorează puncte suplimentare; ele revin în joc doar când sunt furate la întâmplare.',
        'Dacă primești un Exploding Kitten prin I\'ll Take That și nu ai Defuse, explodezi; jocul se termină imediat când rămâne un singur jucător.',
      ],
      tips: [
        'Joacă Barking Kitten devreme pentru a forța posesorul celeilalte pisici să se apere; dacă greșești și nimeni nu o are, rămâi expus ca țintă.',
        'Dacă obții ambele Barking Kittens, joacă-le împreună și alege ținta cu cea mai mică șansă de a avea Defuse; tura ta continuă după aceea.',
        'Tower of Power protejează întregul Stash de furturi, dar nu poți alege ce scoți din coroană; folosește-l ca să protejezi cărțile importante din mână.',
        'I\'ll Take That este util când crezi că următorul jucător va trage o carte bună, dar dacă trage un Exploding Kitten, tu trebuie să îl defuzezi sau să explodezi.',
        'Alter the Future NOW poate sabota un jucător chiar înainte să tragă; joacă-l înainte de acțiunea lui, nu în timpul ei.',
      ],
      mistakes: [
        'Să crezi că Barking Kitten revine în mână dacă nimeni nu are perechea; rămâne cu fața în sus în fața ta și nu mai poate fi jucată.',
        'Să lași ținta unui Barking Kitten să pună pisica înapoi în teanc după Defuse; la Barking Kitten Defuse nu mai reînvie pisica, iar ambele se aruncă la finalul turei.',
        'Să crezi că coroana îți protejează cărțile din mână sau că poți muta cărțile din coroană în mână la alegere; coroana absoarbe furturile până se golește.',
        'Să joci Alter the Future NOW în mijlocul unei acțiuni sau să uiți că Bury nu poate fi jucat când ai I\'ll Take That în față.',
        'Să uiți că Potluck îi obligă și pe ceilalți jucători cu cărți să pună câte o carte și că Personal Attack se cumulează cu alte atacuri.',
      ],
      variants: [
        'Combină cu Imploding Kittens: Bury păstrează orientarea pisicii Imploding, iar restul cărților funcționează normal.',
        'Combină cu Streaking Kittens: numărul total de pisici devine egal cu numărul jucătorilor, iar cărțile din coroană devin blestemate doar când ajung în mâna unui jucător blestemat.',
        'Joacă toate cele trei extensii împreună: stabilește numărul de pisici conform Streaking, folosește Stash-ul și coroana din Barking și aplică interacțiunile speciale ale blestemului cu Barking Kitten, Tower of Power, I\'ll Take That și Potluck.',
      ],
      note:
        'Necesită jocul de bază Exploding Kittens; nu este o extensie independentă. Se joacă cu 2–5 jucători și adaugă 20 de cărți plus coroana Tower of Power, cu un Stash de 6 cărți și reguli noi de furt și atac.',
    },
    en: {
      name: 'Exploding Kittens: Barking Kittens',
      aliases: [
        'barking kittens',
        'exploding kittens barking',
        'exploding kittens barking kittens',
        'barking kittens expansion',
        'exploding kittens expansion 3',
        'exploding kittens third expansion',
        'exploding kittens barking expansion',
        'pisici explozive barking',
        'pisicile explozive barking',
        'tower of power',
      ],
      tagline: '20 cards plus the Tower of Power crown, a protected Stash, and Kittens that hunt each other.',
      description:
        'Barking Kittens is the third expansion for Exploding Kittens and adds 20 cards plus the wearable Tower of Power crown. Setup creates a 6-card Stash under the crown, and whoever plays Tower of Power puts the crown on and moves the Stash inside it; those cards are protected from theft, but cannot be taken into hand at will. The expansion also adds Barking Kitten, I\'ll Take That, Bury, Alter the Future (3x) NOW, Potluck, Personal Attack (3x), Share the Future (3x), and Super Skip.',
      complexityLabel: 'Easy',
      categories: ['Party', 'Card game', 'Expansion', 'Family'],
      components: [
        '2 Barking Kitten cards and 1 Tower of Power card',
        '2 Alter the Future (3x) NOW cards and 2 Bury cards',
        '4 I\'ll Take That cards and 1 Super Skip card',
        '2 Potluck cards and 4 Personal Attack (3x) cards',
        '2 Share the Future (3x) cards',
        '1 wearable fabric Tower of Power crown with velcro and a rulebook',
      ],
      setup: [
        'The Exploding Kittens base game is required. Assemble the Tower of Power crown by joining the velcro tabs and set it aside.',
        'Remove the Tower of Power card from the expansion and shuffle the other 19 cards into the base game deck.',
        'Follow the base game rules to remove Exploding Kittens and deal Defuses; stop before dealing cards to the players.',
        'Shuffle the deck and deal 6 cards face down into a pile on the table. Place the Tower of Power crown on top of this pile; this is the Stash.',
        'Put the Tower of Power card back into the deck and shuffle. Complete the remaining base setup steps starting with dealing player hands, then play normally.',
      ],
      turns: [
        {
          title: '1. Play cards or pass',
          text: 'On your turn play any number of cards or none, then normally draw the top card of the deck. Barking Kittens cards can end your turn without drawing or change what happens to the next card drawn.',
        },
        {
          title: '2. Play a Barking Kitten',
          text: 'Play Barking Kitten face up in front of you and ask for the other Barking Kitten. If a player has it in hand or already face up in front of them, they are the target and must play a Defuse or explode. If nobody has it, leave it face up in front of you; it is no longer part of your hand and cannot be played again. If you get both Kittens, play them together and choose any target.',
        },
        {
          title: '3. Tower of Power and the Stash',
          text: 'When you play Tower of Power, put on the crown, take the Stash cards, and without looking put them inside the crown. The crown protects you against all forms of stealing: if anyone steals a card, they take a random card from the crown instead of your hand until the crown is empty. You can never move crown cards into your hand at will, and you wear the crown for the rest of the game.',
        },
        {
          title: '4. Interaction cards',
          text: 'Play I\'ll Take That face up in front of another player; the next time they draw a card, they secretly view it and hand it to you. If it is an Exploding Kitten, you must Defuse it or explode; play continues as if that player drew and ended their turn. Super Skip immediately ends all turns you owe without drawing. Bury draws a card, lets you look at it, secretly puts it anywhere in the deck, and ends your turn.',
        },
        {
          title: '5. Chaos cards',
          text: 'Alter the Future (3x) NOW can be played at any time before an action begins, even outside your turn, but not in the middle of an action; view and rearrange the top 3 cards. Share the Future (3x) does the same, then shows the new order only to the next player. Potluck starts with you and each player with cards puts 1 card face down on top of the draw pile. Personal Attack (3x) is played on yourself and gives you 3 turns in a row, stacking with other attacks.',
        },
      ],
      rules: [
        {
          title: 'Barking Kitten in detail',
          text: 'Barking Kitten cannot be Noped. If the target plays a Defuse, they do not reinsert a card as with a normal Exploding Kitten; they simply survive, and both Barking Kittens are discarded at the end of the turn. If nobody holds the other Barking Kitten, it stays face up in front of you, is not part of your hand, and cannot be played again; when someone later plays the second Kitten, you become the target. If you obtain both, play them together and choose any target. Your turn continues after playing Barking Kitten.',
        },
        {
          title: 'Tower of Power crown protection',
          text: 'The crown protects against all forms of stealing: Favor, Cat pairs, special combos, or any other effect that steals a card from you. While the crown contains cards, the thief takes a random card from the crown; once the crown is empty, stealing works from your hand as usual. You can never move crown cards into your hand by choice; they only leave when stolen. You wear the crown until the end of the game.',
        },
        {
          title: 'I\'ll Take That and Bury',
          text: 'Play I\'ll Take That in front of a player who does not already have one; the next card they draw is shown secretly to them and handed to you. If it is an Exploding Kitten, you must Defuse it or explode. Play continues as if the target drew a card and ended their turn. Bury draws a card, lets you look at it, puts it back anywhere in the deck secretly, then ends your turn; you cannot play Bury if you have an I\'ll Take That in front of you. If Bury hits the Imploding Kitten, leave it in the orientation you drew it.',
        },
        {
          title: 'Super Skip, Personal Attack, and stacking',
          text: 'Super Skip immediately ends your turn without drawing and cancels all extra turns you still owe. Personal Attack (3x) is played on yourself: continue your current turn normally, then take 2 more turns in a row. If you play Personal Attack plus another Attack, attacks stack: for example, Personal Attack (3x) followed by a regular Attack makes the Attack victim take 5 turns.',
        },
        {
          title: 'Alter the Future NOW, Share the Future, and Potluck',
          text: 'Alter the Future (3x) NOW can be played at any time before an action begins, even when it is not your turn, but never in the middle of an action (such as while the deck is being shuffled). Share the Future (3x) views and rearranges the top 3 cards, shows the new order only to the next player, and returns them face down. Potluck starts with you in play direction, and every player with cards places 1 card face down on top of the draw pile.',
        },
      ],
      scoring: [
        'Exploding Kittens uses no victory points: the last player still in the game wins.',
        'A player is eliminated by drawing an Exploding Kitten without a Defuse, or by being the target of a Barking Kitten and failing to play a Defuse.',
        'Cards inside the Tower of Power crown are protected from theft but worth no extra points; they return to play only when stolen at random.',
        'If you receive an Exploding Kitten through I\'ll Take That and have no Defuse, you explode; the game ends immediately when only one player remains.',
      ],
      tips: [
        'Play Barking Kitten early to force the holder of the other Kitten to defend; if nobody has it, you become an exposed target.',
        'If you get both Barking Kittens, play them together and target the player least likely to hold a Defuse; your turn continues afterward.',
        'Tower of Power protects the whole Stash from theft, but you cannot choose what leaves the crown; use it to shield important cards in your hand.',
        'I\'ll Take That is useful when you think the next player will draw a good card, but if they draw an Exploding Kitten you must Defuse or explode.',
        'Alter the Future NOW can sabotage a player just before they draw; play it before their action begins, not during it.',
      ],
      mistakes: [
        'Thinking Barking Kitten returns to hand if nobody holds the pair; it stays face up in front of you and cannot be played again.',
        'Letting the target of a Barking Kitten reinsert the Kitten after a Defuse; with Barking Kitten, Defuse does not save the Kitten, and both are discarded at turn end.',
        'Thinking the crown protects cards in your hand or that you can move crown cards into hand at will; the crown absorbs thefts until empty.',
        'Playing Alter the Future NOW in the middle of an action or forgetting Bury cannot be played while an I\'ll Take That is in front of you.',
        'Forgetting Potluck also makes every other player with cards contribute one, or that Personal Attack stacks with other attacks.',
      ],
      variants: [
        'Combine with Imploding Kittens: Bury keeps the Imploding Kitten orientation, and the other cards work normally.',
        'Combine with Streaking Kittens: the total number of Kittens equals the number of players, and crown cards become cursed only when they enter a cursed player hand.',
        'Play all three expansions together: set the Kitten total per Streaking, use the Barking Stash and crown, and apply the special curse interactions with Barking Kitten, Tower of Power, I\'ll Take That, and Potluck.',
      ],
      note:
        'Requires the Exploding Kittens base game; this is not standalone. It plays 2–5 players and adds 20 cards plus the Tower of Power crown, with a 6-card Stash and new theft and attack rules.',
    },
  },
];
