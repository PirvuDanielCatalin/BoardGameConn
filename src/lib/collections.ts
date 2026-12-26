import { GAME_SLUGS, isValidGameSlug } from '../data/games';

export type CollectionState = 'p' | 'w';
export type CollectionsMap = Record<string, CollectionState>;

/**
 * Spațiul de nume al BoardGameConn în Clerk `unsafeMetadata`.
 *
 * IMPORTANT: proiectul Crystalica folosește cheia de nivel superior `collections`
 * (și `followed`) din `unsafeMetadata`. BoardGameConn nu citește și nu scrie niciodată
 * acele chei — datele lui stau izolat sub `unsafeMetadata.boardGameConn.collections`,
 * iar toate celelalte chei sunt păstrate la fiecare actualizare.
 */
export const CLERK_METADATA_KEY = 'boardGameConn' as const;
export const CLERK_COLLECTIONS_FIELD = 'collections' as const;

export const COLLECTION_LABELS: Record<CollectionState, string> = {
  p: 'În colecție',
  w: 'Wishlist',
};

export function isCollectionState(value: unknown): value is CollectionState {
  return value === 'p' || value === 'w';
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function addEntry(target: CollectionsMap, slug: string, state: unknown) {
  const normalizedSlug = slug.trim().toLowerCase();
  if (!isValidGameSlug(normalizedSlug)) return;
  const normalizedState = typeof state === 'string' ? state.trim().toLowerCase() : state;
  if (!isCollectionState(normalizedState)) return;
  target[normalizedSlug] = normalizedState;
}

/**
 * Citește o colecție serializată în oricare dintre formatele suportate:
 *  - obiect: `{ "uno": "p", "azul": "w" }`
 *  - șir: `"uno:p,azul:w"`
 *  - JSON string sau array: `["uno:p", "azul:w"]`
 * Intrările necunoscute sau invalide sunt ignorate în siguranță.
 */
export function parseCollections(raw: unknown): CollectionsMap {
  const result: CollectionsMap = {};

  let value: unknown = raw;

  // Unele conturi pot avea colecția serializată ca JSON string.
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return result;

    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
      try {
        value = JSON.parse(trimmed);
      } catch {
        // nu este JSON; încercăm formatul "slug:stare,slug:stare"
      }
    }

    if (typeof value === 'string') {
      for (const part of value.split(/[,;|\r\n]+/)) {
        const token = part.trim();
        if (!token) continue;
        const separatorIndex = token.lastIndexOf(':');
        if (separatorIndex <= 0) continue;
        const slug = token.slice(0, separatorIndex);
        const state = token.slice(separatorIndex + 1);
        addEntry(result, slug, state);
      }
      return result;
    }
  }

  if (Array.isArray(value)) {
    // Format alternativ: ["uno:p", "azul:w"]
    for (const item of value) {
      if (typeof item === 'string') {
        const separatorIndex = item.lastIndexOf(':');
        if (separatorIndex > 0) {
          addEntry(result, item.slice(0, separatorIndex), item.slice(separatorIndex + 1));
        }
      }
    }
    return result;
  }

  if (isPlainObject(value)) {
    for (const [slug, state] of Object.entries(value)) {
      addEntry(result, slug, state);
    }
  }

  return result;
}

/** Variantă sigură de serializare pentru colecția salvată (obiect). */
export function serializeCollections(collections: CollectionsMap): Record<string, CollectionState> {
  const ordered: Record<string, CollectionState> = {};
  for (const slug of GAME_SLUGS) {
    const state = collections[slug];
    if (state === 'p' || state === 'w') ordered[slug] = state;
  }
  return ordered;
}

/** Formatul string folosit de Crystalica: `"uno:p,azul:w"`. */
export function serializeCollectionsString(collections: CollectionsMap): string {
  return Object.entries(serializeCollections(collections))
    .map(([slug, state]) => `${slug}:${state}`)
    .join(',');
}

