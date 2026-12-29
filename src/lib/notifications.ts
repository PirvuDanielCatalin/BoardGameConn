import { getCalcomConfig, getEmailConfig, type EnvSource } from './config';
import {
  getEventGames,
  getEventRecord,
  getParticipantRecords,
  markEventCancelled,
  updateEventCalendar,
  updateParticipantEmail,
  type D1Database,
  type EventRecord,
  type ParticipantRecord,
} from './db';
import {
  buildEmailEventInfo,
  buildEventCalendarDescription,
  buildEventIcs,
  formatEventLocation,
  getLocalizedGameNames,
} from './event-content';
import { sendCancellationEmail, sendInviteEmail } from './email';
import { cancelCalcomBooking, createCalcomBooking } from './calcom';

/** Runs at most `limit` promises in parallel. */
async function runPool<T>(items: T[], limit: number, worker: (item: T) => Promise<void>): Promise<void> {
  let index = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (index < items.length) {
      const current = items[index++];
      await worker(current);
    }
  });
  await Promise.all(workers);
}

function getEventDurationMinutes(event: EventRecord): number {
  const startsAt = Date.parse(event.startsAt);
  const endsAt = Date.parse(event.endsAt);
  if (!Number.isFinite(startsAt) || !Number.isFinite(endsAt) || endsAt <= startsAt) return 60;
  return Math.max(1, Math.round((endsAt - startsAt) / 60_000));
}

async function createCalendarForEvent(
  db: D1Database,
  env: EnvSource,
  event: EventRecord,
  gameNames: string[],
  baseUrl: string,
): Promise<void> {
  if (!getCalcomConfig(env)) {
    await updateEventCalendar(db, event.id, { calendarStatus: 'skipped', calendarError: null });
    return;
  }
  if (event.calcomBookingUid) return;

  const participants = (await getParticipantRecords(db, event.id)).filter((participant) => participant.email);
  const organizerEmail = event.organizerEmail?.trim() || null;
  let attendeeName = event.organizerName;
  let attendeeEmail: string | null = organizerEmail;
  let attendeePhone: string | null = null;
  let guests = participants.map((participant) => participant.email as string);

  if (!attendeeEmail && participants.length > 0) {
    const primary = participants[0];
    attendeeName = primary.name;
    attendeeEmail = primary.email;
    attendeePhone = primary.phone;
    guests = participants.slice(1).map((participant) => participant.email as string);
  } else if (attendeeEmail) {
    guests = guests.filter((email) => email.toLowerCase() !== attendeeEmail?.toLowerCase());
  }

  try {
    const result = await createCalcomBooking(
      {
        eventId: event.id,
        title: event.title,
        description: buildEventCalendarDescription(event, gameNames, baseUrl),
        startsAt: event.startsAt,
        lengthInMinutes: getEventDurationMinutes(event),
        timeZone: event.timeZone,
        locale: event.locale,
        location: formatEventLocation(event),
        attendeeName,
        attendeeEmail,
        attendeePhone,
        guests,
      },
      env,
    );
    await updateEventCalendar(db, event.id, {
      calcomBookingUid: result.uid,
      calcomBookingId: String(result.id),
      calendarUrl: result.url,
      calendarStatus: 'created',
      calendarError: null,
    });
  } catch (error) {
    await updateEventCalendar(db, event.id, {
      calendarStatus: 'failed',
      calendarError: error instanceof Error ? error.message.slice(0, 500) : 'Eroare Cal.com',
    });
  }
}

/** Sends the invitation email to a participant (uses the current states from the DB). */
async function sendInviteToParticipant(
  db: D1Database,
  env: EnvSource,
  event: EventRecord,
  participant: ParticipantRecord,
  baseUrl: string,
  options: { skipEmailIfSent?: boolean } = {},
): Promise<void> {
  if (!participant.email) {
    await updateParticipantEmail(db, participant.id, { status: 'skipped', provider: null, error: null });
    return;
  }

  const alreadySent = options.skipEmailIfSent && participant.emailStatus === 'sent';
  if (alreadySent) return;

  const emailConfig = getEmailConfig(env);
  if (!emailConfig) {
    await updateParticipantEmail(db, participant.id, { status: 'skipped', provider: null, error: null });
    return;
  }

  const gameSlugs = await getEventGames(db, event.id);
  const gameNames = getLocalizedGameNames(gameSlugs, event.locale);
  const ics = buildEventIcs(event, gameNames, baseUrl, {
    participants: [participant],
    variant: 'invite',
  });
  const info = buildEmailEventInfo(event, gameSlugs, baseUrl);
  const result = await sendInviteEmail({
    to: participant.email,
    participantName: participant.name,
    event: info,
    ics,
    env,
  });

  if (result.ok) {
    await updateParticipantEmail(db, participant.id, { status: 'sent', provider: 'resend', error: null });
  } else if (result.skipped) {
    await updateParticipantEmail(db, participant.id, { status: 'skipped', provider: null, error: null });
  } else {
    await updateParticipantEmail(db, participant.id, {
      status: 'failed',
      provider: 'resend',
      error: result.error?.slice(0, 400) ?? 'Trimiterea emailului a eșuat.',
    });
  }
}

