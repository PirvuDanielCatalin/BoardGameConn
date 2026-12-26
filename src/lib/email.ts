import { INTL_LOCALES, type Locale } from '@/i18n/config';
import { getEmailConfig } from './config';
import { encodeIcsBase64 } from './ics';
import { getNotificationTexts } from './notification-texts';
import { formatEventTimeRange } from './timezone';

export interface EmailEventInfo {
  id: string;
  title: string;
  description: string;
  startsAt: string;
  endsAt: string;
  timeZone: string;
  locationName: string;
  locationAddress: string;
  meetLink: string | null;
  locale: Locale;
  organizerName: string;
  organizerEmail?: string | null;
  /** Numele localizate ale jocurilor alese. */
  games: string[];
  eventUrl: string;
  calendarUrl: string;
}

export interface SendEmailResult {
  ok: boolean;
  skipped?: boolean;
  id?: string;
  error?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** „Sâmbătă, 24 decembrie 2026” / „Saturday, 24 December 2026” */
export function formatEventDay(isoDate: string, timeZone: string, locale: Locale): string {
  const date = new Date(isoDate);
  const formatted = new Intl.DateTimeFormat(INTL_LOCALES[locale], {
    timeZone,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function formatWhenLine(event: Pick<EmailEventInfo, 'startsAt' | 'endsAt' | 'timeZone' | 'locale'>): string {
  const day = formatEventDay(event.startsAt, event.timeZone, event.locale);
  const time = formatEventTimeRange(event.startsAt, event.endsAt, event.timeZone, event.locale);
  return `${day}, ${time}`;
}

function formatWhereLine(event: Pick<EmailEventInfo, 'locationName' | 'locationAddress'>): string {
  return event.locationAddress ? `${event.locationName}, ${event.locationAddress}` : event.locationName;
}

function replaceTemplate(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => vars[key] ?? match);
}

export interface BuiltEmail {
  subject: string;
  html: string;
  text: string;
}

interface EmailBuildInput {
  participantName: string;
  event: EmailEventInfo;
}

function emailShell(options: {
  locale: Locale;
  heading: string;
  intro: string;
  bodyRows: string;
  buttonsHtml: string;
  noteHtml: string;
  footer: string;
}): string {
  const t = getNotificationTexts(options.locale);
  const htmlLang = options.locale === 'en' ? 'en' : 'ro';
  return `<!DOCTYPE html>
<html lang="${htmlLang}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escapeHtml(options.heading)}</title></head>
<body style="margin:0;padding:0;background:#f5ead2;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1d1a16;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5ead2;padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fbf4e4;border:3px solid #1d1a16;border-radius:18px;box-shadow:6px 6px 0 #1d1a16;overflow:hidden;">
        <tr><td style="background:#1f4b3f;padding:18px 28px;color:#fbf4e4;font-size:18px;font-weight:800;letter-spacing:0.3px;">🎲 BoardGameConn</td></tr>
        <tr><td style="padding:28px;">
          <h1 style="margin:0 0 10px;font-size:26px;line-height:1.2;color:#1d1a16;">${escapeHtml(options.heading)}</h1>
          <p style="margin:0 0 20px;font-size:16px;line-height:1.55;color:#3b342b;">${escapeHtml(options.intro)}</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fff8ea;border:2px solid #1d1a16;border-radius:12px;padding:0;margin:0 0 20px;">
            ${options.bodyRows}
          </table>
          ${options.buttonsHtml}
          ${options.noteHtml}
          <p style="margin:22px 0 0;font-size:12px;line-height:1.5;color:#6b6154;">${escapeHtml(options.footer)}</p>
          <p style="margin:4px 0 0;font-size:12px;line-height:1.5;color:#6b6154;">${escapeHtml(t.emailFooter)}</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function detailRow(label: string, valueHtml: string): string {
  return `<tr>
    <td style="padding:10px 16px 0;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#7a6a56;vertical-align:top;width:92px;">${escapeHtml(label)}</td>
    <td style="padding:8px 16px 0;font-size:15px;line-height:1.45;color:#1d1a16;">${valueHtml}</td>
  </tr>`;
}

function buttonHtml(href: string, label: string, primary: boolean): string {
  const bg = primary ? '#d2552f' : '#fbf4e4';
  const color = primary ? '#fff8ea' : '#1d1a16';
  return `<a href="${escapeHtml(href)}" style="display:inline-block;margin:0 8px 10px 0;padding:12px 20px;background:${bg};color:${color};border:2px solid #1d1a16;border-radius:10px;box-shadow:3px 3px 0 #1d1a16;font-size:14px;font-weight:700;text-decoration:none;">${escapeHtml(label)}</a>`;
}

export function buildInviteEmail(input: EmailBuildInput): BuiltEmail {
  const { event, participantName } = input;
  const t = getNotificationTexts(event.locale);
  const vars = { title: event.title, organizer: event.organizerName };
  const subject = replaceTemplate(t.inviteSubject, vars);
  const heading = t.emailHeading;
  const intro = replaceTemplate(t.emailIntro, vars);
  const when = formatWhenLine(event);
  const where = formatWhereLine(event);
  const gamesText = event.games.join(' · ');

  const rows: string[] = [];
  rows.push(detailRow(t.emailWhenLabel, escapeHtml(when)));
  rows.push(detailRow(t.emailWhereLabel, escapeHtml(where)));
  if (event.meetLink) {
    rows.push(
      detailRow(
        t.emailOnlineLabel,
        `<a href="${escapeHtml(event.meetLink)}" style="color:#1f4b3f;font-weight:700;word-break:break-all;">${escapeHtml(event.meetLink)}</a>`,
      ),
    );
  }
  rows.push(detailRow(t.emailGamesLabel, escapeHtml(gamesText)));
  rows.push(detailRow(t.emailOrganizerLabel, escapeHtml(event.organizerName)));
  if (event.description) {
    rows.push(detailRow('', `<span style="color:#4a4136;">${escapeHtml(event.description)}</span>`));
  }
  rows.push('<tr><td colspan="2" style="height:12px;line-height:12px;">&nbsp;</td></tr>');

  const buttons: string[] = [];
  if (event.meetLink) buttons.push(buttonHtml(event.meetLink, t.emailMeetButton, true));
  buttons.push(buttonHtml(event.calendarUrl, t.emailCalendarButton, false));
  buttons.push(buttonHtml(event.eventUrl, t.emailViewEventButton, false));

  const html = emailShell({
    locale: event.locale,
    heading,
    intro,
    bodyRows: rows.join(''),
    buttonsHtml: `<div style="margin:4px 0 4px;">${buttons.join('')}</div>`,
    noteHtml: `<p style="margin:10px 0 0;font-size:13px;line-height:1.55;color:#5a5042;">${escapeHtml(t.emailIcsNote)}</p>`,
    footer: '',
  });

  const textLines = [
    heading,
    '',
    `${intro} (${participantName})`,
    '',
    `${t.emailWhenLabel}: ${when}`,
    `${t.emailWhereLabel}: ${where}`,
  ];
  if (event.meetLink) textLines.push(`${t.emailOnlineLabel}: ${event.meetLink}`);
  textLines.push(`${t.emailGamesLabel}: ${gamesText}`);
  textLines.push(`${t.emailOrganizerLabel}: ${event.organizerName}`);
  if (event.description) textLines.push('', event.description);
  textLines.push('', `${t.emailCalendarButton}: ${event.calendarUrl}`);
  textLines.push(`${t.emailViewEventButton}: ${event.eventUrl}`);
  textLines.push('', t.emailIcsNote, t.emailFooter);

  return { subject, html, text: textLines.join('\n') };
}

export function buildCancellationEmail(input: EmailBuildInput): BuiltEmail {
  const { event, participantName } = input;
  const t = getNotificationTexts(event.locale);
  const when = formatWhenLine(event);
  const subject = replaceTemplate(t.cancelSubject, { title: event.title });
  const bodyText = replaceTemplate(t.cancelBody, { title: event.title, when });

  const rows = [
    detailRow(t.emailWhenLabel, `<span style="text-decoration:line-through;color:#7a6a56;">${escapeHtml(when)}</span>`),
    detailRow(t.emailWhereLabel, escapeHtml(formatWhereLine(event))),
    detailRow(t.emailOrganizerLabel, escapeHtml(event.organizerName)),
    '<tr><td colspan="2" style="height:12px;line-height:12px;">&nbsp;</td></tr>',
  ].join('');

  const html = emailShell({
    locale: event.locale,
    heading: t.cancelHeading,
    intro: bodyText,
    bodyRows: rows,
    buttonsHtml: `<div style="margin:4px 0;">${buttonHtml(event.eventUrl, t.emailViewEventButton, false)}</div>`,
    noteHtml: '',
    footer: t.cancelFooter,
  });

  const text = [
    t.cancelHeading,
    '',
    bodyText,
    '',
    t.emailFooter,
    participantName ? `${t.emailOrganizerLabel}: ${event.organizerName}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  return { subject, html, text };
}

async function sendViaResend(params: {
  to: string;
  built: BuiltEmail;
  ics: string;
  icsFilename: string;
  replyTo?: string | null;
}): Promise<SendEmailResult> {
  const config = getEmailConfig();
  if (!config) return { ok: false, skipped: true, error: 'Resend nu este configurat.' };

  const payload: Record<string, unknown> = {
    from: `${config.fromName} <${config.fromEmail}>`,
    to: [params.to],
    subject: params.built.subject,
    html: params.built.html,
    text: params.built.text,
    attachments: [
      {
        filename: params.icsFilename,
        content: encodeIcsBase64(params.ics),
        content_type: 'text/calendar',
      },
    ],
  };
  if (params.replyTo) payload.reply_to = params.replyTo;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15_000),
    });
    if (!response.ok) {
      let message = `HTTP ${response.status}`;
      try {
        const data = (await response.json()) as { message?: string; error?: string };
        message = data.message ?? data.error ?? message;
      } catch {
        // păstrăm mesajul HTTP
      }
      return { ok: false, error: `Resend: ${message}`.slice(0, 400) };
    }
    const data = (await response.json()) as { id?: string };
    return { ok: true, id: data.id };
  } catch (error) {
    return {
      ok: false,
      error: `Resend: ${error instanceof Error ? error.message : 'eroare de rețea'}`.slice(0, 400),
    };
  }
}

export async function sendInviteEmail(params: {
  to: string;
  participantName: string;
  event: EmailEventInfo;
  ics: string;
}): Promise<SendEmailResult> {
  const built = buildInviteEmail({ participantName: params.participantName, event: params.event });
  return sendViaResend({
    to: params.to,
    built,
    ics: params.ics,
    icsFilename: 'boardgameconn.ics',
    replyTo: params.event.organizerEmail,
  });
}

export async function sendCancellationEmail(params: {
  to: string;
  participantName: string;
  event: EmailEventInfo;
  ics: string;
}): Promise<SendEmailResult> {
  const built = buildCancellationEmail({ participantName: params.participantName, event: params.event });
  return sendViaResend({
    to: params.to,
    built,
    ics: params.ics,
    icsFilename: 'boardgameconn-cancelled.ics',
    replyTo: params.event.organizerEmail,
  });
}
