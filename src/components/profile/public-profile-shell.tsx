'use client';

import { useEffect, useState } from 'react';
import { useT } from '@/i18n/client';
import { PublicProfileView } from './public-profile-view';

export function PublicProfileShell() {
  const t = useT();
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    const path = window.location.pathname;
    let raw: string | null = null;
    if (path.startsWith('/@')) {
      raw = path.slice(2);
    } else {
      const match = /^\/profil\/([^/]+)\/?$/.exec(path);
      raw = match ? match[1] : null;
    }
    if (!raw) {
      setUsername('');
      return;
    }
    try {
      setUsername(decodeURIComponent(raw));
    } catch {
      setUsername(raw);
    }
  }, []);

  if (username === null) {
    return (
      <div className="container-page py-16 text-center text-sm font-bold text-muted" aria-live="polite">
        {t('common.loading')}
      </div>
    );
  }
  if (!username) return <PublicProfileView username="" />;
  return <PublicProfileView username={username} />;
}
