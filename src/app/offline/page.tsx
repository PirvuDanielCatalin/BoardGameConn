import type { Metadata } from 'next';
import { formatTemplate, getDictionary } from '@/i18n';
import { getLocale } from '@/i18n/server';
import { OfflineContent } from '@/components/pwa/offline-content';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dictionary = getDictionary(locale);
  return {
    title: formatTemplate(dictionary['offline.title']),
    description: formatTemplate(dictionary['offline.text']),
  };
}

export default function OfflinePage() {
  return <OfflineContent />;
}
