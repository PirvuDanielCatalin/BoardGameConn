import type { Metadata } from 'next';
import { EventDetailShell } from '@/components/events/event-detail-shell';

interface PageProps {
  params: Promise<{ id: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ id: '_shell' }];
}

export const metadata: Metadata = {
  title: 'Eveniment',
};

export default async function EventDetailPage(_props: PageProps) {
  return <EventDetailShell />;
}
