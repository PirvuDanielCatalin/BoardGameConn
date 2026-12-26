'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  CalendarDays,
  CalendarPlus,
  CheckCircle2,
  CircleDashed,
  Clock,
  Dices,
  Globe2,
  Loader2,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserPlus,
  Users,
} from 'lucide-react';
import type { Game } from '@/data/games';
import {
  formatPlayTimeForLocale,
  formatPlayersForLocale,
  searchGames,
} from '@/data/localize';
import { LOCALE_COOKIE, LOCALE_LABELS, type Locale } from '@/i18n/config';
import { useI18n } from '@/i18n/client';
import { useAppAuth } from '@/components/providers/auth';
import { useFeatures } from '@/components/providers/features';
import { storeOrganizerKey } from '@/lib/client-storage';
import { MAX_PARTICIPANTS, createValidation } from '@/lib/validation';
import {
  COMMON_TIME_ZONES,
  DEFAULT_TIME_ZONE,
  detectBrowserTimeZone,
  formatDuration,
  formatEventDateLong,
  isValidTimeZone,
  zonedDateTimeToUtc,
} from '@/lib/timezone';
import { GameArtwork } from '@/components/games/game-artwork';

interface ParticipantRow {
  id: number;
  name: string;
  email: string;
  phone: string;
}

interface IssueLike {
  path: string;
  message: string;
}

const DURATION_OPTIONS = [30, 45, 60, 90, 120, 180, 240, 300, 360];

function buildParticipantErrors(
  issues: IssueLike[],
  activeRows: ParticipantRow[],
): Record<string, string> {
  const map: Record<string, string> = {};
  for (const issue of issues) {
    let path = issue.path;
    const match = /^participants\.(\d+)(?:\.(.*))?$/.exec(path);
    if (match) {
      const row = activeRows[Number(match[1])];
      if (row) path = `participants.${row.id}${match[2] ? `.${match[2]}` : ''}`;
    }
    if (!(path in map)) map[path] = issue.message;
  }
  return map;
}

