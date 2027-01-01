# BoardGameConn

**Documentație / Documentation:** [Română](docs/ro/README.md) · [English](docs/en/README.md)

---

## Română

BoardGameConn este o aplicație web instalabilă (PWA), cu aplicații native Android și iOS prin Capacitor, pentru colecția ta de jocuri de societate, serile de joc și invitațiile pentru participanți.

- **406 de jocuri** în catalog, cu reguli și conținut complet în română și engleză, inclusiv familia **Dixit** (Dixit, Dixit Odyssey și toate cele nouă extensii oficiale), **Istanbul** (cu Mocha & Baksheesh, Letters & Seals și Caravan Leader), edițiile **Carcassonne Big Box** și **Catan Big Box**, plus **Ti-e scris în frunte**, **Jumanji**, **Monopoly Builder** și 16 versiuni **Duel / dedicate pentru 2 jucători**.
- **Colecție personală + wishlist**, salvată în Clerk sau local în modul demo, cu profil public la `/profil/<username>`.
- **Evenimente** cu participanți, jocuri alese, loc, fus orar și vizibilitate publică/privată.
- **Notificări** prin programări **Cal.com**, email **Resend** cu atașament `.ics` și linkuri **WhatsApp** gratuite (`wa.me`, trimise manual de organizator).
- **Monitorizare erori** cu **Sentry** (doar în browser), fără date personale implicite.
- **Hosting**: **Cloudflare Pages** (clasic) cu **Pages Functions** (`functions/`) și **D1** (bază `boardgameconn`, binding `DB`); build static `out/`.
- **RO / EN** integral, cu comutare instant fără schimbarea URL-ului.
- **PWA** cu funcționare offline și proiecte native Android/iOS în `android/` și `ios/`.
- **Legal și transparență**: pagini bilingve `/legal/privacy`, `/legal/gdpr`, `/legal/terms`, `/legal/cookies`, legate în footer.

➡️ **Citește documentația completă în română: [docs/ro/README.md](docs/ro/README.md)**

---

## English

BoardGameConn is an installable web app (PWA), with native Android and iOS apps via Capacitor, for your board-game collection, game nights and participant invitations.

- **406 games** in the catalog, with complete Romanian and English rules and content, including the **Dixit** family (Dixit, Dixit Odyssey and all nine official expansions), **Istanbul** (with Mocha & Baksheesh, Letters & Seals and Caravan Leader), the **Carcassonne Big Box** and **Catan Big Box** editions, plus **Ti-e scris în frunte**, **Jumanji**, **Monopoly Builder** and 16 **Duel / dedicated two-player** editions.
- **Personal collection + wishlist**, saved in Clerk or locally in demo mode, with a public profile at `/profil/<username>`.
- **Events** with participants, chosen games, venue, time zone and public/private visibility.
- **Notifications** via **Cal.com** bookings, **Resend** email with `.ics` attachment and free **WhatsApp** links (`wa.me`, sent manually by the organiser).
- **Error monitoring** with **Sentry** (browser-side only), without default personal data.
- **Hosting**: **Cloudflare Pages** (classic) with **Pages Functions** (`functions/`) and **D1** (database `boardgameconn`, binding `DB`); static `out/` export.
- **Full RO / EN** support with an instant language switch without changing the URL.
- **PWA** with offline support and native Android/iOS projects in `android/` and `ios/`.
- **Legal and transparency**: bilingual `/legal/privacy`, `/legal/gdpr`, `/legal/terms`, `/legal/cookies` pages linked in the footer.

➡️ **Read the full English documentation: [docs/en/README.md](docs/en/README.md)**

---

## Quick start / Pornire rapidă

Requirements: **Node.js ≥ 22** and npm. The app works in demo mode with no keys. Commands are run from the repository root.

```bash
cp .env.example .env    # local dev only; production vars/secrets live in the Pages dashboard
npm install
npm run dev             # http://localhost:3000 (UI / static development)
```

For a full local preview of the static export plus Pages Functions and local D1:

```bash
npm run build           # static export to out/
npm run db:migrate:local
npm run preview         # wrangler pages dev out
```

Exact credential setup: see [docs/ro/README.md](docs/ro/README.md#plan-exact-pentru-credentiale) in Romanian or [docs/en/README.md](docs/en/README.md#exact-credential-setup-plan) in English.

Production build and checks:

```bash
npm run build             # static export to out/
npm run typecheck         # TypeScript
npm run test:unit         # Vitest unit tests (9 files, 83 tests)
npm run test:playwright   # Playwright E2E (isolated local D1, demo mode)
```

## Documentation / Documentație

All explanatory documents and site legal documents are available in both languages under [`docs/ro`](docs/ro/README.md) and [`docs/en`](docs/en/README.md).

| Document | Română | English |
| --- | --- | --- |
| Ghid complet / Full guide | [README.md](docs/ro/README.md) | [README.md](docs/en/README.md) |
| Cerințe produs / Product requirements | [PRODUCT-REQUIREMENTS.md](docs/ro/PRODUCT-REQUIREMENTS.md) | [PRODUCT-REQUIREMENTS.md](docs/en/PRODUCT-REQUIREMENTS.md) |
| Design system | [DESIGN-SYSTEM.md](docs/ro/DESIGN-SYSTEM.md) | [DESIGN-SYSTEM.md](docs/en/DESIGN-SYSTEM.md) |
| Arhitectură / Architecture | [ARCHITECTURE.md](docs/ro/ARCHITECTURE.md) | [ARCHITECTURE.md](docs/en/ARCHITECTURE.md) |
| Ghid agenți AI / AI agents guide | [AI-AGENTS.md](docs/ro/AI-AGENTS.md) | [AI-AGENTS.md](docs/en/AI-AGENTS.md) |
| Politica de confidențialitate / Privacy Policy | [PRIVACY_POLICY.md](docs/ro/PRIVACY_POLICY.md) | [PRIVACY_POLICY.md](docs/en/PRIVACY_POLICY.md) |
| GDPR | [GDPR.md](docs/ro/GDPR.md) | [GDPR.md](docs/en/GDPR.md) |
| Termeni și condiții / Terms and Conditions | [TERMS_AND_CONDITIONS.md](docs/ro/TERMS_AND_CONDITIONS.md) | [TERMS_AND_CONDITIONS.md](docs/en/TERMS_AND_CONDITIONS.md) |
| Politica de cookie-uri / Cookie Policy | [COOKIE_POLICY.md](docs/ro/COOKIE_POLICY.md) | [COOKIE_POLICY.md](docs/en/COOKIE_POLICY.md) |

The in-app legal pages are at `/legal/privacy`, `/legal/gdpr`, `/legal/terms` and `/legal/cookies` and are linked in the footer. Before production, complete the operator's official details and have the legal texts reviewed by a lawyer; they are not legal advice.
