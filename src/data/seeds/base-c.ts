import type { NewGameSeed } from '../game-seed';

/** Jocuri de bază adăugate în al treilea lot: Monopoly, Werewolf, Mafia, Unstable Unicorns. */
export const BASE_C_SEEDS: NewGameSeed[] = [
  {
    slug: 'monopoly',
    players: { min: 2, max: 6 },
    playTime: { min: 60, max: 180 },
    age: 8,
    year: 1935,
    designer: 'Elizabeth Magie / Charles Darrow',
    publisher: 'Hasbro',
    complexity: 2,
    artKey: 'board',
    palette: { bg: '#0c3b2e', accent: '#e64980', ink: '#061f17', soft: '#f6d98b' },
    youtube: {
      id: '4nz-_hvFw44',
      title: 'How To Play Monopoly Correctly! - A Full Tutorial',
      channel: 'Watch It Played',
    },
    ro: {
      name: 'Monopoly',
      aliases: ['monopol', 'monopoly joc', 'monopoly classic', 'monopoly game', 'monopoly board game'],
      tagline: 'Clasicul imobiliar: cumpără străzi, construiește case și hoteluri și trimite-i pe ceilalți la faliment.',
      description:
        'Monopoly este jocul de tranzacții imobiliare în care jucătorii dau cu zarurile, se plimbă pe cele 40 de spații ale tablei, cumpără proprietăți și încasează chirii. Cu 1.500 $ la start, fiecare încearcă să rămână ultimul jucător solvabil, iar licitațiile, ipotecile și schimburile pot schimba rapid soarta partidei. Câștigă cel care își ruinează adversarii sau cel cu cea mai mare avere netă la finalul unei partide cronometrate.',
      complexityLabel: 'Ușor',
      categories: ['Economie', 'Tranzacții', 'Familie', 'Clasic'],
      components: [
        'Tablă cu 40 de spații: 22 de străzi, 4 gări, 2 utilități, Chance, Community Chest, Închisoare, Parcare gratuită, taxe, Start și Du-te la închisoare',
        '28 de titluri de proprietate, 32 de case, 12 hoteluri, 16 cărți Chance și 16 cărți Community Chest',
        '2 zaruri, 12 pioni, bancnote și regulament',
      ],
      setup: [
        'Fiecare jucător primește 1.500 $ (două bancnote de 500 $, patru de 100 $, una de 50 $, cinci de 20 $, una de 10 $, una de 5 $ și cinci de 1 $) și un pion.',
        'Toți pionii pornesc de pe spațiul Start; amestecă separat pachetele Chance și Community Chest și întoarce-le cu fața în jos.',
        'Alege un bancher care păstrează restul banilor, casele, hotelurile și titlurile de proprietate; orice jucător poate verifica banca oricând.',
        'Așază casele și hotelurile lângă tablă și stabilește cine dă primul cu zarurile; proprietățile rămân necumpărate până când cineva ajunge pe ele.',
      ],
      turns: [
        {
          title: '1. Aruncă zarurile și mișcă-te',
          text: 'Dă cu ambele zaruri și avansează atâtea spații câte indică suma; dacă treci de Start primești 200 $.',
        },
        {
          title: '2. Rezolvă spațiul',
          text: 'Pe o proprietate liberă o poți cumpăra la prețul afișat sau o trimiți la licitație; pe o proprietate deținută plătești chiria, iar pe Chance sau Community Chest tragi o carte.',
        },
        {
          title: '3. Construiește sau ipotechează',
          text: 'După ce ai rezolvat spațiul poți construi case și hoteluri pe orice grup de culoare complet pe care îl deții sau poți ipoteca proprietăți pentru numerar.',
        },
        {
          title: '4. Încheie tura',
          text: 'Dacă ai dat dublă mai arunci o dată; a treia dublă consecutivă te trimite direct la închisoare, fără chirie pe spațiul intermediar. Altfel, tura trece la următorul jucător.',
        },
      ],
      rules: [
        {
          title: 'Dubluri și închisoare',
          text: 'Trei dubluri la rând te trimit la închisoare. Acolo poți plăti 50 $ la începutul turei, folosi o carte „Ieși din închisoare”, da dublă sau rămâi până la a treia tură și apoi plătești 50 $.',
        },
        {
          title: 'Chirie și monopol',
          text: 'Chiria de bază se dublează dacă deții toate străzile de aceeași culoare fără clădiri; cu case chiria crește treptat, iar cu hotel plătești chiria maximă. Gările plătesc după numărul deținut, iar utilitățile după zaruri.',
        },
        {
          title: 'Case, hoteluri și ipoteci',
          text: 'Jocul oficial are doar 32 de case și 12 hoteluri: dacă stocul se termină, nu se mai poate construi până nu se eliberează. O proprietate ipotecată nu încasează chirie până nu este răscumpărată cu 10% dobândă.',
        },
        {
          title: 'Licitații și schimburi',
          text: 'Dacă refuzi să cumperi o proprietate, aceasta se vinde la licitație celui care oferă cel mai mult, chiar și sub prețul de listă. Poți schimba liber proprietăți, bani sau cărți, dar casele nu se vând separat.',
        },
      ],
      scoring: [
        'Nu se acordă puncte în timpul jocului: câștigă ultimul jucător rămas solvabil, după ce toți ceilalți dau faliment.',
        'Varianta cu limită de timp: la finalul timpului fiecare își calculează averea netă (numerar + proprietăți la preț de listă + clădiri la jumătate din cost − ipoteci) și câștigă cel mai bogat.',
      ],
      tips: [
        'Cumpără rapid grupurile de culoare, în special seturile portocaliu și roșu, foarte vizitate, și construiește cât mai devreme 3 case pe ele.',
        'Păstrează o rezervă de numerar: o chirie mare te poate elimina, așa că nu cheltui până la ultimul dolar.',
        'Folosește licitațiile și schimburile ca să spargi monopolurile adversarilor, nu doar ca să cumperi ieftin.',
      ],
      mistakes: [
        'Să crezi că „Parcare gratuită” plătește taxele acumulate sau că poți refuza o proprietate fără licitație: sunt reguli de casă, nu reguli oficiale.',
        'Să construiești peste stocul disponibil de case și hoteluri sau să încasezi chirie de pe proprietăți ipotecate.',
        'Să uiți că a treia dublă consecutivă te trimite la închisoare sau să iei 200 $ când doar treci peste Start după o carte.',
      ],
      variants: [
        'Regulile de casă precum jackpotul de pe Parcare gratuită, bani pentru orice dublă sau interdicția schimburilor nu fac parte din regulamentul oficial.',
        'Speed Die adaugă un zar special cu valori 1–3 și simboluri de autobuz/Mr. Monopoly pentru partide mai rapide.',
        'Edițiile tematice (Star Wars, Mario, orașe sau țări) schimbă numele și grafica străzilor, dar păstrează aceleași mecanisme.',
      ],
    },
    en: {
      name: 'Monopoly',
      aliases: ['monopol', 'monopoly joc', 'monopoly classic', 'monopoly game', 'monopoly board game'],
      tagline: 'The classic property-trading game: buy streets, build houses and hotels, and drive everyone else into bankruptcy.',
      description:
        'Monopoly is the property-trading board game where players roll dice, travel around a 40-space board, buy properties and collect rent. Starting with $1,500, everyone tries to be the last solvent player, while auctions, mortgages and trades can swing the game quickly. Win by bankrupting your rivals or by holding the highest net worth when a timed game ends.',
      complexityLabel: 'Easy',
      categories: ['Economic', 'Trading', 'Family', 'Classic'],
      components: [
        '40-space board: 22 streets, 4 railroads, 2 utilities, Chance, Community Chest, Jail, Free Parking, taxes, GO and Go to Jail',
        '28 title deed cards, 32 houses, 12 hotels, 16 Chance cards and 16 Community Chest cards',
        '2 dice, 12 tokens, play money and the rulebook',
      ],
      setup: [
        'Each player starts with $1,500 (two $500 bills, four $100s, one $50, five $20s, one $10, one $5 and five $1s) and chooses a token.',
        'All tokens begin on GO; shuffle the Chance and Community Chest decks separately and place them face down on their spaces.',
        'Choose a banker to hold the rest of the money, houses, hotels and title deeds; any player may audit the bank at any time.',
        'Place houses and hotels by the board and decide who rolls first; unowned properties stay in the bank until someone lands on them.',
      ],
      turns: [
        {
          title: '1. Roll and move',
          text: 'Roll both dice and move that many spaces; collect $200 whenever you pass GO.',
        },
        {
          title: '2. Resolve the space',
          text: 'On an unowned property you may buy it at the printed price or send it to auction; on an owned property pay the rent, and on Chance or Community Chest draw a card.',
        },
        {
          title: '3. Build or mortgage',
          text: 'After resolving the space you may build houses and hotels on any complete colour group you own, or mortgage properties to raise cash.',
        },
        {
          title: '4. End your turn',
          text: 'If you rolled doubles, roll again; a third consecutive double sends you straight to Jail without collecting rent on the way. Otherwise play passes left.',
        },
      ],
      rules: [
        {
          title: 'Doubles and Jail',
          text: 'Three doubles in a row land you in Jail. There you may pay $50 at the start of your turn, use a Get Out of Jail Free card, roll doubles, or stay up to three turns and then pay $50.',
        },
        {
          title: 'Rent and monopolies',
          text: 'Base rent doubles when you own every street of one colour with no buildings; houses raise rent step by step and a hotel charges the maximum. Railroads pay by the number owned, utilities by the dice roll.',
        },
        {
          title: 'Houses, hotels and mortgages',
          text: 'The official game has only 32 houses and 12 hotels: if none are left, no one can build until some are sold back. Mortgaged property collects no rent until redeemed with 10% interest.',
        },
        {
          title: 'Auctions and trades',
          text: 'If you decline to buy a property, it is auctioned to the highest bidder, even below list price. Players may trade properties, cash and cards freely, but houses cannot be sold separately.',
        },
      ],
      scoring: [
        'No points are scored during play: the last player who remains solvent wins after everyone else goes bankrupt.',
        'Timed variant: when the clock stops, total your net worth (cash + properties at list price + buildings at half cost − mortgages) and the richest player wins.',
      ],
      tips: [
        'Snap up colour groups early, especially the heavily visited orange and red sets, and build three houses on them as soon as you can.',
        'Keep a cash cushion: an unexpected high rent can wipe you out, so avoid spending down to your last dollar.',
        'Use auctions and trades to break up opponents’ monopolies, not just to grab bargains.',
      ],
      mistakes: [
        'Assuming Free Parking pays out accumulated taxes or that buying an unowned property is optional: those are house rules, not official ones.',
        'Building beyond the available supply of houses and hotels, or collecting rent from mortgaged properties.',
        'Forgetting that a third consecutive double sends you to Jail, or taking $200 when a card merely moves you past GO.',
      ],
      variants: [
        'Popular house rules such as a Free Parking jackpot, cash for any double or a ban on trading are not part of the official rules.',
        'The Speed Die adds a special die with 1–3 pips and bus/Mr. Monopoly symbols for faster games.',
        'Themed editions (Star Wars, Mario, city or country versions) rename and redesign the streets but keep the same mechanics.',
      ],
    },
  },
  {
    slug: 'werewolf',
    players: { min: 6, max: 20 },
    playTime: { min: 20, max: 40 },
    age: 10,
    year: 1986,
    designer: 'Dimitry Davidoff',
    publisher: 'Public domain / party game',
    complexity: 2,
    artKey: 'masks',
    palette: { bg: '#1a1033', accent: '#e03131', ink: '#0b0618', soft: '#e5dbff' },
    youtube: {
      id: 'DgQflWjx7TA',
      title: 'How to Play Werewolf | Complete Beginner’s Guide',
      channel: 'Play-In Games',
    },
    ro: {
      name: 'Werewolf',
      aliases: ['warewolf', 'lupii din sat', 'werewolf party game', 'lupi', 'village werewolf', 'mafia werewolf', 'werewolf game'],
      tagline: 'Satul adormește, lupii atacă: discută, deduce și votează în fiecare zi cine este vârcolacul.',
      description:
        'Werewolf este jocul de deducție socială în care sătenii și vârcolacii își ascund rolurile secrete în spatele unor cărți. Noaptea naratorul cheamă rolurile, iar lupii aleg o victimă; ziua toți dezbat și votează pe cine elimină. Cu roluri speciale precum Văzătorul, Doctorul sau Vânătorul, satul trebuie să elimine toți lupii înainte ca aceștia să ajungă la paritate.',
      complexityLabel: 'Ușor',
      categories: ['Deducție socială', 'Bluff', 'Petrecere', 'Roluri ascunse'],
      components: [
        'Cărți de rol cu fața în jos: săteni, vârcolaci și roluri speciale precum Văzătorul, Doctorul, Vânătorul sau Vrăjitoarea',
        'Un narator care cunoaște toate rolurile și conduce fazele de noapte și de zi',
        'Opțional: jetoane de vot, markere pentru roluri sau o aplicație de narator',
      ],
      setup: [
        'Alege un narator care nu joacă; acesta amestecă și împarte câte o carte de rol secretă, cu fața în jos, fiecărui jucător.',
        'Stabilește proporția: de regulă un vârcolac la fiecare 4–5 jucători (de exemplu 2 lupi la 8–10 jucători), restul săteni și eventual 1–2 roluri speciale.',
        'Fiecare jucător își privește singur cartea și o ascunde; nimeni nu are voie să își dezvăluie rolul.',
        'Naratorul explică rolurile speciale prezente în joc și începe prima noapte cu toți jucătorii cu ochii închiși.',
      ],
      turns: [
        {
          title: '1. Noaptea',
          text: 'Toți închid ochii. Naratorul trezește pe rând vârcolacii, care aleg în tăcere o victimă, apoi rolurile speciale își folosesc abilitățile în ordinea stabilită.',
        },
        {
          title: '2. Zorii',
          text: 'Naratorul anunță cine a fost ucis peste noapte; jucătorul respectiv nu mai vorbește și nu mai votează, dar poate rămâne să privească.',
        },
        {
          title: '3. Dezbaterea zilei',
          text: 'Supraviețuitorii discută liber, se apără sau își acuză vecinii și încearcă să identifice lupii.',
        },
        {
          title: '4. Votul',
          text: 'La semnalul naratorului fiecare jucător viu votează; cel cu cele mai multe voturi este eliminat, apoi începe o nouă noapte.',
        },
      ],
      rules: [
        {
          title: 'Roluri și abilități',
          text: 'Văzătorul află noaptea rolul unui jucător, Doctorul poate salva o victimă, Vânătorul elimină pe cineva când moare, iar Vrăjitoarea are o poțiune de vindecare și una de otravă.',
        },
        {
          title: 'Ce nu au voie jucătorii',
          text: 'Morții nu mai vorbesc și nu mai dau indicii, iar cei vii nu au voie să își arate cartea și nici să folosească semne în timpul nopții.',
        },
        {
          title: 'Neutralitatea naratorului',
          text: 'Naratorul nu are voie să dea indicii, să comenteze voturile sau să influențeze deciziile; el doar anunță morțile și respectă ordinea fazelor.',
        },
        {
          title: 'Acțiuni simultane și paritate',
          text: 'Toate acțiunile de noapte se rezolvă în aceeași noapte, în ordinea fixată de narator. Lupii câștigă când numărul lor egalează pe cel al sătenilor, iar satul câștigă când toți lupii sunt eliminați.',
        },
      ],
      scoring: [
        'Jocul nu folosește puncte: satul câștigă dacă elimină toți vârcolacii, iar vârcolacii câștigă dacă ajung la număr egal cu sătenii.',
        'Opțional, grupele pot ține un clasament pe echipe sau pe roluri, cu puncte pentru fiecare victorie și un bonus pentru supraviețuire.',
      ],
      tips: [
        'Ascultă mai mult decât vorbești: cine își schimbă brusc acuzațiile sau sare prea repede la concluzii atrage atenția.',
        'Văzătorul ar trebui să păstreze informația până când poate întoarce un vot și să o dezvăluie doar când este protejat sau decisiv.',
        'Când ești lup, construiește-ți o poveste de sătean consecventă și evită să aperi prea evident un partener.',
      ],
      mistakes: [
        'Să vorbești prea mult și să oferi detalii care te contrazic de la o zi la alta.',
        'Să dezvălui prea devreme că ești Văzător, transformându-te în ținta sigură a lupilor în noaptea următoare.',
        'Să lași naratorul să sugereze cine e lupul sau să numărați greșit majoritatea necesară la vot.',
      ],
      variants: [
        'One Night Ultimate Werewolf comprimă jocul într-o singură noapte și o singură zi și poate folosi o aplicație drept narator.',
        'Puteți schimba setul de roluri: fără roluri speciale pentru începători sau cu Cupidon, Cerșetorul și alte personaje pentru grupuri experimentate.',
        'Se joacă de la 6 jucători în sus; la grupuri foarte mari adăugați câte un lup la fiecare 4–5 jucători suplimentari.',
      ],
    },
    en: {
      name: 'Werewolf',
      aliases: ['warewolf', 'lupii din sat', 'werewolf party game', 'lupi', 'village werewolf', 'mafia werewolf', 'werewolf game'],
      tagline: 'The village sleeps, the wolves strike: debate, deduce and vote out a werewolf each day.',
      description:
        'Werewolf is a social deduction game in which villagers and werewolves hide secret roles behind cards. At night the narrator calls the roles and the wolves choose a victim; by day everyone argues and votes on who to eliminate. With special roles such as Seer, Doctor or Hunter, the village must eliminate every wolf before the wolves reach parity.',
      complexityLabel: 'Easy',
      categories: ['Social Deduction', 'Bluffing', 'Party', 'Hidden Roles'],
      components: [
        'Face-down role cards: villagers, werewolves and special roles such as Seer, Doctor, Hunter or Witch',
        'One narrator who knows every role and runs the night and day phases',
        'Optional vote tokens, role markers or a narrator app',
      ],
      setup: [
        'Pick a narrator who does not play; they shuffle and deal one secret role card face down to every other player.',
        'Set the ratio: usually one werewolf per 4–5 players (for example 2 wolves at 8–10 players), with the rest villagers and 1–2 special roles.',
        'Each player looks at their own card and hides it again; no one may reveal their role.',
        'The narrator explains the special roles in play and starts the first night with everyone’s eyes closed.',
      ],
      turns: [
        {
          title: '1. Night',
          text: 'Everyone closes their eyes. The narrator wakes the werewolves, who silently choose a victim, then wakes the special roles one by one to use their abilities in the fixed order.',
        },
        {
          title: '2. Dawn',
          text: 'The narrator announces who died overnight; that player stays silent and no longer votes, though they may watch.',
        },
        {
          title: '3. Day discussion',
          text: 'Survivors discuss freely, defend themselves or accuse their neighbours while trying to identify the wolves.',
        },
        {
          title: '4. Vote',
          text: 'At the narrator’s signal every living player votes; the player with the most votes is eliminated, and then another night begins.',
        },
      ],
      rules: [
        {
          title: 'Roles and abilities',
          text: 'The Seer learns one player’s role at night, the Doctor may save a victim, the Hunter takes someone down when they die, and the Witch has one healing and one poison potion.',
        },
        {
          title: 'What players may not do',
          text: 'Dead players may not speak or drop hints, and living players may not show their cards or use secret signals at night.',
        },
        {
          title: 'Narrator impartiality',
          text: 'The narrator may not hint, comment on votes or steer decisions; they only announce deaths and keep the phase order.',
        },
        {
          title: 'Simultaneous night actions and parity',
          text: 'All night actions happen in the same night and resolve in the narrator’s fixed order. Wolves win when their numbers equal the villagers; the village wins when every wolf is eliminated.',
        },
      ],
      scoring: [
        'The game uses no points: the village wins by eliminating all werewolves, and the wolves win by reaching equal numbers with the villagers.',
        'Optionally, groups can keep team or role scores, awarding points for each win and a bonus for surviving.',
      ],
      tips: [
        'Listen more than you talk: players who suddenly change accusations or jump to conclusions draw attention.',
        'The Seer should hold information until it can swing a vote, revealing it only when protected or decisive.',
        'As a wolf, keep a consistent villager story and avoid defending a partner too obviously.',
      ],
      mistakes: [
        'Talking too much and giving details that contradict your earlier story.',
        'Revealing too early that you are the Seer and becoming the wolves’ obvious target the next night.',
        'Letting the narrator steer suspicion, or miscounting the majority needed at the vote.',
      ],
      variants: [
        'One Night Ultimate Werewolf compresses the game into a single night and day and can use an app as narrator.',
        'Groups can swap the role set: no special roles for beginners, or Cupid, the Piper and other characters for experienced tables.',
        'Play from 6 players upward; for very large groups add one wolf for every 4–5 extra players.',
      ],
    },
  },
  {
    slug: 'mafia',
    players: { min: 6, max: 16 },
    playTime: { min: 20, max: 40 },
    age: 12,
    year: 1986,
    designer: 'Dimitry Davidoff',
    publisher: 'Public domain / party game',
    complexity: 2,
    artKey: 'masks',
    palette: { bg: '#141414', accent: '#c1121f', ink: '#050505', soft: '#f5f0e1' },
    youtube: {
      id: 'vwJaNNV5KTE',
      title: 'How to Play Mafia',
      channel: 'Triple S Games',
    },
    ro: {
      name: 'Mafia',
      aliases: ['mafia game', 'jocul mafiei', 'mafie', 'mafia party game', 'werewolf mafia'],
      tagline: 'Noaptea mafioții lovesc, ziua orașul anchetează: minciuni, alianțe și voturi care decid cine trăiește.',
      description:
        'Mafia este jocul clasic de deducție socială în care un grup de orașeni nevinovați încearcă să demaște mafia infiltrată printre ei. În fiecare noapte mafioții aleg o victimă, iar Detectivul și Doctorul pot investiga sau salva; ziua toți dezbat și votează pe cine elimină. Orășenii câștigă dacă lichidează toată mafia, iar mafia câștigă când ajunge la număr egal cu orășenii.',
      complexityLabel: 'Ușor',
      categories: ['Deducție socială', 'Bluff', 'Strategie', 'Petrecere'],
      components: [
        'Cărți de rol: mafioți, orășeni de rând și roluri opționale precum Detectivul sau Doctorul',
        'Un narator care cunoaște toate rolurile și conduce nopțile și zilele',
        'Jetoane de vot sau de viață și, opțional, un cronometru pentru dezbateri',
      ],
      setup: [
        'Alege un narator care nu participă; acesta pregătește cărțile de rol și le împarte cu fața în jos fiecărui jucător.',
        'Stabilește echilibrul: la 6–8 jucători folosiți 1–2 mafioți, la 9–16 folosiți 2–4 mafioți; restul sunt orășeni, plus eventual Detectivul și Doctorul.',
        'Fiecare jucător își privește în secret cartea și o ascunde; nimeni nu are voie să arate cartea sau să șoptească altcuiva rolul.',
        'Naratorul anunță ce roluri opționale sunt în joc, apoi cere tuturor să închidă ochii pentru prima noapte.',
      ],
      turns: [
        {
          title: '1. Noaptea',
          text: 'Cu toții închid ochii: naratorul trezește mafioții, care aleg în tăcere victima, apoi Detectivul să ancheteze un jucător și Doctorul să încerce să salveze pe cineva.',
        },
        {
          title: '2. Dimineața',
          text: 'Naratorul anunță cine a murit peste noapte; jucătorul eliminat nu mai vorbește și nu mai votează.',
        },
        {
          title: '3. Dezbaterea',
          text: 'Orășenii supraviețuitori discută, își acuză suspecții și își construiesc teoriile despre cine ar putea fi mafiot.',
        },
        {
          title: '4. Votul zilei',
          text: 'Se votează eliminarea unui jucător; la egalitate se aplică regula stabilită dinainte (de exemplu vot repetat sau nimeni eliminat), apoi începe următoarea noapte.',
        },
      ],
      rules: [
        {
          title: 'Fără comunicare privată',
          text: 'Jucătorii vii nu au voie să vorbească în afara dezbaterii publice, să facă semne sau să trimită mesaje; totul se spune la vedere.',
        },
        {
          title: 'Naratorul este imparțial',
          text: 'Naratorul nu comentează, nu dă indicii și nu protejează nicio echipă; el doar cheamă rolurile și anunță morțile.',
        },
        {
          title: 'Morții tac',
          text: 'Jucătorii eliminați nu mai vorbesc, nu mai votează și nu mai pot influența jocul, nici măcar cu reacții.',
        },
        {
          title: 'Egalități și finalul jocului',
          text: 'Regula egalității se anunță la început (de obicei fără eliminare sau vot repetat). Mafia câștigă când numărul mafioților egalează pe cel al orășenilor; orașul câștigă când toți mafioții sunt eliminați.',
        },
      ],
      scoring: [
        'Se joacă pe echipe: orașul câștigă dacă elimină toți mafioții, iar mafia câștigă dacă ajunge la paritate cu orașul.',
        'Opțional, se pot acorda puncte pe echipe sau individuale pentru victorii, supraviețuire și eliminarea corectă a unui mafiot.',
      ],
      tips: [
        'Urmărește cine își schimbă votul prea ușor și cine se grăbește să elimine jucătorii tăcuți: mafia profită de haos.',
        'Ca Detectiv, strânge informații înainte să te expui și anunță rezultatul doar când ai un aliat credibil.',
        'Ca Doctor, alternează protecțiile și nu repeta aceeași țintă în nopți consecutive, ca să nu fii anticipat de mafie.',
      ],
      mistakes: [
        'Să porți discuții private sau să faci semne în timpul nopții, ceea ce strică jocul.',
        'Să elimini jucători doar pentru că tac sau vorbesc mult, fără să cântărești argumentele.',
        'Să neglijezi regula de egalitate stabilită la început, ajungând la certuri în momentul votului.',
      ],
      variants: [
        'Roluri clasice suplimentare: Detectiv, Doctor, un justițiar cu o singură eliminare sau Bodyguard, în funcție de experiența grupului.',
        'Varianta Godfather folosește un naș care apare nevinovat la ancheta Detectivului și coordonează mafia.',
        'Grupurile mici de 6–8 jucători merg cu 1–2 mafioți și dezbateri scurte; grupurile mari pot folosi 3–4 mafioți și discuții cronometrate de 2–3 minute.',
      ],
    },
    en: {
      name: 'Mafia',
      aliases: ['mafia game', 'jocul mafiei', 'mafie', 'mafia party game', 'werewolf mafia'],
      tagline: 'The Mafia strikes at night and the town investigates by day: lies, alliances and votes decide who lives.',
      description:
        'Mafia is the classic social deduction game in which innocent townspeople try to unmask the Mafia hidden among them. Each night the Mafia choose a victim while the Detective and Doctor may investigate or save someone; by day everyone debates and votes on who to eliminate. The town wins by eliminating every Mafioso, while the Mafia wins by reaching equal numbers with the town.',
      complexityLabel: 'Easy',
      categories: ['Social Deduction', 'Bluffing', 'Strategy', 'Party'],
      components: [
        'Role cards: Mafia members, ordinary townspeople and optional roles such as Detective or Doctor',
        'One narrator who knows every role and runs the nights and days',
        'Vote or life tokens and, optionally, a timer for discussions',
      ],
      setup: [
        'Choose a narrator who does not play; they prepare the role cards and deal one face down to each player.',
        'Balance the teams: with 6–8 players use 1–2 Mafia, with 9–16 use 2–4 Mafia; everyone else is a townsperson, possibly including a Detective and a Doctor.',
        'Each player secretly checks their card and hides it; no one may show their card or whisper their role.',
        'The narrator announces which optional roles are in play, then asks everyone to close their eyes for the first night.',
      ],
      turns: [
        {
          title: '1. Night',
          text: 'With every eye closed, the narrator wakes the Mafia, who silently choose a victim; then wakes the Detective to investigate one player and the Doctor to try to save someone.',
        },
        {
          title: '2. Morning',
          text: 'The narrator announces who died overnight; the eliminated player no longer speaks or votes.',
        },
        {
          title: '3. Discussion',
          text: 'Surviving townspeople debate, accuse suspects and build theories about who might be Mafia.',
        },
        {
          title: '4. Day vote',
          text: 'Players vote to eliminate someone; ties follow the rule agreed in advance (for example a re-vote or no elimination), and then the next night begins.',
        },
      ],
      rules: [
        {
          title: 'No private signalling',
          text: 'Living players may not talk outside the public discussion, make hand signals or send messages; everything is said in the open.',
        },
        {
          title: 'The narrator is impartial',
          text: 'The narrator does not comment, hint or protect any team; they only call the roles and announce deaths.',
        },
        {
          title: 'The dead stay silent',
          text: 'Eliminated players no longer speak, vote or influence the game, not even with reactions.',
        },
        {
          title: 'Ties and game end',
          text: 'The tie rule is announced at the start (usually no elimination or a re-vote). The Mafia wins when their numbers equal the townspeople; the town wins when every Mafioso is eliminated.',
        },
      ],
      scoring: [
        'The game is team-based: the town wins by eliminating every Mafioso, and the Mafia wins by reaching parity with the town.',
        'Optionally, groups can award team or individual points for wins, survival and correctly voting out a Mafioso.',
      ],
      tips: [
        'Watch who flips votes easily and who rushes to eliminate quiet players: the Mafia thrives on chaos.',
        'As Detective, gather information before exposing yourself and share results only when you have a credible ally.',
        'As Doctor, vary your protections instead of repeating the same target on consecutive nights, or the Mafia will predict you.',
      ],
      mistakes: [
        'Holding private conversations or signalling during the night, which breaks the game.',
        'Eliminating players just for being quiet or talkative without weighing their arguments.',
        'Ignoring the tie rule agreed at the start and arguing about it when the vote is tied.',
      ],
      variants: [
        'Classic extra roles include the Detective, Doctor, a one-shot vigilante or Bodyguard, depending on group experience.',
        'The Godfather variant adds a crime boss who appears innocent to the Detective and coordinates the Mafia.',
        'Small groups of 6–8 work with 1–2 Mafia and short debates; large groups can use 3–4 Mafia and timed 2–3 minute discussions.',
      ],
    },
  },
  {
    slug: 'unstable-unicorns',
    players: { min: 2, max: 8 },
    playTime: { min: 30, max: 45 },
    age: 14,
    year: 2017,
    designer: 'Ramy Badie',
    publisher: 'Unstable Games',
    complexity: 2,
    artKey: 'unicorn',
    palette: { bg: '#4b2a7b', accent: '#ff70a6', ink: '#24123d', soft: '#f3e8ff' },
    youtube: {
      id: '3T3--vdMs84',
      title: 'How to Play UNSTABLE UNICORNS - A Party Card Game of Brutal Unicornicide',
      channel: 'Play-In Games',
    },
    ro: {
      name: 'Unstable Unicorns',
      aliases: ['unstable unicorn', 'unicorni instabili', 'joc unicorni', 'unstable unicorns party'],
      tagline: 'Adună-ți armata de unicorni: țintește, trădează și umple-ți grajdul înaintea tuturor.',
      description:
        'Unstable Unicorns este un joc de cărți de petrecere în care fiecare își construiește un grajd (Stable) de unicorni, folosind cărți Unicorn, Magic, Upgrade și Downgrade. Începi cu un Baby Unicorn și cinci cărți în mână, iar la fiecare tură tragi, joci sau mai tragi o carte, în timp ce cărțile Instant pot schimba orice plan pe nepregătite. Câștigă primul jucător care strânge numărul necesar de unicorni în grajd: 7 la 2–5 jucători sau 6 la 6–8 jucători.',
      complexityLabel: 'Ușor',
      categories: ['Petrecere', 'Cărți', 'Interacțiune', 'Umor'],
      components: [
        '135 de cărți: 114 cărți cu spate negru (Unicorn, Magic, Upgrade, Downgrade, Instant), 13 cărți Baby Unicorn și 8 cărți de referință',
        'Instrucțiuni și spațiu de joc pentru câte un grajd (Stable) în fața fiecărui jucător',
        'Teancul de cărți cu spate negru, teancul de aruncare și grădinița (Nursery) cu Baby Unicornii rămași',
      ],
      setup: [
        'Separă cele 13 cărți Baby Unicorn și cele 8 cărți de referință de cele 114 cărți cu spate negru; amestecă pachetul principal și împarte câte 5 cărți fiecărui jucător.',
        'Pune teancul rămas cu fața în jos ca pachet de tras și lasă loc lângă el pentru teancul de aruncare.',
        'Fiecare jucător alege o carte Baby Unicorn și o așază în grajdul său; Baby Unicornul rămas formează grădinița (Nursery).',
        'Dă fiecărui jucător câte o carte de referință; începe jucătorul care poartă cele mai multe culori, iar jocul continuă în sensul acelor de ceasornic.',
      ],
      turns: [
        {
          title: '1. Începutul turei',
          text: 'Activează efectele din grajdul tău care se declanșează „la începutul turei tale”; dacă alegi să nu le folosești acum, le pierzi pentru tura respectivă.',
        },
        {
          title: '2. Tragerea',
          text: 'Trage obligatoriu o carte din pachet.',
        },
        {
          title: '3. Acțiunea',
          text: 'Alege o singură acțiune: joacă o carte Unicorn, Magic, Upgrade sau Downgrade din mână ori mai trage o carte din pachet.',
        },
        {
          title: '4. Finalul turei',
          text: 'Rezolvă efectele de la finalul turei și aruncă din mână până când rămâi cu cel mult 7 cărți (limita de mână obișnuită).',
        },
      ],
      rules: [
        {
          title: 'Cărți Instant și lanțul de răspunsuri',
          text: 'Cărțile Instant se pot juca oricând, chiar și în afara turei tale, ca răspuns la o altă acțiune; lanțul se rezolvă în ordine inversă (ultima carte jucată se rezolvă prima).',
        },
        {
          title: 'Unicorni, Upgrade și Downgrade',
          text: 'Unicornii rămân în grajd până sunt distruși sau sacrificați; Upgrade și Downgrade rămân în grajdul țintei și îi modifică regulile, în timp ce cărțile Magic produc un efect o singură dată și merg la aruncări.',
        },
        {
          title: 'Baby Unicorn și țintele',
          text: 'Baby Unicornul este protejat: dacă ar trebui sacrificat, distrus sau returnat în mână, se întoarce în grădiniță. Respectă întotdeauna formularea cărții privind ținta (propriul grajd, grajdul altui jucător sau orice grajd).',
        },
        {
          title: 'Condiția de victorie',
          text: 'Câștigă primul jucător care are în grajd numărul cerut de unicorni: 7 la 2–5 jucători sau 6 la 6–8 jucători. Baby Unicornul contează ca unicorn, iar victoria se verifică după rezolvarea completă a lanțului de Instant.',
        },
      ],
      scoring: [
        'Jocul nu folosește puncte: câștigă inmediat primul jucător care atinge numărul necesar de unicorni în grajd.',
        'Dacă pachetul se termină înainte ca cineva să câștige, câștigă jucătorul cu cei mai mulți unicorni în grajd; la egalitate se adună literele numelor tuturor unicornilor din grajd.',
      ],
      tips: [
        'Păstrează o carte Instant sau un Neigh pentru momentul în care un adversar e la un unicorn de victorie sau încearcă să-ți distrugă un unicorn-cheie.',
        'Folosește Downgrade-urile pe lider și nu risipi Magic-urile pe jucătorii deja blocați.',
        'Când mâna e aproape goală, alege acțiunea de a mai trage o carte în loc să joci ceva slab; nu uita însă de limita de 7 cărți la finalul turei.',
      ],
      mistakes: [
        'Să joci Instant-urile prea devreme, când încă nu ești amenințat, și să rămâi fără apărare când contează.',
        'Să uiți limita de 7 cărți în mână la finalul turei sau efectele de la începutul turei.',
        'Să crezi că Baby Unicornul nu contează pentru victorie sau că poate fi distrus ca un unicorn obișnuit.',
      ],
      variants: [
        'La 2 jucători se scot din pachet anumite cărți (printre care Basic Unicorn, Queen Bee Unicorn, Seductive Unicorn, Rainbow Unicorn și unele Magic/Instant) și fiecare primește din start un Neigh.',
        'La 6–8 jucători ținta de victorie scade la 6 unicorni în grajd.',
        'Expansiunile (Unstable Unicorns: Unicorns of Legend, Dinosaurs, Nightmares etc.) pot fi amestecate în pachet, iar ediția NSFW oferă un umor pentru adulți.',
      ],
    },
    en: {
      name: 'Unstable Unicorns',
      aliases: ['unstable unicorn', 'unicorni instabili', 'joc unicorni', 'unstable unicorns party'],
      tagline: 'Build your unicorn army: target, betray and fill your Stable before anyone else.',
      description:
        'Unstable Unicorns is a party card game in which everyone builds a Stable of unicorns using Unicorn, Magic, Upgrade and Downgrade cards. You start with a Baby Unicorn and five cards in hand; each turn you draw, play or draw again, while Instant cards can wreck any plan at a moment’s notice. The first player to reach the required number of unicorns in their Stable wins: 7 with 2–5 players or 6 with 6–8 players.',
      complexityLabel: 'Easy',
      categories: ['Party', 'Card Game', 'Take That', 'Humor'],
      components: [
        '135 cards: 114 black-backed cards (Unicorn, Magic, Upgrade, Downgrade, Instant), 13 Baby Unicorn cards and 8 reference cards',
        'Rulebook and a play area for each player’s Stable',
        'Black-backed draw deck, discard pile and the Nursery for unused Baby Unicorns',
      ],
      setup: [
        'Separate the 13 Baby Unicorn cards and 8 reference cards from the 114 black-backed cards; shuffle the main deck and deal 5 cards to each player.',
        'Place the remaining stack face down as the draw deck and leave room beside it for a discard pile.',
        'Each player chooses a Baby Unicorn card and places it in their Stable; the remaining Baby Unicorns form the Nursery.',
        'Give each player a reference card; the player wearing the most colours goes first, and play continues clockwise.',
      ],
      turns: [
        {
          title: '1. Beginning of turn',
          text: 'Resolve any effects in your Stable that trigger at the beginning of your turn; if you skip them now, you lose them for this turn.',
        },
        {
          title: '2. Draw phase',
          text: 'Draw one card from the deck; this draw is mandatory.',
        },
        {
          title: '3. Action phase',
          text: 'Take one action only: play a Unicorn, Magic, Upgrade or Downgrade card from your hand, or draw one more card from the deck.',
        },
        {
          title: '4. End of turn',
          text: 'Resolve end-of-turn effects and discard from your hand until you hold no more than 7 cards (the standard hand limit).',
        },
      ],
      rules: [
        {
          title: 'Instant cards and response chains',
          text: 'Instant cards can be played at any time, even outside your turn, in response to another action; the chain resolves in reverse order, so the last card played resolves first.',
        },
        {
          title: 'Unicorns, Upgrades and Downgrades',
          text: 'Unicorns stay in a Stable until destroyed or sacrificed; Upgrades and Downgrades stay in the target’s Stable and change the rules, while Magic cards have a one-time effect and then go to the discard pile.',
        },
        {
          title: 'Baby Unicorns and targets',
          text: 'A Baby Unicorn is protected: if it would be sacrificed, destroyed or returned to hand, it goes back to the Nursery instead. Always follow each card’s target wording (your own Stable, another player’s Stable or any Stable).',
        },
        {
          title: 'Winning condition',
          text: 'The first player with the required number of Unicorns in their Stable wins: 7 with 2–5 players or 6 with 6–8 players. The starting Baby Unicorn counts as a Unicorn, and a win is checked only after the whole Instant chain has resolved.',
        },
      ],
      scoring: [
        'The game uses no points: the first player to reach the required number of Unicorns in their Stable wins immediately.',
        'If the deck runs out before anyone wins, the player with the most Unicorns in their Stable wins; ties are broken by counting the letters in the names of all Unicorn cards in each tied Stable.',
      ],
      tips: [
        'Save an Instant or Neigh card for the moment an opponent is one Unicorn from winning or tries to destroy a key Unicorn.',
        'Aim Downgrades at the leader and don’t waste Magic cards on players who are already blocked.',
        'When your hand is nearly empty, take the draw action instead of playing something weak; just remember the 7-card hand limit at end of turn.',
      ],
      mistakes: [
        'Playing Instants too early when you are not threatened, leaving yourself defenceless when it matters.',
        'Forgetting the 7-card hand limit at the end of your turn or the beginning-of-turn triggers in your Stable.',
        'Thinking the Baby Unicorn does not count toward victory or can be destroyed like an ordinary Unicorn.',
      ],
      variants: [
        'With 2 players, remove certain cards from the deck (including Basic Unicorns, Queen Bee Unicorn, Seductive Unicorn, Rainbow Unicorn and some Magic/Instant cards) and give each player a Neigh card to start.',
        'With 6–8 players, the winning target drops to 6 Unicorns in your Stable.',
        'Expansions (Unstable Unicorns: Unicorns of Legend, Dinosaurs, Nightmares and more) can be shuffled into the deck, and the NSFW edition offers adult humour.',
      ],
    },
  },
];
