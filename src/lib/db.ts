import type { Locale } from '@/i18n/config';
import type {
  CalendarStatus,
  ChannelStatus,
  EventDetail,
  EventListItem,
  EventParticipantView,
  EventStatus,
  EventViewer,
} from './event-types';
import { maskEmail, maskPhone } from './event-types';

/** Minimal D1 types so shared code works both in Pages Functions and in unit tests. */
export interface D1Result<T = unknown> {
  results?: T[];
  success?: boolean;
  meta?: unknown;
}

export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(colName?: string): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<D1Result<T>>;
  run(): Promise<D1Result>;
}

export interface D1Database {
  prepare(query: string): D1PreparedStatement;
  batch<T = unknown>(statements: D1PreparedStatement[]): Promise<D1Result<T>[]>;
}

export interface EventRecord {
  id: string;
  title: string;
  description: string;
  startsAt: string;
  endsAt: string;
  timeZone: string;
  locationName: string;
  locationAddress: string;
  calcomBookingUid: string | null;
  calcomBookingId: string | null;
  calendarUrl: string | null;
  calendarStatus: CalendarStatus;
  calendarError: string | null;
  isPublic: boolean;
  status: EventStatus;
  locale: Locale;
  organizerId: string | null;
  organizerKeyHash: string | null;
  organizerName: string;
  organizerEmail: string | null;
  sendInvites: boolean;
  createdAt: string;
  updatedAt: string;
  cancelledAt: string | null;
}

export interface ParticipantRecord {
  id: string;
  eventId: string;
  name: string;
  email: string | null;
  phone: string | null;
  emailStatus: ChannelStatus;
  emailProvider: string | null;
  emailError: string | null;
  emailSentAt: string | null;
  position: number;
  createdAt: string;
}

export interface NewEventRecord {
  id: string;
  title: string;
  description: string;
  startsAt: string;
  endsAt: string;
  timeZone: string;
  locationName: string;
  locationAddress: string;
  isPublic: boolean;
  locale: Locale;
  organizerId: string | null;
  organizerKeyHash: string | null;
  organizerName: string;
  organizerEmail: string | null;
  sendInvites: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface NewParticipantRecord {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  position: number;
  createdAt: string;
}

interface EventRow {
  id: string;
  title: string;
  description: string;
  starts_at: string;
  ends_at: string;
  time_zone: string;
  location_name: string;
  location_address: string;
  calcom_booking_uid: string | null;
  calcom_booking_id: string | null;
  calendar_url: string | null;
  calendar_status: string;
  calendar_error: string | null;
  is_public: number;
  status: string;
  locale: string;
  organizer_id: string | null;
  organizer_key_hash: string | null;
  organizer_name: string;
  organizer_email: string | null;
  send_invites: number;
  created_at: string;
  updated_at: string;
  cancelled_at: string | null;
}

interface ParticipantRow {
  id: string;
  event_id: string;
  name: string;
  email: string | null;
  phone: string | null;
  email_status: string;
  email_provider: string | null;
  email_error: string | null;
  email_sent_at: string | null;
  position: number;
  created_at: string;
}

interface CountRow {
  participant_count: number;
}

function mapEventRow(row: EventRow): EventRecord {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    startsAt: row.starts_at,
    endsAt: row.ends_at,
    timeZone: row.time_zone,
    locationName: row.location_name,
    locationAddress: row.location_address,
    calcomBookingUid: row.calcom_booking_uid,
    calcomBookingId: row.calcom_booking_id,
    calendarUrl: row.calendar_url,
    calendarStatus: isCalendarStatus(row.calendar_status) ? row.calendar_status : 'skipped',
    calendarError: row.calendar_error,
    isPublic: row.is_public === 1,
    status: row.status === 'cancelled' ? 'cancelled' : 'active',
    locale: row.locale === 'en' ? 'en' : 'ro',
    organizerId: row.organizer_id,
    organizerKeyHash: row.organizer_key_hash,
    organizerName: row.organizer_name,
    organizerEmail: row.organizer_email,
    sendInvites: row.send_invites === 1,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    cancelledAt: row.cancelled_at,
  };
}

function isCalendarStatus(value: string): value is CalendarStatus {
  return value === 'skipped' || value === 'created' || value === 'failed' || value === 'deleted';
}

function isChannelStatus(value: string): value is ChannelStatus {
  return value === 'pending' || value === 'sent' || value === 'failed' || value === 'skipped';
}

function mapParticipantRow(row: ParticipantRow): ParticipantRecord {
  return {
    id: row.id,
    eventId: row.event_id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    emailStatus: isChannelStatus(row.email_status) ? row.email_status : 'pending',
    emailProvider: row.email_provider,
    emailError: row.email_error,
    emailSentAt: row.email_sent_at,
    position: row.position,
    createdAt: row.created_at,
  };
}

