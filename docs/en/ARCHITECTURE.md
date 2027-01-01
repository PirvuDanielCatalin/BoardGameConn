# Architecture — BoardGameConn

## 1. Overview

BoardGameConn is a **Next.js 16 (App Router)** application with React 19 and TypeScript, built as a **static export** (`output: 'export'` → `out/`), delivered on **Cloudflare Pages (classic)** with **Pages Functions** (`functions/`) and optionally packaged with **Capacitor** for Android/iOS. Application data is stored in a **Cloudflare D1** database (SQLite-compatible: the `boardgameconn` database, binding `DB`, migrations in `migrations/`), accessed from the Pages Functions through the async D1 APIs; authentication and the synchronised collection use **Clerk** (`@clerk/react` on the client, `@clerk/backend` in the Functions — not `@clerk/nextjs`); events use **Cal.com** for bookings, **Resend** for email and **WhatsApp** click-to-chat links; errors are monitored client-side with **Sentry**.

```
Browser / PWA / Capacitor
        │  HTTPS / JSON / cookies
        ▼
Cloudflare Pages
  ├─ Static export (out/): /jocuri, /evenimente, /colectie, /legal, /offline, /evenimente/nou
  ├─ Pages Functions (functions/):
  │    /api/events, /api/events/[id] (+ /notify, /ics), /api/health, /api/profiles/[username]
  │    static shells: /evenimente/[id] → client shell → GET /api/events/[id]
  │                   /profil/[username], /@[username] → client shell → GET /api/profiles/[username] (404 when missing)
  ├─ Libraries: db.ts (D1), notifications.ts, calcom.ts, email.ts, whatsapp.ts, legal-content.ts
  ├─ Clerk (@clerk/react on the client, @clerk/backend in the Functions)
  ├─ Sentry (@sentry/nextjs, client only)
  └─ D1: binding DB → boardgameconn database (migrations/0001_init.sql)
        │
        ├─ Clerk API (account, collection, public profile)
        ├─ Cal.com API v2 (dedicated event type + bookings)
        ├─ Resend API (email + .ics attachment)
        ├─ WhatsApp wa.me (locally generated link)
        └─ Sentry (errors/tracing, client-side)
```

## 2. Technology stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16.5.3 (App Router, Turbopack), React 19.3.1 |
| Language | Strict TypeScript 5.9 |
| Styling | Tailwind CSS 4 (`@theme` in `globals.css`) |
| Database | Cloudflare D1 (SQLite-compatible, async APIs; binding `DB` → the `boardgameconn` database; migrations in `migrations/`) |
| Auth | Clerk (`@clerk/backend` in Pages Functions, `@clerk/react` on the client, `@clerk/themes`, localisations) |
| Bookings | Cal.com API v2 (`CALCOM_BASE_URL`, `CALCOM_API_KEY`) |
| Email | Resend HTTP API (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `RESEND_FROM_NAME`) |
| WhatsApp | locally generated `https://wa.me/...` links (no API) |
| Monitoring | Sentry Next.js SDK (`@sentry/nextjs`), client-side only |
| Validation | Zod 4 |
| Icons | lucide-react |
| Testing | Vitest 5 (unit), Playwright (E2E) |
| PWA | Manifest + service worker + offline cache |
| Native | Capacitor 9 (`android/`, `ios/`) |
| Hosting | Cloudflare Pages (classic) + Pages Functions (`functions/`), static `out/` export |
| Container | Dockerfile + docker-compose.yml (legacy, not used for this deployment) |

## 3. Directory structure

