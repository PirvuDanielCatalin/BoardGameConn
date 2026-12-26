const PRODID = '-//BoardGameConn//Jocuri de societate//RO';

export interface IcsAttendee {
  email: string;
  name?: string;
}

export interface IcsEventInput {
  uid: string;
  title: string;
  description?: string;
  location?: string;
  startsAt: string | Date;
  endsAt: string | Date;
  url?: string;
  organizer?: { name?: string; email?: string };
  attendees?: IcsAttendee[];
  createdAt?: string | Date;
  sequence?: number;
  method?: 'PUBLISH' | 'REQUEST' | 'CANCEL';
  reminderMinutes?: number;
}

function toIsoDate(value: string | Date): Date {
  return value instanceof Date ? value : new Date(value);
}

export function formatIcsUtc(date: string | Date): string {
  const d = toIsoDate(date);
  if (Number.isNaN(d.getTime())) throw new Error('Dată invalidă pentru calendar.');
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}` +
    `T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`
  );
}

/** Escapează textul conform RFC 5545 (backslash, punct și virgulă, virgulă, linii noi). */
export function escapeIcsText(value: string): string {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/\r\n|\r|\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

/** Împachetează o linie ICS la maximum 75 de octeți UTF-8, cu continuare pe linie nouă precedată de spațiu. */
export function foldIcsLine(line: string): string {
  const encoder = new TextEncoder();
  if (encoder.encode(line).length <= 75) return line;

  const chunks: string[] = [];
  let current = '';
  let bytes = 0;
  let limit = 75;

  for (const char of line) {
    const charBytes = encoder.encode(char).length;
    if (bytes + charBytes > limit) {
      chunks.push(current);
      current = ' ' + char;
      bytes = 1 + charBytes;
      limit = 75;
    } else {
      current += char;
      bytes += charBytes;
    }
  }
  if (current) chunks.push(current);
  return chunks.join('\r\n');
}

function buildLines(lines: string[]): string {
  return lines.map(foldIcsLine).join('\r\n') + '\r\n';
}

export function generateIcs(input: IcsEventInput): string {
  const now = new Date();
  const method = input.method ?? 'PUBLISH';
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:${PRODID}`,
    'CALSCALE:GREGORIAN',
    `METHOD:${method}`,
  ];

  lines.push('BEGIN:VEVENT');
  lines.push(`UID:${input.uid}`);
  lines.push(`DTSTAMP:${formatIcsUtc(input.createdAt ?? now)}`);
  lines.push(`DTSTART:${formatIcsUtc(input.startsAt)}`);
  lines.push(`DTEND:${formatIcsUtc(input.endsAt)}`);
  lines.push(`SUMMARY:${escapeIcsText(input.title)}`);

  if (input.description) {
    lines.push(`DESCRIPTION:${escapeIcsText(input.description)}`);
  }
  if (input.location) {
    lines.push(`LOCATION:${escapeIcsText(input.location)}`);
  }
  if (input.url) {
    lines.push(`URL:${input.url}`);
  }

  if (input.organizer?.email) {
    const cn = input.organizer.name ? `;CN=${escapeIcsText(input.organizer.name)}` : '';
    lines.push(`ORGANIZER${cn}:mailto:${input.organizer.email}`);
  }

  for (const attendee of input.attendees ?? []) {
    if (!attendee.email) continue;
    const cn = attendee.name ? `;CN=${escapeIcsText(attendee.name)}` : '';
    lines.push(
      `ATTENDEE${cn};ROLE=REQ-PARTICIPANT;PARTSTAT=NEEDS-ACTION;RSVP=TRUE:mailto:${attendee.email}`,
    );
  }

  lines.push(`STATUS:${method === 'CANCEL' ? 'CANCELLED' : 'CONFIRMED'}`);
  lines.push(`SEQUENCE:${input.sequence ?? 0}`);
  lines.push('TRANSP:OPAQUE');

  if (input.reminderMinutes && input.reminderMinutes > 0) {
    lines.push('BEGIN:VALARM');
    lines.push('ACTION:DISPLAY');
    lines.push(`DESCRIPTION:${escapeIcsText(input.title)}`);
    lines.push(`TRIGGER:-PT${Math.round(input.reminderMinutes)}M`);
    lines.push('END:VALARM');
  }

  lines.push('END:VEVENT');
  lines.push('END:VCALENDAR');

  return buildLines(lines);
}

export interface GoogleCalendarLinkInput {
  title: string;
  details?: string;
  location?: string;
  startsAt: string | Date;
  endsAt: string | Date;
}

/** Link care deschide formularul „Adaugă în Google Calendar” precompletat. */
export function buildGoogleCalendarUrl(input: GoogleCalendarLinkInput): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: input.title,
    dates: `${formatIcsUtc(input.startsAt)}/${formatIcsUtc(input.endsAt)}`,
  });
  if (input.details) params.set('details', input.details);
  if (input.location) params.set('location', input.location);
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/** Fișier .ics sigur pentru atașare în emailuri. */
export function encodeIcsBase64(ics: string): string {
  const bytes = new TextEncoder().encode(ics);
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}
