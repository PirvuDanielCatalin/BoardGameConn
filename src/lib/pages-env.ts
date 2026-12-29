import type { D1Database } from './db';

/** Runtime bindings available to Cloudflare Pages Functions. */
export interface PagesEnv {
  DB: D1Database;
  [key: string]: unknown;
}

/** Minimal Pages Functions context signature (compatible with Cloudflare's runtime). */
export interface PagesContext<P extends Record<string, string> = Record<string, string>> {
  request: Request;
  env: PagesEnv;
  params: P;
  waitUntil(promise: Promise<unknown>): void;
  next(input?: Request | string, init?: RequestInit): Promise<Response>;
}

export type PagesFunction<P extends Record<string, string> = Record<string, string>> = (
  context: PagesContext<P>,
) => Response | Promise<Response>;

export function generateOrganizerKey(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}
