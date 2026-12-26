import type { EventRecord, ParticipantRecord } from '@/lib/db';
import type { EmailEventInfo } from '@/lib/email';

export function makeEvent(overrides: Partial<EventRecord> = {}): EventRecord {
  return {
    id: 'evt_test_123',
    title: 'Seară de jocuri',
    description: 'Jucăm UNO și Azul, aduci și tu un joc preferat.',
    startsAt: '2026-01-15T17:00:00.000Z',
    endsAt: '2026-01-15T19:00:00.000Z',
    timeZone: 'Europe/Bucharest',
    locationName: 'Acasă la Andrei',
    locationAddress: 'Str. Jocurilor 7, București',
    meetLink: 'https://meet.google.com/abc-defg-hij',
    meetLinkSource: 'manual',
    googleEventId: null,
    googleCalendarId: null,
    googleHtmlLink: null,
    calendarStatus: 'skipped',
    calendarError: null,
    isPublic: true,
    status: 'active',
    locale: 'ro',
    organizerId: null,
    organizerKeyHash: null,
    organizerName: 'Andrei Popescu',
    organizerEmail: 'andrei@example.com',
    sendInvites: true,
    createdAt: '2026-01-01T10:00:00.000Z',
    updatedAt: '2026-01-01T10:00:00.000Z',
    cancelledAt: null,
    ...overrides,
  };
}

export function makeParticipant(overrides: Partial<ParticipantRecord> = {}): ParticipantRecord {
  return {
    id: 'part_1',
    eventId: 'evt_test_123',
    name: 'Maria Ionescu',
    email: 'maria@example.com',
    phone: '+40712345678',
    emailStatus: 'skipped',
    emailProvider: null,
    emailError: null,
    emailSentAt: null,
    smsStatus: 'skipped',
    smsProvider: null,
    smsError: null,
    smsSentAt: null,
    position: 0,
    createdAt: '2026-01-01T10:00:00.000Z',
    ...overrides,
  };
}

export function makeEmailInfo(overrides: Partial<EmailEventInfo> = {}): EmailEventInfo {
  const event = makeEvent();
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
    games: ['UNO', 'Azul'],
    eventUrl: 'https://boardgameconn.example.com/evenimente/evt_test_123',
    calendarUrl:
      'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Sear%C4%83+de+jocuri',
    ...overrides,
  };
}
