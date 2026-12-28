import { readClerkCollections, type CollectionsMap } from './collections';

/** Profilul public expus de BoardGameConn — fără email, telefon sau alte date private. */
export interface PublicProfile {
  id: string;
  username: string;
  name: string;
  imageUrl: string | null;
  collections: CollectionsMap;
}

interface ClerkUserPayload {
  id?: unknown;
  username?: unknown;
  first_name?: unknown;
  last_name?: unknown;
  image_url?: unknown;
  unsafe_metadata?: unknown;
  unsafeMetadata?: unknown;
}

const USERNAME_RE = /^[A-Za-z0-9_.-]{1,64}$/;
const PROFILE_CACHE_TTL_MS = 60_000;

const profileCache = new Map<string, { profile: PublicProfile; expiresAt: number }>();

/** Util în teste sau după modificarea cheilor de mediu. */
export function clearPublicProfileCache(): void {
  profileCache.clear();
}

export function normalizePublicUsername(value: string): string | null {
  const clean = value.trim().replace(/^@+/, '');
  return USERNAME_RE.test(clean) ? clean : null;
}

function nonEmptyString(value: unknown): string | null {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : null;
}

/**
 * Transformă răspunsul Clerk într-un profil public sigur. Citește colecția exclusiv
 * din `unsafeMetadata.boardGameConn.collections` — cheile Crystalica nu sunt atinse.
 */
export function parseClerkPublicProfile(raw: unknown, fallbackUsername: string): PublicProfile | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const user = raw as ClerkUserPayload;
  const id = nonEmptyString(user.id);
  if (!id) return null;

  const username = nonEmptyString(user.username) ?? fallbackUsername;
  const firstName = nonEmptyString(user.first_name);
  const lastName = nonEmptyString(user.last_name);
  const fullName = [firstName, lastName].filter(Boolean).join(' ');
  const name = fullName || username;
  const imageUrl = nonEmptyString(user.image_url);
  const metadata = user.unsafe_metadata ?? user.unsafeMetadata;

  return {
    id,
    username,
    name,
    imageUrl,
    collections: readClerkCollections(metadata),
  };
}

/**
 * Caută un utilizator Clerk după username prin Clerk Backend API, la fel ca în Crystalica.
 * Cheia secretă rămâne exclusiv pe server; fără configurare Clerk profilul nu există.
 */
export async function fetchPublicProfile(username: string): Promise<PublicProfile | null> {
  const secretKey = process.env.CLERK_SECRET_KEY?.trim();
  if (!secretKey) return null;

  const normalized = normalizePublicUsername(username);
  if (!normalized) return null;

  const cacheKey = normalized.toLowerCase();
  const cached = profileCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) return cached.profile;

  try {
    const response = await fetch(
      `https://api.clerk.com/v1/users?username=${encodeURIComponent(cacheKey)}&limit=1`,
      {
        headers: {
          Authorization: `Bearer ${secretKey}`,
          'Content-Type': 'application/json',
        },
        cache: 'no-store',
      },
    );

    if (!response.ok) return null;
    const data: unknown = await response.json();
    if (!Array.isArray(data) || data.length === 0) return null;

    const profile = parseClerkPublicProfile(data[0], normalized);
    if (!profile) return null;

    profileCache.set(cacheKey, { profile, expiresAt: Date.now() + PROFILE_CACHE_TTL_MS });
    return profile;
  } catch (error) {
    console.error('[public-profile] Clerk lookup failed', error);
    return null;
  }
}