/** Setează starea unui joc (sau o șterge cu `null`), întorcând o colecție nouă. */
export function setCollectionState(
  collections: CollectionsMap,
  slug: string,
  state: CollectionState | null,
): CollectionsMap {
  const next: CollectionsMap = { ...collections };
  if (!isValidGameSlug(slug) || state === null) {
    delete next[slug];
    return next;
  }
  next[slug] = state;
  return next;
}

/** Dacă jocul are deja starea cerută, o scoate; altfel o aplică. */
export function toggleCollectionState(
  collections: CollectionsMap,
  slug: string,
  state: CollectionState,
): CollectionsMap {
  if (collections[slug] === state) {
    return setCollectionState(collections, slug, null);
  }
  return setCollectionState(collections, slug, state);
}

export function getSlugsByState(collections: CollectionsMap, state: CollectionState): string[] {
  return GAME_SLUGS.filter((slug) => collections[slug] === state);
}

export function countCollections(collections: CollectionsMap): { inCollection: number; wishlist: number } {
  let inCollection = 0;
  let wishlist = 0;
  for (const slug of GAME_SLUGS) {
    if (collections[slug] === 'p') inCollection += 1;
    else if (collections[slug] === 'w') wishlist += 1;
  }
  return { inCollection, wishlist };
}

/**
 * Citește colecția BoardGameConn exclusiv din `unsafeMetadata.boardGameConn.collections`.
 * Nu atinge `unsafeMetadata.collections` (folosit de Crystalica).
 */
export function readClerkCollections(unsafeMetadata: unknown): CollectionsMap {
  if (!isPlainObject(unsafeMetadata)) return {};
  const namespace = unsafeMetadata[CLERK_METADATA_KEY];
  if (!isPlainObject(namespace)) return {};
  return parseCollections(namespace[CLERK_COLLECTIONS_FIELD]);
}

/**
 * Construiește patch-ul pentru `boardGameConn.collections` folosit cu `user.updateMetadata`.
 * `updateMetadata` face deep-merge și elimină cheile cu valoarea `null`, deci ștergerile
 * se trimit explicit ca `null`, iar restul `unsafeMetadata` rămâne neatins.
 */
export function buildCollectionsMetadataPatch(
  previous: CollectionsMap,
  next: CollectionsMap,
): Record<string, CollectionState | null> {
  const patch: Record<string, CollectionState | null> = { ...serializeCollections(next) };
  for (const slug of Object.keys(previous)) {
    if (!(slug in next)) patch[slug] = null;
  }
  return patch;
}

/**
 * Payload-ul transmis către `user.updateMetadata`: conține exclusiv spațiul
 * `boardGameConn.collections`, deci `updateMetadata` (deep-merge) nu poate
 * modifica sau șterge cheile Crystalica (`collections`, `followed`) ori alte date.
 */
export function buildClerkCollectionsUpdate(
  previous: CollectionsMap,
  next: CollectionsMap,
): { unsafeMetadata: { boardGameConn: { collections: Record<string, CollectionState | null> } } } {
  return {
    unsafeMetadata: {
      [CLERK_METADATA_KEY]: {
        [CLERK_COLLECTIONS_FIELD]: buildCollectionsMetadataPatch(previous, next),
      },
    },
  };
}

/** Normalizează metadatele existente păstrând toate celelalte chei din `unsafeMetadata`. */
export function withCollectionsMetadata(
  existing: Record<string, unknown> | null | undefined,
  collections: CollectionsMap,
): Record<string, unknown> {
  const base = existing ? { ...existing } : {};
  const currentNamespace = isPlainObject(base[CLERK_METADATA_KEY])
    ? { ...(base[CLERK_METADATA_KEY] as Record<string, unknown>) }
    : {};
  return {
    ...base,
    [CLERK_METADATA_KEY]: {
      ...currentNamespace,
      [CLERK_COLLECTIONS_FIELD]: serializeCollections(collections),
    },
  };
}
