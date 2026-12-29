import type { Metadata } from 'next';
import { formatTemplate, getDictionary } from '@/i18n';
import { DEFAULT_LOCALE } from '@/i18n/config';
import { EventsExplorer } from '@/components/events/events-explorer';

function metadataForDefaultLocale(): Metadata {
  const dictionary = getDictionary(DEFAULT_LOCALE);
  return {
    title: formatTemplate(dictionary['events.title']),
    description: formatTemplate(dictionary['events.subtitle']),
  };
}

export const metadata: Metadata = metadataForDefaultLocale();

export default function EventsPage() {
  return <EventsExplorer />;
}
