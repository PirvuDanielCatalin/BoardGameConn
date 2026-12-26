import { JWT, OAuth2Client } from 'google-auth-library';
import { getGoogleConfig, type GoogleConfig } from './config';

export class GoogleCalendarError extends Error {
  status: number | undefined;

  constructor(message: string, status?: number) {
    super(message);
    this.name = 'GoogleCalendarError';
    this.status = status;
  }
}

const CALENDAR_SCOPE = 'https://www.googleapis.com/auth/calendar.events';
const API_BASE = 'https://www.googleapis.com/calendar/v3';

export interface CalendarAttendee {
  email: string;
  name?: string;
}

export interface CreateCalendarEventInput {
  /** ID-ul intern al evenimentului BoardGameConn (folosit pentru idempotență / diagnostic). */
  eventId: string;
  title: string;
  description: string;
  location: string;
  /** ISO UTC */
  startsAt: string;
  /** ISO UTC */
  endsAt: string;
  timeZone: string;
  attendees: CalendarAttendee[];
  /** Creează un link Google Meet prin conferenceData. */
  createMeet: boolean;
  sendUpdates: boolean;
}

export interface CalendarEventResult {
  id: string;
  htmlLink: string | null;
  meetLink: string | null;
  calendarId: string;
}

async function getAccessToken(config: GoogleConfig): Promise<string> {
  if (config.mode === 'oauth') {
    const client = new OAuth2Client({
      clientId: config.clientId,
      clientSecret: config.clientSecret,
    });
    client.setCredentials({ refresh_token: config.refreshToken });
    const { token } = await client.getAccessToken();
    if (!token) throw new GoogleCalendarError('Google OAuth nu a returnat un access token.');
    return token;
  }

  const jwt = new JWT({
    email: config.serviceAccountEmail,
    key: config.privateKey,
    scopes: [CALENDAR_SCOPE],
    subject: config.impersonateEmail,
  });
  const access = await jwt.getAccessToken();
  if (!access.token) {
    throw new GoogleCalendarError('Contul de serviciu Google nu a returnat un access token.');
  }
  return access.token;
}

async function readGoogleError(response: Response): Promise<string> {
  try {
    const data = (await response.json()) as {
      error?: { message?: string; status?: string } | string;
    };
    if (typeof data.error === 'string') return data.error;
    if (data.error?.message) return data.error.message;
  } catch {
    // ignorăm erorile de parsare
  }
  try {
    const text = await response.text();
    if (text) return text.slice(0, 300);
  } catch {
    // ignorăm
  }
  return `HTTP ${response.status}`;
}

interface GoogleEventResponse {
  id?: string;
  htmlLink?: string;
  hangoutLink?: string;
  conferenceData?: {
    entryPoints?: { entryType?: string; uri?: string }[];
  };
}

/**
 * Creează evenimentul în Google Calendar, cu link Google Meet generat automat
 * (dacă `createMeet` este true) și invitații trimise participanților (`sendUpdates=all`).
 */
export async function createGoogleCalendarEvent(
  input: CreateCalendarEventInput,
): Promise<CalendarEventResult> {
  const config = getGoogleConfig();
  if (!config) throw new GoogleCalendarError('Google Calendar nu este configurat.');

  const token = await getAccessToken(config);
  const url = new URL(`${API_BASE}/calendars/${encodeURIComponent(config.calendarId)}/events`);
  url.searchParams.set('conferenceDataVersion', '1');
  url.searchParams.set('sendUpdates', input.sendUpdates ? 'all' : 'none');

  const body: Record<string, unknown> = {
    summary: input.title,
    description: input.description,
    location: input.location,
    start: { dateTime: input.startsAt, timeZone: input.timeZone },
    end: { dateTime: input.endsAt, timeZone: input.timeZone },
    attendees: input.attendees.map((attendee) => ({
      email: attendee.email,
      ...(attendee.name ? { displayName: attendee.name } : {}),
    })),
    guestsCanSeeOtherGuests: true,
    reminders: { useDefault: true },
    extendedProperties: { private: { bgcEventId: input.eventId } },
  };

  if (input.createMeet) {
    body.conferenceData = {
      createRequest: {
        requestId: `bgc-${input.eventId}-${Date.now()}`,
        conferenceSolutionKey: { type: 'hangoutsMeet' },
      },
    };
  }

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15_000),
    });
  } catch (error) {
    throw new GoogleCalendarError(
      `Conexiunea către Google Calendar a eșuat: ${error instanceof Error ? error.message : 'eroare de rețea'}`,
    );
  }

  if (!response.ok) {
    const message = await readGoogleError(response);
    throw new GoogleCalendarError(`Google Calendar: ${message}`, response.status);
  }

  const data = (await response.json()) as GoogleEventResponse;
  if (!data.id) throw new GoogleCalendarError('Google Calendar nu a returnat ID-ul evenimentului.');

  const meetLink =
    data.hangoutLink ??
    data.conferenceData?.entryPoints?.find((point) => point.entryType === 'video')?.uri ??
    null;

  return {
    id: data.id,
    htmlLink: data.htmlLink ?? null,
    meetLink,
    calendarId: config.calendarId,
  };
}

/** Șterge evenimentul din Google Calendar și trimite notificările de anulare (sendUpdates=all). */
export async function deleteGoogleCalendarEvent(
  googleEventId: string,
  calendarIdOverride?: string | null,
): Promise<{ deleted: boolean; alreadyMissing: boolean }> {
  const config = getGoogleConfig();
  if (!config) throw new GoogleCalendarError('Google Calendar nu este configurat.');

  const calendarId = calendarIdOverride || config.calendarId;
  const token = await getAccessToken(config);
  const url = new URL(
    `${API_BASE}/calendars/${encodeURIComponent(calendarId)}/events/${encodeURIComponent(googleEventId)}`,
  );
  url.searchParams.set('sendUpdates', 'all');

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(15_000),
    });
  } catch (error) {
    throw new GoogleCalendarError(
      `Conexiunea către Google Calendar a eșuat: ${error instanceof Error ? error.message : 'eroare de rețea'}`,
    );
  }

  if (response.ok || response.status === 404 || response.status === 410) {
    return { deleted: true, alreadyMissing: response.status === 404 || response.status === 410 };
  }

  const message = await readGoogleError(response);
  throw new GoogleCalendarError(`Google Calendar: ${message}`, response.status);
}
