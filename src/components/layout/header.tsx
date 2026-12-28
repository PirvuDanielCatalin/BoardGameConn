'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { UserButton } from '@clerk/nextjs';
import {
  CalendarPlus,
  Download,
  Library,
  LogIn,
  Menu,
  UserRound,
  X,
} from 'lucide-react';
import { useI18n } from '@/i18n/client';
import type { DictionaryKey } from '@/i18n';
import { useAppAuth } from '@/components/providers/auth';
import { usePwa } from '@/components/providers/pwa';
import { Logo } from './logo';
import { LanguageSwitcher } from './language-switcher';

const NAV_ITEMS: { href: string; key: DictionaryKey }[] = [
  { href: '/', key: 'nav.home' },
  { href: '/jocuri', key: 'nav.games' },
  { href: '/colectie', key: 'nav.collection' },
  { href: '/evenimente', key: 'nav.events' },
];

function isActive(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const { t } = useI18n();
  const pathname = usePathname() || '/';
  const auth = useAppAuth();
  const { isInstalled, openInstall } = usePwa();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const initials = auth.user?.name
    ? auth.user.name
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('')
    : '';

  const authControl = auth.isLoaded ? (
    auth.clerkEnabled && auth.isSignedIn ? (
      <div className="flex items-center gap-2">
        {auth.user?.username ? (
          <Link
            href={`/profil/${encodeURIComponent(auth.user.username)}`}
            title={t('header.publicProfile')}
            aria-label={t('header.publicProfile')}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-paper text-ink transition hover:bg-mustard"
          >
            <UserRound className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : (
          <button
            type="button"
            onClick={auth.openProfile}
            title={t('header.publicProfileMissing')}
            aria-label={t('header.publicProfileMissing')}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-paper text-ink transition hover:bg-mustard"
          >
            <UserRound className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
        <UserButton />
      </div>
    ) : auth.isSignedIn ? (
      <button
        type="button"
        onClick={auth.openProfile}
        title={t('header.profile')}
        aria-label={t('demoAuth.profileButtonAria')}
        className="inline-flex max-w-[11rem] items-center gap-2 rounded-xl border-2 border-ink bg-paper px-2.5 py-1.5 text-sm font-bold text-ink shadow-hard-sm transition hover:bg-mustard/60"
      >
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-teal text-[10px] font-extrabold text-paper">
          {initials || <UserRound className="h-3.5 w-3.5" aria-hidden="true" />}
        </span>
        <span className="truncate">{auth.user?.name}</span>
      </button>
    ) : (
      <button type="button" onClick={auth.openSignIn} className="neo-btn neo-btn-secondary px-3.5 py-2 text-sm">
        <LogIn className="h-4 w-4" aria-hidden="true" />
        {t('header.signIn')}
      </button>
    )
  ) : null;

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-ink bg-paper/95 pt-[env(safe-area-inset-top)] backdrop-blur-sm">
      <div className="container-page flex h-16 items-center gap-3 lg:h-[72px] lg:gap-5">
        <Logo />

        <nav aria-label={t('nav.menu')} className="ml-3 hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`rounded-xl border-2 px-3.5 py-1.5 text-sm font-bold transition ${
                  active
                    ? 'border-ink bg-forest text-paper shadow-hard-sm'
                    : 'border-transparent text-ink hover:border-ink hover:bg-cream'
                }`}
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-2.5">
          <LanguageSwitcher className="hidden sm:inline-flex" />
          {!isInstalled ? (
            <button
              type="button"
              onClick={openInstall}
              title={t('header.install')}
              aria-label={t('header.install')}
              className="hidden h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-paper text-ink transition hover:bg-mustard sm:inline-flex"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
          <div className="hidden lg:block">{authControl}</div>
          <Link href="/evenimente/nou" className="neo-btn neo-btn-primary hidden px-4 py-2 text-sm md:inline-flex">
            <CalendarPlus className="h-4 w-4" aria-hidden="true" />
            <span className="hidden xl:inline">{t('nav.newEvent')}</span>
            <span className="xl:hidden">{t('events.create')}</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-cream text-ink shadow-hard-sm lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div id="mobile-nav" className="border-t-2 border-ink bg-cream lg:hidden">
          <div className="container-page space-y-4 py-4">
            <nav aria-label={t('nav.menu')} className="grid gap-2">
              {NAV_ITEMS.map((item) => {
                const active = isActive(pathname, item.href);
                const Icon = item.href === '/colectie' ? Library : undefined;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center gap-2 rounded-xl border-2 px-3.5 py-2.5 text-base font-bold transition ${
                      active
                        ? 'border-ink bg-forest text-paper shadow-hard-sm'
                        : 'border-ink/15 bg-paper text-ink hover:border-ink'
                    }`}
                  >
                    {Icon ? <Icon className="h-4 w-4" aria-hidden="true" /> : null}
                    {t(item.key)}
                  </Link>
                );
              })}
            </nav>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <LanguageSwitcher />
              {!isInstalled ? (
                <button type="button" onClick={openInstall} className="neo-btn neo-btn-secondary px-3.5 py-2 text-sm">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {t('header.install')}
                </button>
              ) : null}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {authControl}
              <Link
                href="/evenimente/nou"
                onClick={() => setMobileOpen(false)}
                className="neo-btn neo-btn-primary flex-1 justify-center px-4 py-2.5 text-sm"
              >
                <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                {t('nav.newEvent')}
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