```
src/
  app/
    layout.tsx                 # locale, providers, header/footer
    page.tsx                   # homepage
    globals.css                # design tokens + components
    jocuri/                    # catalogue + game detail
    colectie/                  # collection/wishlist
    evenimente/                # list, create, detail (static shells, populated client-side)
    profil/[username]/         # public profile (static shell)
    legal/[slug]/              # Privacy, GDPR, Terms, Cookies (RO/EN)
    offline/                   # PWA offline page
    global-error.tsx           # Sentry error boundary (client)
  components/
    games/                     # cards, catalogue, collection, artwork, YouTube
    events/                    # event form, list, detail
    layout/                    # header, footer, logo, language switcher
    profile/                   # public profile components
    providers/                 # auth, collections, features, PWA
    pwa/                       # install card, offline banner/content
  data/
    games.ts                   # 14 legacy games + GAME_SLUGS, gameFamily
    catalog-seeds.ts           # seed aggregator
    seeds/*.ts                 # per-family seeds (duel.ts etc.)
    localize.ts                # game localisation
  i18n/
    ro.ts, en.ts, config.ts    # dictionaries + Locale
  lib/
    config.ts                  # env + FeatureFlags (build-time fallback + runtime /api/health refresh)
    db.ts                      # D1 (async API) helpers for events/participants
    notifications.ts           # Cal.com + Resend orchestration
    calcom.ts                  # Cal.com API v2 client
    email.ts                   # Resend + email templates
    whatsapp.ts                # messages + wa.me URLs
    event-content.ts           # descriptions, ICS, email info
    event-types.ts             # event/participant types
    notification-texts.ts      # RO/EN email/WhatsApp/calendar texts
    ics.ts                     # ICS generator + calendar link
    validation.ts              # Zod schemas + phone normalisation
    timezone.ts                # date/time/time-zone formatting
    legal-content.ts           # RO/EN legal content
    collections.ts             # Clerk collection read/write
    public-profile.ts          # public profile (fetched from /api/profiles/[username])
    auth.ts                    # Clerk backend helpers (Bearer token verification)
    rate-limit.ts              # in-memory request limiting (per isolate)
  instrumentation-client.ts    # Sentry init (client only)
functions/                     # Pages Functions: api/events (+notify/ics), api/health,
                               # api/profiles/[username], shells /evenimente/[id],
                               # /profil/[username], /@[username]
migrations/                    # D1 migrations (0001_init.sql)
wrangler.toml                  # Pages config + D1 binding (DB → boardgameconn)
out/                           # generated static export (npm run build)
docs/
  ro/                          # documentation and legal texts in Romanian
  en/                          # documentation and legal texts in English
```

## 4. Catalogue and data

- `src/data/games.ts` keeps the 14 legacy games and core functions (`GAME_SLUGS`, alias resolution, `gameFamily`, `getRelatedGames`).
- `src/data/catalog-seeds.ts` combines the seeds from `src/data/seeds/*.ts` into `NEW_SEEDS`. `ISTANBUL_SEEDS` and `CLASSICS_SEEDS` are the latest added groups and bring the catalogue to **406 games** (291 non-expansions + 115 expansions).
- `buildFamilySeeds(config, briefs)` in `src/data/seeds/compact-seed.ts` fills missing fields, type category and expansion notes.
- Content is stored in ROMANIAN and ENGLISH; `localizeGame` exposes the form matching the current locale.
- Catalogue changes must update: seeds, `REQUESTED_GAMES` in `tests/unit/games.test.ts`, counts in i18n/E2E/README and, for a new family, `gameFamily()`.

## 5. D1 data model (SQLite-compatible)

Cloudflare D1 database: `boardgameconn` (binding `DB`, declared in `wrangler.toml`); the schema is defined in `migrations/0001_init.sql`. Commands: `npm run db:migrate:local` (local Wrangler state, used by `wrangler pages dev` and the E2E suite in `/tmp/opencode/boardgameconn-e2e-state`) and `npm run db:migrate:remote` (production, applied **before** the deploy, requires Wrangler authentication).

- **`events`:** id, title, description, starts_at, ends_at, time_zone, location_name, location_address, `calcom_booking_uid`, `calcom_booking_id`, `calendar_url`, `calendar_status` (`skipped|created|failed|deleted`), `calendar_error`, is_public, status (`active|cancelled`), locale, organizer_id, organizer_key_hash, organizer_name, organizer_email, send_invites, created_at, updated_at, cancelled_at.
- **`event_games`:** event_id + game_slug (position).
- **`participants`:** id, event_id, name, email, phone, email_status (`pending|sent|failed|skipped`), email_provider, email_error, email_sent_at, position, created_at.

Migrations are SQL files in `migrations/`, applied with Wrangler (`wrangler d1 migrations apply`). The code in `src/lib/db.ts` uses the async D1 APIs (`prepare`/`first`/`all`/`batch`) with minimal shared types so it works both in the Pages Functions and in the unit tests. Legacy Google/Twilio columns from the earliest SQLite versions remain in the schema as ignored columns; they are not used by the code.

## 6. Event flow

