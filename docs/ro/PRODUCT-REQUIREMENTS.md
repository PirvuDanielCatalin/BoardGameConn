# Product Requirements — BoardGameConn

> Document viu. Descrie scopul, funcțiile și cerințele produsului BoardGameConn. Pentru decizii tehnice vezi [`ARCHITECTURE.md`](ARCHITECTURE.md), pentru reguli vizuale [`DESIGN-SYSTEM.md`](DESIGN-SYSTEM.md), iar pentru instrucțiuni de lucru cu agenți AI [`AI-AGENTS.md`](AI-AGENTS.md).

## 1. Viziune și problemă

BoardGameConn este aplicația web instalabilă (PWA) și aplicațiile native Android/iOS (Capacitor) pentru pasionații de jocuri de societate care vor să:

1. găsească rapid reguli, sfaturi și videoclipuri pentru jocurile din catalog;
2. își administreze colecția personală și wishlist-ul;
3. organizeze seri de jocuri, invite participanți și trimită notificări fără instrumente fragmentate.

**Propunerea de valoare:** un singur loc, în română și engleză, cu catalog extins, colecție sincronizată opțional prin Clerk, profil public și organizare de evenimente cu email, programare Cal.com și linkuri WhatsApp gratuite.

## 2. Obiective

- **O1:** Catalog complet, verificabil, cu 406 de jocuri reale (291 de bază/autonome + 115 extensii/ediții), fiecare cu pagină proprie RO/EN.
- **O2:** Gestionarea colecției și a wishlist-ului în cont Clerk sau local (demo).
- **O3:** Organizarea evenimentelor cu participanți, jocuri, loc, fus orar și vizibilitate publică/privată.
- **O4:** Notificări prin email (Resend), programare Cal.com și WhatsApp click-to-chat (fără costuri API).
- **O5:** Experiență mobilă/offline bună (PWA + Capacitor) și suport RO/EN complet.
- **O6:** Operare sigură, monitorizată cu Sentry și conformă cu cerințele de transparență GDPR.

## 3. Non-obiective

- Nu oferim camere online, apeluri video, chat în timp real, jocuri în rețea sau „online play” de orice fel.
- Nu folosim API-uri plătite de SMS (Twilio) și nu trimitem automat mesaje WhatsApp prin API.
- Nu folosim Google Cloud / Google Calendar API pentru crearea evenimentelor; Cal.com este integrarea de programare.
- Nu vindem date și nu includem publicitate sau analytics comportamental.
- Nu oferim procesare de plăți.
- Nu garantăm că informațiile din catalog sunt reguli oficiale complete; sunt material informativ.

## 4. Utilizatori și scenarii

| Persona | Nevoie principală | Scenariu cheie |
| --- | --- | --- |
| Vizitator | Descoperă jocuri și reguli | Caută un joc, citește pagina, deschide videoclipul YouTube. |
| Colecționar | Ține evidența jocurilor | Adaugă jocuri în colecție/wishlist; le accesează din `/colectie`. |
| Organizator | Organizează o seară de joc | Creează evenimentul, alege jocurile și participanții, trimite emailuri/WhatsApp, creează programarea Cal.com. |
| Invitat | Află detaliile evenimentului | Deschide linkul public, vede data/locul/jocurile și adaugă evenimentul în calendar (`.ics` / link calendar). |
| Utilizator public | Își arată colecția | Activează un username și distribuie `/profil/<username>` sau `/@<username>`. |

## 5. Cerințe funcționale

### 5.1 Catalog de jocuri (CAT)

