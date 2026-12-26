import { createHash } from 'node:crypto';
import { clerkClient, verifyToken } from '@clerk/nextjs/server';
import { isClerkConfigured } from './config';
import type { EventViewer } from './event-types';

const ORGANIZER_KEY_RE = /^[A-Za-z0-9_-]{16,128}$/;

export function isValidOrganizerKey(value: unknown): value is string {
  return typeof value === 'string' && ORGANIZER_KEY_RE.test(value);
}

/** Cheia de organizator nu se stochează niciodată în clar — doar hash-ul SHA-256. */
export function hashOrganizerKey(key: string): string {
  return createHash('sha256').update(key).digest('hex');
}

export function extractBearerToken(request: Request): string | null {
  const header = request.headers.get('authorization') ?? request.headers.get('Authorization');
  if (!header) return null;
  const match = /^Bearer\s+(.+)$/i.exec(header.trim());
  return match ? match[1].trim() : null;
}

export function readOrganizerKeyHeader(request: Request): string | null {
  const value = request.headers.get('x-organizer-key');
  return isValidOrganizerKey(value) ? value : null;
}

export interface ViewerResult {
  viewer: EventViewer;
  /** Există un token Bearer în request? */
  tokenPresent: boolean;
  /** Tokenul a fost verificat cu succes? */
  tokenValid: boolean;
  /** Tokenul a fost prezent dar invalid (ex. expirat). */
  tokenInvalid: boolean;
}

/**
 * Rezolvă identitatea apelantului: sesiune Clerk (Bearer) + cheia de organizator
 * trimisă în headerul `x-organizer-key`. Nu aruncă erori pentru tokenuri invalide.
 */
export async function resolveViewer(request: Request): Promise<ViewerResult> {
  const viewer: EventViewer = {};
  const key = readOrganizerKeyHeader(request);
  if (key) viewer.organizerKeyHash = hashOrganizerKey(key);

  const token = extractBearerToken(request);
  const result: ViewerResult = {
    viewer,
    tokenPresent: Boolean(token),
    tokenValid: false,
    tokenInvalid: false,
  };

  if (!token) return result;

  if (!isClerkConfigured()) {
    // Fără Clerk configurat, tokenurile nu pot fi verificate; rămâne autentificarea demo.
    return result;
  }

  try {
    const payload = await verifyToken(token, { secretKey: process.env.CLERK_SECRET_KEY });
    const userId = typeof payload.sub === 'string' ? payload.sub : null;
    if (!userId) {
      result.tokenInvalid = true;
      return result;
    }
    viewer.userId = userId;
    result.tokenValid = true;
    return result;
  } catch {
    result.tokenInvalid = true;
    return result;
  }
}

/** Datele de profil Clerk (nume + email) pentru completarea câmpurilor de organizator. */
export async function getClerkProfile(userId: string): Promise<{ name?: string; email?: string }> {
  if (!isClerkConfigured()) return {};
  try {
    const client = await clerkClient();
    const user = await client.users.getUser(userId);
    const email =
      user.primaryEmailAddress?.emailAddress ??
      user.emailAddresses.find((address) => address.id === user.primaryEmailAddressId)?.emailAddress ??
      user.emailAddresses[0]?.emailAddress;
    const name =
      [user.firstName, user.lastName].filter(Boolean).join(' ').trim() ||
      user.fullName ||
      user.username ||
      undefined;
    return { name: name || undefined, email: email || undefined };
  } catch {
    return {};
  }
}
