import { z } from 'zod';
import type { Locale } from '../i18n/config';
import { GAMES, isValidGameSlug } from '../data/games';
import { isValidTimeZone, parseDateParts, zonedDateTimeToUtc } from './timezone';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

export const MAX_PARTICIPANTS = 40;
export const MAX_GAMES_PER_EVENT = GAMES.length;

interface ValidationMessages {
  participantNameMin: string;
  participantNameMax: string;
  emailInvalid: string;
  phoneInvalid: string;
  participantNeedsContact: (name: string) => string;
  meetLinkInvalid: string;
  meetLinkMax: string;
  titleMin: string;
  titleMax: string;
  descriptionMax: string;
  dateFormat: string;
  dateInvalid: string;
  timeFormat: string;
  timeDst: string;
  durationInt: string;
  durationMin: string;
  durationMax: string;
  timeZoneInvalid: string;
  locationMin: string;
  locationMax: string;
  addressMax: string;
  organizerNameMin: string;
  organizerNameMax: string;
  gameUnknown: string;
  gamesMin: string;
  gamesMax: string;
  gamesUnique: string;
  participantsMin: string;
  participantsMax: string;
  invalidData: string;
}

const VALIDATION_MESSAGES: Record<Locale, ValidationMessages> = {
  ro: {
    participantNameMin: 'Numele participantului trebuie să aibă cel puțin 2 caractere.',
    participantNameMax: 'Numele participantului este prea lung.',
    emailInvalid: 'Adresa de email nu este validă.',
    phoneInvalid: 'Numărul de telefon nu este valid (ex. +40712345678).',
    participantNeedsContact: (name) => `Completează cel puțin emailul sau telefonul pentru ${name}.`,
    meetLinkInvalid: 'Linkul Meet trebuie să fie un URL valid care începe cu http:// sau https://.',
    meetLinkMax: 'Linkul este prea lung.',
    titleMin: 'Titlul trebuie să aibă cel puțin 3 caractere.',
    titleMax: 'Titlul poate avea maximum 90 de caractere.',
    descriptionMax: 'Descrierea poate avea maximum 800 de caractere.',
    dateFormat: 'Data trebuie să fie în format AAAA-LL-ZZ.',
    dateInvalid: 'Data introdusă nu există în calendar.',
    timeFormat: 'Ora trebuie să fie în format HH:MM.',
    timeDst: 'Ora selectată nu există în fusul orar ales (posibil din cauza schimbării orei de vară). Alege altă oră.',
    durationInt: 'Durata trebuie să fie un număr întreg de minute.',
    durationMin: 'Evenimentul trebuie să dureze cel puțin 15 minute.',
    durationMax: 'Evenimentul poate dura maximum 12 ore.',
    timeZoneInvalid: 'Fusul orar selectat nu este valid.',
    locationMin: 'Locul trebuie să aibă cel puțin 2 caractere.',
    locationMax: 'Locul poate avea maximum 120 de caractere.',
    addressMax: 'Adresa poate avea maximum 200 de caractere.',
    organizerNameMin: 'Numele organizatorului trebuie să aibă cel puțin 2 caractere.',
    organizerNameMax: 'Numele organizatorului este prea lung.',
    gameUnknown: 'Joc necunoscut selectat.',
    gamesMin: 'Alege cel puțin un joc pentru eveniment.',
    gamesMax: `Poți alege maximum ${MAX_GAMES_PER_EVENT} jocuri.`,
    gamesUnique: 'Jocurile selectate trebuie să fie unice.',
    participantsMin: 'Adaugă cel puțin un participant.',
    participantsMax: `Poți adăuga maximum ${MAX_PARTICIPANTS} participanți.`,
    invalidData: 'Datele trimise nu sunt valide.',
  },
  en: {
    participantNameMin: 'The participant’s name must be at least 2 characters long.',
    participantNameMax: 'The participant’s name is too long.',
    emailInvalid: 'This email address is not valid.',
    phoneInvalid: 'This phone number is not valid (e.g. +40712345678).',
    participantNeedsContact: (name) => `Fill in at least an email or a phone number for ${name}.`,
    meetLinkInvalid: 'The Meet link must be a valid URL starting with http:// or https://.',
    meetLinkMax: 'The link is too long.',
    titleMin: 'The title must be at least 3 characters long.',
    titleMax: 'The title can be at most 90 characters long.',
    descriptionMax: 'The description can be at most 800 characters long.',
    dateFormat: 'The date must be in YYYY-MM-DD format.',
    dateInvalid: 'The entered date does not exist in the calendar.',
    timeFormat: 'The time must be in HH:MM format.',
    timeDst: 'The selected time does not exist in the chosen time zone (possibly due to daylight saving time). Choose another time.',
    durationInt: 'The duration must be a whole number of minutes.',
    durationMin: 'The event must last at least 15 minutes.',
    durationMax: 'The event can last at most 12 hours.',
    timeZoneInvalid: 'The selected time zone is not valid.',
    locationMin: 'The place must be at least 2 characters long.',
    locationMax: 'The place can be at most 120 characters long.',
    addressMax: 'The address can be at most 200 characters long.',
    organizerNameMin: 'The organiser’s name must be at least 2 characters long.',
    organizerNameMax: 'The organiser’s name is too long.',
    gameUnknown: 'Unknown game selected.',
    gamesMin: 'Choose at least one game for the event.',
    gamesMax: `You can choose at most ${MAX_GAMES_PER_EVENT} games.`,
    gamesUnique: 'The selected games must be unique.',
    participantsMin: 'Add at least one participant.',
    participantsMax: `You can add at most ${MAX_PARTICIPANTS} participants.`,
    invalidData: 'The submitted data is not valid.',
  },
};

