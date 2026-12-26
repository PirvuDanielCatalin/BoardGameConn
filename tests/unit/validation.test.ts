import { describe, expect, it } from 'vitest';
import {
  MAX_GAMES_PER_EVENT,
  MAX_PARTICIPANTS,
  createValidation,
  firstZodMessage,
  isValidEmail,
  isValidHttpUrl,
  isValidPhone,
  normalizePhone,
  summarizeZodIssues,
} from '@/lib/validation';

function makeValidPayload(overrides: Record<string, unknown> = {}) {
  return {
    title: 'Seară de jocuri',
    description: 'Jucăm UNO și Azul',
    date: '2026-02-20',
    time: '19:00',
    durationMinutes: 120,
    timeZone: 'Europe/Bucharest',
    locationName: 'Acasă la Andrei',
    locationAddress: 'Str. Exemplu 7, București',
    meetLink: 'https://meet.google.com/abc-defg-hij',
    isPublic: true,
    sendInvites: true,
    organizerName: 'Andrei Popescu',
    organizerEmail: 'Andrei@Example.com',
    games: ['uno', 'azul'],
    participants: [{ name: 'Maria Ionescu', email: 'Maria@Example.com', phone: '0712 345 678' }],
    ...overrides,
  };
}

describe('validarea formularelor de eveniment (RO/EN)', () => {
  it('normalizează telefoanele românești și internaționale', () => {
    expect(normalizePhone('0712 345 678')).toBe('+40712345678');
    expect(normalizePhone('0712-345-678')).toBe('+40712345678');
    expect(normalizePhone('(0712) 345 678')).toBe('+40712345678');
    expect(normalizePhone('0040 712 345 678')).toBe('+40712345678');
    expect(normalizePhone('+40 712 345 678')).toBe('+40712345678');
    expect(isValidPhone('0712 345 678')).toBe(true);
    expect(isValidPhone('+1 555 123 4567')).toBe(true);
    expect(isValidPhone('123')).toBe(false);
    expect(isValidPhone('abc')).toBe(false);
  });

  it('validează emailurile și URL-urile HTTP(S)', () => {
    expect(isValidEmail('ana@example.com')).toBe(true);
    expect(isValidEmail(' ana@example.ro ')).toBe(true);
    expect(isValidEmail('ana@example')).toBe(false);
    expect(isValidEmail('ana example.com')).toBe(false);
    expect(isValidHttpUrl('https://meet.google.com/abc')).toBe(true);
    expect(isValidHttpUrl('http://localhost:3000')).toBe(true);
    expect(isValidHttpUrl('javascript:alert(1)')).toBe(false);
    expect(isValidHttpUrl('nu-e-url')).toBe(false);
  });

  it('acceptă un eveniment complet valid și normalizează datele', () => {
    const schema = createValidation('ro').eventInputSchema;
    const parsed = schema.safeParse(makeValidPayload());
    expect(parsed.success).toBe(true);
    if (!parsed.success) return;
    expect(parsed.data.title).toBe('Seară de jocuri');
    expect(parsed.data.organizerEmail).toBe('andrei@example.com');
    expect(parsed.data.participants[0]?.email).toBe('maria@example.com');
    expect(parsed.data.participants[0]?.phone).toBe('+40712345678');
    expect(parsed.data.games).toEqual(['uno', 'azul']);
  });

  it('localizează mesajele de eroare în română și engleză', () => {
    const ro = createValidation('ro').eventInputSchema.safeParse(makeValidPayload({ title: '' }));
    const en = createValidation('en').eventInputSchema.safeParse(makeValidPayload({ title: '' }));

    expect(ro.success).toBe(false);
    expect(en.success).toBe(false);
    if (ro.success || en.success) return;

    const roTitle = ro.error.issues.find((issue) => issue.path[0] === 'title');
    const enTitle = en.error.issues.find((issue) => issue.path[0] === 'title');
    expect(roTitle?.message).toContain('Titlul');
    expect(enTitle?.message).toContain('The title');
    expect(roTitle?.message).not.toBe(enTitle?.message);

    const enGame = createValidation('en').eventInputSchema.safeParse(makeValidPayload({ games: [] }));
    expect(enGame.success).toBe(false);
    if (!enGame.success) {
      expect(enGame.error.issues.some((issue) => issue.message.includes('Choose at least one game'))).toBe(true);
    }
  });

  it('cere fiecărui participant nume și cel puțin un mijloc de contact', () => {
    const schema = createValidation('en').eventInputSchema;
    const missingContact = schema.safeParse(
      makeValidPayload({ participants: [{ name: 'Maria Ionescu', email: '', phone: '' }] }),
    );
    expect(missingContact.success).toBe(false);
    if (!missingContact.success) {
      const issue = missingContact.error.issues.find((item) => item.path.join('.') === 'participants.0.email');
      expect(issue?.message).toContain('Fill in at least an email or a phone number for Maria Ionescu');
    }

    const roMissingContact = createValidation('ro').eventInputSchema.safeParse(
      makeValidPayload({ participants: [{ name: 'Maria Ionescu' }] }),
    );
    expect(roMissingContact.success).toBe(false);
    if (!roMissingContact.success) {
      expect(roMissingContact.error.issues.some((issue) => issue.message.includes('Completează cel puțin emailul sau telefonul pentru Maria Ionescu'))).toBe(true);
    }

    const phoneOnly = schema.safeParse(
      makeValidPayload({ participants: [{ name: 'Ion Pop', phone: '0722123456' }] }),
    );
    expect(phoneOnly.success).toBe(true);
    if (phoneOnly.success) {
      expect(phoneOnly.data.participants[0]?.phone).toBe('+40722123456');
      expect(phoneOnly.data.participants[0]?.email).toBeUndefined();
    }

    const shortName = schema.safeParse(
      makeValidPayload({ participants: [{ name: 'A', email: 'a@example.com' }] }),
    );
    expect(shortName.success).toBe(false);
  });

  it('respinge emailuri, telefoane, linkuri Meet și fusuri orare invalide', () => {
    const schema = createValidation('ro').eventInputSchema;

    const badEmail = schema.safeParse(
      makeValidPayload({ participants: [{ name: 'Maria Ionescu', email: 'nu-e-email' }] }),
    );
    expect(badEmail.success).toBe(false);
    if (!badEmail.success) {
      expect(badEmail.error.issues.some((issue) => issue.message === 'Adresa de email nu este validă.')).toBe(true);
    }

    const badPhone = schema.safeParse(
      makeValidPayload({ participants: [{ name: 'Maria Ionescu', phone: '12' }] }),
    );
    expect(badPhone.success).toBe(false);

    const badMeet = schema.safeParse(makeValidPayload({ meetLink: 'https://' }));
    expect(badMeet.success).toBe(false);

    const badZone = schema.safeParse(makeValidPayload({ timeZone: 'Nu/Exista' }));
    expect(badZone.success).toBe(false);

    const blankMeet = schema.safeParse(makeValidPayload({ meetLink: '   ' }));
    expect(blankMeet.success).toBe(true);
    if (blankMeet.success) expect(blankMeet.data.meetLink).toBeUndefined();

    const blankOrganizer = schema.safeParse(makeValidPayload({ organizerName: '', organizerEmail: '' }));
    expect(blankOrganizer.success).toBe(true);
    if (blankOrganizer.success) {
      expect(blankOrganizer.data.organizerName).toBeUndefined();
      expect(blankOrganizer.data.organizerEmail).toBeUndefined();
    }
  });

  it('respinge jocurile duplicate, necunoscute sau prea numeroase', () => {
    const schema = createValidation('ro').eventInputSchema;
    expect(schema.safeParse(makeValidPayload({ games: ['uno', 'uno'] })).success).toBe(false);
    expect(schema.safeParse(makeValidPayload({ games: ['nu-exista'] })).success).toBe(false);
    expect(schema.safeParse(makeValidPayload({ games: [] })).success).toBe(false);

    const manyGames = Array.from({ length: MAX_GAMES_PER_EVENT }, (_, index) => `joc-${index}`);
    expect(schema.safeParse(makeValidPayload({ games: manyGames })).success).toBe(false);
  });

  it('limitează durata, participanții și textul', () => {
    const schema = createValidation('ro').eventInputSchema;
    expect(schema.safeParse(makeValidPayload({ durationMinutes: 10 })).success).toBe(false);
    expect(schema.safeParse(makeValidPayload({ durationMinutes: 900 })).success).toBe(false);
    expect(schema.safeParse(makeValidPayload({ durationMinutes: 15 })).success).toBe(true);
    expect(schema.safeParse(makeValidPayload({ durationMinutes: 720 })).success).toBe(true);
    expect(schema.safeParse(makeValidPayload({ participants: [] })).success).toBe(false);
    expect(schema.safeParse(makeValidPayload({ title: 'ab' })).success).toBe(false);
    expect(schema.safeParse(makeValidPayload({ description: 'x'.repeat(801) })).success).toBe(false);
    expect(MAX_PARTICIPANTS).toBe(40);

    const manyParticipants = Array.from({ length: MAX_PARTICIPANTS + 1 }, (_, index) => ({
      name: `Participant ${index}`,
      email: `p${index}@example.com`,
    }));
    expect(schema.safeParse(makeValidPayload({ participants: manyParticipants })).success).toBe(false);
  });

  it('respinge datele calendaristice invalide și orele inexistente DST', () => {
    const schema = createValidation('ro').eventInputSchema;
    expect(schema.safeParse(makeValidPayload({ date: '2026-02-30' })).success).toBe(false);
    expect(schema.safeParse(makeValidPayload({ date: '20-02-2026' })).success).toBe(false);
    expect(schema.safeParse(makeValidPayload({ time: '25:00' })).success).toBe(false);

    const dst = schema.safeParse(makeValidPayload({ date: '2026-03-29', time: '03:30' }));
    expect(dst.success).toBe(false);
    if (!dst.success) {
      expect(dst.error.issues.some((issue) => issue.path[0] === 'time')).toBe(true);
    }
  });

  it('localizează erorile de dată/oră și nu adaugă erori în oglindă pentru format invalid', () => {
    const en = createValidation('en').eventInputSchema;

    const badCalendarDate = en.safeParse(makeValidPayload({ date: '2026-02-30' }));
    expect(badCalendarDate.success).toBe(false);
    if (!badCalendarDate.success) {
      const issue = badCalendarDate.error.issues.find((item) => item.path.join('.') === 'date');
      expect(issue?.message).toBe('The entered date does not exist in the calendar.');
    }

    const dst = en.safeParse(makeValidPayload({ date: '2026-03-29', time: '03:30' }));
    expect(dst.success).toBe(false);
    if (!dst.success) {
      const issue = dst.error.issues.find((item) => item.path.join('.') === 'time');
      expect(issue?.message).toContain('daylight saving time');
    }

    const missingDate = en.safeParse(makeValidPayload({ date: '', time: '19:00' }));
    expect(missingDate.success).toBe(false);
    if (!missingDate.success) {
      expect(missingDate.error.issues.some((item) => item.path.join('.') === 'date')).toBe(true);
      expect(missingDate.error.issues.some((item) => item.path.join('.') === 'time')).toBe(false);
    }
  });

  it('expune utilitare pentru rezumarea erorilor zod', () => {
    const result = createValidation('en').eventInputSchema.safeParse(makeValidPayload({ title: '' }));
    expect(result.success).toBe(false);
    if (result.success) return;
    const summary = summarizeZodIssues(result.error);
    expect(summary[0]).toEqual(expect.objectContaining({ path: 'title' }));
    expect(summary[0]?.message).toContain('The title');
    expect(firstZodMessage(result.error, 'en')).toContain('The title');
    expect(firstZodMessage(result.error, 'ro')).toContain('The title');
  });
});
