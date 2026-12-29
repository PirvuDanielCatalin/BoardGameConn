import { getCalcomConfig, type CalcomConfig, type EnvSource } from './config';

const ME_API_VERSION = '2024-08-13';
const EVENT_TYPES_API_VERSION = '2026-06-12';
const BOOKINGS_API_VERSION = '2026-02-25';
const EVENT_TYPE_SLUG = 'boardgameconn';
const EVENT_TYPE_TITLE = 'BoardGameConn';
const DEFAULT_DURATION_MINUTES = 60;
const DURATION_OPTIONS = Array.from({ length: 48 }, (_, index) => (index + 1) * 15);

export class CalcomError extends Error {
  readonly status: number;
  readonly details?: unknown;

  constructor(message: string, status = 500, details?: unknown) {
    super(message);
    this.name = 'CalcomError';
    this.status = status;
    this.details = details;
  }
}

export interface CalcomBookingInput {
  eventId: string;
  title: string;
  description: string;
  startsAt: string;
  lengthInMinutes: number;
  timeZone: string;
  locale: 'ro' | 'en';
  location: string;
  attendeeName: string;
  attendeeEmail?: string | null;
  attendeePhone?: string | null;
  guests?: string[];
}

export interface CalcomBookingResult {
  id: number;
  uid: string;
  url: string;
}

interface CalcomErrorPayload {
  message?: string;
  error?: string | { message?: string };
}

interface CalcomEnvelope<T> {
  status?: string;
  data?: T;
  error?: CalcomErrorPayload['error'];
  message?: string;
}

interface CalcomMe {
  username?: string | null;
  defaultScheduleId?: number | null;
}

interface CalcomEventType {
  id: number;
  slug?: string | null;
  title?: string | null;
  lengthInMinutes?: number;
  lengthInMinutesOptions?: number[];
}

interface ResolvedEventType {
  id: number;
  lengthOptions: number[] | null;
}

interface BookingOutput {
  id: number;
  uid: string;
  location?: string | null;
  meetingUrl?: string | null;
}

const eventTypeCache = new Map<string, ResolvedEventType>();

function errorMessage(payload: unknown, fallback: string): string {
  if (payload && typeof payload === 'object') {
    const data = payload as CalcomErrorPayload;
    if (typeof data.error === 'string') return data.error;
    if (data.error && typeof data.error === 'object' && typeof data.error.message === 'string') {
      return data.error.message;
    }
    if (typeof data.message === 'string') return data.message;
  }
  return fallback;
}

async function calcomRequest<T>(
  config: CalcomConfig,
  path: string,
  options: { method?: string; version: string; body?: unknown },
): Promise<T> {
  const url = `${config.baseUrl.replace(/\/+$/, '')}${path}`;
  let response: Response;
  try {
    response = await fetch(url, {
      method: options.method ?? 'GET',
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        'Content-Type': 'application/json',
        'cal-api-version': options.version,
      },
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      cache: 'no-store',
    });
  } catch (error) {
    throw new CalcomError(
      `Cal.com is unreachable: ${error instanceof Error ? error.message : 'network error'}`,
      502,
    );
  }

  let payload: CalcomEnvelope<T> | unknown = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    throw new CalcomError(
      errorMessage(payload, `Cal.com request failed with HTTP ${response.status}`),
      response.status,
      payload,
    );
  }

  if (
    payload &&
    typeof payload === 'object' &&
    'status' in payload &&
    (payload as CalcomEnvelope<T>).status === 'error'
  ) {
    throw new CalcomError(
      errorMessage(payload, 'Cal.com returned an error'),
      response.status,
      payload,
    );
  }

  return payload as T;
}

function cacheKey(config: CalcomConfig): string {
  return `${config.baseUrl}|${config.eventTypeId ?? 'auto'}|${config.apiKey.slice(-8)}`;
}

