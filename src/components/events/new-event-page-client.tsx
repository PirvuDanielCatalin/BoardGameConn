'use client';

import { useMemo } from 'react';
import { getLocalizedGames } from '@/data/localize';
import { useI18n } from '@/i18n/client';
import { EventForm } from './event-form';

export function NewEventPageClient() {
  const { locale } = useI18n();
  const games = useMemo(() => getLocalizedGames(locale), [locale]);
  return <EventForm games={games} />;
}
