import type { Locale } from '@/i18n/config';

/** Textele invitațiilor (email, SMS, calendar, .ics) în limba evenimentului. */
export interface NotificationTexts {
  inviteSubject: string;
  emailHeading: string;
  emailIntro: string;
  emailWhenLabel: string;
  emailWhereLabel: string;
  emailOnlineLabel: string;
  emailGamesLabel: string;
  emailOrganizerLabel: string;
  emailMeetButton: string;
  emailCalendarButton: string;
  emailViewEventButton: string;
  emailIcsNote: string;
  emailFooter: string;
  smsInviteWithMeet: string;
  smsInviteNoMeet: string;
  smsCancel: string;
  calendarGamesLabel: string;
  calendarOrganizerLabel: string;
  calendarOnlineLabel: string;
  calendarDescriptionLabel: string;
  calendarEventUrlLabel: string;
  icsGamesLabel: string;
  icsOnlineLabel: string;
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
  emailOnlineLabel: 'Online',
  emailGamesLabel: 'Jocuri',
  emailOrganizerLabel: 'Organizator',
  emailMeetButton: 'Intră pe Google Meet',
  emailCalendarButton: 'Adaugă în Google Calendar',
  emailViewEventButton: 'Vezi evenimentul',
  emailIcsNote:
    'Am atașat fișierul boardgameconn.ics — îl poți deschide în orice aplicație de calendar.',
  emailFooter: 'Mesaj trimis prin BoardGameConn.',
  smsInviteWithMeet: 'Invitație la „{title}”: {when}, {where}. Meet: {meet}',
  smsInviteNoMeet: 'Invitație la „{title}”: {when}, {where}.',
  smsCancel: 'Eveniment anulat: „{title}” ({when}, {where}).',
  calendarGamesLabel: 'Jocuri',
  calendarOrganizerLabel: 'Organizator',
  calendarOnlineLabel: 'Google Meet',
  calendarDescriptionLabel: 'Descriere',
  calendarEventUrlLabel: 'Pagina evenimentului',
  icsGamesLabel: 'Jocuri',
  icsOnlineLabel: 'Google Meet',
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
  emailOnlineLabel: 'Online',
  emailGamesLabel: 'Games',
  emailOrganizerLabel: 'Organiser',
  emailMeetButton: 'Join on Google Meet',
  emailCalendarButton: 'Add to Google Calendar',
  emailViewEventButton: 'View the event',
  emailIcsNote:
    'We attached the boardgameconn.ics file — you can open it in any calendar app.',
  emailFooter: 'Sent via BoardGameConn.',
  smsInviteWithMeet: 'Invitation to “{title}”: {when}, {where}. Meet: {meet}',
  smsInviteNoMeet: 'Invitation to “{title}”: {when}, {where}.',
  smsCancel: 'Event cancelled: “{title}” ({when}, {where}).',
  calendarGamesLabel: 'Games',
  calendarOrganizerLabel: 'Organiser',
  calendarOnlineLabel: 'Google Meet',
  calendarDescriptionLabel: 'Description',
  calendarEventUrlLabel: 'Event page',
  icsGamesLabel: 'Games',
  icsOnlineLabel: 'Google Meet',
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
