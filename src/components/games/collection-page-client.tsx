'use client';

import { useMemo } from 'react';
import { getLocalizedGames } from '@/data/localize';
import { useI18n } from '@/i18n/client';
import { CollectionView } from './collection-view';

export function CollectionPageClient() {
  const { locale } = useI18n();
  const games = useMemo(() => getLocalizedGames(locale), [locale]);
  return <CollectionView games={games} />;
}
