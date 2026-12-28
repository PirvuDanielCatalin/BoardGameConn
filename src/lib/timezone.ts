import { INTL_LOCALES, type Locale } from '../i18n/config';

export const DEFAULT_TIME_ZONE = 'Europe/Bucharest';

export const COMMON_TIME_ZONES: { value: string; label: string }[] = [
  { value: 'Europe/Bucharest', label: 'București (Europe/Bucharest)' },
  { value: 'Europe/Chisinau', label: 'Chișinău (Europe/Chisinau)' },
  { value: 'Europe/London', label: 'Londra (Europe/London)' },
  { value: 'Europe/Paris', label: 'Paris / Berlin (Europe/Paris)' },
  { value: 'Europe/Rome', label: 'Roma (Europe/Rome)' },
  { value: 'Europe/Madrid', label: 'Madrid (Europe/Madrid)' },
  { value: 'Europe/Athens', label: 'Atena (Europe/Athens)' },
  { value: 'UTC', label: 'UTC' },
  { value: 'America/New_York', label: 'New York (America/New_York)' },
  { value: 'America/Chicago', label: 'Chicago (America/Chicago)' },
  { value: 'America/Los_Angeles', label: 'Los Angeles (America/Los_Angeles)' },
  { value: 'Asia/Dubai', label: 'Dubai (Asia/Dubai)' },
  { value: 'Asia/Tokyo', label: 'Tokyo (Asia/Tokyo)' },
];

export function isValidTimeZone(timeZone: string): boolean {
  if (!timeZone || typeof timeZone !== 'string') return false;
  try {
    new Intl.DateTimeFormat('en-US', { timeZone }).format(new Date());
    return true;
  } catch {
    return false;
  }
}

export function detectBrowserTimeZone(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && isValidTimeZone(tz)) return tz;
  } catch {
    // ignore
  }
  return DEFAULT_TIME_ZONE;
}

interface DateTimeParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
}

function getDateTimeParts(date: Date, timeZone: string): DateTimeParts {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
  const parts = formatter.formatToParts(date);
  const map: Record<string, number> = {};
  for (const part of parts) {
    if (part.type !== 'literal') map[part.type] = Number(part.value);
  }
  return {
    year: map.year,
    month: map.month,
    day: map.day,
    hour: map.hour === 24 ? 0 : map.hour,
    minute: map.minute,
    second: map.second,
  };
}

/**
 * The difference between the local time in `timeZone` and UTC, in milliseconds, for a given moment.
 * Example: Europe/Bucharest in summer => +3h => 10800000.
 */
export function getTimeZoneOffsetMs(date: Date, timeZone: string): number {
  const parts = getDateTimeParts(date, timeZone);
  const asUtc = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
  const truncated = Math.floor(date.getTime() / 1000) * 1000;
  return asUtc - truncated;
}

export function parseDateParts(dateStr: string): { year: number; month: number; day: number } {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!match) throw new Error('Data trebuie să fie în format AAAA-LL-ZZ.');
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const check = new Date(Date.UTC(year, month - 1, day));
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    throw new Error('Data introdusă nu există în calendar.');
  }
  return { year, month, day };
}

export function parseTimeParts(timeStr: string): { hour: number; minute: number } {
  const match = /^(\d{2}):(\d{2})$/.exec(timeStr);
  if (!match) throw new Error('Ora trebuie să fie în format HH:MM.');
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  if (hour > 23 || minute > 59) throw new Error('Ora introdusă nu este validă.');
  return { hour, minute };
}

/**
 * Converts a local date and time from an IANA time zone into a UTC moment.
 * Handles daylight saving changes (DST). Throws an error for non-existent times
 * (e.g. 02:30 on the night of the switch to summer time) and for invalid dates.
 */
export function zonedDateTimeToUtc(dateStr: string, timeStr: string, timeZone: string): Date {
  if (!isValidTimeZone(timeZone)) throw new Error('Fusul orar selectat nu este valid.');
  const { year, month, day } = parseDateParts(dateStr);
  const { hour, minute } = parseTimeParts(timeStr);

  const wallClockAsUtc = Date.UTC(year, month - 1, day, hour, minute, 0, 0);

  // Two iterations are enough to stabilize the offset around time changes.
  let guess = wallClockAsUtc - getTimeZoneOffsetMs(new Date(wallClockAsUtc), timeZone);
  const secondOffset = getTimeZoneOffsetMs(new Date(guess), timeZone);
  guess = wallClockAsUtc - secondOffset;

  // Verify that the resulting local time is exactly the one requested (catches non-existent DST times).
  const parts = getDateTimeParts(new Date(guess), timeZone);
  if (
    parts.year !== year ||
    parts.month !== month ||
    parts.day !== day ||
    parts.hour !== hour ||
    parts.minute !== minute
  ) {
    throw new Error(
      'Ora selectată nu există în fusul orar ales (posibil din cauza schimbării orei de vară). Alege altă oră.',
    );
  }

  return new Date(guess);
}

