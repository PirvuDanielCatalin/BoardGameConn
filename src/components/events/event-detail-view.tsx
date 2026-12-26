'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowLeft,
  Ban,
  CalendarDays,
  CalendarPlus,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Dices,
  Download,
  ExternalLink,
  Globe2,
  Loader2,
  Lock,
  Mail,
  MapPin,
  RefreshCw,
  Send,
  Share2,
  ShieldCheck,
  Smartphone,
  UserRound,
  Users,
  Video,
  X,
} from 'lucide-react';
import type { ChannelStatus, EventDetail, EventParticipantView } from '@/lib/event-types';
import { getLocalizedGame } from '@/data/localize';
import { useI18n } from '@/i18n/client';
import { useAppAuth } from '@/components/providers/auth';
import { buildGoogleCalendarUrl } from '@/lib/ics';
import {
  formatEventDateLong,
  formatEventTimeRange,
  formatTimeZoneLabel,
} from '@/lib/timezone';

interface Props {
  id: string;
  initialCreated?: boolean;
}

type CopyKind = 'link' | 'invite' | null;

async function writeClipboard(text: string): Promise<void> {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return;
    }
  } catch {
    // încercăm fallback-ul
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  textarea.style.top = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand('copy');
  textarea.remove();
  if (!ok) throw new Error('copy-failed');
}

function statusClasses(status: ChannelStatus): string {
  switch (status) {
    case 'sent':
      return 'border-forest/40 bg-forest/10 text-forest';
    case 'failed':
      return 'border-terra-dark/40 bg-terra/10 text-terra-dark';
    case 'pending':
      return 'border-ink/25 bg-mustard/50 text-ink';
    case 'skipped':
    default:
      return 'border-ink/20 bg-paper text-muted';
  }
}

function providerLabel(
  t: ReturnType<typeof useI18n>['t'],
  provider: string | null,
): string | null {
  if (!provider) return null;
  if (provider === 'resend') return t('eventDetail.viaResend');
  if (provider === 'google-calendar') return t('eventDetail.viaGoogle');
  if (provider === 'twilio') return t('eventDetail.viaTwilio');
  return provider;
}

