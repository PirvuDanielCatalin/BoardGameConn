import type { Metadata } from 'next';
import { formatTemplate, getDictionary } from '@/i18n';
import { DEFAULT_LOCALE } from '@/i18n/config';
import { NewEventPageClient } from '@/components/events/new-event-page-client';

function metadataForDefaultLocale(): Metadata {
  const dictionary = getDictionary(DEFAULT_LOCALE);
  return {
    title: formatTemplate(dictionary['eventNew.title']),
    description: formatTemplate(dictionary['eventNew.subtitle']),
  };
}

export const metadata: Metadata = metadataForDefaultLocale();

export default function NewEventPage() {
  return <NewEventPageClient />;
}
