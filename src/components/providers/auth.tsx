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
import { useAuth, useClerk, useUser } from '@clerk/nextjs';
import type { Locale } from '@/i18n/config';
import { useT } from '@/i18n/client';
import {
  DEMO_ORGANIZER_ID,
  ensureOrganizerKey,
  readDemoProfile,
  writeDemoProfile,
  type DemoProfile,
} from '@/lib/client-storage';

export interface AppAuthUser {
  id: string;
  name: string;
  email: string;
  imageUrl?: string;
  username?: string;
}

export interface AppAuthContextValue {
  clerkEnabled: boolean;
  isLoaded: boolean;
  isSignedIn: boolean;
  isDemo: boolean;
  user: AppAuthUser | null;
  openSignIn: () => void;
  openProfile: () => void;
  signOut: () => void | Promise<void>;
  getToken: () => Promise<string | null>;
  getOrganizerKey: () => Promise<string>;
  getRequestHeaders: (locale: Locale) => Promise<Record<string, string>>;
}

const AppAuthContext = createContext<AppAuthContextValue | null>(null);

export function useAppAuth(): AppAuthContextValue {
  const context = useContext(AppAuthContext);
  if (!context) throw new Error('useAppAuth trebuie folosit în interiorul providerului de autentificare.');
  return context;
}

async function buildHeaders(
  locale: Locale,
  getToken: () => Promise<string | null>,
): Promise<Record<string, string>> {
  const headers: Record<string, string> = {
    'x-bgc-locale': locale,
  };
  const key = ensureOrganizerKey();
  if (key) headers['x-organizer-key'] = key;
  try {
    const token = await getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  } catch {
    // token unavailable — authentication via the organizer key still applies
  }
  return headers;
}

/* ───────────────────────── Demo mode (without Clerk) ───────────────────────── */

export function DemoAuthProvider({ children }: { children: ReactNode }) {
  const t = useT();
  const [isLoaded, setIsLoaded] = useState(false);
  const [profile, setProfile] = useState<DemoProfile | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    setProfile(readDemoProfile());
    setIsLoaded(true);
  }, []);

  const openSignIn = useCallback(() => setModalOpen(true), []);
  const openProfile = useCallback(() => setModalOpen(true), []);
  const signOut = useCallback(() => {
    writeDemoProfile(null);
    setProfile(null);
  }, []);

  const getToken = useCallback(async () => null, []);
  const getOrganizerKey = useCallback(async () => ensureOrganizerKey(), []);
  const getRequestHeaders = useCallback(
    (locale: Locale) => buildHeaders(locale, getToken),
    [getToken],
  );

  const user = useMemo<AppAuthUser | null>(() => {
    if (!profile) return null;
    return {
      id: DEMO_ORGANIZER_ID,
      name: profile.name || t('demoAuth.defaultName'),
      email: profile.email,
    };
  }, [profile, t]);

  const value = useMemo<AppAuthContextValue>(
    () => ({
      clerkEnabled: false,
      isLoaded,
      isSignedIn: Boolean(profile),
      isDemo: true,
      user,
      openSignIn,
      openProfile,
      signOut,
      getToken,
      getOrganizerKey,
      getRequestHeaders,
    }),
    [isLoaded, profile, user, openSignIn, openProfile, signOut, getToken, getOrganizerKey, getRequestHeaders],
  );

  const saveProfile = useCallback((next: DemoProfile) => {
    const clean: DemoProfile = { name: next.name.trim().slice(0, 80), email: next.email.trim().slice(0, 160) };
    writeDemoProfile(clean);
    setProfile(clean);
    setModalOpen(false);
  }, []);

  const clearProfile = useCallback(() => {
    writeDemoProfile(null);
    setProfile(null);
    setModalOpen(false);
  }, []);

  return (
    <AppAuthContext.Provider value={value}>
      {children}
      <DemoProfileModal
        open={modalOpen}
        profile={profile}
        onClose={() => setModalOpen(false)}
        onSave={saveProfile}
        onClear={clearProfile}
      />
    </AppAuthContext.Provider>
  );
}

