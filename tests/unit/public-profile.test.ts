import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  clearPublicProfileCache,
  fetchPublicProfile,
  normalizePublicUsername,
  parseClerkPublicProfile,
} from '@/lib/public-profile';

const originalSecret = process.env.CLERK_SECRET_KEY;

afterEach(() => {
  clearPublicProfileCache();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  if (originalSecret === undefined) delete process.env.CLERK_SECRET_KEY;
  else process.env.CLERK_SECRET_KEY = originalSecret;
});

describe('profilul public Clerk (izolat de Crystalica)', () => {
  it('normalizează numele de utilizator și respinge valorile invalide', () => {
    expect(normalizePublicUsername(' @Ana_01 ')).toBe('Ana_01');
    expect(normalizePublicUsername('andrei.pop-escu')).toBe('andrei.pop-escu');
    expect(normalizePublicUsername('')).toBeNull();
    expect(normalizePublicUsername('@@')).toBeNull();
    expect(normalizePublicUsername('ana/altceva')).toBeNull();
    expect(normalizePublicUsername('a'.repeat(65))).toBeNull();
  });

  it('citește colecția doar din unsafeMetadata.boardGameConn și nu expune date private', () => {
    const profile = parseClerkPublicProfile(
      {
        id: 'user_123',
        username: 'Ana_01',
        first_name: 'Ana',
        last_name: 'Popescu',
        image_url: 'https://img.clerk.com/ana.png',
        email_addresses: [{ email_address: 'ana@example.com' }],
        phone_numbers: ['+40712345678'],
        unsafe_metadata: {
          collections: { wingspan: 'p' },
          followed: ['alt-user'],
          boardGameConn: {
            collections: { uno: 'p', azul: 'w', necunoscut: 'p', wingspan: 'x' },
          },
        },
      },
      'ana_01',
    );

    expect(profile).toEqual({
      id: 'user_123',
      username: 'Ana_01',
      name: 'Ana Popescu',
      imageUrl: 'https://img.clerk.com/ana.png',
      collections: { uno: 'p', azul: 'w' },
    });
    expect(JSON.stringify(profile)).not.toContain('ana@example.com');
    expect(JSON.stringify(profile)).not.toContain('+40712345678');
  });

  it('acceptă și varianta camelCase sau fallback-ul de nume', () => {
    const profile = parseClerkPublicProfile(
      {
        id: 'user_2',
        unsafeMetadata: { boardGameConn: { collections: 'dixit:p,azul:w' } },
      },
      'DixitFan',
    );
    expect(profile).toEqual({
      id: 'user_2',
      username: 'DixitFan',
      name: 'DixitFan',
      imageUrl: null,
      collections: { azul: 'w', dixit: 'p' },
    });
    expect(parseClerkPublicProfile({ username: 'fără-id' }, 'x')).toBeNull();
    expect(parseClerkPublicProfile(null, 'x')).toBeNull();
  });

  it('nu interoghează Clerk fără cheie secretă sau cu username invalid', async () => {
    delete process.env.CLERK_SECRET_KEY;
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    expect(await fetchPublicProfile('ana')).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();

    process.env.CLERK_SECRET_KEY = 'sk_test_secret';
    expect(await fetchPublicProfile('ana/rau')).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('caută utilizatorul prin Clerk Backend API și cachează rezultatul', async () => {
    process.env.CLERK_SECRET_KEY = 'sk_test_secret';
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [
        {
          id: 'user_123',
          username: 'ana_01',
          first_name: 'Ana',
          last_name: 'Popescu',
          image_url: 'https://img.clerk.com/ana.png',
          unsafe_metadata: {
            boardGameConn: { collections: { uno: 'p', azul: 'w' } },
          },
        },
      ],
    });
    vi.stubGlobal('fetch', fetchMock);

    const first = await fetchPublicProfile('@Ana_01');
    expect(first?.name).toBe('Ana Popescu');
    expect(first?.collections).toEqual({ uno: 'p', azul: 'w' });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.clerk.com/v1/users?username=ana_01&limit=1',
      expect.objectContaining({
        cache: 'no-store',
        headers: expect.objectContaining({
          Authorization: 'Bearer sk_test_secret',
        }),
      }),
    );

    const cached = await fetchPublicProfile('ana_01');
    expect(cached).toEqual(first);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    clearPublicProfileCache();
    await fetchPublicProfile('ana_01');
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('returnează null pentru utilizator inexistent sau eroare de rețea', async () => {
    process.env.CLERK_SECRET_KEY = 'sk_test_secret';
    const emptyFetch = vi.fn().mockResolvedValue({ ok: true, json: async () => [] });
    vi.stubGlobal('fetch', emptyFetch);
    expect(await fetchPublicProfile('inexistent')).toBeNull();

    clearPublicProfileCache();
    const failedFetch = vi.fn().mockResolvedValue({ ok: false, status: 500 });
    vi.stubGlobal('fetch', failedFetch);
    expect(await fetchPublicProfile('inexistent')).toBeNull();

    clearPublicProfileCache();
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const throwingFetch = vi.fn().mockRejectedValue(new Error('network down'));
    vi.stubGlobal('fetch', throwingFetch);
    expect(await fetchPublicProfile('inexistent')).toBeNull();
    expect(errorSpy).toHaveBeenCalled();
  });
});
