# Product Requirements — BoardGameConn

> Living document. Describes the purpose, features and requirements of BoardGameConn. For technical decisions see [`ARCHITECTURE.md`](ARCHITECTURE.md), for visual rules [`DESIGN-SYSTEM.md`](DESIGN-SYSTEM.md), and for instructions on working with AI agents [`AI-AGENTS.md`](AI-AGENTS.md).

## 1. Vision and problem

BoardGameConn is the installable web app (PWA) and the native Android/iOS apps (Capacitor) for board-game enthusiasts who want to:

1. quickly find rules, tips and videos for the games in the catalogue;
2. manage their personal collection and wishlist;
3. organise game nights, invite participants and send notifications without fragmented tools.

**Value proposition:** one place, in Romanian and English, with an extensive catalogue, collection optionally synchronised through Clerk, a public profile and event planning with email, Cal.com bookings and free WhatsApp links.

## 2. Objectives

- **O1:** Complete, verifiable catalogue with 406 real games (291 base/standalone + 115 expansions/editions), each with its own RO/EN page.
- **O2:** Collection and wishlist management in a Clerk account or locally (demo).
- **O3:** Event planning with participants, games, venue, time zone and public/private visibility.
- **O4:** Notifications via email (Resend), Cal.com booking and WhatsApp click-to-chat (no API costs).
- **O5:** Good mobile/offline experience (PWA + Capacitor) and full RO/EN support.
- **O6:** Secure operation, monitored with Sentry and compliant with GDPR transparency requirements.

## 3. Non-goals

- We do not provide online rooms, video calls, real-time chat, network games or any form of “online play”.
- We do not use paid SMS APIs (Twilio) and do not send WhatsApp messages automatically through an API.
- We do not use Google Cloud / Google Calendar API to create events; Cal.com is the booking integration.
- We do not sell data and do not include advertising or behavioural analytics.
- We do not provide payment processing.
- We do not guarantee that catalogue information is complete official rules; it is informational material.

## 4. Users and scenarios

| Persona | Main need | Key scenario |
| --- | --- | --- |
| Visitor | Discovers games and rules | Searches for a game, reads the page, opens the YouTube video. |
| Collector | Tracks their games | Adds games to collection/wishlist; accesses them from `/colectie`. |
| Organiser | Plans a game night | Creates the event, chooses games and participants, sends email/WhatsApp, creates the Cal.com booking. |
| Guest | Finds out event details | Opens the public link, sees date/venue/games and adds the event to their calendar (`.ics` / calendar link). |
| Public user | Shows their collection | Sets a username and shares `/profil/<username>` or `/@<username>`. |

## 5. Functional requirements

### 5.1 Game catalogue (CAT)

- **CAT-1:** The catalogue contains 406 unique games with stable slugs; `GAME_SLUGS` preserves seed order.
- **CAT-2:** Each game has: name, aliases, short/long description, min/max players, duration, age, complexity (1–5), categories, components, setup, gameplay, scoring, tips, common mistakes, variants, rules and a valid YouTube video (11 characters).
- **CAT-3:** Content is complete in RO and EN; EN translations cannot be simple duplicates of RO.
- **CAT-4:** There are 291 base/standalone games and 115 expansions/editions marked accordingly; expansions display the required base game.
- **CAT-5:** Search works on names, aliases and diacritics; filters allow duration, complexity, player count, category and “only in my collection”.
- **CAT-6:** The game page shows similar games (same family / categories), and `gameFamily()` groups existing families correctly.
- **CAT-7:** The Duel / 2-player family includes the 16 added entries: 7 Wonders Duel (+ Pantheon, Agora), Azul Duel, Splendor Duel (+ Counterfeiters), Codenames: Duet, Everdell Duo, Carcassonne: The Castle (+ Falcon), Carcassonne für 2, Saboteur: The Duel, Ligretto 2, Exploding Kittens 2-Player Edition, Exploding Kittens: Duels, BANG! The Duel: Renegades.
- **CAT-8:** Games or expansions are not invented; verified YouTube IDs are kept and duplicate entries are avoided.
- **CAT-9:** The Istanbul family includes the base game, Mocha & Baksheesh, Letters & Seals, Caravan Leader and Big Box; the catalogue also includes Carcassonne Big Box, Catan Big Box, Ti-e scris în frunte, Jumanji and Monopoly Builder.

### 5.2 Collection and wishlist (COL)

- **COL-1:** An authenticated user saves the collection and wishlist in `unsafeMetadata.boardGameConn.collections` through Clerk.
- **COL-2:** In demo mode (Clerk not configured), the collection is stored in `localStorage`.
- **COL-3:** Keys in `unsafeMetadata` that do not belong to BoardGameConn are protected; top-level `collections` or other applications are never overwritten.
- **COL-4:** Clear add/remove actions for collection and wishlist exist on cards and on the game page.

### 5.3 Public profile (PUB)

- **PUB-1:** A Clerk user can set a public username; the profile is accessible at `/profil/<username>` and `/@<username>`.
- **PUB-2:** The profile shows name, photo, collection and wishlist, without email, phone or other private data.
- **PUB-3:** Missing or disabled profiles return 404.

### 5.4 Events (EVT)

