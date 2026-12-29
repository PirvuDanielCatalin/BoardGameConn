import { afterEach, describe, expect, it } from 'vitest';
import {
  buildEmailEventInfo,
  buildEventCalendarDescription,
  buildEventIcs,
  buildCalendarUrlForEvent,
  formatEventLocation,
  getEventPageUrl,
  getLocalizedGameNames,
} from '@/lib/event-content';
import { buildCancellationEmail, buildInviteEmail, formatEventDay, formatWhenLine } from '@/lib/email';
import { getNotificationTexts } from '@/lib/notification-texts';
import { getClientIp, checkRateLimit, resetRateLimits } from '@/lib/rate-limit';
import { buildWhatsAppCancelBody, buildWhatsAppInviteBody, buildWhatsAppUrl } from '@/lib/whatsapp';
import { GAMES } from '@/data/games';
import { makeEmailInfo, makeEvent, makeParticipant } from './fixtures';

afterEach(() => {
  resetRateLimits();
});

describe('conținutul notificărilor de eveniment', () => {
  it('localizează numele jocurilor și ignoră slugurile necunoscute', () => {
    expect(getLocalizedGameNames(['uno', 'carti-de-joc', 'nu-exista'], 'ro')).toEqual([
      'UNO',
      'Cărți de joc',
    ]);
    expect(getLocalizedGameNames(['uno', 'carti-de-joc', 'nu-exista'], 'en')).toEqual([
      'UNO',
      'Playing Cards',
    ]);
    expect(getLocalizedGameNames([], 'en')).toEqual([]);
  });

  it('construiește adresa evenimentului și locația completă', () => {
    expect(getEventPageUrl('evt_1', 'https://boardgameconn.ro/')).toBe(
      'https://boardgameconn.ro/evenimente/evt_1',
    );
    expect(formatEventLocation(makeEvent())).toBe('Acasă la Andrei, Str. Jocurilor 7, București');
    expect(formatEventLocation(makeEvent({ locationAddress: '' }))).toBe('Acasă la Andrei');
  });

  it('descrie evenimentul pentru Cal.com în limba evenimentului', () => {
    const ro = buildEventCalendarDescription(makeEvent(), ['UNO', 'Azul'], 'https://bgc.ro');
    expect(ro).toContain('Jocuri: UNO, Azul');
    expect(ro).toContain('Organizator: Andrei Popescu');
    expect(ro).toContain('Pagina evenimentului: https://bgc.ro/evenimente/evt_test_123');
    expect(ro).not.toContain('Meet');

    const en = buildEventCalendarDescription(
      makeEvent({ locale: 'en', description: '' }),
      ['UNO', 'Playing Cards'],
      'https://bgc.ro',
    );
    expect(en).toContain('Games: UNO, Playing Cards');
    expect(en).toContain('Organiser: Andrei Popescu');
    expect(en).toContain('Event page: https://bgc.ro/evenimente/evt_test_123');
  });

  it('construiește linkul de calendar cu jocuri și organizator', () => {
    const url = buildCalendarUrlForEvent(makeEvent(), ['UNO', 'Azul'], 'https://bgc.ro');
    const params = new URL(url).searchParams;
    expect(params.get('action')).toBe('TEMPLATE');
    expect(params.get('text')).toBe('Seară de jocuri');
    expect(params.get('dates')).toBe('20260115T170000Z/20260115T190000Z');
    expect(params.get('details')).toContain('UNO · Azul');
    expect(params.get('details')).toContain('Andrei Popescu');
    expect(params.get('details')).toContain('https://bgc.ro/evenimente/evt_test_123');
    expect(params.get('location')).toContain('Acasă la Andrei');
    expect(params.get('location')).not.toContain('Meet');
  });

  it('generează mesajul și linkul WhatsApp în română și engleză', () => {
    const ro = buildWhatsAppInviteBody(makeEvent());
    expect(ro).toContain('Invitație la „Seară de jocuri”');
    expect(ro).toContain('Acasă la Andrei');
    expect(ro).not.toContain('Meet');

    const en = buildWhatsAppInviteBody(makeEvent({ locale: 'en' }));
    expect(en).toContain('Invitation to “Seară de jocuri”');
    expect(en).toContain('Acasă la Andrei');
    expect(en).not.toContain('Meet');

    const cancelRo = buildWhatsAppCancelBody(makeEvent());
    expect(cancelRo).toContain('Eveniment anulat');
    expect(cancelRo).toContain('Seară de jocuri');
    expect(cancelRo).toContain('Acasă la Andrei');

    const cancelEn = buildWhatsAppCancelBody(makeEvent({ locale: 'en' }));
    expect(cancelEn).toContain('Event cancelled');
    expect(cancelEn).toContain('Seară de jocuri');
    expect(cancelEn).toContain('Acasă la Andrei');

    const url = buildWhatsAppUrl('+40 712 345 678', ro);
    expect(url).toBe(`https://wa.me/40712345678?text=${encodeURIComponent(ro)}`);
    expect(buildWhatsAppUrl('', ro)).toBeNull();
  });

  it('construiește fișierul ICS de invitație cu participanții cu email', () => {
    const event = makeEvent();
    const ics = buildEventIcs(event, ['UNO', 'Azul'], 'https://bgc.ro', {
      participants: [
        makeParticipant(),
        makeParticipant({ id: 'part_2', name: 'Ion Pop', email: 'ion@example.com' }),
        makeParticipant({ id: 'part_3', name: 'Fără Email', email: null }),
      ],
    });
    const unfolded = ics.replace(/\r\n /g, '');
    expect(unfolded).toContain('METHOD:PUBLISH');
    expect(unfolded).toContain('UID:boardgameconn-evt_test_123@boardgameconn');
    expect(unfolded).toContain('SUMMARY:Seară de jocuri');
    expect(unfolded).toContain('LOCATION:Acasă la Andrei\\, Str. Jocurilor 7\\, București');
    expect(unfolded).toContain('URL:https://bgc.ro/evenimente/evt_test_123');
    expect(unfolded).toContain('ORGANIZER;CN=Andrei Popescu:mailto:andrei@example.com');
    expect(unfolded).toContain('ATTENDEE;CN=Maria Ionescu;ROLE=REQ-PARTICIPANT;PARTSTAT=NEEDS-ACTION;RSVP=TRUE:mailto:maria@example.com');
    expect(unfolded).toContain('ATTENDEE;CN=Ion Pop;ROLE=REQ-PARTICIPANT;PARTSTAT=NEEDS-ACTION;RSVP=TRUE:mailto:ion@example.com');
    expect(unfolded).not.toContain('Fără Email');
    expect(unfolded).toContain('Jocuri: UNO\\, Azul');
    expect(unfolded).toContain('Organizator: Andrei Popescu');
    expect(unfolded).toContain('TRIGGER:-PT30M');
  });

  it('construiește ICS de anulare cu titlu prefixat și metodă CANCEL', () => {
    const ics = buildEventIcs(makeEvent({ locale: 'en' }), ['UNO'], 'https://bgc.ro', {
      variant: 'cancel',
    });
    const unfolded = ics.replace(/\r\n /g, '');
    expect(unfolded).toContain('METHOD:CANCEL');
    expect(unfolded).toContain('STATUS:CANCELLED');
    expect(unfolded).toContain('SEQUENCE:1');
    expect(unfolded).toContain('SUMMARY:Cancelled: Seară de jocuri');
    expect(unfolded).toContain('Games: UNO');

    const roCancel = buildEventIcs(makeEvent(), ['UNO'], 'https://bgc.ro', { variant: 'cancel' });
    expect(roCancel.replace(/\r\n /g, '')).toContain('SUMMARY:Anulat: Seară de jocuri');
  });

  it('construiește informațiile complete pentru email', () => {
    const info = buildEmailEventInfo(makeEvent(), ['uno', 'carti-de-joc'], 'https://bgc.ro');
    expect(info.games).toEqual(['UNO', 'Cărți de joc']);
    expect(info.eventUrl).toBe('https://bgc.ro/evenimente/evt_test_123');
    expect(info.calendarUrl).toContain('calendar.google.com');
    expect(info.eventUrl).toBe('https://bgc.ro/evenimente/evt_test_123');
  });

  it('formatează ziua și intervalul orar în email', () => {
    const info = makeEmailInfo();
    const roDay = formatEventDay(info.startsAt, info.timeZone, 'ro');
    const enDay = formatEventDay(info.startsAt, info.timeZone, 'en');
    expect(roDay).toContain('ianuarie');
    expect(enDay).toContain('January');
    expect(formatWhenLine({ ...info, locale: 'ro' })).toContain('19:00 – 21:00');
    expect(formatWhenLine({ ...info, locale: 'en' })).toContain('19:00 – 21:00');
  });

  it('generează emailul de invitație complet, cu butoane și ICS', () => {
    const info = makeEmailInfo();
    const ro = buildInviteEmail({ participantName: 'Maria', event: info });
    expect(ro.subject).toBe('Invitație: Seară de jocuri');
    expect(ro.html).toContain('Ai fost invitat(ă)!');
    expect(ro.html).toContain('Andrei Popescu te invită la „Seară de jocuri”.');
    expect(ro.html).not.toContain('Google Meet');
    expect(ro.html).toContain('Adaugă în calendarul tău');
    expect(ro.html).toContain(info.eventUrl);
    expect(ro.text).toContain('Maria');
    expect(ro.text).toContain('Jocuri: UNO · Azul');
    expect(ro.text).toContain('boardgameconn.ics');

    const en = buildInviteEmail({
      participantName: 'Maria',
      event: makeEmailInfo({
        locale: 'en',
        games: ['UNO', 'Playing Cards'],
        description: '',
      }),
    });
    expect(en.subject).toBe('Invitation: Seară de jocuri');
    expect(en.html).toContain('You are invited!');
    expect(en.html).toContain('Games');
    expect(en.html).not.toContain('Join on Google Meet');
    expect(en.text).toContain('Add to your calendar');

    const htmlLang = /<html lang="en">/.test(en.html);
    expect(htmlLang).toBe(true);
    expect(ro.html).toContain('<html lang="ro">');
  });

  it('generează emailul de anulare complet', () => {
    const info = makeEmailInfo();
    const ro = buildCancellationEmail({ participantName: 'Maria', event: info });
    expect(ro.subject).toBe('Anulat: Seară de jocuri');
    expect(ro.html).toContain('Eveniment anulat');
    expect(ro.html).toContain('a fost anulat de organizator');
    expect(ro.text).toContain('Eveniment anulat');

    const en = buildCancellationEmail({
      participantName: 'Maria',
      event: makeEmailInfo({ locale: 'en' }),
    });
    expect(en.subject).toBe('Cancelled: Seară de jocuri');
    expect(en.html).toContain('Event cancelled');
    expect(en.html).toContain('has been cancelled by the organiser');
    expect(en.text).toContain('Event cancelled');
    expect(en.text).toContain('The event “Seară de jocuri”');
  });

  it('expune textele de notificare în ambele limbi', () => {
    expect(Object.keys(getNotificationTexts('ro')).sort()).toEqual(
      Object.keys(getNotificationTexts('en')).sort(),
    );
    expect(getNotificationTexts('ro').emailHeading).not.toBe(getNotificationTexts('en').emailHeading);
    expect(getNotificationTexts('ro').whatsappCancel).toContain('{title}');
    expect(getNotificationTexts('en').whatsappCancel).toContain('{title}');
  });

  it('are date valide pentru toate jocurile folosite în notificări', () => {
    const names = getLocalizedGameNames(GAMES.map((game) => game.slug), 'ro');
    expect(names).toHaveLength(GAMES.length);
    expect(getLocalizedGameNames(GAMES.map((game) => game.slug), 'en')).toHaveLength(GAMES.length);
  });
});

