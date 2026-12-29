# AI Agents — Ghid pentru agenți de cod

Acest fișier oferă agenților AI instrucțiuni clare pentru lucrul în repository-ul BoardGameConn. Respectă întâi instrucțiunile utilizatorului și `AGENTS.md`.

## 1. Înainte să scrii cod

1. Citește `AGENTS.md` — conține reguli specifice Next.js 16; pentru orice cod Next.js citește și ghidul relevant din `node_modules/next/dist/docs/`.
2. Citește [`PRODUCT-REQUIREMENTS.md`](PRODUCT-REQUIREMENTS.md) și [`ARCHITECTURE.md`](ARCHITECTURE.md) pentru a înțelege scopul și fluxurile.
3. Verifică starea git (`git status`) și nu reseta/commit-ui niciodată modificări necerute de utilizator.
4. Nu inventa funcții, jocuri, extensii, ID-uri YouTube, chei API sau date de contact.

## 2. Reguli de bază

- **Comentarii în engleză:** toate comentariile tehnice din cod, teste, scripturi, CSS și config sunt în engleză. Textele utilizator (UI, date de joc, emailuri, documente legale) rămân localizate RO/EN.
- **Fără online play:** aplicația este doar pentru catalog, colecție, profil public și organizare evenimente. Nu adăuga camere online, video, sesiuni live sau joc în rețea.
- **Fără SMS/Twilio, fără Google Cloud Calendar:** emailul folosește Resend, programările Cal.com, WhatsApp linkuri `wa.me`.
- **Fără date personale în Sentry:** păstrează `dataCollection` fără `userInfo`, `cookies`, `httpHeaders`, `httpBodies` sau `urlQueryParams`; nu folosi `sendDefaultPii`.
- **Fără secrete în repo:** cheile reale stau doar în `.env` (gitignored) sau în platformă; `.env.example` conține doar placeholdere.
- **Fără referințe la alte aplicații:** nu menționa proiecte/aplicații externe în cod, teste, comentarii sau documentație.
- **Păstrează datele existente:** nu șterge familii de jocuri, extensii, aliasuri, testări sau funcționalități fără cerere explicită.

## 3. Catalogul de jocuri

- Sursa: `src/data/seeds/*.ts` agregate în `src/data/catalog-seeds.ts`; jocurile legacy și familia lor sunt în `src/data/games.ts`.
- Orice joc nou trebuie să fie real, cu metadate verificate (BGG/editor) și conținut complet RO + EN conform `buildFamilySeeds`.
- Respecți: slug unic, `players.min ≥ 1`, `max ≥ min`, `playTime > 0`, `complexity` 1–5, YouTube ID de exact 11 caractere `[A-Za-z0-9_-]`.
- Conținutul EN trebuie să fie traducere reală (nu copie a RO) și să conțină toate câmpurile: tagline, descriere, reguli, componente, setup, flux, scoring, tips, greșeli, variante.
- Extensiile necesită `requires` (jocul de bază) și `noteRo`/`noteEn`; `kind: 'expansion'`.
- După modificarea catalogului actualizează:
  - `REQUESTED_GAMES` și numărătorile din `tests/unit/games.test.ts`;
  - testele E2E și i18n care conțin numărul total (`tests/e2e/catalog-collection.spec.ts`, `mobile-ios.spec.ts`, `src/i18n/ro.ts`, `src/i18n/en.ts`);
  - `README.md` din rădăcină și `docs/ro/README.md`, `docs/en/README.md` (total, bază/extensii, liste familii).
- Dacă adaugi o familie nouă, extinde `gameFamily()` în `src/data/games.ts` și verifică testele de jocuri similare.

## 4. Evenimente și notificări

- Fluxul principal este în `src/lib/notifications.ts`; nu duplica logica în rute.
- Cal.com: folosește `src/lib/calcom.ts`; nu atinge event type-urile altor aplicații din cont. Event type-ul BoardGameConn are slug `boardgameconn`; `CALCOM_EVENT_TYPE_ID` este suportat.
- Resend: `src/lib/email.ts`; atașează `.ics`; fără cheie marchează `skipped`.
- WhatsApp: doar linkuri `wa.me` în `src/lib/whatsapp.ts`/UI; nu adăuga API plătit sau trimitere automată.
- Orice câmp nou în DB necesită o migrație SQL D1 în `migrations/` (aplicată cu `npm run db:migrate:local` local și `npm run db:migrate:remote` la producție, înainte de deploy) și actualizarea tipurilor din `src/lib/event-types.ts`.
- Actualizează textele din `src/i18n/ro.ts`, `src/i18n/en.ts`, `src/lib/notification-texts.ts` (ambele limbi, aceleași chei).

