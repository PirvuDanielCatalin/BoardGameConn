import type { Game } from './games';
import { NEW_SEEDS } from './catalog-seeds';

/**
 * Conținutul localizat în engleză pentru fiecare joc (cheie = slug canonic).
 * Câmpurile lipsă (ex. players, playTime, youtube) rămân cele comune din `games.ts`.
 */
export type GameContentOverride = Partial<
  Pick<
    Game,
    | 'name'
    | 'aliases'
    | 'tagline'
    | 'description'
    | 'designer'
    | 'publisher'
    | 'complexityLabel'
    | 'categories'
    | 'components'
    | 'setup'
    | 'turns'
    | 'rules'
    | 'scoring'
    | 'tips'
    | 'mistakes'
    | 'variants'
    | 'note'
  >
>;

const BASE_GAME_CONTENT_EN: Record<string, GameContentOverride> = {
  uno: {
    tagline: 'The classic colour-and-number card game: match colour or number and be first to empty your hand.',
    description:
      'UNO is the card game where every turn you must match the colour, number or symbol of the top card. Action cards reverse the order, skip players and hand out penalties, while the first player to run out of cards wins the hand.',
    complexityLabel: 'Easy',
    categories: ['Family', 'Cards', 'Party'],
    components: [
      '108 cards in the classic edition: 76 numbered cards (0–9, four colours), 24 action cards (Skip, Reverse, Draw Two — two per colour), 4 Wild and 4 Wild Draw Four',
      'Some recent editions have 112 cards (including blank cards or Wild Draw Six) — check the list in your box',
      'Rulebook and score pad',
    ],
    setup: [
      'Shuffle all the cards well and deal 7 cards to each player.',
      'Place the rest face down as the draw pile and turn over the top card next to it as the starting card for the discard pile.',
      'If the first card turned over is a Wild Draw Four, put it back in the deck and turn another. A plain Wild, Skip, Reverse or Draw Two applies immediately (the exact rules vary slightly between editions: for example, with Reverse the player to the dealer’s right starts, and with Skip the first player is skipped).',
      'The player to the left of the dealer goes first, and play continues clockwise.',
    ],
    turns: [
      {
        title: '1. Match or draw',
        text: 'Play a card that matches the top card by colour, number or symbol. If you have no matching card, draw one from the pile; if it is playable, you may play it straight away.',
      },
      {
        title: '2. Apply the card effect',
        text: 'Skip jumps over the next player, Reverse switches the direction of play, Draw Two makes the next player draw 2 cards and lose their turn, and Wild lets you choose the colour that continues.',
      },
      {
        title: '3. Call “UNO!”',
        text: 'When you are down to one card, you must call “UNO!” before playing it. If you forget and an opponent catches you before the next player begins their turn, you draw 2 cards (some older editions say 4 — follow the rulebook in your box).',
      },
      {
        title: '4. Finish the hand',
        text: 'The first player to run out of cards wins the hand. If the draw pile runs out, reshuffle the discard pile and carry on.',
      },
    ],
    rules: [
      {
        title: 'Wild',
        text: 'Can be played on any card. The player chooses one of the four colours and play continues in that colour.',
      },
      {
        title: 'Wild Draw Four',
        text: 'The next player draws 4 cards and loses their turn, and you choose the colour. You may only play Wild Draw Four if you have no card of the current colour in your hand. If you do, you can be challenged: if found guilty you draw 4 extra cards; if not, the player who challenged you draws 6 cards.',
      },
      {
        title: 'Reverse',
        text: 'Reverses the direction of play. With 2 players, the classic rule says Reverse works like Skip: your opponent loses their turn and you play again. If the first card turned over is Reverse, the player to the dealer’s right starts and play goes to the right.',
      },
      {
        title: 'Scoring',
        text: 'At the end of the hand, the winner scores the points of the cards left in the other players’ hands: number cards are worth their face value (0–9), Skip, Reverse and Draw Two are worth 20 each, and Wild and Wild Draw Four are worth 50 each.',
      },
    ],
    scoring: [
      'Play several hands until someone reaches 500 points. The winner of a hand adds up the points of all the cards left in the other players’ hands.',
      'Values: 0–9 = face value; Skip, Reverse, Draw Two = 20 points; Wild and Wild Draw Four = 50 points.',
      'You can also play without scoring, for example first to win 3 hands.',
    ],
    tips: [
      'Keep Wilds and action cards for the end of the hand, when your opponents are down to a few cards.',
      'Watch which colours have been discarded: if a colour is missing from the discard pile, your opponents probably don’t hold any cards of that colour.',
      'Don’t forget to call “UNO!” the moment you are down to one card — it’s the most common mistake.',
      'When you have lots of cards, get rid of them quickly; when an opponent has only one card left, use Draw Two, Skip or Reverse to stop them.',
    ],
    mistakes: [
      'Forgetting to call “UNO!” when you are down to one card.',
      'Playing Wild Draw Four while holding a card of the current colour — it can be challenged.',
      'Thinking you can officially stack Draw Two or Wild Draw Four: stacking is a house rule, not part of the classic rulebook.',
      'Getting the 2-player Reverse rule wrong, or applying the starting card effects differently from your edition.',
    ],
    variants: [
      'Quick game: no scoring, first to win 3 hands takes it.',
      'House rules: stacking Draw Two / Draw Four cards — agree clearly before the first game.',
      'Themed UNO or UNO with expansions (Flip, Attack, etc.) have their own card rules and scoring.',
    ],
  },

  'uno-reverse': {
    tagline: 'Every Reverse under the sun, packed into a 16-card add-on that turns the game upside down.',
    description:
      'UNO Reverse is not a standalone game: it is the official “UNO Add-On Packs – Reverse Pack” (Mattel), with 16 cards that are shuffled into classic UNO. Every card reverses the direction of play and adds a penalty or a bonus: Draw 2, Skip, an extra turn, or bouncing a penalty back to the player who played it.',
    complexityLabel: 'Easy',
    categories: ['Family', 'Cards', 'Expansion'],
    components: [
      '16 special cards: 4 × Reverse Draw 2 (one per colour), 4 × Reverse Skip (one per colour), 4 × Wild Power Reverse, 4 × Wild No U',
      'The classic UNO base game (not included and required)',
    ],
    setup: [
      'Keep your classic UNO deck and shuffle the 16 cards from the Reverse Pack straight into the UNO draw pile before dealing.',
      'Play by the usual UNO rules: 7 cards each, one card turned over as the starting card, the rest as the draw pile.',
      'The cards in the pack are never played on their own — they are designed to complete the classic UNO deck.',
    ],
    turns: [
      {
        title: '1. Play by the UNO rules',
        text: 'Match the colour, number or symbol of the top card. The new cards can be played on the card types they mimic, whatever their colour, or on anything if they are Wild.',
      },
      {
        title: '2. Reverse the direction',
        text: 'All 16 cards reverse the direction of play the moment they are played. The rest of the effect then applies immediately in the new direction.',
      },
      {
        title: '3. Keep playing',
        text: 'After the effect, play continues with the next player in the new direction. The first player to run out of cards wins the hand; scoring is the classic UNO one, up to 500 points.',
      },
    ],
    rules: [
      {
        title: 'Reverse Draw 2 (4 cards)',
        text: 'Reverses the direction of play, and the next player in the new direction draws 2 cards and loses their turn. It matches any Reverse or Draw 2 card, whatever the colour, and can be played on either of them.',
      },
      {
        title: 'Reverse Skip (4 cards)',
        text: 'Reverses the direction of play, and the next player in the new direction is skipped and loses their turn. It matches any Reverse or Skip card, whatever the colour.',
      },
      {
        title: 'Wild Power Reverse (4 cards)',
        text: 'Can be played on any card. Reverses the direction of play, you choose the colour that continues, and you immediately take another turn.',
      },
      {
        title: 'Wild No U (4 cards)',
        text: 'Can be played on any card, in two ways. (1) In response to an action card that would make you draw cards: reverse the direction, the player who played that card takes the penalty instead of you, and choose the colour. (2) As a normal Wild: reverse the direction and choose the colour that continues play.',
      },
      {
        title: 'The classic UNO Reverse card',
        text: 'A plain Reverse reverses the direction. With 2 players, the classic rule treats it as a Skip (you play again). If the first card turned over is Reverse, the player to the dealer’s right starts and play goes to the right. Some recent editions tweak this slightly — check the rulebook in your box.',
      },
    ],
    scoring: [
      'Scoring works exactly as in UNO: the winner of the hand receives the points of the cards left in the other players’ hands.',
      'Number cards are worth their face value; Skip, Reverse and Draw Two are worth 20; Wild and Wild Draw Four are worth 50.',
      'Cards from the Reverse Pack score like their counterparts: Reverse Draw 2 and Reverse Skip = 20 points, Wild Power Reverse and Wild No U = 50 points (agree beforehand if not printed on the card).',
      'The first player to reach 500 points wins.',
    ],
    tips: [
      'Don’t waste Wild Power Reverse early: it gives you control of the direction, the colour and an extra turn — ideal when you are close to emptying your hand.',
      'Keep a Wild No U for the moment an opponent tries to load you with Draw 2 or Wild Draw Four: bounce the penalty back and change the direction.',
      'With many players, reverse the direction to skip the player threatening to win the hand.',
      'Watch who is low on cards: a Reverse Draw 2 played in the wrong direction can turn the penalty back onto you next turn.',
    ],
    mistakes: [
      'Trying to play the pack on its own — it needs classic UNO.',
      'Thinking Reverse Draw 2 can only be played on the same colour: it matches any Reverse or Draw 2, whatever the colour.',
      'Forgetting that after Reverse Draw 2 or Reverse Skip, the next player is the one in the new direction, not the old one.',
      'Using Wild No U as a plain Wild when there is a draw penalty on the table you could bounce back.',
    ],
    variants: [
      'Shuffle Reverse Pack together with other UNO Add-On packs (such as the Speed Pack) — follow the symbols on the card edges to swap packs between hands.',
      'For a shorter session, play without scoring: first to win 3 hands wins the game.',
    ],
    note: 'UNO Reverse does not exist as a standalone game. This page covers the official UNO Add-On Packs – Reverse Pack and also explains the classic UNO Reverse card. You need the classic UNO deck to play.',
  },

  carcasone: {
    name: 'Carcassonne',
    tagline: 'Build a medieval city out of tiles, placing meeples on roads, cities, monasteries and fields.',
    description:
      'Carcassonne is a tile-placement game where each new tile extends the map of the medieval city. You send followers (meeples) into cities, onto roads, into monasteries or as farmers in the fields, and points are scored when territories are completed.',
    complexityLabel: 'Easy–medium',
    categories: ['Strategy', 'Tile placement', 'Family'],
    components: [
      '72 land tiles (1 starting tile and 71 draw tiles)',
      '8 wooden pieces in each colour (7 meeples + 1 scoring marker), for 5 colours',
      '1 scoreboard',
      'Rulebook',
    ],
    setup: [
      'Put the scoreboard next to the play area. Each player chooses a colour, places their marker on space 0 and takes their 7 meeples as a supply (not in hand).',
      'Place the starting tile face up in the middle of the table.',
      'Shuffle the other 71 tiles and place them in a face-down draw pile within everyone’s reach.',
      'Decide who starts; play then continues clockwise.',
    ],
    turns: [
      {
        title: '1. Draw a tile',
        text: 'Take the top tile of the draw pile and show it to everyone.',
      },
      {
        title: '2. Place the tile',
        text: 'Attach it to at least one tile already on the table. The touching edges must match: field to field, road to road, city to city. If it cannot be placed anywhere, discard it and draw another.',
      },
      {
        title: '3. Optionally place a meeple',
        text: 'After placing the tile, you may put one meeple from your supply on a single feature of the tile you just placed: a road, a city, a monastery or a field (as a farmer lying down). You cannot place a meeple on a feature already occupied by another meeple.',
      },
      {
        title: '4. Score completed features',
        text: 'If placing the tile completes a road, city or monastery, points are awarded immediately for that feature and the meeples on it return to their owners’ supply. Farmers stay in the fields until the end of the game.',
      },
    ],
    rules: [
      {
        title: 'Majority on a feature',
        text: 'If several players have meeples on the same road, city or field, the points go to the player with the most meeples. In a tie, every tied player scores the full points.',
      },
      {
        title: 'Roads and cities',
        text: 'A road is complete when both ends finish at a junction, city, monastery or loop. A city is complete when its walls are fully closed, with no gaps.',
      },
      {
        title: 'Monasteries',
        text: 'A monastery is complete when all 8 tiles around it have been placed. It scores 9 points (the monastery tile plus its 8 neighbours).',
      },
      {
        title: 'Farmers',
        text: 'Farmers are placed lying down on a field and never return to your supply. They only score at the end of the game: 3 points for each completed city that touches their field (shields do not count for farmers).',
      },
    ],
    scoring: [
      'Completed road: 1 point for each tile in the road.',
      'Completed city: 2 points for each tile + 2 points for each shield (coat of arms) in the city.',
      'Completed monastery: 9 points.',
      'At the end of the game, unfinished features score: city 1 point per tile + 1 point per shield, road 1 point per tile, monastery 1 point + 1 for each neighbouring tile placed.',
      'Farmers: 3 points for each completed city adjacent to the field where the farmer has the majority.',
      'The player with the most points after final scoring wins.',
    ],
    tips: [
      'Don’t spend all your meeples too early: with none left in your supply you can’t claim new cities or roads.',
      'Close small cities quickly — guaranteed points matter more than huge cities left unfinished.',
      'Keep an eye on which tiles are left: big cities need plenty of wall pieces.',
      'Farmers are powerful: a well-placed farmer can bring 6–12 points at the end, but make sure you have the majority in the field.',
      'Shields double the value of a city tile, both when completed and during final scoring.',
    ],
    mistakes: [
      'Forgetting to take meeples back after a feature has been scored — they must return to your supply.',
      'Placing a meeple on a feature already occupied by another meeple (even your own).',
      'Thinking you can only attach a tile to your own tiles — it can be attached to any tile on the table.',
      'Scoring a monastery wrongly: it scores 9 points only when all 8 neighbouring tiles are present.',
      'Forgetting farmers in final scoring, or counting shields for them.',
    ],
    variants: [
      'Official expansions (The River, Inns & Cathedrals, Traders & Builders, etc.) add new tiles and rules — start with the base game first.',
      'For a shorter game, agree on a fixed number of tiles or a time limit before you start.',
    ],
  },

  azul: {
    tagline: 'Pick coloured tiles from the factories and build the perfect mosaic on the palace wall.',
    description:
      'Azul is a tile-drafting and strategic placement game: every turn you take all tiles of one colour from a factory or from the centre and put them on your pattern lines. When a line is complete, a tile moves onto the palace wall and scores for every neighbouring tile.',
    complexityLabel: 'Easy–medium',
    categories: ['Abstract', 'Strategy', 'Family'],
    components: [
      '100 ceramic tiles (20 each of 5 colours: blue, yellow, red, black, white)',
      '9 round factory discs',
      '1 centre board for the middle area',
      '4 player boards (coloured wall side + grey variant on the back)',
      '1 starting player marker and a rulebook',
    ],
    setup: [
      'Each player takes a player board with the coloured wall and puts a scoring marker on space 0 of the score track.',
      'Arrange the factory discs in a circle: 5 factories for 2 players, 7 for 3 players, 9 for 4 players. The centre board goes in the middle.',
      'Put all 100 tiles in the bag and draw 4 tiles for each factory.',
      'The player who most recently visited Portugal takes the starting player marker and starts the round; at the start of the first round, they place the marker in the middle of the table.',
    ],
    turns: [
      {
        title: '1. The factories offer tiles',
        text: 'In turn, take all tiles of a single colour from a single factory; the tiles left on that factory move to the centre. Alternatively, take all tiles of one colour from the centre — if you are the first to take from the centre this round, you also take the starting player marker.',
      },
      {
        title: '2. Place the tiles on a pattern line',
        text: 'Put the tiles you took on one of the 5 pattern lines (holding 1 to 5 spaces), respecting the rule: a line holds a single colour, and in later rounds you cannot put a colour on the line matching a wall row that already has that colour. Take tiles from the right and place them from right to left.',
      },
      {
        title: '3. Surplus tiles go on the floor',
        text: 'Any tile that doesn’t fit on the chosen line (and the starting player marker, if you took it) goes onto the penalty row at the bottom, from left to right. Floor tiles cost negative points at the end of the round.',
      },
      {
        title: '4. Tiling the wall',
        text: 'After all factories and the centre are empty, each player moves one tile from each completed pattern line onto the matching colour space of their wall, scoring immediately. Tiles left on incomplete lines stay for the next round; extra tiles from completed lines are discarded.',
      },
      {
        title: '5. Prepare the next round',
        text: 'Once everyone has scored, subtract the floor penalties, discard the floor tiles (the starting player marker goes to the first player), then refill the factories with 4 tiles each.',
      },
    ],
    rules: [
      {
        title: 'Scoring when tiling the wall',
        text: 'A newly placed wall tile scores 1 point if it has no horizontal or vertical neighbours. If it has neighbours, you score 1 point for each horizontally connected tile (including the new one) and, separately, 1 point for each vertically connected tile (including the new one).',
      },
      {
        title: 'Floor penalty',
        text: 'The penalty row has 7 spaces worth -1, -1, -2, -2, -2, -3, -3. Each floor tile (including the starting player marker, until it is handed back) costs you the indicated points. Your score can never drop below 0.',
      },
      {
        title: 'End of the game',
        text: 'The game ends after the wall-tiling phase in which at least one player completes a horizontal row of 5 tiles. Final bonuses are then added: 2 points for each complete row, 7 points for each complete column and 10 points for each colour for which you have all 5 tiles on the wall.',
      },
      {
        title: 'Tie-breakers',
        text: 'In a tie, the player with the most complete horizontal rows wins; if the tie persists, the victory is shared.',
      },
    ],
    scoring: [
      'During the game: each tile placed on the wall scores 1 point + horizontally connected tiles + vertically connected tiles (counted separately).',
      'At the end of every round: subtract floor penalties (1, 1, 2, 2, 2, 3, 3), never going below 0.',
      'At the end of the game: +2 for each complete row, +7 for each complete column, +10 for each colour completed on the wall.',
      'The player with the most points wins; on a tie, most complete rows, then a shared victory.',
    ],
    tips: [
      'The starting player marker is valuable: it gives you first pick next round, but takes a floor space — only take it when you can limit the penalty.',
      'Don’t take more tiles than fit on a line: every extra tile is a floor penalty.',
      'Hunt for complete columns (7 points) and complete rows (2 points): one move can trigger both bonuses.',
      'Watch which colours are on your wall: you cannot start a pattern line with a colour that already sits on the matching wall row.',
      'Don’t ignore the centre: when many players pick from the factories, the centre fills up and can offer a big one-colour move.',
      'Think about the end of the game: sometimes it pays to finish a row of 5 even if you won’t get the final bonuses.',
    ],
    mistakes: [
      'Taking tiles of several colours from the same factory (only the centre can be taken from when it has several colours, but still one colour only).',
      'Putting different colours on the same pattern line.',
      'Placing a colour on a pattern line whose matching wall row already has that colour.',
      'Forgetting to move the leftover tiles from the factory you picked to the centre.',
      'Forgetting to subtract floor penalties or to discard the floor tiles after scoring.',
      'Thinking tiles on incomplete lines score at the end of the game — they stay on your board and score nothing.',
    ],
    variants: [
      'The grey side of the player boards: when you move a tile to the wall, you may put it on any space of the matching row, as long as no column ends up with the same colour twice.',
      'Azul has standalone follow-ups (Stained Glass of Sintra, Summer Pavilion, Queen’s Garden) — their tiles cannot be mixed.',
    ],
  },

  activity: {
    tagline: 'Explain, draw or mime words in teams against the clock.',
    description:
      'Activity is the party game where teams race along a track of 48 spaces. In turn, one player has 60 seconds to get a word across by describing it, drawing it or miming it, depending on the colour and symbol of the space the team’s pawn is on.',
    complexityLabel: 'Easy',
    categories: ['Party', 'Family', 'Teams'],
    components: [
      '1 board with 48 spaces, including start and finish',
      '3 decks of cards worth 3, 4 and 5 points (2,640 words in the Original edition)',
      '1 sixty-second sand timer',
      '4 coloured pawns (maximum 4 teams)',
      'Paper and pencil for notes (optional)',
    ],
    setup: [
      'Form at least 2 teams (minimum 2 players per team), up to 4 teams. Each team picks a pawn and places it on start.',
      'Separate the three card decks (3, 4 and 5 points) and place them face down within everyone’s reach.',
      'Place the sand timer and decide who goes first. On the starting space, a player may choose any word, but must respect the type of task shown by the symbol.',
      'The first team to reach or pass the finish space wins.',
    ],
    turns: [
      {
        title: '1. Pick the card and the word',
        text: 'The active player takes a card from the deck matching the difficulty of the space their team’s pawn is on (3, 4 or 5), without letting their team see the words. The colour of the space shows the word, and the symbol shows the task: describe, draw or mime.',
      },
      {
        title: '2. Start the timer',
        text: 'The player has about 10 seconds to memorise the word, then flips the sand timer. They have 60 seconds to make their team guess the word while respecting the rules of the task.',
      },
      {
        title: '3. Move along the track',
        text: 'If the team guesses in time, the pawn moves forward by the card’s value (3, 4 or 5 spaces). If not, the pawn stays put and the next team plays.',
      },
      {
        title: '4. Occupied spaces and the finish',
        text: 'If your pawn lands on a space occupied by another pawn, the opponent’s pawn is sent back one space. The first pawn to reach or pass the finish space wins for its team.',
      },
    ],
    rules: [
      {
        title: 'Describe (speech bubble symbol)',
        text: 'You may talk, use synonyms, explanations and context, but you must not say the word, parts of it or derivative forms. Agree beforehand how exact the spoken answer must be.',
      },
      {
        title: 'Draw (pencil symbol)',
        text: 'You draw on paper without speaking or making explanatory gestures. You must not write letters, numbers or words; you may draw shapes, lines and parts of the object.',
      },
      {
        title: 'Mime (mask symbol)',
        text: 'No talking, no sounds and no objects from the room. You may gesture and point to parts of your own body.',
      },
      {
        title: 'Open round (word printed in red)',
        text: 'On special words marked in red, anyone may guess and the active player does not show the card to anyone. If their own team guesses, they move 6 spaces; if an opposing team guesses, that team moves 4 spaces and the active player’s team moves 2. The card’s printed value is not used in an open round.',
      },
    ],
    scoring: [
      'Each card is worth 3, 4 or 5 points depending on the deck it came from; the pawn moves exactly that many spaces.',
      'Open round: 6 spaces for the guessing team if it is the active player’s own team, 4 for an opposing team that guesses, and 2 for the active player’s team.',
      'The first team to reach or pass the finish space wins. There are no separate points — only the position on the track matters.',
    ],
    tips: [
      'Pick the right player for each task: let confident artists draw and energetic players mime.',
      'Break a compound word into parts: describe each part, or draw them separately.',
      'For mime, use big, clear gestures, point at your own body and show direction or size.',
      'Agree on team conventions in advance (for example how you act out “card”, “film” or “song”) — without saying the word.',
      'Only choose the 5-point deck when you have a good lead or the space on the board lets you take the risk.',
    ],
    mistakes: [
      'Saying the word or part of it while describing or drawing.',
      'Using explanatory gestures or talking during the drawing task.',
      'Making sounds, talking or pointing at objects in the room while miming.',
      'Forgetting to send an opponent’s pawn one space back when you land on it.',
      'Mixing up the 3, 4 and 5-point decks, or applying the card value during an open round.',
    ],
    variants: [
      'Three-player game: everyone has their own pawn, all rounds become open, and the active player passes the word to the other two. If one guesses, both the performer and the guesser move forward by the card’s value.',
      'Activity Junior has simpler words for children aged 8 and up; Activity Travel drops the board and is played with cards only.',
      'For mixed groups, you can agree to use difficulty 3 more often or adapt the tasks for anyone who doesn’t feel comfortable miming.',
    ],
  },

  wingspan: {
    tagline: 'Attract birds to your reserve, build an action engine and gather eggs, food and points.',
    description:
      'Wingspan is an engine-building game where each player manages a nature reserve. You gather food with dice, attract birds with abilities that combine across three habitats, and set off action chains that bring you eggs, cards and victory points.',
    complexityLabel: 'Medium',
    categories: ['Engine building', 'Collection', 'Strategy'],
    components: [
      '170 bird cards',
      '26 bonus cards',
      '5 player mats and 40 action cubes (8 per colour)',
      '75 eggs, 103 food tokens (5 types) and 5 custom dice',
      '1 birdfeeder (dice tower), 1 tray for 3 bird cards',
      '8 round goal tiles, 1 goal board, 1 scorepad, 1 first-player token',
    ],
    setup: [
      'Shuffle the birds into a draw pile and place 3 bird cards face up in the bird tray. Shuffle the bonus cards and the goal tiles the same way (4 round goal tiles are used on the board).',
      'Roll the 5 dice into the birdfeeder. Each player takes a player mat, 8 action cubes, 5 food tokens (one of each type), 5 bird cards and 2 bonus cards.',
      'Each player keeps at most 5 bird cards; for each bird kept, pay 1 food token of their choice. Of the 2 bonus cards, keep 1 and discard the other.',
      'One player takes the first-player token; the game lasts 4 rounds.',
    ],
    turns: [
      {
        title: '1. Play a bird',
        text: 'Place an action cube on the “Play a bird” space, pay the food shown on the card and the eggs required by the habitat column (first column 0 eggs, second 1 egg, then 2, 3, 4). Place the bird in the matching habitat (forest, grassland or wetland) in the leftmost free space, and trigger only its “when played” ability.',
      },
      {
        title: '2. Gain food (forest)',
        text: 'Place a cube on the leftmost free position in the forest row, take the indicated number of dice from the birdfeeder, then reroll all dice remaining in the feeder. Move the cube from right to left and optionally trigger the brown abilities of birds in the forest.',
      },
      {
        title: '3. Lay eggs (grassland)',
        text: 'Place a cube on the leftmost free position in the grassland row, take the indicated number of eggs and place them on your birds, respecting each bird’s capacity. Then trigger the brown abilities in the grassland, from right to left.',
      },
      {
        title: '4. Draw cards (wetland)',
        text: 'Place a cube on the leftmost free position in the wetland row, draw the indicated number of bird cards (from the tray or the deck, refilling the tray) and trigger the brown abilities in the wetland.',
      },
      {
        title: '5. End of the round',
        text: 'When all players have used their cubes, the round ends: score the round goal (each player keeps a cube on the goal board to mark their score), discard the 3 birds in the tray and refill it, and pass the first-player token to the next player. In rounds 2–4 you have one fewer cube available: 8, 7, 6 and 5 turns per round.',
      },
    ],
    rules: [
      {
        title: 'The 4 actions',
        text: 'On your turn choose exactly one action: play a bird, gain food, lay eggs or draw cards. You may choose the same action several times in a round.',
      },
      {
        title: 'Abilities',
        text: 'Pink abilities trigger once, when the bird is played. Brown abilities trigger when an action cube passes through the habitat row, from right to left. Teal abilities trigger between your turns, in reaction to opponents’ actions or your own actions, as the text says.',
      },
      {
        title: 'Round goals',
        text: 'Each goal tile shows a criterion (for example most birds in the forest, most eggs of a certain nest type). On the green side, points go to 1st, 2nd and 3rd place; on the blue side, 1 point for each qualifying item, up to 5. In a tie, tied players split the points for the places they occupy and round down.',
      },
      {
        title: 'End of the game',
        text: 'After round 4, score: victory points on bird cards, bonus cards, round goals, 1 point for each egg on your birds, 1 for each food token stored on birds and 1 for each card tucked under birds.',
      },
    ],
    scoring: [
      'Victory points printed on each bird card.',
      'Bonus cards (meet their condition at the end of the game).',
      'Round goals, recorded on the goal board.',
      '1 point for each egg on your birds, 1 for each food token stored on birds and 1 for each card tucked under birds.',
      'In a tie, the player with the most unused food tokens wins; if still tied, the victory is shared.',
    ],
    tips: [
      'Build your engine early: birds that produce food or cards in the first rounds are worth more than their immediate points.',
      'Balance eggs, food and cards — don’t run out of eggs when you want to play expensive birds in the right-hand columns.',
      'Pick your bonus card based on the birds you already have and the visible round goals.',
      'Trigger brown abilities in the correct order (right to left) and decide for each whether to use it.',
      'Watch what your opponents do on the round goals: sometimes it isn’t worth fighting for 1st place if you are far behind.',
    ],
    mistakes: [
      'Playing a bird without paying the right food cost or without the eggs required by the column.',
      'Triggering “when played” abilities more than once, or confusing them with brown abilities.',
      'Forgetting that you get a different number of dice or turns depending on the cube’s position on the mat (the leftmost free space gives the most).',
      'Forgetting to keep an action cube on the goal board for the round score.',
      'Adding up the final points wrongly: eggs, stored food and tucked cards are each worth 1 point.',
      'Thinking you can keep all 5 bird cards at the start without paying 1 food for each.',
    ],
    variants: [
      'Solo mode with the Automa (an automated opponent with its own deck of cards) — it has separate rules in the solo rulebook.',
      'The blue side of the goal board offers a less confrontational game, good for beginners.',
      'Expansions (European, Oceania, Asia) add new birds, food and mechanics; they only combine with the Automa as their rules state.',
    ],
  },

  finspan: {
    tagline: 'Build a marine ecosystem: send divers down, grow fish and form schools.',
    description:
      'Finspan is the Stonemaier game about marine life: four weeks, six turns per week. Each turn you either play a fish from your hand or send a diver down one of the three dive sites, triggering ability chains from the surface to the bottom of the ocean.',
    complexityLabel: 'Medium',
    categories: ['Engine building', 'Oceans', 'Strategy'],
    components: [
      'An ocean mat for each player (with Sunlight, Twilight and Midnight zones and 3 dive sites)',
      'Fish cards (including starter fish)',
      'Diver, egg, young and school tokens',
      'The weekly achievement board and the week marker',
      'The base rulebook and the solo rulebook (Nautoma)',
    ],
    setup: [
      'Each player takes an ocean mat, 2 starter fish and 3 regular fish in hand, plus the 2 eggs and 1 young set up as shown in the rulebook.',
      'Prepare the weekly achievement board, the fish deck, the token supply and each player’s divers.',
      'Choose the starting player; the game runs over 4 weeks, with 6 turns per player each week.',
    ],
    turns: [
      {
        title: '1. Choose one of your two actions',
        text: 'Place an unused diver on your mat: either play a fish from your hand, or send the diver down a column (a dive site). You cannot do both in the same turn unless a special ability lets you.',
      },
      {
        title: '2. Play a fish',
        text: 'Pay the cost on the card (it may ask you to discard cards, remove eggs or young, or consume a smaller fish). Place the fish in a legal space of the indicated zone (Sunlight, Twilight or Midnight) and, if required, at the right dive site. If it covers a smaller fish, that fish stays underneath and counts as consumed. Then you may use its “WHEN PLAYED” ability.',
      },
      {
        title: '3. Send a diver down',
        text: 'Choose one of the three columns and go through it from top to bottom: the zone bonus (if you have at least one fish in that zone), then the “IF ACTIVATED” abilities of each visible fish in each zone, in order. At the bottom of the site, if you are the first to dive there this week, you also get the ocean-floor bonus.',
      },
      {
        title: '4. End of the week',
        text: 'After all players have used 6 divers, score the weekly achievement (points are recorded at the end of weeks 1, 2 and 3; after week 4 go straight to final scoring). Divers are recalled and the first-player marker passes on.',
      },
    ],
    rules: [
      {
        title: 'Eggs, young and schools',
        text: 'An egg sits on a fish and can hatch into a young when an ability tells you to flip it. When three young end up in the same space and there is no school there yet, replace them with a school token. A space can hold at most one school.',
      },
      {
        title: 'Zones and sites',
        text: 'The mat has three zones (Sunlight, Twilight, Midnight) and three coloured dive sites. Each fish shows the zones and sites where it can be placed. Consumed fish are no longer visible and do not trigger abilities, but are worth 1 point at the end.',
      },
      {
        title: 'Diving',
        text: 'A dive goes through the whole column, even if a zone is empty; a zone bonus applies only if you have at least one fish in that zone of that column. “GAME END” abilities do not trigger during a dive.',
      },
      {
        title: 'Weekly achievements',
        text: 'At the end of weeks 1–3, score the weekly achievement as shown on the board. On side B, players who score the most achievement points in that week receive an extra 3-point bonus. The fourth week has no achievement.',
      },
    ],
    scoring: [
      'At the end of the game, after week 4: points printed on each visible fish.',
      '1 point for each consumed fish (underneath another one).',
      '1 point for each egg, 1 point for each young and 6 points for each school.',
      'Achievement points collected in the first three weeks and any bonuses.',
      'Apply any applicable “GAME END” abilities; the player with the most points wins.',
    ],
    tips: [
      'Dives get stronger the more fish a column has: build your column first, then dive.',
      'The first dive at a site each week gets the ocean-floor bonus — plan your diver for the site you want to claim first.',
      'Eggs and young aren’t just points: many fish need eggs or young as a cost. Balance growing with spending.',
      'Smaller fish can be consumed by bigger ones: sometimes it pays to place a cheap fish just to turn it into an ability and a consumed-fish point later.',
      'Watch the weekly achievements in weeks 1–3: their points add up and can decide the game.',
    ],
    mistakes: [
      'Playing a fish and diving in the same turn without an ability that allows it.',
      'Thinking the site’s floor bonus applies to every dive: only the first diver to reach it that week gets it.',
      'Taking a zone bonus without at least one visible fish in that zone.',
      'Leaving more than one school in the same space, or forgetting that 3 young without a school automatically become a school.',
      'Forgetting to score consumed fish at the end, or triggering “GAME END” abilities during a dive.',
    ],
    variants: [
      'Solo mode with the Nautoma (an automated opponent with its own rules in the separate rulebook).',
      'Side B of the achievement board adds a 3-point bonus for the players who score most on the weekly achievement.',
      'The Sharks & Reefs expansion adds coral reefs and new rules — play it by its own rulebook.',
    ],
  },

  wirmspan: {
    name: 'Wyrmspan',
    tagline: 'Gather dragons in your sanctuary, excavate caves and trigger ability chains over 4 rounds.',
    description:
      'Wyrmspan is a standalone engine-building game, a cousin of Wingspan, where each player builds a dragon sanctuary in three caves. You excavate spaces with cave cards, attract dragons with powerful abilities and explore the caves to trigger ever longer chains of effects.',
    complexityLabel: 'Medium–heavy',
    categories: ['Engine building', 'Collection', 'Strategy'],
    components: [
      '183 dragon cards (148 adult dragons + 35 hatchlings)',
      '75 cave cards',
      '4 Dragon Guild tiles',
      '55 egg tokens, coins and player markers',
      '5 player mats, the central boards and the rulebook',
    ],
    setup: [
      'Each player takes a mat with three caves (Crimson Cavern, Golden Grotto, Amethyst Abyss); each cave starts with its first space excavated.',
      'Shuffle the dragon deck, the cave card deck and the guild tiles, and prepare the supply of coins, eggs and markers for the player count.',
      'Each player takes the starting resources listed in the rulebook (dragons in hand, coins, eggs). The game lasts 4 rounds.',
    ],
    turns: [
      {
        title: '1. Excavate a space',
        text: 'Choose the leftmost empty space in one of your three caves, pay the action cost (and any eggs required by later columns) and place a cave card on it. Caves develop from left to right.',
      },
      {
        title: '2. Entice a dragon',
        text: 'Pay the action cost plus the cost on the dragon card. Place the dragon in an already excavated space of a compatible habitat, respecting the left-to-right order in the cave. Then trigger the dragon’s “when played” ability.',
      },
      {
        title: '3. Explore a cave',
        text: 'Pay the exploration cost (the first exploration of a cave in a round is cheaper than the second or third) and move your explorer from left to right through the chosen cave. Trigger, in order, the abilities of the cave cards and dragons you pass. If you reach an excavated space with no dragon, you stop there (the stop sign).',
      },
      {
        title: '4. The Dragon Guild',
        text: 'Some effects advance your token on the Dragon Guild track. When you land on certain spaces, you gain the benefit shown or place one of your markers on the current guild tile to gain its effect. At the end of the game, guild markers score points depending on their position.',
      },
      {
        title: '5. End of the round',
        text: 'Players keep taking turns until they choose to pass; once passed, they take no more normal turns that round. At the start of each round you usually receive a fresh allocation of coins and an egg. After 4 rounds, final scoring takes place.',
      },
    ],
    rules: [
      {
        title: 'Costs and resources',
        text: 'Most actions cost a coin, and later uses may also require eggs. Excavating in the third and fourth columns has extra egg costs as shown on your mat. Watch the cost printed on each dragon and its habitat.',
      },
      {
        title: 'Ability chains',
        text: 'Exploring triggers abilities in the order the explorer passes through the cave. Fill a cave with dragons so the explorer can go further and trigger more effects. A stop only happens at an excavated space with no dragon.',
      },
      {
        title: 'Hatchlings and adult dragons',
        text: 'Hatchling cards have their own placement rules and can be transformed or used as a resource for certain effects. Read every card carefully and respect habitat and cave-order restrictions.',
      },
      {
        title: 'Final scoring',
        text: 'Score the points on visible dragons, end-game abilities, eggs, stored resources, tucked cards, public objectives and Dragon Guild markers. The player with the most points wins.',
      },
    ],
    scoring: [
      'Victory points printed on the dragons in your sanctuary.',
      'End-game abilities and completed public objectives.',
      'Eggs, stored resources and tucked cards as indicated on the cards.',
      'Markers placed on the Dragon Guild tiles, depending on their position at the end.',
      'The player with the most points after final scoring wins.',
    ],
    tips: [
      'Don’t rush to entice expensive dragons before excavating the spaces they need: without excavated space you can’t place them.',
      'Plan your exploration chain: dragons that give coins or eggs when activated finance your next actions.',
      'Explore from left to right; fill the early spaces of a cave so you don’t stop early at a stop sign.',
      'Don’t ignore the Dragon Guild: markers on the tiles can bring important points and strong effects.',
      'Pick a direction (a specialised cave) and build your engine around it instead of spreading resources thin.',
    ],
    mistakes: [
      'Trying to entice a dragon into a space that isn’t excavated yet.',
      'Exploring from right to left (as in Wingspan) — Wyrmspan exploration goes from left to right.',
      'Forgetting the dragons’ habitat restrictions or the placement order within a cave.',
      'Forgetting the higher egg costs for later columns or repeated explorations.',
      'Passing and then trying to take another normal turn in the same round.',
    ],
    variants: [
      'Solo mode with an automated opponent (rules in the separate solo rulebook).',
      'Wyrmspan is a standalone game and does not combine with Wingspan or its expansions.',
    ],
    note: 'Wyrmspan is the standalone game released in 2024 (sometimes spelled “wirmspan” in lists). It has its own rules and is not a Wingspan expansion, although it shares the engine-building philosophy.',
  },

  'carti-de-joc': {
    name: 'Playing Cards',
    aliases: ['septica', 'seventh card game', 'romanian card game', 'deck of cards'],
    tagline: 'The classic 52-card deck and Șeptică, the Romanian card game where a 7 cuts anything.',
    description:
      'A standard deck of playing cards opens the door to hundreds of games, and this page focuses on Șeptică — the traditional Romanian card game where a 7 cuts anything, 10s and aces score points, and whoever collects the most points wins. It works with an ordinary 52-card deck or a 32-card German deck.',
    designer: 'Traditional Romanian game',
    complexityLabel: 'Easy',
    categories: ['Traditional', 'Cards', 'Family'],
    components: [
      '1 standard 52-card deck (no jokers) or a 32-card German deck',
      'For Șeptică: 32 cards from 7 to ace, in all 4 suits (7, 8, 9, 10, J, Q, K, A)',
      'Paper and pencil for scoring (optional)',
    ],
    setup: [
      'For Șeptică, remove the low cards and keep 7, 8, 9, 10, J, Q, K and A in all four suits — 32 cards. With 3 players, remove two 8s and 30 cards remain.',
      'Choose a dealer. Each player receives 4 cards, and the rest of the deck is placed face down on the table as the draw pile.',
      'Play passes clockwise, to the left. The player to the dealer’s left leads the first trick; on the next game the next player deals.',
      'For the 4-player team variant, partners sit opposite each other and add their points together.',
    ],
    turns: [
      {
        title: '1. Lead the trick',
        text: 'The leader plays any card face up. The rank of that card is the “cutting rank” for the whole trick.',
      },
      {
        title: '2. Cut or play something else',
        text: 'In turn, each player plays one card. You may “cut” with a card of the same rank as the first card of the trick, or with a 7 (the seven cuts anything). You may also play any other card, but it does not cut.',
      },
      {
        title: '3. Continue or leave the trick',
        text: 'After everyone has played one card, the leader checks whether the trick was cut. If nobody cut it, the leader takes all the cards. If it was cut, the leader may continue by playing another cutting card, after which everyone plays one more card; they may repeat for as long as the trick keeps being cut and they still hold a cutting card. If they cannot or do not want to, they leave the trick: the last player who cut takes the cards.',
      },
      {
        title: '4. Take the trick and draw',
        text: 'Whoever takes the trick (the last to cut, or the leader if nobody cut) gathers the cards from the table. After each trick, players draw from the pile starting with the player who took the trick, until everyone has 4 cards again. The player who took the trick leads the next one.',
      },
    ],
    rules: [
      {
        title: 'What cuts?',
        text: 'Only a card of the same rank as the first card of the trick, or a 7, cuts. Suits do not matter. A 7 can itself be cut only by another 7 (or, with 3 players, by one of the two 8s left in the game). The last card played does not change the cutting rank: the first card of the trick always counts.',
      },
      {
        title: 'When the draw pile runs out',
        text: 'When the draw pile is empty, nobody draws any more; play continues with the cards in hand until nobody has any cards left.',
      },
      {
        title: 'Points',
        text: 'Each 10 and each ace is worth 1 point. All other cards score nothing. There are 8 points in play in every game (8 cards: four 10s and four aces).',
      },
      {
        title: 'With 3 players',
        text: 'Remove two 8s and 30 cards remain. The two 8s left in the game cut like sevens: they cut any card, including a 7. Everyone plays for themselves.',
      },
      {
        title: 'With 4 players in teams',
        text: 'Partners sit opposite each other and their points are added together. You may not tell your partner what cards you hold. If your partner cut, the trick currently belongs to your team; the opponents may cut it further.',
      },
    ],
    scoring: [
      'Each 10 is worth 1 point, each ace is worth 1 point; all other cards are worth 0.',
      'The game ends when all the cards have been played; each player counts the cards they collected. There are 8 points in total.',
      'The player with the most points wins. At 4–4 (or a tie between the top players) the game has no winner.',
      'If you take all 8 points, you earn a double win.',
      'Agree beforehand how many game wins make a match (for example 1, 3 or 5); a double win counts as two wins.',
    ],
    tips: [
      'Hold on to your sevens (7s) for the right moment: they can turn a trick that looked lost.',
      'When you lead a trick, pick a rank that is rare (for example 8 or 9) so it is hard to cut.',
      'Track which 10s and aces have been played: points are what count, not just taking tricks.',
      'If you are about to take a trick with no value in it, sometimes it is better to let an opponent cut and try again.',
      'In teams, do not communicate your cards through words or gestures; play what you think helps your partner.',
    ],
    mistakes: [
      'Thinking a 10 cuts an ace, or that suits matter — only the same rank as the first card, or a 7, cuts.',
      'Thinking the last card played changes the cutting rank: the first card of the trick always counts.',
      'Continuing the trick without having been cut: only the leader who was cut may continue.',
      'Forgetting to draw back up to 4 cards after each trick, or drawing in the wrong order (the player who took the trick starts).',
      'Confusing Șeptică with the American game also called “septica” (which is closer to Macao).',
    ],
    variants: [
      'With 4 players, play in teams with partners sitting opposite each other; with 2 or 3 players, everyone plays for themselves.',
      'Common house rules: the winner of a game leads the next one; with three players the two 8s do not cut; points are added over several games instead of counting game wins. Agree on them beforehand.',
      'The 52-card deck also supports other classic games: Rummy, Macao, War or Solitaire.',
    ],
    note: '“Playing Cards” is not a single game: this page explains Șeptică, the best-known Romanian game played with a standard deck. All you need is a 52-card deck (or a 32-card one).',
  },

  'ticket-to-ride': {
    tagline: 'Collect train cards, claim routes between cities and connect your destination tickets.',
    description:
      'Ticket to Ride is the classic card-collecting and territory-control game set on the map of North America. You collect coloured train cards, claim routes between cities and try to complete as many destination tickets as possible while your opponents cut your lines.',
    complexityLabel: 'Easy–medium',
    categories: ['Strategy', 'Trains', 'Family'],
    components: [
      '1 board with the map of North America',
      '225 plastic train cars (45 in each of 5 colours)',
      '110 train cards (8 colours + locomotives)',
      '30 destination tickets',
      '5 scoring markers, the “Longest Continuous Path” bonus card and the rulebook',
    ],
    setup: [
      'Each player chooses a colour, takes their 45 train cars, puts their scoring marker on the start space and draws 4 train cards.',
      'Shuffle the destination tickets and deal 3 to each player; everyone must keep at least 2 and may keep all 3. Returned tickets go to the bottom of the deck.',
      'Shuffle the train card deck and turn 5 cards face up next to the board. If 3 or more locomotives appear among the 5, discard all 5 and turn 5 new ones.',
      'Place the “Longest Continuous Path” card next to the board. Players keep their destination tickets secret until the end of the game.',
    ],
    turns: [
      {
        title: '1. Draw train cards',
        text: 'Draw 2 train cards: you may take from the 5 face-up cards or from the top of the deck. If you take a face-up locomotive, your turn ends after that single card. Immediately refill any empty face-up slot.',
      },
      {
        title: '2. Claim a route',
        text: 'Play a set of train cards of the same colour, equal in number to the spaces on the route (or use locomotives as wilds). Place your trains on that route and advance your scoring marker according to the scoring table. You may claim only one route per turn.',
      },
      {
        title: '3. Draw destination tickets',
        text: 'Draw 3 destination tickets from the top; keep at least one and return the rest to the bottom of the deck. Tickets are a commitment: at the end of the game each completed ticket scores points, and each incomplete ticket loses points.',
      },
      {
        title: '4. End of the game',
        text: 'When a player is left with 2 or fewer train cars at the end of their turn, every opponent gets one final turn, then the game ends. Score the destination tickets and the bonus for the longest continuous path.',
      },
    ],
    rules: [
      {
        title: 'Single and double routes',
        text: 'A claimed route stays with the player who paid for it. In a 2–3 player game, only one of the two tracks of a double route may be claimed, and the other is closed. With 4–5 players both tracks of a double route may be claimed, but not both by the same player.',
      },
      {
        title: 'Route colour',
        text: 'A coloured route requires cards of that colour; a grey route can be claimed with any one colour, as long as all cards are the same colour. Locomotives can replace any colour.',
      },
      {
        title: 'Destination tickets',
        text: 'A ticket is completed if you have a continuous path of your own trains between the two cities. The order in which you claimed the routes does not matter. Tickets stay secret until final scoring.',
      },
      {
        title: 'Route scoring',
        text: 'Routes of 1, 2, 3, 4, 5 or 6 spaces are worth 1, 2, 4, 7, 10 or 15 points. Points are recorded immediately after claiming.',
      },
    ],
    scoring: [
      'Points for claimed routes are added as you go: 1 space = 1 point, 2 = 2, 3 = 4, 4 = 7, 5 = 10, 6 = 15.',
      'At the end, add the value of each completed destination ticket and subtract the value of each incomplete one.',
      'Bonus: 10 points for the longest continuous path of train cars; in a tie, every tied player receives 10 points.',
      'The player with the most points wins. On a tie, the player with more completed destination tickets wins, then the one with the longest path.',
    ],
    tips: [
      'Don’t spread yourself across too many routes at once: pick your tickets and build a coherent network.',
      'Watch which train cards are not showing: if a colour is missing, your opponents are probably collecting it for a long route.',
      'Locomotives are precious — use them on long routes or routes in colours that are impossible to collect.',
      'Sometimes it pays to block an opponent’s key route, especially when you have guessed which tickets they are chasing.',
      'Before drawing new tickets, check whether you can complete the ones you already have: incomplete tickets cost points.',
    ],
    mistakes: [
      'Forgetting to subtract the points of incomplete destination tickets at the end of the game.',
      'Thinking you can claim a route with cards of different colours — all cards must be the same colour (possibly replaced by locomotives).',
      'Taking a face-up locomotive and then drawing a second card in the same turn (under the classic rule, the turn ends after a face-up locomotive).',
      'Forgetting that, with 2–3 players, only one track of a double route can be used.',
      'Not noticing when an opponent is down to 2 or fewer train cars: you have only one more turn after that moment.',
      'Forgetting the 10-point bonus for the longest continuous path.',
    ],
    variants: [
      'Independent maps and editions: Ticket to Ride Europe, Nordic Countries, Germany, Japan and others have their own maps and rules.',
      'For a shorter game, agree beforehand on a maximum number of destination tickets or play with short tickets only.',
      'Ticket to Ride: First Journey is the simplified version for children.',
    ],
  },

  hitster: {
    tagline: 'Listen to hits, guess the year and place them in chronological order on your timeline.',
    description:
      'Hitster is the party game where the music is the star: a DJ scans the cards with the Hitster app, and players must place each song before, after or between the hits on their chronological timeline. The first to place 10 cards correctly wins.',
    complexityLabel: 'Easy',
    categories: ['Music', 'Party', 'Family'],
    components: [
      'Over 300 music cards (308 in the original edition), each with a QR code and release year',
      'Hitster tokens (each player or team starts with 2)',
      'The Hitster app (free) to scan the QR codes and play the songs',
      'Rulebook',
    ],
    setup: [
      'Decide whether you play individually or in teams. Each player or team receives 1 music card placed face up with the year visible, as the start of their timeline, plus 2 Hitster tokens.',
      'Place the rest of the cards in a pile on the table with the QR codes facing up.',
      'Open the Hitster app on a phone and choose a DJ to scan the cards and start the music. The DJ can also play along with everyone else and can stay the same all game or rotate.',
      'Pick a random card from the pile: the player with the earliest year starts, and play continues clockwise. Return used cards to the pile.',
    ],
    turns: [
      {
        title: '1. The DJ scans and plays the song',
        text: 'The DJ takes the top card without showing the year, scans it with the Hitster app and plays the song. With a free account you hear a short clip; with a paid account you can hear the full song or longer clips.',
      },
      {
        title: '2. Place the card face down',
        text: 'The active player takes the card and places it face down on their timeline, guessing whether the song’s year is before, after or between the cards already there. If the year is the same as an existing card, it can go immediately before or after it.',
      },
      {
        title: '3. Flip and check',
        text: 'Flip the card over: if the year is in the right position, the card stays on your timeline and becomes visible. If you were wrong, the card is discarded. Play passes to the next player.',
      },
      {
        title: '4. First to 10 cards wins',
        text: 'The first player or team to place 10 cards correctly on their timeline wins the game.',
      },
    ],
    rules: [
      {
        title: 'Hitster tokens',
        text: 'Everyone starts with 2 tokens. On your turn you may spend 1 token to skip the current song and scan another card. On an opponent’s turn, if you think they placed the card wrong, you may shout “HITSTER!”, put 1 token on their timeline where you think the card belongs; if you are right, you steal the card and put it on your timeline. If you are wrong, you lose the token.',
      },
      {
        title: 'Trade 3 tokens for a card',
        text: 'At any time (even outside your turn) you may trade 3 tokens for a card from the deck, which you place straight onto your timeline without guessing. You can never have more than 5 tokens.',
      },
      {
        title: 'How to earn tokens',
        text: 'On your turn, if you correctly name the song’s title and artist, you earn 1 bonus token, even if you placed the card incorrectly. Spent tokens go back in the box.',
      },
      {
        title: 'Advanced modes',
        text: 'PRO: everyone starts with 5 tokens (no more can be earned), and to keep or steal a card you must name both the artist and the title. EXPERT: everyone starts with 3 tokens, and to keep or steal the card you must give the artist, the title and the exact year. COOPERATIVE: start with 5 tokens and a single timeline; mistakes cost one token, and you win if you place 10 cards correctly before running out of tokens.',
      },
    ],
    scoring: [
      'There is no numeric score: the first player or team with 10 correct cards on their timeline wins.',
      'Tokens are a resource: 1 token = skip, 1 token = attempt to steal a correctly placed card (“HITSTER!”), 3 tokens = a card straight onto your timeline.',
      'You can earn 1 bonus token on your turn by correctly naming the song’s title and artist; maximum 5 tokens.',
    ],
    tips: [
      'Think about the decade and the style of the song: the 80s sound different from the 2000s, and the vocals and production give clues.',
      'Don’t waste skip tokens early: save them for songs you have no idea about or for stealing an important card.',
      'When an opponent has 9 cards, watch their placement: if they seem to have got it wrong, spend a token and shout “HITSTER!”.',
      'Always name the artist and title if you know them: 1 bonus token brings you closer to a guaranteed card through the 3-token trade.',
      'Choose a DJ who knows music well and has a phone with the app already installed; remember to silence notifications.',
    ],
    mistakes: [
      'Thinking you have to guess the exact year: in the classic mode it is enough to place the card in the right order on the timeline.',
      'Forgetting that you can put the card before or after a card with the same year.',
      'Not noticing that an opponent placed the card wrongly and missing the chance to shout “HITSTER!”.',
      'Spending all your tokens on skips and being left without options to trade or steal.',
      'Playing without setting up the app and music source in advance: without music, the game doesn’t work.',
    ],
    variants: [
      'The PRO, EXPERT and COOPERATIVE modes are described in the rulebook, and each player or team can choose their own difficulty level within the same game.',
      'You can lower the number of tokens for a harder game or increase the number of cards needed to win.',
      'Hitster also has themed editions (such as Hitster Bingo or Hitster Party) with their own rules.',
    ],
    note: 'Hitster Original is the base version. It needs the Hitster app (phone) to scan the QR codes on the cards and play the music; the game includes no CDs or playback device.',
  },

  'shit-happends': {
    name: 'Shit Happens',
    aliases: ['shit happens'],
    tagline: 'Guess how awful a situation is and place it in the right spot on your “lane of pain”.',
    description:
      'Shit Happens is the adults-only party game where each card describes an unpleasant situation and you have to guess where it falls on a misery scale from 1 to 100. The better you know your misfortunes, the faster you collect 10 cards.',
    complexityLabel: 'Easy',
    categories: ['Party', 'Cards', '18+'],
    components: [
      '200 cards with unpleasant situations, each with a Misery Index from 1 to 100',
      'Rulebook',
    ],
    setup: [
      'Shuffle all the cards and deal 3 to each player.',
      'Each player lays their 3 cards face up in ascending order of their Misery Index — this is the start of their Lane of Pain.',
      'The rest of the cards form a face-down draw pile.',
      'The player who dealt starts; play continues clockwise.',
    ],
    turns: [
      {
        title: '1. Your neighbour reads the situation',
        text: 'The player to your right draws a card and reads the situation out loud, without revealing its Misery Index.',
      },
      {
        title: '2. Guess the position',
        text: 'You must say where the situation belongs in your lane: before the first card, between two cards, or after the last card. You don’t have to guess the exact number — only the correct order.',
      },
      {
        title: '3. Check and continue',
        text: 'Turn the card over and read the index. If you were right, you keep the card and place it in its spot face up. If you were wrong, the player to your left may steal the card by placing it correctly in their own lane. If they also fail, the turn passes on clockwise until someone gets it right or everyone fails.',
      },
      {
        title: '4. First to 10 cards wins',
        text: 'If nobody guesses correctly before the turn comes back round to the reader, the card is discarded. The first player to collect 10 cards in their lane wins.',
      },
    ],
    rules: [
      {
        title: 'The Misery Index',
        text: 'Each situation has an index from 1 to 100, set by a panel of specialists (marriage counsellors, therapists, career counsellors and social workers). The higher the index, the worse the situation is considered to be.',
      },
      {
        title: 'Assume the worst plausible scenario',
        text: 'When judging a situation, assume the worst plausible version. For example, with “the phone falls in the toilet”, assume the phone is ruined for good, not that you miraculously saved it.',
      },
      {
        title: 'Stealing the card',
        text: 'If the active player gets it wrong, the player to their left may try to place the card in their own lane. If they succeed, they win the card; if not, the next player clockwise may try. One correct attempt ends the round.',
      },
    ],
    scoring: [
      'Each correctly won card stays in your lane and counts as 1 card.',
      'The numeric indices are not added up: only the number of cards you have won matters.',
      'The first player to reach 10 cards wins the game.',
    ],
    tips: [
      'Compare the new situation with the extremes: is it worse than “your parents read your diary” or than “you end up homeless”?',
      'The more cards in your lane, the narrower the gaps — focus on relative comparisons, not exact numbers.',
      'When someone else gets it wrong, look at their lane: if you have a card that covers a new gap, it may be your chance to steal.',
      'Don’t follow the laughter of the others: good indices are about long-term consequences, not just immediate embarrassment.',
    ],
    mistakes: [
      'Thinking you have to guess the exact index — getting the relative order right is enough.',
      'Forgetting to place a won card in its spot on your lane: if it breaks the order, the lane becomes invalid.',
      'Skipping the stealing round: if the active player gets it wrong, the next player has the right to try.',
      'Playing with people under 18 or sensitive to dark humour: the game is recommended for 18+.',
    ],
    variants: [
      'Shit Happens has themed editions and expansions (Too Shitty for Work, 50 Shades of Shit, etc.) with new cards — the rules stay the same.',
      'For a shorter game, agree beforehand on a lower number of cards to win (for example 5 or 7).',
    ],
    note: 'The game is recommended for ages 18+ and contains dark humour and sensitive situations.',
  },

  saboteur: {
    tagline: 'Dwarf miners or saboteurs? Build the tunnel to the gold or block everyone else.',
    description:
      'Saboteur is a game of deduction and bluffing where every player is either a miner or a saboteur. The miners try to build a continuous tunnel from the entrance to the treasure, while the saboteurs break their tools, collapse tunnels and send them towards stones. At the end of each round the roles are revealed and the winners share the gold.',
    complexityLabel: 'Easy–medium',
    categories: ['Bluffing', 'Deduction', 'Family'],
    components: [
      '44 tunnel cards (including the start card and 3 goal cards: one gold, two stones)',
      '27 action cards (broken tools, fix tools, rockfall, map)',
      '28 gold nugget cards',
      '11 role cards (7 miners and 4 saboteurs)',
      'Rulebook',
    ],
    setup: [
      'Separate the tunnel, action, gold and role cards. The number of role cards used depends on the player count: with 3 players, 1 saboteur + 3 miners; 4: 1 + 4; 5: 2 + 4; 6: 2 + 5; 7: 3 + 5; 8: 3 + 6; 9: 3 + 7; with 10 players all 11 cards are used and one is left over.',
      'Shuffle the required roles and deal one to each player; each player looks at it secretly and places it face down in front of them. The unused role cards stay hidden until the end of the round.',
      'Find the start card (with the ladder) and the 3 goal cards (gold and two stones). Shuffle the goal cards and place them face down at the opposite end of the table, with the start card face up next to them. Leave room for 7 tunnel cards between the start and the goals.',
      'Shuffle all remaining tunnel cards (40) together with the 27 action cards. Deal 6 cards to each player with 3–5 players, 5 cards with 6–7 players, and 4 cards with 8–10 players. The rest is the draw pile. Shuffle the gold cards separately and place them within reach.',
      'The youngest player starts; play continues clockwise. Play 3 rounds.',
    ],
    turns: [
      {
        title: '1. Play a card or pass',
        text: 'On your turn you must do one of the following: add a tunnel card to the maze (attached to an existing tunnel card, with all edges matching), play an action card in front of any player, or pass by discarding a card face down. Then draw one card from the draw pile.',
      },
      {
        title: '2. Build the tunnel',
        text: 'Tunnel cards can only be played if they connect continuously to the start card. You cannot play a tunnel card while you have a broken tool symbol in front of you (a pickaxe, a lantern or a cart).',
      },
      {
        title: '3. Use action cards',
        text: 'Broken tools (pickaxe, lantern, cart) are placed in front of a player and stop them from playing tunnel cards. Fix cards remove a broken tool of the same type (from yourself or anyone else). Rockfall removes one tunnel card from the maze (not the start or the goal cards). A map lets you look secretly at one of the 3 goal cards.',
      },
      {
        title: '4. End of the round',
        text: 'The round ends immediately when a player creates a continuous path from the start to a goal card: that goal card is turned over. If it is the gold, the miners win; if it is a stone, the round continues with that goal revealed. The round can also end when the draw pile is empty and nobody has playable cards left — then the saboteurs win.',
      },
    ],
    rules: [
      {
        title: 'Roles and teams',
        text: 'Miners work together to reach the gold; saboteurs try to stop them until the cards run out. Roles stay secret until the end of the round, when everyone reveals their role card.',
      },
      {
        title: 'Broken tools',
        text: 'A player can have at most one broken tool card of each type in front of them. A fix card showing two tools repairs only one of them, not both. You can only repair a broken tool if the matching broken tool is already in front of the target player.',
      },
      {
        title: 'Rockfall and map',
        text: 'A rockfall is played in front of you and removes a single tunnel card from the maze (not the start card or the goal cards); that card and the rockfall are discarded. A map is played and discarded immediately after you look at one goal card.',
      },
      {
        title: 'Sharing the gold',
        text: 'If the miners win, the player who made the connection to the gold draws a number of gold cards equal to the number of miners, keeps one secretly and passes the rest counter-clockwise to the next miner, until every miner has one card. Saboteurs get nothing. If the saboteurs win: with 1 saboteur, they receive gold cards worth a total of 4 nuggets; with 2–3 saboteurs, each receives gold worth 3 nuggets; with 4 saboteurs, each receives gold worth 2 nuggets.',
      },
    ],
    scoring: [
      'Each gold card has its nugget value printed on it; players keep their gold secret until the end of the game.',
      'If the miners reach the gold, each miner receives one gold card; if not, only the saboteurs receive gold as described above.',
      'After 3 rounds, everyone adds up the nuggets on their gold cards. The player with the most nuggets wins; in a tie, the victory is shared.',
    ],
    tips: [
      'Don’t be too obvious: a miner who builds flawlessly towards the gold, or a saboteur who always breaks the same player’s tools, gives their role away.',
      'Watch the direction of the tunnel: a tunnel card that leads nowhere can be an investment or a diversion.',
      'Map cards are useful especially for saboteurs, to know which goal to avoid, but also for miners so they don’t build for nothing.',
      'Don’t waste fixes on a single type of tool if your opponents have several broken tools in play.',
      'When you run out of cards you can only pass; plan your cards so you don’t get stuck.',
    ],
    mistakes: [
      'Playing a tunnel card while you have a broken tool in front of you — it is not allowed.',
      'Thinking a rockfall can remove the start card or a goal card: it cannot.',
      'Playing a fix card without a matching broken tool in front of the target player.',
      'Attaching a tunnel card that does not connect continuously to the start card or does not match on the edges.',
      'Forgetting that the stone goal card does not end the round: it is turned over and play continues.',
      'Not sharing the gold correctly between the miners or saboteurs at the end of the round.',
    ],
    variants: [
      'With 3–4 players there may be no saboteur at all in some rounds; if the gold is not reached then, nobody receives any gold.',
      'For a longer or shorter game, play 2 or 4 rounds instead of 3.',
      'Saboteur has the Saboteur 2 expansion (with teams, doors and new roles) and standalone games (Saboteur: The Duel, Saboteur: Cave-In).',
    ],
  },

  'saboteur-2': {
    tagline: 'The expansion that splits the miners into two teams and adds new roles, doors, bridges and traps.',
    description:
      'Saboteur 2 is the official expansion for Saboteur: the miners split into the Blue team and the Green team, and tunnels can be blocked for just one team using coloured doors. New roles appear — the Boss, the Profiteer and the Geologists — along with traps, hand swaps and crystal cards.',
    complexityLabel: 'Easy–medium',
    categories: ['Bluffing', 'Expansion', 'Deduction'],
    components: [
      '15 role cards (4 blue miners, 4 green miners, 1 Boss, 1 Profiteer, 2 Geologists, 3 Saboteurs)',
      '30 new tunnel cards (with doors, ladders, bridges, double curves, crystals)',
      '21 new action cards (Theft, Hands Off!, Swap Hands, Inspection, Swap Hats, Trapped!, Free at Last!)',
      '32 gold tokens',
      'Requires the base Saboteur game (not included)',
    ],
    setup: [
      'Set aside the role cards and gold cards from the base game — Saboteur 2 uses the 15 new role cards and the 32 gold tokens.',
      'Prepare the start card and the 3 goal cards as in the base game. Shuffle all the tunnel and action cards from the base game and the expansion together.',
      'Before each round, take the top 10 cards from the draw pile and remove them from the game without looking at them. Then deal 6 cards to each player, whatever the player count.',
      'Shuffle all 15 role cards and deal one face down to each player. The remaining cards are set aside, also face down. The youngest player starts.',
    ],
    turns: [
      {
        title: '1. Choose one of the 4 actions',
        text: 'On your turn you may: (1) place a tunnel card in the maze and then draw a card; (2) play an action card and then draw a card; (3) discard 2 cards from your hand to remove a card in front of you and then draw a card; or (4) pass by discarding 1–3 cards face down and drawing the same number.',
      },
      {
        title: '2. Build the tunnel with teams and doors',
        text: 'The new tunnel cards bring ladders, bridges, double curves and doors. A blue or green door can only be used by the team of that colour. Some cards have crystals that do not affect the path but count for Geologists.',
      },
      {
        title: '3. Use the new action cards',
        text: 'Theft lets you take 1 gold from another player at the end of the round; Hands Off! cancels a Theft; Swap Hands and Swap Hats swap cards between players; Inspection lets you look at someone’s role; Trapped! stops a player from playing tunnel cards, and Free at Last! releases them.',
      },
      {
        title: '4. End of the round and the gold',
        text: 'The round ends when a continuous tunnel reaches the gold or when nobody can play anything else. If the path to the gold is blocked by a door of the opposing team, only the matching team wins. Gold is shared according to the rules below, then a new round begins; play 3 rounds.',
      },
    ],
    rules: [
      {
        title: 'The miner teams',
        text: 'Blue miners and green miners are two separate teams. A team wins if one of its members connects to the gold without the path being blocked by a door of the opposing team’s colour, or if the other team makes the connection but the path is blocked for them by a wrong-colour door. If the connection is made by the Boss, a Geologist or the Profiteer and is not blocked by an opposing door, both teams win.',
      },
      {
        title: 'Special roles',
        text: 'The Boss wins whenever one of the teams wins, but receives 1 gold less than the other winners. The Profiteer wins with both the miners and the saboteurs, but receives 2 less. Geologists receive 1 gold for each crystal visible in the maze; if both Geologists are in play, they split the gold (rounded down).',
      },
      {
        title: 'Trapped! and Theft',
        text: 'A player with a “Trapped!” card in front of them cannot play any tunnel cards and, if the round ends, is not considered a winner and receives no gold. A player with “Theft” in front of them may take 1 gold from any player at the end of the round, after the gold has been shared; players with Theft act clockwise.',
      },
      {
        title: 'End of the game',
        text: 'Play 3 rounds. Gold won is kept after each round. At the end of the third round, the player with the most gold tokens wins; in a tie, the victory is shared.',
      },
    ],
    scoring: [
      'At the end of each round, the winners share the gold amount corresponding to their number; the Boss receives 1 gold less and the Profiteer 2 less.',
      'Geologists receive 1 gold for each crystal visible in the maze (split if both are in play).',
      'Theft allows taking 1 gold from another player at the end of the round, after distribution.',
      'After 3 rounds, the player with the most gold tokens wins.',
    ],
    tips: [
      'Don’t reveal which team you are on right away: build tunnels that help both teams until you see how the game is going.',
      'Coloured doors are a powerful weapon: one wrong-colour door can stop the whole opposing team with a single move.',
      'If you are a Geologist, keep an eye on visible crystals and try to keep them or steer them towards the main tunnel.',
      'The “Trapped!” card is deadly against a miner close to winning — save it for the right moment.',
      'Watch out for “Swap Hands” and “Swap Hats”: they can completely change your role or your plans.',
    ],
    mistakes: [
      'Trying to play Saboteur 2 without the base game: the expansion cannot be played on its own.',
      'Forgetting to remove the top 10 cards from the draw pile before each round and to deal 6 cards to everyone.',
      'Thinking all miners are on the same team: blue and green are separate teams.',
      'Forgetting that a wrong-colour door blocks only the team it does not belong to, and that Trapped! removes any chance of gold.',
      'Applying the wrong reductions for the Boss (1 gold less) and the Profiteer (2 less).',
      'Forgetting that Geologists score on visible crystals in the maze, not on the gold in the treasure.',
    ],
    variants: [
      'You can play with 2 players or up to 12 players thanks to the 15 role cards; the gold-sharing rules adapt to the number of winners.',
      'For a more dynamic game, you can agree to play only 2 rounds or to use fewer gold tokens.',
    ],
    note: 'Saboteur 2 is an expansion and requires the base Saboteur game. It includes the base game components but does not replace them: the base game’s role cards and gold cards are not used in Saboteur 2.',
  },
};

export const GAME_CONTENT_EN: Record<string, GameContentOverride> = {
  ...Object.fromEntries(NEW_SEEDS.map((seed) => [seed.slug, seed.en])),
  ...BASE_GAME_CONTENT_EN,
};