/** Saves the event, games and participants atomically in one D1 batch. */
export async function insertEvent(
  db: D1Database,
  event: NewEventRecord,
  games: string[],
  participants: NewParticipantRecord[],
): Promise<void> {
  const statements: D1PreparedStatement[] = [];

  statements.push(
    db
      .prepare(
        `INSERT INTO events (
          id, title, description, starts_at, ends_at, time_zone, location_name, location_address,
          is_public, status, locale, organizer_id, organizer_key_hash, organizer_name,
          organizer_email, send_invites, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'active', ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .bind(
        event.id,
        event.title,
        event.description,
        event.startsAt,
        event.endsAt,
        event.timeZone,
        event.locationName,
        event.locationAddress,
        event.isPublic ? 1 : 0,
        event.locale,
        event.organizerId,
        event.organizerKeyHash,
        event.organizerName,
        event.organizerEmail,
        event.sendInvites ? 1 : 0,
        event.createdAt,
        event.updatedAt,
      ),
  );

  const insertGame = db.prepare(
    'INSERT INTO event_games (event_id, slug, position) VALUES (?, ?, ?)',
  );
  games.forEach((slug, index) => {
    statements.push(insertGame.bind(event.id, slug, index));
  });

  const insertParticipant = db.prepare(
    'INSERT INTO participants (id, event_id, name, email, phone, position, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
  );
  for (const participant of participants) {
    statements.push(
      insertParticipant.bind(
        participant.id,
        event.id,
        participant.name,
        participant.email ?? null,
        participant.phone ?? null,
        participant.position,
        participant.createdAt,
      ),
    );
  }

  await db.batch(statements);
}

export async function getEventRecord(db: D1Database, id: string): Promise<EventRecord | null> {
  const row = await db.prepare('SELECT * FROM events WHERE id = ?').bind(id).first<EventRow>();
  return row ? mapEventRow(row) : null;
}

export async function getEventGames(db: D1Database, eventId: string): Promise<string[]> {
  const result = await db
    .prepare('SELECT slug FROM event_games WHERE event_id = ? ORDER BY position ASC')
    .bind(eventId)
    .all<{ slug: string }>();
  return (result.results ?? []).map((row) => row.slug);
}

export async function getParticipantRecords(
  db: D1Database,
  eventId: string,
): Promise<ParticipantRecord[]> {
  const result = await db
    .prepare('SELECT * FROM participants WHERE event_id = ? ORDER BY position ASC')
    .bind(eventId)
    .all<ParticipantRow>();
  return (result.results ?? []).map(mapParticipantRow);
}

export async function getParticipantRecord(
  db: D1Database,
  id: string,
): Promise<ParticipantRecord | null> {
  const row = await db.prepare('SELECT * FROM participants WHERE id = ?').bind(id).first<ParticipantRow>();
  return row ? mapParticipantRow(row) : null;
}

/** Checks whether the visitor (Clerk or organizer key) can administer the event. */
export function isEventOrganizer(
  event: Pick<EventRecord, 'organizerId' | 'organizerKeyHash'>,
  viewer: EventViewer | null | undefined,
): boolean {
  if (!viewer) return false;
  if (viewer.userId && event.organizerId && viewer.userId === event.organizerId) return true;
  if (viewer.organizerKeyHash && event.organizerKeyHash && viewer.organizerKeyHash === event.organizerKeyHash) {
    return true;
  }
  return false;
}

function toParticipantView(participant: ParticipantRecord, canManage: boolean): EventParticipantView {
  if (canManage) {
    return {
      id: participant.id,
      name: participant.name,
      email: participant.email,
      phone: participant.phone,
      emailIsMasked: false,
      phoneIsMasked: false,
      emailStatus: participant.emailStatus,
      emailProvider: participant.emailProvider,
      emailError: participant.emailError,
    };
  }
  return {
    id: participant.id,
    name: participant.name,
    email: maskEmail(participant.email),
    phone: maskPhone(participant.phone),
    emailIsMasked: Boolean(participant.email),
    phoneIsMasked: Boolean(participant.phone),
    emailStatus: null,
    emailProvider: null,
    emailError: null,
  };
}

export async function getEventDetail(
  db: D1Database,
  id: string,
  viewer?: EventViewer | null,
): Promise<EventDetail | null> {
  const event = await getEventRecord(db, id);
  if (!event) return null;
  const canManage = isEventOrganizer(event, viewer);
  const [participants, games] = await Promise.all([
    getParticipantRecords(db, id),
    getEventGames(db, id),
  ]);
  return {
    id: event.id,
    title: event.title,
    description: event.description,
    startsAt: event.startsAt,
    endsAt: event.endsAt,
    timeZone: event.timeZone,
    locationName: event.locationName,
    locationAddress: event.locationAddress,
    calendarUrl: event.calendarUrl,
    calendarStatus: event.calendarStatus,
    calendarError: canManage ? event.calendarError : null,
    isPublic: event.isPublic,
    status: event.status,
    locale: event.locale,
    organizerName: event.organizerName,
    organizerEmail: canManage ? event.organizerEmail : null,
    sendInvites: event.sendInvites,
    canManage,
    games,
    participants: participants.map((participant) => toParticipantView(participant, canManage)),
    createdAt: event.createdAt,
    updatedAt: event.updatedAt,
    cancelledAt: event.cancelledAt,
    icsUrl: `/api/events/${event.id}/ics`,
  };
}

function toListItem(event: EventRecord, games: string[], participantCount: number): EventListItem {
  return {
    id: event.id,
    title: event.title,
    startsAt: event.startsAt,
    endsAt: event.endsAt,
    timeZone: event.timeZone,
    locationName: event.locationName,
    isPublic: event.isPublic,
    status: event.status,
    locale: event.locale,
    organizerName: event.organizerName,
    games,
    participantCount,
    createdAt: event.createdAt,
  };
}

async function enrichListItems(db: D1Database, rows: EventRow[]): Promise<EventListItem[]> {
  const items: EventListItem[] = [];
  for (const row of rows) {
    const event = mapEventRow(row);
    const [games, countResult] = await Promise.all([
      getEventGames(db, event.id),
      db
        .prepare('SELECT COUNT(*) AS participant_count FROM participants WHERE event_id = ?')
        .bind(event.id)
        .first<CountRow>(),
    ]);
    items.push(toListItem(event, games, Number(countResult?.participant_count ?? 0)));
  }
  return items;
}

/** Public upcoming or in-progress events (excludes cancelled or hidden ones). */
export async function listPublicEvents(
  db: D1Database,
  now: Date = new Date(),
  limit = 60,
): Promise<EventListItem[]> {
  const result = await db
    .prepare(
      `SELECT * FROM events
       WHERE is_public = 1 AND status = 'active' AND ends_at >= ?
       ORDER BY starts_at ASC LIMIT ?`,
    )
    .bind(now.toISOString(), limit)
    .all<EventRow>();
  return enrichListItems(db, result.results ?? []);
}

/** Events created by the current organizer (Clerk and/or this device's key). */
export async function listOrganizerEvents(
  db: D1Database,
  viewer: Pick<EventViewer, 'userId' | 'organizerKeyHash'>,
  limit = 80,
): Promise<EventListItem[]> {
  const conditions: string[] = [];
  const params: string[] = [];
  if (viewer.userId) {
    conditions.push('organizer_id = ?');
    params.push(viewer.userId);
  }
  if (viewer.organizerKeyHash) {
    conditions.push('organizer_key_hash = ?');
    params.push(viewer.organizerKeyHash);
  }
  if (conditions.length === 0) return [];
  const result = await db
    .prepare(`SELECT * FROM events WHERE (${conditions.join(' OR ')}) ORDER BY starts_at DESC LIMIT ?`)
    .bind(...params, limit)
    .all<EventRow>();
  return enrichListItems(db, result.results ?? []);
}

export interface CalendarUpdate {
  calcomBookingUid?: string | null;
  calcomBookingId?: string | null;
  calendarUrl?: string | null;
  calendarStatus?: CalendarStatus;
  calendarError?: string | null;
}

export async function updateEventCalendar(
  db: D1Database,
  id: string,
  update: CalendarUpdate,
): Promise<void> {
  const sets: string[] = [];
  const params: unknown[] = [];
  const map: Record<keyof CalendarUpdate, string> = {
    calcomBookingUid: 'calcom_booking_uid',
    calcomBookingId: 'calcom_booking_id',
    calendarUrl: 'calendar_url',
    calendarStatus: 'calendar_status',
    calendarError: 'calendar_error',
  };
  for (const key of Object.keys(update) as (keyof CalendarUpdate)[]) {
    const column = map[key];
    sets.push(`${column} = ?`);
    params.push(update[key] ?? null);
  }
  if (sets.length === 0) return;
  sets.push('updated_at = ?');
  params.push(new Date().toISOString(), id);
  await db.prepare(`UPDATE events SET ${sets.join(', ')} WHERE id = ?`).bind(...params).run();
}

export async function markEventCancelled(db: D1Database, id: string): Promise<void> {
  const now = new Date().toISOString();
  await db
    .prepare("UPDATE events SET status = 'cancelled', cancelled_at = ?, updated_at = ? WHERE id = ?")
    .bind(now, now, id)
    .run();
}

export interface ChannelUpdate {
  status: ChannelStatus;
  provider?: string | null;
  error?: string | null;
  sentAt?: string | null;
}

export async function updateParticipantEmail(
  db: D1Database,
  id: string,
  update: ChannelUpdate,
): Promise<void> {
  await db
    .prepare(
      `UPDATE participants
       SET email_status = ?, email_provider = ?, email_error = ?,
           email_sent_at = CASE WHEN ? = 'sent' THEN ? ELSE email_sent_at END
       WHERE id = ?`,
    )
    .bind(
      update.status,
      update.provider ?? null,
      update.error ?? null,
      update.status,
      update.sentAt ?? new Date().toISOString(),
      id,
    )
    .run();
}
