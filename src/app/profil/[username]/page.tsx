import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Heart, Library, UserRound } from 'lucide-react';
import type { Game } from '@/data/games';
import {
  complexityTierLabel,
  formatPlayersForLocale,
  formatPlayTimeForLocale,
  getLocalizedGame,
} from '@/data/localize';
import { countCollections, getSlugsByState } from '@/lib/collections';
import { fetchPublicProfile } from '@/lib/public-profile';
import { createTranslator, formatTemplate, getDictionary } from '@/i18n';
import { getLocale } from '@/i18n/server';
import { GameArtwork } from '@/components/games/game-artwork';
import { ProfileOwnerHint } from '@/components/profile/profile-owner-hint';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ username: string }>;
}

type Translator = ReturnType<typeof createTranslator>;

async function resolveProfile(username: string) {
  let decoded = username;
  try {
    decoded = decodeURIComponent(username);
  } catch {
    // parametrul a fost deja decodat
  }
  return fetchPublicProfile(decoded);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { username } = await params;
  const locale = await getLocale();
  const dictionary = getDictionary(locale);
  const profile = await resolveProfile(username);

  if (!profile) {
    return {
      title: formatTemplate(dictionary['profile.notFoundMetaTitle']),
      robots: { index: false, follow: false },
    };
  }

  const description = formatTemplate(dictionary['profile.metaDescription'], { name: profile.name });
  return {
    title: `${profile.name} · BoardGameConn`,
    description,
    openGraph: {
      title: `${profile.name} · BoardGameConn`,
      description,
      images: profile.imageUrl ? [profile.imageUrl] : undefined,
    },
  };
}

