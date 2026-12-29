import { formatTemplate, type Locale } from '@/i18n';
import { getNotificationTexts } from './notification-texts';
import { formatEventDateShort, formatTimeInTimeZone } from './timezone';

/** Minimal event fields needed to build a WhatsApp message. */
export interface WhatsAppEventLike {
  title: string;
  startsAt: string;
  endsAt: string;
  timeZone: string;
  locationName: string;
  locale: Locale;
}

function formatWhen(event: WhatsAppEventLike): string {
  const date = formatEventDateShort(event.startsAt, event.timeZone, event.locale);
  const endTime = formatTimeInTimeZone(event.endsAt, event.timeZone, event.locale);
  return `${date}–${endTime}`;
}

function withEventUrl(body: string, eventUrl?: string): string {
  return eventUrl ? `${body}\n${eventUrl}` : body;
}

/** The invitation message sent manually through WhatsApp. */
export function buildWhatsAppInviteBody(event: WhatsAppEventLike, eventUrl?: string): string {
  const t = getNotificationTexts(event.locale);
  return withEventUrl(
    formatTemplate(t.whatsappInvite, {
      title: event.title,
      when: formatWhen(event),
      where: event.locationName,
    }),
    eventUrl,
  );
}

/** The cancellation message sent manually through WhatsApp. */
export function buildWhatsAppCancelBody(event: WhatsAppEventLike, eventUrl?: string): string {
  const t = getNotificationTexts(event.locale);
  return withEventUrl(
    formatTemplate(t.whatsappCancel, {
      title: event.title,
      when: formatWhen(event),
      where: event.locationName,
    }),
    eventUrl,
  );
}

/** Builds a free click-to-chat link (https://wa.me) for the given phone number. */
export function buildWhatsAppUrl(phone: string, message: string): string | null {
  const digits = phone.replace(/\D/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
