'use client';

import { useEffect, useState } from 'react';
import { useT } from '@/i18n/client';
import { EventDetailView } from './event-detail-view';

export function EventDetailShell() {
  const t = useT();
  const [parsed, setParsed] = useState<{ id: string; created: boolean } | null>(null);

  useEffect(() => {
    const match = /^\/evenimente\/([^/]+)\/?$/.exec(window.location.pathname);
    if (!match) {
      setParsed({ id: '', created: false });
      return;
    }
    let id = match[1];
    try {
      id = decodeURIComponent(id);
    } catch {
      // keep the raw segment
    }
    const params = new URLSearchParams(window.location.search);
    setParsed({ id, created: params.get('created') === '1' });
  }, []);

  if (parsed === null) {
    return (
      <div className="container-page py-16 text-center text-sm font-bold text-muted" aria-live="polite">
        {t('eventDetail.loading')}
      </div>
    );
  }

  if (!parsed.id || parsed.id === 'nou') {
    return (
      <div className="container-page py-16 text-center text-sm font-bold text-muted" aria-live="polite">
        {t('common.loading')}
      </div>
    );
  }

  return <EventDetailView id={parsed.id} initialCreated={parsed.created} />;
}