function ProfileGameCard({ game, locale, openLabel }: { game: Game; locale: 'ro' | 'en'; openLabel: string }) {
  const href = `/jocuri/${game.slug}`;
  return (
    <article className="neo-card group flex h-full flex-col overflow-hidden bg-cream transition-transform duration-200 hover:-translate-y-1">
      <Link
        href={href}
        className="relative block aspect-[16/10] overflow-hidden border-b-[3px] border-ink focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-forest"
      >
        <GameArtwork
          artKey={game.artKey}
          palette={game.palette}
          className="transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border-2 border-ink bg-paper/95 px-2.5 py-1 text-xs font-extrabold text-ink">
          {formatPlayersForLocale(game.players, locale)}
        </span>
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border-2 border-ink bg-ink px-2.5 py-1 text-xs font-extrabold text-paper">
          {formatPlayTimeForLocale(game.playTime)}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-xl font-extrabold leading-tight text-ink">
            <Link href={href} className="rounded-sm hover:text-forest">
              {game.name}
            </Link>
          </h3>
          <span className="chip-soft shrink-0">{complexityTierLabel(game.complexity, locale)}</span>
        </div>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{game.tagline}</p>
        <div className="mt-4 flex items-center justify-between gap-3 border-t-2 border-dashed border-ink/15 pt-4">
          <Link
            href={href}
            className="inline-flex items-center gap-1.5 rounded-lg text-sm font-extrabold text-forest transition hover:gap-2.5"
          >
            {openLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <span className="text-xs font-bold text-muted">{game.categories[0] ?? ''}</span>
        </div>
      </div>
    </article>
  );
}

function ProfileSection({
  title,
  icon: Icon,
  tone,
  games,
  emptyLabel,
  locale,
  openLabel,
}: {
  title: string;
  icon: typeof Library;
  tone: string;
  games: Game[];
  emptyLabel: string;
  locale: 'ro' | 'en';
  openLabel: string;
}) {
  return (
    <section className="mt-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-ink shadow-hard-sm ${tone}`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="font-display text-2xl font-extrabold leading-tight text-ink sm:text-3xl">{title}</h2>
        </div>
        <span className="chip-soft">{games.length}</span>
      </div>

      {games.length > 0 ? (
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {games.map((game) => (
            <ProfileGameCard key={game.slug} game={game} locale={locale} openLabel={openLabel} />
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-2xl border-2 border-dashed border-ink/25 bg-paper p-6 text-center">
          <p className="text-sm font-bold text-muted">{emptyLabel}</p>
        </div>
      )}
    </section>
  );
}

function localizedGamesForSlugs(slugs: string[], locale: 'ro' | 'en'): Game[] {
  return slugs
    .map((slug) => getLocalizedGame(slug, locale))
    .filter((game): game is Game => Boolean(game));
}

export default async function PublicProfilePage({ params }: PageProps) {
  const { username } = await params;
  const locale = await getLocale();
  const t = createTranslator(locale);
  const profile = await resolveProfile(username);
  if (!profile) notFound();

  const counts = countCollections(profile.collections);
  const collectionGames = localizedGamesForSlugs(getSlugsByState(profile.collections, 'p'), locale);
  const wishlistGames = localizedGamesForSlugs(getSlugsByState(profile.collections, 'w'), locale);
  const openLabel = t('gameCard.open');

  return (
    <div className="container-page py-8 sm:py-12">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 rounded-lg text-sm font-extrabold text-forest transition hover:gap-3"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {t('profile.backToSite')}
      </Link>

      <section className="neo-card relative overflow-hidden bg-cream p-6 sm:p-8">
        <div
          className="pointer-events-none absolute -left-12 -top-12 h-40 w-40 rotate-12 rounded-3xl bg-teal/25"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-16 -right-10 h-44 w-44 -rotate-12 rounded-full bg-mustard/40"
          aria-hidden="true"
        />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4 sm:gap-5">
            {profile.imageUrl ? (
              <img
                src={profile.imageUrl}
                alt={t('profile.avatarAlt', { name: profile.name })}
                referrerPolicy="no-referrer"
                className="h-20 w-20 shrink-0 rounded-2xl border-[3px] border-ink object-cover shadow-hard-sm sm:h-24 sm:w-24"
              />
            ) : (
              <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-[3px] border-ink bg-mustard text-ink shadow-hard-sm sm:h-24 sm:w-24">
                <UserRound className="h-10 w-10" aria-hidden="true" />
              </span>
            )}
            <div className="min-w-0">
              <p className="section-eyebrow">{t('profile.eyebrow')}</p>
              <h1 className="break-words font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
                {profile.name}
              </h1>
              <p className="mt-1 break-all text-sm font-bold text-muted">@{profile.username}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="flex min-w-[8.5rem] items-center gap-3 rounded-2xl border-2 border-ink bg-paper px-4 py-3 shadow-hard-sm">
              <Library className="h-5 w-5 text-forest" aria-hidden="true" />
              <div>
                <p className="font-display text-2xl font-extrabold leading-none text-ink">{counts.inCollection}</p>
                <p className="mt-1 text-xs font-bold text-muted">{t('profile.statCollection')}</p>
              </div>
            </div>
            <div className="flex min-w-[8.5rem] items-center gap-3 rounded-2xl border-2 border-ink bg-paper px-4 py-3 shadow-hard-sm">
              <Heart className="h-5 w-5 text-terra" aria-hidden="true" />
              <div>
                <p className="font-display text-2xl font-extrabold leading-none text-ink">{counts.wishlist}</p>
                <p className="mt-1 text-xs font-bold text-muted">{t('profile.statWishlist')}</p>
              </div>
            </div>
          </div>
        </div>

        <p className="relative mt-5 max-w-3xl text-sm leading-relaxed text-muted">{t('profile.visibilityNote')}</p>
        <ProfileOwnerHint username={profile.username} />
      </section>

      <ProfileSection
        title={t('profile.collectionTitle')}
        icon={Library}
        tone="bg-forest text-paper"
        games={collectionGames}
        emptyLabel={t('profile.emptyCollection')}
        locale={locale}
        openLabel={openLabel}
      />
      <ProfileSection
        title={t('profile.wishlistTitle')}
        icon={Heart}
        tone="bg-terra text-cream"
        games={wishlistGames}
        emptyLabel={t('profile.emptyWishlist')}
        locale={locale}
        openLabel={openLabel}
      />
    </div>
  );
}
