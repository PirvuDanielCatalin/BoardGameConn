import type { Metadata } from 'next';
import { formatTemplate, getDictionary } from '@/i18n';
import { DEFAULT_LOCALE } from '@/i18n/config';
import { OfflineContent } from '@/components/pwa/offline-content';

function metadataForDefaultLocale(): Metadata {
  const dictionary = getDictionary(DEFAULT_LOCALE);
  return {
    title: formatTemplate(dictionary['offline.title']),
    description: formatTemplate(dictionary['offline.text']),
  };
}

export const metadata: Metadata = metadataForDefaultLocale();

export default function OfflinePage() {
  return <OfflineContent />;
}