function emptyToUndefined(value: unknown): unknown {
  if (typeof value === 'string' && value.trim() === '') return undefined;
  return value;
}

/** Curăță numărul și îl aduce la format E.164 acolo unde este evident (ex. 07xx -> +407xx). */
export function normalizePhone(raw: string): string {
  let value = raw.trim().replace(/[\s\-().]/g, '');
  if (value.startsWith('00')) value = '+' + value.slice(2);
  if (/^0[0-9]{9}$/.test(value)) value = '+40' + value.slice(1);
  return value;
}

export function isValidPhone(raw: string): boolean {
  const normalized = normalizePhone(raw);
  return /^\+[1-9][0-9]{7,14}$/.test(normalized);
}

export function isValidEmail(raw: string): boolean {
  return EMAIL_RE.test(raw.trim());
}

export function isValidHttpUrl(raw: string): boolean {
  try {
    const url = new URL(raw);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Construiește schemele zod pentru limba cerută. Mesajele de eroare sunt localizate,
 * iar clientul trimite limba prin headerul `x-bgc-locale`.
 */
export function createValidation(locale: Locale = 'ro') {
  const m = VALIDATION_MESSAGES[locale] ?? VALIDATION_MESSAGES.ro;
  const fallbackName = locale === 'en' ? 'this participant' : 'acest participant';

  const optionalEmailSchema = z.preprocess(
    emptyToUndefined,
    z
      .string()
      .trim()
      .toLowerCase()
      .refine(isValidEmail, m.emailInvalid)
      .optional(),
  );

  const optionalPhoneSchema = z.preprocess(
    emptyToUndefined,
    z
      .string()
      .trim()
      .refine(isValidPhone, m.phoneInvalid)
      .transform((value) => normalizePhone(value))
      .optional(),
  );

  const participantInputSchema = z
    .object({
      name: z.string().trim().min(2, m.participantNameMin).max(80, m.participantNameMax),
      email: optionalEmailSchema,
      phone: optionalPhoneSchema,
    })
    .superRefine((participant, ctx) => {
      if (!participant.email && !participant.phone) {
        ctx.addIssue({
          code: 'custom',
          message: m.participantNeedsContact(participant.name?.trim() || fallbackName),
          path: ['email'],
        });
      }
    });

  const optionalMeetLinkSchema = z.preprocess(
    emptyToUndefined,
    z
      .string()
      .trim()
      .refine(isValidHttpUrl, m.meetLinkInvalid)
      .refine((value) => value.length <= 500, m.meetLinkMax)
      .optional(),
  );

  const eventInputSchema = z
    .object({
      title: z.string().trim().min(3, m.titleMin).max(90, m.titleMax),
      description: z.string().trim().max(800, m.descriptionMax).optional().default(''),
      date: z.string().trim().regex(DATE_RE, m.dateFormat),
      time: z.string().trim().regex(TIME_RE, m.timeFormat),
      durationMinutes: z.coerce
        .number()
        .int(m.durationInt)
        .min(15, m.durationMin)
        .max(720, m.durationMax),
      timeZone: z.string().trim().refine(isValidTimeZone, m.timeZoneInvalid),
      locationName: z.string().trim().min(2, m.locationMin).max(120, m.locationMax),
      locationAddress: z.string().trim().max(200, m.addressMax).optional().default(''),
      meetLink: optionalMeetLinkSchema,
      isPublic: z.boolean().optional().default(true),
      sendInvites: z.boolean().optional().default(true),
      organizerName: z.preprocess(
        emptyToUndefined,
        z
          .string()
          .trim()
          .min(2, m.organizerNameMin)
          .max(80, m.organizerNameMax)
          .optional(),
      ),
      organizerEmail: optionalEmailSchema,
      games: z
        .array(z.string().trim().refine(isValidGameSlug, m.gameUnknown))
        .min(1, m.gamesMin)
        .max(MAX_GAMES_PER_EVENT, m.gamesMax)
        .refine((games) => new Set(games).size === games.length, m.gamesUnique),
      participants: z
        .array(participantInputSchema)
        .min(1, m.participantsMin)
        .max(MAX_PARTICIPANTS, m.participantsMax),
    })
    .superRefine((value, ctx) => {
      // Formatul de bază și fusul orar sunt validate de câmpurile individuale.
      if (!DATE_RE.test(value.date) || !TIME_RE.test(value.time) || !isValidTimeZone(value.timeZone)) {
        return;
      }
      try {
        parseDateParts(value.date);
      } catch {
        ctx.addIssue({ code: 'custom', path: ['date'], message: m.dateInvalid });
        return;
      }
      try {
        zonedDateTimeToUtc(value.date, value.time, value.timeZone);
      } catch {
        ctx.addIssue({ code: 'custom', path: ['time'], message: m.timeDst });
      }
    });

  return { participantInputSchema, eventInputSchema };
}

// Schemele implicite (română) — păstrate pentru compatibilitate și testele existente.
const defaultValidation = createValidation('ro');
export const participantInputSchema = defaultValidation.participantInputSchema;
export const eventInputSchema = defaultValidation.eventInputSchema;

export type ParticipantInput = z.infer<typeof participantInputSchema>;
export type EventInput = z.infer<typeof eventInputSchema>;

export interface IssueSummary {
  path: string;
  message: string;
}

export function summarizeZodIssues(error: z.ZodError): IssueSummary[] {
  return error.issues.map((issue) => ({
    path: issue.path.join('.'),
    message: issue.message,
  }));
}

export function firstZodMessage(error: z.ZodError, locale: Locale = 'ro'): string {
  return error.issues[0]?.message ?? VALIDATION_MESSAGES[locale].invalidData;
}

export function isEventInput(value: unknown): value is EventInput {
  return eventInputSchema.safeParse(value).success;
}

/** Calculează începutul și sfârșitul evenimentului în UTC, din câmpurile local-date/time + fus orar. */
export function computeEventWindow(input: Pick<EventInput, 'date' | 'time' | 'timeZone' | 'durationMinutes'>): {
  startsAt: Date;
  endsAt: Date;
} {
  const startsAt = zonedDateTimeToUtc(input.date, input.time, input.timeZone);
  const endsAt = new Date(startsAt.getTime() + input.durationMinutes * 60_000);
  return { startsAt, endsAt };
}
