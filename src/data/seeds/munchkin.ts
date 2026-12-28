import type { NewGameSeed } from '../game-seed';
import { buildFamilySeeds, type FamilyConfig, type SeedBrief } from './compact-seed';

const CONFIG: FamilyConfig = {
  artKey: 'dwarves',
  palette: { bg: '#3b5d2f', accent: '#d8a84a', ink: '#1d2a16', soft: '#f6f1dc' },
  youtube: {
    id: 'WTFCWILpEo8',
    title: 'How to Play Munchkin | Roll For Crit',
    channel: 'Roll For Crit',
  },
  defaultPlayers: { min: 3, max: 6 },
  defaultPlayTime: { min: 60, max: 120 },
  defaultAge: 10,
  designer: 'Steve Jackson',
  publisher: 'Steve Jackson Games',
  complexity: 2,
  categoriesRo: ['Cărți', 'Umor', 'Dungeon', 'Take That', 'Familie'],
  categoriesEn: ['Card Game', 'Humor', 'Dungeon', 'Take That', 'Family'],
  descriptionRo:
    'Munchkin este jocul de cărți care parodiază RPG-urile: deschizi uși, înfrunți monștri, strângi comori, îți echipezi eroul cu obiecte absurde și îți sabotezi prietenii pentru a ajunge primul la nivelul 10.',
  descriptionEn:
    'Munchkin is the card game that parodies RPGs: kick down doors, fight monsters, loot treasure, gear up with absurd items and sabotage your friends to reach level 10 first.',
  ruleRo:
    'La fiecare tură deschizi o ușă sau cauți probleme, înfrunți monstrul cu bonusurile tale și ale aliaților temporari, apoi iei comoara; câștigi când ajungi la nivelul 10 (de obicei prin înfrângerea unui monstru).',
  ruleEn:
    'On each turn kick open a door or look for trouble, fight the monster with your bonuses and temporary allies’ help, then take the treasure; you win by reaching level 10, usually by defeating a monster.',
  componentsRo: [
    'Cărți de uși (monștri, blesteme, curse) și cărți de comori (obiecte, pillage, nivel)',
    'Cărți de personaj, jetoane de nivel și regulament',
  ],
  componentsEn: [
    'Door cards (monsters, curses, traps) and Treasure cards (items, bonuses, levels)',
    'Character cards, level tokens and rulebook',
  ],
  flowRo: [
    'Începe tura deschizând o ușă sau căutând probleme, apoi rezolvă monstrul apărut.',
    'Cere ajutor, joacă cărți de echipament și efecte, apoi aplică recompensa sau pedeapsa.',
    'După luptă iei comoara, poți juca obiecte și poți ajuta sau sabota ceilalți jucători.',
  ],
  flowEn: [
    'Start your turn by kicking open a door or looking for trouble, then resolve the monster that appears.',
    'Ask for help, play equipment and effect cards, then apply the reward or punishment.',
    'After combat take the treasure, play items and help or sabotage the other players.',
  ],
  scoringRo: 'Nivelul este scorul: fiecare jucător urcă de la nivelul 1 până la 10, iar primul care ajunge la 10 câștigă imediat.',
  scoringEn: 'Level is the score: each player climbs from level 1 to 10, and the first to reach 10 wins immediately.',
  tipsRo: [
    'Nu te grăbi să ajuți: fiecare ajutor are un preț și poate schimba echilibrul mesei.',
    'Păstrează o carte de sabotaj pentru momentul în care un adversar este la nivelul 9.',
    'Echipează-te înainte de a provoca monștri puternici, dar nu atrage prea multă invidie.',
  ],
  tipsEn: [
    'Do not rush to help: every favour has a price and can shift the table’s balance.',
    'Save a sabotage card for the moment an opponent reaches level 9.',
    'Gear up before taking on strong monsters, but do not attract too much envy.',
  ],
  mistakesRo: [
    'Să uiți să aplici regulile de ajutor și recompensele de luptă.',
    'Să pornești o luptă fără să verifici dacă ceilalți pot interveni cu cărți.',
    'Să uiți să arunci o carte când ai prea multe în mână la finalul turei.',
  ],
  mistakesEn: [
    'Forgetting to apply the help rules and combat rewards.',
    'Starting a fight without checking whether others can intervene with cards.',
    'Forgetting to discard down to your hand limit at the end of your turn.',
  ],
  variantsRo: [
    'Se pot combina seturi tematice diferite, iar jocurile mai lungi pot folosi regulile Epic Munchkin.',
    'Grupurile pot alege nivelul de start sau pot adăuga cărți promo pentru varietate.',
  ],
  variantsEn: [
    'Mix different themed sets, or use Epic Munchkin rules for longer games.',
    'Groups can adjust the starting level or add promo cards for variety.',
  ],
  expansionNoteRo:
    'Această expansiune necesită Munchkin {base} (sau un set tematic compatibil) pentru a fi folosită.',
  expansionNoteEn:
    'This expansion requires Munchkin {base} (or a compatible themed core set) to be used.',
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

const CORE: SeedBrief[] = [
  B(
    'munchkin',
    'Munchkin',
    'Deschide uși, înfrânge monștri, adună comori și ajunge primul la nivelul 10, sabotându-ți prietenii.',
    'Kick down doors, defeat monsters, loot treasure and reach level 10 first while sabotaging your friends.',
    { year: 2001 },
  ),
];

const EXPANSIONS: SeedBrief[] = [
  B('munchkin-2-unnatural-axe', 'Munchkin 2: Unnatural Axe', 'Expansiunea aduce noi rase, clase, monștri și obiecte absurde pentru aventuri și mai haotice.', 'The expansion adds new races, classes, monsters and absurd items for even more chaotic adventures.', { kind: 'expansion', requires: 'Munchkin', year: 2002 }),
  B('munchkin-3-clerical-errors', 'Munchkin 3: Clerical Errors', 'Clericii și magii primesc noi puteri, iar monștrii și comorile extind fiecare tip de personaj.', 'Clerics and wizards gain new powers while monsters and treasures expand every character type.', { kind: 'expansion', requires: 'Munchkin', year: 2003 }),
  B('munchkin-4-need-for-steed', 'Munchkin 4: Need for Steed', 'Călăreții, animalele de companie și monturile bizare intră în joc cu reguli dedicate.', 'Riders, pets and bizarre mounts enter the game with dedicated rules.', { kind: 'expansion', requires: 'Munchkin', year: 2004 }),
  B('munchkin-5-de-ranged', 'Munchkin 5: De-Ranged', 'Expansiunea adaugă rangeri, arme la distanță și monștri ciudați pentru lupte și mai variate.', 'The expansion adds rangers, ranged weapons and odd monsters for more varied fights.', { kind: 'expansion', requires: 'Munchkin', year: 2006 }),
  B('munchkin-6-demented-dungeons', 'Munchkin 6: Demented Dungeons', 'Dungeon-uri modulare schimbă regulile fiecărei camere și transformă fiecare tură într-o surpriză.', 'Modular dungeons change the rules of each room and turn every turn into a surprise.', { kind: 'expansion', requires: 'Munchkin', year: 2007 }),
  B('munchkin-7-cheat-with-both-hands', 'Munchkin 7: Cheat With Both Hands', 'Expansiunea pune accent pe trișat, lovituri sub centură și cărți care încalcă regulile.', 'The expansion focuses on cheating, cheap shots and cards that bend the rules.', { kind: 'expansion', requires: 'Munchkin', year: 2010, aliases: ['munchkin 7 more good cards'] }),
  B('munchkin-8-half-horse-will-travel', 'Munchkin 8: Half Horse, Will Travel', 'Centauri, călăreți și creaturi hibride aduc noi rase și abilități de mișcare.', 'Centaurs, riders and hybrid creatures bring new races and movement abilities.', { kind: 'expansion', requires: 'Munchkin', year: 2012 }),
  B('munchkin-9-jurassic-snark', 'Munchkin 9: Jurassic Snark', 'Dinozauri, expediții și umor preistoric aduc monștri uriași și comori rare.', 'Dinosaurs, expeditions and prehistoric humour bring huge monsters and rare treasures.', { kind: 'expansion', requires: 'Munchkin', year: 2017 }),
  B('munchkin-10-time-warp', 'Munchkin 10: Time Warp', 'Călătoriile în timp amestecă ere, personaje și monștri din toate colțurile istoriei.', 'Time travel mixes eras, characters and monsters from every corner of history.', { kind: 'expansion', requires: 'Munchkin', year: 2022 }),
];

const THEMED: Array<[string, string, string, string, number?]> = [
  ['munchkin-star', 'Star Munchkin', 'Munchkin în spațiu: blastere, extratereștri și nave pentru eroi galactici.', 'Munchkin in space: blasters, aliens and spaceships for galactic heroes.', 2002],
  ['munchkin-super', 'Super Munchkin', 'Supereroi, puteri și identități secrete într-un set autonom plin de parodii.', 'Superheroes, powers and secret identities in a standalone parody set.', 2002],
  ['munchkin-fu', 'Munchkin Fu', 'Arte marțiale, școli de luptă și umor asiatic pentru luptători fără teamă.', 'Martial arts, fighting schools and Asian-inspired humour for fearless warriors.', 2003],
  ['munchkin-bites', 'Munchkin Bites!', 'Vampiri, vârcolaci și creaturi de coșmar într-un set gotic și amuzant.', 'Vampires, werewolves and nightmare creatures in a gothic, funny set.', 2004],
  ['munchkin-cthulhu', 'Munchkin Cthulhu', 'Cultiste, monștri lovecraftieni și sănătate mentală fragilă în acest set tematic.', 'Cultists, Lovecraftian monsters and fragile sanity in this themed set.', 2007],
  ['munchkin-booty', 'Munchkin Booty', 'Pirați, comori și nave în aventura din Caraibe a seriei Munchkin.', 'Pirates, treasure and ships in the series’ Caribbean adventure.', 2008],
  ['munchkin-zombies', 'Munchkin Zombies', 'Joci rolul zombiilor, vânezi oameni și aduni părți de corp în loc de comori.', 'Play the zombies, hunt humans and collect body parts instead of treasure.', 2010],
  ['munchkin-impossible', 'Munchkin Impossible', 'Spiagi, gadgeturi și misiuni imposibile într-un set parodic de spionaj.', 'Spies, gadgets and impossible missions in a parody spy set.', 2011],
  ['munchkin-legends', 'Munchkin Legends', 'Eroi mitologici, zei și monștri legendari din întreaga lume.', 'Mythological heroes, gods and legendary monsters from around the world.', 2013],
  ['munchkin-apocalypse', 'Munchkin Apocalypse', 'Sete de dezastre, supraviețuitori și sfârșitul lumii într-un set exploziv.', 'Disaster suits, survivors and the end of the world in an explosive set.', 2012],
  ['munchkin-steampunk', 'Munchkin Steampunk', 'Abur, roboți și invenții absurde într-o lume victoriană parodică.', 'Steam, robots and absurd inventions in a parody Victorian world.', 2015],
  ['munchkin-adventure-time', 'Munchkin Adventure Time', 'Finn, Jake și lumea Ooo aduc personaje și monștri din serialul animat.', 'Finn, Jake and the Land of Ooo bring characters and monsters from the animated series.', 2014],
  ['munchkin-rick-and-morty', 'Munchkin Rick and Morty', 'Rick, Morty și călătoriile interdimensionale într-un set Munchkin tematic.', 'Rick, Morty and interdimensional adventures in a themed Munchkin set.', 2017],
  ['munchkin-marvel', 'Munchkin Marvel', 'Supereroi Marvel, echipe și răufăcători într-un set autonom Munchkin.', 'Marvel superheroes, teams and villains in a standalone Munchkin set.', 2016],
  ['munchkin-harry-potter', 'Munchkin Harry Potter', 'Vrăjitori, case Hogwarts și magie în setul tematic bazat pe lumea Harry Potter.', 'Wizards, Hogwarts houses and magic in the themed Harry Potter set.', 2019],
  ['munchkin-warhammer-40000', 'Munchkin Warhammer 40,000', 'Space Marines, Orks și haos în parodia grimdark a universului Warhammer 40,000.', 'Space Marines, Orks and Chaos in the grimdark parody of Warhammer 40,000.', 2019],
  ['munchkin-warhammer-age-of-sigmar', 'Munchkin Warhammer Age of Sigmar', 'Stormcast, ogri și regate magice în setul Munchkin inspirat de Age of Sigmar.', 'Stormcasts, ogors and magical realms in the Munchkin set inspired by Age of Sigmar.', 2020],
  ['munchkin-pathfinder', 'Munchkin Pathfinder', 'Goblinii, clasele și umorul Pathfinder se unesc cu Munchkin într-un set de sine stătător.', 'Pathfinder goblins, classes and humour join Munchkin in a standalone set.', 2016],
  ['munchkin-shadowrun', 'Munchkin Shadowrun', 'Hacker, street samurai și megacorporații într-o parodie cyberpunk a universului Shadowrun.', 'Hackers, street samurai and megacorporations in a cyberpunk Munchkin parody.', 2023],
  ['munchkin-vox-machina', 'Munchkin Vox Machina', 'Membrii Vox Machina din Critical Role aduc clase, monștri și replici memorabile.', 'The Vox Machina members from Critical Role bring classes, monsters and memorable lines.', 2024],
];

const EDITIONS: SeedBrief[] = [
  B(
    'munchkin-deluxe',
    'Munchkin Deluxe',
    'Ediția deluxe include un tablou de joc pentru urmărirea nivelurilor și componente îmbunătățite.',
    'The deluxe edition includes a level-track board and improved components.',
    { kind: 'edition', year: 2010 },
  ),
  B(
    'munchkin-second-edition',
    'Munchkin Second Edition',
    'A doua ediție a jocului clasic aduce reguli revizuite, artă nouă și componente actualizate.',
    'The second edition of the classic brings revised rules, new art and updated components.',
    { kind: 'edition', year: 2026 },
  ),
  B(
    'munchkin-big-box',
    'Munchkin Big Box',
    'Cutia mare de colecție reunește jocul de bază, extensii și spațiu de depozitare.',
    'The big collector box gathers the base game, expansions and storage space.',
    { kind: 'edition', year: 2024, noteRo: 'Munchkin Big Box este o ediție de colecție; verifică lista componentelor incluse înainte de a o folosi ca joc de bază.', noteEn: 'Munchkin Big Box is a collector edition; check the included components before using it as a base game.' },
  ),
];

const themed = THEMED.map(([slug, name, ro, en, year]) =>
  B(slug, name, ro, en, { kind: 'spin-off', year, publisher: 'Steve Jackson Games' }),
);

export const MUNCHKIN_SEEDS: NewGameSeed[] = buildFamilySeeds(CONFIG, [
  ...CORE,
  ...EXPANSIONS,
  ...themed,
  ...EDITIONS,
]);
