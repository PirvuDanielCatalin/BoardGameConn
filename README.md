# BoardGameConn

**Documentație / Documentation:** [Română](README_ro.md) · [English](README_en.md)

---

## Română

BoardGameConn este o aplicație web instalabilă (PWA), cu aplicații native Android și iOS prin Capacitor, pentru colecția ta de jocuri de societate, serile de joc și invitațiile trimise automat.

- **396 de jocuri** în catalog, cu reguli și conținut complet în română și engleză, inclusiv familia **Dixit** (Dixit, Dixit Odyssey și toate cele nouă extensii oficiale) și 16 versiuni **Duel / dedicate pentru 2 jucători**.
- **Colecție personală + wishlist**, salvată în Clerk sau local în modul demo, cu profil public la `/profil/<username>`.
- **Evenimente** cu participanți, jocuri alese, loc, fus orar și vizibilitate publică/privată.
- **Notificări** prin Google Calendar, email Resend cu atașament `.ics` și SMS Twilio.
- **RO / EN** integral, cu comutare instant fără schimbarea URL-ului.
- **PWA** cu funcționare offline și proiecte native Android/iOS în `android/` și `ios/`.

➡️ **Citește documentația completă în română: [README_ro.md](README_ro.md)**

---

## English

BoardGameConn is an installable web app (PWA), with native Android and iOS apps via Capacitor, for your board-game collection, game nights and automatically sent invitations.

- **396 games** in the catalog, with complete Romanian and English rules and content, including the **Dixit** family (Dixit, Dixit Odyssey and all nine official expansions) and 16 **Duel / dedicated two-player** editions.
- **Personal collection + wishlist**, saved in Clerk or locally in demo mode, with a public profile at `/profil/<username>`.
- **Events** with participants, chosen games, venue, time zone and public/private visibility.
- **Notifications** via Google Calendar, Resend email with `.ics` attachment and Twilio SMS.
- **Full RO / EN** support with an instant language switch without changing the URL.
- **PWA** with offline support and native Android/iOS projects in `android/` and `ios/`.

➡️ **Read the full English documentation: [README_en.md](README_en.md)**

---

## Quick start / Pornire rapidă

Requirements: **Node.js ≥ 22** and npm. The app works in demo mode with no keys.

```bash
cp .env.example .env
npm install
npm run dev           # http://localhost:3000
```

Exact credential setup: see [README_ro.md](README_ro.md#plan-exact-pentru-credentiale) in Romanian or [README_en.md](README_en.md#exact-credential-setup-plan) in English.

Production build and checks:

```bash
npm run build && npm run start
npm run typecheck     # TypeScript
npm run test          # Vitest unit tests
npm run test:e2e      # Playwright E2E (isolated DB, demo mode)
```

## Documentation / Documentație

| Limbă / Language | Fișier / File | Cuprins / Contents |
| --- | --- | --- |
| Română | [README_ro.md](README_ro.md) | Catalog complet (396 de jocuri, inclusiv Dixit), pornire rapidă, variabile de mediu, Clerk & Crystalica, profil public, Google Calendar, Resend, Twilio, evenimente & API, PWA, Android, iOS, Docker, teste, structură, limitări |
| English | [README_en.md](README_en.md) | Full catalog (396 games, including Dixit), quick start, environment variables, Clerk & Crystalica, public profile, Google Calendar, Resend, Twilio, events & API, PWA, Android, iOS, Docker, tests, project structure, limitations |
