# Architecture — BoardGameConn

## 1. Privire de ansamblu

BoardGameConn este o aplicație **Next.js 16 (App Router)** cu React 19 și TypeScript, construită ca **export static** (`output: 'export'` → `out/`), livrată pe **Cloudflare Pages (clasic)** cu **Pages Functions** (`functions/`) și opțional împachetată cu **Capacitor** pentru Android/iOS. Datele aplicației sunt stocate într-o bază **Cloudflare D1** (SQLite-compatibilă: baza `boardgameconn`, binding `DB`, migrații în `migrations/`), accesată din Pages Functions prin API-urile D1 async; autentificarea și colecția sincronizată folosesc **Clerk** (`@clerk/react` pe client, `@clerk/backend` în Functions, nu `@clerk/nextjs`); evenimentele folosesc **Cal.com** pentru programări, **Resend** pentru email și linkuri **WhatsApp** click-to-chat; erorile sunt monitorizate client-side cu **Sentry**.

```
Browser / PWA / Capacitor
        │  HTTPS / JSON / cookies
        ▼
Cloudflare Pages
  ├─ Export static (out/): /jocuri, /evenimente, /colectie, /legal, /offline, /evenimente/nou
  ├─ Pages Functions (functions/):
  │    /api/events, /api/events/[id] (+ /notify, /ics), /api/health, /api/profiles/[username]
  │    shelluri statice: /evenimente/[id] → shell client → GET /api/events/[id]
  │                      /profil/[username], /@[username] → shell client → GET /api/profiles/[username] (404 dacă nu există)
  ├─ Librării: db.ts (D1), notifications.ts, calcom.ts, email.ts, whatsapp.ts, legal-content.ts
  ├─ Clerk (@clerk/react pe client, @clerk/backend în Functions)
  ├─ Sentry (@sentry/nextjs, doar client)
  └─ D1: binding DB → baza boardgameconn (migrations/0001_init.sql)
        │
        ├─ Clerk API (cont, colecție, profil public)
        ├─ Cal.com API v2 (event type dedicat + bookings)
        ├─ Resend API (email + atașament .ics)
        ├─ WhatsApp wa.me (link generat local)
        └─ Sentry (erori/tracing, client-side)
```

## 2. Stack tehnologic

| Strat | Tehnologie |
| --- | --- |
| Framework | Next.js 16.5.3 (App Router, Turbopack), React 19.3.1 |
| Limbaj | TypeScript 5.9 strict |
| Stil | Tailwind CSS 4 (`@theme` în `globals.css`) |
| Bază de date | Cloudflare D1 (SQLite-compatibilă, API async; binding `DB` → baza `boardgameconn`; migrații în `migrations/`) |
| Auth | Clerk (`@clerk/backend` în Pages Functions, `@clerk/react` pe client, `@clerk/themes`, localizări) |
| Programări | Cal.com API v2 (`CALCOM_BASE_URL`, `CALCOM_API_KEY`) |
| Email | Resend HTTP API (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `RESEND_FROM_NAME`) |
| WhatsApp | linkuri `https://wa.me/...` generate local (fără API) |
| Monitorizare | Sentry Next.js SDK (`@sentry/nextjs`), doar client-side |
| Validare | Zod 4 |
| Iconițe | lucide-react |
| Testare | Vitest 5 (unit), Playwright (E2E) |
| PWA | Manifest + service worker + cache offline |
| Native | Capacitor 9 (`android/`, `ios/`) |
| Hosting | Cloudflare Pages (clasic) + Pages Functions (`functions/`), export static `out/` |
| Container | Dockerfile + docker-compose.yml (legacy, nu sunt folosite pentru acest deployment) |

## 3. Structura directoarelor