function StatusPill({
  status,
  t,
}: {
  status: ChannelStatus | null;
  t: ReturnType<typeof useI18n>['t'];
}) {
  if (!status) return <span className="text-xs text-muted/70">—</span>;
  const labels: Record<ChannelStatus, string> = {
    pending: t('eventDetail.statusPending'),
    sent: t('eventDetail.statusSent'),
    failed: t('eventDetail.statusFailed'),
    skipped: t('eventDetail.statusSkipped'),
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-extrabold ${statusClasses(status)}`}
    >
      {labels[status]}
    </span>
  );
}

export function EventDetailView({ id, initialCreated = false }: Props) {
  const { t, locale } = useI18n();
  const auth = useAppAuth();

  const [event, setEvent] = useState<EventDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<'not-found' | 'generic' | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [createdBanner, setCreatedBanner] = useState(initialCreated);
  const [pageUrl, setPageUrl] = useState('');

  const [copyKind, setCopyKind] = useState<CopyKind>(null);
  const [copyError, setCopyError] = useState<string | null>(null);
  const copyTimer = useRef<number | null>(null);

  const [retrying, setRetrying] = useState(false);
  const [retryDone, setRetryDone] = useState(false);
  const [retryError, setRetryError] = useState<string | null>(null);

  const [confirmCancel, setConfirmCancel] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [cancelError, setCancelError] = useState<string | null>(null);

  useEffect(() => {
    setPageUrl(`${window.location.origin}/evenimente/${id}`);
  }, [id]);

  useEffect(() => {
    setCreatedBanner(initialCreated);
  }, [initialCreated]);

  useEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!auth.isLoaded) return undefined;
    let cancelled = false;
    setLoading(true);
    setLoadError(null);
    const load = async () => {
      try {
        const headers = await auth.getRequestHeaders(locale);
        const response = await fetch(`/api/events/${id}`, { headers, cache: 'no-store' });
        if (response.status === 404) {
          if (!cancelled) setLoadError('not-found');
          return;
        }
        if (!response.ok) throw new Error('event-load-failed');
        const data = (await response.json()) as { event?: EventDetail };
        if (!data.event) throw new Error('event-missing');
        if (!cancelled) setEvent(data.event);
      } catch (error) {
        console.error('Încărcarea evenimentului a eșuat', error);
        if (!cancelled) setLoadError('generic');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [id, auth, locale, reloadKey]);

  const gameNames = useMemo(
    () =>
      (event?.games ?? []).map((slug) => getLocalizedGame(slug, locale)?.name ?? slug),
    [event, locale],
  );

  const flashCopy = useCallback(
    (kind: Exclude<CopyKind, null>) => {
      setCopyError(null);
      setCopyKind(kind);
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopyKind(null), 2600);
    },
    [],
  );

  const handleCopyLink = async () => {
    if (!event) return;
    const url = pageUrl || `${window.location.origin}/evenimente/${event.id}`;
    try {
      await writeClipboard(url);
      flashCopy('link');
    } catch {
      setCopyError(t('eventDetail.copyError'));
    }
  };

  const buildInviteText = (): string => {
    if (!event) return '';
    const url = pageUrl || `${window.location.origin}/evenimente/${event.id}`;
    const longDate = formatEventDateLong(event.startsAt, event.timeZone, locale);
    const range = formatEventTimeRange(event.startsAt, event.endsAt, event.timeZone, locale);
    const tzLabel = formatTimeZoneLabel(event.timeZone, locale);
    const when = `${longDate}, ${range} (${tzLabel})`;
    const where =
      [event.locationName, event.locationAddress].filter(Boolean).join(', ') || event.locationName;
    const lines = [
      t('eventDetail.inviteIntro', { title: event.title }),
      t('eventDetail.inviteWhen', { when }),
      t('eventDetail.inviteWhere', { where }),
      event.meetLink ? t('eventDetail.inviteMeet', { url: event.meetLink }) : null,
      t('eventDetail.inviteGames', { games: gameNames.join(', ') }),
      t('eventDetail.inviteDetails', { url }),
    ].filter((line): line is string => Boolean(line));
    return lines.join('\n');
  };

  const handleCopyInvite = async () => {
    try {
      await writeClipboard(buildInviteText());
      flashCopy('invite');
    } catch {
      setCopyError(t('eventDetail.copyError'));
    }
  };

  const handleRetry = async () => {
    if (!event || retrying) return;
    setRetrying(true);
    setRetryError(null);
    setRetryDone(false);
    try {
      const headers = await auth.getRequestHeaders(locale);
      const response = await fetch(`/api/events/${event.id}/notify`, {
        method: 'POST',
        headers,
      });
      const data = (await response.json().catch(() => null)) as
        | { event?: EventDetail; error?: string }
        | null;
      if (!response.ok || !data?.event) {
        setRetryError(data?.error || t('eventDetail.retryError'));
        return;
      }
      setEvent(data.event);
      setRetryDone(true);
    } catch (error) {
      console.error('Retrimiterea notificărilor a eșuat', error);
      setRetryError(t('eventDetail.retryError'));
    } finally {
      setRetrying(false);
    }
  };

  const handleCancel = async () => {
    if (!event || cancelling) return;
    setCancelling(true);
    setCancelError(null);
    try {
      const headers = await auth.getRequestHeaders(locale);
      const response = await fetch(`/api/events/${event.id}`, {
        method: 'DELETE',
        headers,
      });
      const data = (await response.json().catch(() => null)) as
        | { event?: EventDetail; error?: string }
        | null;
      if (!response.ok || !data?.event) {
        setCancelError(data?.error || t('eventDetail.cancelError'));
        return;
      }
      setEvent(data.event);
      setConfirmCancel(false);
    } catch (error) {
      console.error('Anularea evenimentului a eșuat', error);
      setCancelError(t('eventDetail.cancelError'));
    } finally {
      setCancelling(false);
    }
  };

  /* ── Stări de încărcare / eroare ─────────────────────────────────────── */

  if (loading && !event) {
    return (
      <div className="container-page py-10 sm:py-14">
        <div className="mx-auto flex max-w-xl flex-col items-center rounded-2xl border-[3px] border-ink bg-cream p-10 text-center shadow-hard">
          <Loader2 className="h-8 w-8 animate-spin text-forest" aria-hidden="true" />
          <p className="mt-4 text-sm font-extrabold text-ink" role="status">
            {t('eventDetail.loading')}
          </p>
          <div className="mt-6 w-full animate-pulse space-y-3">
            <div className="mx-auto h-8 w-2/3 rounded-lg bg-ink/10" />
            <div className="mx-auto h-4 w-1/2 rounded-lg bg-ink/10" />
          </div>
        </div>
      </div>
    );
  }

  if (loadError === 'not-found') {
    return (
      <div className="container-page py-12 sm:py-16">
        <div className="neo-card mx-auto flex max-w-xl flex-col items-center p-8 text-center sm:p-10">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl border-[3px] border-ink bg-mustard text-ink shadow-hard-sm">
            <CalendarDays className="h-8 w-8" aria-hidden="true" />
          </span>
          <h1 className="mt-5 font-display text-3xl font-extrabold text-ink">{t('eventDetail.notFoundTitle')}</h1>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{t('eventDetail.notFoundText')}</p>
          <Link href="/evenimente" className="neo-btn neo-btn-primary mt-6">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t('eventDetail.backToEvents')}
          </Link>
        </div>
      </div>
    );
  }

  if (loadError || !event) {
    return (
      <div className="container-page py-12 sm:py-16">
        <div className="neo-card mx-auto flex max-w-xl flex-col items-center p-8 text-center sm:p-10">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl border-[3px] border-ink bg-terra text-cream shadow-hard-sm">
            <AlertCircle className="h-8 w-8" aria-hidden="true" />
          </span>
          <h1 className="mt-5 font-display text-2xl font-extrabold text-ink">{t('eventDetail.loadError')}</h1>
          <button type="button" onClick={() => setReloadKey((key) => key + 1)} className="neo-btn neo-btn-primary mt-6">
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            {t('common.retry')}
          </button>
        </div>
      </div>
    );
  }

  /* ── Date derivate ───────────────────────────────────────────────────── */

  const longDate = formatEventDateLong(event.startsAt, event.timeZone, locale);
  const timeRange = formatEventTimeRange(event.startsAt, event.endsAt, event.timeZone, locale);
  const timeZoneLabel = formatTimeZoneLabel(event.timeZone, locale);
  const cancelled = event.status === 'cancelled';
  const finished = !cancelled && new Date(event.endsAt).getTime() < Date.now();
  const where = [event.locationName, event.locationAddress].filter(Boolean).join(', ');
  const eventUrl = pageUrl || `/evenimente/${event.id}`;

  const googleCalendarUrl = buildGoogleCalendarUrl({
    title: event.title,
    startsAt: event.startsAt,
    endsAt: event.endsAt,
    location: where,
    details: [
      event.description,
      `${t('eventDetail.gamesTitle')}: ${gameNames.join(', ')}`,
      `${t('eventDetail.organizerLabel')}: ${event.organizerName}`,
      event.meetLink ? `Google Meet: ${event.meetLink}` : '',
      eventUrl,
    ]
      .filter(Boolean)
      .join('\n'),
  });

  const shareUrl = pageUrl || '';

  const emailStats = { sent: 0, failed: 0, skipped: 0, pending: 0 };
  const smsStats = { sent: 0, failed: 0, skipped: 0, pending: 0 };
  for (const participant of event.participants) {
    if (participant.email && participant.emailStatus) {
      emailStats[participant.emailStatus] += 1;
    }
    if (participant.phone && participant.smsStatus) {
      smsStats[participant.smsStatus] += 1;
    }
  }

  const calendarLabel =
    event.calendarStatus === 'created'
      ? t('eventDetail.calendarCreated')
      : event.calendarStatus === 'failed'
        ? t('eventDetail.calendarFailed')
        : event.calendarStatus === 'deleted'
          ? t('eventDetail.calendarDeleted')
          : t('eventDetail.calendarSkipped');

  const calendarTone =
    event.calendarStatus === 'created'
      ? 'border-forest/40 bg-forest/10 text-forest'
      : event.calendarStatus === 'failed'
        ? 'border-terra-dark/40 bg-terra/10 text-terra-dark'
        : 'border-ink/20 bg-paper text-muted';

  const copyMessage = copyKind === 'link' ? t('eventDetail.linkCopied') : copyKind === 'invite' ? t('eventDetail.inviteCopied') : null;

  return (
    <div className="container-page py-8 sm:py-12">
      <Link
        href="/evenimente"
        className="inline-flex items-center gap-1.5 rounded-lg text-sm font-extrabold text-forest transition hover:gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {t('eventDetail.backToEvents')}
      </Link>

      {createdBanner && !cancelled ? (
        <div className="mt-5 flex items-start gap-3 rounded-2xl border-[3px] border-ink bg-forest px-4 py-3.5 text-paper shadow-hard sm:items-center">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mustard sm:mt-0" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <p className="font-display text-lg font-extrabold leading-tight">{t('eventDetail.createdBanner')}</p>
            <p className="mt-0.5 text-xs font-semibold text-paper/85">{t('eventDetail.createdBannerHint')}</p>
          </div>
          <button
            type="button"
            onClick={() => setCreatedBanner(false)}
            aria-label={t('common.close')}
            className="rounded-lg border-2 border-paper/30 p-1 text-paper transition hover:bg-paper/15"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : null}

      {cancelled ? (
        <div className="mt-5 flex items-start gap-3 rounded-2xl border-[3px] border-terra-dark bg-terra/10 px-4 py-4 text-terra-dark">
          <Ban className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-display text-lg font-extrabold leading-tight">{t('eventDetail.cancelledBanner')}</p>
            <p className="mt-1 text-xs font-semibold leading-relaxed">{t('eventDetail.cancelledBannerText')}</p>
          </div>
        </div>
      ) : null}

      <header className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            {cancelled ? <span className="chip-terra">{t('events.badgeCancelled')}</span> : null}
            {finished ? <span className="chip-soft">{t('eventDetail.finished')}</span> : null}
            {event.canManage ? (
              <span className="chip-forest">
                <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                {t('eventDetail.statusOrganizerBadge')}
              </span>
            ) : null}
            {event.isPublic ? (
              <span className="chip-soft">
                <Globe2 className="h-3 w-3" aria-hidden="true" />
                {t('events.badgePublic')}
              </span>
            ) : (
              <span className="chip-soft">
                <Lock className="h-3 w-3" aria-hidden="true" />
                {t('events.badgeUnlisted')}
              </span>
            )}
          </div>
          <h1
            className={`mt-3 font-display text-3xl font-extrabold leading-[1.02] tracking-tight text-ink sm:text-4xl lg:text-5xl ${
              cancelled ? 'line-through decoration-terra decoration-4' : ''
            }`}
          >
            {event.title}
          </h1>
          {event.description ? (
            <p className="mt-4 max-w-2xl whitespace-pre-line text-base leading-relaxed text-ink-soft">
              {event.description}
            </p>
          ) : null}
          <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold text-muted">
            <span className="inline-flex items-center gap-1.5">
              <UserRound className="h-4 w-4 text-forest" aria-hidden="true" />
              {t('eventDetail.organizerLabel')}: <strong className="text-ink-soft">{event.organizerName}</strong>
            </span>
            {event.canManage && event.organizerEmail ? (
              <a
                href={`mailto:${event.organizerEmail}`}
                className="inline-flex items-center gap-1.5 text-forest underline-offset-4 hover:underline"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {event.organizerEmail}
              </a>
            ) : null}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2 lg:max-w-[17rem] lg:justify-end">
          <button type="button" onClick={handleCopyLink} className="neo-btn neo-btn-secondary neo-btn-sm">
            {copyKind === 'link' ? (
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {copyKind === 'link' ? t('common.copied') : t('eventDetail.copyLink')}
          </button>
          <button type="button" onClick={handleCopyInvite} className="neo-btn neo-btn-primary neo-btn-sm">
            <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            {t('eventDetail.copyInvite')}
          </button>
        </div>
      </header>

      <div className="mt-4 min-h-[1.25rem] text-xs font-extrabold" aria-live="polite">
        {copyMessage ? (
          <span className="inline-flex items-center gap-1.5 text-forest">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            {copyMessage}
          </span>
        ) : null}
        {copyError ? (
          <span className="inline-flex items-center gap-1.5 text-terra-dark" role="alert">
            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
            {copyError}
          </span>
        ) : null}
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <section className="neo-card bg-cream p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-mustard text-ink shadow-hard-sm">
              <CalendarDays className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="font-display text-xl font-extrabold text-ink">{t('eventDetail.when')}</h2>
          </div>
          <p className="mt-4 font-display text-lg font-extrabold leading-snug text-ink">{longDate}</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-ink-soft">
            <Clock className="h-4 w-4 text-terra" aria-hidden="true" />
            {timeRange}
            <span className="text-xs font-semibold text-muted">({timeZoneLabel})</span>
          </p>
        </section>

        <section className="neo-card bg-cream p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-teal text-paper shadow-hard-sm">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="font-display text-xl font-extrabold text-ink">{t('eventDetail.where')}</h2>
          </div>
          <p className="mt-4 font-display text-lg font-extrabold leading-snug text-ink">{event.locationName}</p>
          <p className="mt-1 text-sm font-semibold text-ink-soft">
            {event.locationAddress || <span className="font-normal text-muted">{t('eventDetail.addressMissing')}</span>}
          </p>
          <div className="mt-4 border-t-2 border-dashed border-ink/15 pt-3.5">
            {event.meetLink ? (
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={event.meetLink}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="neo-btn neo-btn-primary neo-btn-sm"
                >
                  <Video className="h-3.5 w-3.5" aria-hidden="true" />
                  {t('eventDetail.meetJoin')}
                </a>
                <span className="chip-soft">
                  <Video className="h-3 w-3" aria-hidden="true" />
                  {t('eventDetail.online')}
                </span>
              </div>
            ) : (
              <div className="rounded-xl border-2 border-dashed border-ink/20 bg-paper px-3.5 py-3">
                <p className="text-xs font-extrabold uppercase tracking-wide text-muted">
                  {t('eventDetail.meetMissing')}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{t('eventDetail.meetMissingText')}</p>
              </div>
            )}
          </div>
        </section>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <div className="space-y-6">
          <section className="neo-card bg-cream p-5 sm:p-6">
            <h2 className="flex items-center gap-2 font-display text-xl font-extrabold text-ink">
              <Dices className="h-5 w-5 text-terra" aria-hidden="true" />
              {t('eventDetail.gamesTitle')}
              <span className="chip-soft ml-1">{gameNames.length}</span>
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {event.games.map((slug, index) => {
                const game = getLocalizedGame(slug, locale);
                return (
                  <Link
                    key={`${slug}-${index}`}
                    href={`/jocuri/${slug}`}
                    className="inline-flex items-center gap-2 rounded-xl border-2 border-ink/20 bg-paper px-3 py-2 text-sm font-extrabold text-ink transition hover:border-ink hover:bg-mustard/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                  >
                    <Dices className="h-4 w-4 text-forest" aria-hidden="true" />
                    {game?.name ?? slug}
                  </Link>
                );
              })}
            </div>
          </section>

          <section className="neo-card bg-cream p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 font-display text-xl font-extrabold text-ink">
                <Users className="h-5 w-5 text-forest" aria-hidden="true" />
                {t('eventDetail.participantsTitle')}
                <span className="chip-soft ml-1">{event.participants.length}</span>
              </h2>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              {event.canManage
                ? t('eventDetail.participantsOrganizerNote')
                : t('eventDetail.participantsPrivateNote')}
            </p>

            {event.participants.length === 0 ? (
              <p className="mt-4 rounded-xl border-2 border-dashed border-ink/20 bg-paper px-4 py-6 text-center text-sm font-semibold text-muted">
                {t('events.participantsMany', { count: 0 })}
              </p>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="table-clean min-w-[34rem]">
                  <thead>
                    <tr>
                      <th>{t('eventDetail.colName')}</th>
                      <th>{t('eventDetail.colEmail')}</th>
                      <th>{t('eventDetail.colPhone')}</th>
                      {event.canManage ? (
                        <>
                          <th>{t('eventDetail.colEmailStatus')}</th>
                          <th>{t('eventDetail.colSmsStatus')}</th>
                        </>
                      ) : null}
                    </tr>
                  </thead>
                  <tbody>
                    {event.participants.map((participant) => (
                      <ParticipantRow
                        key={participant.id}
                        participant={participant}
                        canManage={event.canManage}
                        t={t}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {event.canManage ? (
            <section className="neo-card bg-cream p-5 sm:p-6">
              <h2 className="flex items-center gap-2 font-display text-xl font-extrabold text-ink">
                <Send className="h-5 w-5 text-forest" aria-hidden="true" />
                {t('eventDetail.notificationsTitle')}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {event.sendInvites ? t('eventDetail.retryHint') : t('eventNew.sendInvitesOffHelp')}
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border-2 border-ink/15 bg-paper p-4">
                  <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-muted">
                    <Mail className="h-3.5 w-3.5 text-terra" aria-hidden="true" />
                    {t('eventDetail.notifEmailLabel')}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px] font-extrabold">
                    {emailStats.pending > 0 ? (
                      <span className="rounded-full border border-ink/25 bg-mustard/50 px-2 py-0.5 text-ink">
                        {t('eventDetail.notifPending', { count: emailStats.pending })}
                      </span>
                    ) : null}
                    <span className="rounded-full border border-forest/40 bg-forest/10 px-2 py-0.5 text-forest">
                      {t('eventDetail.notifSent', { sent: emailStats.sent })}
                    </span>
                    {emailStats.failed > 0 ? (
                      <span className="rounded-full border border-terra-dark/40 bg-terra/10 px-2 py-0.5 text-terra-dark">
                        {t('eventDetail.notifFailed', { count: emailStats.failed })}
                      </span>
                    ) : null}
                    {emailStats.skipped > 0 ? (
                      <span className="rounded-full border border-ink/20 bg-paper px-2 py-0.5 text-muted">
                        {t('eventDetail.notifSkipped', { count: emailStats.skipped })}
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="rounded-xl border-2 border-ink/15 bg-paper p-4">
                  <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-muted">
                    <Smartphone className="h-3.5 w-3.5 text-terra" aria-hidden="true" />
                    {t('eventDetail.notifSmsLabel')}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px] font-extrabold">
                    {smsStats.pending > 0 ? (
                      <span className="rounded-full border border-ink/25 bg-mustard/50 px-2 py-0.5 text-ink">
                        {t('eventDetail.notifPending', { count: smsStats.pending })}
                      </span>
                    ) : null}
                    <span className="rounded-full border border-forest/40 bg-forest/10 px-2 py-0.5 text-forest">
                      {t('eventDetail.notifSent', { sent: smsStats.sent })}
                    </span>
                    {smsStats.failed > 0 ? (
                      <span className="rounded-full border border-terra-dark/40 bg-terra/10 px-2 py-0.5 text-terra-dark">
                        {t('eventDetail.notifFailed', { count: smsStats.failed })}
                      </span>
                    ) : null}
                    {smsStats.skipped > 0 ? (
                      <span className="rounded-full border border-ink/20 bg-paper px-2 py-0.5 text-muted">
                        {t('eventDetail.notifSkipped', { count: smsStats.skipped })}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border-2 border-ink/15 bg-paper px-4 py-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-muted">
                  {t('eventDetail.calendarStatusLabel')}
                </span>
                <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold ${calendarTone}`}>
                  {calendarLabel}
                </span>
                {event.calendarError ? (
                  <span className="w-full text-[11px] font-semibold text-terra-dark">
                    {t('eventDetail.errorDetails', { error: event.calendarError })}
                  </span>
                ) : null}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                {event.sendInvites && !cancelled ? (
                  <button
                    type="button"
                    onClick={() => void handleRetry()}
                    disabled={retrying}
                    className="neo-btn neo-btn-secondary neo-btn-sm disabled:opacity-60"
                  >
                    {retrying ? (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <RefreshCw className="h-4 w-4" aria-hidden="true" />
                    )}
                    {retrying ? t('eventDetail.retrying') : t('eventDetail.retryNotifications')}
                  </button>
                ) : null}
                {retryDone ? (
                  <span role="status" className="inline-flex items-center gap-1.5 text-xs font-extrabold text-forest">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    {t('eventDetail.retryDone')}
                  </span>
                ) : null}
              </div>
              {retryError ? (
                <p role="alert" className="mt-2 flex items-start gap-1.5 text-xs font-bold text-terra-dark">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {retryError}
                </p>
              ) : null}

              {!cancelled ? (
                <div className="mt-5 border-t-2 border-dashed border-ink/15 pt-4">
                  {!confirmCancel ? (
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmCancel(true);
                        setCancelError(null);
                      }}
                      className="neo-btn neo-btn-danger neo-btn-sm"
                    >
                      <Ban className="h-3.5 w-3.5" aria-hidden="true" />
                      {t('eventDetail.cancelEvent')}
                    </button>
                  ) : (
                    <div className="rounded-xl border-2 border-terra-dark bg-terra/10 p-4">
                      <p className="text-sm font-bold leading-relaxed text-terra-dark">
                        {t('eventDetail.cancelConfirm')}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => void handleCancel()}
                          disabled={cancelling}
                          className="neo-btn neo-btn-danger neo-btn-sm disabled:opacity-60"
                        >
                          {cancelling ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                          ) : (
                            <Ban className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          {cancelling ? t('eventDetail.cancelling') : t('eventDetail.cancelConfirmYes')}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmCancel(false)}
                          disabled={cancelling}
                          className="neo-btn neo-btn-secondary neo-btn-sm"
                        >
                          {t('eventDetail.cancelConfirmNo')}
                        </button>
                      </div>
                    </div>
                  )}
                  {cancelError ? (
                    <p role="alert" className="mt-2 flex items-start gap-1.5 text-xs font-bold text-terra-dark">
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {cancelError}
                    </p>
                  ) : null}
                </div>
              ) : null}
              {cancelled ? (
                <p className="mt-4 flex items-start gap-2 rounded-xl border-2 border-dashed border-ink/20 bg-paper px-3.5 py-3 text-xs font-semibold leading-relaxed text-muted">
                  <Download className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {t('eventDetail.cancelledIcsHint')}
                </p>
              ) : null}
            </section>
          ) : null}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24">
          <div className="neo-card bg-cream p-5">
            <h2 className="flex items-center gap-2 font-display text-lg font-extrabold text-ink">
              <Share2 className="h-4 w-4 text-terra" aria-hidden="true" />
              {t('eventDetail.share')}
            </h2>

            <p className="mt-3 truncate rounded-lg border-2 border-ink/15 bg-paper px-2.5 py-1.5 text-[11px] font-semibold text-muted" title={eventUrl}>
              {eventUrl}
            </p>

            <div className="mt-3 grid gap-2">
              <button type="button" onClick={handleCopyLink} className="neo-btn neo-btn-secondary neo-btn-sm w-full justify-start">
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                {t('eventDetail.copyLink')}
              </button>
              <button type="button" onClick={handleCopyInvite} className="neo-btn neo-btn-secondary neo-btn-sm w-full justify-start">
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                {t('eventDetail.copyInvite')}
              </button>
              <a
                href={googleCalendarUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="neo-btn neo-btn-primary neo-btn-sm w-full justify-start"
              >
                <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                {t('eventDetail.addToGoogleCalendar')}
              </a>
              <a
                href={event.icsUrl}
                download="boardgameconn.ics"
                className="neo-btn neo-btn-secondary neo-btn-sm w-full justify-start"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                {t('eventDetail.downloadIcs')}
              </a>
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-xl border-2 border-dashed border-ink/20 bg-paper px-3 py-2.5 text-[11px] font-semibold leading-relaxed text-muted">
              {event.isPublic ? (
                <Globe2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" aria-hidden="true" />
              ) : (
                <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
              )}
              <span>{event.isPublic ? t('eventDetail.publicNote') : t('eventDetail.unlistedNote')}</span>
            </div>
          </div>

          <div className="neo-card-soft bg-paper p-5">
            <h2 className="flex items-center gap-2 font-display text-lg font-extrabold text-ink">
              <UserRound className="h-4 w-4 text-forest" aria-hidden="true" />
              {t('eventDetail.organizerLabel')}
            </h2>
            <p className="mt-2 text-sm font-extrabold text-ink">{event.organizerName}</p>
            {event.canManage && event.organizerEmail ? (
              <a
                href={`mailto:${event.organizerEmail}`}
                className="mt-1 inline-flex items-center gap-1.5 break-all text-xs font-bold text-forest underline-offset-4 hover:underline"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {event.organizerEmail}
              </a>
            ) : null}
            <p className="mt-3 flex items-start gap-2 rounded-xl border-2 border-dashed border-ink/20 bg-cream px-3 py-2.5 text-xs font-semibold leading-relaxed text-muted">
              {event.canManage ? (
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
              ) : (
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
              )}
              <span>{event.canManage ? t('eventDetail.manageHint') : t('eventDetail.manageOnlyOrganizer')}</span>
            </p>
            {shareUrl ? (
              <a
                href={shareUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-forest underline-offset-4 hover:underline"
              >
                {t('common.details')}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </aside>
      </div>
    </div>
  );
}

function ParticipantRow({
  participant,
  canManage,
  t,
}: {
  participant: EventParticipantView;
  canManage: boolean;
  t: ReturnType<typeof useI18n>['t'];
}) {
  const emailProvider = providerLabel(t, participant.emailProvider);
  const smsProvider = providerLabel(t, participant.smsProvider);

  return (
    <tr>
      <td className="font-bold text-ink">{participant.name}</td>
      <td className="break-all text-ink-soft">
        {participant.email ? (
          <>
            <span>{participant.email}</span>
            {participant.emailIsMasked ? (
              <span className="sr-only"> ({t('eventDetail.participantsPrivateNote')})</span>
            ) : null}
          </>
        ) : (
          <span className="text-muted/70">—</span>
        )}
      </td>
      <td className="whitespace-nowrap text-ink-soft">
        {participant.phone ?? <span className="text-muted/70">—</span>}
      </td>
      {canManage ? (
        <>
          <td>
            {participant.email ? (
              <div className="space-y-1">
                <StatusPill status={participant.emailStatus} t={t} />
                {emailProvider ? (
                  <p className="text-[10px] font-semibold text-muted">{emailProvider}</p>
                ) : null}
                {participant.emailError ? (
                  <p className="max-w-[14rem] text-[10px] font-semibold leading-snug text-terra-dark">
                    {t('eventDetail.errorDetails', { error: participant.emailError })}
                  </p>
                ) : null}
              </div>
            ) : (
              <span className="inline-flex rounded-full border border-ink/20 bg-paper px-2 py-0.5 text-[11px] font-extrabold text-muted">
                {t('eventDetail.statusNoEmail')}
              </span>
            )}
          </td>
          <td>
            {participant.phone ? (
              <div className="space-y-1">
                <StatusPill status={participant.smsStatus} t={t} />
                {smsProvider ? <p className="text-[10px] font-semibold text-muted">{smsProvider}</p> : null}
                {participant.smsError ? (
                  <p className="max-w-[14rem] text-[10px] font-semibold leading-snug text-terra-dark">
                    {t('eventDetail.errorDetails', { error: participant.smsError })}
                  </p>
                ) : null}
              </div>
            ) : (
              <span className="inline-flex rounded-full border border-ink/20 bg-paper px-2 py-0.5 text-[11px] font-extrabold text-muted">
                {t('eventDetail.statusNoPhone')}
              </span>
            )}
          </td>
        </>
      ) : null}
    </tr>
  );
}
