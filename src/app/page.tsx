import Link from 'next/link';
import {
  ArrowRight,
  CalendarDays,
  CalendarPlus,
  CheckCircle2,
  Clock,
  Dices,
  Globe2,
  Heart,
  Languages,
  Library,
  Mail,
  MapPin,
  MessageSquare,
  Play,
  Smartphone,
  Sparkles,
  UserPlus,
  Users,
  Video,
} from 'lucide-react';
import { GAMES } from '@/data/games';
import { getLocalizedGame, getLocalizedGames } from '@/data/localize';
import { createTranslator } from '@/i18n';
import { getLocale } from '@/i18n/server';
import { GameArtwork } from '@/components/games/game-artwork';
import { GameCard } from '@/components/games/game-card';
import { LanguageSwitcher } from '@/components/layout/language-switcher';

const FEATURED_SLUGS = ['uno', 'azul', 'wingspan', 'ticket-to-ride', 'saboteur', 'hitster'];
const HERO_MAIN_SLUG = 'wingspan';
const HERO_SIDE_SLUGS = ['azul', 'ticket-to-ride'];

export default async function HomePage() {
  const locale = await getLocale();
  const t = createTranslator(locale);
  const games = getLocalizedGames(locale);
  const featured = FEATURED_SLUGS.map((slug) => games.find((game) => game.slug === slug)).filter(
    (game): game is NonNullable<typeof game> => Boolean(game),
  );
  const heroMain = getLocalizedGame(HERO_MAIN_SLUG, locale) ?? games[0];
  const heroSides = HERO_SIDE_SLUGS.map((slug) => getLocalizedGame(slug, locale)).filter(
    (game): game is NonNullable<typeof game> => Boolean(game),
  );
  const maxPlayers = Math.max(...GAMES.map((game) => game.players.max));

  const steps = [
    {
      icon: Dices,
      tone: 'bg-terra text-cream',
      title: t('home.step1Title'),
      text: t('home.step1Text'),
      href: '/jocuri',
      cta: t('home.ctaGames'),
    },
    {
      icon: Library,
      tone: 'bg-forest text-paper',
      title: t('home.step2Title'),
      text: t('home.step2Text'),
      href: '/colectie',
      cta: t('home.collectionCta'),
    },
    {
      icon: CalendarPlus,
      tone: 'bg-teal text-paper',
      title: t('home.step3Title'),
      text: t('home.step3Text'),
      href: '/evenimente/nou',
      cta: t('home.eventCta'),
    },
  ];

  const eventBullets = [
    t('home.eventBullet1'),
    t('home.eventBullet2'),
    t('home.eventBullet3'),
    t('home.eventBullet4'),
  ];

  const stats = [
    { value: String(games.length), label: t('home.statGames') },
    { value: `${maxPlayers}`, label: t('home.statPlayers') },
    { value: String(games.length), label: t('home.statVideos') },
    { value: '2', label: t('home.statLanguages') },
  ];

  return (
    <div className="overflow-hidden">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative">
        <div className="pointer-events-none absolute -left-20 top-24 h-56 w-56 rotate-12 rounded-[2.5rem] border-[3px] border-ink/10 bg-mustard/30" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 top-10 h-64 w-64 -rotate-12 rounded-full border-[3px] border-dashed border-ink/15" aria-hidden="true" />
        <div className="container-page relative grid gap-12 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
          <div>
            <span className="section-eyebrow">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {t('home.eyebrow')}
            </span>
            <h1 className="mt-5 font-display text-[2.65rem] font-extrabold leading-[0.95] tracking-tight text-ink sm:text-6xl lg:text-[4.35rem]">
              <span className="block">{t('home.titleLine1')}</span>
              <span className="relative mt-1 inline-block text-terra">
                <span
                  className="absolute inset-x-0 bottom-1 -z-10 h-4 -rotate-1 rounded-sm bg-mustard sm:h-5"
                  aria-hidden="true"
                />
                {t('home.titleLine2')}
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
              {t('home.subtitle')}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/jocuri" className="neo-btn neo-btn-primary px-6 py-3.5 text-base">
                <Dices className="h-5 w-5" aria-hidden="true" />
                {t('home.ctaGames')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/evenimente/nou" className="neo-btn neo-btn-secondary px-6 py-3.5 text-base">
                <CalendarPlus className="h-5 w-5" aria-hidden="true" />
                {t('home.ctaPlan')}
              </Link>
            </div>

            <ul className="mt-6 flex flex-wrap gap-2">
              <li className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink/15 bg-cream px-3 py-1.5 text-xs font-extrabold text-ink-soft">
                <Dices className="h-3.5 w-3.5 text-terra" aria-hidden="true" />
                {t('home.heroBadgeGames')}
              </li>
              <li className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink/15 bg-cream px-3 py-1.5 text-xs font-extrabold text-ink-soft">
                <Languages className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                {t('home.heroBadgeLanguages')}
              </li>
              <li className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink/15 bg-cream px-3 py-1.5 text-xs font-extrabold text-ink-soft">
                <Smartphone className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                {t('home.heroBadgeInstall')}
              </li>
            </ul>

            <dl className="mt-9 grid grid-cols-2 gap-4 border-t-2 border-dashed border-ink/15 pt-6 sm:grid-cols-4 sm:gap-3">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-3xl font-extrabold leading-none text-ink sm:text-[2.1rem]">
                    {stat.value}
                  </dd>
                  <p className="mt-1.5 text-xs font-semibold leading-snug text-muted">{stat.label}</p>
                </div>
              ))}
            </dl>
          </div>

          {/* Colaj vizual cu jocuri */}
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="absolute -left-4 -top-5 z-20 hidden -rotate-6 items-center gap-2 rounded-xl border-2 border-ink bg-forest px-3.5 py-2 text-xs font-extrabold text-paper shadow-hard sm:inline-flex">
              <Play className="h-3.5 w-3.5 fill-mustard text-mustard" aria-hidden="true" />
              {t('gameCard.videoBadge')} · {heroMain.name}
            </div>

            <Link
              href={`/jocuri/${heroMain.slug}`}
              className="neo-card group relative z-10 block rotate-1 overflow-hidden bg-cream transition-transform duration-200 hover:rotate-0"
            >
              <div className="aspect-[16/10] overflow-hidden border-b-[3px] border-ink">
                <GameArtwork
                  artKey={heroMain.artKey}
                  palette={heroMain.palette}
                  className="transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 bg-cream px-4 py-3">
                <div>
                  <p className="font-display text-xl font-extrabold leading-none text-ink">{heroMain.name}</p>
                  <p className="mt-1 text-xs font-bold text-muted">{heroMain.categories.join(' · ')}</p>
                </div>
                <span className="chip-mustard">
                  <Users className="h-3 w-3" aria-hidden="true" />
                  {heroMain.players.min}–{heroMain.players.max}
                </span>
              </div>
            </Link>

            <div className="mt-4 grid grid-cols-2 gap-4">
              {heroSides.map((game, index) => (
                <Link
                  key={game.slug}
                  href={`/jocuri/${game.slug}`}
                  className={`neo-card group overflow-hidden bg-cream transition-transform duration-200 hover:rotate-0 ${
                    index === 0 ? '-rotate-2' : 'rotate-2'
                  }`}
                >
                  <div className="aspect-[16/10] overflow-hidden border-b-[3px] border-ink">
                    <GameArtwork
                      artKey={game.artKey}
                      palette={game.palette}
                      className="transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                    <p className="truncate font-display text-sm font-extrabold text-ink sm:text-base">{game.name}</p>
                    <span className="shrink-0 rounded-md border border-ink/15 bg-paper px-1.5 py-0.5 text-[10px] font-extrabold text-muted">
                      {game.players.min}–{game.players.max}
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="absolute -bottom-7 -right-3 z-20 hidden rotate-3 rounded-2xl border-[3px] border-ink bg-mustard px-4 py-3 shadow-hard sm:block">
              <p className="flex items-center gap-2 text-xs font-extrabold text-ink">
                <Heart className="h-4 w-4 fill-terra text-terra" aria-hidden="true" />
                {t('home.heroBadgeInstall')}
              </p>
            </div>
            <div
              className="absolute -left-8 bottom-20 -z-10 h-40 w-40 rounded-full bg-teal/25 blur-2xl"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      {/* ── Cum funcționează ─────────────────────────────────────────────── */}
      <section className="container-page py-12 sm:py-16">
        <div className="max-w-2xl">
          <span className="section-eyebrow">{t('home.howEyebrow')}</span>
          <h2 className="section-title mt-4">{t('home.howTitle')}</h2>
          <p className="section-subtitle">{t('home.howSubtitle')}</p>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <article key={step.title} className="neo-card relative flex flex-col bg-cream p-5 sm:p-6">
                <span className="absolute right-4 top-3 font-display text-5xl font-extrabold leading-none text-ink/10" aria-hidden="true">
                  {index + 1}
                </span>
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-ink shadow-hard-sm ${step.tone}`}>
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-xl font-extrabold leading-tight text-ink">{step.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{step.text}</p>
                <Link
                  href={step.href}
                  className="mt-4 inline-flex items-center gap-1.5 self-start rounded-lg text-sm font-extrabold text-forest transition hover:gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                >
                  {step.cta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* ── Jocuri recomandate ───────────────────────────────────────────── */}
      <section className="border-y-[3px] border-ink bg-cream/80 py-12 sm:py-16">
        <div className="container-page">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="section-eyebrow">{t('home.featuredEyebrow')}</span>
              <h2 className="section-title mt-4">{t('home.featuredTitle')}</h2>
              <p className="section-subtitle">{t('home.featuredSubtitle')}</p>
            </div>
            <Link href="/jocuri" className="neo-btn neo-btn-secondary shrink-0 self-start sm:self-auto">
              {t('home.allGames')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((game) => (
              <GameCard key={game.slug} game={game} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Evenimente ───────────────────────────────────────────────────── */}
      <section className="container-page py-12 sm:py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <span className="section-eyebrow">{t('home.eventEyebrow')}</span>
            <h2 className="section-title mt-4">{t('home.eventTitle')}</h2>
            <p className="section-subtitle">{t('home.eventText')}</p>
            <ul className="mt-6 space-y-3">
              {eventBullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-sm font-semibold leading-relaxed text-ink-soft sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/evenimente/nou" className="neo-btn neo-btn-terra">
                <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                {t('home.eventCta')}
              </Link>
              <Link href="/evenimente" className="neo-btn neo-btn-secondary">
                {t('home.eventCtaSecondary')}
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -right-3 -top-4 z-20 rotate-6 rounded-xl border-2 border-ink bg-mustard px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide text-ink shadow-hard-sm">
              {t('home.eventMockBadge')}
            </div>
            <div className="neo-card relative overflow-hidden bg-cream p-5 sm:p-6">
              <div className="absolute inset-x-0 top-0 h-2.5 bg-gradient-to-r from-terra via-mustard to-teal" aria-hidden="true" />
              <div className="mt-2 flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-terra">
                    {t('events.eyebrow')}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-extrabold leading-tight text-ink">
                    {t('home.eventMockTitle')}
                  </h3>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-forest text-paper shadow-hard-sm">
                  <CalendarDays className="h-6 w-6" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-5 space-y-2.5 text-sm font-semibold text-ink-soft">
                <p className="flex items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0 text-terra" aria-hidden="true" />
                  {t('home.eventMockDate')}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  {t('home.eventMockTitle')}
                </p>
                <p className="flex items-center gap-2">
                  <Dices className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                  {t('home.eventMockGames')}
                </p>
              </div>

              <div className="mt-5 rounded-xl border-2 border-dashed border-ink/25 bg-paper p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-muted">
                    {t('eventDetail.participantsTitle')}
                  </p>
                  <span className="chip-soft">
                    <UserPlus className="h-3 w-3" aria-hidden="true" />+4
                  </span>
                </div>
                <div className="mt-3 flex items-center">
                  {['A', 'M', 'D', 'R'].map((letter, index) => (
                    <span
                      key={letter}
                      className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink text-xs font-extrabold text-paper ${
                        index > 0 ? '-ml-2' : ''
                      } ${['bg-terra', 'bg-teal', 'bg-berry', 'bg-forest'][index]}`}
                      aria-hidden="true"
                    >
                      {letter}
                    </span>
                  ))}
                  <span className="ml-auto inline-flex items-center gap-1.5 text-xs font-bold text-forest">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {t('footer.statusReady')}
                  </span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="flex flex-col items-center gap-1 rounded-xl border-2 border-ink/15 bg-paper px-2 py-2.5 text-center">
                  <Video className="h-4 w-4 text-teal" aria-hidden="true" />
                  <span className="text-[11px] font-extrabold text-ink">Google Meet</span>
                </div>
                <div className="flex flex-col items-center gap-1 rounded-xl border-2 border-ink/15 bg-paper px-2 py-2.5 text-center">
                  <CalendarDays className="h-4 w-4 text-terra" aria-hidden="true" />
                  <span className="text-[11px] font-extrabold text-ink">Calendar</span>
                </div>
                <div className="flex flex-col items-center gap-1 rounded-xl border-2 border-ink/15 bg-paper px-2 py-2.5 text-center">
                  <Mail className="h-4 w-4 text-forest" aria-hidden="true" />
                  <span className="text-[11px] font-extrabold text-ink">Email</span>
                </div>
              </div>

              <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] font-bold text-muted">
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                Email · .ics · Google Meet · SMS
              </p>
            </div>

            <div className="absolute -bottom-5 -left-4 -z-10 h-36 w-36 rounded-full bg-mustard/50 blur-xl" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* ── Bandă bilingvă ───────────────────────────────────────────────── */}
      <section className="container-page py-8 sm:py-10">
        <div className="relative overflow-hidden rounded-3xl border-[3px] border-ink bg-forest p-6 text-paper shadow-hard-lg sm:p-10">
          <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border-[3px] border-dashed border-paper/15" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rotate-12 rounded-[2.5rem] border-[3px] border-paper/10 bg-forest-light/50" aria-hidden="true" />
          <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-mustard px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink shadow-hard-sm">
                <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                {t('home.languageEyebrow')}
              </span>
              <h2 className="mt-4 max-w-xl font-display text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl">
                {t('home.languageTitle')}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-paper/80">{t('home.languageText')}</p>
              <div className="mt-6 inline-flex flex-wrap items-center gap-3">
                <LanguageSwitcher />
                <span className="text-xs font-bold text-paper/70">RO ↔ EN</span>
              </div>
            </div>

            <div className="relative mx-auto grid w-full max-w-sm grid-cols-2 gap-4">
              <div className="rotate-[-3deg] rounded-2xl border-[3px] border-ink bg-mustard p-4 text-ink shadow-hard">
                <p className="font-display text-4xl font-extrabold leading-none">RO</p>
                <p className="mt-2 font-display text-lg font-extrabold">{t('home.languageBadgeRo')}</p>
                <p className="mt-2 text-xs font-semibold leading-relaxed text-ink/75">
                  {t('nav.games')} · {t('nav.collection')} · {t('nav.events')}
                </p>
                <CheckCircle2 className="mt-3 h-5 w-5 text-forest" aria-hidden="true" />
              </div>
              <div className="mt-6 rotate-[3deg] rounded-2xl border-[3px] border-ink bg-cream p-4 text-ink shadow-hard">
                <p className="font-display text-4xl font-extrabold leading-none text-terra">EN</p>
                <p className="mt-2 font-display text-lg font-extrabold">{t('home.languageBadgeEn')}</p>
                <p className="mt-2 text-xs font-semibold leading-relaxed text-ink/75">
                  {t('footer.languageNote')}
                </p>
                <CheckCircle2 className="mt-3 h-5 w-5 text-teal" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Colecție ─────────────────────────────────────────────────────── */}
      <section className="container-page py-12 sm:py-16">
        <div className="neo-card grid gap-8 overflow-hidden bg-cream p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:p-10">
          <div>
            <span className="section-eyebrow">
              <Library className="h-3.5 w-3.5" aria-hidden="true" />
              {t('home.collectionEyebrow')}
            </span>
            <h2 className="section-title mt-4">{t('home.collectionTitle')}</h2>
            <p className="section-subtitle">{t('home.collectionText')}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/colectie" className="neo-btn neo-btn-primary">
                <Library className="h-4 w-4" aria-hidden="true" />
                {t('home.collectionCta')}
              </Link>
              <Link href="/jocuri" className="neo-btn neo-btn-secondary">
                {t('home.ctaGames')}
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border-[3px] border-ink bg-forest p-4 text-paper shadow-hard sm:p-5">
              <Library className="h-7 w-7 text-mustard" aria-hidden="true" />
              <p className="mt-3 font-display text-2xl font-extrabold">03 / {String(games.length).padStart(2, '0')}</p>
              <p className="mt-1 text-xs font-bold leading-snug text-paper/80">
                {t('collection.progressLabel', { count: 3, total: games.length })}
              </p>
            </div>
            <div className="mt-5 rounded-2xl border-[3px] border-ink bg-terra p-4 text-cream shadow-hard sm:p-5">
              <Heart className="h-7 w-7 fill-cream/30" aria-hidden="true" />
              <p className="mt-3 font-display text-2xl font-extrabold">05</p>
              <p className="mt-1 text-xs font-bold leading-snug text-cream/90">
                {t('collection.wishlistCount', { count: 5 })}
              </p>
            </div>
            <div className="col-span-2 flex items-center gap-3 rounded-2xl border-2 border-dashed border-ink/25 bg-paper px-4 py-3 text-xs font-bold text-muted">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
              {t('footer.languageNote')} · {t('footer.integrationClerk')}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA final ────────────────────────────────────────────────────── */}
      <section className="container-page pb-6 sm:pb-10">
        <div className="relative overflow-hidden rounded-3xl border-[3px] border-ink bg-ink px-6 py-10 text-paper shadow-hard-lg sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-terra/30 blur-2xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-16 left-10 h-48 w-48 rounded-full bg-mustard/25 blur-2xl" aria-hidden="true" />
          <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl">
                {t('home.finalCtaTitle')}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-paper/80">{t('home.finalCtaText')}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link href="/jocuri" className="neo-btn bg-mustard px-5 py-3 text-ink hover:bg-cream">
                <Dices className="h-4 w-4" aria-hidden="true" />
                {t('home.finalCtaPrimary')}
              </Link>
              <Link href="/evenimente/nou" className="neo-btn bg-paper px-5 py-3 text-ink hover:bg-mustard">
                <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                {t('home.finalCtaSecondary')}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