export function EventForm({ games }: { games: Game[] }) {
  const { t, locale } = useI18n();
  const router = useRouter();
  const auth = useAppAuth();
  const features = useFeatures();
  const validation = useMemo(() => createValidation(locale), [locale]);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('19:00');
  const [durationMinutes, setDurationMinutes] = useState('120');
  const [timeZone, setTimeZone] = useState<string>(DEFAULT_TIME_ZONE);
  const [locationName, setLocationName] = useState('');
  const [locationAddress, setLocationAddress] = useState('');
  const [meetLink, setMeetLink] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [selectedGames, setSelectedGames] = useState<string[]>([]);
  const [gameQuery, setGameQuery] = useState('');
  const [participants, setParticipants] = useState<ParticipantRow[]>([
    { id: 1, name: '', email: '', phone: '' },
  ]);
  const [organizerName, setOrganizerName] = useState('');
  const [organizerEmail, setOrganizerEmail] = useState('');
  const [sendInvites, setSendInvites] = useState(true);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [apiError, setApiError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const nextRowId = useRef(2);
  const timeZoneTouched = useRef(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const firstMount = useRef(true);

  // Detectează fusul orar al browserului după hidratare.
  useEffect(() => {
    if (timeZoneTouched.current) return;
    const detected = detectBrowserTimeZone();
    if (isValidTimeZone(detected)) setTimeZone(detected);
  }, []);

  // Precompletează organizatorul din contul conectat (Clerk sau demo).
  useEffect(() => {
    if (!auth.isLoaded) return;
    if (auth.user?.name) setOrganizerName((value) => value || auth.user?.name || '');
    if (auth.user?.email) setOrganizerEmail((value) => value || auth.user?.email || '');
  }, [auth.isLoaded, auth.user]);

  // Curăță erorile la schimbarea limbii (mesajele sunt localizate).
  useEffect(() => {
    if (firstMount.current) {
      firstMount.current = false;
      return;
    }
    setErrors({});
    setApiError(null);
  }, [locale]);

  const activeRows = useMemo(
    () => participants.filter((row) => row.name.trim() || row.email.trim() || row.phone.trim()),
    [participants],
  );

  const filteredGames = useMemo(() => searchGames(games, gameQuery), [games, gameQuery]);

  const previewDate = useMemo(() => {
    if (!date || !time) return null;
    try {
      const startsAt = zonedDateTimeToUtc(date, time, timeZone);
      return formatEventDateLong(startsAt, timeZone, locale);
    } catch {
      return null;
    }
  }, [date, time, timeZone, locale]);

  const timeZoneOptions = useMemo(() => {
    const values = COMMON_TIME_ZONES.map((zone) => zone.value);
    if (timeZone && !values.includes(timeZone)) return [timeZone, ...values];
    return values;
  }, [timeZone]);

  const clearError = (path: string) => {
    setErrors((previous) => {
      if (!(path in previous)) return previous;
      const next = { ...previous };
      delete next[path];
      return next;
    });
  };

  const clearErrorsWithPrefix = (prefix: string) => {
    setErrors((previous) => {
      const next: Record<string, string> = {};
      let changed = false;
      for (const key of Object.keys(previous)) {
        if (key === prefix || key.startsWith(`${prefix}.`)) changed = true;
        else next[key] = previous[key];
      }
      return changed ? next : previous;
    });
  };

  const setError = (path: string, message: string) => {
    setErrors((previous) => ({ ...previous, [path]: message }));
  };

  const errorFor = (path: string): string | undefined => errors[path];

  const updateParticipant = (id: number, field: 'name' | 'email' | 'phone', value: string) => {
    setParticipants((rows) => rows.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
    clearError(`participants.${id}.${field}`);
    if (field === 'email' || field === 'phone') clearError(`participants.${id}.email`);
    clearError('participants');
  };

  const addParticipant = () => {
    if (participants.length >= MAX_PARTICIPANTS) return;
    const id = nextRowId.current;
    nextRowId.current += 1;
    setParticipants((rows) => [...rows, { id, name: '', email: '', phone: '' }]);
    clearError('participants');
  };

  const removeParticipant = (id: number) => {
    setParticipants((rows) => (rows.length <= 1 ? rows : rows.filter((row) => row.id !== id)));
    clearErrorsWithPrefix(`participants.${id}`);
  };

  const toggleGame = (slug: string) => {
    setSelectedGames((current) =>
      current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug],
    );
    clearError('games');
  };

  const scrollToSummary = () => {
    window.setTimeout(() => {
      summaryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      summaryRef.current?.focus({ preventScroll: true });
    }, 30);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setApiError(null);

    const rowsForSubmit = participants.filter(
      (row) => row.name.trim() || row.email.trim() || row.phone.trim(),
    );

    const payload = {
      title: title.trim(),
      description: description.trim(),
      date,
      time,
      durationMinutes: Number(durationMinutes),
      timeZone,
      locationName: locationName.trim(),
      locationAddress: locationAddress.trim(),
      meetLink: meetLink.trim(),
      isPublic,
      sendInvites,
      organizerName: organizerName.trim(),
      organizerEmail: organizerEmail.trim(),
      games: selectedGames,
      participants: rowsForSubmit.map((row) => ({
        name: row.name.trim(),
        email: row.email.trim(),
        phone: row.phone.trim(),
      })),
      locale,
    };

    const parsed = validation.eventInputSchema.safeParse(payload);
    const rawIssues: IssueLike[] = [];
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        rawIssues.push({ path: issue.path.map(String).join('.'), message: issue.message });
      }
    }
    const mapped = buildParticipantErrors(rawIssues, rowsForSubmit);

    // Mesaje specifice pentru câmpurile goale / reguli de business.
    if (!title.trim()) mapped.title = t('eventNew.titleRequired');
    if (!date) mapped.date = t('eventNew.dateRequired');
    if (!time) mapped.time = t('eventNew.timeRequired');
    if (!locationName.trim()) mapped.locationName = t('eventNew.locationRequired');
    if (organizerName.trim().length < 2) mapped.organizerName = t('eventNew.organizerRequired');
    if (selectedGames.length === 0) mapped.games = t('eventNew.needGame');
    if (rowsForSubmit.length === 0) mapped.participants = t('eventNew.needParticipant');
    for (const row of rowsForSubmit) {
      if (!row.name.trim()) mapped[`participants.${row.id}.name`] = t('eventNew.participantNameRequired');
      if (!row.email.trim() && !row.phone.trim()) {
        mapped[`participants.${row.id}.email`] = t('eventNew.participantContactRequired');
      }
    }

    const hasErrors = Object.keys(mapped).length > 0;
    if (hasErrors || !parsed.success) {
      setErrors(mapped);
      scrollToSummary();
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const headers = await auth.getRequestHeaders(locale);
      const response = await fetch('/api/events', {
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await response.json().catch(() => null)) as
        | {
            event?: { id: string };
            organizerKey?: string;
            error?: string;
            code?: string;
            issues?: IssueLike[];
          }
        | null;

      if (!response.ok || !data?.event) {
        if (response.status === 429) {
          setApiError(data?.error || t('eventNew.rateLimited'));
        } else if (response.status === 401) {
          setApiError(data?.error || t('eventNew.authError'));
        } else if (Array.isArray(data?.issues) && data.issues.length > 0) {
          const mappedApi = buildParticipantErrors(
            data.issues.map((issue) => ({ path: String(issue.path), message: issue.message })),
            rowsForSubmit,
          );
          setErrors(mappedApi);
          setApiError(data.error || t('eventNew.fixErrors'));
        } else {
          setApiError(data?.error || t('eventNew.errorGeneric'));
        }
        scrollToSummary();
        return;
      }

      if (data.organizerKey) storeOrganizerKey(data.organizerKey);
      try {
        document.cookie = `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=31536000; SameSite=Lax`;
      } catch {
        // cookie-ul poate fi indisponibil; limba rămâne în contextul client
      }
      router.push(`/evenimente/${data.event.id}?created=1`);
    } catch (error) {
      console.error('Crearea evenimentului a eșuat', error);
      setApiError(t('eventNew.errorGeneric'));
      scrollToSummary();
    } finally {
      setSubmitting(false);
    }
  };

  const errorList = Object.entries(errors);
  const activeGames = games.filter((game) => selectedGames.includes(game.slug));
  const inviteLanguage = LOCALE_LABELS[locale];
  const maxReached = participants.length >= MAX_PARTICIPANTS;

  return (
    <div className="container-page py-10 sm:py-14">
      <div className="max-w-3xl">
        <span className="section-eyebrow">
          <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
          {t('eventNew.eyebrow')}
        </span>
        <h1 className="section-title mt-4">{t('eventNew.title')}</h1>
        <p className="section-subtitle">{t('eventNew.subtitle')}</p>
        <p className="mt-3 text-xs font-bold text-muted">{t('eventNew.requiredHint')}</p>
      </div>

      <div className="mt-8 grid gap-7 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <form id="event-form" noValidate onSubmit={handleSubmit} className="space-y-6">
          <div
            ref={summaryRef}
            tabIndex={-1}
            className={errorList.length > 0 || apiError ? 'scroll-mt-24 space-y-3 outline-none' : 'sr-only'}
            aria-live="polite"
          >
            {apiError ? (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-2xl border-2 border-terra-dark bg-terra/10 px-4 py-3.5 text-sm font-bold leading-snug text-terra-dark"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{apiError}</span>
              </div>
            ) : null}
            {errorList.length > 0 ? (
              <div
                role="alert"
                className="rounded-2xl border-2 border-terra-dark bg-terra/10 px-4 py-3.5 text-sm text-terra-dark"
              >
                <p className="flex items-center gap-2 font-extrabold">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {t('eventNew.errorSummary')}
                </p>
                <ul className="mt-2 list-inside list-disc space-y-1 text-xs font-semibold">
                  {errorList.slice(0, 8).map(([path, message]) => (
                    <li key={path}>{message}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          {/* 1. Detalii */}
          <section className="neo-card bg-cream p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-mustard font-display text-base font-extrabold text-ink shadow-hard-sm">
                1
              </span>
              <h2 className="font-display text-xl font-extrabold text-ink sm:text-2xl">
                {t('eventNew.sectionDetails')}
              </h2>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label htmlFor="event-title" className="field-label">
                  {t('eventNew.titleLabel')}
                </label>
                <input
                  id="event-title"
                  type="text"
                  value={title}
                  onChange={(event) => {
                    setTitle(event.target.value);
                    clearError('title');
                  }}
                  placeholder={t('eventNew.titlePlaceholder')}
                  maxLength={90}
                  autoComplete="off"
                  aria-invalid={Boolean(errorFor('title'))}
                  aria-describedby={errorFor('title') ? 'event-title-error' : undefined}
                  className="field-input"
                />
                {errorFor('title') ? (
                  <p id="event-title-error" className="field-error">
                    {errorFor('title')}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="event-description" className="field-label">
                  {t('eventNew.descriptionLabel')}
                </label>
                <textarea
                  id="event-description"
                  rows={3}
                  value={description}
                  onChange={(event) => {
                    setDescription(event.target.value);
                    clearError('description');
                  }}
                  placeholder={t('eventNew.descriptionPlaceholder')}
                  maxLength={800}
                  aria-invalid={Boolean(errorFor('description'))}
                  className="field-input min-h-[5.5rem] resize-y"
                />
                {errorFor('description') ? <p className="field-error">{errorFor('description')}</p> : null}
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label htmlFor="event-date" className="field-label">
                    {t('eventNew.dateLabel')}
                  </label>
                  <input
                    id="event-date"
                    type="date"
                    value={date}
                    onChange={(event) => {
                      setDate(event.target.value);
                      clearError('date');
                      clearError('time');
                    }}
                    aria-invalid={Boolean(errorFor('date'))}
                    aria-describedby={errorFor('date') ? 'event-date-error' : undefined}
                    className="field-input"
                  />
                  {errorFor('date') ? (
                    <p id="event-date-error" className="field-error">
                      {errorFor('date')}
                    </p>
                  ) : null}
                </div>
                <div>
                  <label htmlFor="event-time" className="field-label">
                    {t('eventNew.timeLabel')}
                  </label>
                  <input
                    id="event-time"
                    type="time"
                    value={time}
                    onChange={(event) => {
                      setTime(event.target.value);
                      clearError('time');
                    }}
                    aria-invalid={Boolean(errorFor('time'))}
                    aria-describedby={errorFor('time') ? 'event-time-error' : undefined}
                    className="field-input"
                  />
                  {errorFor('time') ? (
                    <p id="event-time-error" className="field-error">
                      {errorFor('time')}
                    </p>
                  ) : null}
                </div>
                <div>
                  <label htmlFor="event-duration" className="field-label">
                    {t('eventNew.durationLabel')}
                  </label>
                  <select
                    id="event-duration"
                    value={durationMinutes}
                    onChange={(event) => {
                      setDurationMinutes(event.target.value);
                      clearError('durationMinutes');
                    }}
                    className="field-input"
                  >
                    {DURATION_OPTIONS.map((minutes) => (
                      <option key={minutes} value={String(minutes)}>
                        {formatDuration(minutes)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="event-timezone" className="field-label">
                    {t('eventNew.timeZoneLabel')}
                  </label>
                  <select
                    id="event-timezone"
                    value={timeZone}
                    onChange={(event) => {
                      timeZoneTouched.current = true;
                      setTimeZone(event.target.value);
                      clearError('timeZone');
                      clearError('time');
                    }}
                    className="field-input"
                  >
                    {timeZoneOptions.map((zone) => (
                      <option key={zone} value={zone}>
                        {zone}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <p className="field-help">{t('eventNew.timeZoneHelp')}</p>
              {errorFor('timeZone') ? <p className="field-error">{errorFor('timeZone')}</p> : null}
            </div>
          </section>

          {/* 2. Loc */}
          <section className="neo-card bg-cream p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-teal font-display text-base font-extrabold text-paper shadow-hard-sm">
                2
              </span>
              <h2 className="font-display text-xl font-extrabold text-ink sm:text-2xl">
                {t('eventNew.sectionPlace')}
              </h2>
            </div>

            <div className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="event-location" className="field-label">
                    {t('eventNew.locationNameLabel')}
                  </label>
                  <input
                    id="event-location"
                    type="text"
                    value={locationName}
                    onChange={(event) => {
                      setLocationName(event.target.value);
                      clearError('locationName');
                    }}
                    placeholder={t('eventNew.locationNamePlaceholder')}
                    maxLength={120}
                    aria-invalid={Boolean(errorFor('locationName'))}
                    aria-describedby={errorFor('locationName') ? 'event-location-error' : undefined}
                    className="field-input"
                  />
                  {errorFor('locationName') ? (
                    <p id="event-location-error" className="field-error">
                      {errorFor('locationName')}
                    </p>
                  ) : null}
                </div>
                <div>
                  <label htmlFor="event-address" className="field-label">
                    {t('eventNew.locationAddressLabel')}
                  </label>
                  <input
                    id="event-address"
                    type="text"
                    value={locationAddress}
                    onChange={(event) => {
                      setLocationAddress(event.target.value);
                      clearError('locationAddress');
                    }}
                    placeholder={t('eventNew.locationAddressPlaceholder')}
                    maxLength={200}
                    className="field-input"
                  />
                  {errorFor('locationAddress') ? <p className="field-error">{errorFor('locationAddress')}</p> : null}
                </div>
              </div>

              <div>
                <label htmlFor="event-meet" className="field-label">
                  {t('eventNew.meetLinkLabel')}
                </label>
                <input
                  id="event-meet"
                  type="url"
                  inputMode="url"
                  value={meetLink}
                  onChange={(event) => {
                    setMeetLink(event.target.value);
                    clearError('meetLink');
                  }}
                  placeholder={t('eventNew.meetLinkPlaceholder')}
                  maxLength={500}
                  aria-invalid={Boolean(errorFor('meetLink'))}
                  aria-describedby={errorFor('meetLink') ? 'event-meet-error' : 'event-meet-help'}
                  className="field-input"
                />
                {errorFor('meetLink') ? (
                  <p id="event-meet-error" className="field-error">
                    {errorFor('meetLink')}
                  </p>
                ) : (
                  <p id="event-meet-help" className="field-help">
                    {features.googleCalendar
                      ? t('eventNew.meetLinkHelpGoogleOn')
                      : t('eventNew.meetLinkHelpGoogleOff')}
                  </p>
                )}
              </div>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border-2 border-ink/15 bg-paper p-3.5 transition hover:border-ink">
                <input
                  type="checkbox"
                  checked={isPublic}
                  onChange={(event) => setIsPublic(event.target.checked)}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-[#1f4b3f]"
                />
                <span>
                  <span className="flex items-center gap-1.5 text-sm font-extrabold text-ink">
                    {isPublic ? (
                      <Globe2 className="h-4 w-4 text-forest" aria-hidden="true" />
                    ) : (
                      <Lock className="h-4 w-4 text-muted" aria-hidden="true" />
                    )}
                    {t('eventNew.isPublicLabel')}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-muted">{t('eventNew.isPublicHelp')}</span>
                </span>
              </label>
            </div>
          </section>

          {/* 3. Jocuri */}
          <section className="neo-card bg-cream p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-terra font-display text-base font-extrabold text-cream shadow-hard-sm">
                  3
                </span>
                <h2 className="font-display text-xl font-extrabold text-ink sm:text-2xl">
                  {t('eventNew.sectionGames')}
                </h2>
              </div>
              <span className={`chip-soft ${selectedGames.length > 0 ? 'border-forest/40 text-forest' : ''}`}>
                <Dices className="h-3 w-3" aria-hidden="true" />
                {t('eventNew.gamesSelected', { count: selectedGames.length })}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">{t('eventNew.gamesHelp')}</p>

            <div className="relative mt-4">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={gameQuery}
                onChange={(event) => setGameQuery(event.target.value)}
                placeholder={t('eventNew.gameSearchPlaceholder')}
                aria-label={t('eventNew.gameSearchAria')}
                className="field-input pl-10"
                autoComplete="off"
              />
            </div>

            <div
              className="mt-4 grid max-h-[24rem] gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2"
              role="group"
              aria-label={t('eventNew.sectionGames')}
            >
              {filteredGames.map((game) => {
                const checked = selectedGames.includes(game.slug);
                return (
                  <label
                    key={game.slug}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 p-2.5 transition ${
                      checked
                        ? 'border-ink bg-mustard/35 shadow-hard-sm'
                        : 'border-ink/15 bg-paper hover:border-ink/60'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleGame(game.slug)}
                      aria-label={t('eventNew.selectGameAria', { game: game.name })}
                      className="h-4 w-4 shrink-0 accent-[#1f4b3f]"
                    />
                    <span className="h-11 w-16 shrink-0 overflow-hidden rounded-lg border-2 border-ink">
                      <GameArtwork artKey={game.artKey} palette={game.palette} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-display text-sm font-extrabold leading-tight text-ink">
                        {game.name}
                      </span>
                      <span className="mt-0.5 block text-[11px] font-semibold text-muted">
                        {formatPlayersForLocale(game.players, locale)} · {formatPlayTimeForLocale(game.playTime)}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
            {errorFor('games') ? (
              <p className="field-error" role="alert">
                {errorFor('games')}
              </p>
            ) : null}
          </section>

          {/* 4. Participanți */}
          <section className="neo-card bg-cream p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-forest font-display text-base font-extrabold text-paper shadow-hard-sm">
                  4
                </span>
                <h2 className="font-display text-xl font-extrabold text-ink sm:text-2xl">
                  {t('eventNew.sectionParticipants')}
                </h2>
              </div>
              <span className="chip-soft">
                <Users className="h-3 w-3" aria-hidden="true" />
                {activeRows.length} / {participants.length}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">{t('eventNew.participantsHelp')}</p>

            <div className="mt-5 space-y-3">
              {participants.map((row, index) => {
                const nameError = errorFor(`participants.${row.id}.name`);
                const emailError = errorFor(`participants.${row.id}.email`);
                const phoneError = errorFor(`participants.${row.id}.phone`);
                return (
                  <div key={row.id} className="rounded-2xl border-2 border-ink/15 bg-paper p-3.5 sm:p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-muted">
                        <UserPlus className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                        {t('eventNew.participantRow', { n: index + 1 })}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeParticipant(row.id)}
                        disabled={participants.length <= 1}
                        aria-label={`${t('eventNew.removeParticipant')} ${index + 1}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border-2 border-ink/20 text-muted transition hover:border-terra hover:bg-terra/10 hover:text-terra-dark disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-3">
                      <div>
                        <label htmlFor={`participant-${row.id}-name`} className="field-label text-xs">
                          {t('eventNew.participantName')}
                        </label>
                        <input
                          id={`participant-${row.id}-name`}
                          type="text"
                          value={row.name}
                          onChange={(event) => updateParticipant(row.id, 'name', event.target.value)}
                          placeholder={t('eventNew.participantNamePlaceholder')}
                          maxLength={80}
                          autoComplete="off"
                          aria-invalid={Boolean(nameError)}
                          aria-describedby={nameError ? `participant-${row.id}-name-error` : undefined}
                          className="field-input py-2"
                        />
                        {nameError ? (
                          <p id={`participant-${row.id}-name-error`} className="field-error">
                            {nameError}
                          </p>
                        ) : null}
                      </div>
                      <div>
                        <label htmlFor={`participant-${row.id}-email`} className="field-label text-xs">
                          {t('eventNew.participantEmail')}
                        </label>
                        <input
                          id={`participant-${row.id}-email`}
                          type="email"
                          inputMode="email"
                          value={row.email}
                          onChange={(event) => updateParticipant(row.id, 'email', event.target.value)}
                          placeholder={t('eventNew.participantEmailPlaceholder')}
                          maxLength={160}
                          autoComplete="off"
                          aria-invalid={Boolean(emailError)}
                          aria-describedby={
                            emailError ? `participant-${row.id}-email-error` : `participant-${row.id}-contact-hint`
                          }
                          className="field-input py-2"
                        />
                        {emailError ? (
                          <p id={`participant-${row.id}-email-error`} className="field-error">
                            {emailError}
                          </p>
                        ) : null}
                      </div>
                      <div>
                        <label htmlFor={`participant-${row.id}-phone`} className="field-label text-xs">
                          {t('eventNew.participantPhone')}
                        </label>
                        <input
                          id={`participant-${row.id}-phone`}
                          type="tel"
                          inputMode="tel"
                          value={row.phone}
                          onChange={(event) => updateParticipant(row.id, 'phone', event.target.value)}
                          placeholder={t('eventNew.participantPhonePlaceholder')}
                          maxLength={30}
                          autoComplete="off"
                          aria-invalid={Boolean(phoneError)}
                          aria-describedby={
                            phoneError ? `participant-${row.id}-phone-error` : `participant-${row.id}-contact-hint`
                          }
                          className="field-input py-2"
                        />
                        {phoneError ? (
                          <p id={`participant-${row.id}-phone-error`} className="field-error">
                            {phoneError}
                          </p>
                        ) : null}
                      </div>
                    </div>
                    <p id={`participant-${row.id}-contact-hint`} className="mt-2 text-[11px] font-semibold text-muted">
                      {t('eventNew.participantContactHint')}
                    </p>
                  </div>
                );
              })}
            </div>

            {errorFor('participants') ? (
              <p className="field-error" role="alert">
                {errorFor('participants')}
              </p>
            ) : null}

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={addParticipant}
                disabled={maxReached}
                className="neo-btn neo-btn-secondary neo-btn-sm disabled:opacity-60"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                {t('eventNew.addParticipant')}
              </button>
              {maxReached ? (
                <span className="text-xs font-bold text-muted">
                  {t('eventNew.participantLimit', { max: MAX_PARTICIPANTS })}
                </span>
              ) : null}
            </div>
          </section>

          {/* 5. Organizator */}
          <section className="neo-card bg-cream p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-berry font-display text-base font-extrabold text-cream shadow-hard-sm">
                5
              </span>
              <h2 className="font-display text-xl font-extrabold text-ink sm:text-2xl">
                {t('eventNew.sectionOrganizer')}
              </h2>
            </div>

            <div className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="organizer-name" className="field-label">
                    {t('eventNew.organizerNameLabel')}
                  </label>
                  <input
                    id="organizer-name"
                    type="text"
                    value={organizerName}
                    onChange={(event) => {
                      setOrganizerName(event.target.value);
                      clearError('organizerName');
                    }}
                    placeholder={t('eventNew.organizerNamePlaceholder')}
                    maxLength={80}
                    autoComplete="name"
                    aria-invalid={Boolean(errorFor('organizerName'))}
                    aria-describedby={errorFor('organizerName') ? 'organizer-name-error' : undefined}
                    className="field-input"
                  />
                  {errorFor('organizerName') ? (
                    <p id="organizer-name-error" className="field-error">
                      {errorFor('organizerName')}
                    </p>
                  ) : null}
                </div>
                <div>
                  <label htmlFor="organizer-email" className="field-label">
                    {t('eventNew.organizerEmailLabel')}
                  </label>
                  <input
                    id="organizer-email"
                    type="email"
                    inputMode="email"
                    value={organizerEmail}
                    onChange={(event) => {
                      setOrganizerEmail(event.target.value);
                      clearError('organizerEmail');
                    }}
                    placeholder={t('eventNew.organizerEmailPlaceholder')}
                    maxLength={160}
                    autoComplete="email"
                    aria-invalid={Boolean(errorFor('organizerEmail'))}
                    aria-describedby={
                      errorFor('organizerEmail') ? 'organizer-email-error' : 'organizer-email-help'
                    }
                    className="field-input"
                  />
                  {errorFor('organizerEmail') ? (
                    <p id="organizer-email-error" className="field-error">
                      {errorFor('organizerEmail')}
                    </p>
                  ) : (
                    <p id="organizer-email-help" className="field-help">
                      {t('eventNew.organizerEmailHelp')}
                    </p>
                  )}
                </div>
              </div>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border-2 border-ink/15 bg-paper p-3.5 transition hover:border-ink">
                <input
                  type="checkbox"
                  checked={sendInvites}
                  onChange={(event) => setSendInvites(event.target.checked)}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-[#1f4b3f]"
                />
                <span>
                  <span className="flex items-center gap-1.5 text-sm font-extrabold text-ink">
                    <Mail className="h-4 w-4 text-forest" aria-hidden="true" />
                    {t('eventNew.sendInvitesLabel')}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-muted">
                    {sendInvites ? t('eventNew.sendInvitesHelp') : t('eventNew.sendInvitesOffHelp')}
                  </span>
                </span>
              </label>

              <div className="flex items-start gap-2 rounded-xl border-2 border-dashed border-forest/30 bg-forest/[0.06] px-3.5 py-3 text-xs font-semibold leading-relaxed text-forest">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t('eventNew.inviteLanguageNote', { language: inviteLanguage })}</span>
              </div>

              <p className="flex items-start gap-2 rounded-xl border-2 border-dashed border-ink/20 bg-paper px-3.5 py-3 text-xs font-semibold leading-relaxed text-muted">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                <span>{auth.clerkEnabled ? t('eventNew.clerkOrganizerNote') : t('eventNew.demoOrganizerNote')}</span>
              </p>
            </div>
          </section>

          <div className="flex flex-wrap items-center gap-3 lg:hidden">
            <button type="submit" disabled={submitting} className="neo-btn neo-btn-primary flex-1 justify-center px-6 py-3.5 disabled:opacity-60">
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <CalendarPlus className="h-4 w-4" aria-hidden="true" />
              )}
              {submitting ? t('eventNew.submitting') : t('eventNew.submit')}
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              disabled={submitting}
              className="neo-btn neo-btn-secondary px-5 py-3.5"
            >
              {t('common.cancel')}
            </button>
          </div>
        </form>

        {/* Rezumat lipicios */}
        <aside className="space-y-4 lg:sticky lg:top-24">
          <div className="neo-card bg-cream p-5">
            <h2 className="flex items-center gap-2 font-display text-lg font-extrabold text-ink">
              <CalendarDays className="h-4 w-4 text-terra" aria-hidden="true" />
              {t('eventNew.title')}
            </h2>

            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-[11px] font-extrabold uppercase tracking-wider text-muted">
                  {t('eventNew.titleLabel')}
                </dt>
                <dd className="mt-0.5 break-words font-bold text-ink">
                  {title.trim() || <span className="font-normal text-muted/70">—</span>}
                </dd>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-terra" aria-hidden="true" />
                <div className="min-w-0">
                  <dt className="text-[11px] font-extrabold uppercase tracking-wider text-muted">
                    {t('eventNew.dateLabel')}
                  </dt>
                  <dd className="mt-0.5 break-words font-bold text-ink">
                    {previewDate ? (
                      <>
                        {previewDate}
                        <span className="block pt-0.5 text-xs font-semibold text-muted">
                          {formatDuration(Number(durationMinutes))} · {timeZone}
                        </span>
                      </>
                    ) : (
                      <span className="font-normal text-muted/70">
                        {date || '—'} {time || ''}
                      </span>
                    )}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                <div className="min-w-0">
                  <dt className="text-[11px] font-extrabold uppercase tracking-wider text-muted">
                    {t('eventNew.sectionPlace')}
                  </dt>
                  <dd className="mt-0.5 break-words font-bold text-ink">
                    {locationName.trim() || <span className="font-normal text-muted/70">—</span>}
                    {locationAddress.trim() ? (
                      <span className="block text-xs font-semibold text-muted">{locationAddress.trim()}</span>
                    ) : null}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Dices className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                <div className="min-w-0">
                  <dt className="text-[11px] font-extrabold uppercase tracking-wider text-muted">
                    {t('eventNew.sectionGames')}
                  </dt>
                  <dd className="mt-1 flex flex-wrap gap-1.5">
                    {activeGames.length > 0 ? (
                      activeGames.map((game) => (
                        <span
                          key={game.slug}
                          className="rounded-lg border border-ink/20 bg-paper px-2 py-0.5 text-[11px] font-bold text-ink"
                        >
                          {game.name}
                        </span>
                      ))
                    ) : (
                      <span className="font-normal text-muted/70">—</span>
                    )}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                <div>
                  <dt className="text-[11px] font-extrabold uppercase tracking-wider text-muted">
                    {t('eventNew.sectionParticipants')}
                  </dt>
                  <dd className="mt-0.5 font-bold text-ink">
                    {activeRows.length === 1
                      ? t('events.participantsOne')
                      : t('events.participantsMany', { count: activeRows.length })}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-5 border-t-2 border-dashed border-ink/15 pt-4">
              <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-muted">
                {t('footer.integrationsTitle')}
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-xs font-bold">
                {[
                  { label: t('footer.integrationClerk'), ok: features.clerk, icon: ShieldCheck },
                  { label: t('footer.integrationCalendar'), ok: features.googleCalendar, icon: CalendarDays },
                  { label: t('footer.integrationEmail'), ok: features.email, icon: Mail },
                  { label: t('footer.integrationSms'), ok: features.sms, icon: MessageSquare },
                ].map(({ label, ok, icon: Icon }) => (
                  <li key={label} className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-ink-soft">
                      <Icon className="h-3.5 w-3.5 text-terra" aria-hidden="true" />
                      {label}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                        ok ? 'bg-forest/10 text-forest' : 'bg-mustard/60 text-ink'
                      }`}
                    >
                      {ok ? (
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <CircleDashed className="h-3 w-3" aria-hidden="true" />
                      )}
                      {ok ? t('footer.statusReady') : t('footer.statusMissing')}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="submit"
              form="event-form"
              disabled={submitting}
              className="neo-btn neo-btn-primary mt-5 hidden w-full justify-center px-5 py-3.5 disabled:opacity-60 lg:inline-flex"
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <CalendarPlus className="h-4 w-4" aria-hidden="true" />
              )}
              {submitting ? t('eventNew.submitting') : t('eventNew.submit')}
            </button>
            <div className="mt-3 hidden justify-center lg:flex">
              <button
                type="button"
                onClick={() => router.back()}
                disabled={submitting}
                className="text-xs font-bold text-muted underline-offset-4 hover:text-ink hover:underline disabled:opacity-60"
              >
                {t('common.cancel')}
              </button>
            </div>
          </div>

          <p className="flex items-start gap-2 text-xs leading-relaxed text-muted">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terra" aria-hidden="true" />
            {t('eventNew.inviteLanguageNote', { language: inviteLanguage })}
          </p>
        </aside>
      </div>
    </div>
  );
}