- **EVT-1:** The form creates an event with title, description, date, time, time zone, duration (15–720 min), venue/address, games (at least one), visibility, organiser and 1–40 participants.
- **EVT-2:** Each participant has a name and at least an email or phone; phone numbers are normalised to E.164 (`07xx` → `+407xx`).
- **EVT-3:** Public events appear in the list; private ones are accessible only to the organiser.
- **EVT-4:** Visitors see masked contact details; only the organiser sees full contacts and can resend notifications or cancel the event.
- **EVT-5:** Cancellation marks the event as cancelled, cancels the Cal.com booking and sends cancellation emails (when Resend is configured).
- **EVT-6:** The event page provides an `.ics` link, an add-to-calendar link and a Cal.com link (when a booking exists).

### 5.5 Notifications and integrations (NOT)

- **NOT-1 (Email / Resend):** If `RESEND_API_KEY` is configured, invitations and cancellations are sent through Resend with an `.ics` attachment; without configuration the status is `skipped`.
- **NOT-2 (Cal.com):** If `CALCOM_API_KEY` is configured, a Cal.com booking is created using a dedicated BoardGameConn event type (from `CALCOM_EVENT_TYPE_ID` or auto-created with slug `boardgameconn`). Other applications’ event types are not modified. Statuses are `skipped/created/failed/deleted`.
- **NOT-3 (Free WhatsApp):** The app builds `https://wa.me/<number>?text=...` links with the localised invitation/cancellation message. Messages are not sent automatically; the organiser clicks the link and sends from their own WhatsApp. The integration is marked available with no API costs.
- **NOT-4:** With no keys configured, the app runs in demo mode: it clearly shows “not configured” / `skipped` and does not block event creation.
- **NOT-5:** Rate limiting applies to creating/resending notifications.

### 5.6 Localisation (I18N)

- **I18N-1:** All UI texts exist in RO and EN with the same keys in both dictionaries; a unit test verifies parity.
- **I18N-2:** Language is selected via a switcher and kept through cookie/localStorage, without changing the URL.
- **I18N-3:** Game data and legal texts have complete RO/EN versions.

### 5.7 PWA and native apps (MOB)

- **MOB-1:** The app is installable (manifest, icons, service worker), works offline for cached pages and shows a dedicated banner.
- **MOB-2:** Capacitor Android/iOS projects are in `android/` and `ios/`, with splash screens and sync/build scripts.
- **MOB-3:** The layout respects safe-area insets, prevents accidental zoom on iOS and is tested at mobile viewport.

### 5.8 Legal and transparency (LEG)

- **LEG-1:** Bilingual Privacy, GDPR, Terms and Cookies pages exist at `/legal/<slug>`, accessible from the footer.
- **LEG-2:** Source documents are in `docs/ro/` and `docs/en/`: `PRIVACY_POLICY.md`, `GDPR.md`, `TERMS_AND_CONDITIONS.md`, `COOKIE_POLICY.md`.
- **LEG-3:** Before production the operator must complete official identification details and have the legal texts reviewed.

### 5.9 Observability (OBS)

- **OBS-1:** Sentry is integrated client-side only (`@sentry/nextjs` init in `src/instrumentation-client.ts` + global error boundary) and is enabled with `NEXT_PUBLIC_SENTRY_DSN` (optional legacy fallback `SENTRY_DSN`); there is no server-side monitoring.
- **OBS-2:** `dataCollection` is configured without identity, cookies, headers, request bodies or query params; `sendDefaultPii` is not used.
- **OBS-3:** `/api/health` returns application status, integration flags and the application URL.

## 6. Non-functional requirements

- **Security:** secrets only in `.env`/platform; never in the repo; HTTPS in production; Zod validation on APIs; organiser access control; rate limiting.
- **Privacy:** contact details masked for visitors; Sentry without default PII; no analytics/advertising.
- **Accessibility:** semantic HTML, labels + `aria-invalid`/`aria-describedby`, sufficient contrast, visible focus, `skip-link`, keyboard support.
- **Performance:** Next.js App Router, optimised images/icons, `next/font` fonts, lazy-loaded YouTube.
- **Compatibility:** Node.js ≥ 22 for development/build; modern browsers; Capacitor iOS/Android.
- **Maintainability:** strict TypeScript, Vitest unit tests + Playwright E2E, code comments in English.

## 7. Release acceptance criteria

1. `npm run typecheck` passes without errors.
2. `npm run test:unit` passes completely.
3. `npm run build` completes successfully.
4. `npm run test:playwright` passes completely (with Chromium available).
5. The catalogue has exactly 406 games, with valid order and slugs.
6. Legal pages are accessible from the footer in both languages.
7. There are no references to external projects/apps, Google Calendar API, Twilio or automated SMS.
8. In demo mode the app works without keys; with keys, real flows can be verified in `/api/health` and the UI.

## 8. Risks and assumptions

- **Cal.com:** the account may already have event types for another project; the app creates/uses only `boardgameconn`. Bookings depend on account availability and permissions.
- **Resend:** `onboarding@resend.dev` is suitable for testing; a verified domain is recommended for production.
- **WhatsApp:** messages are not automatic; the organiser must click the link and send manually.
- **D1 (Cloudflare, SQLite-compatible):** the database is serverless and multi-instance, accessed from the Pages Functions through the async D1 APIs; the schema is managed through the `migrations/` files, applied before deploy (`npm run db:migrate:remote`).
- **Legal:** the texts are templates; they require legal review and completion of operator details before launch.