/** Sends the full notifications for a new event: creates the Cal.com booking and sends emails. */
export async function runEventNotifications(
  db: D1Database,
  env: EnvSource,
  eventId: string,
  baseUrl: string,
): Promise<void> {
  const event = await getEventRecord(db, eventId);
  if (!event) return;
  const participants = await getParticipantRecords(db, eventId);

  if (!event.sendInvites) {
    await Promise.all(
      participants.map((participant) =>
        updateParticipantEmail(db, participant.id, { status: 'skipped', provider: null, error: null }),
      ),
    );
    if (event.calendarStatus !== 'created') {
      await updateEventCalendar(db, eventId, { calendarStatus: 'skipped', calendarError: null });
    }
    return;
  }

  const gameNames = getLocalizedGameNames(await getEventGames(db, eventId), event.locale);
  await createCalendarForEvent(db, env, event, gameNames, baseUrl);

  const updated = await getEventRecord(db, eventId);
  if (!updated) return;
  const freshParticipants = await getParticipantRecords(db, eventId);
  await runPool(freshParticipants, 5, (participant) =>
    sendInviteToParticipant(db, env, updated, participant, baseUrl),
  );
}

/** Retries only the channels that were not sent successfully (and the Cal.com booking if it failed). */
export async function retryEventNotifications(
  db: D1Database,
  env: EnvSource,
  eventId: string,
  baseUrl: string,
): Promise<void> {
  let event = await getEventRecord(db, eventId);
  if (!event || !event.sendInvites || event.status === 'cancelled') return;

  if (event.calendarStatus === 'failed' || (event.calendarStatus === 'skipped' && getCalcomConfig(env))) {
    const gameNames = getLocalizedGameNames(await getEventGames(db, eventId), event.locale);
    await createCalendarForEvent(db, env, event, gameNames, baseUrl);
    event = await getEventRecord(db, eventId);
    if (!event) return;
  }

  const participants = await getParticipantRecords(db, eventId);
  await runPool(participants, 5, (participant) =>
    sendInviteToParticipant(db, env, event as EventRecord, participant, baseUrl, {
      skipEmailIfSent: true,
    }),
  );
}

/**
 * Cancels the event: marks it as cancelled, cancels the Cal.com booking and sends
 * cancellation emails via Resend.
 */
export async function cancelEventNotifications(
  db: D1Database,
  env: EnvSource,
  eventId: string,
  baseUrl: string,
): Promise<void> {
  const existing = await getEventRecord(db, eventId);
  if (!existing) return;
  const alreadyCancelled = existing.status === 'cancelled';
  if (!alreadyCancelled) await markEventCancelled(db, eventId);

  if (existing.calcomBookingUid && getCalcomConfig(env)) {
    try {
      await cancelCalcomBooking(existing.calcomBookingUid, `Event cancelled: ${existing.title}`, env);
      await updateEventCalendar(db, eventId, { calendarStatus: 'deleted', calendarError: null });
    } catch (error) {
      await updateEventCalendar(db, eventId, {
        calendarStatus: 'failed',
        calendarError: error instanceof Error ? error.message.slice(0, 500) : 'Eroare Cal.com',
      });
    }
  } else if (existing.calendarStatus === 'created') {
    // The booking exists in Cal.com, but the integration is no longer configured.
    await updateEventCalendar(db, eventId, {
      calendarStatus: 'failed',
      calendarError: 'Cal.com nu este configurat pentru anulare.',
    });
  }

  const event = await getEventRecord(db, eventId);
  if (!event) return;
  const participants = await getParticipantRecords(db, eventId);
  const emailConfig = getEmailConfig(env);
  const gameSlugs = await getEventGames(db, event.id);
  const gameNames = getLocalizedGameNames(gameSlugs, event.locale);

  await runPool(participants, 5, async (participant) => {
    if (!participant.email) {
      await updateParticipantEmail(db, participant.id, { status: 'skipped', provider: null, error: null });
      return;
    }
    if (!emailConfig) {
      await updateParticipantEmail(db, participant.id, { status: 'skipped', provider: null, error: null });
      return;
    }
    const info = buildEmailEventInfo(event, gameSlugs, baseUrl);
    const ics = buildEventIcs(event, gameNames, baseUrl, {
      participants: [participant],
      variant: 'cancel',
    });
    const result = await sendCancellationEmail({
      to: participant.email,
      participantName: participant.name,
      event: info,
      ics,
      env,
    });
    if (result.ok) {
      await updateParticipantEmail(db, participant.id, { status: 'sent', provider: 'resend', error: null });
    } else if (result.skipped) {
      await updateParticipantEmail(db, participant.id, { status: 'skipped', provider: null, error: null });
    } else {
      await updateParticipantEmail(db, participant.id, {
        status: 'failed',
        provider: 'resend',
        error: result.error?.slice(0, 400) ?? 'Trimiterea emailului de anulare a eșuat.',
      });
    }
  });
}
