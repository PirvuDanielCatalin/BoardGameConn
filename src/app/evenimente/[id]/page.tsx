import type { Metadata } from 'next';
import { getEventRecord } from '@/lib/db';
import { EventDetailView } from '@/components/events/event-detail-view';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ created?: string | string[] }>;
}

export async function generateMetadata({ params }: Pick<PageProps, 'params'>): Promise<Metadata> {
  const { id } = await params;
  try {
    const event = getEventRecord(id);
    if (!event) return { title: 'Eveniment' };
    return {
      title: event.title,
      description: event.description || undefined,
    };
  } catch {
    return { title: 'Eveniment' };
  }
}

export default async function EventDetailPage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const query = await searchParams;
  const created = query.created === '1' || (Array.isArray(query.created) && query.created.includes('1'));
  return <EventDetailView id={id} initialCreated={created} />;
}