async function findOrCreateEventType(config: CalcomConfig): Promise<ResolvedEventType> {
  const key = cacheKey(config);
  const cached = eventTypeCache.get(key);
  if (cached) return cached;

  const me = await calcomRequest<CalcomEnvelope<CalcomMe> | CalcomMe>(
    config,
    '/v2/me',
    { version: ME_API_VERSION },
  );
  const account = 'data' in me && me.data ? me.data : (me as CalcomMe);
  const username = account.username ?? undefined;
  const scheduleId = account.defaultScheduleId ?? undefined;

  const query = username ? `?username=${encodeURIComponent(username)}` : '';
  const listResponse = await calcomRequest<CalcomEnvelope<CalcomEventType[]> | CalcomEventType[]>(
    config,
    `/v2/event-types${query}`,
    { version: EVENT_TYPES_API_VERSION },
  );
  const eventTypes = Array.isArray(listResponse)
    ? listResponse
    : Array.isArray(listResponse.data)
      ? listResponse.data
      : [];

  let eventType: CalcomEventType | undefined;
  if (config.eventTypeId) {
    eventType = eventTypes.find((item) => item.id === config.eventTypeId);
    if (!eventType) {
      const resolved: ResolvedEventType = { id: config.eventTypeId, lengthOptions: null };
      eventTypeCache.set(key, resolved);
      return resolved;
    }
  } else {
    eventType = eventTypes.find((item) => item.slug === EVENT_TYPE_SLUG);
  }

  if (!eventType) {
    const created = await calcomRequest<CalcomEnvelope<CalcomEventType> | CalcomEventType>(
      config,
      '/v2/event-types',
      {
        method: 'POST',
        version: EVENT_TYPES_API_VERSION,
        body: {
          title: EVENT_TYPE_TITLE,
          slug: EVENT_TYPE_SLUG,
          description: 'Board game sessions organized with BoardGameConn.',
          lengthInMinutes: DEFAULT_DURATION_MINUTES,
          lengthInMinutesOptions: DURATION_OPTIONS,
          scheduleId,
          locations: [{ type: 'attendeeDefined' }],
        },
      },
    );
    eventType = 'data' in created && created.data ? created.data : (created as CalcomEventType);
  }

  if (!eventType || typeof eventType.id !== 'number') {
    throw new CalcomError('Cal.com did not return a usable event type.', 502);
  }

  const resolved: ResolvedEventType = {
    id: eventType.id,
    lengthOptions: Array.isArray(eventType.lengthInMinutesOptions)
      ? eventType.lengthInMinutesOptions
      : null,
  };
  eventTypeCache.set(key, resolved);
  return resolved;
}

export async function createCalcomBooking(
  input: CalcomBookingInput,
  env: EnvSource = process.env,
): Promise<CalcomBookingResult> {
  const config = getCalcomConfig(env);
  if (!config) throw new CalcomError('Cal.com is not configured.', 503);

  const eventType = await findOrCreateEventType(config);
  const lengthInMinutes = Math.max(1, Math.round(input.lengthInMinutes));
  const canChooseLength =
    eventType.lengthOptions === null || eventType.lengthOptions.includes(lengthInMinutes);
  const guestEmails = Array.from(
    new Set(
      (input.guests ?? [])
        .map((email) => email.trim())
        .filter((email) => email && email !== input.attendeeEmail),
    ),
  );

  const body: Record<string, unknown> = {
    start: new Date(input.startsAt).toISOString(),
    eventTypeId: eventType.id,
    attendee: {
      name: input.attendeeName,
      email: input.attendeeEmail || undefined,
      timeZone: input.timeZone,
      language: input.locale,
    },
    location: { type: 'attendeeDefined', location: input.location },
    metadata: {
      app: 'BoardGameConn',
      eventId: input.eventId,
    },
    allowConflicts: true,
    allowBookingOutOfBounds: true,
    skipBookingLimits: true,
  };
  if (canChooseLength) body.lengthInMinutes = lengthInMinutes;
  if (guestEmails.length > 0) body.guests = guestEmails;

  const response = await calcomRequest<CalcomEnvelope<BookingOutput> | BookingOutput>(
    config,
    '/v2/bookings',
    { method: 'POST', version: BOOKINGS_API_VERSION, body },
  );
  const booking =
    response && typeof response === 'object' && 'data' in response && response.data
      ? response.data
      : (response as BookingOutput);
  if (!booking || typeof booking.uid !== 'string') {
    throw new CalcomError('Cal.com did not return a booking UID.', 502, response);
  }
  const id = typeof booking.id === 'number' ? booking.id : 0;
  return {
    id,
    uid: booking.uid,
    url: `https://app.cal.com/booking/${encodeURIComponent(booking.uid)}`,
  };
}

export async function cancelCalcomBooking(
  bookingUid: string,
  reason?: string,
  env: EnvSource = process.env,
): Promise<void> {
  const config = getCalcomConfig(env);
  if (!config) throw new CalcomError('Cal.com is not configured.', 503);
  await calcomRequest<unknown>(
    config,
    `/v2/bookings/${encodeURIComponent(bookingUid)}/cancel`,
    {
      method: 'POST',
      version: BOOKINGS_API_VERSION,
      body: reason ? { cancellationReason: reason } : {},
    },
  );
}

/** Exposed for tests. */
export function clearCalcomEventTypeCache(): void {
  eventTypeCache.clear();
}
