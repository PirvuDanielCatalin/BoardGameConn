'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useAppAuth } from '@/components/providers/auth';
import { useI18n } from '@/i18n/client';

/** Afișează scurtătura către colecție doar când vizitatorul este proprietarul profilului. */
export function ProfileOwnerHint({ username }: { username: string }) {
  const { t } = useI18n();
  const { isSignedIn, user } = useAppAuth();
  const isOwner =
    isSignedIn && Boolean(user?.username) && user?.username?.toLowerCase() === username.toLowerCase();

  if (!isOwner) return null;

  return (
    <div className="mt-5 flex flex-col gap-3 rounded-2xl border-2 border-dashed border-forest/40 bg-paper px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm font-bold text-ink">{t('profile.manageHint')}</p>
      <Link href="/colectie" className="neo-btn neo-btn-secondary neo-btn-sm shrink-0">
        {t('profile.viewCollection')}
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>
    </div>
  );
}