- **CAT-1:** Catalogul conține 406 de jocuri unice, cu sluguri stabile; `GAME_SLUGS` păstrează ordinea din seed-uri.
- **CAT-2:** Fiecare joc are: nume, aliasuri, descriere scurtă/lungă, jucători min/max, durată, vârstă, complexitate (1–5), categorii, componente, setup, desfășurare, scor, sfaturi, greșeli frecvente, variante, reguli și videoclip YouTube valid (11 caractere).
- **CAT-3:** Conținutul este complet în RO și EN; traducerile EN nu pot fi simple duplicate ale celor RO.
- **CAT-4:** Există 291 de jocuri de bază/autonome și 115 extensii/ediții marcate corespunzător; extensiile afișează jocul de bază necesar.
- **CAT-5:** Căutarea funcționează pe nume, aliasuri și diacritice; filtrele permit durată, complexitate, număr de jucători, categorie și „doar în colecția mea”.
- **CAT-6:** Pagina jocului afișează jocuri similare (aceeași familie / categorii), iar `gameFamily()` grupează corect familiile existente.
- **CAT-7:** Familia Duel / 2 jucători include cele 16 intrări adăugate: 7 Wonders Duel (+ Pantheon, Agora), Azul Duel, Splendor Duel (+ Counterfeiters), Codenames: Duet, Everdell Duo, Carcassonne: The Castle (+ Falcon), Carcassonne für 2, Saboteur: The Duel, Ligretto 2, Exploding Kittens 2-Player Edition, Exploding Kittens: Duels, BANG! The Duel: Renegades.
- **CAT-8:** Nu se inventează jocuri sau extensii; se păstrează ID-uri YouTube verificate și se evită duplicarea intrărilor existente.
- **CAT-9:** Familia Istanbul include jocul de bază, Mocha & Baksheesh, Letters & Seals, Caravan Leader și Big Box; catalogul include și Carcassonne Big Box, Catan Big Box, Ti-e scris în frunte, Jumanji și Monopoly Builder.

### 5.2 Colecție și wishlist (COL)

- **COL-1:** Utilizatorul autentificat salvează colecția și wishlist-ul în `unsafeMetadata.boardGameConn.collections` prin Clerk.
- **COL-2:** În modul demo (Clerk neconfigurat), colecția se salvează în `localStorage`.
- **COL-3:** Sunt protejate cheile din `unsafeMetadata` care nu aparțin BoardGameConn; nu se suprascrie `collections` la nivel superior sau alte aplicații.
- **COL-4:** Există acțiuni clare de adăugare/eliminare din colecție și wishlist pe carduri și pe pagina jocului.

### 5.3 Profil public (PUB)

- **PUB-1:** Utilizatorul Clerk își poate seta un username public; profilul este accesibil la `/profil/<username>` și `/@<username>`.
- **PUB-2:** Profilul afișează numele, fotografia, colecția și wishlist-ul, fără email, telefon sau alte date private.
- **PUB-3:** Profilurile inexistente sau dezactivate returnează 404.

### 5.4 Evenimente (EVT)

- **EVT-1:** Formularul creează un eveniment cu titlu, descriere, dată, oră, fus orar, durată (15–720 min), loc/adresă, jocuri (cel puțin unul), vizibilitate, organizator și 1–40 participanți.
- **EVT-2:** Fiecare participant are nume și cel puțin email sau telefon; telefoanele sunt normalizate E.164 (`07xx` → `+407xx`).
- **EVT-3:** Evenimentele publice apar în listă; cele private sunt accesibile doar organizatorului.
- **EVT-4:** Vizitatorii văd datele de contact mascate; doar organizatorul vede contactele complete și poate retrimite notificări sau anula evenimentul.
- **EVT-5:** Anularea marchează evenimentul ca anulat, anulează programarea Cal.com și trimite emailuri de anulare (când Resend este configurat).
- **EVT-6:** Pagina evenimentului oferă link `.ics`, link de adăugare în calendar și link Cal.com (când există programare).

### 5.5 Notificări și integrări (NOT)

- **NOT-1 (Email / Resend):** Dacă `RESEND_API_KEY` este configurat, invitațiile și anulările se trimit prin Resend, cu atașament `.ics`; fără configurare, statusul este `skipped`.
- **NOT-2 (Cal.com):** Dacă `CALCOM_API_KEY` este configurat, se creează o programare Cal.com folosind un event type dedicat BoardGameConn (din `CALCOM_EVENT_TYPE_ID` sau auto-creat cu slug `boardgameconn`). Nu se modifică event type-urile altor aplicații. Statusurile sunt `skipped/created/failed/deleted`.
- **NOT-3 (WhatsApp gratuit):** Aplicația construiește linkuri `https://wa.me/<număr>?text=...` cu mesajul de invitație/anulare localizat. Nu se trimit mesaje automat; organizatorul apasă linkul și trimite din WhatsApp-ul propriu. Integrarea este marcată disponibilă fără costuri API.
- **NOT-4:** Fără chei configurate, aplicația rulează în mod demo: afișează clar „neconfigurat” / `skipped` și nu blochează crearea evenimentului.
- **NOT-5:** Se aplică rate limiting la crearea/retrimiterea notificărilor.

### 5.6 Localizare (I18N)

