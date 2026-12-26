import type { ArtKey, GameComplexity, GamePalette } from './games';

export type SeedTurn = { title: string; text: string };

export interface SeedLocalizedContent {
  name: string;
  aliases?: string[];
  tagline: string;
  description: string;
  complexityLabel: string;
  categories: string[];
  components: string[];
  setup: string[];
  turns: SeedTurn[];
  rules: SeedTurn[];
  scoring: string[];
  tips: string[];
  mistakes: string[];
  variants: string[];
  note?: string;
}

export interface NewGameSeed {
  slug: string;
  players: { min: number; max: number };
  playTime: { min: number; max: number };
  age: number;
  year?: number;
  designer: string;
  publisher: string;
  complexity: GameComplexity;
  artKey: ArtKey;
  palette: GamePalette;
  youtube: { id: string; title: string; channel: string };
  ro: SeedLocalizedContent;
  en: SeedLocalizedContent;
}
