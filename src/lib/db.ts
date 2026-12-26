import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';
import type { Locale } from '@/i18n/config';
import type {
  CalendarStatus,
  ChannelStatus,
  EventDetail,
  EventListItem,
  EventParticipantView,
  EventStatus,
  EventViewer,
  MeetLinkSource,
} from './event-types';
import { maskEmail, maskPhone } from './event-types';

export interface EventRecord {
  id: string;
  title: string;
  description: string;
  startsAt: string;
  endsAt: string;
  timeZone: string;
  locationName: string;
  locationAddress: string;
  meetLink: string | null;
  meetLinkSource: MeetLinkSource | null;
  googleEventId: string | null;
  googleCalendarId: string | null;
  googleHtmlLink: string | null;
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
  smsStatus: ChannelStatus;
  smsProvider: string | null;
  smsError: string | null;
  smsSentAt: string | null;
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
  meetLink: string | null;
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
  meet_link: string | null;
  meet_link_source: string | null;
  google_event_id: string | null;
  google_calendar_id: string | null;
  google_html_link: string | null;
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
  sms_status: string;
  sms_provider: string | null;
  sms_error: string | null;
  sms_sent_at: string | null;
  position: number;
  created_at: string;
}

interface CountRow {
  participant_count: number;
}

const SCHEMA = `
CREATE TABLE IF NOT EXISTS events (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  starts_at TEXT NOT NULL,
  ends_at TEXT NOT NULL,
  time_zone TEXT NOT NULL,
  location_name TEXT NOT NULL,
  location_address TEXT NOT NULL DEFAULT '',
  meet_link TEXT,
  meet_link_source TEXT,
  google_event_id TEXT,
  google_calendar_id TEXT,
  google_html_link TEXT,
  calendar_status TEXT NOT NULL DEFAULT 'skipped',
  calendar_error TEXT,
  is_public INTEGER NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'active',
  locale TEXT NOT NULL DEFAULT 'ro',
  organizer_id TEXT,
  organizer_key_hash TEXT,
  organizer_name TEXT NOT NULL,
  organizer_email TEXT,
  send_invites INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  cancelled_at TEXT
);

CREATE TABLE IF NOT EXISTS event_games (
  event_id TEXT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  slug TEXT NOT NULL,
  position INTEGER NOT NULL,
  PRIMARY KEY (event_id, slug)
);

CREATE TABLE IF NOT EXISTS participants (
  id TEXT PRIMARY KEY,
  event_id TEXT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  email_status TEXT NOT NULL DEFAULT 'pending',
  email_provider TEXT,
  email_error TEXT,
  email_sent_at TEXT,
  sms_status TEXT NOT NULL DEFAULT 'pending',
  sms_provider TEXT,
  sms_error TEXT,
  sms_sent_at TEXT,
  position INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_events_starts_at ON events(starts_at);
CREATE INDEX IF NOT EXISTS idx_events_organizer_id ON events(organizer_id);
CREATE INDEX IF NOT EXISTS idx_events_organizer_key ON events(organizer_key_hash);
CREATE INDEX IF NOT EXISTS idx_participants_event ON participants(event_id, position);
CREATE INDEX IF NOT EXISTS idx_event_games_event ON event_games(event_id, position);
`;

function resolveDbPath(): string {
  return process.env.DATABASE_PATH?.trim() || path.join(process.cwd(), 'data', 'boardgameconn.db');
}

function createConnection(): Database.Database {
  const dbPath = resolveDbPath();
  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }
  const db = new Database(dbPath);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');
  db.exec(SCHEMA);
  return db;
}

const globalForDb = globalThis as unknown as { __bgcDb?: Database.Database };

/** Conexiune SQLite proprie (lazy, reutilizată între requesturi în același proces). */
export function getDb(): Database.Database {
  if (!globalForDb.__bgcDb || !globalForDb.__bgcDb.open) {
    globalForDb.__bgcDb = createConnection();
  }
  return globalForDb.__bgcDb;
}

export function closeDb(): void {
  if (globalForDb.__bgcDb?.open) {
    globalForDb.__bgcDb.close();
  }
  globalForDb.__bgcDb = undefined;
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
    meetLink: row.meet_link,
    meetLinkSource: (row.meet_link_source as MeetLinkSource | null) ?? null,
    googleEventId: row.google_event_id,
    googleCalendarId: row.google_calendar_id,
    googleHtmlLink: row.google_html_link,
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
    smsStatus: isChannelStatus(row.sms_status) ? row.sms_status : 'pending',
    smsProvider: row.sms_provider,
    smsError: row.sms_error,
    smsSentAt: row.sms_sent_at,
    position: row.position,
    createdAt: row.created_at,
  };
}

