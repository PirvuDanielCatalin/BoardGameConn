import { formatTemplate } from '@/i18n';
import { getEmailConfig, getGoogleConfig, getSmsConfig } from './config';
import {
  getEventGames,
  getEventRecord,
  getParticipantRecords,
  markEventCancelled,
  updateEventCalendar,
  updateParticipantEmail,
  updateParticipantSms,
  type EventRecord,
  type ParticipantRecord,
} from './db';
import {
  buildEmailEventInfo,
  buildEventCalendarDescription,
  buildEventIcs,
  buildGoogleCalendarUrlForEvent,
  buildSmsBody,
  formatEventLocation,
  getLocalizedGameNames,
} from './event-content';
import { sendCancellationEmail, sendInviteEmail } from './email';
import { createGoogleCalendarEvent, deleteGoogleCalendarEvent } from './google-calendar';
import { getNotificationTexts } from './notification-texts';
import { sendSms } from './sms';
import { formatEventDateShort, formatTimeInTimeZone } from './timezone';

/** Rulează în paralel cel mult `limit` promisiuni. */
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

function isCancellationFromGoogle(event: EventRecord): boolean {
  return event.calendarStatus === 'created' || event.calendarStatus === 'deleted';
}

/** Șterge / marchează ca să nu mai trimită nimic participanților fără contact. */
function markParticipantSkipped(participant: ParticipantRecord): void {
  updateParticipantEmail(participant.id, { status: 'skipped', provider: null, error: null });
  updateParticipantSms(participant.id, { status: 'skipped', provider: null, error: null });
}

async function createCalendarForEvent(event: EventRecord, gameNames: string[], baseUrl: string): Promise<void> {
  if (!getGoogleConfig()) {
    updateEventCalendar(event.id, { calendarStatus: 'skipped', calendarError: null });
    return;
  }
  if (event.googleEventId) return;

  const participants = getParticipantRecords(event.id).filter((participant) => participant.email);
  const attendees = participants.map((participant) => ({
    email: participant.email as string,
    name: participant.name,
  }));
  const description = buildEventCalendarDescription(event, gameNames, baseUrl);
  const manualMeet = event.meetLinkSource === 'manual' || (event.meetLink && event.meetLinkSource !== 'google');
  const location = [formatEventLocation(event), manualMeet ? event.meetLink : null].filter(Boolean).join(' · ');

  try {
    const result = await createGoogleCalendarEvent({
      eventId: event.id,
      title: event.title,
      description,
      location,
      startsAt: event.startsAt,
      endsAt: event.endsAt,
      timeZone: event.timeZone,
      attendees,
      createMeet: !event.meetLink,
      sendUpdates: event.sendInvites && attendees.length > 0,
    });
    updateEventCalendar(event.id, {
      googleEventId: result.id,
      googleCalendarId: result.calendarId,
      googleHtmlLink: result.htmlLink,
      calendarStatus: 'created',
      calendarError: null,
      meetLink: event.meetLink ?? result.meetLink,
      meetLinkSource: event.meetLink ? 'manual' : result.meetLink ? 'google' : null,
    });
  } catch (error) {
    updateEventCalendar(event.id, {
      calendarStatus: 'failed',
      calendarError: error instanceof Error ? error.message.slice(0, 500) : 'Eroare Google Calendar',
    });
  }
}

