import type { Game } from './games';
import type { NewGameSeed } from './game-seed';
import { BASE_A_SEEDS } from './seeds/base-a';
import { BASE_B_SEEDS } from './seeds/base-b';
import { BASE_C_SEEDS } from './seeds/base-c';
import { BASE_D_SEEDS } from './seeds/base-d';
import { EXP_A_SEEDS } from './seeds/exp-a';
import { EXP_B_SEEDS } from './seeds/exp-b';
import { EXP_C_SEEDS } from './seeds/exp-c';
import { EXP_D1_SEEDS } from './seeds/exp-d1';
import { EXP_D2_SEEDS } from './seeds/exp-d2';
import { DIXIT_SEEDS } from './seeds/dixit';
import { UNO_SEEDS } from './seeds/uno';
import { ALIAS_SEEDS } from './seeds/alias';
import { CATAN_SEEDS } from './seeds/catan';
import { ARK_NOVA_SEEDS } from './seeds/ark-nova';
import { CANVAS_SEEDS } from './seeds/canvas';
import { HANABI_SEEDS } from './seeds/hanabi';
import { POTION_EXPLOSION_SEEDS } from './seeds/potion-explosion';
import { BANG_SEEDS } from './seeds/bang';
import { CASCADIA_SEEDS } from './seeds/cascadia';
import { MUNCHKIN_SEEDS } from './seeds/munchkin';
import { EVERDELL_SEEDS } from './seeds/everdell';
import { SUSHI_GO_SEEDS } from './seeds/sushi-go';
import { THE_CREW_SEEDS } from './seeds/the-crew';
import { SEQUENCE_SEEDS } from './seeds/sequence';
import { LIGRETTO_SEEDS } from './seeds/ligretto';
import { ESCAPE_ROOM_SEEDS } from './seeds/escape-room';
import { DUEL_SEEDS } from './seeds/duel';
import { ISTANBUL_SEEDS } from './seeds/istanbul';
import { CLASSICS_SEEDS } from './seeds/classics';

/** The expansions and games added later to the initial catalog of 14 games. */
export const NEW_SEEDS: NewGameSeed[] = [
  ...BASE_A_SEEDS,
  ...BASE_B_SEEDS,
  ...BASE_C_SEEDS,
  ...BASE_D_SEEDS,
  ...EXP_A_SEEDS,
  ...EXP_B_SEEDS,
  ...EXP_C_SEEDS,
  ...EXP_D1_SEEDS,
  ...EXP_D2_SEEDS,
  ...DIXIT_SEEDS,
  ...UNO_SEEDS,
  ...ALIAS_SEEDS,
  ...CATAN_SEEDS,
  ...ARK_NOVA_SEEDS,
  ...CANVAS_SEEDS,
  ...HANABI_SEEDS,
  ...POTION_EXPLOSION_SEEDS,
  ...BANG_SEEDS,
  ...CASCADIA_SEEDS,
  ...MUNCHKIN_SEEDS,
  ...EVERDELL_SEEDS,
  ...SUSHI_GO_SEEDS,
  ...THE_CREW_SEEDS,
  ...SEQUENCE_SEEDS,
  ...LIGRETTO_SEEDS,
  ...ESCAPE_ROOM_SEEDS,
  ...DUEL_SEEDS,
  ...ISTANBUL_SEEDS,
  ...CLASSICS_SEEDS,
];

export function seedToGame(seed: NewGameSeed): Game {
  const { ro, en: _en, ...meta } = seed;
  return { ...meta, ...ro };
}
