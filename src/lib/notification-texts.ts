import type { Locale } from '@/i18n/config';

/** The invitation texts (email, WhatsApp, calendar, .ics) in the event's language. */
export interface NotificationTexts {
  inviteSubject: string;
  emailHeading: string;
  emailIntro: string;
  emailWhenLabel: string;
  emailWhereLabel: string;
  emailGamesLabel: string;
  emailOrganizerLabel: string;
  emailCalendarButton: string;
  emailViewEventButton: string;
  emailIcsNote: string;
  emailFooter: string;
  whatsappInvite: string;
  whatsappCancel: string;
  calendarGamesLabel: string;
  calendarOrganizerLabel: string;
  calendarDescriptionLabel: string;
  calendarEventUrlLabel: string;
  icsGamesLabel: string;
  icsOrganizerLabel: string;
  icsDescriptionLabel: string;
  icsEventUrlLabel: string;
  cancelSubject: string;
  cancelHeading: string;
  cancelBody: string;
  cancelFooter: string;
}

const RO_TEXTS: NotificationTexts = {
  inviteSubject: 'Invitație: {title}',
  emailHeading: 'Ai fost invitat(ă)!',
  emailIntro: '{organizer} te invită la „{title}”.',
  emailWhenLabel: 'Când',
  emailWhereLabel: 'Unde',
  emailGamesLabel: 'Jocuri',
  emailOrganizerLabel: 'Organizator',
  emailCalendarButton: 'Adaugă în calendarul tău',
  emailViewEventButton: 'Vezi evenimentul',
  emailIcsNote:
    'Am atașat fișierul boardgameconn.ics — îl poți deschide în orice aplicație de calendar.',
  emailFooter: 'Mesaj trimis prin BoardGameConn.',
  whatsappInvite: 'Invitație la „{title}”: {when}, {where}.',
  whatsappCancel: 'Eveniment anulat: „{title}” ({when}, {where}).',
  calendarGamesLabel: 'Jocuri',
  calendarOrganizerLabel: 'Organizator',
  calendarDescriptionLabel: 'Descriere',
  calendarEventUrlLabel: 'Pagina evenimentului',
  icsGamesLabel: 'Jocuri',
  icsOrganizerLabel: 'Organizator',
  icsDescriptionLabel: 'Descriere',
  icsEventUrlLabel: 'Pagina evenimentului',
  cancelSubject: 'Anulat: {title}',
  cancelHeading: 'Eveniment anulat',
  cancelBody: 'Evenimentul „{title}” din {when} a fost anulat de organizator.',
  cancelFooter: 'Ne pare rău că nu ne mai putem vedea de data asta. Mesaj trimis prin BoardGameConn.',
};

const EN_TEXTS: NotificationTexts = {
  inviteSubject: 'Invitation: {title}',
  emailHeading: 'You are invited!',
  emailIntro: '{organizer} invited you to “{title}”.',
  emailWhenLabel: 'When',
  emailWhereLabel: 'Where',
  emailGamesLabel: 'Games',
  emailOrganizerLabel: 'Organiser',
  emailCalendarButton: 'Add to your calendar',
  emailViewEventButton: 'View the event',
  emailIcsNote:
    'We attached the boardgameconn.ics file — you can open it in any calendar app.',
  emailFooter: 'Sent via BoardGameConn.',
  whatsappInvite: 'Invitation to “{title}”: {when}, {where}.',
  whatsappCancel: 'Event cancelled: “{title}” ({when}, {where}).',
  calendarGamesLabel: 'Games',
  calendarOrganizerLabel: 'Organiser',
  calendarDescriptionLabel: 'Description',
  calendarEventUrlLabel: 'Event page',
  icsGamesLabel: 'Games',
  icsOrganizerLabel: 'Organiser',
  icsDescriptionLabel: 'Description',
  icsEventUrlLabel: 'Event page',
  cancelSubject: 'Cancelled: {title}',
  cancelHeading: 'Event cancelled',
  cancelBody: 'The event “{title}” on {when} has been cancelled by the organiser.',
  cancelFooter: 'Sorry we won’t be seeing you this time. Sent via BoardGameConn.',
};

export function getNotificationTexts(locale: Locale): NotificationTexts {
  return locale === 'en' ? EN_TEXTS : RO_TEXTS;
}
