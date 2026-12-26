'use client';

import { useEffect, useState } from 'react';
import { FlaskConical, X } from 'lucide-react';
import { useI18n } from '@/i18n/client';
import { useAppAuth } from '@/components/providers/auth';
import { DEMO_BANNER_STORAGE, readFlag, writeFlag } from '@/lib/client-storage';

/** Banner afișat doar în modul demo (Clerk neconfigurat), cu posibilitatea de a-l ascunde. */
export function DemoBanner() {
  const { t } = useI18n();
  const { clerkEnabled, isLoaded } = useAppAuth();
  const [ready, setReady] = useState(false);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    setHidden(readFlag(DEMO_BANNER_STORAGE));
    setReady(true);
  }, []);

  if (clerkEnabled || !isLoaded || !ready || hidden) return null;

  const hide = () => {
    writeFlag(DEMO_BANNER_STORAGE, true);
    setHidden(true);
  };

  return (
    <div className="border-b-2 border-ink bg-mustard/90">
      <div className="container-page flex items-center gap-3 py-2 text-sm">
        <FlaskConical className="h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
        <p className="flex-1 font-semibold leading-snug text-ink">{t('demoBanner.text')}</p>
        <button
          type="button"
          onClick={hide}
          aria-label={t('demoBanner.dismiss')}
          className="rounded-lg border-2 border-ink bg-paper p-1 text-ink transition hover:bg-cream"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
