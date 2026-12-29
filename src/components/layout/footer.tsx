'use client';

import Link from 'next/link';
import { CalendarDays, CheckCircle2, CircleDashed, Languages, Mail, MessageSquare, ShieldCheck } from 'lucide-react';
import { useI18n } from '@/i18n/client';
import { useFeatures } from '@/components/providers/features';
import { Logo } from './logo';

export function Footer() {
  const { t } = useI18n();
  const features = useFeatures();
  const statusLabel = (ok: boolean, demo = false): string => {
    if (ok) return t('footer.statusReady');
    return demo ? t('footer.statusDemo') : t('footer.statusMissing');
  };
  const year = new Date().getFullYear();

  const integrations: { label: string; ok: boolean; demo?: boolean; icon: typeof CalendarDays }[] = [
    { label: t('footer.integrationClerk'), ok: features.clerk, demo: !features.clerk, icon: ShieldCheck },
    { label: t('footer.integrationCalendar'), ok: features.calcom, icon: CalendarDays },
    { label: t('footer.integrationEmail'), ok: features.email, icon: Mail },
    { label: t('footer.integrationWhatsapp'), ok: features.whatsapp, icon: MessageSquare },
  ];

  return (
    <footer className="mt-20 border-t-[3px] border-ink bg-ink text-paper">
      <div className="container-page grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.9fr_0.9fr_1.3fr_1fr]">
        <div>
          <div className="inline-flex rounded-xl bg-paper px-3 py-2 text-ink">
            <Logo />
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/80">{t('footer.blurb')}</p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-paper/30 px-3 py-1 text-xs font-bold text-mustard">
            <Languages className="h-3.5 w-3.5" aria-hidden="true" />
            {t('footer.languageNote')}
          </p>
        </div>

        <div>
          <h2 className="font-display text-sm font-extrabold uppercase tracking-[0.14em] text-mustard">{t('footer.exploreTitle')}</h2>
          <ul className="mt-4 space-y-2.5 text-sm font-semibold">
            <li><Link className="text-paper/85 transition hover:text-mustard" href="/jocuri">{t('nav.games')}</Link></li>
            <li><Link className="text-paper/85 transition hover:text-mustard" href="/colectie">{t('nav.collection')}</Link></li>
            <li><Link className="text-paper/85 transition hover:text-mustard" href="/evenimente">{t('nav.events')}</Link></li>
            <li><Link className="text-paper/85 transition hover:text-mustard" href="/offline">{t('footer.offlinePage')}</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-extrabold uppercase tracking-[0.14em] text-mustard">{t('footer.planTitle')}</h2>
          <ul className="mt-4 space-y-2.5 text-sm font-semibold">
            <li><Link className="text-paper/85 transition hover:text-mustard" href="/evenimente/nou">{t('nav.newEvent')}</Link></li>
            <li><Link className="text-paper/85 transition hover:text-mustard" href="/evenimente">{t('home.eventCtaSecondary')}</Link></li>
            <li><Link className="text-paper/85 transition hover:text-mustard" href="/colectie">{t('home.collectionCta')}</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-extrabold uppercase tracking-[0.14em] text-mustard">{t('footer.integrationsTitle')}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {integrations.map(({ label, ok, demo, icon: Icon }) => (
              <li key={label} className="flex items-center justify-between gap-2 rounded-lg border border-paper/15 bg-paper/[0.06] px-3 py-2">
                <span className="inline-flex items-center gap-2 font-semibold text-paper/90">
                  <Icon className="h-4 w-4 shrink-0 text-mustard" aria-hidden="true" />
                  {label}
                </span>
                <span
                  className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
                    ok ? 'bg-forest-light text-paper' : demo ? 'bg-mustard text-ink' : 'bg-paper/10 text-paper/60'
                  }`}
                >
                  {ok ? <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> : <CircleDashed className="h-3 w-3" aria-hidden="true" />}
                  {statusLabel(ok, demo)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-extrabold uppercase tracking-[0.14em] text-mustard">{t('footer.legalTitle')}</h2>
          <ul className="mt-4 space-y-2.5 text-sm font-semibold">
            <li><Link className="text-paper/85 transition hover:text-mustard" href="/legal/privacy">{t('footer.legalPrivacy')}</Link></li>
            <li><Link className="text-paper/85 transition hover:text-mustard" href="/legal/gdpr">{t('footer.legalGdpr')}</Link></li>
            <li><Link className="text-paper/85 transition hover:text-mustard" href="/legal/terms">{t('footer.legalTerms')}</Link></li>
            <li><Link className="text-paper/85 transition hover:text-mustard" href="/legal/cookies">{t('footer.legalCookies')}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/15">
        <div className="container-page flex flex-col gap-2 pt-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] text-xs text-paper/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} BoardGameConn · {t('footer.rights')}</p>
          <Link href="/offline" className="font-semibold text-paper/75 underline-offset-4 hover:text-mustard hover:underline">
            {t('footer.install')}
          </Link>
        </div>
      </div>
    </footer>
  );
}
