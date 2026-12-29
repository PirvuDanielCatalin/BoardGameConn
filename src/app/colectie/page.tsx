import type { Metadata } from 'next';
import { formatTemplate, getDictionary } from '@/i18n';
import { DEFAULT_LOCALE } from '@/i18n/config';
import { CollectionPageClient } from '@/components/games/collection-page-client';

function metadataForDefaultLocale(): Metadata {
  const dictionary = getDictionary(DEFAULT_LOCALE);
  return {
    title: formatTemplate(dictionary['collection.title']),
    description: formatTemplate(dictionary['collection.subtitle']),
  };
}

export const metadata: Metadata = metadataForDefaultLocale();

export default function CollectionPage() {
  return <CollectionPageClient />;
}
