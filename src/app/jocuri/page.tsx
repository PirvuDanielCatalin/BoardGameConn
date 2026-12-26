import type { Metadata } from 'next';
import { getLocalizedGames } from '@/data/localize';
import { getLocale } from '@/i18n/server';
import { GamesCatalog } from '@/components/games/games-catalog';

export const metadata: Metadata = {
  title: 'Jocuri / Games',
};

export default async function GamesPage() {
  const locale = await getLocale();
  const games = getLocalizedGames(locale);
  return <GamesCatalog games={games} />;
}
