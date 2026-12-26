'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useUser } from '@clerk/nextjs';
import {
  buildClerkCollectionsUpdate,
  serializeCollections,
  toggleCollectionState,
  readClerkCollections,
  type CollectionState,
  type CollectionsMap,
} from '@/lib/collections';
import { readLocalCollections, writeLocalCollections } from '@/lib/client-storage';
import { useAppAuth } from './auth';

export type CollectionStorageMode = 'clerk' | 'demo' | 'signed-out';

interface CollectionsContextValue {
  collections: CollectionsMap;
  isLoaded: boolean;
  isSyncing: boolean;
  error: string | null;
  storageMode: CollectionStorageMode;
  getState: (slug: string) => CollectionState | null;
  /** Setează starea cerută sau o șterge dacă jocul are deja starea respectivă. */
  toggle: (slug: string, kind: CollectionState) => Promise<void> | void;
  clearError: () => void;
}

const CollectionsContext = createContext<CollectionsContextValue | null>(null);

export function useCollections(): CollectionsContextValue {
  const context = useContext(CollectionsContext);
  if (!context) throw new Error('useCollections trebuie folosit în interiorul <CollectionsProvider>.');
  return context;
}

type ClerkUserResource = NonNullable<ReturnType<typeof useUser>['user']>;

async function persistClerkCollections(
  user: ClerkUserResource,
  previous: CollectionsMap,
  next: CollectionsMap,
): Promise<ClerkUserResource> {
  // Izolat în unsafeMetadata.boardGameConn.collections — cheile de nivel superior
  // folosite de Crystalica (`collections`, `followed`) rămân complet neatinse.
  return user.updateMetadata(buildClerkCollectionsUpdate(previous, next));
}

/**
 * Providerul de colecție: în modul Clerk salvează în `unsafeMetadata.boardGameConn.collections`
 * (izolat de datele Crystalica din `unsafeMetadata.collections`), în modul demo salvează local.
 */
export function CollectionsProvider({
  clerkUser,
  clerkLoaded,
  children,
}: {
  clerkUser?: ClerkUserResource | null;
  clerkLoaded?: boolean;
  children: ReactNode;
}) {
  const auth = useAppAuth();
  const clerkMode = auth.clerkEnabled;
  const signedIn = Boolean(auth.isSignedIn);

  const [collections, setCollections] = useState<CollectionsMap>({});
  const [isLoaded, setIsLoaded] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const syncingRef = useRef(false);
  const collectionsRef = useRef<CollectionsMap>({});
  collectionsRef.current = collections;

  const storageMode: CollectionStorageMode = clerkMode ? (signedIn ? 'clerk' : 'signed-out') : 'demo';

  // Încărcare inițială / schimbare cont.
  const clerkUserId = clerkUser?.id ?? null;
  useEffect(() => {
    if (clerkMode) {
      if (!clerkLoaded) {
        setIsLoaded(false);
        return;
      }
      if (clerkUser) {
        setCollections(readClerkCollections(clerkUser.unsafeMetadata));
        setIsLoaded(true);
      } else {
        setCollections({});
        setIsLoaded(Boolean(clerkLoaded));
      }
      return;
    }
    setCollections(readLocalCollections());
    setIsLoaded(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clerkMode, clerkLoaded, clerkUserId]);

  const getState = useCallback((slug: string) => collectionsRef.current[slug] ?? null, []);

  const toggle = useCallback(
    async (slug: string, kind: CollectionState) => {
      if (clerkMode && !signedIn) {
        auth.openSignIn();
        return;
      }
      if (clerkMode && syncingRef.current) return;
      const previous = collectionsRef.current;
      const next = toggleCollectionState(previous, slug, kind);
      setCollections(next);
      collectionsRef.current = next;
      setError(null);

      if (!clerkMode) {
        writeLocalCollections(next);
        return;
      }
      if (!clerkUser) return;

      syncingRef.current = true;
      setIsSyncing(true);
      try {
        const updated = await persistClerkCollections(clerkUser, previous, next);
        const confirmed = readClerkCollections(updated.unsafeMetadata);
        setCollections(confirmed);
        collectionsRef.current = confirmed;
      } catch (err) {
        console.error('Colecția nu a putut fi salvată în Clerk', err);
        setCollections(previous);
        collectionsRef.current = previous;
        setError('sync-error');
      } finally {
        syncingRef.current = false;
        setIsSyncing(false);
      }
    },
    [auth, clerkMode, clerkUser, signedIn],
  );

  const clearError = useCallback(() => setError(null), []);

  const value = useMemo<CollectionsContextValue>(
    () => ({
      collections,
      isLoaded,
      isSyncing,
      error,
      storageMode,
      getState,
      toggle,
      clearError,
    }),
    [collections, isLoaded, isSyncing, error, storageMode, getState, toggle, clearError],
  );

  return <CollectionsContext.Provider value={value}>{children}</CollectionsContext.Provider>;
}

/** Stratul Clerk care citește utilizatorul curent și îl pasează providerului de colecție. */
export function ClerkCollectionsLayer({ children }: { children: ReactNode }) {
  const { user, isLoaded } = useUser();
  return (
    <CollectionsProvider clerkUser={user} clerkLoaded={isLoaded}>
      {children}
    </CollectionsProvider>
  );
}

/** Stratul demo (fără Clerk): colecția se păstrează local în browser. */
export function DemoCollectionsLayer({ children }: { children: ReactNode }) {
  return <CollectionsProvider>{children}</CollectionsProvider>;
}

export { serializeCollections };
