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

/** Extensiile și jocurile adăugate ulterior catalogului inițial de 14 jocuri. */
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
];

export function seedToGame(seed: NewGameSeed): Game {
  const { ro, en: _en, ...meta } = seed;
  return { ...meta, ...ro };
}
