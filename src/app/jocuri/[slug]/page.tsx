import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GAMES, getGameBySlug } from '@/data/games';
import { localizeGame } from '@/data/localize';
import { DEFAULT_LOCALE } from '@/i18n';
import { GameDetailView } from '@/components/games/game-detail-view';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return GAMES.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const base = getGameBySlug(slug);
  if (!base) return { title: 'Joc negăsit / Game not found' };
  const game = localizeGame(base, DEFAULT_LOCALE);
  return {
    title: game.name,
    description: game.tagline,
    openGraph: {
      title: `${game.name} · BoardGameConn`,
      description: game.tagline,
    },
  };
}

export default async function GameDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const baseGame = getGameBySlug(slug);
  if (!baseGame) notFound();
  return <GameDetailView slug={baseGame.slug} />;
}
