'use client';

import Link from 'next/link';
import {
  ArrowRight,
  CalendarDays,
  Clock,
  Dices,
  Globe2,
  Lock,
  MapPin,
  UserRound,
  Users,
} from 'lucide-react';
import type { EventListItem } from '@/lib/event-types';
import { getLocalizedGame } from '@/data/localize';
import { useI18n } from '@/i18n/client';
import {
  formatEventDateBadge,
  formatEventDateLong,
  formatEventTimeRange,
  formatTimeZoneLabel,
} from '@/lib/timezone';

/** Card pentru listele de evenimente (publice sau „ale mele”). */
export function EventCard({
  event,
  showVisibility = false,
}: {
  event: EventListItem;
  showVisibility?: boolean;
}) {
  const { t, locale } = useI18n();
  const badge = formatEventDateBadge(event.startsAt, event.timeZone, locale);
  const longDate = formatEventDateLong(event.startsAt, event.timeZone, locale);
  const timeRange = formatEventTimeRange(event.startsAt, event.endsAt, event.timeZone, locale);
  const timeZoneLabel = formatTimeZoneLabel(event.timeZone, locale);
  const gameNames = event.games
    .map((slug) => getLocalizedGame(slug, locale)?.name)
    .filter((name): name is string => Boolean(name));
  const cancelled = event.status === 'cancelled';
  const past = !cancelled && new Date(event.endsAt).getTime() < Date.now();
  const participantLabel =
    event.participantCount === 1
      ? t('events.participantsOne')
      : t('events.participantsMany', { count: event.participantCount });
  const href = `/evenimente/${event.id}`;

  return (
    <article
      className={`neo-card group flex h-full flex-col overflow-hidden transition-transform duration-200 hover:-translate-y-1 ${
        cancelled ? 'bg-paper/80 opacity-90' : 'bg-cream'
      }`}
    >
      <div className="flex items-start gap-4 border-b-2 border-ink/10 p-4 sm:p-5">
        <div
          className={`flex h-[4.5rem] w-[4.5rem] shrink-0 flex-col items-center justify-center rounded-2xl border-[3px] border-ink shadow-hard-sm ${
            cancelled ? 'bg-paper text-muted' : 'bg-mustard text-ink'
          }`}
          aria-hidden="true"
        >
          <span className="text-[10px] font-extrabold uppercase tracking-[0.12em]">{badge.weekday}</span>
          <span className="font-display text-3xl font-extrabold leading-none tabular">{badge.day}</span>
          <span className="text-[10px] font-extrabold uppercase tracking-[0.12em]">{badge.month}</span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {cancelled ? <span className="chip-terra">{t('events.badgeCancelled')}</span> : null}
            {past ? <span className="chip-soft">{t('events.pastBadge')}</span> : null}
            {showVisibility ? (
              event.isPublic ? (
                <span className="chip-forest">
                  <Globe2 className="h-3 w-3" aria-hidden="true" />
                  {t('events.badgePublic')}
                </span>
              ) : (
                <span className="chip-soft">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  {t('events.badgeUnlisted')}
                </span>
              )
            ) : null}
          </div>
          <h3 className="mt-1.5 font-display text-xl font-extrabold leading-tight text-ink">
            <Link
              href={href}
              className={`rounded-sm transition hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
                cancelled ? 'line-through decoration-terra decoration-2' : ''
              }`}
            >
              {event.title}
            </Link>
          </h3>
          <p className="mt-1.5 flex items-start gap-1.5 text-sm font-semibold leading-snug text-muted">
            <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-terra" aria-hidden="true" />
            <span>
              {longDate}
              <span className="block text-xs font-bold text-muted/85 sm:inline sm:text-sm">
                {' '}
                · {timeRange}
              </span>
            </span>
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="grid gap-2 text-sm text-ink-soft sm:grid-cols-2">
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
            <span className="min-w-0 break-words font-semibold">{event.locationName}</span>
          </p>
          <p className="flex items-start gap-2">
            <Users className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
            <span className="font-semibold">{participantLabel}</span>
          </p>
        </div>

        {gameNames.length > 0 ? (
          <div className="flex flex-wrap gap-1.5" aria-label={t('common.games')}>
            {gameNames.slice(0, 5).map((name) => (
              <span
                key={name}
                className="inline-flex items-center gap-1 rounded-lg border border-ink/20 bg-paper px-2 py-0.5 text-xs font-bold text-ink-soft"
              >
                <Dices className="h-3 w-3 text-terra" aria-hidden="true" />
                {name}
              </span>
            ))}
            {gameNames.length > 5 ? (
              <span className="rounded-lg border border-dashed border-ink/25 px-2 py-0.5 text-xs font-bold text-muted">
                +{gameNames.length - 5}
              </span>
            ) : null}
          </div>
        ) : null}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-ink/15 pt-3">
          <p className="flex min-w-0 items-center gap-1.5 text-xs font-semibold text-muted">
            <UserRound className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{event.organizerName}</span>
            <span className="inline-flex shrink-0 items-center gap-1 text-muted/80" title={timeZoneLabel}>
              <Clock className="h-3 w-3" aria-hidden="true" />
              <span className="max-w-[8rem] truncate">{timeZoneLabel}</span>
            </span>
          </p>
          <Link
            href={href}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg text-sm font-extrabold text-forest transition hover:gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            {t('events.viewDetails')}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
