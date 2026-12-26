'use client';

import { Download, Share, Smartphone, X } from 'lucide-react';
import { useI18n } from '@/i18n/client';
import { usePwa } from '@/components/providers/pwa';

/** Card de instalare PWA (prompt nativ sau instrucțiuni iOS / Android). */
export function InstallCard() {
  const { t } = useI18n();
  const { cardVisible, promptInstall, dismissInstall, canInstall, isIos } = usePwa();
  if (!cardVisible) return null;

  return (
    <aside
      className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-[75] mx-auto max-w-md sm:inset-x-auto sm:right-[calc(1.25rem+env(safe-area-inset-right))] sm:bottom-[calc(1.25rem+env(safe-area-inset-bottom))]"
      aria-label={t('pwa.installTitle')}
    >
      <div className="neo-card relative border-[3px] bg-cream p-4 pr-10 shadow-hard sm:p-5 sm:pr-11">
        <button
          type="button"
          onClick={dismissInstall}
          aria-label={t('common.close')}
          className="absolute right-3 top-3 rounded-lg border-2 border-ink bg-paper p-1 text-ink transition hover:bg-mustard focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-forest text-paper shadow-hard-sm">
            <Smartphone className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 className="font-display text-lg font-extrabold leading-tight text-ink">{t('pwa.installTitle')}</h2>
            <p className="mt-1 text-sm leading-snug text-muted">{t('pwa.installText')}</p>
            {!canInstall && isIos ? (
              <div className="mt-2 space-y-1.5 rounded-lg border-2 border-ink/15 bg-paper px-2.5 py-2 text-xs font-semibold leading-snug text-ink">
                <p className="flex items-start gap-1.5">
                  <Share className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terra" aria-hidden="true" />
                  <span>{t('pwa.iosHint')}</span>
                </p>
                <p className="pl-5 text-[11px] font-medium leading-snug text-muted">{t('pwa.iosSafariHint')}</p>
              </div>
            ) : null}
            {!canInstall && !isIos ? (
              <p className="mt-2 rounded-lg border-2 border-ink/15 bg-paper px-2.5 py-2 text-xs font-semibold leading-snug text-ink">
                {t('pwa.genericHint')}
              </p>
            ) : null}
            <div className="mt-3 flex flex-wrap gap-2">
              {canInstall ? (
                <button type="button" onClick={() => void promptInstall()} className="neo-btn neo-btn-primary px-3.5 py-2 text-sm">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {t('pwa.installButton')}
                </button>
              ) : null}
              <button type="button" onClick={dismissInstall} className="neo-btn neo-btn-secondary px-3.5 py-2 text-sm">
                {t('pwa.installDismiss')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