- **I18N-1:** Toate textele UI există în RO și EN, cu aceleași chei în dicționare; testul unitar verifică paritatea.
- **I18N-2:** Limba se alege prin comutator și se păstrează prin cookie/localStorage, fără schimbarea URL-ului.
- **I18N-3:** Datele de joc și textele legale au versiuni complete RO/EN.

### 5.7 PWA și aplicații native (MOB)

- **MOB-1:** Aplicația este instalabilă (manifest, iconițe, service worker), funcționează offline pentru paginile cache-uite și afișează un banner dedicat.
- **MOB-2:** Proiectele Capacitor Android/iOS sunt în `android/` și `ios/`, cu splash screen-uri și scripturi de sync/build.
- **MOB-3:** Layout-ul respectă safe-area insets, previne zoom-ul accidental pe iOS și este testat la viewport mobil.

### 5.8 Legal și transparență (LEG)

- **LEG-1:** Există pagini bilingve pentru Privacy, GDPR, Terms, Cookies la `/legal/<slug>`, accesibile din footer.
- **LEG-2:** Documentele sursă sunt în `docs/ro/` și `docs/en/`: `PRIVACY_POLICY.md`, `GDPR.md`, `TERMS_AND_CONDITIONS.md`, `COOKIE_POLICY.md`.
- **LEG-3:** Operatorul trebuie să completeze înainte de producție datele oficiale de identificare și să revizuiască textele juridice.

### 5.9 Observabilitate (OBS)

- **OBS-1:** Sentry este integrat doar client-side (inițializare `@sentry/nextjs` în `src/instrumentation-client.ts` + error boundary global) și se activează cu `NEXT_PUBLIC_SENTRY_DSN` (fallback legacy opțional `SENTRY_DSN`); nu există monitorizare server-side.
- **OBS-2:** `dataCollection` este configurat fără identitate, cookie-uri, antete, corpuri de cerere sau query params; `sendDefaultPii` nu este folosit.
- **OBS-3:** `/api/health` returnează starea aplicației, flag-urile de integrare și URL-ul aplicației.

## 6. Cerințe non-funcționale

- **Securitate:** secretele doar în `.env`/platformă; niciodată în repo; HTTPS în producție; validare Zod pe API; control al accesului organizator; rate limiting.
- **Confidențialitate:** datele de contact mascate pentru vizitatori; Sentry fără PII implicit; fără analytics/publicitate.
- **Accesibilitate:** HTML semantic, etichete + `aria-invalid`/`aria-describedby`, contrast suficient, focus vizibil, `skip-link`, suport tastatură.
- **Performanță:** Next.js App Router, imagini/iconițe optimizate, fonturi `next/font`, încărcare lazy pentru YouTube.
- **Compatibilitate:** Node.js ≥ 22 pentru dezvoltare/build; browsere moderne; iOS/Android Capacitor.
- **Mentenanță:** TypeScript strict, teste unitare Vitest + E2E Playwright, comentarii de cod în engleză.

## 7. Criterii de acceptare pentru release

1. `npm run typecheck` trece fără erori.
2. `npm run test:unit` trece integral.
3. `npm run build` finalizează cu succes.
4. `npm run test:playwright` trece integral (cu Chromium disponibil).
5. Catalogul are exact 406 de jocuri, ordinea și slugurile valide.
6. Paginile legale sunt accesibile din footer în ambele limbi.
7. Nu există referințe la proiecte/aplicații externe, Google Calendar API, Twilio sau SMS automatizat.
8. În modul demo, aplicația funcționează fără chei; cu chei, fluxurile reale pot fi verificate în `/api/health` și în UI.

## 8. Riscuri și ipoteze

- **Cal.com:** contul poate avea deja event type-uri pentru alt proiect; aplicația creează/folosește doar `boardgameconn`. Programările depind de disponibilitatea și permisiunile contului.
- **Resend:** adresa `onboarding@resend.dev` este potrivită pentru teste; pentru producție este recomandat un domeniu verificat.
- **WhatsApp:** mesajele nu sunt automate; organizatorul trebuie să apese linkul și să trimită manual.
- **D1 (Cloudflare, SQLite-compatibilă):** baza este serverless și multi-instance, accesată din Pages Functions prin API-uri async; schema se gestionează prin fișierele din `migrations/`, aplicate înainte de deploy (`npm run db:migrate:remote`).
- **Legal:** textele sunt șabloane; necesită revizuire juridică și completarea datelor operatorului înainte de lansare.
