import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Gauge,
  Heart,
  Languages,
  Lightbulb,
  ListChecks,
  ListOrdered,
  Package,
  Play,
  Shuffle,
  Sparkles,
  StickyNote,
  Target,
  Trophy,
  UserRound,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { getGameBySlug, getRelatedGames } from '@/data/games';
import {
  formatPlayTimeForLocale,
  formatPlayersForLocale,
  formatYearForLocale,
  getLocalizedGame,
  localizeGame,
} from '@/data/localize';
import { createTranslator } from '@/i18n';
import { getLocale } from '@/i18n/server';
import { getGame } from '@/data/games';
import { CollectionActions } from '@/components/games/collection-actions';
import { GameArtwork } from '@/components/games/game-artwork';
import { GameCard } from '@/components/games/game-card';
import { YouTubeFacade } from '@/components/games/youtube-facade';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  let raw = slug;
  try {
    raw = decodeURIComponent(slug);
  } catch {
    // slug deja decodat
  }
  const base = getGameBySlug(raw);
  if (!base) return { title: 'Joc negăsit / Game not found' };
  const locale = await getLocale();
  const game = localizeGame(base, locale);
  return {
    title: game.name,
    description: game.tagline,
    openGraph: {
      title: `${game.name} · BoardGameConn`,
      description: game.tagline,
    },
  };
}