1. **Create:** `POST /api/events` validates with Zod, calculates the window (`startsAt`/`endsAt` from date + time + time zone + duration), saves the event, games and participants, then calls `runEventNotifications`.
2. **Notifications (`src/lib/notifications.ts`):**
   - If `sendInvites` is false, participants and calendar are marked `skipped` (except an already-created booking).
   - If Cal.com is configured, creates a booking (attendee = organiser or first participant with email; other participants with email become `guests`), saves `uid`, `id`, `calendarUrl`, status `created`; errors become `failed` + message.
   - Sends emails through Resend in a concurrency pool of 5; each participant gets status `sent/failed/skipped`.
3. **Resend:** `POST /api/events/[id]/notify` (organiser only) retries the Cal.com booking if it is `failed` or `skipped` with configuration, then unsent emails.
4. **Cancel:** `DELETE /api/events/[id]` marks the event `cancelled`, cancels the Cal.com booking, sends cancellation emails and updates statuses. Without configured keys, statuses remain `skipped` or `failed`, clearly flagged.
5. **Calendar:** `GET /api/events/[id]/ics` generates `.ics` (PUBLISH for active, CANCEL for cancelled). The add-to-calendar link is generated in `src/lib/ics.ts` (`buildCalendarUrl`).

## 7. Cal.com

`src/lib/calcom.ts` uses the v2 API with Bearer `CALCOM_API_KEY`:

- `GET /v2/me` (version `2024-08-13`) — profile and `defaultScheduleId`.
- `GET /v2/event-types?username=...` and `POST /v2/event-types` (version `2026-06-12`) — find/create a dedicated `BoardGameConn` event type (slug `boardgameconn`) with durations 15–720 min, `locations: [{type:'attendeeDefined'}]`, the account’s default schedule. `CALCOM_EVENT_TYPE_ID` can override the ID. Other applications’ event types are not touched.
- `POST /v2/bookings` and `POST /v2/bookings/{uid}/cancel` (version `2026-02-25`) — create/cancel the booking; sends `attendee`, `guests`, `location: attendeeDefined`, `metadata: {app:'BoardGameConn', eventId}`, `allowConflicts`, `allowBookingOutOfBounds`, `skipBookingLimits`, `lengthInMinutes` only when the event type allows multiple durations.
- The result is cached in memory for the resolved event type; `clearCalcomEventTypeCache()` is useful in tests.

## 8. Email, WhatsApp, SMS

- **Resend:** `src/lib/email.ts` sends `POST https://api.resend.com/emails` with Bearer, `from: RESEND_FROM_NAME <RESEND_FROM_EMAIL>`, HTML + text, base64 `.ics` attachment. Without a key → `skipped`.
- **WhatsApp:** `src/lib/whatsapp.ts` builds the localised invitation/cancellation messages and the `https://wa.me/<digits>?text=<encoded>` URL. The UI shows the button only to the organiser, for participants with a phone number; it opens in a new tab. There is no server-side call and no “sent” status.
- **SMS/Twilio:** completely removed. There are no Twilio dependencies or variables.

## 9. Authentication, collection, public profile

- **Clerk:** the client uses `@clerk/react` (a static export cannot use `@clerk/nextjs` server actions); the Pages Functions use `@clerk/backend` and `CLERK_SECRET_KEY` to verify `Authorization: Bearer <token>` tokens and to fetch profile data.
- **Collection:** for Clerk users, state is read/written in `unsafeMetadata.boardGameConn.collections` through a dedicated Clerk endpoint; foreign keys in `unsafeMetadata` are preserved. In demo mode, state comes from `localStorage` (`collections.ts` / provider); collections stay client-side, not in D1.
- **Public profile:** the username is stored in Clerk metadata; the `/profil/[username]` page is a static shell, loaded and populated client-side from `GET /api/profiles/<username>` (a Pages Function, `fetchPublicProfile` with `@clerk/backend`), without email/phone. The shell functions `/profil/[username]` and `/@[username]` serve the client shell and return 404 when the username does not exist.

## 10. Configuration and environment

All keys are documented in `.env.example` (local dev, for `npm run dev` / `npm run build`); in production, variables and secrets are configured in the Cloudflare Pages dashboard (build + runtime environments); the D1 database (binding `DB`) is configured via `wrangler.toml` / the dashboard. The step-by-step guide is in [`../ro/README.md`](../ro/README.md) (RO) and [`README.md`](README.md) (EN). Main variables:

