import { describe, expect, it } from 'vitest';
import { en } from '@/i18n/en';
import { ro, type DictionaryKey } from '@/i18n/ro';
import {
  DICTIONARIES,
  createTranslator,
  formatTemplate,
  getDictionary,
} from '@/i18n';
import { DEFAULT_LOCALE, INTL_LOCALES, LOCALE_COOKIE, LOCALE_STORAGE_KEY, isLocale } from '@/i18n/config';

function placeholders(value: string): string[] {
  return [...value.matchAll(/\{(\w+)\}/g)].map((match) => match[1] as string).sort();
}

describe('dicționarele RO/EN', () => {
  const roKeys = Object.keys(ro).sort();
  const enKeys = Object.keys(en).sort();

  it('are exact aceleași chei în română și engleză', () => {
    expect(enKeys).toEqual(roKeys);
    expect(roKeys.length).toBeGreaterThan(300);
    expect(Object.keys(DICTIONARIES)).toEqual(['ro', 'en']);
  });

  it('nu are texte goale sau netraduse', () => {
    for (const key of roKeys) {
      const roValue = (ro as Record<string, string>)[key];
      const enValue = (en as Record<string, string>)[key];
      expect(typeof roValue, key).toBe('string');
      expect(typeof enValue, key).toBe('string');
      expect(roValue.trim().length, `ro:${key}`).toBeGreaterThan(0);
      expect(enValue.trim().length, `en:${key}`).toBeGreaterThan(0);
      expect(placeholders(roValue), `placeholders ro:${key}`).toEqual(placeholders(enValue));
    }
  });

  it('are traduceri diferite pentru textele de interfață (în afara numelor proprii)', () => {
    const identicalWhitelist = new Set([
      'common.appName',
      'common.copied',
      'common.age',
      'common.minutes',
      'common.games',
      'common.collection',
      'common.wishlist',
      'common.email',
      'common.phone',
      'common.name',
      'common.optional',
      'common.or',
      'common.open',
      'common.see',
      'common.copy',
      'common.close',
      'nav.events',
      'nav.games',
      'game.players',
      'game.playTime',
      'pwa.iosTitle',
      'pwa.installedTitle',
      'pwa.install',
      'footer.language',
    ]);
    const same: string[] = [];
    for (const key of roKeys) {
      const roValue = (ro as Record<string, string>)[key];
      const enValue = (en as Record<string, string>)[key];
      if (roValue === enValue && !identicalWhitelist.has(key)) same.push(key);
    }
    // Numele de jocuri și câteva etichete scurte pot coincide; restul trebuie tradus.
    expect(same.length, `Chei identice RO/EN: ${same.slice(0, 20).join(', ')}`).toBeLessThan(60);
  });

  it('folosește cookie-ul și cheia localStorage convenite', () => {
    expect(LOCALE_COOKIE).toBe('bgc_lang');
    expect(LOCALE_STORAGE_KEY).toBe('bgc:lang');
    expect(DEFAULT_LOCALE).toBe('ro');
    expect(isLocale('ro')).toBe(true);
    expect(isLocale('en')).toBe(true);
    expect(isLocale('fr')).toBe(false);
    expect(INTL_LOCALES).toEqual({ ro: 'ro-RO', en: 'en-GB' });
  });

  it('formatează șabloanele cu placeholdere și păstrează cele lipsă', () => {
    expect(formatTemplate('Salut, {name}! Ai {count} jocuri.', { name: 'Ana', count: 3 })).toBe(
      'Salut, Ana! Ai 3 jocuri.',
    );
    expect(formatTemplate('Fără variabile {x}', undefined)).toBe('Fără variabile {x}');
    expect(formatTemplate('Lipsă {x}', { y: 1 })).toBe('Lipsă {x}');
    expect(formatTemplate('Zero {n}', { n: 0 })).toBe('Zero 0');
  });

  it('creează traducători independenți pe limbă', () => {
    const roT = createTranslator('ro');
    const enT = createTranslator('en');
    expect(roT('nav.home')).toBe('Acasă');
    expect(enT('nav.home')).toBe('Home');
    expect(roT('nav.home')).not.toBe(enT('nav.home'));
    expect(getDictionary('en')['nav.home']).toBe('Home');
    expect(getDictionary('ro')['nav.home']).toBe('Acasă');
    // fallback pentru o limbă necunoscută
    expect(getDictionary('fr' as 'ro')).toBe(ro);
  });

  it('include textele pentru notificări, iOS și PWA', () => {
    const keys: DictionaryKey[] = [
      'pwa.installTitle',
      'pwa.installButton',
      'pwa.iosHint',
      'pwa.iosSafariHint',
      'pwa.genericHint',
      'eventDetail.retryNotifications',
      'eventDetail.notifPending',
      'eventDetail.statusSkipped',
      'eventDetail.calendarSkipped',
    ];
    for (const key of keys) {
      expect((ro as Record<string, string>)[key], key).toBeTruthy();
      expect((en as Record<string, string>)[key], key).toBeTruthy();
    }
  });
});
