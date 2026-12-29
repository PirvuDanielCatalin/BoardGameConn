# AI Agents — Guide for coding agents

This file gives AI agents clear instructions for working in the BoardGameConn repository. Follow the user’s instructions and `AGENTS.md` first.

## 1. Before writing code

1. Read `AGENTS.md` — it contains Next.js 16-specific rules; for any Next.js code also read the relevant guide in `node_modules/next/dist/docs/`.
2. Read [`PRODUCT-REQUIREMENTS.md`](PRODUCT-REQUIREMENTS.md) and [`ARCHITECTURE.md`](ARCHITECTURE.md) to understand the purpose and flows.
3. Check git status (`git status`) and never reset/commit changes the user did not ask for.
4. Do not invent features, games, expansions, YouTube IDs, API keys or contact details.

## 2. Basic rules

- **Comments in English:** all technical comments in code, tests, scripts, CSS and config are in English. User-facing text (UI, game data, emails, legal documents) stays localised RO/EN.
- **No online play:** the app is only for catalogue, collection, public profile and event planning. Do not add online rooms, video, live sessions or network play.
- **No SMS/Twilio, no Google Cloud Calendar:** email uses Resend, bookings use Cal.com, WhatsApp links use `wa.me`.
- **No personal data in Sentry:** keep `dataCollection` without `userInfo`, `cookies`, `httpHeaders`, `httpBodies` or `urlQueryParams`; do not use `sendDefaultPii`.
- **No secrets in the repo:** real keys live only in `.env` (gitignored) or the platform; `.env.example` contains placeholders only.
- **No references to other applications:** do not mention external projects/apps in code, tests, comments or documentation.
- **Preserve existing data:** do not delete game families, expansions, aliases, tests or features without an explicit request.

## 3. Game catalogue

- Source: `src/data/seeds/*.ts` aggregated in `src/data/catalog-seeds.ts`; legacy games and their family are in `src/data/games.ts`.
- Any new game must be real, with verified metadata (BGG/publisher) and complete RO + EN content following `buildFamilySeeds`.
- Respect: unique slug, `players.min ≥ 1`, `max ≥ min`, `playTime > 0`, `complexity` 1–5, YouTube ID exactly 11 characters `[A-Za-z0-9_-]`.
- EN content must be a real translation (not a copy of RO) and include all fields: tagline, description, rules, components, setup, flow, scoring, tips, mistakes, variants.
- Expansions require `requires` (the base game) and `noteRo`/`noteEn`; `kind: 'expansion'`.
- After changing the catalogue update:
  - `REQUESTED_GAMES` and counts in `tests/unit/games.test.ts`;
  - E2E and i18n tests containing the total count (`tests/e2e/catalog-collection.spec.ts`, `mobile-ios.spec.ts`, `src/i18n/ro.ts`, `src/i18n/en.ts`);
  - root `README.md` and `docs/ro/README.md`, `docs/en/README.md` (total, base/expansions, family lists).
- If adding a new family, extend `gameFamily()` in `src/data/games.ts` and check the related-games tests.

## 4. Events and notifications

- The main flow is in `src/lib/notifications.ts`; do not duplicate the logic in routes.
- Cal.com: use `src/lib/calcom.ts`; do not touch other applications’ event types in the account. The BoardGameConn event type has slug `boardgameconn`; `CALCOM_EVENT_TYPE_ID` is supported.
- Resend: `src/lib/email.ts`; attach `.ics`; without a key mark `skipped`.
- WhatsApp: `wa.me` links only in `src/lib/whatsapp.ts`/UI; do not add a paid API or automatic sending.
- Any new DB field requires a D1 SQL migration in `migrations/` (applied with `npm run db:migrate:local` locally and `npm run db:migrate:remote` for production, before deploy) and updated types in `src/lib/event-types.ts`.
- Update texts in `src/i18n/ro.ts`, `src/i18n/en.ts`, `src/lib/notification-texts.ts` (both languages, same keys).

## 5. UI and i18n

- Follow [`DESIGN-SYSTEM.md`](DESIGN-SYSTEM.md): tokens from `globals.css`, `.neo-*` classes, no new hardcoded styles.
- Do not hardcode visible text; add keys to both dictionaries. The `tests/unit/i18n.test.ts` test verifies key parity.
- Maintain accessibility: `<label>`, `aria-*`, contrast, visible focus, touch targets, safe-area.
- Check both languages and mobile viewport for any UI change.
- Legal pages are in `src/app/legal/[slug]/page.tsx` and use `src/lib/legal-content.ts`; keep the documents in `docs/ro/` and `docs/en/` (`PRIVACY_POLICY.md`, `GDPR.md`, `TERMS_AND_CONDITIONS.md`, `COOKIE_POLICY.md`) in sync.

## 6. Commands and verification

Run the checks relevant to the changed area, and before reporting completion run the full set:

```bash
npm run typecheck
npm run test:unit
npm run build
PLAYWRIGHT_CHROMIUM_EXECUTABLE=/home/daniel/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome npm run test:playwright
```

- There is no `npm test` or `npm run test:e2e` in `package.json`; use the scripts above.
- E2E tests start `scripts/start-test-server.mjs` (static export + `wrangler pages dev out` + isolated local D1 state in `/tmp/opencode`, demo mode); they do not use the real keys from `.env`.
- For a local preview use `npm run build` + `npm run db:migrate:local` + `npm run preview` (`wrangler pages dev out`), not `npm run start`.
- If a test fails, read the log, fix the cause and rerun; do not comment out the test or weaken assertions without justification.

## 7. Git and delivery

- Do not commit, push or reset unless the user explicitly asks.
- Do not modify `.env` to “fix” build errors; check the logic first.
- Report clearly which files you changed, which checks you ran and the exact result (including test count).
- If blocked (e.g. missing keys, unavailable API), state exactly what is missing and what you checked.

## 8. Known pitfalls

- Next.js 16: `params` and `searchParams` are Promises; read the local docs before changing routes.
- The app is a static export (`output: 'export'` → `out/`): there are no Next.js API routes in `src/app/`; all server logic lives in `functions/` (Pages Functions), and the event detail/profile pages are client shells populated from `/api/*`. Do not add Server Actions (`@clerk/nextjs`) — the client uses `@clerk/react`.
- D1 database: the schema in `migrations/0001_init.sql` keeps legacy Google/Twilio columns that are ignored; the local D1 state must be migrated before `wrangler pages dev` / the E2E suite (`npm run db:migrate:local`).
- Clerk `unsafeMetadata` may contain data from other applications: preserve foreign keys on write.
- `buildFamilySeeds` overrides components only if the brief provides fewer than 2 components; verify the generated result.
- `gameFamily()` affects related-game ordering; run the game tests after changes.
- Sentry: runs client-side only (no server-side setup, `withSentryConfig` or source-map upload); do not reintroduce `src/instrumentation.ts` / `src/sentry.server.config.ts`.
- `dataCollection` is the correct option; `sendDefaultPii` does not exist in the installed SDK types.
