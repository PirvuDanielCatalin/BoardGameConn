import type { Locale } from '@/i18n/config';

export type ChannelStatus = 'pending' | 'sent' | 'failed' | 'skipped';
export type EventStatus = 'active' | 'cancelled';
export type CalendarStatus = 'skipped' | 'created' | 'failed' | 'deleted';
export type MeetLinkSource = 'manual' | 'google';

export interface EventParticipantView {
  id: string;
  name: string;
  /** Mascat pentru vizitatori (`a***@domeniu`), complet pentru organizator. */
  email: string | null;
  /** Mascat pentru vizitatori (`+40****78`), complet pentru organizator. */
  phone: string | null;
  emailIsMasked: boolean;
  phoneIsMasked: boolean;
  /** Starea notificărilor este vizibilă doar organizatorului. */
  emailStatus: ChannelStatus | null;
  emailProvider: string | null;
  emailError: string | null;
  smsStatus: ChannelStatus | null;
  smsProvider: string | null;
  smsError: string | null;
}

export interface EventDetail {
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
  googleCalendarUrl: string | null;
  calendarStatus: CalendarStatus;
  calendarError: string | null;
  isPublic: boolean;
  status: EventStatus;
  locale: Locale;
  organizerName: string;
  organizerEmail: string | null;
  sendInvites: boolean;
  canManage: boolean;
  games: string[];
  participants: EventParticipantView[];
  createdAt: string;
  updatedAt: string;
  cancelledAt: string | null;
  icsUrl: string;
}

export interface EventListItem {
  id: string;
  title: string;
  startsAt: string;
  endsAt: string;
  timeZone: string;
  locationName: string;
  meetLink: string | null;
  isPublic: boolean;
  status: EventStatus;
  locale: Locale;
  organizerName: string;
  games: string[];
  participantCount: number;
  createdAt: string;
}

export interface EventViewer {
  userId?: string;
  organizerKeyHash?: string;
  email?: string;
  name?: string;
}

export interface NotificationSummary {
  emails: { sent: number; failed: number; skipped: number; pending: number };
  sms: { sent: number; failed: number; skipped: number; pending: number };
  calendarStatus: CalendarStatus;
  calendarError?: string | null;
  meetLink?: string | null;
}

export interface MaskedContact {
  value: string | null;
  masked: boolean;
}

export function maskEmail(email: string | null | undefined): string | null {
  if (!email) return null;
  const [local, domain] = email.split('@');
  if (!domain) return '***';
  const visible = local.slice(0, 1);
  return `${visible}***@${domain}`;
}

export function maskPhone(phone: string | null | undefined): string | null {
  if (!phone) return null;
  const digits = phone.replace(/\s+/g, '');
  if (digits.length <= 5) return '****';
  const prefix = digits.startsWith('+') ? digits.slice(0, 3) : digits.slice(0, 2);
  return `${prefix}****${digits.slice(-2)}`;
}

export function maskContact(value: string | null, kind: 'email' | 'phone'): MaskedContact {
  if (!value) return { value: null, masked: false };
  return {
    value: kind === 'email' ? maskEmail(value) : maskPhone(value),
    masked: true,
  };
}
