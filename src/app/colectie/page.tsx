import type { Metadata } from 'next';
import { getLocalizedGames } from '@/data/localize';
import { getLocale } from '@/i18n/server';
import { getDictionary, formatTemplate } from '@/i18n';
import { CollectionView } from '@/components/games/collection-view';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dictionary = getDictionary(locale);
  return {
    title: formatTemplate(dictionary['collection.title']),
    description: formatTemplate(dictionary['collection.subtitle']),
  };
}

export default async function CollectionPage() {
  const locale = await getLocale();
  const games = getLocalizedGames(locale);
  return <CollectionView games={games} />;
}
