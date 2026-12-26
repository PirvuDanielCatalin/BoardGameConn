import { parseCollections, serializeCollections, type CollectionsMap } from './collections';

export const ORGANIZER_KEY_STORAGE = 'bgc:organizer-key';
export const COLLECTIONS_STORAGE = 'bgc:collections';
export const DEMO_PROFILE_STORAGE = 'bgc:demo-profile';
export const INSTALL_DISMISSED_STORAGE = 'bgc:install-dismissed';
export const DEMO_BANNER_STORAGE = 'bgc:demo-banner-dismissed';
export const DEMO_ORGANIZER_ID = 'demo-organizator';

export interface DemoProfile {
  name: string;
  email: string;
}

function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // localStorage poate fi indisponibil; aplicația continuă în memorie.
  }
}

function safeRemove(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // ignorăm
  }
}

/** Generează o cheie de organizator (32 de octeți aleatori, base64url). */
export function generateOrganizerKey(): string {
  const bytes = new Uint8Array(32);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    for (let index = 0; index < bytes.length; index += 1) {
      bytes[index] = Math.floor(Math.random() * 256);
    }
  }
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

/** Cheia de organizator a acestui dispozitiv (persistată în localStorage). */
export function ensureOrganizerKey(): string {
  if (typeof window === 'undefined') return '';
  const existing = safeGet(ORGANIZER_KEY_STORAGE);
  if (existing && /^[A-Za-z0-9_-]{16,128}$/.test(existing)) return existing;
  const created = generateOrganizerKey();
  safeSet(ORGANIZER_KEY_STORAGE, created);
  return created;
}

export function storeOrganizerKey(key: string): void {
  if (typeof window === 'undefined') return;
  if (/^[A-Za-z0-9_-]{16,128}$/.test(key)) safeSet(ORGANIZER_KEY_STORAGE, key);
}

export function readDemoProfile(): DemoProfile | null {
  if (typeof window === 'undefined') return null;
  const raw = safeGet(DEMO_PROFILE_STORAGE);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<DemoProfile>;
    if (typeof parsed.name !== 'string' || parsed.name.trim().length === 0) return null;
    return { name: parsed.name.trim().slice(0, 80), email: typeof parsed.email === 'string' ? parsed.email.trim() : '' };
  } catch {
    return null;
  }
}

export function writeDemoProfile(profile: DemoProfile | null): void {
  if (typeof window === 'undefined') return;
  if (!profile) {
    safeRemove(DEMO_PROFILE_STORAGE);
    return;
  }
  safeSet(DEMO_PROFILE_STORAGE, JSON.stringify({ name: profile.name.trim(), email: profile.email.trim() }));
}

export function readLocalCollections(): CollectionsMap {
  if (typeof window === 'undefined') return {};
  const raw = safeGet(COLLECTIONS_STORAGE);
  if (!raw) return {};
  return parseCollections(raw);
}

export function writeLocalCollections(collections: CollectionsMap): void {
  if (typeof window === 'undefined') return;
  safeSet(COLLECTIONS_STORAGE, JSON.stringify(serializeCollections(collections)));
}

export function readFlag(key: string): boolean {
  return safeGet(key) === '1';
}

export function writeFlag(key: string, value: boolean): void {
  if (value) safeSet(key, '1');
  else safeRemove(key);
}
