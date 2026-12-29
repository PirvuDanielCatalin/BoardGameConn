import { verifyToken } from '@clerk/backend';
import { isClerkConfigured, type EnvSource } from './config';
import type { EventViewer } from './event-types';

const ORGANIZER_KEY_RE = /^[A-Za-z0-9_-]{16,128}$/;

export function isValidOrganizerKey(value: unknown): value is string {
  return typeof value === 'string' && ORGANIZER_KEY_RE.test(value);
}

/** The organizer key is never stored in plaintext — only its SHA-256 hash (Web Crypto, works on Workers and Node). */
export async function hashOrganizerKey(key: string): Promise<string> {
  const data = new TextEncoder().encode(key);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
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
  /** Is there a Bearer token in the request? */
  tokenPresent: boolean;
  /** Was the token verified successfully? */
  tokenValid: boolean;
  /** The token was present but invalid (e.g. expired). */
  tokenInvalid: boolean;
}

function readSecret(env: EnvSource): string | undefined {
  const value = env.CLERK_SECRET_KEY;
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : undefined;
}

/**
 * Resolves the caller's identity: a Clerk session (Bearer) + the organizer key
 * sent in the `x-organizer-key` header. Does not throw errors for invalid tokens.
 */
export async function resolveViewer(
  request: Request,
  env: EnvSource = process.env,
): Promise<ViewerResult> {
  const viewer: EventViewer = {};
  const key = readOrganizerKeyHeader(request);
  if (key) viewer.organizerKeyHash = await hashOrganizerKey(key);

  const token = extractBearerToken(request);
  const result: ViewerResult = {
    viewer,
    tokenPresent: Boolean(token),
    tokenValid: false,
    tokenInvalid: false,
  };

  if (!token) return result;

  if (!isClerkConfigured(env)) {
    // Without a configured Clerk, tokens cannot be verified; the demo authentication remains.
    return result;
  }

  try {
    const payload = await verifyToken(token, { secretKey: readSecret(env) });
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

interface ClerkUserRest {
  first_name?: string | null;
  last_name?: string | null;
  username?: string | null;
  primary_email_address_id?: string | null;
  email_addresses?: { id?: string; email_address?: string | null }[];
}

/** Clerk profile data (name + email) to fill in the organizer fields, fetched via the Backend REST API. */
export async function getClerkProfile(
  userId: string,
  env: EnvSource = process.env,
): Promise<{ name?: string; email?: string }> {
  if (!isClerkConfigured(env)) return {};
  const secretKey = readSecret(env);
  if (!secretKey) return {};
  try {
    const response = await fetch(`https://api.clerk.com/v1/users/${encodeURIComponent(userId)}`, {
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });
    if (!response.ok) return {};
    const user = (await response.json()) as ClerkUserRest;
    const addresses = Array.isArray(user.email_addresses) ? user.email_addresses : [];
    const email =
      addresses.find((address) => address.id === user.primary_email_address_id)?.email_address ??
      addresses[0]?.email_address ??
      undefined;
    const name =
      [user.first_name, user.last_name].filter(Boolean).join(' ').trim() ||
      user.username ||
      undefined;
    return { name: name || undefined, email: email || undefined };
  } catch {
    return {};
  }
}