```
src/
  app/
    layout.tsx                 # locale, providers, header/footer
    page.tsx                   # homepage
    globals.css                # design tokens + componente
    jocuri/                    # catalog + detaliu joc
    colectie/                  # colecție/wishlist
    evenimente/                # listă, creare, detaliu (shelluri statice, populate client-side)
    profil/[username]/         # profil public (shell static)
    legal/[slug]/              # Privacy, GDPR, Terms, Cookies (RO/EN)
    offline/                   # pagină offline PWA
    global-error.tsx           # error boundary Sentry (client)
  components/
    games/                     # carduri, catalog, colecție, artwork, YouTube
    events/                    # formular, listă, detaliu eveniment
    layout/                    # header, footer, logo, language switcher
    profile/                   # componente profil public
    providers/                 # auth, collections, features, PWA
    pwa/                       # install card, offline banner/content
  data/
    games.ts                   # 14 jocuri legacy + GAME_SLUGS, gameFamily
    catalog-seeds.ts           # agregator seed-uri
    seeds/*.ts                 # seed-uri pe familii (duel.ts etc.)
    localize.ts                # localizare jocuri
  i18n/
    ro.ts, en.ts, config.ts    # dicționare + Locale
  lib/
    config.ts                  # env + FeatureFlags (fallback build-time + refresh runtime /api/health)
    db.ts                      # helper D1 (API async) pentru evenimente/participanți
    notifications.ts           # orchestrare Cal.com + Resend
    calcom.ts                  # client Cal.com API v2
    email.ts                   # Resend + templateuri email
    whatsapp.ts                # mesaje + URL wa.me
    event-content.ts           # descrieri, ICS, email info
    event-types.ts             # tipuri eveniment/participant
    notification-texts.ts      # texte RO/EN email/WhatsApp/calendar
    ics.ts                     # generator ICS + link calendar
    validation.ts              # scheme Zod + normalizare telefon
    timezone.ts                # formatare dată/oră/fus
    legal-content.ts           # conținut legal RO/EN
    collections.ts             # citire/scriere colecție Clerk
    public-profile.ts          # profil public (fetched de la /api/profiles/[username])
    auth.ts                    # helperi Clerk backend (verificare Bearer token)
    rate-limit.ts              # limitare cereri în memorie (per izolate)
  instrumentation-client.ts    # init Sentry (doar client)
functions/                     # Pages Functions: api/events (+notify/ics), api/health,
                               # api/profiles/[username], shelluri /evenimente/[id],
                               # /profil/[username], /@[username]
migrations/                    # migrații D1 (0001_init.sql)
wrangler.toml                  # config Pages + binding D1 (DB → boardgameconn)
out/                           # exportul static generat (npm run build)
docs/
  ro/                          # documentație și legal în română
  en/                          # documentație și legal în engleză
```

## 4. Catalog și date

- `src/data/games.ts` păstrează cele 14 jocuri legacy și funcțiile de bază (`GAME_SLUGS`, rezolvare aliasuri, `gameFamily`, `getRelatedGames`).
- `src/data/catalog-seeds.ts` adună seed-urile din `src/data/seeds/*.ts` în `NEW_SEEDS`. `ISTANBUL_SEEDS` și `CLASSICS_SEEDS` sunt ultimele grupuri adăugate și aduc catalogul la **406 de jocuri** (291 non-extensii + 115 extensii).
- `buildFamilySeeds(config, briefs)` din `src/data/seeds/compact-seed.ts` completează câmpurile lipsă, categoria de tip și notele de extensie.
- Conținutul este stocat în ROMÂNĂ și ENGLEZĂ; `localizeGame` expune forma potrivită locale-ului curent.
- Modificările de catalog trebuie să actualizeze: seed-urile, `REQUESTED_GAMES` din `tests/unit/games.test.ts`, numărătorile din i18n/E2E/README și, dacă e o familie nouă, `gameFamily()`.

## 5. Modelul de date D1 (SQLite-compatibil)

Bază Cloudflare D1: `boardgameconn` (binding `DB`, declarat în `wrangler.toml`); schema definită în `migrations/0001_init.sql`. Comenzi: `npm run db:migrate:local` (stare locală Wrangler, folosită de `wrangler pages dev` și testarea E2E în `/tmp/opencode/boardgameconn-e2e-state`) și `npm run db:migrate:remote` (producție, aplicată **înainte** de deploy, necesită autenticarea Wrangler).

- **`events`:** id, title, description, starts_at, ends_at, time_zone, location_name, location_address, `calcom_booking_uid`, `calcom_booking_id`, `calendar_url`, `calendar_status` (`skipped|created|failed|deleted`), `calendar_error`, is_public, status (`active|cancelled`), locale, organizer_id, organizer_key_hash, organizer_name, organizer_email, send_invites, created_at, updated_at, cancelled_at.
- **`event_games`:** event_id + game_slug (poziție).
- **`participants`:** id, event_id, name, email, phone, email_status (`pending|sent|failed|skipped`), email_provider, email_error, email_sent_at, position, created_at.

Migrațiile sunt fișiere SQL din `migrations/`, aplicate cu Wrangler (`wrangler d1 migrations apply`). Codul din `src/lib/db.ts` folosește API-ul D1 async (`prepare`/`first`/`all`/`batch`) și tipuri partajate minime, astfel încât să funcționeze atât în Pages Functions, cât și în testele unitare. Coloanele vechi Google/Twilio de la versiunile initiale de SQLite au rămas în schema ca coloane ignorate; nu sunt folosite de cod.

## 6. Fluxul evenimentelor