/** Trimite invitația pe email și SMS unui participant (folosește stările curente din DB). */
async function sendInviteToParticipant(
  event: EventRecord,
  participant: ParticipantRecord,
  baseUrl: string,
  options: { skipEmailIfSent?: boolean; skipSmsIfSent?: boolean } = {},
): Promise<void> {
  const gameSlugs = getEventGames(event.id);
  const gameNames = getLocalizedGameNames(gameSlugs, event.locale);
  const calendarCreated = event.calendarStatus === 'created';
  const emailConfig = getEmailConfig();
  const smsConfig = getSmsConfig();

  const tasks: Promise<void>[] = [];

  if (participant.email) {
    const alreadySent = options.skipEmailIfSent && participant.emailStatus === 'sent';
    if (!alreadySent) {
      tasks.push(
        (async () => {
          if (emailConfig) {
            const ics = buildEventIcs(event, gameNames, baseUrl, {
              participants: [participant],
              variant: 'invite',
            });
            const info = buildEmailEventInfo(event, gameSlugs, baseUrl);
            const result = await sendInviteEmail({
              to: participant.email as string,
              participantName: participant.name,
              event: info,
              ics,
            });
            if (result.ok) {
              updateParticipantEmail(participant.id, {
                status: 'sent',
                provider: 'resend',
                error: null,
              });
            } else if (calendarCreated) {
              // Google Calendar a trimis deja invitația către participant.
              updateParticipantEmail(participant.id, {
                status: 'sent',
                provider: 'google-calendar',
                error: null,
              });
            } else if (result.skipped) {
              updateParticipantEmail(participant.id, { status: 'skipped', provider: null, error: null });
            } else {
              updateParticipantEmail(participant.id, {
                status: 'failed',
                provider: 'resend',
                error: result.error?.slice(0, 400) ?? 'Trimiterea emailului a eșuat.',
              });
            }
          } else if (calendarCreated) {
            updateParticipantEmail(participant.id, {
              status: 'sent',
              provider: 'google-calendar',
              error: null,
            });
          } else {
            updateParticipantEmail(participant.id, { status: 'skipped', provider: null, error: null });
          }
        })(),
      );
    }
  } else {
    updateParticipantEmail(participant.id, { status: 'skipped', provider: null, error: null });
  }

  if (participant.phone) {
    const alreadySent = options.skipSmsIfSent && participant.smsStatus === 'sent';
    if (!alreadySent) {
      tasks.push(
        (async () => {
          if (!smsConfig) {
            updateParticipantSms(participant.id, { status: 'skipped', provider: null, error: null });
            return;
          }
          const result = await sendSms({
            to: participant.phone as string,
            body: buildSmsBody(event),
          });
          if (result.ok) {
            updateParticipantSms(participant.id, { status: 'sent', provider: 'twilio', error: null });
          } else if (result.skipped) {
            updateParticipantSms(participant.id, { status: 'skipped', provider: null, error: null });
          } else {
            updateParticipantSms(participant.id, {
              status: 'failed',
              provider: 'twilio',
              error: result.error?.slice(0, 400) ?? 'Trimiterea SMS-ului a eșuat.',
            });
          }
        })(),
      );
    }
  } else {
    updateParticipantSms(participant.id, { status: 'skipped', provider: null, error: null });
  }

  await Promise.all(tasks);
}

/**
 * Trimite notificările complete pentru un eveniment nou: creează evenimentul în
 * Google Calendar (cu Meet generat dacă nu există link manual) și trimite email + SMS.
 */
export async function runEventNotifications(eventId: string, baseUrl: string): Promise<void> {
  const event = getEventRecord(eventId);
  if (!event) return;
  const participants = getParticipantRecords(eventId);

  if (!event.sendInvites) {
    participants.forEach(markParticipantSkipped);
    if (event.calendarStatus !== 'created') {
      updateEventCalendar(eventId, { calendarStatus: 'skipped', calendarError: null });
    }
    return;
  }

  const gameNames = getLocalizedGameNames(getEventGames(eventId), event.locale);
  await createCalendarForEvent(event, gameNames, baseUrl);

  const updated = getEventRecord(eventId);
  if (!updated) return;
  const freshParticipants = getParticipantRecords(eventId);
  await runPool(freshParticipants, 5, (participant) =>
    sendInviteToParticipant(updated, participant, baseUrl),
  );
}

/** Reîncearcă doar canalele care nu au fost trimise cu succes (și crearea în calendar dacă a eșuat). */
export async function retryEventNotifications(eventId: string, baseUrl: string): Promise<void> {
  let event = getEventRecord(eventId);
  if (!event || !event.sendInvites || event.status === 'cancelled') return;

  if (event.calendarStatus === 'failed' || (event.calendarStatus === 'skipped' && getGoogleConfig())) {
    const gameNames = getLocalizedGameNames(getEventGames(eventId), event.locale);
    // Dacă evenimentul are deja link Meet generat de Google, îl păstrăm la recreare.
    await createCalendarForEvent(event, gameNames, baseUrl);
    event = getEventRecord(eventId);
    if (!event) return;
  }

  const participants = getParticipantRecords(eventId);
  await runPool(participants, 5, (participant) =>
    sendInviteToParticipant(event as EventRecord, participant, baseUrl, {
      skipEmailIfSent: true,
      skipSmsIfSent: true,
    }),
  );
}

