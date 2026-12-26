# BoardGameConn

Aplicație web instalabilă (PWA) + aplicații native Android și iOS (Capacitor) pentru colecția ta de jocuri de societate, serile de joc și invitațiile trimise automat.

- **RO / EN** integral: interfață, reguli și conținutul jocurilor, formulare, emailuri, SMS, fișiere `.ics`, plus comutare instant fără schimbarea URL-ului.
- **70 de jocuri** din catalog, fiecare cu pagină proprie: reguli, date rapide, sfaturi, videoclip YouTube și jocuri similare.
- **Colecție personală + wishlist**, cu salvare în Clerk sau local în modul demo.
- **Evenimente** cu participanți (email/telefon), jocuri alese, loc, fus orar, vizibilitate publică sau privată.
- **Notificări**: eveniment Google Calendar + link Google Meet generat automat, email HTML cu atașament `.ics` (Resend) și SMS (Twilio). Retrimitere și anulare cu notificare.
- **PWA** cu manifest, service worker, pagină offline, iconițe și splash screens iOS. Funcționează pe Android, iOS (Safari → Adaugă la ecranul principal) și desktop.
- **Android & iOS nativ** prin proiectele Capacitor incluse în `android/` și `ios/`.

---

## Catalogul de jocuri

| Slug | Joc | Notă |
| --- | --- | --- |
| `uno` | UNO | |
| `uno-reverse` | UNO Reverse | extensie oficială; necesită UNO |
| `carcasone` | Carcassonne | numele afișat corectat față de cererea inițială |
| `azul` | Azul | |
| `activity` | Activity | |
| `wingspan` | Wingspan | |
| `finspan` | Finspan | |
| `wirmspan` | Wyrmspan | numele afișat corectat |
| `carti-de-joc` | Cărți de joc / Playing Cards | pachet de 52 de cărți + reguli de Șeptică |
| `ticket-to-ride` | Ticket to Ride | |
| `hitster` | Hitster | |
| `shit-happends` | Shit Happens | numele afișat corectat |
| `saboteur` | Saboteur | |
| `saboteur-2` | Saboteur 2 | extensie; necesită Saboteur |

Fiecare pagină are regulile în română și engleză, un clip YouTube (încărcat doar după click, prin `youtube-nocookie.com`) și butoane pentru colecție / wishlist.

---

## Pornire rapidă (mod demo)

Cerințe: **Node.js ≥ 22** (recomandat 24) și npm.

```bash
cp .env.example .env
npm install
npm run dev
```

