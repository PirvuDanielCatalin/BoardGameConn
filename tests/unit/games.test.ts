import { describe, expect, it } from 'vitest';
import {
  GAMES,
  GAME_SLUGS,
  getGame,
  getGameBySlug,
  getRelatedGames,
  isValidGameSlug,
  normalizeSlug,
  resolveGameSlug,
} from '@/data/games';
import { GAME_CONTENT_EN } from '@/data/content-en';
import {
  complexityTierLabel,
  formatPlayersForLocale,
  formatPlayTimeForLocale,
  formatYearForLocale,
  getLocalizedGame,
  getLocalizedGames,
  localizeGame,
  searchGames,
} from '@/data/localize';

const REQUESTED_GAMES: Record<string, string> = {
  uno: 'uno',
  'uno reverse': 'uno-reverse',
  carcasone: 'carcasone',
  azul: 'azul',
  activity: 'activity',
  wingspan: 'wingspan',
  finspan: 'finspan',
  wirmspan: 'wirmspan',
  'carti de joc': 'carti-de-joc',
  'ticket to ride': 'ticket-to-ride',
  hitster: 'hitster',
  'shit happends': 'shit-happends',
  saboteur: 'saboteur',
  'saboteur 2': 'saboteur-2',
  splendor: 'splendor',
  catan: 'catan',
  'exploding-kittens': 'exploding-kittens',
  'lost-ruins-of-arnak': 'lost-ruins-of-arnak',
  '7-wonders': '7-wonders',
  'saboteur-lost-mines': 'saboteur-lost-mines',
  pandemic: 'pandemic',
  poker: 'poker',
  taboo: 'taboo',
  alias: 'alias',
  monopoly: 'monopoly',
  werewolf: 'werewolf',
  mafia: 'mafia',
  'unstable-unicorns': 'unstable-unicorns',
  'cards against humanity': 'cards-against-humanity',
  wtf: 'wtf',
  codenames: 'codenames',
  karak: 'karak',
  'castles of burgundy': 'castles-of-burgundy',
  'blood on the clocktower': 'blood-on-the-clocktower',
  'high risk': 'high-risk',
  'chatham city': 'chatham-city',
  cartographers: 'cartographers',
  'wingspan-european': 'wingspan-european',
  'wingspan-oceania': 'wingspan-oceania',
  'wingspan-asia': 'wingspan-asia',
  'wingspan-americas': 'wingspan-americas',
  'splendor-cities': 'splendor-cities',
  'splendor-silk-road': 'splendor-silk-road',
  'splendor-sun-never-sets': 'splendor-sun-never-sets',
  'exploding-kittens-imploding': 'exploding-kittens-imploding',
  'exploding-kittens-streaking': 'exploding-kittens-streaking',
  'exploding-kittens-barking': 'exploding-kittens-barking',
  '7-wonders-leaders': '7-wonders-leaders',
  '7-wonders-cities': '7-wonders-cities',
  '7-wonders-armada': '7-wonders-armada',
  '7-wonders-edifice': '7-wonders-edifice',
  'pandemic-on-the-brink': 'pandemic-on-the-brink',
  'pandemic-in-the-lab': 'pandemic-in-the-lab',
  'pandemic-state-of-emergency': 'pandemic-state-of-emergency',
  'unstable-unicorns-dragons': 'unstable-unicorns-dragons',
  'unstable-unicorns-rainbow-apocalypse': 'unstable-unicorns-rainbow-apocalypse',
  'unstable-unicorns-legends': 'unstable-unicorns-legends',
  'unstable-unicorns-adventures': 'unstable-unicorns-adventures',
  'unstable-unicorns-nightmares': 'unstable-unicorns-nightmares',
  'unstable-unicorns-christmas': 'unstable-unicorns-christmas',
  'carcassonne-inns-cathedrals': 'carcassonne-inns-cathedrals',
  'carcassonne-traders-builders': 'carcassonne-traders-builders',
  'carcassonne-dragon-fairy': 'carcassonne-dragon-fairy',
  'carcassonne-towers-thieves': 'carcassonne-towers-thieves',
  'carcassonne-messengers-mayors': 'carcassonne-messengers-mayors',
  'carcassonne-jousts-crests': 'carcassonne-jousts-crests',
  'carcassonne-siege-defense': 'carcassonne-siege-defense',
  'carcassonne-castles-bridges': 'carcassonne-castles-bridges',
  'carcassonne-sheep-shepherds': 'carcassonne-sheep-shepherds',
  'carcassonne-circus-artists': 'carcassonne-circus-artists',
  dixit: 'dixit',
  'dixit odyssey': 'dixit-odyssey',
  'dixit quest': 'dixit-quest',
  'dixit journey': 'dixit-journey',
  'dixit origins': 'dixit-origins',
  'dixit daydreams': 'dixit-daydreams',
  'dixit memories': 'dixit-memories',
  'dixit revelations': 'dixit-revelations',
  'dixit harmonies': 'dixit-harmonies',
  'dixit anniversary': 'dixit-anniversary',
  'dixit mirrors': 'dixit-mirrors',
  'uno-add-on-speed': 'uno-add-on-speed',
  'uno-add-on-swap': 'uno-add-on-swap',
  'uno-add-on-stack': 'uno-add-on-stack',
  'uno-flip': 'uno-flip',
  'uno-flip-attack': 'uno-flip-attack',
  'uno-attack': 'uno-attack',
  'uno-attack-mega-hit': 'uno-attack-mega-hit',
  'uno-attack-jurassic-world-dominion': 'uno-attack-jurassic-world-dominion',
  'uno-show-em-no-mercy': 'uno-show-em-no-mercy',
  'uno-show-em-no-mercy-expansion': 'uno-show-em-no-mercy-expansion',
  'uno-show-em-no-mercy-attack': 'uno-show-em-no-mercy-attack',
  'uno-flex': 'uno-flex',
  'uno-all-wild': 'uno-all-wild',
  'uno-wild-twists': 'uno-wild-twists',
  'uno-party': 'uno-party',
  'uno-teams': 'uno-teams',
  'uno-quatro': 'uno-quatro',
  'uno-deluxe': 'uno-deluxe',
  'uno-remix': 'uno-remix',
  'uno-ultimate-marvel': 'uno-ultimate-marvel',
  'uno-play-with-pride': 'uno-play-with-pride',
  'uno-50th-anniversary': 'uno-50th-anniversary',
  'uno-triple-play': 'uno-triple-play',
  'uno-flip-express': 'uno-flip-express',
  'uno-showdown-supercharged': 'uno-showdown-supercharged',
  'uno-electronic': 'uno-electronic',
  'uno-express': 'uno-express',
  'uno-wild-jackpot': 'uno-wild-jackpot',
  'uno-tiki-twist': 'uno-tiki-twist',
  'uno-dare': 'uno-dare',
  'uno-dare-adults-only': 'uno-dare-adults-only',
  'uno-royal-revenge': 'uno-royal-revenge',
  'uno-moo': 'uno-moo',
  'uno-power-grab': 'uno-power-grab',
  'uno-blast': 'uno-blast',
  'uno-dice': 'uno-dice',
  'uno-reflex': 'uno-reflex',
  'uno-roboto': 'uno-roboto',
  'uno-spin': 'uno-spin',
  'uno-spin-to-go': 'uno-spin-to-go',
  'uno-tippo': 'uno-tippo',
  'uno-h2o': 'uno-h2o',
  'uno-flash': 'uno-flash',
  'uno-blitzo': 'uno-blitzo',
  'uno-bingo': 'uno-bingo',
  'uno-madness': 'uno-madness',
  'uno-hearts': 'uno-hearts',
  'uno-giant': 'uno-giant',
  'uno-stacko': 'uno-stacko',
  'uno-rummy-up': 'uno-rummy-up',
  'uno-junior': 'uno-junior',
  'uno-wild-tiles': 'uno-wild-tiles',
  'uno-dominoes': 'uno-dominoes',
  'uno-golf': 'uno-golf',
  'uno-duo': 'uno-duo',
  'uno-championship-tournament': 'uno-championship-tournament',
  'uno-championship-expanded': 'uno-championship-expanded',
  'uno-liars': 'uno-liars',
  'uno-pop': 'uno-pop',
  'uno-go': 'uno-go',
  'uno-elite': 'uno-elite',
  'uno-house-rules': 'uno-house-rules',
  'uno-retro': 'uno-retro',
  'uno-gold': 'uno-gold',
  'uno-platinum': 'uno-platinum',
  'uno-80th-ruby-red': 'uno-80th-ruby-red',
  'uno-left-hand': 'uno-left-hand',
  'uno-super-mario': 'uno-super-mario',
  'uno-mario-kart': 'uno-mario-kart',
  'uno-minecraft': 'uno-minecraft',
  'uno-star-wars': 'uno-star-wars',
  'uno-harry-potter': 'uno-harry-potter',
  'uno-dragon-ball-z': 'uno-dragon-ball-z',
  'uno-one-piece': 'uno-one-piece',
  'uno-f1': 'uno-f1',
  'uno-wwe': 'uno-wwe',
  'uno-nfl': 'uno-nfl',
  'uno-amazing-spider-man': 'uno-amazing-spider-man',
  'uno-batman': 'uno-batman',
  'uno-barbie': 'uno-barbie',
  'uno-wicked': 'uno-wicked',
  'uno-wednesday': 'uno-wednesday',
  'uno-beetlejuice': 'uno-beetlejuice',
  'uno-kpop-demon-hunters': 'uno-kpop-demon-hunters',
  'uno-masters-of-the-universe': 'uno-masters-of-the-universe',
  'uno-disney-toy-story-5': 'uno-disney-toy-story-5',
  'uno-moana-2': 'uno-moana-2',
  'uno-lilo-stitch': 'uno-lilo-stitch',
  'uno-jurassic-world-rebirth': 'uno-jurassic-world-rebirth',
  'uno-avatar': 'uno-avatar',
  'uno-elf': 'uno-elf',
  'uno-gremlins': 'uno-gremlins',
  'uno-nightmare-before-christmas': 'uno-nightmare-before-christmas',
  'uno-zelda': 'uno-zelda',
  'dos': 'dos',
  'dos-second-edition': 'dos-second-edition',
  'alias-party': 'alias-party',
  'alias-junior': 'alias-junior',
  'alias-travel': 'alias-travel',
  'alias-dvd': 'alias-dvd',
  'alias-special': 'alias-special',
  'alias-new': 'alias-new',
  'alias-mystery': 'alias-mystery',
  'alias-dice': 'alias-dice',
  'alias-football': 'alias-football',
  'alias-country': 'alias-country',
  'alias-i-am': 'alias-i-am',
  'alias-i-am-junior': 'alias-i-am-junior',
  'alias-hard-core': 'alias-hard-core',
  'alias-late-night-hard-core': 'alias-late-night-hard-core',
  'alias-diy': 'alias-diy',
  'alias-my-first': 'alias-my-first',
  'alias-legends': 'alias-legends',
  'alias-school-8-11': 'alias-school-8-11',
  'alias-school-12-14': 'alias-school-12-14',
  'alias-snack-play-football': 'alias-snack-play-football',
  'alias-junior-party': 'alias-junior-party',
  'alias-snarf': 'alias-snarf',
  'catan-5-6-players': 'catan-5-6-players',
  'catan-seafarers': 'catan-seafarers',
  'catan-seafarers-5-6': 'catan-seafarers-5-6',
  'catan-cities-knights': 'catan-cities-knights',
  'catan-cities-knights-5-6': 'catan-cities-knights-5-6',
  'catan-traders-barbarians': 'catan-traders-barbarians',
  'catan-traders-barbarians-5-6': 'catan-traders-barbarians-5-6',
  'catan-explorers-pirates': 'catan-explorers-pirates',
  'catan-explorers-pirates-5-6': 'catan-explorers-pirates-5-6',
  'catan-oil-springs': 'catan-oil-springs',
  'catan-frenemies': 'catan-frenemies',
  'catan-legend-sea-robbers': 'catan-legend-sea-robbers',
  'catan-legend-conquerors': 'catan-legend-conquerors',
  'catan-treasures-dragons-adventurers': 'catan-treasures-dragons-adventurers',
  'catan-helpers': 'catan-helpers',
  'catan-hawaii': 'catan-hawaii',
  'catan-soccer-fever': 'catan-soccer-fever',
  'catan-rickshaw-run': 'catan-rickshaw-run',
  'catan-histories-settlers-stone-age': 'catan-histories-settlers-stone-age',
  'catan-histories-struggle-for-rome': 'catan-histories-struggle-for-rome',
  'catan-histories-settlers-america': 'catan-histories-settlers-america',
  'catan-histories-merchants-of-europe': 'catan-histories-merchants-of-europe',
  'catan-histories-rise-of-inkas': 'catan-histories-rise-of-inkas',
  'catan-histories-dawn-of-humankind': 'catan-histories-dawn-of-humankind',
  'catan-junior': 'catan-junior',
  'catan-starfarers': 'catan-starfarers',
  'catan-starfarers-5-6': 'catan-starfarers-5-6',
  'catan-starfarers-new-encounters': 'catan-starfarers-new-encounters',
  'catan-starfarers-duel': 'catan-starfarers-duel',
  'catan-new-energies': 'catan-new-energies',
  'catan-game-of-thrones': 'catan-game-of-thrones',
  'catan-on-the-road': 'catan-on-the-road',
  'catan-dice-game': 'catan-dice-game',
  'catan-3d-edition': 'catan-3d-edition',
  'catan-3d-seafarers-cities-knights': 'catan-3d-seafarers-cities-knights',
  'catan-rivals': 'catan-rivals',
  'catan-rivals-age-of-enlightenment': 'catan-rivals-age-of-enlightenment',
  'catan-rivals-age-of-darkness': 'catan-rivals-age-of-darkness',
  'catan-traveler': 'catan-traveler',
  'ark-nova': 'ark-nova',
  'ark-nova-marine-worlds': 'ark-nova-marine-worlds',
  'ark-nova-zoo-map-pack-1': 'ark-nova-zoo-map-pack-1',
  'ark-nova-zoo-map-pack-2': 'ark-nova-zoo-map-pack-2',
  'canvas': 'canvas',
  'canvas-reflections': 'canvas-reflections',
  'canvas-finishing-touches': 'canvas-finishing-touches',
  'canvas-trilogy-booster-pack': 'canvas-trilogy-booster-pack',
  'canvas-deluxe': 'canvas-deluxe',
  'canvas-second-edition': 'canvas-second-edition',
  'canvas-reflections-deluxe': 'canvas-reflections-deluxe',
  'canvas-finishing-touches-deluxe': 'canvas-finishing-touches-deluxe',
  'canvas-big-box': 'canvas-big-box',
  'hanabi': 'hanabi',
  'hanabi-deluxe': 'hanabi-deluxe',
  'hanabi-deluxe-ii': 'hanabi-deluxe-ii',
  'hanabi-master-artisan-expansion': 'hanabi-master-artisan-expansion',
  'hanabi-black-powder-expansion': 'hanabi-black-powder-expansion',
  'potion-explosion': 'potion-explosion',
  'potion-explosion-fifth-ingredient': 'potion-explosion-fifth-ingredient',
  'potion-explosion-sixth-student': 'potion-explosion-sixth-student',
  'potion-explosion-fulminating-serum': 'potion-explosion-fulminating-serum',
  'potion-explosion-lotion-of-invisibility': 'potion-explosion-lotion-of-invisibility',
  'potion-explosion-tonic-of-glacial-preservation': 'potion-explosion-tonic-of-glacial-preservation',
  'potion-explosion-franklin-stickler': 'potion-explosion-franklin-stickler',
  'potion-explosion-collectors-edition': 'potion-explosion-collectors-edition',
  'potion-explosion-first-class': 'potion-explosion-first-class',
  'potion-explosion-add-on-bundle': 'potion-explosion-add-on-bundle',
  'bang': 'bang',
  'bang-high-noon': 'bang-high-noon',
  'bang-dodge-city': 'bang-dodge-city',
  'bang-a-fistful-of-cards': 'bang-a-fistful-of-cards',
  'bang-wild-west-show': 'bang-wild-west-show',
  'bang-gold-rush': 'bang-gold-rush',
  'bang-the-valley-of-shadows': 'bang-the-valley-of-shadows',
  'bang-armed-and-dangerous': 'bang-armed-and-dangerous',
  'bang-the-great-train-robbery': 'bang-the-great-train-robbery',
  'bang-legends': 'bang-legends',
  'bang-the-bullet': 'bang-the-bullet',
  'bang-10th-anniversary': 'bang-10th-anniversary',
  'bang-dynamite-box': 'bang-dynamite-box',
  'bang-dynamite-box-collectors-edition': 'bang-dynamite-box-collectors-edition',
  'bang-the-dice-game': 'bang-the-dice-game',
  'bang-the-dice-game-old-saloon': 'bang-the-dice-game-old-saloon',
  'bang-duel': 'bang-duel',
  'bang-the-dice-game-undead-or-alive': 'bang-the-dice-game-undead-or-alive',
  'cascadia': 'cascadia',
  'cascadia-landmarks': 'cascadia-landmarks',
  'cascadia-alpine-lakes': 'cascadia-alpine-lakes',
  'cascadia-junior': 'cascadia-junior',
  'cascadia-rolling-rivers': 'cascadia-rolling-rivers',
  'cascadia-rolling-hills': 'cascadia-rolling-hills',
  'munchkin': 'munchkin',
  'munchkin-2-unnatural-axe': 'munchkin-2-unnatural-axe',
  'munchkin-3-clerical-errors': 'munchkin-3-clerical-errors',
  'munchkin-4-need-for-steed': 'munchkin-4-need-for-steed',
  'munchkin-5-de-ranged': 'munchkin-5-de-ranged',
  'munchkin-6-demented-dungeons': 'munchkin-6-demented-dungeons',
  'munchkin-7-cheat-with-both-hands': 'munchkin-7-cheat-with-both-hands',
  'munchkin-8-half-horse-will-travel': 'munchkin-8-half-horse-will-travel',
  'munchkin-9-jurassic-snark': 'munchkin-9-jurassic-snark',
  'munchkin-10-time-warp': 'munchkin-10-time-warp',
  'munchkin-star': 'munchkin-star',
  'munchkin-super': 'munchkin-super',
  'munchkin-fu': 'munchkin-fu',
  'munchkin-bites': 'munchkin-bites',
  'munchkin-cthulhu': 'munchkin-cthulhu',
  'munchkin-booty': 'munchkin-booty',
  'munchkin-zombies': 'munchkin-zombies',
  'munchkin-impossible': 'munchkin-impossible',
  'munchkin-legends': 'munchkin-legends',
  'munchkin-apocalypse': 'munchkin-apocalypse',
  'munchkin-steampunk': 'munchkin-steampunk',
  'munchkin-adventure-time': 'munchkin-adventure-time',
  'munchkin-rick-and-morty': 'munchkin-rick-and-morty',
  'munchkin-marvel': 'munchkin-marvel',
  'munchkin-harry-potter': 'munchkin-harry-potter',
  'munchkin-warhammer-40000': 'munchkin-warhammer-40000',
  'munchkin-warhammer-age-of-sigmar': 'munchkin-warhammer-age-of-sigmar',
  'munchkin-pathfinder': 'munchkin-pathfinder',
  'munchkin-shadowrun': 'munchkin-shadowrun',
  'munchkin-vox-machina': 'munchkin-vox-machina',
  'munchkin-deluxe': 'munchkin-deluxe',
  'munchkin-second-edition': 'munchkin-second-edition',
  'munchkin-big-box': 'munchkin-big-box',
  'everdell': 'everdell',
  'everdell-pearlbrook': 'everdell-pearlbrook',
  'everdell-bellfaire': 'everdell-bellfaire',
  'everdell-spirecrest': 'everdell-spirecrest',
  'everdell-newleaf': 'everdell-newleaf',
  'everdell-mistwood': 'everdell-mistwood',
  'everdell-my-lil-everdell': 'everdell-my-lil-everdell',
  'everdell-farshore': 'everdell-farshore',
  'everdell-silverfrost': 'everdell-silverfrost',
  'everdell-complete-collection': 'everdell-complete-collection',
  'sushi-go': 'sushi-go',
  'sushi-go-party': 'sushi-go-party',
  'sushi-roll': 'sushi-roll',
  'sushi-go-spin-some-for-dim-sum': 'sushi-go-spin-some-for-dim-sum',
  'the-crew': 'the-crew',
  'the-crew-mission-deep-sea': 'the-crew-mission-deep-sea',
  'the-crew-family-adventure': 'the-crew-family-adventure',
  'the-crew-journey-to-the-ends-of-the-earth': 'the-crew-journey-to-the-ends-of-the-earth',
  'sequence': 'sequence',
  'sequence-states-and-capitals': 'sequence-states-and-capitals',
  'sequence-numbers': 'sequence-numbers',
  'sequence-25th-anniversary': 'sequence-25th-anniversary',
  'sequence-jumbo': 'sequence-jumbo',
  'sequence-travel': 'sequence-travel',
  'sequence-deluxe': 'sequence-deluxe',
  'sequence-for-kids': 'sequence-for-kids',
  'sequence-letters': 'sequence-letters',
  'sequence-dice': 'sequence-dice',
  'ligretto': 'ligretto',
  'ligretto-blue': 'ligretto-blue',
  'ligretto-green': 'ligretto-green',
  'ligretto-kids': 'ligretto-kids',
  'ligretto-dice': 'ligretto-dice',
  'ligretto-fun-run': 'ligretto-fun-run',
  'ligretto-football': 'ligretto-football',
  'toxic-personalizat-de-tine': 'toxic-personalizat-de-tine',
  'insula-iubirilor-criminale': 'insula-iubirilor-criminale',
  'cazuri-paranormale-spiritele-doftanei': 'cazuri-paranormale-spiritele-doftanei',
  'crima-virala': 'crima-virala',
  'dosarul-detectivului-junior': 'dosarul-detectivului-junior',
  'starter-pack-3-cazuri-de-crima': 'starter-pack-3-cazuri-de-crima',
  'ultima-petrecere': 'ultima-petrecere',
  'tragedia-de-pe-litoral': 'tragedia-de-pe-litoral',
  'mesagerul-lui-aegir': 'mesagerul-lui-aegir',
  'enigma-ecaterinei': 'enigma-ecaterinei',
  'furt-calificat': 'furt-calificat',
  'cursa-mortala': 'cursa-mortala',
  '30-mini-cazuri-de-crima': '30-mini-cazuri-de-crima',
  'crima-de-la-circul-radovan': 'crima-de-la-circul-radovan',
  'crima-de-la-orfelinatul-stavrache': 'crima-de-la-orfelinatul-stavrache',
  'crima-de-la-ospiciul-obregia': 'crima-de-la-ospiciul-obregia',
  'crima-din-balta-vrajitoarelor': 'crima-din-balta-vrajitoarelor',
  'crima-din-hotelul-cismigiu': 'crima-din-hotelul-cismigiu',
  'crima-din-lacul-rosu': 'crima-din-lacul-rosu',
  'crima-din-padurea-hoia-baciu': 'crima-din-padurea-hoia-baciu',
  'operatiunea-racovita-seiful-polar': 'operatiunea-racovita-seiful-polar',
  'ultimul-jurnal-de-expeditie': 'ultimul-jurnal-de-expeditie',
  '7-wonders-duel': '7-wonders-duel',
  '7-wonders-duel-pantheon': '7-wonders-duel-pantheon',
  '7-wonders-duel-agora': '7-wonders-duel-agora',
  'azul-duel': 'azul-duel',
  'splendor-duel': 'splendor-duel',
  'splendor-duel-counterfeiters': 'splendor-duel-counterfeiters',
  'codenames-duet': 'codenames-duet',
  'everdell-duo': 'everdell-duo',
  'carcassonne-castle': 'carcassonne-castle',
  'carcassonne-castle-falcon': 'carcassonne-castle-falcon',
  'carcassonne-fur-2': 'carcassonne-fur-2',
  'saboteur-duel': 'saboteur-duel',
  'ligretto-2': 'ligretto-2',
  'exploding-kittens-2-player': 'exploding-kittens-2-player',
  'exploding-kittens-duels': 'exploding-kittens-duels',
  'bang-duel-renegades': 'bang-duel-renegades',
  istanbul: 'istanbul',
  'istanbul-mocha-baksheesh': 'istanbul-mocha-baksheesh',
  'istanbul-letters-seals': 'istanbul-letters-seals',
  'istanbul-caravan-leader': 'istanbul-caravan-leader',
  'istanbul-big-box': 'istanbul-big-box',
  'carcassonne-big-box': 'carcassonne-big-box',
  'catan-big-box': 'catan-big-box',
  'ti-e-scris-in-frunte': 'ti-e-scris-in-frunte',
  jumanji: 'jumanji',
  'monopoly-builder': 'monopoly-builder',
};

