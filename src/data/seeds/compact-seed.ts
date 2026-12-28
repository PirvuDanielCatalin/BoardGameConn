import type { NewGameSeed, SeedLocalizedContent, SeedTurn } from '../game-seed';
import type { ArtKey, GameComplexity, GamePalette } from '../games';

export type SeedKind = 'base' | 'expansion' | 'edition' | 'spin-off' | 'promo';

export interface SeedBrief {
  slug: string;
  name: string;
  aliases?: string[];
  kind?: SeedKind;
  /** Numele jocului de bază necesar pentru extensii. */
  requires?: string;
  players?: { min: number; max: number };
  playTime?: { min: number; max: number };
  age?: number;
  year?: number;
  designer?: string;
  publisher?: string;
  complexity?: GameComplexity;
  categoriesRo?: string[];
  categoriesEn?: string[];
  taglineRo: string;
  taglineEn: string;
  descriptionRo: string;
  descriptionEn: string;
  ruleRo?: string;
  ruleEn?: string;
  componentsRo?: string[];
  componentsEn?: string[];
  setupRo?: string[];
  setupEn?: string[];
  flowRo?: string[];
  flowEn?: string[];
  scoringRo?: string;
  scoringEn?: string;
  tipsRo?: string[];
  tipsEn?: string[];
  mistakesRo?: string[];
  mistakesEn?: string[];
  variantsRo?: string[];
  variantsEn?: string[];
  noteRo?: string;
  noteEn?: string;
  youtubeId?: string;
  youtubeTitle?: string;
  youtubeChannel?: string;
}

export interface FamilyConfig {
  artKey: ArtKey;
  palette: GamePalette;
  youtube: { id: string; title: string; channel: string };
  defaultPlayers: { min: number; max: number };
  defaultPlayTime: { min: number; max: number };
  defaultAge: number;
  defaultYear?: number;
  designer: string;
  publisher: string;
  complexity: GameComplexity;
  categoriesRo: string[];
  categoriesEn: string[];
  descriptionRo: string;
  descriptionEn: string;
  ruleRo: string;
  ruleEn: string;
  componentsRo: string[];
  componentsEn: string[];
  flowRo: string[];
  flowEn: string[];
  scoringRo: string;
  scoringEn: string;
  tipsRo: string[];
  tipsEn: string[];
  mistakesRo: string[];
  mistakesEn: string[];
  variantsRo: string[];
  variantsEn: string[];
  expansionNoteRo: string;
  expansionNoteEn: string;
}

function complexityLabel(complexity: GameComplexity, locale: 'ro' | 'en'): string {
  if (locale === 'en') {
    if (complexity <= 2) return 'Easy';
    if (complexity === 3) return 'Medium';
    return 'Heavy';
  }
  if (complexity <= 2) return 'Ușor';
  if (complexity === 3) return 'Mediu';
  return 'Greu';
}

function localizedTurns(flow: string[], locale: 'ro' | 'en'): SeedTurn[] {
  const labels =
    locale === 'ro'
      ? ['Primul pas', 'Pasul următor', 'Finalul rundei', 'Detaliu important']
      : ['First step', 'Next step', 'End of round', 'Important detail'];
  return flow.map((text, index) => ({
    title: labels[index] ?? (locale === 'ro' ? `Pasul ${index + 1}` : `Step ${index + 1}`),
    text,
  }));
}

function unique(values: string[]): string[] {
  return [...new Set(values)];
}

