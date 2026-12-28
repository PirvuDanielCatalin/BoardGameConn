'use client';

import { WifiOff } from 'lucide-react';
import { useI18n } from '@/i18n/client';
import { usePwa } from '@/components/providers/pwa';

/** Discreet banner when the device loses its connection. */
export function OfflineBanner() {
  const { t } = useI18n();
  const { isOnline } = usePwa();
  if (isOnline) return null;
  return (
    <div
      role="status"
      className="sticky top-0 z-[70] flex items-center justify-center gap-2 border-b-[3px] border-ink bg-mustard px-4 py-2 text-center text-sm font-bold text-ink"
    >
      <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{t('pwa.offlineBanner')}</span>
    </div>
  );
}