function SectionCard({
  id,
  icon: Icon,
  title,
  tone = 'forest',
  children,
}: {
  id: string;
  icon: LucideIcon;
  title: string;
  tone?: 'forest' | 'terra' | 'teal' | 'mustard' | 'berry';
  children: React.ReactNode;
}) {
  const tones: Record<string, string> = {
    forest: 'bg-forest text-paper',
    terra: 'bg-terra text-cream',
    teal: 'bg-teal text-paper',
    mustard: 'bg-mustard text-ink',
    berry: 'bg-berry text-cream',
  };
  return (
    <section id={id} className="neo-card scroll-mt-24 bg-cream p-5 sm:p-7">
      <div className="flex items-center gap-3">
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-ink shadow-hard-sm ${tones[tone]}`}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h2 className="font-display text-2xl font-extrabold leading-tight text-ink">{title}</h2>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export default async function GameDetailPage({ params }: PageProps) {
  const { slug } = await params;
  let raw = slug;
  try {
    raw = decodeURIComponent(slug);
  } catch {
    // slug deja decodat
  }
  const baseGame = getGameBySlug(raw);
  if (!baseGame) notFound();
  if (raw.trim().toLowerCase() !== baseGame.slug) redirect(`/jocuri/${baseGame.slug}`);

  const locale = await getLocale();
  const t = createTranslator(locale);
  const game = localizeGame(baseGame, locale);
  const relatedGames = getRelatedGames(baseGame, 3)
    .map((related) => getLocalizedGame(related.slug, locale))
    .filter((related): related is NonNullable<typeof related> => Boolean(related));

  const toc = [
    { id: 'video', label: t('gameDetail.videoTitle') },
    { id: 'about', label: t('gameDetail.aboutTitle') },
    { id: 'setup', label: t('gameDetail.setupTitle') },
    { id: 'turns', label: t('gameDetail.turnsTitle') },
    { id: 'rules', label: t('gameDetail.rulesTitle') },
    { id: 'scoring', label: t('gameDetail.scoringTitle') },
    { id: 'tips', label: t('gameDetail.tipsTitle') },
    { id: 'mistakes', label: t('gameDetail.mistakesTitle') },
    { id: 'variants', label: t('gameDetail.variantsTitle') },
    { id: 'components', label: t('gameDetail.componentsTitle') },
    ...(game.note ? [{ id: 'note', label: t('gameDetail.noteTitle') }] : []),
  ];

  const facts: { icon: LucideIcon; label: string; value: string }[] = [
    { icon: Users, label: t('common.players'), value: formatPlayersForLocale(game.players, locale) },
    { icon: Clock, label: t('common.playTime'), value: formatPlayTimeForLocale(game.playTime) },
    { icon: UserRound, label: t('common.age'), value: `${game.age}+` },
    { icon: Gauge, label: t('common.complexity'), value: game.complexityLabel },
    { icon: Calendar, label: t('common.year'), value: formatYearForLocale(game.year, locale) },
  ];

  return (
    <div className="container-page py-8 sm:py-12">
      <Link
        href="/jocuri"
        className="inline-flex items-center gap-1.5 rounded-lg text-sm font-extrabold text-forest transition hover:gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {t('gameDetail.backToGames')}
      </Link>

      <div className="mt-6 grid gap-7 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="section-eyebrow">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {game.categories[0] ?? t('nav.games')}
            </span>
            <span className="chip-soft">
              <Languages className="h-3 w-3" aria-hidden="true" />
              RO / EN
            </span>
            <span className="chip-soft">
              <Play className="h-3 w-3 fill-terra text-terra" aria-hidden="true" />
              {t('gameCard.videoBadge')}
            </span>
          </div>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-[0.98] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {game.name}
          </h1>
          <p className="mt-4 max-w-xl text-lg font-semibold leading-relaxed text-ink-soft sm:text-xl">
            {game.tagline}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {game.categories.map((category) => (
              <span key={category} className="rounded-lg border border-ink/20 bg-cream px-2.5 py-1 text-xs font-bold text-ink-soft">
                {category}
              </span>
            ))}
          </div>
          <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-muted">
            <span className="inline-flex items-center gap-1.5">
              <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
              {t('common.designer')}: <strong className="text-ink-soft">{game.designer}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
              {t('common.publisher')}: <strong className="text-ink-soft">{game.publisher}</strong>
            </span>
          </p>
        </div>

        <div className="relative">
          <div className="neo-card overflow-hidden bg-cream">
            <div className="aspect-[16/10] w-full">
              <GameArtwork artKey={game.artKey} palette={game.palette} label={game.name} />
            </div>
          </div>
          <span className="absolute -right-2 -top-3 hidden rotate-6 rounded-xl border-2 border-ink bg-mustard px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide text-ink shadow-hard-sm sm:inline-flex">
            {formatPlayersForLocale(game.players, locale)} · {formatPlayTimeForLocale(game.playTime)}
          </span>
        </div>
      </div>

      <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {facts.map(({ icon: Icon, label, value }) => (
          <div key={label} className="neo-card-soft bg-cream p-4">
            <dt className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-muted">
              <Icon className="h-3.5 w-3.5 text-terra" aria-hidden="true" />
              {label}
            </dt>
            <dd className="mt-1.5 font-display text-xl font-extrabold leading-tight text-ink">{value}</dd>
            {label === t('common.complexity') ? (
              <div
                className="mt-2 flex gap-1"
                role="img"
                aria-label={t('gameDetail.complexityScale', { value: game.complexity })}
              >
                {[1, 2, 3, 4, 5].map((step) => (
                  <span
                    key={step}
                    className={`h-2 flex-1 rounded-full border border-ink ${
                      step <= game.complexity ? 'bg-forest' : 'bg-paper'
                    }`}
                  />
                ))}
              </div>
            ) : null}
          </div>
        ))}
      </dl>

      <div className="mt-10 grid gap-7 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-start">
        <div className="space-y-6">
          <section id="video" className="neo-card scroll-mt-24 bg-cream p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-terra text-cream shadow-hard-sm">
                <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
              </span>
              <h2 className="font-display text-2xl font-extrabold leading-tight text-ink">
                {t('gameDetail.videoTitle')}
              </h2>
            </div>
            <div className="mt-5">
              <YouTubeFacade
                id={game.youtube.id}
                title={game.youtube.title}
                channel={game.youtube.channel}
                accent={game.palette.accent}
              />
            </div>
            <p className="mt-3 text-xs font-semibold text-muted">{t('gameDetail.videoPrivacyNote')}</p>
          </section>

          <SectionCard id="about" icon={BookOpen} title={t('gameDetail.aboutTitle')} tone="forest">
            <div className="prose-copy">
              <p>{game.description}</p>
            </div>
          </SectionCard>

          <SectionCard id="setup" icon={ListOrdered} title={t('gameDetail.setupTitle')} tone="teal">
            <ol className="space-y-3.5">
              {game.setup.map((step, index) => (
                <li key={index} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-mustard text-xs font-extrabold text-ink shadow-hard-sm">
                    {index + 1}
                  </span>
                  <p className="prose-copy pt-0.5">{step}</p>
                </li>
              ))}
            </ol>
          </SectionCard>

          <SectionCard id="turns" icon={Play} title={t('gameDetail.turnsTitle')} tone="terra">
            <div className="grid gap-3 sm:grid-cols-2">
              {game.turns.map((turn, index) => (
                <div key={index} className="rounded-xl border-2 border-ink/15 bg-paper p-4">
                  <h3 className="font-display text-base font-extrabold leading-snug text-ink">{turn.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{turn.text}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard id="rules" icon={ListChecks} title={t('gameDetail.rulesTitle')} tone="berry">
            <div className="space-y-3">
              {game.rules.map((rule, index) => (
                <div key={index} className="rounded-xl border-2 border-ink/15 bg-paper p-4">
                  <h3 className="flex items-start gap-2 font-display text-base font-extrabold leading-snug text-ink">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-berry" aria-hidden="true" />
                    {rule.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{rule.text}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard id="scoring" icon={Trophy} title={t('gameDetail.scoringTitle')} tone="mustard">
            <ul className="space-y-3">
              {game.scoring.map((item, index) => (
                <li key={index} className="flex gap-2.5">
                  <Target className="mt-0.5 h-4 w-4 shrink-0 text-terra" aria-hidden="true" />
                  <p className="prose-copy">{item}</p>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard id="tips" icon={Lightbulb} title={t('gameDetail.tipsTitle')} tone="forest">
            <ul className="space-y-3">
              {game.tips.map((item, index) => (
                <li key={index} className="flex gap-2.5 rounded-xl border border-forest/15 bg-forest/[0.06] px-3.5 py-3">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-ink-soft">{item}</p>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard id="mistakes" icon={AlertCircle} title={t('gameDetail.mistakesTitle')} tone="terra">
            <ul className="space-y-3">
              {game.mistakes.map((item, index) => (
                <li key={index} className="flex gap-2.5 rounded-xl border border-terra/20 bg-terra/[0.06] px-3.5 py-3">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-terra-dark" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-ink-soft">{item}</p>
                </li>
              ))}
            </ul>
          </SectionCard>

          {game.variants.length > 0 ? (
            <SectionCard id="variants" icon={Shuffle} title={t('gameDetail.variantsTitle')} tone="teal">
              <ul className="space-y-3">
                {game.variants.map((item, index) => (
                  <li key={index} className="flex gap-2.5">
                    <Shuffle className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                    <p className="prose-copy">{item}</p>
                  </li>
                ))}
              </ul>
            </SectionCard>
          ) : null}

          <SectionCard id="components" icon={Package} title={t('gameDetail.componentsTitle')} tone="mustard">
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {game.components.map((item, index) => (
                <li key={index} className="flex gap-2.5 rounded-xl border-2 border-ink/10 bg-paper px-3.5 py-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <span className="text-sm leading-relaxed text-ink-soft">{item}</span>
                </li>
              ))}
            </ul>
          </SectionCard>

          {game.note ? (
            <section
              id="note"
              className="scroll-mt-24 rounded-2xl border-[3px] border-ink bg-mustard/90 p-5 shadow-hard sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-paper text-ink shadow-hard-sm">
                  <StickyNote className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="font-display text-2xl font-extrabold leading-tight text-ink">
                  {t('gameDetail.noteTitle')}
                </h2>
              </div>
              <p className="mt-4 text-sm font-semibold leading-relaxed text-ink sm:text-base">{game.note}</p>
            </section>
          ) : null}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24">
          <div className="neo-card bg-cream p-5">
            <h2 className="flex items-center gap-2 font-display text-lg font-extrabold text-ink">
              <Heart className="h-4 w-4 text-terra" aria-hidden="true" />
              {t('gameDetail.collectionTitle')}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">{t('gameDetail.collectionHint')}</p>
            <div className="mt-4">
              <CollectionActions slug={game.slug} gameName={game.name} />
            </div>
          </div>

          <nav aria-label={t('gameDetail.contents')} className="neo-card-soft hidden bg-paper p-5 lg:block">
            <h2 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-muted">
              {t('gameDetail.contents')}
            </h2>
            <ul className="mt-3 space-y-1">
              {toc.map((entry) => (
                <li key={entry.id}>
                  <a
                    href={`#${entry.id}`}
                    className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-bold text-ink-soft transition hover:bg-mustard/50 hover:text-ink"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-terra" aria-hidden="true" />
                    {entry.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="neo-card-soft hidden bg-forest p-4 text-paper lg:block">
            <p className="flex items-start gap-2 text-xs font-bold leading-relaxed">
              <Languages className="mt-0.5 h-4 w-4 shrink-0 text-mustard" aria-hidden="true" />
              {t('footer.languageNote')}
            </p>
          </div>
        </aside>
      </div>

      {relatedGames.length > 0 ? (
        <section className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="section-title">{t('gameDetail.relatedTitle')}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                {t('gameDetail.relatedSubtitle')}
              </p>
            </div>
            <Link href="/jocuri" className="neo-btn neo-btn-secondary neo-btn-sm shrink-0">
              {t('gameDetail.backToGames')}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedGames.map((related) => (
              <GameCard key={related.slug} game={related} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
