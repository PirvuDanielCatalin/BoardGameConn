import type { NewGameSeed } from '../game-seed';

type DixitExpansionInput = {
  slug: string;
  title: string;
  year: number;
  artist: string;
  roAliases: string[];
  enAliases: string[];
  roTagline: string;
  enTagline: string;
  roDescription: string;
  enDescription: string;
  palette: NewGameSeed['palette'];
  youtube: NewGameSeed['youtube'];
};

function dixitExpansion({
  slug,
  title,
  year,
  artist,
  roAliases,
  enAliases,
  roTagline,
  enTagline,
  roDescription,
  enDescription,
  palette,
  youtube,
}: DixitExpansionInput): NewGameSeed {
  const roName = `Dixit ${title}`;
  const enName = `Dixit ${title}`;

  return {
    slug,
    players: { min: 3, max: 12 },
    playTime: { min: 30, max: 30 },
    age: 8,
    year,
    designer: 'Jean-Louis Roubira',
    publisher: 'Libellud',
    complexity: 2,
    artKey: 'masks',
    palette,
    youtube,
    ro: {
      name: roName,
      aliases: roAliases,
      tagline: roTagline,
      description: roDescription,
      complexityLabel: 'Ușor',
      categories: ['Extensie', 'Petrecere', 'Imaginație', 'Familie'],
      components: [
        '84 de cărți ilustrate mari, fără text, cu universo vizual unic',
        'Cutie de extensie Libellud (nu include tabla, pionii sau cadranele de vot din jocul de bază)',
      ],
      setup: [
        'Ai nevoie de un joc de bază Dixit (Dixit, Dixit Odyssey sau Dixit – Disney Edition) pentru tablă, pioni, cadrane de vot și reguli.',
        `Amestecă cele 84 de cărți Dixit ${title} în pachetul jocului de bază sau folosește doar pachetul extensiei ca teanc de tragere, împreună cu componentele de bază.`,
        'Aplică așezarea standard: fiecare jucător primește 6 cărți (7 la 3 jucători), iar primul povestitor este ales prin orice metodă convenită.',
      ],
      turns: [
        {
          title: '1. Povestitorul dă indiciul',
          text: 'Povestitorul alege o carte din mână și rostește un cuvânt, o propoziție sau o poveste scurtă inspirată de imagine, fără să arate cartea.',
        },
        {
          title: '2. Ceilalți aleg cărți potrivite',
          text: 'Fiecare dintre ceilalți jucători alege în secret o carte din mână care i se pare că se potrivește indiciului și o predă cu fața în jos povestitorului.',
        },
        {
          title: '3. Amestecare și dezvăluire',
          text: 'Povestitorul amestecă propria carte cu cele primite și le așază pe masă cu fața în sus, lăsând spațiu între ele pentru vot.',
        },
        {
          title: '4. Vot, punctaj și tură nouă',
          text: 'Fiecare jucător, în afară de povestitor, votează în secret cartea povestitorului. Se calculează punctele, cărțile ies din joc, toți își completează mâna, iar următorul jucător devine povestitor.',
        },
      ],
      rules: [
        {
          title: 'Compatibilitate universală',
          text: `Cărțile din Dixit ${title}, create de ${artist}, sunt compatibile cu toate jocurile de bază Dixit și pot fi combinate liber cu orice altă extensie Dixit.`,
        },
        {
          title: 'Indiciul povestitorului',
          text: 'Indiciul trebuie să aibă legătură cu imaginea proprie, dar să rămână suficient de ambiguu: nu se permite arătarea cărții sau descrierea mecanică a obiectelor.',
        },
        {
          title: 'Votul',
          text: 'Un jucător nu poate vota propria carte. Când sunt 3 jucători, cei doi non-povestitori contribuie fiecare cu câte două cărți, iar la 7 sau mai mulți jucători se poate folosi votul pentru un al doilea card.',
        },
        {
          title: 'Finalul jocului',
          text: 'În regulile actuale, jocul se încheie când teancul de tragere se epuizează și câștigă jucătorul cu cele mai multe puncte. În regulile clasice, câștigă primul care ajunge la 30 de puncte.',
        },
      ],
      scoring: [
        'Dacă unii, dar nu toți jucătorii ghicesc cartea povestitorului, povestitorul primește 3 puncte, iar fiecare jucător care a ghicit primește 3 puncte.',
        'Fiecare vot primit de o altă carte decât cea a povestitorului aduce 1 punct autorului ei.',
        'Dacă nimeni sau toți ghicesc, povestitorul primește 0 puncte, iar fiecare alt jucător primește 2 puncte.',
      ],
      tips: [
        `Stilul vizual al expansiunii ${title} este semnat de ${artist}; folosește-l ca inspirație pentru indicii care lasă loc de interpretare.`,
        'Alege indicii nici prea evidenți, nici prea obscuri: vrei ca unul sau doi jucători să recunoască imaginea, nu toți și nici nimeni.',
        'Urmărește imaginile deja jucate ca să înțelegi ce asocieri preferă grupul tău.',
      ],
      mistakes: [
        'Să încerci să joci extensia fără un joc de bază Dixit: ai nevoie de tablă, pioni, cadrane de vot și reguli.',
        'Să dai indicii prea literale (descrii direct obiectul) sau prea personale, pe care nimeni altcineva nu le poate ghici.',
        'Să votezi propria carte sau să uiți să completezi mâna până la 6 cărți după fiecare tură.',
      ],
      variants: [
        'Poți folosi extensia singură cu jocul de bază sau o poți amesteca cu mai multe extensii Dixit pentru un pachet mereu proaspăt.',
        'Cu Dixit Odyssey poți juca până la 12 jucători, iar la 7+ jucători se poate folosi votul cu două cărți.',
      ],
      note: `Extensie oficială Dixit lansată în ${year}, cu 84 de cărți. Necesită jocul de bază Dixit, Dixit Odyssey sau Dixit – Disney Edition.`,
    },
    en: {
      name: enName,
      aliases: enAliases,
      tagline: enTagline,
      description: enDescription,
      complexityLabel: 'Easy',
      categories: ['Expansion', 'Party', 'Imagination', 'Family'],
      components: [
        '84 large illustrated text-free cards with a unique visual universe',
        'Libellud expansion box (does not include the board, pawns or voting dials from the base game)',
      ],
      setup: [
        'You need a Dixit base game (Dixit, Dixit Odyssey or Dixit – Disney Edition) for the board, pawns, voting dials and rules.',
        `Shuffle the 84 Dixit ${title} cards into the base game deck or use the expansion deck on its own as the draw pile together with the base components.`,
        'Follow standard setup: each player receives 6 cards (7 with 3 players), and the first storyteller is chosen by any agreed method.',
      ],
      turns: [
        {
          title: '1. The storyteller gives a clue',
          text: 'The storyteller picks a card from hand and says a word, sentence or short story inspired by the image, without showing the card.',
        },
        {
          title: '2. The others choose matching cards',
          text: 'Every other player secretly picks a card from hand that seems to match the clue and hands it face down to the storyteller.',
        },
        {
          title: '3. Shuffle and reveal',
          text: 'The storyteller shuffles their own card together with the submitted cards and lays them face up on the table, spaced out for voting.',
        },
        {
          title: '4. Vote, score and next round',
          text: 'Every player except the storyteller secretly votes for the storyteller card. Points are scored, the cards are discarded, everyone refills their hand, and the next player becomes storyteller.',
        },
      ],
      rules: [
        {
          title: 'Universal compatibility',
          text: `The Dixit ${title} cards, illustrated by ${artist}, are compatible with every Dixit base game and can be freely combined with any other Dixit expansion.`,
        },
        {
          title: 'The storyteller clue',
          text: 'The clue must relate to your own image while staying ambiguous enough: showing the card or mechanically describing objects is not allowed.',
        },
        {
          title: 'Voting',
          text: 'A player cannot vote for their own card. With 3 players, both non-storytellers contribute two cards each; with 7 or more players, voting for a second card may be used.',
        },
        {
          title: 'End of the game',
          text: 'Under the current rules, the game ends when the draw pile is exhausted and the player with the most points wins. Under the classic rules, the first player to reach 30 points wins.',
        },
      ],
      scoring: [
        'If some, but not all, players guess the storyteller card, the storyteller scores 3 points and each correct guesser scores 3 points.',
        'Each vote received by a card other than the storyteller card gives 1 point to that card’s owner.',
        'If nobody or everybody guesses correctly, the storyteller scores 0 points and every other player scores 2 points.',
      ],
      tips: [
        `The visual style of the ${title} expansion is signed by ${artist}; use it as inspiration for clues that leave room for interpretation.`,
        'Choose clues that are neither too obvious nor too obscure: aim for one or two players to recognise the image, not everyone and not nobody.',
        'Watch the cards already played to learn which associations your group enjoys.',
      ],
      mistakes: [
        'Trying to play the expansion without a Dixit base game: you still need the board, pawns, voting dials and rules.',
        'Giving clues that are too literal (directly describing the object) or too personal for anyone else to guess.',
        'Voting for your own card or forgetting to refill your hand to 6 cards after each round.',
      ],
      variants: [
        'Play the expansion on its own with the base game, or mix it with several Dixit expansions for an ever-fresh deck.',
        'With Dixit Odyssey you can play up to 12 players, and with 7+ players the two-card vote can be used.',
      ],
      note: `Official Dixit expansion released in ${year}, containing 84 cards. Requires Dixit, Dixit Odyssey or Dixit – Disney Edition base game.`,
    },
  };
}

