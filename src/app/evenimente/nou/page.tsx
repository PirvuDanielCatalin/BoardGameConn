import type { Metadata } from 'next';
import { formatTemplate, getDictionary } from '@/i18n';
import { getLocale } from '@/i18n/server';
import { getLocalizedGames } from '@/data/localize';
import { EventForm } from '@/components/events/event-form';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dictionary = getDictionary(locale);
  return {
    title: formatTemplate(dictionary['eventNew.title']),
    description: formatTemplate(dictionary['eventNew.subtitle']),
  };
}

export default async function NewEventPage() {
  const locale = await getLocale();
  const games = getLocalizedGames(locale);
  return <EventForm games={games} />;
}
