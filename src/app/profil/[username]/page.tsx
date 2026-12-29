import type { Metadata } from 'next';
import { PublicProfileShell } from '@/components/profile/public-profile-shell';

interface PageProps {
  params: Promise<{ username: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ username: '_shell' }];
}

export const metadata: Metadata = {
  title: 'Profil · BoardGameConn',
  robots: { index: false, follow: false },
};

export default async function PublicProfilePage(_props: PageProps) {
  return <PublicProfileShell />;
}