export const DIXIT_SEEDS: NewGameSeed[] = [
  {
    slug: 'dixit',
    players: { min: 3, max: 8 },
    playTime: { min: 30, max: 30 },
    age: 8,
    year: 2008,
    designer: 'Jean-Louis Roubira',
    publisher: 'Libellud',
    complexity: 2,
    artKey: 'masks',
    palette: { bg: '#3a2c6e', accent: '#f3b25a', ink: '#1a1236', soft: '#f7ecd7' },
    youtube: {
      id: 'Qi4MoW6NuaQ',
      title: 'How to Play Dixit',
      channel: 'Triple S Games',
    },
    ro: {
      name: 'Dixit',
      aliases: ['dixit', 'dixit joc', 'dixit joc de baza', 'jocul dixit'],
      tagline: 'Povestește, ghicește și citește mințile: 84 de imagini onirice și un indiciu bine ales fac fiecare rundă unică.',
      description:
        'Dixit este un joc de societate de petrecere și deducție bazat pe imaginație, în care fiecare jucător devine pe rând povestitor. Povestitorul alege una dintre cele 84 de cărți ilustrate de Marie Cardouat și rostește un indiciu inspirat de ea, suficient de ambiguu pentru ca doar unii jucători să o recunoască. Ceilalți aleg cărți care par să se potrivească indiciului, apoi toți votează în secret imaginea povestitorului. Câștigă jucătorul care își citește cel mai bine publicul și care aleargă cel mai repede cu iepurele pe tabla de scor.',
      complexityLabel: 'Ușor',
      categories: ['Petrecere', 'Imaginație', 'Deducție', 'Familie'],
      components: [
        '84 de cărți ilustrate mari, fără text, semnate Marie Cardouat',
        '8 cadrane de vot pentru până la 8 jucători (ediția actuală)',
        '8 pioni iepure din lemn',
        '1 tablă de joc cu pistă de scor, 8 locuri pentru cărți și ghid de punctaj',
        'Regulament complet în limba aleasă',
      ],
      setup: [
        'Amestecă cele 84 de cărți și împarte 6 cărți fiecărui jucător (7 cărți în jocul cu 3 jucători). Restul pachetului formează teancul de tragere.',
        'Fiecare jucător ia un iepure din lemn, un cadran de vot și își plasează iepurele la începutul pistei de scor.',
        'Alegeți primul povestitor (de obicei jucătorul care a citit ultima carte sau cel mai tânăr jucător).',
      ],
      turns: [
        {
          title: '1. Povestitorul alege o carte și dă indiciul',
          text: 'Povestitorul se uită la cele 6 cărți din mână, alege una și rostește un cuvânt, o propoziție sau o poveste scurtă inspirată de imagine. Nu arată cartea și nu explică direct ce se vede în ea.',
        },
        {
          title: '2. Ceilalți jucători aleg o carte potrivită',
          text: 'Fiecare dintre ceilalți jucători alege în secret o carte din mână care i se pare că se potrivește indiciului și o predă cu fața în jos povestitorului. La 3 jucători, fiecare non-povestitor trimite câte două cărți.',
        },
        {
          title: '3. Amestec și dezvăluire',
          text: 'Povestitorul amestecă propria carte cu cele primite și le așază pe masă cu fața în sus, în linie, cu spațiu între ele pentru vot.',
        },
        {
          title: '4. Votare, punctaj și tură nouă',
          text: 'Toți jucătorii, mai puțin povestitorul, votează în secret cu cadranul cartea povestitorului, fără a putea vota propria carte. Se numără voturile și punctele, cărțile ies din joc, fiecare își completează mâna, iar următorul jucător din stânga devine povestitor.',
        },
      ],
      rules: [
        {
          title: 'Indiciul',
          text: 'Indiciul poate fi un cuvânt, o propoziție, un sunet sau o poveste scurtă legată de imaginea ta. Trebuie să fie suficient de clar pentru ca cineva să găsească cartea, dar suficient de ambiguu pentru ca nu toți să o găsească.',
        },
        {
          title: 'Votul',
          text: 'Fiecare jucător care nu este povestitor votează exact o carte dintre cele de pe masă, alta decât propria carte. Cu 3 jucători, tabloul are minimum 5 cărți și fiecare non-povestitor contribuie cu două cărți.',
        },
        {
          title: 'Punctajul',
          text: 'Dacă unii, dar nu toți, ghicesc cartea povestitorului, povestitorul primește 3 puncte, iar fiecare jucător care a ghicit primește 3 puncte. Fiecare vot primit de o altă carte aduce 1 punct autorului ei. Dacă nimeni sau toți ghicesc, povestitorul primește 0, iar fiecare alt jucător primește 2 puncte.',
        },
        {
          title: 'Finalul jocului',
          text: 'În regulile actuale, jocul se încheie când teancul de tragere se epuizează; câștigă jucătorul cu cele mai multe puncte. În regulile originale, câștigă primul jucător care ajunge la 30 de puncte.',
        },
      ],
      scoring: [
        'Unii, dar nu toți ghicesc: povestitorul și fiecare jucător care a ghicit primesc câte 3 puncte.',
        'Fiecare vot primit de o carte care nu aparține povestitorului aduce 1 punct autorului cărții.',
        'Nimeni sau toți ghicesc: povestitorul primește 0 puncte, iar fiecare alt jucător primește 2 puncte.',
        'Jucătorul cu cele mai multe puncte când se epuizează teancul de tragere câștigă partida (sau primul la 30 de puncte în regulile clasice).',
      ],
      tips: [
        'Alege un indiciu care să funcționeze pentru cel puțin un jucător, dar nu pentru toți: echilibrul este secretul jocului.',
        'Inspiră-te din cărțile deja jucate și din personalitatea grupului: o referință comună poate fi mai puternică decât o descriere literală.',
        'Nu repeta aceleași tipuri de indicii la fiecare tură; variază între emoții, locuri, personaje și senzații.',
      ],
      mistakes: [
        'Să dai indicii prea evidente: dacă toată lumea ghicește, povestitorul primește 0 puncte.',
        'Să dai indicii prea obscure: dacă nimeni nu ghicește, povestitorul tot nu punctează.',
        'Să votezi propria carte sau să uiți să completezi mâna până la 6 cărți după fiecare tură.',
      ],
      variants: [
        'Poți amesteca orice extensie Dixit cu pachetul de bază; fiecare extensie adaugă 84 de cărți noi.',
        'Cu regulile din Dixit Odyssey se poate juca până la 12 jucători și se pot încerca variantele Dixit Party sau Team Dixit.',
      ],
    },
    en: {
      name: 'Dixit',
      aliases: ['dixit', 'dixit game', 'dixit base game', 'dixit board game'],
      tagline: 'Tell a story, guess the card and read minds: 84 dreamlike images and one clever clue make every round unique.',
      description:
        'Dixit is a party and deduction board game powered by imagination, where every player becomes the storyteller in turn. The storyteller picks one of the 84 cards illustrated by Marie Cardouat and gives a clue inspired by it, ambiguous enough that only some players recognise it. The others choose cards that seem to match the clue, then everyone secretly votes for the storyteller’s image. The winner is the player who best reads the room and races ahead with their rabbit on the score track.',
      complexityLabel: 'Easy',
      categories: ['Party', 'Imagination', 'Deduction', 'Family'],
      components: [
        '84 large text-free illustrated cards by Marie Cardouat',
        '8 voting dials for up to 8 players (current edition)',
        '8 wooden rabbit pawns',
        '1 game board with a scoring track, 8 card slots and a scoring aid',
        'Rulebook in your chosen language',
      ],
      setup: [
        'Shuffle the 84 cards and deal 6 cards to each player (7 cards in a 3-player game). The rest forms the draw pile.',
        'Each player takes a wooden rabbit and a voting dial and places their rabbit at the start of the scoring track.',
        'Choose the first storyteller (usually the player who last read a story or the youngest player).',
      ],
      turns: [
        {
          title: '1. The storyteller picks a card and gives a clue',
          text: 'The storyteller looks at the 6 cards in hand, chooses one and says a word, sentence or short story inspired by the image. They do not show the card or directly describe what is on it.',
        },
        {
          title: '2. The other players choose a matching card',
          text: 'Every other player secretly picks a card from hand that seems to fit the clue and hands it face down to the storyteller. With 3 players, each non-storyteller submits two cards.',
        },
        {
          title: '3. Shuffle and reveal',
          text: 'The storyteller shuffles their own card together with the submitted cards and lays them face up in a row, spaced out for voting.',
        },
        {
          title: '4. Vote, score and next round',
          text: 'Everyone except the storyteller secretly votes for one card with their dial, never their own. Votes and points are counted, the cards are discarded, everyone refills their hand, and the player to the left becomes the new storyteller.',
        },
      ],
      rules: [
        {
          title: 'The clue',
          text: 'A clue can be a word, a sentence, a sound or a short story linked to your image. It should be clear enough for someone to find the card, yet ambiguous enough that not everyone finds it.',
        },
        {
          title: 'Voting',
          text: 'Each non-storyteller votes for exactly one face-up card other than their own. With 3 players the tableau has at least 5 cards and each non-storyteller submits two cards.',
        },
        {
          title: 'Scoring',
          text: 'If some, but not all, players find the storyteller card, the storyteller scores 3 points and each correct guesser scores 3 points. Each vote received by another card gives 1 point to its owner. If nobody or everybody guesses, the storyteller scores 0 and every other player scores 2 points.',
        },
        {
          title: 'End of the game',
          text: 'Under the current rules the game ends when the draw pile is exhausted and the player with the most points wins. Under the original rules the first player to reach 30 points wins.',
        },
      ],
      scoring: [
        'Some but not all guess correctly: the storyteller and each correct guesser score 3 points.',
        'Each vote received by a card not belonging to the storyteller gives 1 point to that card’s owner.',
        'Nobody or everybody guesses correctly: the storyteller scores 0 points and every other player scores 2 points.',
        'The player with the most points when the draw pile runs out wins (or the first to 30 points under classic rules).',
      ],
      tips: [
        'Pick a clue that works for at least one player but not for everyone: balance is the secret.',
        'Draw inspiration from cards already played and your group’s personality: a shared reference can be stronger than a literal description.',
        'Do not repeat the same kind of clue every round; alternate between emotions, places, characters and sensations.',
      ],
      mistakes: [
        'Giving clues that are too obvious: if everyone guesses, the storyteller scores 0 points.',
        'Giving clues that are too obscure: if nobody guesses, the storyteller still scores nothing.',
        'Voting for your own card or forgetting to refill your hand to 6 cards after each round.',
      ],
      variants: [
        'You can mix any Dixit expansion into the base deck; each expansion adds 84 new cards.',
        'With the Dixit Odyssey rules you can play up to 12 players and try the Dixit Party or Team Dixit variants.',
      ],
    },
  },
  {
    slug: 'dixit-odyssey',
    players: { min: 3, max: 12 },
    playTime: { min: 30, max: 30 },
    age: 8,
    year: 2011,
    designer: 'Jean-Louis Roubira',
    publisher: 'Libellud',
    complexity: 2,
    artKey: 'masks',
    palette: { bg: '#1d5866', accent: '#f2b84b', ink: '#0e2830', soft: '#f3efe2' },
    youtube: {
      id: '0h6jWmxbIWg',
      title: 'Dixit Odyssey - How to Play [Fantasy and imagination!]',
      channel: 'Top TableTop',
    },
    ro: {
      name: 'Dixit Odyssey',
      aliases: ['dixit odyssey', 'dixit odisee', 'dixit odyssey joc', 'dixit 12 jucatori'],
      tagline: 'Expediția continuă până la 12 jucători: 84 de cărți noi, tablă cu 12 locuri și variante de petrecere și echipe.',
      description:
        'Dixit Odyssey este al doilea joc de bază al seriei Dixit și poate fi jucat independent sau folosit ca extensie uriașă pentru Dixit. Ilustrațiile semnate de Pierô (Pierre Lechevalier), colorate de Marie Cardouat, aduc 84 de cărți noi într-un univers fantastic. Cu tabla cu 12 locuri pentru cărți, 12 planșete de vot și 12 pioni iepure, permite partide de până la 12 jucători și include regulile speciale pentru grupuri mari, precum și variantele Dixit Party și Team Dixit.',
      complexityLabel: 'Ușor',
      categories: ['Petrecere', 'Imaginație', 'Deducție', 'Familie'],
      components: [
        '84 de cărți ilustrate mari, fără text, semnate Pierô (Pierre Lechevalier), colorate de Marie Cardouat',
        '1 tablă de joc cu 12 locuri pentru cărți și pistă de scor',
        '12 planșete de vot cu 24 de pione de vot',
        '12 pioni iepure din lemn',
        'Regulament cu reguli pentru 3–12 jucători, Dixit Party și Team Dixit',
      ],
      setup: [
        'Amestecă cele 84 de cărți și împarte câte 6 cărți fiecărui jucător (7 la 3 jucători). Restul pachetului formează teancul de tragere.',
        'Fiecare jucător ia un pion iepure și o planșetă de vot cu două pione, apoi își plasează iepurele la începutul pistei de scor.',
        'Alegeți primul povestitor; acesta va da primul indiciu, iar jocul continuă în sensul acelor de ceasornic.',
      ],
      turns: [
        {
          title: '1. Povestitorul alege și descrie',
          text: 'Povestitorul alege o carte din mână și rostește un cuvânt, o propoziție sau o poveste scurtă inspirată de ea, fără a arăta cartea.',
        },
        {
          title: '2. Ceilalți aleg cărți potrivite',
          text: 'Fiecare dintre ceilalți jucători alege în secret o carte din mână care i se pare potrivită pentru indiciu și o predă cu fața în jos povestitorului. La 3 jucători se trimit câte două cărți.',
        },
        {
          title: '3. Amestec și dezvăluire',
          text: 'Povestitorul amestecă propria carte cu cele primite și le așază pe masă cu fața în sus, în ordine, lăsând spațiu între ele.',
        },
        {
          title: '4. Votare și punctaj',
          text: 'Fiecare non-povestitor votează în secret cartea povestitorului cu planșeta sa. La 7 sau mai mulți jucători se poate folosi și al doilea pion pentru un vot suplimentar. Se calculează punctele, se strâng cărțile și se completează mâinile.',
        },
      ],
      rules: [
        {
          title: 'Reguli pentru grupuri mari',
          text: 'Odyssey păstrează regulile clasice Dixit și adaugă dispoziții pentru 7–12 jucători, inclusiv posibilitatea de a vota pentru o a doua carte și un plafon al bonusurilor pentru voturile primite.',
        },
        {
          title: 'Compatibilitate cu Dixit',
          text: 'Cărțile Odyssey pot fi amestecate cu cele ale jocului Dixit sau ale oricărei extensii Dixit. Jocul poate fi folosit și ca joc de bază pentru toate extensiile.',
        },
        {
          title: 'Dixit Party',
          text: 'Variantă pentru 6 sau mai mulți jucători: fiecare primește 5 cărți și un simbol de vot. Povestitorul rostește o frază care nu are legătură cu nicio carte din mâna sa, iar toți jucătorii, inclusiv povestitorul, aleg o carte potrivită frazei.',
        },
        {
          title: 'Team Dixit',
          text: 'Variantă pentru 6 sau mai mulți jucători, în echipe de câte doi: fiecare are 4 cărți, iar coechipierul povestitorului alege o carte pentru tablou. Echipele pot discuta deschis înainte de a alege, fără a-și arăta cărțile.',
        },
      ],
      scoring: [
        'Se aplică punctajul standard Dixit: 3 puncte pentru povestitor și pentru fiecare jucător care ghicește când doar unii reușesc, 1 punct pentru fiecare vot primit de o altă carte.',
        'Dacă nimeni sau toți ghicesc, povestitorul primește 0 puncte, iar ceilalți primesc 2 puncte.',
        'La 7+ jucători, bonusurile pot fi limitate conform regulilor Odyssey, pentru un ritm echilibrat al scorului.',
        'În Dixit Party, cartea cea mai votată aduce puncte celor care au votat-o, cu plafon și excepții specificate în regulament; în Team Dixit se folosește punctajul standard.',
      ],
      tips: [
        'La 7+ jucători, folosește al doilea vot pentru a menține tensiunea și a evita ca o singură carte evidentă să decidă runda.',
        'În Dixit Party, gândește-te la o frază care să poată fi asociată cu mai multe imagini diferite, nu la o descriere directă.',
        'În Team Dixit, stabiliți dinainte un limbaj comun de indicii pentru a vă sincroniza ca echipă fără a arăta cărțile.',
      ],
      mistakes: [
        'Să crezi că ai nevoie de jocul Dixit original pentru a juca Odyssey: Odyssey este un joc de bază complet.',
        'Să uiți de componentele suplimentare pentru 7–12 jucători sau să amesteci greșit pionii de vot.',
        'În Dixit Party, să spui o frază legată direct de o carte din propria mână în loc de una care să invite la interpretare.',
      ],
      variants: [
        'Poți juca Odyssey ca joc independent sau îl poți combina cu Dixit și cu orice extensie Dixit.',
        'Încearcă varianta Dixit Party pentru grupuri de 6+ jucători sau Team Dixit pentru o experiență pe echipe.',
      ],
      note: 'Dixit Odyssey este un joc de bază independent, compatibil cu toate extensiile Dixit; cărțile sale pot fi amestecate și cu jocul Dixit original.',
    },
    en: {
      name: 'Dixit Odyssey',
      aliases: ['dixit odyssey', 'dixit odyssey game', 'dixit maxi', 'dixit 12 players'],
      tagline: 'The journey goes up to 12 players: 84 new cards, a 12-slot board and party and team variants.',
      description:
        'Dixit Odyssey is the second base game in the Dixit line and can be played on its own or used as a huge expansion for Dixit. The illustrations by Pierô (Pierre Lechevalier), coloured by Marie Cardouat, add 84 new cards set in a fantastic universe. With a board holding 12 card slots, 12 voting boards and 12 wooden rabbit pawns, it supports games of up to 12 players and includes special rules for large groups plus the Dixit Party and Team Dixit variants.',
      complexityLabel: 'Easy',
      categories: ['Party', 'Imagination', 'Deduction', 'Family'],
      components: [
        '84 large text-free illustrated cards by Pierô (Pierre Lechevalier), coloured by Marie Cardouat',
        '1 game board with 12 card slots and a scoring track',
        '12 voting boards with 24 voting pegs',
        '12 wooden rabbit pawns',
        'Rulebook with 3–12 player rules, Dixit Party and Team Dixit',
      ],
      setup: [
        'Shuffle the 84 cards and deal 6 cards to each player (7 with 3 players). The rest forms the draw pile.',
        'Each player takes a rabbit pawn and a voting board with two pegs, then places their rabbit at the start of the scoring track.',
        'Choose the first storyteller; they give the first clue and play continues clockwise.',
      ],
      turns: [
        {
          title: '1. The storyteller chooses and describes',
          text: 'The storyteller picks a card from hand and says a word, sentence or short story inspired by it without showing the card.',
        },
        {
          title: '2. The others choose matching cards',
          text: 'Every other player secretly picks a card from hand that seems to fit the clue and hands it face down to the storyteller. With 3 players, each submits two cards.',
        },
        {
          title: '3. Shuffle and reveal',
          text: 'The storyteller shuffles their own card together with the submitted cards and lays them face up in order, spaced out on the table.',
        },
        {
          title: '4. Vote and score',
          text: 'Every non-storyteller secretly votes for the storyteller card using their voting board. With 7 or more players, the second peg may be used for an additional vote. Points are counted, cards are cleared and hands are refilled.',
        },
      ],
      rules: [
        {
          title: 'Large-group rules',
          text: 'Odyssey keeps the classic Dixit rules and adds provisions for 7–12 players, including the option to vote for a second card and a cap on bonuses for votes received.',
        },
        {
          title: 'Compatibility with Dixit',
          text: 'Odyssey cards can be shuffled with those from Dixit or any Dixit expansion. The game can also serve as the base game for every Dixit expansion.',
        },
        {
          title: 'Dixit Party',
          text: 'A variant for 6 or more players: everyone receives 5 cards and a voting token. The storyteller says a phrase unrelated to any card in hand, and all players, including the storyteller, choose a card matching the phrase.',
        },
        {
          title: 'Team Dixit',
          text: 'A variant for 6 or more players in teams of two: each player has 4 cards, and the storyteller’s teammate chooses a card for the tableau. Teams may discuss openly before choosing without showing their cards.',
        },
      ],
      scoring: [
        'Standard Dixit scoring applies: 3 points for the storyteller and each correct guesser when only some players succeed, and 1 point for each vote received by another card.',
        'If nobody or everybody guesses correctly, the storyteller scores 0 points and the others score 2 points.',
        'With 7+ players, bonuses can be capped under the Odyssey rules to keep scores balanced.',
        'In Dixit Party, the most-voted card scores for those who voted for it, with the cap and exceptions stated in the rulebook; Team Dixit uses standard scoring.',
      ],
      tips: [
        'With 7+ players, use the second vote to keep tension high and prevent one obvious card from deciding the round.',
        'In Dixit Party, think of a phrase that could match several different images rather than a direct description.',
        'In Team Dixit, agree on a shared clue language beforehand so you can synchronise as a team without showing cards.',
      ],
      mistakes: [
        'Thinking you need the original Dixit to play Odyssey: Odyssey is a complete base game.',
        'Forgetting the extra components for 7–12 players or mixing up the voting pegs.',
        'In Dixit Party, giving a phrase directly tied to a card in your own hand instead of one that invites interpretation.',
      ],
      variants: [
        'Play Odyssey as a standalone game or combine it with Dixit and any Dixit expansion.',
        'Try the Dixit Party variant for groups of 6+ players or Team Dixit for a team experience.',
      ],
      note: 'Dixit Odyssey is a standalone base game compatible with every Dixit expansion; its cards can also be mixed with the original Dixit.',
    },
  },
  dixitExpansion({
    slug: 'dixit-quest',
    title: 'Quest',
    year: 2010,
    artist: 'Marie Cardouat',
    roAliases: ['dixit 2', 'dixit quest', 'dixit 2 quest', 'dixit quest 2', 'extensie dixit quest'],
    enAliases: ['dixit 2', 'dixit quest', 'dixit 2 quest', 'dixit quest 2', 'dixit first expansion'],
    roTagline: 'Prima expediție onirică: 84 de cărți noi semnate de Marie Cardouat readuc inocența și imaginația în joc.',
    enTagline: 'The first dreamlike quest: 84 new cards by Marie Cardouat bring innocence and wonder back to the table.',
    roDescription:
      'Dixit Quest (lansată inițial ca Dixit 2) este prima extensie oficială Dixit și adaugă 84 de cărți ilustrate de Marie Cardouat, cu lumi visătoare și personaje pline de inocență. Pachetul este compatibil cu orice joc de bază Dixit și poate fi folosit singur sau amestecat cu alte extensii; necesită un joc de bază pentru componentele de vot și scor.',
    enDescription:
      'Dixit Quest (originally released as Dixit 2) is the first official Dixit expansion and adds 84 cards illustrated by Marie Cardouat, filled with dreamlike worlds and innocent characters. It is compatible with every Dixit base game and can be played on its own or mixed with other expansions; a base game is required for the voting and scoring components.',
    palette: { bg: '#1f5d66', accent: '#e8b54a', ink: '#0d2a2e', soft: '#f7efd9' },
    youtube: {
      id: 'pjL1XtswDDE',
      title: 'Dixit: The Board Game Everyone Agrees On (Expansions & Themes!)',
      channel: 'Board Game Gateway',
    },
  }),
  dixitExpansion({
    slug: 'dixit-journey',
    title: 'Journey',
    year: 2011,
    artist: 'Xavier Collette',
    roAliases: ['dixit 3', 'dixit journey', 'dixit 3 journey', 'calatoria dixit', 'extensie dixit journey'],
    enAliases: ['dixit 3', 'dixit journey', 'dixit 3 journey', 'dixit journey expansion'],
    roTagline: 'Un drum misterios și fermecat: 84 de ilustrații de Xavier Collette pentru călătorii imaginative.',
    enTagline: 'A mysterious and enchanted road: 84 illustrations by Xavier Collette for imaginative journeys.',
    roDescription:
      'Dixit Journey (cunoscută și ca Dixit 3) este a doua extensie a seriei și aduce 84 de cărți semnate de Xavier Collette, cu peisaje și personaje care invită la o călătorie plină de mister. Se poate juca împreună cu orice joc de bază Dixit sau cu alte extensii, folosind componentele de bază pentru vot și scor.',
    enDescription:
      'Dixit Journey (also known as Dixit 3) is the second expansion in the line and adds 84 cards by Xavier Collette, featuring landscapes and characters that invite you on a mysterious journey. It can be played with any Dixit base game or combined with other expansions using the base voting and scoring components.',
    palette: { bg: '#243a66', accent: '#f19a4a', ink: '#101a33', soft: '#f6e7d4' },
    youtube: {
      id: 'gA_gUA5wO_U',
      title: 'Dixit Journey Cards Deck Review',
      channel: 'V, Love & Crystals',
    },
  }),
  dixitExpansion({
    slug: 'dixit-origins',
    title: 'Origins',
    year: 2013,
    artist: 'Clément Lefèvre',
    roAliases: ['dixit 4', 'dixit origins', 'dixit 4 origins', 'originile dixit', 'extensie dixit origins'],
    enAliases: ['dixit 4', 'dixit origins', 'dixit 4 origins', 'dixit origins expansion'],
    roTagline: 'Înapoi la rădăcinile lumilor fantastice: 84 de cărți semnate de Clément Lefèvre.',
    enTagline: 'Back to the roots of fantastic worlds: 84 cards illustrated by Clément Lefèvre.',
    roDescription:
      'Dixit Origins (Dixit 4) explorează originile lumilor fantastice prin 84 de ilustrații semnate de Clément Lefèvre, pline de peisaje spectaculoase și creaturi imaginare. Extensia este compatibilă cu toate jocurile de bază Dixit și poate fi combinată cu alte pachete pentru povești și mai variate.',
    enDescription:
      'Dixit Origins (Dixit 4) explores the origins of fantastic worlds through 84 illustrations by Clément Lefèvre, full of spectacular landscapes and imaginary creatures. The expansion is compatible with all Dixit base games and can be mixed with other decks for even more varied stories.',
    palette: { bg: '#35543f', accent: '#e0a44b', ink: '#16211a', soft: '#f4ecd8' },
    youtube: {
      id: 'ZFthynPeyFw',
      title: 'Dixit Unboxing & First Impressions – A Game of Imagination',
      channel: 'MyBoardGames',
    },
  }),
  dixitExpansion({
    slug: 'dixit-daydreams',
    title: 'Daydreams',
    year: 2014,
    artist: 'Franck Dion',
    roAliases: ['dixit 5', 'dixit daydreams', 'dixit 5 daydreams', 'visuri dixit', 'extensie dixit daydreams'],
    enAliases: ['dixit 5', 'dixit daydreams', 'dixit 5 daydreams', 'dixit daydreams expansion'],
    roTagline: 'Visuri cu ochii deschiși: 84 de imagini emoționante create de Franck Dion.',
    enTagline: 'Waking dreams: 84 evocative images created by Franck Dion.',
    roDescription:
      'Dixit Daydreams (Dixit 5) aduce 84 de cărți ilustrate de Franck Dion, cu scene tandre și surprinzătoare care transformă visurile cu ochii deschiși în povești de jucat. Este o extensie oficială compatibilă cu orice joc de bază Dixit și cu celelalte extensii ale seriei.',
    enDescription:
      'Dixit Daydreams (Dixit 5) brings 84 cards illustrated by Franck Dion, with tender and surprising scenes that turn waking dreams into stories to play. It is an official expansion compatible with every Dixit base game and with the rest of the series.',
    palette: { bg: '#5a4b7c', accent: '#f5ad86', ink: '#241d38', soft: '#fbf0e8' },
    youtube: {
      id: 'pwzPdfSyJyU',
      title: 'Dixit Daydreams Review',
      channel: 'The Dice Tower',
    },
  }),
  dixitExpansion({
    slug: 'dixit-memories',
    title: 'Memories',
    year: 2015,
    artist: 'Carine Hinder și Jérôme Pélissier',
    roAliases: ['dixit 6', 'dixit memories', 'dixit 6 memories', 'amintiri dixit', 'extensie dixit memories'],
    enAliases: ['dixit 6', 'dixit memories', 'dixit 6 memories', 'dixit memories expansion'],
    roTagline: 'Amintiri vii din copilărie: 84 de cărți calde și jucăușe ilustrate de Carine Hinder și Jérôme Pélissier.',
    enTagline: 'Vivid childhood memories: 84 warm and playful cards illustrated by Carine Hinder and Jérôme Pélissier.',
    roDescription:
      'Dixit Memories (Dixit 6) este o extensie de 84 de cărți semnate de Carine Hinder și Jérôme Pélissier, cu scene calde și nostaligice care evocă amintirile copilăriei. Se combină liber cu jocul de bază Dixit sau cu alte extensii și necesită componentele de vot ale unui joc de bază.',
    enDescription:
      'Dixit Memories (Dixit 6) is an 84-card expansion by Carine Hinder and Jérôme Pélissier, featuring warm and nostalgic scenes that evoke childhood memories. It mixes freely with the Dixit base game or other expansions and requires the voting components from a base game.',
    palette: { bg: '#5a4636', accent: '#73b6a4', ink: '#2a1f18', soft: '#f8eedf' },
    youtube: {
      id: 'Vf531fc4wyw',
      title: 'Dixit: Memories Review',
      channel: 'The Dice Tower',
    },
  }),
  dixitExpansion({
    slug: 'dixit-revelations',
    title: 'Revelations',
    year: 2016,
    artist: 'Marina Coudray',
    roAliases: ['dixit 7', 'dixit revelations', 'dixit 7 revelations', 'revelatii dixit', 'extensie dixit revelations'],
    enAliases: ['dixit 7', 'dixit revelations', 'dixit 7 revelations', 'dixit revelations expansion'],
    roTagline: 'Ilustrații magice și rafinate: 84 de cărți luminoase semnate de Marina Coudray.',
    enTagline: 'Magical and refined illuminations: 84 luminous cards illustrated by Marina Coudray.',
    roDescription:
      'Dixit Revelations (Dixit 7) aduce 84 de cărți ilustrate de Marina Coudray, cu o estetică inspirată de manuscrisele iluminate și accente calde, aurii. Este o extensie oficială compatibilă cu orice joc de bază Dixit și poate fi amestecată cu celelalte extensii pentru noi direcții imaginative.',
    enDescription:
      'Dixit Revelations (Dixit 7) adds 84 cards illustrated by Marina Coudray, with an aesthetic inspired by illuminated manuscripts and warm golden accents. It is an official expansion compatible with every Dixit base game and can be mixed with the others for new imaginative directions.',
    palette: { bg: '#322554', accent: '#e8c35a', ink: '#160f2b', soft: '#f9f1dc' },
    youtube: {
      id: 'B_DNPuu5vjo',
      title: 'Dixit expansions: Revelation, Anniversary and Memories #latesthaul',
      channel: 'Sanchita Bhatia',
    },
  }),
  dixitExpansion({
    slug: 'dixit-harmonies',
    title: 'Harmonies',
    year: 2017,
    artist: 'Paul Echegoyen',
    roAliases: ['dixit 8', 'dixit harmonies', 'dixit 8 harmonies', 'armonii dixit', 'extensie dixit harmonies'],
    enAliases: ['dixit 8', 'dixit harmonies', 'dixit 8 harmonies', 'dixit harmonies expansion'],
    roTagline: 'Contrastul naște armonie: 84 de cărți pline de culoare semnate de Paul Echegoyen.',
    enTagline: 'Contrast creates harmony: 84 colourful cards illustrated by Paul Echegoyen.',
    roDescription:
      'Dixit Harmonies (Dixit 8) explorează tensiunea dintre contrast și armonie prin 84 de ilustrații semnate de Paul Echegoyen, cu forme îndrăznețe și combinații cromatice puternice. Extensia este compatibilă cu toate jocurile de bază Dixit și poate fi jucată singură sau împreună cu alte extensii.',
    enDescription:
      'Dixit Harmonies (Dixit 8) explores the tension between contrast and harmony through 84 illustrations by Paul Echegoyen, featuring bold shapes and strong colour combinations. The expansion is compatible with all Dixit base games and can be played alone or alongside other expansions.',
    palette: { bg: '#7b3f2e', accent: '#4fb0a1', ink: '#2a1711', soft: '#fdf1e4' },
    youtube: {
      id: 'vbeH-07gDvo',
      title: 'Dixit: Harmonies Review',
      channel: 'The Dice Tower',
    },
  }),
  dixitExpansion({
    slug: 'dixit-anniversary',
    title: 'Anniversary',
    year: 2018,
    artist: 'artiștii seriei Dixit',
    roAliases: ['dixit 9', 'dixit anniversary', 'dixit 9 anniversary', 'aniversare dixit', '10th anniversary'],
    enAliases: ['dixit 9', 'dixit anniversary', 'dixit 9 anniversary', '10th anniversary', 'dixit anniversary expansion'],
    roTagline: 'Zece ani de povești: 84 de cărți aniversare ilustrate de artiștii seriei Dixit.',
    enTagline: 'Ten years of stories: 84 anniversary cards illustrated by the artists of Dixit.',
    roDescription:
      'Dixit Anniversary (Dixit 9) sărbătorește zece ani de la lansarea jocului printr-o colecție de 84 de cărți cu povești din întreaga lume, realizată de artiștii care au contribuit de-a lungul anilor la universul Dixit. Pachetul este compatibil cu orice joc de bază Dixit și este o alegere festivă pentru colecționari și grupuri de jucători.',
    enDescription:
      'Dixit Anniversary (Dixit 9) celebrates ten years since the game launched with a collection of 84 cards featuring tales from around the world, created by the artists who have contributed to the Dixit universe over the years. The pack is compatible with every Dixit base game and makes a festive choice for collectors and play groups.',
    palette: { bg: '#6a2838', accent: '#f0c266', ink: '#2a0e17', soft: '#fbefdc' },
    youtube: {
      id: '5aFB5mxdV1Q',
      title: 'Dixit Anniversary Expansion - Showing all cards | Inside #573',
      channel: 'Table Talks',
    },
  }),
  dixitExpansion({
    slug: 'dixit-mirrors',
    title: 'Mirrors',
    year: 2020,
    artist: 'Sébastien Telleschi',
    roAliases: ['dixit 10', 'dixit mirrors', 'dixit 10 mirrors', 'oglinzi dixit', 'extensie dixit mirrors'],
    enAliases: ['dixit 10', 'dixit mirrors', 'dixit 10 mirrors', 'dixit mirrors expansion'],
    roTagline: 'Reflexii visătoare ale vieții de zi cu zi: 84 de cărți semnate de Sébastien Telleschi.',
    enTagline: 'Dreamlike reflections of everyday life: 84 cards illustrated by Sébastien Telleschi.',
    roDescription:
      'Dixit Mirrors (Dixit 10) este cea de-a zecea extensie oficială și adaugă 84 de cărți semnate de Sébastien Telleschi, cu oglindiri surprinzătoare și reflecții poetice ale cotidianului. Ca toate extensiile Dixit, este compatibilă cu orice joc de bază și poate fi combinată cu orice alt pachet din serie.',
    enDescription:
      'Dixit Mirrors (Dixit 10) is the tenth official expansion and adds 84 cards illustrated by Sébastien Telleschi, featuring surprising reflections and poetic mirrors of everyday life. Like every Dixit expansion, it is compatible with any base game and can be combined with any other pack in the line.',
    palette: { bg: '#2c4a5c', accent: '#a8d8cf', ink: '#12212b', soft: '#eef7f5' },
    youtube: {
      id: 'UAbs99SeAFw',
      title: 'Dixit: Mirrors Review',
      channel: 'The Dice Tower',
    },
  }),
];
