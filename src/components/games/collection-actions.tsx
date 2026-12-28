'use client';

import { Check, Heart, Library, Loader2, LogIn } from 'lucide-react';
import { useI18n } from '@/i18n/client';
import { useCollections } from '@/components/providers/collections';

/** The large collection / wishlist buttons from a game's page. */
export function CollectionActions({ slug, gameName }: { slug: string; gameName: string }) {
  const { t } = useI18n();
  const collections = useCollections();
  const state = collections.collections[slug] ?? null;
  const inCollection = state === 'p';
  const inWishlist = state === 'w';
  const disabled = collections.isSyncing;
  const needsSignIn = collections.storageMode === 'signed-out';

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => void collections.toggle(slug, 'p')}
          disabled={disabled}
          aria-pressed={inCollection}
          aria-label={`${inCollection ? t('gameDetail.removeFromCollection') : t('gameDetail.addToCollection')}: ${gameName}`}
          className={`neo-btn px-4 py-2.5 text-sm disabled:opacity-60 ${
            inCollection ? 'bg-forest text-paper' : 'neo-btn-primary'
          }`}
        >
          {disabled ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : inCollection ? (
            <Check className="h-4 w-4" aria-hidden="true" />
          ) : needsSignIn ? (
            <LogIn className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Library className="h-4 w-4" aria-hidden="true" />
          )}
          {inCollection ? t('gameDetail.inCollection') : t('gameDetail.addToCollection')}
        </button>
        <button
          type="button"
          onClick={() => void collections.toggle(slug, 'w')}
          disabled={disabled}
          aria-pressed={inWishlist}
          aria-label={`${inWishlist ? t('gameDetail.removeFromWishlist') : t('gameDetail.addToWishlist')}: ${gameName}`}
          className={`neo-btn px-4 py-2.5 text-sm disabled:opacity-60 ${
            inWishlist ? 'bg-terra text-paper' : 'neo-btn-secondary'
          }`}
        >
          {inWishlist ? (
            <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
          ) : needsSignIn ? (
            <LogIn className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Heart className="h-4 w-4" aria-hidden="true" />
          )}
          {inWishlist ? t('gameDetail.removeFromWishlist') : t('gameDetail.addToWishlist')}
        </button>
      </div>
      <p className="text-xs leading-relaxed text-muted">
        {collections.isSyncing
          ? t('collection.syncing')
          : collections.storageMode === 'demo'
            ? t('gameDetail.demoSaveNote')
            : collections.storageMode === 'signed-out'
              ? t('gameDetail.signInToSave')
              : t('gameDetail.clerkSaveNote')}
      </p>
      {collections.error ? (
        <p role="alert" className="rounded-lg border-2 border-terra/40 bg-terra/10 px-3 py-2 text-xs font-bold text-terra">
          {t('collection.syncError')}
        </p>
      ) : null}
    </div>
  );
}