- `APP_URL` (the EXACT domain in production)
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`
- `CALCOM_BASE_URL`, `CALCOM_API_KEY`, optional `CALCOM_EVENT_TYPE_ID`
- `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `RESEND_FROM_NAME`
- `NEXT_PUBLIC_SENTRY_DSN` (public); optional legacy fallback `SENTRY_DSN`
- `CAPACITOR_SERVER_URL`

`getFeatureFlags()` determines the status shown in the footer, form and `/api/health`: `clerk`, `calcom`, `email`, `sentry`, while `whatsapp` is always `true`. Flags have a build-time fallback (values inlined at build time for the static export) and a runtime refresh through `/api/health` (`features`).

## 11. Sentry (client-side only)

- `src/instrumentation-client.ts` + `@sentry/nextjs` client init — only with `NEXT_PUBLIC_SENTRY_DSN` (optional legacy fallback `SENTRY_DSN`); `tracesSampleRate` 1.0 in dev / 0.1 in production; `dataCollection` without user info, cookies, headers, bodies or query params.
- `src/app/global-error.tsx` — global error boundary, captures client rendering errors.
- There is no server-side Sentry setup: no `src/sentry.server.config.ts`, no `src/instrumentation.ts`, no `withSentryConfig` in `next.config.ts`, and no source-map upload. Errors thrown by the Pages Functions are not sent to Sentry.

## 12. PWA, Capacitor, Cloudflare Pages

- **PWA:** `public/manifest.webmanifest`, icons, `sw.js` with cache; `ServiceWorkerRegister` and `OfflineBanner`; offline fallback at `/offline`.
- **Capacitor:** scripts `npm run android:sync`, `android:build`, `ios:sync`, `ios:build`; `CAPACITOR_SERVER_URL` is used by the preparation scripts to load the app.
- **Cloudflare Pages:** `output: 'export'` → `out/` (via `npm run build`); Pages Functions in `functions/`; D1 binding `DB` (the `boardgameconn` database, `wrangler.toml`). Local: `npm run db:migrate:local`, then `npm run preview` (`wrangler pages dev out`). Production: a Pages project (framework preset None, build `npm run build`, output `out`, Node ≥ 22), variables/secrets in the dashboard, and `npm run db:migrate:remote` applied before the deploy. `Dockerfile` / `docker-compose.yml` are legacy artifacts and are not used.

## 13. Testing and quality

- `npm run typecheck` — TypeScript.
- `npm run test:unit` — Vitest: `tests/unit/*.test.ts` (i18n, games, collections, public profile, notifications, validation, timezone, ICS, legal).
- `npm run build` — Next.js build.
- `npm run test:playwright` — Playwright E2E: `scripts/start-test-server.mjs` builds the static export, applies the local D1 migrations into an isolated state (`/tmp/opencode/boardgameconn-e2e-state`, reset on every run) and serves `out/` with `wrangler pages dev` (binding `APP_URL` via `--binding`); external integrations are disabled through a sanitized environment + `CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV=false` (demo mode). On this machine Chromium is available at `/home/daniel/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome` via `PLAYWRIGHT_CHROMIUM_EXECUTABLE`.
- E2E tests cover the catalogue (406 games), search/filters/aliases, collection/wishlist, events, PWA/i18n, mobile and public profile.

## 14. Architectural decisions

| Decision | Reason |
| --- | --- |
| Cloudflare D1 (SQLite-compatible) + Pages Functions | serverless, multi-instance, no external costs; relational data for events; schema defined in `migrations/` |
| Static export (`output: 'export'`) + Pages Functions, not Workers/OpenNext | simple deploy on Cloudflare Pages; all server logic lives in `functions/`; dynamic event detail/profile pages become static shells populated client-side |
| Cal.com instead of Google Calendar API | consolidates bookings in the existing Cal.com account and removes the Google Cloud dependency |
| Resend instead of SMTP | simple API, works in serverless, `.ics` attachments |
| WhatsApp click-to-chat | zero API costs, no expiring trials; the organiser sends from their own account |
| Sentry client-side only, with restricted `dataCollection` | browser error visibility without default PII; no server-side setup |
| No Redis/Upstash | critical state is in Clerk + D1; in-memory rate limiting is sufficient per isolate |
| Legal content in TS + markdown | bilingual pages without a CMS, easy to review and version |