describe('limitarea ratelor', () => {
  it('permite până la limită, apoi blochează cu retryAfter', () => {
    expect(checkRateLimit('test:ip', 2, 60_000)).toMatchObject({ ok: true, remaining: 1 });
    expect(checkRateLimit('test:ip', 2, 60_000)).toMatchObject({ ok: true, remaining: 0 });
    const blocked = checkRateLimit('test:ip', 2, 60_000);
    expect(blocked.ok).toBe(false);
    expect(blocked.remaining).toBe(0);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
    expect(blocked.retryAfterSeconds).toBeLessThanOrEqual(60);
    // Another key is not affected.
    expect(checkRateLimit('alt:ip', 2, 60_000).ok).toBe(true);
  });

  it('extrage IP-ul din x-forwarded-for sau x-real-ip', () => {
    expect(
      getClientIp(
        new Request('http://localhost/api/events', {
          headers: { 'x-forwarded-for': '203.0.113.7, 10.0.0.1' },
        }),
      ),
    ).toBe('203.0.113.7');
    expect(
      getClientIp(new Request('http://localhost/api/events', { headers: { 'x-real-ip': '198.51.100.4' } })),
    ).toBe('198.51.100.4');
    expect(getClientIp(new Request('http://localhost/api/events'))).toBe('local');
  });

  it('resetează starea între scenarii', () => {
    checkRateLimit('reset:test', 1, 60_000);
    expect(checkRateLimit('reset:test', 1, 60_000).ok).toBe(false);
    resetRateLimits();
    expect(checkRateLimit('reset:test', 1, 60_000).ok).toBe(true);
  });
});