function DemoProfileModal({
  open,
  profile,
  onClose,
  onSave,
  onClear,
}: {
  open: boolean;
  profile: DemoProfile | null;
  onClose: () => void;
  onSave: (profile: DemoProfile) => void;
  onClear: () => void;
}) {
  const t = useT();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setName(profile?.name ?? '');
      setEmail(profile?.email ?? '');
      setError(null);
      const timer = window.setTimeout(() => nameRef.current?.focus(), 30);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [open, profile]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (name.trim().length < 2) {
      setError(t('eventNew.organizerRequired'));
      return;
    }
    onSave({ name, email });
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/60 p-4" role="dialog" aria-modal="true" aria-labelledby="demo-profile-title">
      <button type="button" className="absolute inset-0 cursor-default" aria-label={t('common.close')} onClick={onClose} tabIndex={-1} />
      <form onSubmit={handleSubmit} className="neo-card relative z-10 w-full max-w-md p-6 sm:p-8">
        <h2 id="demo-profile-title" className="font-display text-2xl font-extrabold text-ink">
          {t('demoAuth.title')}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">{t('demoAuth.text')}</p>
        <div className="mt-5 space-y-4">
          <label className="block">
            <span className="field-label">{t('demoAuth.nameLabel')}</span>
            <input
              ref={nameRef}
              type="text"
              className="field-input"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={t('demoAuth.namePlaceholder')}
              maxLength={80}
              autoComplete="name"
            />
          </label>
          <label className="block">
            <span className="field-label">{t('demoAuth.emailLabel')}</span>
            <input
              type="email"
              className="field-input"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={t('demoAuth.emailPlaceholder')}
              maxLength={160}
              autoComplete="email"
            />
          </label>
          {error ? <p className="text-sm font-semibold text-terra">{error}</p> : null}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button type="submit" className="neo-btn neo-btn-primary">
            {t('demoAuth.save')}
          </button>
          <button type="button" className="neo-btn neo-btn-secondary" onClick={onClose}>
            {t('common.close')}
          </button>
          {profile ? (
            <button type="button" className="ml-auto text-sm font-bold text-terra underline underline-offset-4 hover:text-ink" onClick={onClear}>
              {t('demoAuth.clear')}
            </button>
          ) : null}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-muted/90">{t('demoAuth.signedInAs', { name: profile?.name ?? t('demoAuth.defaultName') })}</p>
      </form>
    </div>
  );
}

/* ───────────────────────── Mod Clerk ───────────────────────── */

export function ClerkAuthProvider({ children }: { children: ReactNode }) {
  const { user: clerkUser, isLoaded: userLoaded } = useUser();
  const { isLoaded: authLoaded, isSignedIn, getToken: clerkGetToken } = useAuth();
  const clerk = useClerk();

  const getToken = useCallback(async () => {
    try {
      return (await clerkGetToken()) ?? null;
    } catch {
      return null;
    }
  }, [clerkGetToken]);

  const openSignIn = useCallback(() => {
    clerk.openSignIn();
  }, [clerk]);

  const openProfile = useCallback(() => {
    clerk.openUserProfile();
  }, [clerk]);

  const signOut = useCallback(async () => {
    await clerk.signOut();
  }, [clerk]);

  const getOrganizerKey = useCallback(async () => ensureOrganizerKey(), []);
  const getRequestHeaders = useCallback(
    (locale: Locale) => buildHeaders(locale, getToken),
    [getToken],
  );

  const user = useMemo<AppAuthUser | null>(() => {
    if (!clerkUser) return null;
    const email =
      clerkUser.primaryEmailAddress?.emailAddress ??
      clerkUser.emailAddresses?.[0]?.emailAddress ??
      '';
    const name =
      [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(' ').trim() ||
      clerkUser.fullName ||
      clerkUser.username ||
      email ||
      'Clerk';
    return {
      id: clerkUser.id,
      name,
      email,
      imageUrl: clerkUser.imageUrl,
      username: clerkUser.username ?? undefined,
    };
  }, [clerkUser]);

  const isLoaded = Boolean(userLoaded && authLoaded);
  const value = useMemo<AppAuthContextValue>(
    () => ({
      clerkEnabled: true,
      isLoaded,
      isSignedIn: Boolean(isSignedIn),
      isDemo: false,
      user,
      openSignIn,
      openProfile,
      signOut,
      getToken,
      getOrganizerKey,
      getRequestHeaders,
    }),
    [isLoaded, isSignedIn, user, openSignIn, openProfile, signOut, getToken, getOrganizerKey, getRequestHeaders],
  );

  return <AppAuthContext.Provider value={value}>{children}</AppAuthContext.Provider>;
}
