import { describe, expect, it } from 'vitest';
import {
  buildGoogleCalendarUrl,
  encodeIcsBase64,
  escapeIcsText,
  foldIcsLine,
  formatIcsUtc,
  generateIcs,
} from '@/lib/ics';

describe('fișiere ICS și linkuri Google Calendar', () => {
  it('formatează datele în UTC conform RFC 5545', () => {
    expect(formatIcsUtc(new Date('2026-01-15T17:00:00.000Z'))).toBe('20260115T170000Z');
    expect(formatIcsUtc('2026-07-15T16:05:09.000Z')).toBe('20260715T160509Z');
    expect(() => formatIcsUtc(new Date('invalid'))).toThrow();
  });

  it('escapează caracterele speciale ICS', () => {
    expect(escapeIcsText('Sală, joc; test\\linie\nnouă')).toBe(
      'Sală\\, joc\\; test\\\\linie\\nnouă',
    );
    expect(escapeIcsText('fără caractere speciale')).toBe('fără caractere speciale');
  });

  it('împachetează liniile lungi la maximum 75 de octeți UTF-8', () => {
    const short = 'SUMMARY:Jocuri';
    expect(foldIcsLine(short)).toBe(short);

    const long = `DESCRIPTION:${'ă'.repeat(80)}`;
    const folded = foldIcsLine(long);
    const lines = folded.split('\r\n');
    expect(lines.length).toBeGreaterThan(1);
    for (const line of lines) {
      expect(Buffer.byteLength(line, 'utf8')).toBeLessThanOrEqual(75);
    }
    for (let index = 1; index < lines.length; index += 1) {
      expect(lines[index]!.startsWith(' ')).toBe(true);
    }
    expect(folded.replace(/\r\n /g, '')).toBe(long);
  });

  it('generează o invitație ICS completă cu participanți și alarmă', () => {
    const ics = generateIcs({
      uid: 'boardgameconn-evt_1@boardgameconn',
      title: 'Seară UNO, Azul; & joacă',
      description: 'Linia 1\nLinia 2',
      location: 'Acasă, București',
      startsAt: '2026-01-15T17:00:00.000Z',
      endsAt: '2026-01-15T19:00:00.000Z',
      url: 'https://boardgameconn.example.com/evenimente/evt_1',
      organizer: { name: 'Andrei Popescu', email: 'andrei@example.com' },
      attendees: [
        { email: 'maria@example.com', name: 'Maria Ionescu' },
        { email: 'ion@example.com' },
        { email: '' },
      ],
      createdAt: '2026-01-01T10:00:00.000Z',
      reminderMinutes: 30,
    });

    const unfolded = ics.replace(/\r\n /g, '');
    expect(unfolded.endsWith('\r\n')).toBe(true);
    expect(unfolded).toContain('BEGIN:VCALENDAR\r\nVERSION:2.0');
    expect(unfolded).toContain('METHOD:PUBLISH');
    expect(unfolded).toContain('BEGIN:VEVENT');
    expect(unfolded).toContain('UID:boardgameconn-evt_1@boardgameconn');
    expect(unfolded).toContain('DTSTAMP:20260101T100000Z');
    expect(unfolded).toContain('DTSTART:20260115T170000Z');
    expect(unfolded).toContain('DTEND:20260115T190000Z');
    expect(unfolded).toContain('SUMMARY:Seară UNO\\, Azul\\; & joacă');
    expect(unfolded).toContain('DESCRIPTION:Linia 1\\nLinia 2');
    expect(unfolded).toContain('LOCATION:Acasă\\, București');
    expect(unfolded).toContain('URL:https://boardgameconn.example.com/evenimente/evt_1');
    expect(unfolded).toContain('ORGANIZER;CN=Andrei Popescu:mailto:andrei@example.com');
    expect(unfolded).toContain('ATTENDEE;CN=Maria Ionescu;ROLE=REQ-PARTICIPANT;PARTSTAT=NEEDS-ACTION;RSVP=TRUE:mailto:maria@example.com');
    expect(unfolded).toContain('ATTENDEE;ROLE=REQ-PARTICIPANT;PARTSTAT=NEEDS-ACTION;RSVP=TRUE:mailto:ion@example.com');
    expect(unfolded).not.toContain('mailto:;');
    expect(unfolded).toContain('STATUS:CONFIRMED');
    expect(unfolded).toContain('SEQUENCE:0');
    expect(unfolded).toContain('BEGIN:VALARM');
    expect(unfolded).toContain('TRIGGER:-PT30M');
    expect(unfolded).toContain('END:VCALENDAR');

    const lines = ics.split('\r\n').filter(Boolean);
    for (const line of lines) {
      expect(Buffer.byteLength(line, 'utf8')).toBeLessThanOrEqual(75);
    }
  });

  it('generează anularea ICS cu metodă CANCEL și STATUS:CANCELLED', () => {
    const ics = generateIcs({
      uid: 'uid-1',
      title: 'Anulat: Seară de jocuri',
      startsAt: '2026-01-15T17:00:00.000Z',
      endsAt: '2026-01-15T19:00:00.000Z',
      method: 'CANCEL',
      sequence: 1,
      createdAt: '2026-01-02T10:00:00.000Z',
    });
    expect(ics).toContain('METHOD:CANCEL');
    expect(ics).toContain('STATUS:CANCELLED');
    expect(ics).toContain('SEQUENCE:1');
    expect(ics).toContain('SUMMARY:Anulat: Seară de jocuri');
    expect(ics).not.toContain('BEGIN:VALARM');
  });

  it('construiește linkul Google Calendar precompletat', () => {
    const url = buildGoogleCalendarUrl({
      title: 'Seară de jocuri',
      details: 'Jucăm UNO & Azul',
      location: 'Acasă, București',
      startsAt: '2026-01-15T17:00:00.000Z',
      endsAt: '2026-01-15T19:00:00.000Z',
    });
    expect(url.startsWith('https://calendar.google.com/calendar/render?')).toBe(true);
    const params = new URL(url).searchParams;
    expect(params.get('action')).toBe('TEMPLATE');
    expect(params.get('text')).toBe('Seară de jocuri');
    expect(params.get('dates')).toBe('20260115T170000Z/20260115T190000Z');
    expect(params.get('details')).toBe('Jucăm UNO & Azul');
    expect(params.get('location')).toBe('Acasă, București');
  });

  it('codifică ICS în base64 pentru atașamente de email', () => {
    const ics = generateIcs({
      uid: 'uid-base64',
      title: 'Test',
      startsAt: '2026-01-15T17:00:00.000Z',
      endsAt: '2026-01-15T19:00:00.000Z',
    });
    const encoded = encodeIcsBase64(ics);
    const decoded = Buffer.from(encoded, 'base64').toString('utf8');
    expect(decoded).toBe(ics);
    expect(decoded).toContain('BEGIN:VCALENDAR');
  });
});
