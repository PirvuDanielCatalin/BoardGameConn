import { getGameBySlug } from '@/data/games';
import { localizeGame } from '@/data/localize';
import { formatTemplate, type Locale } from '@/i18n';
import type { EventRecord, ParticipantRecord } from './db';
import type { EmailEventInfo } from './email';
import { buildGoogleCalendarUrl, generateIcs } from './ics';
import { getNotificationTexts } from './notification-texts';
import { formatEventDateShort, formatTimeInTimeZone } from './timezone';

/** Numele localizate ale jocurilor alese (ignoră slugurile necunoscute). */
export function getLocalizedGameNames(slugs: string[], locale: Locale): string[] {
  return slugs
    .map((slug) => getGameBySlug(slug))
    .filter((game): game is NonNullable<typeof game> => Boolean(game))
    .map((game) => localizeGame(game, locale).name);
}

export function formatEventLocation(event: Pick<EventRecord, 'locationName' | 'locationAddress'>): string {
  return event.locationAddress ? `${event.locationName}, ${event.locationAddress}` : event.locationName;
}

export function getEventPageUrl(eventId: string, baseUrl: string): string {
  return `${baseUrl.replace(/\/+$/, '')}/evenimente/${eventId}`;
}

/** Descrierea trimisă în Google Calendar (fără linkul Meet generat automat, pe care Google îl adaugă singur). */
export function buildEventCalendarDescription(
  event: EventRecord,
  gameNames: string[],
  baseUrl: string,
): string {
  const t = getNotificationTexts(event.locale);
  const lines: string[] = [];
  if (event.description) lines.push(event.description, '');
  lines.push(`${t.calendarGamesLabel}: ${gameNames.join(', ')}`);
  lines.push(`${t.calendarOrganizerLabel}: ${event.organizerName}`);
  if (event.meetLink) lines.push(`${t.calendarOnlineLabel}: ${event.meetLink}`);
  lines.push(`${t.calendarEventUrlLabel}: ${getEventPageUrl(event.id, baseUrl)}`);
  return lines.join('\n');
}

export function buildGoogleCalendarUrlForEvent(
  event: Pick<
    EventRecord,
    'id' | 'title' | 'description' | 'startsAt' | 'endsAt' | 'locationName' | 'locationAddress' | 'meetLink' | 'organizerName'
  >,
  gameNames: string[],
  baseUrl: string,
): string {
  const detailsLines: string[] = [];
  if (event.description) detailsLines.push(event.description, '');
  if (gameNames.length > 0) detailsLines.push(`🎲 ${gameNames.join(' · ')}`);
  detailsLines.push(`👤 ${event.organizerName}`);
  detailsLines.push(`🔗 ${getEventPageUrl(event.id, baseUrl)}`);
  const location = [formatEventLocation(event), event.meetLink].filter(Boolean).join(' · ');
  return buildGoogleCalendarUrl({
    title: event.title,
    details: detailsLines.join('\n'),
    location,
    startsAt: event.startsAt,
    endsAt: event.endsAt,
  });
}

export interface BuildIcsOptions {
  participants?: Pick<ParticipantRecord, 'name' | 'email'>[];
  variant?: 'invite' | 'cancel';
}

/** Fișierul .ics complet al evenimentului (invitație sau anulare). */
export function buildEventIcs(
  event: EventRecord,
  gameNames: string[],
  baseUrl: string,
  options: BuildIcsOptions = {},
): string {
  const t = getNotificationTexts(event.locale);
  const variant = options.variant ?? 'invite';
  const cancelled = variant === 'cancel' || event.status === 'cancelled';
  const eventUrl = getEventPageUrl(event.id, baseUrl);

  const descLines: string[] = [];
  if (event.description) descLines.push(event.description, '');
  descLines.push(`${t.icsGamesLabel}: ${gameNames.join(', ')}`);
  descLines.push(`${t.icsOrganizerLabel}: ${event.organizerName}`);
  if (event.meetLink) descLines.push(`${t.icsOnlineLabel}: ${event.meetLink}`);
  descLines.push(`${t.icsEventUrlLabel}: ${eventUrl}`);

  const prefix = cancelled ? (event.locale === 'en' ? 'Cancelled: ' : 'Anulat: ') : '';
  const attendees = (options.participants ?? [])
    .filter((participant): participant is { name: string; email: string } => Boolean(participant.email))
    .map((participant) => ({ email: participant.email, name: participant.name }));

  return generateIcs({
    uid: `boardgameconn-${event.id}@boardgameconn`,
    title: `${prefix}${event.title}`,
    description: descLines.join('\n'),
    location: formatEventLocation(event),
    startsAt: event.startsAt,
    endsAt: event.endsAt,
    url: event.meetLink ?? eventUrl,
    organizer: { name: event.organizerName, email: event.organizerEmail ?? undefined },
    attendees,
    createdAt: event.createdAt,
    sequence: cancelled ? 1 : 0,
    method: cancelled ? 'CANCEL' : 'PUBLISH',
    reminderMinutes: 30,
  });
}

/** Mesajul SMS scurt (cu dată compactă și link Meet dacă există). */
export function buildSmsBody(
  event: Pick<EventRecord, 'title' | 'startsAt' | 'endsAt' | 'timeZone' | 'locationName' | 'meetLink' | 'locale'>,
): string {
  const t = getNotificationTexts(event.locale);
  const date = formatEventDateShort(event.startsAt, event.timeZone, event.locale);
  const endTime = formatTimeInTimeZone(event.endsAt, event.timeZone, event.locale);
  const when = `${date}–${endTime}`;
  const template = event.meetLink ? t.smsInviteWithMeet : t.smsInviteNoMeet;
  return formatTemplate(template, {
    title: event.title,
    when,
    where: event.locationName,
    meet: event.meetLink ?? '',
  });
}

/** Toate datele de care are nevoie șablonul de email (inclusiv numele localizate ale jocurilor). */
export function buildEmailEventInfo(
  event: EventRecord,
  gameSlugs: string[],
  baseUrl: string,
): EmailEventInfo {
  const gameNames = getLocalizedGameNames(gameSlugs, event.locale);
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
    locale: event.locale,
    organizerName: event.organizerName,
    organizerEmail: event.organizerEmail,
    games: gameNames,
    eventUrl: getEventPageUrl(event.id, baseUrl),
    calendarUrl: buildGoogleCalendarUrlForEvent(event, gameNames, baseUrl),
  };
}
