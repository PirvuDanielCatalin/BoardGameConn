import type { NewGameSeed } from '../game-seed';

export const EXP_C_SEEDS: NewGameSeed[] = [
  {
    slug: 'unstable-unicorns-dragons',
    players: { min: 2, max: 8 },
    playTime: { min: 30, max: 45 },
    age: 14,
    year: 2018,
    designer: 'Ramy Badie',
    publisher: 'Unstable Games',
    complexity: 2,
    artKey: 'dragons',
    palette: { bg: '#2b1b30', accent: '#e056fd', ink: '#120b15', soft: '#fae1ff' },
    youtube: {
      id: 'X39ndgj5p1Y',
      title: 'Unstable Unicorns Dragons Expansion Pack Unboxing',
      channel: 'TheTexasMan',
    },
    ro: {
      name: 'Unstable Unicorns: Dragons',
      aliases: ['unstable unicorns dragons', 'dragons expansion', 'unicorni si dragoni'],
      tagline: 'Zeri peste grajduri: dragoni mitici, cărți de magie și unelte de distrugere alături de unicorni.',
      description:
        'Unstable Unicorns: Dragons este o extensie tematică pentru jocul de cărți Unstable Unicorns. Adaugă 54 de cărți centrate pe dragoni, incluzând cărți de Upgrade, Downgrade, Magie și noi Unicorni magici care luptă pentru supremația cerului de deasupra grajdului tău. Necesită jocul de bază Unstable Unicorns.',
      complexityLabel: 'Ușor',
      categories: ['Petrecere', 'Card Game', 'Fantezie', 'Extensie'],
      components: [
        '54 de cărți tematice cu dragoni (unicornți magici, upgrade-uri, downgrade-uri și cărți de magie)',
        'Regulament de extensie și simbol cu aripă de dragon pe cărți',
      ],
      setup: [
        'Amestecă cele 54 de cărți din extensie în pachetul de bază Unstable Unicorns.',
        'Urmează setul standard: fiecare jucător își alege un Baby Unicorn și îl plasează în grajd.',
        'Împarte câte 5 cărți fiecărui jucător și stabilește primul jucător.',
      ],
      turns: [
        {
          title: '1. Faza de început',
          text: 'Activează orice efect de la începutul turei din grajdul tău.',
        },
        {
          title: '2. Faza de tragere',
          text: 'Trage o carte din teancul principal.',
        },
        {
          title: '3. Faza de acțiune',
          text: 'Joacă o carte din mână (Unicorn, Magie, Upgrade, Downgrade) sau trage o a doua carte.',
        },
        {
          title: '4. Faza de sfârșit',
          text: 'Verifică limita de 7 cărți în mână și încheie tura.',
        },
      ],
      rules: [
        {
          title: 'Magia dragonilor',
          text: 'Cărțile de magie din această extensie vizează special arhetipul dragonilor și pot distruge grajdurile adverse.',
        },
        {
          title: 'Interacțiunea cu setul de bază',
          text: 'Se amestecă direct în pachetul principal; cărțile respectă regulile de bază pentru Neigh și sacrificii.',
        },
      ],
      scoring: [
        'Fără puncte clasice; primul jucător care ajunge la 7 Unicorni în grajd câștigă.',
      ],
      tips: [
        'Folosește upgrade-urile cu dragoni pentru a proteja unicornii valoroși împotriva cărților de distrugere.',
      ],
      mistakes: [
        'Să joci extensia ca joc independent (necesită jocul de bază Unstable Unicorns).',
      ],
      variants: [
        'Se poate combina cu alte extensii Unstable Unicorns.',
      ],
      note: 'Extensie oficială Unstable Unicorns; necesită jocul de bază.',
    },
    en: {
      name: 'Unstable Unicorns: Dragons',
      aliases: ['unstable unicorns dragons', 'dragons expansion'],
      tagline: 'Soar over stables: mythical dragons, magic cards and destruction tools alongside unicorns.',
      description:
        'Unstable Unicorns: Dragons is a thematic expansion for the Unstable Unicorns card game. It adds 54 cards themed around dragons, featuring Upgrade, Downgrade, Magic cards and new magical Unicorns battling for sky supremacy over your stable. Requires the Unstable Unicorns base game.',
      complexityLabel: 'Easy',
      categories: ['Party', 'Card Game', 'Fantasy', 'Expansion'],
      components: [
        '54 dragon-themed cards (magical unicorns, upgrades, downgrades and magic cards)',
        'Expansion rulebook and dragon-wing card symbol',
      ],
      setup: [
        'Shuffle the 54 expansion cards into the base Unstable Unicorns deck.',
        'Follow standard setup: each player takes a Baby Unicorn for their stable.',
        'Deal 5 cards to each player and choose a start player.',
      ],
      turns: [
        {
          title: '1. Beginning of turn',
          text: 'Trigger any start-of-turn effects in your stable.',
        },
        {
          title: '2. Draw phase',
          text: 'Draw one card from the main deck.',
        },
        {
          title: '3. Action phase',
          text: 'Play one card from hand (Unicorn, Magic, Upgrade, Downgrade) or draw a second card.',
        },
        {
          title: '4. End of turn',
          text: 'Check hand limit of 7 cards and pass turn.',
        },
      ],
      rules: [
        {
          title: 'Dragon magic',
          text: 'Magic cards in this expansion specifically target the dragon archetype and disrupt rival stables.',
        },
        {
          title: 'Base game integration',
          text: 'Blends directly into the main deck, following standard Neigh and sacrifice rules.',
        },
      ],
      scoring: [
        'No victory points; first player to have 7 Unicorns in their Stable wins.',
      ],
      tips: [
        'Use dragon upgrades to shield high-value unicorns from destruction effects.',
      ],
      mistakes: [
        'Playing the expansion as a standalone game (requires Unstable Unicorns base game).',
      ],
      variants: [
        'Combinable with other Unstable Unicorns expansions.',
      ],
      note: 'Official Unstable Unicorns expansion; requires base game.',
    },
  },
  {
    slug: 'unstable-unicorns-rainbow-apocalypse',
    players: { min: 2, max: 8 },
    playTime: { min: 30, max: 45 },
    age: 14,
    year: 2018,
    designer: 'Ramy Badie',
    publisher: 'Unstable Games',
    complexity: 2,
    artKey: 'unicorn',
    palette: { bg: '#241326', accent: '#ff9ff3', ink: '#100812', soft: '#fae1ff' },
    youtube: {
      id: 'mnrhihEfSLg',
      title: 'Unstable Unicorns Rainbow Apocalypse Expansion Pack',
      channel: 'Inside with João Ricardo',
    },
    ro: {
      name: 'Unstable Unicorns: Rainbow Apocalypse',
      aliases: ['rainbow apocalypse', 'unstable unicorns apocalypse', 'apocalipsa curcubeu'],
      tagline: 'Distrugere adorabilă și haos apocaliptic: unicorni simpatici și cei 4 Călăreți ai Apocalipsei.',
      description:
        'Unstable Unicorns: Rainbow Apocalypse combină pachetele originale de Apocalipsă și Rainbow Sprinkles într-o singură extensie de retail cu 54 de cărți. Tematica îmbină personaje extrem de drăgălașe cu elemente apocaliptice și distructive, oferind noi moduri de a anihila adversarii.',
      complexityLabel: 'Ușor',
      categories: ['Petrecere', 'Card Game', 'Haos', 'Extensie'],
      components: [
        '54 de cărți tematice (27 cu tematică distructivă/apocaliptică și 27 super-drăgălașe)',
        'Simbol de nor cu fulger și stele pe cărți',
      ],
      setup: [
        'Amestecă cele 54 de cărți în pachetul de bază.',
        'Distribuie câte 5 cărți și pregătește Baby Unicorn în fiecare grajd.',
      ],
      turns: [
        {
          title: '1. Începutul turii',
          text: 'Activează efectele din grajd.',
        },
        {
          title: '2. Tragerea cărților',
          text: 'Trage o carte din teancul comun.',
        },
        {
          title: '3. Acțiunea',
          text: 'Joacă o carte sau trage o a doua carte.',
        },
        {
          title: '4. Sfârșitul turii',
          text: 'Verifică limita de mână.',
        },
      ],
      rules: [
        {
          title: 'Apocalipsa în grajd',
          text: 'Cărțile din această extensie aduc efecte de sacrificiu masiv și distrugere în masă a unicornilor.',
        },
      ],
      scoring: [
        'Primul jucător cu 7 Unicorni în grajd câștigă.',
      ],
      tips: [
        'Păstrează cărțile de distrugere apocaliptică pentru momentul în care un adversar se apropie de 6 unicorni.',
      ],
      mistakes: [
        'Să subestimezi efectele negative ale cărților apocaliptice asupra propriului grajd.',
      ],
      variants: [
        'Compatibil cu toate celelalte extensii.',
      ],
      note: 'Extensie oficială Unstable Unicorns; necesită jocul de bază.',
    },
    en: {
      name: 'Unstable Unicorns: Rainbow Apocalypse',
      aliases: ['rainbow apocalypse', 'unstable unicorns apocalypse'],
      tagline: 'Adorable destruction and apocalyptic mayhem: cute characters and the Four Horsemen.',
      description:
        'Unstable Unicorns: Rainbow Apocalypse combines the original Apocalypse and Rainbow Sprinkles packs into a single 54-card retail expansion. The theme merges hyper-cute characters with apocalyptic destructive elements, offering new ways to annihilate opponents.',
      complexityLabel: 'Easy',
      categories: ['Party', 'Card Game', 'Chaos', 'Expansion'],
      components: [
        '54 thematic cards (27 destructive/apocalyptic and 27 super-cute)',
        'Thundercloud and star card symbol',
      ],
      setup: [
        'Shuffle the 54 cards into the base deck.',
        'Deal 5 cards and setup Baby Unicorns in stables.',
      ],
      turns: [
        {
          title: '1. Beginning of turn',
          text: 'Trigger stable effects.',
        },
        {
          title: '2. Draw phase',
          text: 'Draw one card from the common deck.',
        },
        {
          title: '3. Action phase',
          text: 'Play a card or draw a second card.',
        },
        {
          title: '4. End of turn',
          text: 'Check hand limit.',
        },
      ],
      rules: [
        {
          title: 'Stable apocalypse',
          text: 'Cards in this expansion trigger massive sacrifice and mass unicorn destruction.',
        },
      ],
      scoring: [
        'First player to reach 7 Unicorns in their Stable wins.',
      ],
      tips: [
        'Save apocalyptic destruction cards for when an opponent approaches 6 unicorns.',
      ],
      mistakes: [
        'Underestimating the splash damage of apocalyptic cards on your own stable.',
      ],
      variants: [
        'Compatible with all other expansions.',
      ],
      note: 'Official Unstable Unicorns expansion; requires base game.',
    },
  },
  {
    slug: 'unstable-unicorns-legends',
    players: { min: 2, max: 8 },
    playTime: { min: 30, max: 45 },
    age: 14,
    year: 2018,
    designer: 'Ramy Badie',
    publisher: 'Unstable Games',
    complexity: 2,
    artKey: 'unicorn',
    palette: { bg: '#261a10', accent: '#f39c12', ink: '#100a06', soft: '#fcf3cf' },
    youtube: {
      id: 'SFLubGPZtXY',
      title: 'UNBOXING UNSTABLE UNICORNS, UNICORNS OF LEGEND EXPANSION',
      channel: 'AutumnflameGaming',
    },
    ro: {
      name: 'Unstable Unicorns: Unicorns of Legend',
      aliases: ['unicorns of legend', 'unstable unicorns legend', 'unicornii legendei'],
      tagline: 'Tărâmuri mitice și armate legendare: unicorni medievali, vrăji și bătălii epice.',
      description:
        'Unstable Unicorns: Unicorns of Legend este o extensie de 54 de cărți inspirată din tropii fantastici medievali, creaturi mitice și magia veche. Echipează-ți armata cu unicorni căliți în luptă și vrăji puternice pentru a-ți zdrobi adversarii.',
      complexityLabel: 'Ușor',
      categories: ['Petrecere', 'Card Game', 'Fantezie', 'Extensie'],
      components: [
        '54 de cărți cu tematică medievală și mitică (unicornți de luptă, magie și upgrade-uri)',
        'Simbol de lamă de smarald pe cărți',
      ],
      setup: [
        'Amestecă cele 54 de cărți în pachetul de bază.',
      ],
      turns: [
        {
          title: '1. Începutul turii',
          text: 'Activează efectele din grajd.',
        },
        {
          title: '2. Tragerea',
          text: 'Trage o carte.',
        },
        {
          title: '3. Acțiunea',
          text: 'Joacă o carte sau trage două.',
        },
        {
          title: '4. Finalul',
          text: 'Verifică limita de mână.',
        },
      ],
      rules: [
        {
          title: 'Magia legendară',
          text: 'Cărțile de magie și unicornii mitici aduc efecte tactice avansate.',
        },
      ],
      scoring: [
        'Primul cu 7 Unicorni în grajd câștigă.',
      ],
      tips: [
        'Folosește unicornii legendari pentru a contracara atacurile directe.',
      ],
      mistakes: [
        'Să uiți să aplici efectele magice de la sfârșitul sau începutul turii.',
      ],
      variants: [
        'Se combină cu orice altă extensie.',
      ],
      note: 'Extensie oficială Unstable Unicorns; necesită jocul de bază.',
    },
    en: {
      name: 'Unstable Unicorns: Unicorns of Legend',
      aliases: ['unicorns of legend', 'unstable unicorns legends'],
      tagline: 'Mythical realms and legendary armies: medieval unicorns, potent spells and epic battles.',
      description:
        'Unstable Unicorns: Unicorns of Legend is a 54-card expansion inspired by medieval fantasy tropes, mythical creatures and ancient magic. Equip your army with battle-hardened unicorns and powerful spells to crush your opponents.',
      complexityLabel: 'Easy',
      categories: ['Party', 'Card Game', 'Fantasy', 'Expansion'],
      components: [
        '54 medieval and mythic-themed cards (battle unicorns, magic and upgrades)',
        'Emerald blade card symbol',
      ],
      setup: [
        'Shuffle the 54 cards into the base deck.',
      ],
      turns: [
        {
          title: '1. Beginning of turn',
          text: 'Trigger stable effects.',
        },
        {
          title: '2. Draw phase',
          text: 'Draw one card.',
        },
        {
          title: '3. Action phase',
          text: 'Play a card or draw two.',
        },
        {
          title: '4. End of turn',
          text: 'Check hand limit.',
        },
      ],
      rules: [
        {
          title: 'Legendary magic',
          text: 'Magic cards and mythical unicorns introduce advanced tactical effects.',
        },
      ],
      scoring: [
        'First player with 7 Unicorns in their Stable wins.',
      ],
      tips: [
        'Use legendary unicorns to counter direct attacks.',
      ],
      mistakes: [
        'Forgetting to apply magic effects at turn start or end.',
      ],
      variants: [
        'Combines with any other expansion.',
      ],
      note: 'Official Unstable Unicorns expansion; requires base game.',
    },
  },
  {
    slug: 'unstable-unicorns-adventures',
    players: { min: 2, max: 8 },
    playTime: { min: 30, max: 45 },
    age: 14,
    year: 2019,
    designer: 'Ramy Badie',
    publisher: 'Unstable Games',
    complexity: 2,
    artKey: 'unicorn',
    palette: { bg: '#1c2833', accent: '#f1c40f', ink: '#0a1017', soft: '#fef9e7' },
    youtube: {
      id: '31W9Sodbppw',
      title: 'Unstable Unicorns: Adventures expansion',
      channel: 'G.L. BoxingGlove',
    },
    ro: {
      name: 'Unstable Unicorns: Adventures',
      aliases: ['unstable unicorns adventures', 'adventures expansion', 'unicornii aventurieri'],
      tagline: 'Expediții pe mări și oceane: pirați, exploratori și unicorni navigatori.',
      description:
        'Unstable Unicorns: Adventures este o extensie de 54 de cărți inspirată din exploratori, pirați și călătorii pe mări. Conține numeroși unicorni magici cu tematică de pirați și cărți de acțiune marină pentru a domina marea grajdurilor.',
      complexityLabel: 'Ușor',
      categories: ['Petrecere', 'Card Game', 'Aventură', 'Extensie'],
      components: [
        '54 de cărți tematice cu pirați, exploratori și unicorni navigatori',
        'Simbol de busolă pe cărți',
      ],
      setup: [
        'Amestecă cele 54 de cărți în pachetul de bază.',
      ],
      turns: [
        {
          title: '1. Începutul turii',
          text: 'Activează efectele.',
        },
        {
          title: '2. Tragerea',
          text: 'Trage o carte.',
        },
        {
          title: '3. Acțiunea',
          text: 'Joacă o carte sau trage două.',
        },
        {
          title: '4. Finalul',
          text: 'Verifică mână.',
        },
      ],
      rules: [
        {
          title: 'Efectele de pirați',
          text: 'Cărțile de aventură permit furtul de cărți și manevre navale în grajduri.',
        },
      ],
      scoring: [
        'Primul cu 7 Unicorni în grajd câștigă.',
      ],
      tips: [
        'Folosește pirații pentru a sabota rezervele adversarilor.',
      ],
      mistakes: [
        'Să confunzi efectele piraților cu cărțile standard de magie.',
      ],
      variants: [
        'Compatibil cu setul de bază și alte pachete.',
      ],
      note: 'Extensie oficială Unstable Unicorns; necesită jocul de bază.',
    },
    en: {
      name: 'Unstable Unicorns: Adventures',
      aliases: ['unstable unicorns adventures', 'adventures expansion'],
      tagline: 'Sea and ocean expeditions: pirates, explorers and seafaring unicorns.',
      description:
        'Unstable Unicorns: Adventures is a 54-card expansion inspired by explorers, pirates and seafaring journeys. It contains numerous pirate-themed magical unicorns and maritime action cards to rule the stable seas.',
      complexityLabel: 'Easy',
      categories: ['Party', 'Card Game', 'Adventure', 'Expansion'],
      components: [
        '54 thematic cards featuring pirates, explorers and sailing unicorns',
        'Compass rose card symbol',
      ],
      setup: [
        'Shuffle the 54 cards into the base deck.',
      ],
      turns: [
        {
          title: '1. Beginning of turn',
          text: 'Trigger effects.',
        },
        {
          title: '2. Draw phase',
          text: 'Draw a card.',
        },
        {
          title: '3. Action phase',
          text: 'Play a card or draw two.',
        },
        {
          title: '4. End of turn',
          text: 'Check hand limit.',
        },
      ],
      rules: [
        {
          title: 'Pirate effects',
          text: 'Adventure cards allow card theft and naval maneuvers across stables.',
        },
      ],
      scoring: [
        'First player to reach 7 Unicorns in their Stable wins.',
      ],
      tips: [
        'Use pirate cards to sabotage rival reserves.',
      ],
      mistakes: [
        'Confusing pirate effects with standard magic cards.',
      ],
      variants: [
        'Compatible with base set and other packs.',
      ],
      note: 'Official Unstable Unicorns expansion; requires base game.',
    },
  },
  {
    slug: 'unstable-unicorns-nightmares',
    players: { min: 2, max: 8 },
    playTime: { min: 30, max: 45 },
    age: 14,
    year: 2021,
    designer: 'Ramy Badie',
    publisher: 'Unstable Games',
    complexity: 2,
    artKey: 'unicorn',
    palette: { bg: '#141414', accent: '#e74c3c', ink: '#050505', soft: '#fadbd8' },
    youtube: {
      id: '9pTYkj2IJNA',
      title: 'Unstable Unicorns Nightmares Expansion review',
      channel: 'Inside with João Ricardo',
    },
    ro: {
      name: 'Unstable Unicorns: Nightmares',
      aliases: ['unstable unicorns nightmares', 'nightmares expansion', 'cosmaruri unice'],
      tagline: 'Frici întunecate și tropi horror: unicorni strigoi, blesteme și cărți eliminate permanent.',
      description:
        'Unstable unicorns: Nightmares este o extensie de 54 de cărți cu tematică de Halloween și groază. Introduce o nouă mecanică inovatoare: cărțile eliminate din joc merg într-o pilă dedicată de „Eliminate” de unde nu mai pot fi recuperate. Include downgrade-uri de coșmar și unicorni malefici precum Stabby the Unicorn.',
      complexityLabel: 'Ușor',
      categories: ['Petrecere', 'Card Game', 'Horror', 'Extensie'],
      components: [
        '54 de cărți cu tematică horror (unicornți bântuiți, magii, upgrade-uri și downgrade-uri Nightmare)',
        'Simbol de fantomă jelitoare pe cărți',
      ],
      setup: [
        'Amestecă cele 54 de cărți în pachetul de bază și pregătește o pilă suplimentară de „Eliminate din joc” lângă teancul de aruncate.',
      ],
      turns: [
        {
          title: '1. Începutul turii',
          text: 'Activează efectele din grajd.',
        },
        {
          title: '2. Tragerea',
          text: 'Trage o carte.',
        },
        {
          title: '3. Acțiunea',
          text: 'Joacă o carte sau trage două.',
        },
        {
          title: '4. Finalul',
          text: 'Verifică limita de mână.',
        },
      ],
      rules: [
        {
          title: 'Pila de eliminate (Removed pile)',
          text: 'Cărțile trimise aici sunt scoase definitiv din partidă și nu pot fi readuse în joc prin nicio abilitate.',
        },
        {
          title: 'Downgrade-urile coșmar',
          text: 'Sunt penalizări grele care blochează acțiunile din grajdurile rivale.',
        },
      ],
      scoring: [
        'Primul jucător cu 7 Unicorni în grajd câștigă.',
      ],
      tips: [
        'Folosește efectele de eliminare permanentă pentru a scoate din joc cărțile de neoprit ale adversarilor.',
      ],
      mistakes: [
        'Să încerci să recuperezi cărți din pila de eliminate (sunt banate definitiv).',
      ],
      variants: [
        'Poate fi adăugat la orice pachet de bază sau combinat cu alte pachete.',
      ],
      note: 'Extensie oficială Unstable Unicorns; necesită jocul de bază.',
    },
    en: {
      name: 'Unstable Unicorns: Nightmares',
      aliases: ['unstable unicorns nightmares', 'nightmares expansion'],
      tagline: 'Dark fears and horror tropes: undead unicorns, curses and permanently removed cards.',
      description:
        'Unstable Unicorns: Nightmares is a 54-card Halloween and horror-themed expansion. It introduces a new game mechanic: cards removed from the game go to a dedicated Removed pile where they cannot be recovered. Includes Nightmare downgrades and wicked unicorns like Stabby the Unicorn.',
      complexityLabel: 'Easy',
      categories: ['Party', 'Card Game', 'Horror', 'Expansion'],
      components: [
        '54 horror-themed cards (haunted unicorns, magic, upgrades and Nightmare downgrades)',
        'Wailing ghost card symbol',
      ],
      setup: [
        'Shuffle the 54 cards into the base deck and set up an additional Removed pile next to the discard pile.',
      ],
      turns: [
        {
          title: '1. Beginning of turn',
          text: 'Trigger stable effects.',
        },
        {
          title: '2. Draw phase',
          text: 'Draw a card.',
        },
        {
          title: '3. Action phase',
          text: 'Play a card or draw two.',
        },
        {
          title: '4. End of turn',
          text: 'Check hand limit.',
        },
      ],
      rules: [
        {
          title: 'Removed pile',
          text: 'Cards sent here are banished permanently from the game and cannot be returned by any ability.',
        },
        {
          title: 'Nightmare downgrades',
          text: 'Severe penalties disabling rival stable actions.',
        },
      ],
      scoring: [
        'First player to reach 7 Unicorns in their Stable wins.',
      ],
      tips: [
        'Use permanent removal effects to banish unstoppable rival cards for good.',
      ],
      mistakes: [
        'Attempting to retrieve cards from the Removed pile (they are permanently banned).',
      ],
      variants: [
        'Can be added to any base set or combined with other packs.',
      ],
      note: 'Official Unstable Unicorns expansion; requires base game.',
    },
  },
  {
    slug: 'unstable-unicorns-christmas',
    players: { min: 2, max: 8 },
    playTime: { min: 30, max: 45 },
    age: 14,
    year: 2020,
    designer: 'Ramy Badie',
    publisher: 'Unstable Games',
    complexity: 2,
    artKey: 'unicorn',
    palette: { bg: '#1b3b2b', accent: '#e74c3c', ink: '#0a1711', soft: '#e8f8f0' },
    youtube: {
      id: 'l98t5fzGLcM',
      title: 'UNSTABLE UNICORNS: Christmas Special Expansion Pack Unboxing',
      channel: 'DeltaShinyZeta',
    },
    ro: {
      name: 'Unstable Unicorns: Christmas Special',
      aliases: ['unstable unicorns christmas', 'christmas expansion', 'craciun unic'],
      tagline: 'Sărbători haotice și cadouri otrăvite: unicorni festivi, spiriduși și reni magici.',
      description:
        'Unstable Unicorns: Christmas Special este o extensie de 36 de cărți cu tematică de sărbători. Include personaje precum Nutcrackercorn, Helper Elficorn și Festive Flying Unicorn, aducând o atmosferă festivă, dar la fel de brutală și distructivă în grajdurile voastre.',
      complexityLabel: 'Ușor',
      categories: ['Petrecere', 'Card Game', 'Sărbători', 'Extensie'],
      components: [
        '36 de cărți tematice de Crăciun (unicornți festivi, upgrade-uri și vrăji de iarnă)',
        'Simbol de fulg de nea pe cărți',
      ],
      setup: [
        'Amestecă cele 36 de cărți în pachetul de bază (pentru 2 jucători se pot folosi 30 de cărți din extensie).',
      ],
      turns: [
        {
          title: '1. Începutul turii',
          text: 'Activează efectele festive.',
        },
        {
          title: '2. Tragerea',
          text: 'Trage o carte.',
        },
        {
          title: '3. Acțiunea',
          text: 'Joacă o carte sau trage două.',
        },
        {
          title: '4. Finalul',
          text: 'Verifică mână.',
        },
      ],
      rules: [
        {
          title: 'Magia Crăciunului',
          text: 'Cărțile festive oferă cadouri și surprize care pot schimba soarta grajdului într-o singură tură.',
        },
      ],
      scoring: [
        'Primul jucător cu 7 Unicorni în grajd câştigă.',
      ],
      tips: [
        'Folosește spiridușii festivi pentru a accelera construirea grajdului.',
      ],
      mistakes: [
        'Să crezi că setul de Crăciun este mai blând (este la fel de competitiv și tăios).',
      ],
      variants: [
        'Jocurile în 2 jucători recomandă utilizarea a 30 de cărți din pachetul de Crăciun.',
      ],
      note: 'Extensie oficială Unstable Unicorns; necesită jocul de bază.',
    },
    en: {
      name: 'Unstable Unicorns: Christmas Special',
      aliases: ['unstable unicorns christmas', 'christmas expansion'],
      tagline: 'Chaotic holidays and poisoned gifts: festive unicorns, helper elves and magic reindeer.',
      description:
        'Unstable Unicorns: Christmas Special is a 36-card holiday-themed expansion. It includes characters like Nutcrackercorn, Helper Elficorn and Festive Flying Unicorn, bringing a festive yet equally brutal and destructive atmosphere to your stables.',
      complexityLabel: 'Easy',
      categories: ['Party', 'Card Game', 'Holidays', 'Expansion'],
      components: [
        '36 Christmas-themed cards (festive unicorns, upgrades and winter spells)',
        'Snowflake card symbol',
      ],
      setup: [
        'Shuffle the 36 cards into the base deck (two-player games can use 30 cards from the expansion).',
      ],
      turns: [
        {
          title: '1. Beginning of turn',
          text: 'Trigger festive effects.',
        },
        {
          title: '2. Draw phase',
          text: 'Draw a card.',
        },
        {
          title: '3. Action phase',
          text: 'Play a card or draw two.',
        },
        {
          title: '4. End of turn',
          text: 'Check hand limit.',
        },
      ],
      rules: [
        {
          title: 'Holiday magic',
          text: 'Festive cards grant gifts and surprises altering stable fortunes in a single turn.',
        },
      ],
      scoring: [
        'First player to reach 7 Unicorns in their Stable wins.',
      ],
      tips: [
        'Use festive elves to accelerate stable building.',
      ],
      mistakes: [
        'Assuming the holiday set is gentler (it is just as competitive and cutthroat).',
      ],
      variants: [
        'Two-player games recommend using 30 cards from the Christmas pack.',
      ],
      note: 'Official Unstable Unicorns expansion; requires base game.',
    },
  },
];