1. **Creare:** `POST /api/events` validează cu Zod, calculează fereastra (`startsAt`/`endsAt` din dată + oră + fus + durată), salvează evenimentul, jocurile și participanții, apoi apelează `runEventNotifications`.
2. **Notificări (`src/lib/notifications.ts`):**
   - Dacă `sendInvites` este fals, participantii și calendarul sunt marcate `skipped` (cu excepția unei programări deja create).
   - Dacă Cal.com este configurat, creează o programare (attendee = organizator sau primul participant cu email; ceilalți participanți cu email devin `guests`), salvează `uid`, `id`, `calendarUrl`, status `created`; erorile devin `failed` + mesaj.
   - Trimite emailuri prin Resend în pool de concurență 5; fiecare participant primește status `sent/failed/skipped`.
3. **Retrimitere:** `POST /api/events/[id]/notify` (doar organizator) reîncearcă programarea Cal.com dacă e `failed` sau `skipped` cu config, apoi emailurile netrimise.
4. **Anulare:** `DELETE /api/events/[id]` marchează evenimentul `cancelled`, anulează programarea Cal.com, trimite emailuri de anulare și actualizează statusurile. Fără chei configurate, statusurile rămân `skipped` sau `failed` clar semnalate.
5. **Calendar:** `GET /api/events/[id]/ics` generează `.ics` (PUBLISH pentru activ, CANCEL pentru anulat). Linkul de adăugare în calendar este generat în `src/lib/ics.ts` (`buildCalendarUrl`).

## 7. Cal.com

`src/lib/calcom.ts` folosește API-ul v2 cu Bearer `CALCOM_API_KEY`:

- `GET /v2/me` (versiune `2024-08-13`) — profil și `defaultScheduleId`.
- `GET /v2/event-types?username=...` și `POST /v2/event-types` (versiune `2026-06-12`) — caută/cream un event type dedicat `BoardGameConn` (slug `boardgameconn`) cu durate 15–720 min, `locations: [{type:'attendeeDefined'}]`, programul implicit al contului. `CALCOM_EVENT_TYPE_ID` poate suprascrie ID-ul. Event type-urile altor aplicații nu sunt atinse.
- `POST /v2/bookings` și `POST /v2/bookings/{uid}/cancel` (versiune `2026-02-25`) — creează/anulează programarea; trimite `attendee`, `guests`, `location: attendeeDefined`, `metadata: {app:'BoardGameConn', eventId}`, `allowConflicts`, `allowBookingOutOfBounds`, `skipBookingLimits`, `lengthInMinutes` doar când event type-ul permite durate multiple.
- Rezultatul este cache-uit în memorie pentru event type-ul rezolvat; `clearCalcomEventTypeCache()` este util în teste.

## 8. Email, WhatsApp, SMS

- **Resend:** `src/lib/email.ts` trimite `POST https://api.resend.com/emails` cu Bearer, `from: RESEND_FROM_NAME <RESEND_FROM_EMAIL>`, HTML + text, atașament `.ics` base64. Fără cheie → `skipped`.
- **WhatsApp:** `src/lib/whatsapp.ts` construiește mesajele localizate de invitație/anulare și URL-ul `https://wa.me/<digits>?text=<encoded>`. UI-ul afișează butonul doar organizatorului, pentru participanții cu telefon; deschiderea se face în tab nou. Nu există apel server-side și nici status de „trimis”.
- **SMS/Twilio:** eliminat complet. Nu există dependențe sau variabile Twilio.

## 9. Autentificare, colecție, profil public

- **Clerk:** clientul folosește `@clerk/react` (exportul static nu poate folosi server actions din `@clerk/nextjs`); Pages Functions folosesc `@clerk/backend` și `CLERK_SECRET_KEY` pentru a verifica tokenii `Authorization: Bearer <token>` și a citi profilurile.
- **Colecție:** pentru utilizatorii Clerk, starea este citită/scrisă în `unsafeMetadata.boardGameConn.collections` printr-un endpoint Clerk dedicat; cheile străine din `unsafeMetadata` sunt păstrate. În demo, starea vine din `localStorage` (`collections.ts` / provider); colecțiile rămân pe client, nu în D1.
- **Profil public:** username-ul este salvat în metadata Clerk; pagina `/profil/[username]` este un shell static, încărcat și populat client-side de la `GET /api/profiles/<username>` (Pages Function, `fetchPublicProfile` cu `@clerk/backend`), fără email/telefon. Funcțiile shell `/profil/[username]` și `/@[username]` servesc shell-ul client și întorc 404 când username-ul nu există.

## 10. Configurare și mediu

Toate cheile sunt documentate în `.env.example` (dev local, pentru `npm run dev` / `npm run build`); în producție variabilele și secretele se configurează în dashboard-ul Cloudflare Pages (medii build + runtime); baza D1 (binding `DB`) se configurează prin `wrangler.toml` / dashboard. Ghidul pas cu pas este în [`README.md`](README.md) (RO) și [`README.md`](../en/README.md) (EN). Variabile principale:

- `APP_URL` (domeniul EXACT în producție)
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`
- `CALCOM_BASE_URL`, `CALCOM_API_KEY`, opțional `CALCOM_EVENT_TYPE_ID`
- `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `RESEND_FROM_NAME`
- `NEXT_PUBLIC_SENTRY_DSN` (public); opțional fallback legacy `SENTRY_DSN`
- `CAPACITOR_SERVER_URL`

`getFeatureFlags()` determină starea afișată în footer, formular și `/api/health`: `clerk`, `calcom`, `email`, `sentry`, iar `whatsapp` este mereu `true`. Flag-urile au fallback build-time (valori inline-ate la build pentru exportul static) și refresh runtime prin `/api/health` (`features`).

## 11. Sentry (doar client-side)

- `src/instrumentation-client.ts` + inițializarea client `@sentry/nextjs` — doar cu `NEXT_PUBLIC_SENTRY_DSN` (fallback legacy opțional `SENTRY_DSN`); `tracesSampleRate` 1.0 în dev / 0.1 în producție; `dataCollection` fără user info, cookies, headers, bodies sau query params.
- `src/app/global-error.tsx` — error boundary global, captează erorile de randare client.
- Nu există configurare Sentry server-side: nu există `src/sentry.server.config.ts`, nu există `src/instrumentation.ts`, nu există `withSentryConfig` în `next.config.ts` și nu există upload de source maps. Erorile server din Pages Functions nu sunt trimise către Sentry.

## 12. PWA, Capacitor, Cloudflare Pages

- **PWA:** `public/manifest.webmanifest`, iconițe, `sw.js` cu cache; `ServiceWorkerRegister` și `OfflineBanner`; offline fallback la `/offline`.
- **Capacitor:** scripturi `npm run android:sync`, `android:build`, `ios:sync`, `ios:build`; `CAPACITOR_SERVER_URL` este folosit de scripturile de preparare pentru a încărca aplicația.
- **Cloudflare Pages:** `output: 'export'` → `out/` (comanda `npm run build`); Pages Functions din `functions/`; D1 binding `DB` (baza `boardgameconn`, `wrangler.toml`). Local: `npm run db:migrate:local`, apoi `npm run preview` (`wrangler pages dev out`). Producție: proiect Pages (framework preset None, build `npm run build`, output `out`, Node ≥ 22), variabile/secrete în dashboard, `npm run db:migrate:remote` aplicată înainte de deploy. `Dockerfile` / `docker-compose.yml` sunt artefacte legacy, nefolosite.

## 13. Testare și calitate

- `npm run typecheck` — TypeScript.
- `npm run test:unit` — Vitest: `tests/unit/*.test.ts` (i18n, jocuri, colecții, profil public, notificări, validare, timezone, ICS, legal).
- `npm run build` — build Next.js.
- `npm run test:playwright` — Playwright E2E: `scripts/start-test-server.mjs` construiește exportul static, aplică migrațiile D1 locale într-o stare izolată (`/tmp/opencode/boardgameconn-e2e-state`, resetată la fiecare rulare) și servește `out/` cu `wrangler pages dev` (binding `APP_URL` prin `--binding`); integrările externe sunt dezactivate prin mediu sanitizat + `CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV=false` (mod demo). Pe această mașină Chromium este disponibil la `/home/daniel/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome` prin `PLAYWRIGHT_CHROMIUM_EXECUTABLE`.
- Testele E2E acoperă catalogul (406 jocuri), căutare/filtre/alias, colecție/wishlist, evenimente, PWA/i18n, mobil și profil public.

## 14. Decizii arhitecturale

| Decizie | Motiv |
| --- | --- |
| Cloudflare D1 (SQLite-compatibil) + Pages Functions | serverless, multi-instance, fără costuri externe; date relaționale pentru evenimente; schema definită în `migrations/` |
| Export static (`output: 'export'`) + Pages Functions, nu Workers/OpenNext | deployment simplu pe Cloudflare Pages; toată logica server este în `functions/`; paginile dinamice de detaliu eveniment/profil devin shelluri statice populate client-side |
| Cal.com în loc de Google Calendar API | consolidează programările în contul Cal.com existent și elimină dependența de Google Cloud |
| Resend în loc de SMTP | API simplu, funcționează în serverless, atașamente `.ics` |
| WhatsApp click-to-chat | zero costuri API, fără trial-uri care expiră; organizatorul trimite din contul propriu |
| Sentry doar client-side, cu `dataCollection` restrâns | vizibilitate asupra erorilor browser fără PII implicit; fără configurare server-side |
| Fără Redis/Upstash | starea critică este în Clerk + D1; rate limiting în memorie este suficient per izolate |
| Conținut legal în TS + markdown | pagini bilingve fără CMS, ușor de revizuit și versionat |
