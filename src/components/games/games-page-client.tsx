'use client';

import { useMemo } from 'react';
import { getLocalizedGames } from '@/data/localize';
import { useI18n } from '@/i18n/client';
import { GamesCatalog } from './games-catalog';

export function GamesPageClient() {
  const { locale } = useI18n();
  const games = useMemo(() => getLocalizedGames(locale), [locale]);
  return <GamesCatalog games={games} />;
}
