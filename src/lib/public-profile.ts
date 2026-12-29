import { readClerkCollections, type CollectionsMap } from './collections';
import type { EnvSource } from './config';

/** The public profile exposed by BoardGameConn — no email, phone or other private data. */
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

/** Useful in tests or after changing the environment keys. */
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
 * Transforms the Clerk response into a safe public profile. Reads the collection exclusively
 * from `unsafeMetadata.boardGameConn.collections` — other metadata keys are not touched.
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
 * Looks up a Clerk user by username through the Clerk Backend API.
 * The secret key stays exclusively on the server; without a Clerk configuration the profile does not exist.
 */
export async function fetchPublicProfile(
  username: string,
  env: EnvSource = process.env,
): Promise<PublicProfile | null> {
  const rawSecret = env.CLERK_SECRET_KEY;
  const secretKey = typeof rawSecret === 'string' ? rawSecret.trim() : '';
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