function buildLocalized(
  config: FamilyConfig,
  brief: SeedBrief,
  locale: 'ro' | 'en',
): SeedLocalizedContent {
  const en = locale === 'en';
  const kind = brief.kind ?? (brief.requires ? 'expansion' : 'base');
  const name = brief.name;
  const complexity = brief.complexity ?? config.complexity;
  const tagline = en ? brief.taglineEn : brief.taglineRo;
  const intro = en ? config.descriptionEn : config.descriptionRo;
  const summary = en ? brief.descriptionEn : brief.descriptionRo;
  const familyRule = en ? config.ruleEn : config.ruleRo;
  const specificRule = (en ? brief.ruleEn : brief.ruleRo) ?? familyRule;
  const defaultFlow = en ? config.flowEn : config.flowRo;
  const flow = unique([specificRule, ...((en ? brief.flowEn : brief.flowRo) ?? defaultFlow)]);
  const scoring = (en ? brief.scoringEn : brief.scoringRo) ?? (en ? config.scoringEn : config.scoringRo);

  const kindCategoryRo: Record<SeedKind, string> = {
    base: 'Joc de bază',
    expansion: 'Extensie',
    edition: 'Ediție',
    'spin-off': 'Joc autonom',
    promo: 'Supliment',
  };
  const kindCategoryEn: Record<SeedKind, string> = {
    base: 'Base Game',
    expansion: 'Expansion',
    edition: 'Edition',
    'spin-off': 'Standalone Game',
    promo: 'Promo',
  };
  const baseCategories = en ? config.categoriesEn : config.categoriesRo;
  const extraCategories = (en ? brief.categoriesEn : brief.categoriesRo) ?? [];
  const categories = unique([
    ...baseCategories,
    ...extraCategories,
    en ? kindCategoryEn[kind] : kindCategoryRo[kind],
  ]);

  const defaultComponents = en ? config.componentsEn : config.componentsRo;
  const suppliedComponents = (en ? brief.componentsEn : brief.componentsRo) ?? [];
  const components = unique([
    ...suppliedComponents,
    ...(suppliedComponents.length >= 2
      ? []
      : defaultComponents.map((component) =>
          component.includes('{name}') ? component.replaceAll('{name}', name) : `${name}: ${component}`,
        )),
  ]);

  const setup = (en ? brief.setupEn : brief.setupRo) ?? (en
    ? kind === 'expansion'
      ? [
          `Set up ${brief.requires ?? 'the base game'} using its rulebook.`,
          `Mix the new components from ${name} into the matching decks, boards or supply, following the expansion sheet.`,
          'Keep the expansion reference sheet visible so every player knows which module is active.',
        ]
      : [
          `Place ${name} on the table and separate the components by type.`,
          'Shuffle the decks or mix the tiles, then deal initial resources according to the player count.',
          'Agree on the first player and keep the reference sheet within reach of all players.',
        ]
    : kind === 'expansion'
      ? [
          `Pregătește ${brief.requires ?? 'jocul de bază'} conform regulamentului acestuia.`,
          `Adaugă componentele din ${name} în teancurile, tabla sau rezerva potrivită, respectând fișa extensiei.`,
          'Ține fișa extensiei la vedere pentru ca toți jucătorii să știe ce module sunt active.',
        ]
      : [
          `Așază ${name} pe masă și separă componentele pe categorii.`,
          'Amestecă teancurile sau amestecă țiglele, apoi împarte resursele inițiale în funcție de numărul de jucători.',
          'Stabilește primul jucător și pune fișa de referință la îndemâna tuturor.',
        ]);

  const rules: SeedTurn[] = [
    {
      title: en ? 'Goal of the game' : 'Scopul jocului',
      text: en ? summary : summary,
    },
    {
      title: en ? 'How a round works' : 'Cum se desfășoară o rundă',
      text: flow.join(' '),
    },
    {
      title: en ? 'Scoring and ending' : 'Punctare și final',
      text: scoring,
    },
  ];

  let note: string | undefined;
  if (brief.noteRo || brief.noteEn) {
    note = en ? brief.noteEn ?? brief.noteRo : brief.noteRo ?? brief.noteEn;
  } else if (brief.requires || kind === 'expansion') {
    note = en ? config.expansionNoteEn : config.expansionNoteRo;
    if (brief.requires) {
      note = note.replaceAll('{base}', brief.requires);
    }
  }

  return {
    name,
    aliases: brief.aliases,
    tagline,
    description: `${summary} ${intro}`,
    complexityLabel: complexityLabel(complexity, locale),
    categories,
    components,
    setup,
    turns: localizedTurns(flow, locale),
    rules,
    scoring: [scoring],
    tips: (en ? brief.tipsEn : brief.tipsRo) ?? (en ? config.tipsEn : config.tipsRo),
    mistakes: (en ? brief.mistakesEn : brief.mistakesRo) ?? (en ? config.mistakesEn : config.mistakesRo),
    variants: (en ? brief.variantsEn : brief.variantsRo) ?? (en ? config.variantsEn : config.variantsRo),
    note,
  };
}

export function buildFamilySeeds(config: FamilyConfig, briefs: SeedBrief[]): NewGameSeed[] {
  return briefs.map((brief) => {
    const complexity = brief.complexity ?? config.complexity;
    const seed: NewGameSeed = {
      slug: brief.slug,
      players: brief.players ?? config.defaultPlayers,
      playTime: brief.playTime ?? config.defaultPlayTime,
      age: brief.age ?? config.defaultAge,
      designer: brief.designer ?? config.designer,
      publisher: brief.publisher ?? config.publisher,
      complexity,
      artKey: config.artKey,
      palette: config.palette,
      youtube: {
        id: brief.youtubeId ?? config.youtube.id,
        title: brief.youtubeTitle ?? config.youtube.title,
        channel: brief.youtubeChannel ?? config.youtube.channel,
      },
      ro: buildLocalized(config, brief, 'ro'),
      en: buildLocalized(config, brief, 'en'),
    };
    if (brief.year !== undefined) seed.year = brief.year;
    return seed;
  });
}