## 5. UI și i18n

- Urmează [`DESIGN-SYSTEM.md`](DESIGN-SYSTEM.md): tokenii din `globals.css`, clasele `.neo-*`, fără stiluri hardcodate noi.
- Nu hardcoda texte vizibile; adaugă chei în ambele dicționare. Testul `tests/unit/i18n.test.ts` verifică paritatea cheilor.
- Menține accesibilitatea: `<label>`, `aria-*`, contrast, focus vizibil, ținte de atingere, safe-area.
- Verifică ambele limbi și viewport mobil pentru orice schimbare UI.
- Paginile legale sunt în `src/app/legal/[slug]/page.tsx` și folosesc `src/lib/legal-content.ts`; păstrează sincronizate documentele din `docs/ro/` și `docs/en/` (`PRIVACY_POLICY.md`, `GDPR.md`, `TERMS_AND_CONDITIONS.md`, `COOKIE_POLICY.md`).

## 6. Comenzi și verificare

Rulează verificările relevante pentru zona modificată, iar înainte de a raporta finalizarea rulează setul complet:

```bash
npm run typecheck
npm run test:unit
npm run build
PLAYWRIGHT_CHROMIUM_EXECUTABLE=/home/daniel/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome npm run test:playwright
```

- Nu există `npm test` sau `npm run test:e2e` în `package.json`; folosește scripturile de mai sus.
- Testele E2E pornesc `scripts/start-test-server.mjs` (export static + `wrangler pages dev out` + stare D1 local izolată în `/tmp/opencode`, mod demo); nu folosesc cheile reale din `.env`.
- Pentru previzualizare locală folosește `npm run build` + `npm run db:migrate:local` + `npm run preview` (`wrangler pages dev out`), nu `npm run start`.
- Dacă un test eșuează, citește logul, repară cauza și rerulează; nu comenta testul și nu slăbi aserțiunile fără justificare.

## 7. Git și livrare

- Nu face commit, push sau reset decât dacă utilizatorul cere explicit.
- Nu modifica `.env` pentru a „rezolva” erori de build; verifică mai întâi logica.
- Raportează clar ce fișiere ai schimbat, ce verificări ai rulat și rezultatul exact (inclusiv numărul de teste).
- Dacă întâmpini un blocaj (ex. chei lipsă, API indisponibil), spune exact ce lipsește și ce ai verificat.

## 8. Capcane cunoscute

- Next.js 16: `params` și `searchParams` sunt Promise; citește documentația locală înainte de a schimba rute.
- Aplicația este export static (`output: 'export'` → `out/`): nu există rute API Next.js în `src/app/`; toată logica server stă în `functions/` (Pages Functions), iar paginile de detaliu eveniment/profil sunt shelluri client populate de la `/api/*`. Nu adăuga Server Actions (`@clerk/nextjs`) — clientul folosește `@clerk/react`.
- Baza D1: schema veche (Google/Twilio) din `migrations/0001_init.sql` conține coloane ignorate; starea D1 locală trebuie migrați înainte de `wrangler pages dev` / testarea E2E (`npm run db:migrate:local`).
- `unsafeMetadata` Clerk poate conține date ale altor aplicații: păstrează cheile străine la scriere.
- `buildFamilySeeds` suprascrie componentele doar dacă brief-ul oferă mai puțin de 2 componente; verifică rezultatul generat.
- `gameFamily()` afectează ordinea jocurilor similare; rulează testele de jocuri după modificări.
- Sentry: rulează doar client-side (fără configurare server-side, `withSentryConfig` sau upload de source maps); nu reintroduce `src/instrumentation.ts` / `src/sentry.server.config.ts`.
- `dataCollection` este opțiunea corectă; `sendDefaultPii` nu există în tipurile SDK-ului instalat.