/** Salvăm evenimentul, jocurile și participanții într-o singură tranzacție. */
export function insertEvent(
  event: NewEventRecord,
  games: string[],
  participants: NewParticipantRecord[],
): void {
  const db = getDb();
  const insertEventStmt = db.prepare(`
    INSERT INTO events (
      id, title, description, starts_at, ends_at, time_zone, location_name, location_address,
      meet_link, is_public, status, locale, organizer_id, organizer_key_hash, organizer_name,
      organizer_email, send_invites, created_at, updated_at
    ) VALUES (
      @id, @title, @description, @startsAt, @endsAt, @timeZone, @locationName, @locationAddress,
      @meetLink, @isPublic, 'active', @locale, @organizerId, @organizerKeyHash, @organizerName,
      @organizerEmail, @sendInvites, @createdAt, @updatedAt
    )
  `);
  const insertGameStmt = db.prepare(
    'INSERT INTO event_games (event_id, slug, position) VALUES (?, ?, ?)',
  );
  const insertParticipantStmt = db.prepare(`
    INSERT INTO participants (id, event_id, name, email, phone, position, created_at)
    VALUES (@id, @eventId, @name, @email, @phone, @position, @createdAt)
  `);

  const tx = db.transaction(() => {
    insertEventStmt.run({
      id: event.id,
      title: event.title,
      description: event.description,
      startsAt: event.startsAt,
      endsAt: event.endsAt,
      timeZone: event.timeZone,
      locationName: event.locationName,
      locationAddress: event.locationAddress,
      meetLink: event.meetLink,
      isPublic: event.isPublic ? 1 : 0,
      locale: event.locale,
      organizerId: event.organizerId,
      organizerKeyHash: event.organizerKeyHash,
      organizerName: event.organizerName,
      organizerEmail: event.organizerEmail,
      sendInvites: event.sendInvites ? 1 : 0,
      createdAt: event.createdAt,
      updatedAt: event.updatedAt,
    });
    games.forEach((slug, index) => insertGameStmt.run(event.id, slug, index));
    for (const participant of participants) {
      insertParticipantStmt.run({
        id: participant.id,
        eventId: event.id,
        name: participant.name,
        email: participant.email ?? null,
        phone: participant.phone ?? null,
        position: participant.position,
        createdAt: participant.createdAt,
      });
    }
  });
  tx();
}

export function getEventRecord(id: string): EventRecord | null {
  const row = getDb().prepare('SELECT * FROM events WHERE id = ?').get(id) as EventRow | undefined;
  return row ? mapEventRow(row) : null;
}

export function getEventGames(eventId: string): string[] {
  const rows = getDb()
    .prepare('SELECT slug FROM event_games WHERE event_id = ? ORDER BY position ASC')
    .all(eventId) as { slug: string }[];
  return rows.map((row) => row.slug);
}

export function getParticipantRecords(eventId: string): ParticipantRecord[] {
  const rows = getDb()
    .prepare('SELECT * FROM participants WHERE event_id = ? ORDER BY position ASC')
    .all(eventId) as ParticipantRow[];
  return rows.map(mapParticipantRow);
}

export function getParticipantRecord(id: string): ParticipantRecord | null {
  const row = getDb().prepare('SELECT * FROM participants WHERE id = ?').get(id) as
    | ParticipantRow
    | undefined;
  return row ? mapParticipantRow(row) : null;
}

/** Verifică dacă vizitatorul (Clerk sau cheie de organizator) poate administra evenimentul. */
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
      smsStatus: participant.smsStatus,
      smsProvider: participant.smsProvider,
      smsError: participant.smsError,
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
    smsStatus: null,
    smsProvider: null,
    smsError: null,
  };
}

export function getEventDetail(id: string, viewer?: EventViewer | null): EventDetail | null {
  const event = getEventRecord(id);
  if (!event) return null;
  const canManage = isEventOrganizer(event, viewer);
  const participants = getParticipantRecords(id).map((participant) =>
    toParticipantView(participant, canManage),
  );
  return {
    id: event.id,
    title: event.title,
    description: event.description,
    startsAt: event.startsAt,
    endsAt: event.endsAt,
    timeZone: event.timeZone,
    locationName: event.locationName,
    locationAddress: event.locationAddress,
    meetLink: event.meetLink,
    meetLinkSource: event.meetLinkSource,
    googleCalendarUrl: event.googleHtmlLink,
    calendarStatus: event.calendarStatus,
    calendarError: canManage ? event.calendarError : null,
    isPublic: event.isPublic,
    status: event.status,
    locale: event.locale,
    organizerName: event.organizerName,
    organizerEmail: canManage ? event.organizerEmail : null,
    sendInvites: event.sendInvites,
    canManage,
    games: getEventGames(id),
    participants,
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
    meetLink: event.meetLink,
    isPublic: event.isPublic,
    status: event.status,
    locale: event.locale,
    organizerName: event.organizerName,
    games,
    participantCount,
    createdAt: event.createdAt,
  };
}