export function addMinutes(date: Date, minutes: number): Date {
  return new Date(date.getTime() + minutes * 60_000);
}

export interface ZonedDateTimeParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  weekdayShort: string;
  monthShort: string;
}

export function getZonedParts(isoDate: string | Date, timeZone: string, locale: Locale = 'ro'): ZonedDateTimeParts {
  const date = typeof isoDate === 'string' ? new Date(isoDate) : isoDate;
  const formatter = new Intl.DateTimeFormat(INTL_LOCALES[locale], {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
  });
  const parts: Record<string, string> = {};
  for (const part of formatter.formatToParts(date)) {
    if (part.type !== 'literal') parts[part.type] = part.value.replace('.', '');
  }
  return {
    year: Number(parts.year),
    month: Number(getDateTimeParts(date, timeZone).month),
    day: Number(getDateTimeParts(date, timeZone).day),
    hour: getDateTimeParts(date, timeZone).hour,
    minute: getDateTimeParts(date, timeZone).minute,
    weekdayShort: parts.weekday ?? '',
    monthShort: parts.month ?? '',
  };
}

export function formatTimeInTimeZone(isoDate: string | Date, timeZone: string, locale: Locale = 'ro'): string {
  const date = typeof isoDate === 'string' ? new Date(isoDate) : isoDate;
  return new Intl.DateTimeFormat(INTL_LOCALES[locale], {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(date);
}

export function formatEventDateLong(isoDate: string | Date, timeZone: string, locale: Locale = 'ro'): string {
  const date = typeof isoDate === 'string' ? new Date(isoDate) : isoDate;
  const formatted = new Intl.DateTimeFormat(INTL_LOCALES[locale], {
    timeZone,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(date);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function formatEventDateShort(isoDate: string | Date, timeZone: string, locale: Locale = 'ro'): string {
  const date = typeof isoDate === 'string' ? new Date(isoDate) : isoDate;
  return new Intl.DateTimeFormat(INTL_LOCALES[locale], {
    timeZone,
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(date);
}

export function formatEventTimeRange(
  startsAt: string | Date,
  endsAt: string | Date,
  timeZone: string,
  locale: Locale = 'ro',
): string {
  return `${formatTimeInTimeZone(startsAt, timeZone, locale)} – ${formatTimeInTimeZone(endsAt, timeZone, locale)}`;
}

export function formatEventDateBadge(
  isoDate: string | Date,
  timeZone: string,
  locale: Locale = 'ro',
): { day: string; month: string; weekday: string } {
  const date = typeof isoDate === 'string' ? new Date(isoDate) : isoDate;
  const formatter = new Intl.DateTimeFormat(INTL_LOCALES[locale], {
    timeZone,
    day: 'numeric',
    month: 'short',
    weekday: 'short',
  });
  const parts: Record<string, string> = {};
  for (const part of formatter.formatToParts(date)) {
    if (part.type !== 'literal') parts[part.type] = part.value.replace('.', '');
  }
  return {
    day: parts.day ?? '',
    month: (parts.month ?? '').toUpperCase(),
    weekday: (parts.weekday ?? '').toUpperCase(),
  };
}

export function formatDuration(minutes: number): string {
  if (!Number.isFinite(minutes) || minutes <= 0) return '0 min';
  const total = Math.round(minutes);
  const hours = Math.floor(total / 60);
  const mins = total % 60;
  if (hours === 0) return `${mins} min`;
  if (mins === 0) return `${hours} h`;
  return `${hours} h ${mins} min`;
}

export function formatTimeZoneLabel(timeZone: string, locale: Locale = 'ro'): string {
  try {
    const short = new Intl.DateTimeFormat(INTL_LOCALES[locale], {
      timeZone,
      timeZoneName: 'short',
      hour: '2-digit',
      minute: '2-digit',
    })
      .formatToParts(new Date())
      .find((part) => part.type === 'timeZoneName')?.value;
    return short ? `${timeZone} (${short})` : timeZone;
  } catch {
    return timeZone;
  }
}

/** Convert UTC ISO -> the value for `<input type="datetime-local">` in the browser's time zone. */
export function toDateTimeLocalValue(isoDate: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${isoDate.getFullYear()}-${pad(isoDate.getMonth() + 1)}-${pad(isoDate.getDate())}T${pad(isoDate.getHours())}:${pad(isoDate.getMinutes())}`;
}