Deschide [http://localhost:3000](http://localhost:3000).

Fără nicio cheie configurată aplicația rulează în **mod demo**:

- autentificarea este locală (profil salvat în `localStorage`, fără parolă);
- colecția și wishlist-ul se salvează în `localStorage` (`bgc:collections`, `bgc:lang`, `bgc:organizer-key` etc.);
- evenimentele se salvează în SQLite, la `data/boardgameconn.db` (configurează cu `DATABASE_PATH`);
- Google Calendar, emailul și SMS-ul apar ca „Neconfigurat” / `skipped`, iar evenimentul poate fi creat, listat, retrimis și anulat fără servicii externe.

Build de producție:

```bash
npm run build
npm run start
```

---

## Variabile de mediu

Toate variabilele sunt documentate în [`.env.example`](.env.example). Fiecare integrare este opțională.

| Grup | Variabile | Efect când lipsesc |
| --- | --- | --- |
| Aplicație | `APP_URL`, `DATABASE_PATH`, `PORT`, `HOSTNAME` | `APP_URL` se deduce din request; DB implicit `./data/boardgameconn.db` |
| Clerk | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` | mod demo (profil + colecție local în browser) |
| Google Calendar | `GOOGLE_CALENDAR_ID` + (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`) **sau** (`GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`, opțional `GOOGLE_IMPERSONATE_EMAIL`) | calendar + Meet `skipped` |
| Email | `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, opțional `RESEND_FROM_NAME` | email `skipped` |
| SMS | `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM_NUMBER` | SMS `skipped` |
| Capacitor | `CAPACITOR_SERVER_URL` (la `cap sync` / build nativ) | shell local unde introduci adresa serverului |

`/api/health` întoarce starea integrărilor:

```json
{
  "ok": true,
  "service": "boardgameconn",
  "time": "2026-01-01T12:00:00.000Z",
  "features": { "clerk": false, "googleCalendar": false, "email": false, "sms": false },
  "appUrl": "http://localhost:3000"
}
```

---

## Clerk și compatibilitatea cu Crystalica

BoardGameConn folosește Clerk precum proiectul Crystalica (chei publishable/secret, `unsafeMetadata` pentru colecție, localizări `roRO` / `enUS`, tema `neobrutalism`).

**Poți folosi aceleași chei Clerk ca în Crystalica fără să afectezi platforma Crystalica.** Datele sunt izolate astfel:

- BoardGameConn salvează colecția **exclusiv** în `unsafeMetadata.boardGameConn.collections` (obiect `{ "<slug>": "p" | "w" }`);
- cheile de nivel superior `unsafeMetadata.collections` și `unsafeMetadata.followed`, folosite de Crystalica, **nu sunt niciodată citite, modificate sau șterse** de BoardGameConn;
- actualizările se fac cu `user.updateMetadata` (deep-merge) trimițând doar `{ unsafeMetadata: { boardGameConn: { collections: ... } } }`, deci toate celelalte chei din `unsafeMetadata` rămân intacte;
- ștergerile din colecția BoardGameConn trimit `null` doar în interiorul propriului spațiu de nume;
- parsarea tolerează date vechi/invalide doar în interiorul `boardGameConn.collections` și ignoră slugurile necunoscute;
- există teste unitare care verifică explicit că update-ul trimis către Clerk nu conține cheia `collections` sau `followed`.

> Recomandare: dacă folosești ambele aplicații simultan în același cont Clerk, reîncarcă pagina Crystalica înainte de a modifica portofoliul acolo — Crystalica își salvează metadatele printr-un `user.update` cu întreg obiectul `unsafeMetadata` din memoria paginii. BoardGameConn nu pierde datele Crystalica la propriile actualizări. Dacă vrei izolare completă între aplicații, poți crea un al doilea Clerk application și alte chei; ambele variante funcționează.

Configurare Clerk:

1. Creează un application în [dashboard.clerk.com](https://dashboard.clerk.com) (sau reutilizează-l pe cel al Crystalica).
2. Copiază `Publishable key` în `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` și `Secret key` în `CLERK_SECRET_KEY`.
3. Adaugă domeniul aplicației în setările Clerk (allowed origins / domains), mai ales în producție.
4. Nu este nevoie de rute proprii de sign-in: autentificarea se face prin modalul Clerk (`openSignIn`), iar API-ul verifică tokenul `Authorization: Bearer <token>` cu `verifyToken` și `CLERK_SECRET_KEY`.

Când Clerk este configurat:

- utilizatorii neautentificați pot răsfoi catalogul și evenimentele publice;
- acțiunile de colecție / wishlist deschid modalul de autentificare;
- profilul și colecția se sincronizează în Clerk; cheia de organizator rămâne locală pentru administrarea evenimentelor create în browser;
- `GET /api/events?scope=mine` și evenimentele administrate folosesc identitatea Clerk și/sau cheia de organizator.

---

## Google Calendar + Google Meet

Aplicația creează evenimentul în Google Calendar, generează link Google Meet (dacă nu ai completat unul manual) și trimite invitații participanților cu email (`sendUpdates=all`). Sunt acceptate două metode.

### Varianta A — OAuth2 (cont Gmail personal)

1. În [Google Cloud Console](https://console.cloud.google.com/) creează un proiect și activează **Google Calendar API**.
2. Configurează **OAuth consent screen** (External sau Internal) și adaugă scope-ul `https://www.googleapis.com/auth/calendar.events`.
3. Creează **OAuth Client ID** de tip Web application. Pentru obținerea unui refresh token poți adăuga redirect URI `https://developers.google.com/oauthplayground`.
4. Deschide [OAuth 2.0 Playground](https://developers.google.com/oauthplayground), în Settings bifează „Use your own OAuth credentials”, introdu Client ID/Secret, autorizează scope-ul `https://www.googleapis.com/auth/calendar.events` și fă schimbul pentru tokens.
5. Completează în `.env`:

```env
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
GOOGLE_REFRESH_TOKEN=...
GOOGLE_CALENDAR_ID=primary
```

> În modul „Testing”, Google poate expira refresh token-ul după 7 zile. Publică aplicația sau folosește varianta cu cont de serviciu pentru stabilitate.

### Varianta B — cont de serviciu (Google Workspace / domeniu)

1. Activează Google Calendar API și creează un **Service Account** cu cheie JSON.
2. Copiază `client_email` în `GOOGLE_SERVICE_ACCOUNT_EMAIL` și `private_key` în `GOOGLE_PRIVATE_KEY` (păstrează `\n` ca escape-uri într-o singură linie în `.env`).
3. Partajează calendarul dorit cu adresa contului de serviciu, cu permisiunea „Make changes to events”, și setează `GOOGLE_CALENDAR_ID` la ID-ul calendarului (sau `primary` dacă folosești impersonare).
4. Pentru a trimite în numele unui utilizator din domeniu, activează domain-wide delegation și setează `GOOGLE_IMPERSONATE_EMAIL`.

Comportament:

- dacă ai completat manual un link Meet, acesta este păstrat și inclus în locație; altfel Google Meet este generat prin `conferenceData`;
- dacă apelul Google eșuează, evenimentul există în continuare, cu `calendarStatus = "failed"`, și poate fi retrimis din pagina evenimentului;
- dacă Google reușește dar Resend nu este configurat sau eșuează, emailul este marcat `sent` cu furnizorul `google-calendar` (Google trimite propriile invitații participanților cu email);
- fără Google și fără Resend, notificările rămân `skipped` / „Neconfigurat”.

---

## Email (Resend)

1. Creează un cont pe [resend.com](https://resend.com), adaugă și verifică domeniul expeditorului.
2. Generează un API key și completează:

```env
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=BoardGameConn <invitatii@domeniul-tau.ro>
RESEND_FROM_NAME=BoardGameConn
```

Emailurile sunt HTML responsive, în limba evenimentului (RO sau EN), includ rezumatul serii, linkul Meet, linkul către eveniment și un atașament `.ics` (invitație sau anulare). La anulare se trimite un email de anulare cu `.ics` actualizat.

---

## SMS (Twilio)

1. Într-un cont [Twilio](https://www.twilio.com/), achiziționează sau verifică un număr expeditor în format E.164.
2. Completează:

```env
TWILIO_ACCOUNT_SID=AC...
TWILIO_AUTH_TOKEN=...
TWILIO_FROM_NUMBER=+40...
```

Numerele introduse de participanți sunt normalizate (ex. `0712 345 678` → `+40712345678`). Mesajele sunt în limba evenimentului și trunchiate preventiv la 320 de caractere. Conturile trial Twilio pot trimite doar către numere verificate.

---

## Evenimente și notificări

- Creare din `/evenimente/nou`: titlu, descriere, dată, oră de start, durată, fus orar, loc, adresă, link Meet opțional, jocuri (minimum unul), participanți (nume + email și/sau telefon), organizator, vizibilitate publică/privată, trimitere imediată sau amânată.
- Invitațiile folosesc limba selectată în aplicație în momentul creării; schimbarea limbii ulterioară nu rescrie invitațiile deja trimise.
- Pagina evenimentului arată statusul pe fiecare canal (calendar, email, SMS) și per participant (trimis / în așteptare / eșuat / sărit).
- **Retrimitere** (`POST /api/events/[id]/notify`): trimite doar canalele care nu sunt deja `sent` și reîncearcă calendarul eșuat; nu este disponibilă când evenimentul e anulat sau când trimiterea imediată a fost dezactivată.
- **Anulare**: marchează evenimentul anulat, șterge evenimentul din Google Calendar (`sendUpdates=all`) și trimite notificări de anulare pe email/SMS.
- **Vizibilitate**: evenimentele publice apar în `/evenimente`; cele private sunt accesibile doar cu linkul. Vizitatorii fără drept de organizator văd datele de contact mascate și nu pot retrimite/anula.
- **Organizator**: în modul demo browserul păstrează cheia `bgc:organizer-key`; la primul eveniment creat serverul întoarce cheia și clientul o salvează. Serverul păstrează doar hash-ul SHA-256. Cu Clerk, evenimentele pot fi legate și de contul Clerk.
- **Fișier `.ics`**: descărcabil din pagina evenimentului sau direct de la `GET /api/events/[id]/ics`.
- **Rate limiting**: creare evenimente 20 cereri / 10 minute / IP; retrimitere notificări 5 cereri / 5 minute / eveniment + IP.

### API

| Metodă & rută | Descriere |
| --- | --- |
| `GET /api/health` | stare serviciu + integrări configurate |
| `GET /api/events` | evenimente publice viitoare; `?scope=mine` pentru evenimentele organizatorului |
| `POST /api/events` | creează evenimentul; poate returna `organizerKey` |
| `GET /api/events/[id]` | detaliu; organizator vede contacte/statusuri, ceilalți varianta mascată |
| `DELETE /api/events/[id]` | anulează evenimentul și trimite notificările de anulare |
| `POST /api/events/[id]/notify` | retrimite notificările lipsă/eșuate |
| `GET /api/events/[id]/ics` | fișier `.ics` (`text/calendar; charset=utf-8`) |

Headere folosite de client: `x-bgc-locale` (`ro` / `en`), `x-organizer-key`, `Authorization: Bearer <Clerk token>`. Erorile au forma `{ error, code, issues?, retryAfter? }`.

---

## Limba RO / EN

- Comutatorul din header schimbă limba instant, fără schimbarea URL-ului.
- Alegerea este salvată în cookie-ul `bgc_lang` (citit pe server înainte de randare) și în `localStorage` (`bgc:lang`), deci persistă la reload, navigare și în aplicația nativă.
- Datele de joc au conținut complet în română și engleză (`src/data/games.ts` + `src/data/content-en.ts`); numele unor jocuri sunt localizate (ex. `Cărți de joc` → `Playing Cards`), iar aliasurile de căutare includ ambele limbi.
- Formularele, mesajele de validare (client + API), emailurile, SMS-urile și fișierele `.ics` folosesc limba selectată.
- Implicit: română.

---

## PWA și instalare

- Manifest: `/manifest.webmanifest` (standalone, `start_url: /?source=pwa`, iconițe 192/512, maskable, shortcuts).
- Service worker: `/sw.js`, înregistrat **doar în build-ul de producție** și **doar pe web** (nu în aplicația Capacitor). Are strategie network-first pentru navigări (cu fallback la pagina din cache / `/offline`), cache-first pentru asset-uri statice și nu memorează niciodată răspunsuri `/api/` sau RSC.
- Offline: pagina `/offline` și ultimele pagini vizitate rămân disponibile; apare un banner când browserul pierde conexiunea.
- **Android / desktop**: butonul „Instalează” declanșează promptul nativ (`beforeinstallprompt`) sau afișează instrucțiuni.
- **iOS (iPhone/iPad)**: deschide site-ul în **Safari** → butonul **Partajează** → **Adaugă la ecranul principal**. Aplicația include `apple-mobile-web-app-capable`, `apple-touch-icon`, splash screens pentru toate rezoluțiile uzuale (`public/splash`), `viewport-fit=cover`, padding pentru safe-area (notch / home indicator), fonturi de minimum 16px pe inputuri (fără zoom automat în iOS) și un card de instalare cu instrucțiuni specifice iOS.
- În producție PWA necesită **HTTPS** (excepție: `localhost`).

---

## Android (Capacitor)

Proiectul nativ este deja generat în `android/` (applicationId `ro.boardgameconn.app`, iconițe și splash screens branduite).

Cerințe pe mașina de build: **Android Studio** actual cu **Android SDK 37** (`compileSdk` / `targetSdk` 37, `minSdk` 26), **JDK 21** și variabilele de mediu Android standard.

```bash
# 1. Pregătește shell-ul + copiază config-ul în proiectul Android
CAPACITOR_SERVER_URL=https://boardgameconn.example.com npm run android:sync

# 2. Deschide în Android Studio (Run / Generate Signed Bundle)
npm run android:open

# sau build debug direct din linia de comandă:
CAPACITOR_SERVER_URL=https://boardgameconn.example.com npm run android:build
# APK: android/app/build/outputs/apk/debug/app-debug.apk
```

- `android:prepare` doar regenerează `capacitor/www` și afișează pașii; `android:sync` rulează pregătirea + `npx cap sync android`.
- Fără `CAPACITOR_SERVER_URL`, aplicația nativă afișează un shell local bilingv unde poți introduce adresa serverului (salvată în `localStorage` sub `bgc:server-url`; poți reseta cu `?change=1`).
- Cu `CAPACITOR_SERVER_URL`, WebView-ul încarcă direct aplicația Next.js găzduită. Folosește HTTPS în producție; `http://` este permis doar cu `cleartext` activat automat în config pentru dezvoltare locală.
- Aici, în mediul Linux curent, nu există Java/Gradle/Android SDK, deci APK-ul nu a putut fi compilat; `cap add android` și `cap sync android` au fost rulate cu succes, iar iconițele/splash-urile native au fost generate.

---

## iOS (PWA + proiect Capacitor)

### Varianta 1 — PWA pe iPhone/iPad (fără Mac)

Funcționează imediat după deploy pe HTTPS: Safari → Partajează → Adaugă la ecranul principal. Primești iconiță, splash screen, rulare standalone, safe-area, fără zoom la inputuri și pagina offline.

### Varianta 2 — aplicația nativă Capacitor (necesită macOS + Xcode)

Proiectul Xcode este generat în `ios/` (target iOS 16.0+, application id `ro.boardgameconn.app`, iconițe și splash screens branduite, integrare SPM prin `CapApp-SPM`).

Pe macOS cu Xcode și CocoaPods/SPM:

```bash
# Sincronizează shell-ul web și proiectul nativ
CAPACITOR_SERVER_URL=https://boardgameconn.example.com npm run ios:sync

# Deschide în Xcode (selectează simulator sau dispozitiv, semnează din Team)
npm run ios:open

# sau build pentru simulator din terminal:
CAPACITOR_SERVER_URL=https://boardgameconn.example.com npm run ios:build
```

- `IOS_DESTINATION` poate suprascrie destinația implicită (`generic/platform=iOS Simulator`), ex. `IOS_DESTINATION='platform=iOS Simulator,name=iPhone 16'`.
- `scripts/build-ios.mjs` verifică platforma: pe Linux/Windows afișează clar că build-ul necesită macOS + Xcode și se oprește cu cod nezero. Pe acest mediu s-au putut rula doar `npx cap add ios` și `npm run ios:sync` (cu succes), nu și compilarea Xcode.
- Pentru dispozitiv fizic ai nevoie de semnare (Apple Developer Team) și de un URL HTTPS accesibil din rețea (ATS blochează HTTP simplu în producție).
- Ca și la Android, fără `CAPACITOR_SERVER_URL` se încarcă shell-ul local cu câmp pentru adresa serverului.

---

## Docker

```bash
cp .env.example .env
# completează opțional cheile Clerk / Google / Resend / Twilio în .env
docker compose up --build -d
```

- Aplicația ascultă la [http://localhost:3000](http://localhost:3000) (schimbă portul public cu `APP_PORT` în `.env`).
- Baza SQLite este persistată în volumul `bgc-data` la `/data/boardgameconn.db`.
- Imaginea folosește build-ul `output: standalone` din Next.js și rulează ca utilizator neprivilegiat (`nextjs`).
- Setează `APP_URL` la adresa publică (ex. `https://boardgameconn.example.com`) ca linkurile din emailuri/ICS să fie corecte. În spatele unui reverse proxy (Caddy/Nginx/Traefik) asigură HTTPS pentru PWA, Clerk și instalare.
- Healthcheck: `GET /api/health`.

---

## Teste și verificări

```bash
npm run typecheck   # TypeScript
npm run test        # Vitest — logică jocuri, colecții/Clerk, fus orar, ICS, validare, notificări, i18n
npm run test:e2e    # Playwright — build de producție + server izolat pe 127.0.0.1:3123
```

- Testele unitare acoperă și izolarea metadatelor Clerk față de Crystalica (`unsafeMetadata.boardGameConn`).
- Testele E2E pornesc automat `scripts/start-test-server.mjs`, care folosește o bază SQLite separată în `/tmp/opencode` și dezactivează toate integrările externe (mod demo). Rulează cu un singur worker.
- Pentru Playwright ai nevoie de Chromium: `npx playwright install chromium` sau setează `PLAYWRIGHT_CHROMIUM_EXECUTABLE` către un binar existent.
- Acoperire E2E: catalog + căutare/filtre + catalogul complet de 70 de jocuri + colecție/wishlist persistentă; creare eveniment → detaliu → retrimitere → listare publică/„Evenimentele mele” → anulare → eveniment privat; validare RO/EN; comutare RO↔EN fără schimbare URL + cookie; manifest/iconițe/meta iOS/service worker/offline; viewport mobil iPhone 390×844 fără overflow, inputuri ≥16px, card instalare iOS.

---

## Structura proiectului

```text
src/
  app/                 pagini Next.js App Router + rute API
    api/events/        evenimente, notify, ics, health
    jocuri/            catalog + pagină joc
    evenimente/        listă, creare, detaliu
    colectie/          colecția mea
  components/
    events/            formular, card, detaliu, explorator
    games/             card, artwork, acțiuni colecție, YouTube facade
    layout/            header, footer, comutator limbă, banner demo
    providers/         i18n, auth, colecții, feature flags, PWA
    pwa/               card instalare, offline, service worker register
  data/                games.ts (RO), content-en.ts (EN), localize.ts
  i18n/                dicționare RO/EN + server/client helpers
  lib/                 DB, auth, validare, notificări, Google/Resend/Twilio, ICS, fus orar
public/                manifest, sw.js, iconițe, splash screens iOS, offline assets
scripts/               pregătire Capacitor, build iOS, server test E2E
android/               proiect Capacitor Android generat
ios/                   proiect Capacitor iOS generat
capacitor/             template shell local + www generat (ignorat în git)
tests/unit/            teste Vitest
tests/e2e/             teste Playwright
Dockerfile, docker-compose.yml, .env.example
```

---

## Note și limitări

- **Clerk / Crystalica**: izolarea metadatelor este acoperită de teste; totuși, dacă ambele aplicații sunt deschise simultan în același browser cu același cont Clerk, o salvare făcută de Crystalica pornind de la un `user.unsafeMetadata` vechi poate șterge temporar cheia `boardGameConn` (nu și invers). Reîncarcă pagina Crystalica înainte de a o folosi sau folosește un Clerk application separat pentru izolare totală.
- **Integrări externe**: fără chei, toate canalele sunt marcate „Neconfigurat” / `skipped`; aplicația rămâne utilizabilă. Google, Resend și Twilio necesită conturi și configurare proprie; costurile și limitele lor se aplică.
- **Android/iOS nativ**: proiectele și scripturile sunt incluse și sincronizate, dar compilarea nativă necesită Android SDK/JDK, respectiv macOS + Xcode; în acest mediu Linux s-au verificat doar `cap add/sync` și build-ul web/PWA/E2E.
- **PWA iOS**: notificările push web nu fac parte din aplicație; notificările serilor sunt trimise prin email/calendar/SMS către participanți. Offline-ul păstrează doar paginile vizitate deja și `/offline`.
- **Date**: în modul demo colecția stă în browserul curent; evenimentele stau în SQLite — fă backup la fișierul DB / volumul Docker.

---

## English quick start

BoardGameConn is a bilingual (RO/EN) board-game collection and game-night planner: installable PWA, Capacitor Android/iOS projects, Clerk auth, personal collection + wishlist, and events with Google Calendar/Meet, Resend email (with `.ics`) and Twilio SMS.

```bash
cp .env.example .env
npm install
npm run dev          # works in demo mode with no keys
npm run build && npm run start
npm run test         # Vitest unit tests
npm run test:e2e     # Playwright E2E (production build, isolated DB, demo mode)
```

- **Clerk + Crystalica compatibility**: BoardGameConn stores its collection only under `unsafeMetadata.boardGameConn.collections` and updates it with `user.updateMetadata` (deep merge) sending only that namespace. It never reads or writes Crystalica's top-level `unsafeMetadata.collections` / `followed`, so the same Clerk keys can be reused safely.
- **Language**: instant RO↔EN switch without URL changes, persisted via `bgc_lang` cookie and `bgc:lang` localStorage; game content, forms, emails, SMS and ICS files are localized.
- **PWA / iOS**: installable on Android/desktop and on iPhone/iPad via Safari → Share → Add to Home Screen. Native Capacitor projects live in `android/` and `ios/`; build with `CAPACITOR_SERVER_URL=https://your-domain npm run android:sync` (`android:open` / `android:build`) or `npm run ios:sync` (`ios:open` / `ios:build`, macOS + Xcode required).
- **Docker**: `cp .env.example .env && docker compose up --build -d` → http://localhost:3000, SQLite persisted in volume `bgc-data`.