/**
 * Anulează evenimentul: îl marchează anulat, șterge din Google Calendar (Google trimite
 * notificările de anulare) și trimite emailuri/SMS-uri de anulare prin Resend/Twilio.
 */
export async function cancelEventNotifications(eventId: string, baseUrl: string): Promise<void> {
  const existing = getEventRecord(eventId);
  if (!existing) return;
  const alreadyCancelled = existing.status === 'cancelled';
  if (!alreadyCancelled) markEventCancelled(eventId);

  let googleDeleted = false;
  if (existing.googleEventId && getGoogleConfig()) {
    try {
      await deleteGoogleCalendarEvent(existing.googleEventId, existing.googleCalendarId);
      updateEventCalendar(eventId, { calendarStatus: 'deleted', calendarError: null });
      googleDeleted = true;
    } catch (error) {
      updateEventCalendar(eventId, {
        calendarStatus: 'failed',
        calendarError: error instanceof Error ? error.message.slice(0, 500) : 'Eroare Google Calendar',
      });
    }
  } else if (existing.calendarStatus === 'created') {
    // Evenimentul fusese creat în Google, dar integrarea nu mai este configurată.
    updateEventCalendar(eventId, {
      calendarStatus: 'failed',
      calendarError: 'Google Calendar nu este configurat pentru ștergere.',
    });
  }

  const event = getEventRecord(eventId);
  if (!event) return;
  const participants = getParticipantRecords(eventId);
  const emailConfig = getEmailConfig();
  const smsConfig = getSmsConfig();
  const googleCancelSent = googleDeleted || isCancellationFromGoogle(existing);

  await runPool(participants, 5, async (participant) => {
    const cleanPhone = participant.phone;

    await Promise.all([
      (async () => {
        if (!participant.email) {
          updateParticipantEmail(participant.id, { status: 'skipped', provider: null, error: null });
          return;
        }
        if (emailConfig) {
          const gameSlugs = getEventGames(event.id);
          const gameNames = getLocalizedGameNames(gameSlugs, event.locale);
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
          });
          if (result.ok) {
            updateParticipantEmail(participant.id, { status: 'sent', provider: 'resend', error: null });
          } else if (googleCancelSent) {
            updateParticipantEmail(participant.id, {
              status: 'sent',
              provider: 'google-calendar',
              error: null,
            });
          } else if (result.skipped) {
            updateParticipantEmail(participant.id, { status: 'skipped', provider: null, error: null });
          } else {
            updateParticipantEmail(participant.id, {
              status: 'failed',
              provider: 'resend',
              error: result.error?.slice(0, 400) ?? 'Trimiterea emailului de anulare a eșuat.',
            });
          }
        } else if (googleCancelSent) {
          updateParticipantEmail(participant.id, {
            status: 'sent',
            provider: 'google-calendar',
            error: null,
          });
        } else {
          updateParticipantEmail(participant.id, { status: 'skipped', provider: null, error: null });
        }
      })(),
      (async () => {
        if (!cleanPhone) {
          updateParticipantSms(participant.id, { status: 'skipped', provider: null, error: null });
          return;
        }
        if (!smsConfig) {
          updateParticipantSms(participant.id, { status: 'skipped', provider: null, error: null });
          return;
        }
        const date = formatEventDateShort(event.startsAt, event.timeZone, event.locale);
        const endTime = formatTimeInTimeZone(event.endsAt, event.timeZone, event.locale);
        const body = formatTemplate(getNotificationTexts(event.locale).smsCancel, {
          title: event.title,
          when: `${date}–${endTime}`,
          where: event.locationName,
        });
        const result = await sendSms({ to: cleanPhone, body });
        if (result.ok) {
          updateParticipantSms(participant.id, { status: 'sent', provider: 'twilio', error: null });
        } else if (result.skipped) {
          updateParticipantSms(participant.id, { status: 'skipped', provider: null, error: null });
        } else {
          updateParticipantSms(participant.id, {
            status: 'failed',
            provider: 'twilio',
            error: result.error?.slice(0, 400) ?? 'Trimiterea SMS-ului de anulare a eșuat.',
          });
        }
      })(),
    ]);
  });
}

// Re-export util pentru testele care vor să verifice URL-ul de calendar al unui eveniment.
export { buildGoogleCalendarUrlForEvent };
