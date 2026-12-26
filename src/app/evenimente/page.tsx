import type { Metadata } from 'next';
import { formatTemplate, getDictionary } from '@/i18n';
import { getLocale } from '@/i18n/server';
import { listPublicEvents } from '@/lib/db';
import { EventsExplorer } from '@/components/events/events-explorer';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dictionary = getDictionary(locale);
  return {
    title: formatTemplate(dictionary['events.title']),
    description: formatTemplate(dictionary['events.subtitle']),
  };
}

export default async function EventsPage() {
  await getLocale();
  const events = listPublicEvents(new Date());
  return <EventsExplorer initialPublicEvents={events} />;
}