describe('catalogul de jocuri', () => {
  it('conține exact cele 406 de jocuri cerute', () => {
    expect(GAMES).toHaveLength(406);
    expect(new Set(GAME_SLUGS).size).toBe(406);
    expect(GAME_SLUGS).toEqual(Object.values(REQUESTED_GAMES));
  });

  it('rezolvă fiecare denumire cerută (inclusiv greșelile de scriere) către slug-ul canonic', () => {
    for (const [input, expected] of Object.entries(REQUESTED_GAMES)) {
      expect(resolveGameSlug(input), input).toBe(expected);
      expect(resolveGameSlug(input.toUpperCase()), input).toBe(expected);
      expect(getGameBySlug(input)?.slug, input).toBe(expected);
    }
  });

  it('acceptă aliasuri cu diacritice și variante normalizate', () => {
    expect(normalizeSlug('Șeptică')).toBe('septica');
    expect(resolveGameSlug('șeptică')).toBe('carti-de-joc');
    expect(resolveGameSlug('Septică')).toBe('carti-de-joc');
    expect(resolveGameSlug('Carcassonne')).toBe('carcasone');
    expect(resolveGameSlug('Werewolf')).toBe('werewolf');
    expect(resolveGameSlug('Wyrmspan')).toBe('wirmspan');
    expect(resolveGameSlug('Shit Happens')).toBe('shit-happends');
    expect(resolveGameSlug('Warewolf')).toBe('werewolf');
    expect(resolveGameSlug('Exploding Kittens')).toBe('exploding-kittens');
    expect(resolveGameSlug('Saboteur: The Lost Mines')).toBe('saboteur-lost-mines');
    expect(resolveGameSlug('7 Wonders')).toBe('7-wonders');
    expect(resolveGameSlug('Splendor Cities of Splendor')).toBe('splendor-cities');
    expect(resolveGameSlug('Dixit 2')).toBe('dixit-quest');
    expect(resolveGameSlug('Dixit 3')).toBe('dixit-journey');
    expect(resolveGameSlug('Dixit 10')).toBe('dixit-mirrors');
    expect(resolveGameSlug('Istambul')).toBe('istanbul');
    expect(resolveGameSlug('Carcassone Big Box')).toBe('carcassonne-big-box');
    expect(resolveGameSlug('Ti-e scris in frunte')).toBe('ti-e-scris-in-frunte');
    expect(resolveGameSlug('Monopoly Builder')).toBe('monopoly-builder');
    expect(resolveGameSlug('nu-exista')).toBeNull();
    expect(getGameBySlug('nu-exista')).toBeUndefined();
    expect(isValidGameSlug('uno')).toBe(true);
    expect(isValidGameSlug('uno-reverse')).toBe(true);
    expect(isValidGameSlug('nu-exista')).toBe(false);
  });

  it('fiecare joc are date structurale și conținut complet în română', () => {
    for (const game of GAMES) {
      expect(game.name.trim().length, game.slug).toBeGreaterThan(1);
      expect(game.tagline.length, game.slug).toBeGreaterThan(10);
      expect(game.description.length, game.slug).toBeGreaterThan(40);
      expect(game.players.min, game.slug).toBeGreaterThanOrEqual(1);
      expect(game.players.max, game.slug).toBeGreaterThanOrEqual(game.players.min);
      expect(game.playTime.min, game.slug).toBeGreaterThan(0);
      expect(game.playTime.max, game.slug).toBeGreaterThanOrEqual(game.playTime.min);
      expect(game.complexity, game.slug).toBeGreaterThanOrEqual(1);
      expect(game.complexity, game.slug).toBeLessThanOrEqual(5);
      expect(game.youtube.id, game.slug).toMatch(/^[A-Za-z0-9_-]{11}$/);
      expect(game.youtube.title.length, game.slug).toBeGreaterThan(3);
      expect(game.categories.length, game.slug).toBeGreaterThan(0);
      expect(game.components.length, game.slug).toBeGreaterThan(0);
      expect(game.setup.length, game.slug).toBeGreaterThan(0);
      expect(game.turns.length, game.slug).toBeGreaterThan(0);
      expect(game.rules.length, game.slug).toBeGreaterThan(0);
      expect(game.scoring.length, game.slug).toBeGreaterThan(0);
      expect(game.tips.length, game.slug).toBeGreaterThan(0);
      expect(game.mistakes.length, game.slug).toBeGreaterThan(0);
      for (const turn of game.turns) {
        expect(turn.title.trim().length, game.slug).toBeGreaterThan(0);
        expect(turn.text.trim().length, game.slug).toBeGreaterThan(0);
      }
      for (const rule of game.rules) {
        expect(rule.title.trim().length, game.slug).toBeGreaterThan(0);
        expect(rule.text.trim().length, game.slug).toBeGreaterThan(0);
      }
    }
  });

  it('numele afișate corectează denumirile din lista inițială', () => {
    expect(getGame('carcasone').name).toBe('Carcassonne');
    expect(getGame('wirmspan').name).toBe('Wyrmspan');
    expect(getGame('shit-happends').name).toBe('Shit Happens');
    expect(getGame('uno-reverse').note).toMatch(/UNO/);
    expect(getGame('saboteur-2').note).toMatch(/Saboteur/);
  });

  it('are traduceri în engleză complete pentru toate cele 406 de jocuri', () => {
    expect(Object.keys(GAME_CONTENT_EN).sort()).toEqual([...GAME_SLUGS].sort());
    for (const game of GAMES) {
      const override = GAME_CONTENT_EN[game.slug];
      expect(override, game.slug).toBeDefined();
      expect(override.tagline?.length ?? 0, game.slug).toBeGreaterThan(10);
      expect(override.description?.length ?? 0, game.slug).toBeGreaterThan(40);
      expect(override.categories?.length ?? 0, game.slug).toBeGreaterThan(0);
      expect(override.components?.length ?? 0, game.slug).toBeGreaterThan(0);
      expect(override.setup?.length ?? 0, game.slug).toBeGreaterThan(0);
      expect(override.turns?.length ?? 0, game.slug).toBeGreaterThan(0);
      expect(override.rules?.length ?? 0, game.slug).toBeGreaterThan(0);
      expect(override.scoring?.length ?? 0, game.slug).toBeGreaterThan(0);
      expect(override.tips?.length ?? 0, game.slug).toBeGreaterThan(0);
      expect(override.mistakes?.length ?? 0, game.slug).toBeGreaterThan(0);
      if (game.variants.length > 0) {
        expect(override.variants?.length ?? 0, game.slug).toBeGreaterThan(0);
      }
      if (game.note) expect(override.note?.length ?? 0, game.slug).toBeGreaterThan(10);

      const localized = localizeGame(game, 'en');
      expect(localized.slug).toBe(game.slug);
      expect(localized.players).toEqual(game.players);
      expect(localized.playTime).toEqual(game.playTime);
      expect(localized.youtube).toEqual(game.youtube);
      expect(localized.tagline).toBe(override.tagline);
      expect(localized.tagline).not.toBe(game.tagline);
      expect(localized.description).not.toBe(game.description);
      expect(localized.categories).not.toEqual(game.categories);
      expect(localized.complexityLabel).toBe(override.complexityLabel ?? game.complexityLabel);
    }
  });

  it('localizează doar câmpurile editoriale și păstrează aliasurile românești', () => {
    const ro = getGame('carti-de-joc');
    const en = getLocalizedGame('carti-de-joc', 'en');
    expect(en).toBeDefined();
    expect(en?.name).toBe(GAME_CONTENT_EN['carti-de-joc']?.name ?? ro.name);
    expect(en?.name).toBe('Playing Cards');
    expect(en?.aliases).toEqual(expect.arrayContaining([...(ro.aliases ?? [])]));
    expect(getLocalizedGames('ro')).toEqual(GAMES);
    expect(getLocalizedGames('en')).toHaveLength(GAMES.length);
    expect(getLocalizedGame('nu-exista', 'en')).toBeUndefined();
  });

  it('formatează jucătorii, durata, anul și complexitatea în ambele limbi', () => {
    expect(formatPlayersForLocale({ min: 2, max: 10 }, 'ro')).toBe('2–10 jucători');
    expect(formatPlayersForLocale({ min: 2, max: 10 }, 'en')).toBe('2–10 players');
    expect(formatPlayersForLocale({ min: 1, max: 1 }, 'ro')).toBe('1 jucător');
    expect(formatPlayersForLocale({ min: 1, max: 1 }, 'en')).toBe('1 player');
    expect(formatPlayersForLocale({ min: 2, max: 2 }, 'en')).toBe('2 players');
    expect(formatPlayTimeForLocale({ min: 30, max: 30 })).toBe('~30 min');
    expect(formatPlayTimeForLocale({ min: 30, max: 45 })).toBe('30–45 min');
    expect(formatYearForLocale(1995, 'en')).toBe('1995');
    expect(formatYearForLocale(undefined, 'en')).toBe('Traditional');
    expect(formatYearForLocale(undefined, 'ro')).toBe('Tradițional');
    expect(complexityTierLabel(1, 'ro')).toBe('Ușor');
    expect(complexityTierLabel(3, 'ro')).toBe('Mediu');
    expect(complexityTierLabel(5, 'ro')).toBe('Greu');
    expect(complexityTierLabel(2, 'en')).toBe('Easy');
    expect(complexityTierLabel(3, 'en')).toBe('Medium');
    expect(complexityTierLabel(4, 'en')).toBe('Heavy');
  });

  it('caută jocuri după nume, aliasuri și conținut, fără să țină cont de majuscule', () => {
    const enGames = getLocalizedGames('en');
    expect(searchGames(enGames, '')).toHaveLength(406);
    expect(searchGames(enGames, 'AZUL').map((game) => game.slug)).toContain('azul');
    expect(searchGames(GAMES, 'șeptică').map((game) => game.slug)).toContain('carti-de-joc');
    expect(searchGames(GAMES, 'wirmspan').map((game) => game.slug)).toEqual(['wirmspan']);
    expect(searchGames(enGames, 'zzzz-no-match')).toEqual([]);
  });

  it('recomandă jocuri conexe relevante, fără a include jocul curent', () => {
    const unoRelated = getRelatedGames(getGame('uno'), 3);
    expect(unoRelated).toHaveLength(3);
    expect(unoRelated.map((game) => game.slug)).toContain('uno-reverse');
    expect(unoRelated.map((game) => game.slug)).not.toContain('uno');

    const saboteurRelated = getRelatedGames(getGame('saboteur'), 3);
    expect(saboteurRelated.map((game) => game.slug)).toContain('saboteur-2');

    const saboteur2Related = getRelatedGames(getGame('saboteur-2'), 3);
    expect(saboteur2Related.map((game) => game.slug)).toContain('saboteur');

    const wingspanRelated = getRelatedGames(getGame('wingspan'), 2);
    expect(wingspanRelated).toHaveLength(2);
    expect(wingspanRelated.map((game) => game.slug)).not.toContain('wingspan');

    const dixitRelated = getRelatedGames(getGame('dixit'), 2);
    expect(dixitRelated.map((game) => game.slug)).toContain('dixit-odyssey');
    expect(dixitRelated.map((game) => game.slug)).not.toContain('dixit');

    const istanbulRelated = getRelatedGames(getGame('istanbul'), 3);
    expect(istanbulRelated.map((game) => game.slug)).toContain('istanbul-mocha-baksheesh');
    expect(istanbulRelated.map((game) => game.slug)).not.toContain('istanbul');

    const monopolyRelated = getRelatedGames(getGame('monopoly'), 3);
    expect(monopolyRelated.map((game) => game.slug)).toContain('monopoly-builder');
  });

  it('expune video-uri YouTube cunoscute pentru toate jocurile', () => {
    expect(getGame('uno').youtube.id).toBe('SVHksNjjhUI');
    expect(getGame('azul').youtube.id).toBe('193R2h2M3Yk');
    expect(getGame('wingspan').youtube.id).toBe('lgDgcLI2B0U');
    expect(getGame('saboteur-2').youtube.id).toBe('qfUbNAMcgdQ');
  });
});