/** Evenimente publice viitoare sau în desfășurare (nu includ anulate sau ascunse). */
export function listPublicEvents(now: Date = new Date(), limit = 60): EventListItem[] {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT * FROM events
       WHERE is_public = 1 AND status = 'active' AND ends_at >= ?
       ORDER BY starts_at ASC LIMIT ?`,
    )
    .all(now.toISOString(), limit) as EventRow[];
  const gamesStmt = db.prepare('SELECT slug FROM event_games WHERE event_id = ? ORDER BY position ASC');
  const countStmt = db.prepare('SELECT COUNT(*) AS participant_count FROM participants WHERE event_id = ?');
  return rows.map((row) => {
    const event = mapEventRow(row);
    const games = (gamesStmt.all(event.id) as { slug: string }[]).map((g) => g.slug);
    const count = (countStmt.get(event.id) as CountRow | undefined)?.participant_count ?? 0;
    return toListItem(event, games, count);
  });
}

/** Evenimentele create de organizatorul curent (Clerk și/sau cheia acestui dispozitiv). */
export function listOrganizerEvents(
  viewer: Pick<EventViewer, 'userId' | 'organizerKeyHash'>,
  limit = 80,
): EventListItem[] {
  const db = getDb();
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
  const rows = db
    .prepare(
      `SELECT * FROM events WHERE (${conditions.join(' OR ')}) ORDER BY starts_at DESC LIMIT ?`,
    )
    .all(...params, limit) as EventRow[];
  const gamesStmt = db.prepare('SELECT slug FROM event_games WHERE event_id = ? ORDER BY position ASC');
  const countStmt = db.prepare('SELECT COUNT(*) AS participant_count FROM participants WHERE event_id = ?');
  return rows.map((row) => {
    const event = mapEventRow(row);
    const games = (gamesStmt.all(event.id) as { slug: string }[]).map((g) => g.slug);
    const count = (countStmt.get(event.id) as CountRow | undefined)?.participant_count ?? 0;
    return toListItem(event, games, count);
  });
}

export interface CalendarUpdate {
  googleEventId?: string | null;
  googleCalendarId?: string | null;
  googleHtmlLink?: string | null;
  calendarStatus?: CalendarStatus;
  calendarError?: string | null;
  meetLink?: string | null;
  meetLinkSource?: MeetLinkSource | null;
}

export function updateEventCalendar(id: string, update: CalendarUpdate): void {
  const sets: string[] = [];
  const params: Record<string, unknown> = { id, updatedAt: new Date().toISOString() };
  const map: Record<keyof CalendarUpdate, string> = {
    googleEventId: 'google_event_id',
    googleCalendarId: 'google_calendar_id',
    googleHtmlLink: 'google_html_link',
    calendarStatus: 'calendar_status',
    calendarError: 'calendar_error',
    meetLink: 'meet_link',
    meetLinkSource: 'meet_link_source',
  };
  for (const key of Object.keys(update) as (keyof CalendarUpdate)[]) {
    const column = map[key];
    sets.push(`${column} = @${key}`);
    params[key] = update[key] ?? null;
  }
  if (sets.length === 0) return;
  sets.push('updated_at = @updatedAt');
  getDb().prepare(`UPDATE events SET ${sets.join(', ')} WHERE id = @id`).run(params);
}

export function markEventCancelled(id: string): void {
  const now = new Date().toISOString();
  getDb()
    .prepare("UPDATE events SET status = 'cancelled', cancelled_at = ?, updated_at = ? WHERE id = ?")
    .run(now, now, id);
}

export interface ChannelUpdate {
  status: ChannelStatus;
  provider?: string | null;
  error?: string | null;
  sentAt?: string | null;
}

export function updateParticipantEmail(id: string, update: ChannelUpdate): void {
  getDb()
    .prepare(
      `UPDATE participants
       SET email_status = @status, email_provider = @provider, email_error = @error,
           email_sent_at = CASE WHEN @status = 'sent' THEN @sentAt ELSE email_sent_at END
       WHERE id = @id`,
    )
    .run({
      id,
      status: update.status,
      provider: update.provider ?? null,
      error: update.error ?? null,
      sentAt: update.sentAt ?? new Date().toISOString(),
    });
}

export function updateParticipantSms(id: string, update: ChannelUpdate): void {
  getDb()
    .prepare(
      `UPDATE participants
       SET sms_status = @status, sms_provider = @provider, sms_error = @error,
           sms_sent_at = CASE WHEN @status = 'sent' THEN @sentAt ELSE sms_sent_at END
       WHERE id = @id`,
    )
    .run({
      id,
      status: update.status,
      provider: update.provider ?? null,
      error: update.error ?? null,
      sentAt: update.sentAt ?? new Date().toISOString(),
    });
}
