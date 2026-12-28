import { GAME_SLUGS, isValidGameSlug } from '../data/games';

export type CollectionState = 'p' | 'w';
export type CollectionsMap = Record<string, CollectionState>;

/**
 * BoardGameConn's namespace inside Clerk's `unsafeMetadata`.
 *
 * IMPORTANT: the Crystalica project uses the top-level `collections`
 * (and `followed`) keys in `unsafeMetadata`. BoardGameConn never reads or writes
 * those keys — its data is kept isolated under `unsafeMetadata.boardGameConn.collections`,
 * and all other keys are preserved on every update.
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
 * Reads a collection serialized in any of the supported formats:
 *  - object: `{ "uno": "p", "azul": "w" }`
 *  - string: `"uno:p,azul:w"`
 *  - JSON string or array: `["uno:p", "azul:w"]`
 * Unknown or invalid entries are safely ignored.
 */
export function parseCollections(raw: unknown): CollectionsMap {
  const result: CollectionsMap = {};

  let value: unknown = raw;

  // Some accounts may have the collection serialized as a JSON string.
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return result;

    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
      try {
        value = JSON.parse(trimmed);
      } catch {
        // not JSON; try the "slug:state,slug:state" format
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

/** A safe serialization variant for the saved collection (object). */
export function serializeCollections(collections: CollectionsMap): Record<string, CollectionState> {
  const ordered: Record<string, CollectionState> = {};
  for (const slug of GAME_SLUGS) {
    const state = collections[slug];
    if (state === 'p' || state === 'w') ordered[slug] = state;
  }
  return ordered;
}

/** The string format used by Crystalica: `"uno:p,azul:w"`. */
export function serializeCollectionsString(collections: CollectionsMap): string {
  return Object.entries(serializeCollections(collections))
    .map(([slug, state]) => `${slug}:${state}`)
    .join(',');
}

/** Sets a game's state (or removes it with `null`), returning a new collection. */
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

/** If the game already has the requested state, removes it; otherwise applies it. */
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
 * Reads the BoardGameConn collection exclusively from `unsafeMetadata.boardGameConn.collections`.
 * Does not touch `unsafeMetadata.collections` (used by Crystalica).
 */
export function readClerkCollections(unsafeMetadata: unknown): CollectionsMap {
  if (!isPlainObject(unsafeMetadata)) return {};
  const namespace = unsafeMetadata[CLERK_METADATA_KEY];
  if (!isPlainObject(namespace)) return {};
  return parseCollections(namespace[CLERK_COLLECTIONS_FIELD]);
}

/**
 * Builds the patch for `boardGameConn.collections` used with `user.updateMetadata`.
 * `updateMetadata` performs a deep-merge and removes keys with a `null` value, so deletions
 * are sent explicitly as `null`, and the rest of `unsafeMetadata` remains untouched.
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
 * The payload sent to `user.updateMetadata`: it contains exclusively the
 * `boardGameConn.collections` namespace, so `updateMetadata` (deep-merge) cannot
 * modify or delete Crystalica's keys (`collections`, `followed`) or other data.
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

/** Normalizes the existing metadata, preserving all other keys in `unsafeMetadata`. */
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
