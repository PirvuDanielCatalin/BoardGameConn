# BoardGameConn

[Română](../ro/README.md) | **English** | [Main documentation](../../README.md)

Installable web app (PWA) + native Android and iOS apps (Capacitor) for your board-game collection, game nights and participant invitations.

- **Full RO / EN support**: interface, game rules and content, forms, emails, WhatsApp messages, `.ics` files, plus an instant language switch without changing the URL.
- **406 games** in the catalog, each with its own page: rules, quick facts, tips, YouTube video and related games. Includes the **Dixit** family, the expanded **UNO**, **Alias**, **Catan**, **Istanbul** (with Mocha & Baksheesh, Letters & Seals and Caravan Leader), **Ark Nova**, **Canvas**, **Hanabi**, **Potion Explosion**, **BANG!**, **Cascadia**, **Munchkin**, **Everdell**, **Sushi Go**, **The Crew**, **Sequence** and **Ligretto** families, the **Carcassonne Big Box** and **Catan Big Box** editions, plus **Ti-e scris în frunte**, **Jumanji**, **Monopoly Builder**, all **escape-room / detective** products from Dosarul Detectivului and Mystery Case Box and **16 Duel / dedicated two-player editions** (7 Wonders Duel, Azul Duel, Splendor Duel, Codenames: Duet, Everdell Duo, Carcassonne: The Castle, Carcassonne für 2, Saboteur: The Duel, Ligretto 2, Exploding Kittens and BANG!).
- **Personal collection + wishlist**, saved in Clerk or locally in demo mode.
- **Public profile** at `/profil/<username>` (and `/@<username>`): anyone can see a Clerk user’s name, photo, collection and wishlist, with no contact details.
- **Events** with participants (email/phone), chosen games, venue, time zone, public or private visibility.
- **Notifications**: Cal.com booking + participant invitations via HTML email with `.ics` attachment (Resend) and free WhatsApp links (`wa.me`, sent manually by the organiser). Resend and cancel with notification. Error monitoring with Sentry.
- **Documentation and legal**: the documents in this directory (`PRODUCT-REQUIREMENTS.md`, `DESIGN-SYSTEM.md`, `ARCHITECTURE.md`, `AI-AGENTS.md`, `PRIVACY_POLICY.md`, `GDPR.md`, `TERMS_AND_CONDITIONS.md`, `COOKIE_POLICY.md`) and their Romanian versions in [`docs/ro`](../ro/README.md), plus the bilingual pages `/legal/privacy`, `/legal/gdpr`, `/legal/terms`, `/legal/cookies` (linked in the footer).
- **PWA** with manifest, service worker, offline page, icons and iOS splash screens. Works on Android, iOS (Safari → Add to Home Screen) and desktop.
- **Native Android & iOS** through the Capacitor projects included in `android/` and `ios/`.

---

## Game catalog

The catalog contains **406 games** (291 base/standalone games and 115 expansions marked as such), with complete editorial content and rules in Romanian and English. Every page has a YouTube video (loaded only after click, via `youtube-nocookie.com`) and collection / wishlist buttons.

The **Dixit** family is complete: **Dixit** and **Dixit Odyssey** as base games, plus all nine official expansions — **Quest** (formerly Dixit 2), **Journey** (formerly Dixit 3), **Origins** (formerly Dixit 4), **Daydreams** (formerly Dixit 5), **Memories** (formerly Dixit 6), **Revelations** (formerly Dixit 7), **Harmonies** (formerly Dixit 8), **Anniversary** (formerly Dixit 9) and **Mirrors** (formerly Dixit 10). Each expansion has 84 cards and requires any Dixit base game.

### Initial catalog — base games (37)

| Slug | Game | Note |
| --- | --- | --- |
| `uno` | UNO |  |
| `carcasone` | Carcassonne | Slug kept as `carcasone`; display name corrected (Carcassonne) |
| `azul` | Azul |  |
| `activity` | Activity |  |
| `wingspan` | Wingspan |  |
| `finspan` | Finspan |  |
| `wirmspan` | Wyrmspan | Display name corrected (Wyrmspan) |
| `carti-de-joc` | Playing Cards | 52-card deck + Septică rules |
| `ticket-to-ride` | Ticket to Ride |  |
| `hitster` | Hitster |  |
| `shit-happends` | Shit Happens | Display name corrected (Shit Happens) |
| `saboteur` | Saboteur |  |
| `splendor` | Splendor |  |
| `catan` | Catan |  |
| `exploding-kittens` | Exploding Kittens |  |
| `lost-ruins-of-arnak` | Lost Ruins of Arnak |  |
| `7-wonders` | 7 Wonders |  |
| `saboteur-lost-mines` | Saboteur: The Lost Mines |  |
| `pandemic` | Pandemic |  |
| `poker` | Poker |  |
| `taboo` | Taboo |  |
| `alias` | Alias |  |
| `monopoly` | Monopoly |  |
| `werewolf` | Werewolf |  |
| `mafia` | Mafia |  |
| `unstable-unicorns` | Unstable Unicorns |  |
| `cards-against-humanity` | Cards Against Humanity |  |
| `wtf` | WTF: (What the Fish!) |  |
| `codenames` | Codenames |  |
| `karak` | Karak |  |
| `castles-of-burgundy` | The Castles of Burgundy |  |
| `blood-on-the-clocktower` | Blood on the Clocktower |  |
| `high-risk` | High Risk |  |
| `chatham-city` | Chatham City |  |
| `cartographers` | Cartographers |  |
| `dixit` | Dixit | Base game (2008); compatible with any Dixit expansion |
| `dixit-odyssey` | Dixit Odyssey | Standalone base game (2011), 3–12 players; compatible with all Dixit expansions |

### Initial catalog — expansions (44)

| Slug | Game | Note |
| --- | --- | --- |
| `uno-reverse` | UNO Reverse | Official expansion; requires UNO |
| `saboteur-2` | Saboteur 2 | Expansion; requires Saboteur |
| `wingspan-european` | Wingspan: European Expansion | Expansion; requires Wingspan |
| `wingspan-oceania` | Wingspan: Oceania Expansion | Expansion; requires Wingspan |
| `wingspan-asia` | Wingspan: Asia | Standalone or combinable with Wingspan |
| `wingspan-americas` | Wingspan: Americas Expansion | Expansion; requires Wingspan |
| `splendor-cities` | Cities of Splendor | Expansion; requires Splendor |
| `splendor-silk-road` | Splendor: The Silk Road | Expansion; requires Splendor |
| `splendor-sun-never-sets` | Splendor: The Sun Never Sets | Expansion; requires Splendor |
| `exploding-kittens-imploding` | Exploding Kittens: Imploding Kittens | Expansion; requires Exploding Kittens |
| `exploding-kittens-streaking` | Exploding Kittens: Streaking Kittens | Expansion; requires Exploding Kittens |
| `exploding-kittens-barking` | Exploding Kittens: Barking Kittens | Expansion; requires Exploding Kittens |
| `7-wonders-leaders` | 7 Wonders: Leaders | Expansion; requires 7 Wonders |
| `7-wonders-cities` | 7 Wonders: Cities | Expansion; requires 7 Wonders |
| `7-wonders-armada` | 7 Wonders: Armada | Expansion; requires 7 Wonders |
| `7-wonders-edifice` | 7 Wonders: Edifice | Expansion; requires 7 Wonders |
| `pandemic-on-the-brink` | Pandemic: On the Brink | Expansion; requires Pandemic |
| `pandemic-in-the-lab` | Pandemic: In the Lab | Expansion; requires Pandemic |
| `pandemic-state-of-emergency` | Pandemic: State of Emergency | Expansion; requires Pandemic |
| `unstable-unicorns-dragons` | Unstable Unicorns: Dragons | Expansion; requires Unstable Unicorns |
| `unstable-unicorns-rainbow-apocalypse` | Unstable Unicorns: Rainbow Apocalypse | Expansion; requires Unstable Unicorns |
| `unstable-unicorns-legends` | Unstable Unicorns: Unicorns of Legend | Expansion; requires Unstable Unicorns |
| `unstable-unicorns-adventures` | Unstable Unicorns: Adventures | Expansion; requires Unstable Unicorns |
| `unstable-unicorns-nightmares` | Unstable Unicorns: Nightmares | Expansion; requires Unstable Unicorns |
| `unstable-unicorns-christmas` | Unstable Unicorns: Christmas Special | Expansion; requires Unstable Unicorns |
| `carcassonne-inns-cathedrals` | Carcassonne: Inns & Cathedrals | Expansion; requires Carcassonne |
| `carcassonne-traders-builders` | Carcassonne: Traders & Builders | Expansion; requires Carcassonne |
| `carcassonne-dragon-fairy` | Carcassonne: Dragon & Fairy | Expansion; requires Carcassonne |
| `carcassonne-towers-thieves` | Carcassonne: Towers & Thieves | Expansion; requires Carcassonne |
| `carcassonne-messengers-mayors` | Carcassonne: Messengers & Mayors | Expansion; requires Carcassonne |
| `carcassonne-jousts-crests` | Carcassonne: Jousts & Crests | Expansion; requires Carcassonne |
| `carcassonne-siege-defense` | Carcassonne: Siege & Defense | Expansion; requires Carcassonne |
| `carcassonne-castles-bridges` | Carcassonne: Castles & Bridges | Expansion; requires Carcassonne |
| `carcassonne-sheep-shepherds` | Carcassonne: Sheep & Shepherds | Expansion; requires Carcassonne |
| `carcassonne-circus-artists` | Carcassonne: Circus & Artists | Expansion; requires Carcassonne |
| `dixit-quest` | Dixit Quest | Expansion (formerly Dixit 2); requires any Dixit base game; 84 cards |
| `dixit-journey` | Dixit Journey | Expansion (formerly Dixit 3); requires any Dixit base game; 84 cards |
| `dixit-origins` | Dixit Origins | Expansion (formerly Dixit 4); requires any Dixit base game; 84 cards |
| `dixit-daydreams` | Dixit Daydreams | Expansion (formerly Dixit 5); requires any Dixit base game; 84 cards |
| `dixit-memories` | Dixit Memories | Expansion (formerly Dixit 6); requires any Dixit base game; 84 cards |
| `dixit-revelations` | Dixit Revelations | Expansion (formerly Dixit 7); requires any Dixit base game; 84 cards |
| `dixit-harmonies` | Dixit Harmonies | Expansion (formerly Dixit 8); requires any Dixit base game; 84 cards |
| `dixit-anniversary` | Dixit Anniversary | Expansion (formerly Dixit 9); requires any Dixit base game; 84 cards |
| `dixit-mirrors` | Dixit Mirrors | Expansion (formerly Dixit 10); requires any Dixit base game; 84 cards |

### Expanded families (299 added games)

The games below complete the collection with every requested edition, expansion and variant, plus the escape-room / detective products from Dosarul Detectivului and Mystery Case Box.

- **UNO (96):** UNO Add-On: Speed, UNO Add-On: Swap, UNO Add-On: Stack, UNO Flip!, UNO Flip Attack, UNO Attack!, UNO Attack! Mega Hit, UNO Attack! Jurassic World Dominion, UNO Show ’Em No Mercy, UNO Show ’Em No Mercy Expansion Pack, UNO Show ’Em No Mercy Attack, UNO Flex!, UNO All Wild, UNO Wild Twists, UNO Party!, UNO Teams!, UNO Quatro, UNO Deluxe, UNO Remix, UNO Ultimate Marvel, UNO Play with Pride, UNO 50th Anniversary, UNO Triple Play, UNO Flip Express, UNO Showdown Supercharged, UNO Electronic, UNO Express, UNO Wild Jackpot, UNO Tiki Twist, UNO Dare, UNO Dare Adults Only, UNO Royal Revenge, UNO Moo, UNO Power Grab, UNO Blast, UNO Dice, UNO Reflex, UNO Roboto, UNO Spin, UNO Spin To Go, UNO Tippo, UNO H2O, UNO Flash, UNO Blitzo, UNO Bingo, UNO Madness, UNO Hearts, UNO Giant / King Size, UNO Stacko, UNO Rummy Up, UNO Junior, UNO Wild Tiles, UNO Dominoes, UNO Golf / UNO Zero, UNO Duo, UNO Championship Series Tournament Set, UNO Championship Series Expanded Tournament Set, Liar's UNO, UNO Pop, UNO Go!, UNO Elite, UNO House Rules, UNO Retro, UNO Gold, UNO Platinum, UNO 80th Ruby Red, UNO Left Hand, UNO Super Mario, UNO Mario Kart, UNO Minecraft, UNO Star Wars, UNO Harry Potter, UNO Dragon Ball Z, UNO One Piece, UNO F1, UNO WWE, UNO NFL, UNO Amazing Spider-Man, UNO Batman, UNO Barbie, UNO Wicked, UNO Wednesday, UNO Beetlejuice, UNO KPop Demon Hunters, UNO Masters of the Universe, UNO Disney Pixar Toy Story 5, UNO Moana 2, UNO Lilo & Stitch, UNO Jurassic World Rebirth, UNO Fandom Avatar, UNO Fandom Elf, UNO Fandom Gremlins, UNO Fandom The Nightmare Before Christmas, UNO Zelda, DOS, DOS Second Edition
- **Alias (22):** Alias Party, Junior Alias, Alias Travel, DVD Alias, Special Alias, New Alias, Alias Mystery, Dice Alias, Football Alias, Country Alias, I Am... Alias, I Am... Alias Junior, Alias Hard Core, Alias Late Night Hard Core, D.I.Y. Alias, My First Alias, Alias Legends, School Alias 8–11 Years, School Alias 12–14 Years, Alias Snack Play Football, Junior Party Alias, Snarf
- **Catan (39):** Catan: Extensia 5–6 jucători, Catan: Seafarers, Catan: Seafarers 5–6 jucători, Catan: Orașe și Cavaleri, Catan: Orașe și Cavaleri 5–6 jucători, Catan: Negustori și Barbari, Catan: Negustori și Barbari 5–6 jucători, Catan: Exploratori și Pirați, Catan: Exploratori și Pirați 5–6 jucători, Catan: Oil Springs, Catan: Frenemies, Catan: Legenda Jefuitorilor Mării, Catan: Legenda Cuceritorilor, Catan: Comori, Dragoni și Aventurieri, Catan: The Helpers, Catan: Hawaii, Catan: Soccer Fever, Catan: Rickshaw Run, Catan Histories: Settlers of the Stone Age, Catan Histories: Struggle for Rome, Catan Histories: Settlers of America – Trails to Rails, Catan Histories: Merchants of Europe, Catan Histories: Rise of the Inkas, Catan Histories: Dawn of Humankind, Catan Junior, Catan: Starfarers, Catan: Starfarers 5–6 jucători, Catan: Starfarers – New Encounters, Catan: Starfarers Duel, Catan: New Energies, Catan: A Game of Thrones, Catan: On the Road, Catan Dice Game, Catan: 3D Edition, Catan 3D Edition: Seafarers + Cities & Knights, Rivals for Catan, Rivals for Catan: Age of Enlightenment, Rivals for Catan: Age of Darkness, Catan: Traveler
- **Ark Nova (4):** Ark Nova, Ark Nova: Marine Worlds, Ark Nova: Zoo Map Pack 1, Ark Nova: Zoo Map Pack 2
- **Canvas (9):** Canvas, Canvas: Reflections, Canvas: Finishing Touches, Canvas: Trilogy Booster Pack, Canvas Deluxe, Canvas Second Edition, Canvas: Reflections Deluxe, Canvas: Finishing Touches Deluxe, Canvas Big Box
- **Hanabi (5):** Hanabi, Hanabi Deluxe, Hanabi Deluxe II, Hanabi Master Artisan Expansion, Hanabi Black Powder Expansion
- **Potion Explosion (10):** Potion Explosion, Potion Explosion: The Fifth Ingredient, Potion Explosion: The Sixth Student, Potion Explosion: Fulminating Serum, Potion Explosion: Lotion of Invisibility, Potion Explosion: Tonic of Glacial Preservation, Potion Explosion: Franklin Stickler Professor Tile, Potion Explosion: Collector’s Edition, Potion Explosion: First Class, Potion Explosion: Add-on Bundle
- **BANG! (18):** BANG!, BANG! High Noon, BANG! Dodge City, BANG! A Fistful of Cards, BANG! Wild West Show, BANG! Gold Rush, BANG! The Valley of Shadows, BANG! Armed & Dangerous, BANG! The Great Train Robbery, BANG! Legends, BANG! The Bullet, BANG! 10th Anniversary Edition, BANG! Dynamite Box, BANG! Dynamite Box Collector’s Edition, BANG! The Dice Game, BANG! The Dice Game: Old Saloon, BANG! The Duel, BANG! The Dice Game: Undead or Alive
- **Cascadia (6):** Cascadia, Cascadia: Landmarks, Cascadia: Alpine Lakes, Cascadia Junior, Cascadia: Rolling Rivers, Cascadia: Rolling Hills
- **Munchkin (33):** Munchkin, Munchkin 2: Unnatural Axe, Munchkin 3: Clerical Errors, Munchkin 4: Need for Steed, Munchkin 5: De-Ranged, Munchkin 6: Demented Dungeons, Munchkin 7: Cheat With Both Hands, Munchkin 8: Half Horse, Will Travel, Munchkin 9: Jurassic Snark, Munchkin 10: Time Warp, Star Munchkin, Super Munchkin, Munchkin Fu, Munchkin Bites!, Munchkin Cthulhu, Munchkin Booty, Munchkin Zombies, Munchkin Impossible, Munchkin Legends, Munchkin Apocalypse, Munchkin Steampunk, Munchkin Adventure Time, Munchkin Rick and Morty, Munchkin Marvel, Munchkin Harry Potter, Munchkin Warhammer 40,000, Munchkin Warhammer Age of Sigmar, Munchkin Pathfinder, Munchkin Shadowrun, Munchkin Vox Machina, Munchkin Deluxe, Munchkin Second Edition, Munchkin Big Box
- **Everdell (10):** Everdell, Everdell: Pearlbrook, Everdell: Bellfaire, Everdell: Spirecrest, Everdell: Newleaf, Everdell: Mistwood, My Lil’ Everdell, Everdell: Farshore, Everdell: Silverfrost, Everdell: The Complete Collection
- **Sushi Go (4):** Sushi Go!, Sushi Go Party!, Sushi Roll, Sushi Go!: Spin Some for Dim Sum
- **The Crew (4):** The Crew: The Quest for Planet Nine, The Crew: Mission Deep Sea, The Crew: Family Adventure, The Crew: Journey to the Ends of the Earth
- **Sequence (10):** Sequence, Sequence: States and Capitals, Sequence Numbers, Sequence 25th Anniversary Edition, Sequence Jumbo / Giant Tube Game, Sequence in a Tin / Travel Sequence, Sequence Deluxe Edition, Sequence for Kids, Sequence Letters, Sequence Dice
- **Ligretto (7):** Ligretto (roșu), Ligretto (albastru), Ligretto (verde), Ligretto Kids / Junior, Ligretto Dice, Ligretto Fun Run, Ligretto Fußball / Football
- **Escape & detective (22):** TOXIC – personalizat de tine, Insula Iubirilor Criminale + Set investigație, Cazuri Paranormale – Spiritele Doftanei, Crima Virală + Set de Investigație, Dosarul Detectivului Junior, Starter pack: 3 cazuri de crimă, Ultima Petrecere, Tragedia de pe Litoral, Mesagerul lui Aegir, Enigma Ecaterinei, Furt Calificat, Cursa mortală, 30 Mini Cazuri de Crimă, Crima de la Circul Radovan, Crima de la Orfelinatul Stavrache, Crima de la Ospiciul Obregia, Crima din Balta Vrăjitoarelor, Crima din Hotelul Cișmigiu, Crima din Lacul Roșu, Crima din Pădurea Hoia-Baciu, Operațiunea Racoviță: Seiful Polar, Ultimul Jurnal de Expediție

### Duel / dedicated two-player editions (16 added)

- **7 Wonders Duel (3):** 7 Wonders Duel, 7 Wonders Duel: Pantheon, 7 Wonders Duel: Agora
- **Azul Duel (1):** Azul Duel
- **Splendor Duel (2):** Splendor Duel, Splendor Duel: The Counterfeiters
- **Codenames (1):** Codenames: Duet
- **Everdell (1):** Everdell Duo
- **Carcassonne (3):** Carcassonne: The Castle, Carcassonne: The Castle – Falcon Expansion, Carcassonne für 2
- **Saboteur (1):** Saboteur: The Duel
- **Ligretto (1):** Ligretto 2
- **Exploding Kittens (2):** Exploding Kittens: 2-Player Edition, Exploding Kittens: Duels
- **BANG! (1):** BANG! The Duel: Renegades


---

## Quick start (demo mode)

Requirements: **Node.js ≥ 22** (24 recommended) and npm.

The commands below are run from the repository root (from this directory: `cd ../..`).

```bash
cp .env.example .env
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

With no keys configured the app runs in **demo mode**:

- authentication is local (profile stored in `localStorage`, no password);
- collection and wishlist are stored in `localStorage` (`bgc:collections`, `bgc:lang`, `bgc:organizer-key`, etc.);
- events are stored in the **Cloudflare D1** database `boardgameconn` (SQLite-compatible, binding `DB` declared in `wrangler.toml`); in local development the D1 state runs through `wrangler pages dev`;
- Cal.com, email and Sentry show as “Not configured” / `skipped`, while WhatsApp links (`wa.me`) are always available to the organiser with no API keys;
- events can be created, listed, resent and cancelled without external services.

Production build and local preview (static export + Pages Functions + local D1):

```bash
npm run build            # static export to out/
npm run db:migrate:local # apply local D1 migrations (wrangler)
npm run preview          # serve out/ with wrangler pages dev
```

---

## Exact credential setup plan

This guide is for anyone who downloads the repository: it shows exactly which accounts and keys to obtain, where to get them, where to put them in the project and how to verify they work. All external integrations are optional; with no keys the app runs in demo mode. WhatsApp needs no keys (it uses `wa.me` links).

### Where credentials go

| Environment | Exact location | What to do |
| --- | --- | --- |
| Local development / build | `.env` file in the repository root | `cp .env.example .env`, then fill in `.env`; it is read by `npm run dev` and `npm run build` (static export) |
| Cloudflare Pages (production) | variables and secrets in the Pages dashboard (Settings → Environment variables, build and runtime environments) | add the build and runtime variables (see Step 9); the `.env` file is not read by Pages; the D1 database (binding `DB`) is attached to the project in the dashboard / `wrangler.toml` |
| Native Android/iOS | build/sync variable `CAPACITOR_SERVER_URL` | pass it to `cap sync` / build; the Android signing key or iOS certificate are not in `.env` |

Mandatory rules:

- never commit `.env`;
- leave variables empty for integrations you do not use;
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `NEXT_PUBLIC_SENTRY_DSN` are public (sent to the browser and inlined at build time for the static export), while `CLERK_SECRET_KEY`, `CALCOM_API_KEY` and `RESEND_API_KEY` stay secrets, read at runtime by the Pages Functions (`env`);
- never put real keys in `.env.example`, README, screenshots or chat;
- after changing `.env`, restart `npm run dev` or run `npm run build`; for a local preview run `npm run db:migrate:local && npm run preview`; for production, update the variables/secrets in the Pages dashboard and redeploy.

### Credential matrix

| Integration | What to obtain | Where to get it | Where to put it |
| --- | --- | --- | --- |
| Application | Final public HTTPS URL | hosting provider | `APP_URL` in `.env` (dev) / Pages variables (production) |
| D1 database (SQLite-compatible) | Cloudflare D1 database `boardgameconn` + binding `DB` | Cloudflare dashboard (Wrangler) | the binding is declared in `wrangler.toml` and attached to the Pages project (Production + Preview); migrations are applied with `npm run db:migrate:remote` |
| Authentication + public profile | Clerk publishable key + secret key + Username enabled | dashboard.clerk.com (dedicated BoardGameConn application) | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` in `.env` (dev) / Pages (production) |
| Event bookings | Cal.com API key (+ optional event type ID) | app.cal.com → Settings → Developer → API keys | `CALCOM_BASE_URL`, `CALCOM_API_KEY`, optional `CALCOM_EVENT_TYPE_ID` in `.env` / Pages |
| Invitation email | Resend API key + sender address | resend.com | `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `RESEND_FROM_NAME` in `.env` / Pages |
| WhatsApp | nothing — free `wa.me` links | no account or API needed | no variables; always active |
| Error monitoring | Sentry DSN (client-side) | sentry.io → project | `NEXT_PUBLIC_SENTRY_DSN` in `.env` / Pages; optional legacy fallback `SENTRY_DSN` |
| Native app | Public URL of the web server | final deployment | `CAPACITOR_SERVER_URL` at `cap sync` / build |

### Step 1 — clone and run without credentials

```bash
git clone <repo-url>
cd BoardGameConn
cp .env.example .env
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No keys are needed here. If you only want the local catalogue/collection/events app, you can stop here.

### Step 2 — set the public URL and database

In `.env`:

```env
APP_URL=https://boardgameconn.example.com
```

- Use the final domain with `https://` and no trailing slash.
- For local testing you can leave `http://localhost:3000`.
- `APP_URL` is used in email links, `.ics` files and published pages (read at runtime by the Pages Functions; from `.env` in dev).
- The database is **Cloudflare D1** (SQLite-compatible): database `boardgameconn`, binding `DB` (declared in `wrangler.toml`). Locally: `npm run db:migrate:local`; production: `npm run db:migrate:remote` (requires Wrangler authentication), applied **before** the deploy.

### Step 3 — Clerk (authentication + public profile)

1. Go to [dashboard.clerk.com](https://dashboard.clerk.com) and create a **new application dedicated to BoardGameConn** (do not reuse keys from another project).
2. From **API Keys** copy:
   - `Publishable key` into `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `Secret key` into `CLERK_SECRET_KEY`
3. In Clerk Dashboard, under **User & Authentication**, enable **Username** (required for the public profile `/profil/<username>`).
4. Under **Domains / Allowed origins**, add the application domain (e.g. `https://boardgameconn.example.com`) and `http://localhost:3000` for development.
5. No custom sign-in routes, `CLERK_APP_ID` or extra URL are needed: the app uses the Clerk modal and the publishable/secret keys.

Where to put them:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
```

Verification:

- the demo banner disappears;
- `GET /api/health` shows `"clerk": true`;
- `/profil/<username>` opens for users with a username set.

### Step 4 — Cal.com (event bookings)

1. Go to [app.cal.com](https://app.cal.com) in your account.
2. Under **Settings → Developer → API keys**, create an API key (you may scope it to events/bookings).
3. Fill in `.env`:

```env
CALCOM_BASE_URL=https://api.cal.com
CALCOM_API_KEY=cal_live_...
# optional: force an existing dedicated event type
# CALCOM_EVENT_TYPE_ID=123456
```

How it works:

- On the first booking, the app looks for a Cal.com event type with slug `boardgameconn`; if missing, it creates a dedicated one (title `BoardGameConn`, configurable durations 15–720 min, `attendeeDefined` location, the account’s default schedule). It does not modify other applications’ event types.
- To control the event type manually, create it in Cal.com and put its ID in `CALCOM_EVENT_TYPE_ID`.
- On creation the app calls `POST /v2/bookings` with the organiser as attendee, other participants with email as `guests`, the event description and metadata `{ app: 'BoardGameConn', eventId }`. On cancellation it calls `POST /v2/bookings/{uid}/cancel`.
- If the call fails, the event remains in the app with `calendarStatus = "failed"` and can be resent from the event page.

Quick key check (optional):

```bash
curl -H "Authorization: Bearer $CALCOM_API_KEY" -H "cal-api-version: 2024-08-13" https://api.cal.com/v2/me
```

### Step 5 — Resend (email)

1. Create an account at [resend.com](https://resend.com).
2. For production, add your sending domain and verify DNS (SPF/DKIM/DMARC as shown in Resend), then use an address on the verified domain (e.g. `invitations@your-domain.com`).
3. For testing you can use the default sender `onboarding@resend.dev` (it only sends to the Resend account email).
4. Generate an API key under **API Keys**.

Where to put it:

```env
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=onboarding@resend.dev
RESEND_FROM_NAME=BoardGameConn
```

Verification: create an event with a participant who has an email; the email status should become `sent`.

### Step 6 — WhatsApp (free, no keys)

Nothing to configure: the app builds `https://wa.me/<number>?text=<message>` links with the invitation or cancellation message in the event language. On the event page the organiser sees the **Open WhatsApp** button for each participant with a phone number; the message is sent manually from their own WhatsApp account. There are no API costs, trials or environment variables.

### Step 7 — Sentry (error monitoring, client-side)

Sentry runs **in the browser only** (client init in `src/instrumentation-client.ts` + a global error boundary). There is no server-side Sentry setup, no `withSentryConfig` in the build and no source-map upload.

1. Create a project on [sentry.io](https://sentry.io) (or use an existing one).
2. Copy the project DSN from **Settings → Client Keys (DSN)**.
3. Fill in `.env` (dev) or the Pages variables (production):

```env
NEXT_PUBLIC_SENTRY_DSN=https://<key>@o<org>.ingest.de.sentry.io/<project>
# optional, legacy fallback for the feature flag:
# SENTRY_DSN=https://<key>@o<org>.ingest.de.sentry.io/<project>
```

- The client init uses restricted `dataCollection` (no user info, cookies, headers, request bodies or URL query parameters). `sendDefaultPii` is not used.
- `NEXT_PUBLIC_SENTRY_DSN` is public (visible in the browser and inlined at build time for the static export).

Verification: start the app and trigger an error on a page, or check incoming events in Sentry; optionally send a test event with `Sentry.captureException`.

### Step 8 — final verification

Run the production build (local preview: static export + Pages Functions + local D1):

```bash
npm run build
npm run db:migrate:local
npm run preview
```

Then check from outside:

```bash
curl https://boardgameconn.example.com/api/health
```

Expect JSON:

```json
{
  "ok": true,
  "service": "boardgameconn",
  "features": {
    "clerk": true,
    "calcom": true,
    "email": true,
    "whatsapp": true,
    "sentry": true
  },
  "appUrl": "https://boardgameconn.example.com"
}
```

Then test the full flow once:

1. open `/evenimente/nou`;
2. create a private or public event;
3. check the event page for Cal.com/email statuses and WhatsApp buttons;
4. open `/api/events/<id>/ics` and verify the `.ics` file;
5. open `/legal/privacy`, `/legal/gdpr`, `/legal/terms`, `/legal/cookies`;
6. if you have Clerk, open `/profil/<username>`.

### Step 9 — Cloudflare Pages / production

The app ships on **Cloudflare Pages (classic)** with **Pages Functions** (the `functions/` directory) and **D1**. The deployment does not use Docker (the `Dockerfile` / `docker-compose.yml` are legacy and no longer used) and does not use Workers/OpenNext.

1. **Connect the repository** to a Cloudflare Pages project:
   - **Framework preset: None** (the app is a Next.js static export built with its own build command; the Next.js preset is not needed because there is no server component runtime on Pages).
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - Make sure the build uses **Node ≥ 22**: the repository root contains a `.node-version` file already set to `22`; alternatively, set `NODE_VERSION=22` in the Pages settings.
2. **Variables and secrets** (Settings → Environment variables), for the **Production** and **Preview** environments:
   - `APP_URL` (the EXACT domain, `https://`, no trailing slash) — a plain build + runtime variable, **not** a secret; set it in the build and runtime environments.
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, `CALCOM_BASE_URL`, `CALCOM_API_KEY`, optional `CALCOM_EVENT_TYPE_ID`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `RESEND_FROM_NAME`, `NEXT_PUBLIC_SENTRY_DSN`.
   - `NEXT_PUBLIC_*` values (including `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`) must be present **at build time and at runtime** (they are inlined into the static export and also read by the Functions); after changing any build-time variable, redeploy the project.
   - Public: `APP_URL`, `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SENTRY_DSN`. Secrets: `CLERK_SECRET_KEY`, `CALCOM_API_KEY`, `RESEND_API_KEY`.
3. **D1 database:** attach the `boardgameconn` database to the Pages project (Dashboard → project → Settings → Bindings → D1: database `boardgameconn`, with the binding name `DB`), for **Production** and **Preview**. The same binding `DB` (the same database) is also declared in `wrangler.toml`. Then apply the remote migrations **before** deploying:

   ```bash
   npx wrangler login          # once, Wrangler authentication
   npm run db:migrate:remote   # wrangler d1 migrations apply boardgameconn --remote
   ```

4. **Deploy:** every push to the production branch redeploys the project; locally you can deploy directly with `npx wrangler pages deploy out`.

Post-deploy verification:

```bash
curl https://boardgameconn.example.com/api/health
```

The healthcheck uses `GET /api/health` (a Pages Function) and shows the feature flags.

### Step 10 — Android / iOS

- Deploy the web app first and note the public URL.
- At `cap sync` / native build, pass `CAPACITOR_SERVER_URL=https://boardgameconn.example.com`.
- Android: use Android Studio + debug/release keystore; release signing and Google Play are managed in Android Studio / Play Console, not in `.env`.
- iOS: use macOS + Xcode; certificate, provisioning and Apple Team are managed in Xcode / Apple Developer, not in `.env`.
- Without `CAPACITOR_SERVER_URL`, the native app shows a local shell where you enter the server URL.

### Security

- Keep secrets in the local `.env` (dev, gitignored) and in the Pages dashboard variables/secrets (production); never commit or share them.
- Rotate keys immediately if exposed (including in chat, screenshots or logs).
- Use test keys for development and separate production keys.
- Do not reuse Clerk, Cal.com or Resend keys from other applications.
- For Resend, restrict the sender to a verified domain and keep the key server-side only.
- For Sentry (client-side), review the project privacy settings (`dataCollection` without PII).
- The D1 database is managed by Cloudflare; the schema is applied through the migrations in `migrations/` before deploy.

---

## Environment variables

All variables are documented in [`.env.example`](../../.env.example). Every integration is optional.

| Group | Variables | Effect when missing |
| --- | --- | --- |
| Application | `APP_URL` (in local `.env`; in Pages variables in production) | the public URL is inferred from the request (`x-forwarded-host`/`x-forwarded-proto`); set the EXACT domain in production so emails/`.ics` links are correct |
| D1 database | binding `DB` → database `boardgameconn` (declared in `wrangler.toml`; attached to the Pages project in the dashboard); migrations in `migrations/` | the event endpoints fail; apply the migrations (`npm run db:migrate:local` / `npm run db:migrate:remote`) |
| Clerk | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`; Username enabled in Clerk for public profile | demo mode (local profile + collection in the browser, no public profile) |
| Cal.com | `CALCOM_BASE_URL` (default `https://api.cal.com`), `CALCOM_API_KEY`, optional `CALCOM_EVENT_TYPE_ID` | calendar `skipped`, no Cal.com bookings |
| Email | `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, optional `RESEND_FROM_NAME` | email `skipped` |
| WhatsApp | — (`wa.me` links, no API) | always available to the organiser |
| Sentry | `NEXT_PUBLIC_SENTRY_DSN` (public, inlined at build); optional legacy fallback `SENTRY_DSN` | no client-side Sentry monitoring |
| Capacitor | `CAPACITOR_SERVER_URL` (at `cap sync` / native build) | local shell where you enter the server URL |

`/api/health` returns integration status:

```json
{
  "ok": true,
  "service": "boardgameconn",
  "time": "2026-01-01T12:00:00.000Z",
  "features": {
    "clerk": false,
    "calcom": false,
    "email": false,
    "whatsapp": true,
    "sentry": false
  },
  "appUrl": "http://localhost:3000"
}
```

---

## Clerk (dedicated application)

BoardGameConn uses its own Clerk application: publishable/secret keys, `unsafeMetadata` for the collection, `roRO` / `enUS` localizations, `neobrutalism` theme.

- BoardGameConn stores the collection **exclusively** in `unsafeMetadata.boardGameConn.collections` (object `{ "<slug>": "p" | "w" }`);
- keys outside the `boardGameConn` namespace are **never read, modified or deleted**;
- updates send only `{ unsafeMetadata: { boardGameConn: { collections: ... } } }`, so all other metadata stays intact;
- parsing tolerates legacy/invalid data only inside `boardGameConn.collections` and ignores unknown slugs;
- unit tests verify metadata isolation and that the update does not touch keys outside the namespace.

Clerk setup:

1. Create a new application in [dashboard.clerk.com](https://dashboard.clerk.com), dedicated to BoardGameConn.
2. Copy `Publishable key` into `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `Secret key` into `CLERK_SECRET_KEY`.
3. Add the application domain in Clerk settings (allowed origins / domains), especially in production.
4. Enable **Username** in Clerk Dashboard → **User & Authentication** (the identifier used in the public profile URL).
5. No custom sign-in routes are needed: authentication uses the Clerk modal (`openSignIn`), and the API verifies the `Authorization: Bearer <token>` token with `verifyToken` and `CLERK_SECRET_KEY`.

When Clerk is configured:

- unauthenticated users can browse the catalogue and public events;
- collection / wishlist actions open the sign-in modal;
- profile and collection sync in Clerk; the organiser key stays local for managing events created in the browser;
- `GET /api/events?scope=mine` and managed events use the Clerk identity and/or organiser key.

### Public profile

Every Clerk user with a `username` gets a public page at `https://<your-domain>/profil/<username>` (alias `/@<username>`). The page is a static shell (exported to `out/`), loaded and populated client-side: the data comes from `GET /api/profiles/<username>` (a Pages Function using `@clerk/backend` + `CLERK_SECRET_KEY`), and the shell routes `/profil/[username]` and `@[username]` serve the client shell with a 404 when the username does not exist. The page shows:

- name, photo and `@username` — never email or phone;
- games marked “In collection” and “Wishlist”, read **only** from `unsafeMetadata.boardGameConn.collections`;
- links to catalogue game pages.

From the header, an authenticated user has a button to their own public profile. If they have no username yet, the button opens the Clerk profile to set it. In demo mode (no Clerk) public profiles do not exist.

---

## Cal.com (bookings)

The app creates a Cal.com booking for each event (when `CALCOM_API_KEY` is configured) and cancels it when the event is cancelled.

### Setup

1. In [app.cal.com](https://app.cal.com), go to **Settings → Developer → API keys** and create an API key.
2. Fill in `.env`:

```env
CALCOM_BASE_URL=https://api.cal.com
CALCOM_API_KEY=cal_live_...
# optional
CALCOM_EVENT_TYPE_ID=123456
```

### Behaviour

- The dedicated event type has slug `boardgameconn`, title `BoardGameConn`, durations 15–720 minutes and `attendeeDefined` location. If it does not exist it is created automatically on the first booking; you can set `CALCOM_EVENT_TYPE_ID` manually.
- Other applications’ event types in the account (e.g. astrology) are not modified or used.
- The booking sends: `start` (ISO UTC), `attendee` (organiser or first participant with email), `guests` (other participants with email), the event description, location, `metadata: { app: 'BoardGameConn', eventId }` and the event duration.
- Calendar statuses: `skipped` (no key), `created` (booking succeeded), `failed` (Cal.com error with message), `deleted` (cancelled).
- If the call fails, the event remains available and can be resent from the event page.

---

## Email (Resend)

1. Create an account at [resend.com](https://resend.com), add and verify the sender domain.
2. Generate an API key and fill in:

```env
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=invitations@your-domain.com
RESEND_FROM_NAME=BoardGameConn
```

For testing you can use `RESEND_FROM_EMAIL=onboarding@resend.dev` (it only sends to the Resend account email).

Emails are responsive HTML in the event language (RO or EN), include the evening summary, venue, link to the event, the “Add to your calendar” button, the Cal.com link (when present) and a `.ics` attachment (invitation or cancellation). Cancellation sends a cancellation email with an updated `.ics`.

---

## WhatsApp (free links)

No Twilio, WhatsApp Business API or paid account is needed. The app prepares the invitation or cancellation message locally (in the event language) and a `https://wa.me/<number>?text=<message>` link. On the event page the organiser sees the **Open WhatsApp** button for each participant with a phone number; the message is sent manually from their own WhatsApp account. There is no automatic “sent” status and no API cost.

---

## Events and notifications

- Create from `/evenimente/nou`: title, description, date, start time, duration, time zone, venue, address, games (at least one), participants (name + email and/or phone), organiser, public/private visibility, send immediately or later.
- Invitations use the language selected in the app when created; changing the language later does not rewrite sent invitations.
- The event page shows Cal.com status and per-participant email status (sent / pending / failed / skipped), plus the WhatsApp action for the organiser.
- **Resend** (`POST /api/events/[id]/notify`): sends only emails not already `sent` and retries a failed or skipped Cal.com booking when configured; unavailable when the event is cancelled or immediate sending was disabled.
- **Cancel**: marks the event cancelled, cancels the Cal.com booking and sends cancellation emails.
- **Visibility**: public events appear in `/evenimente`; private ones are accessible only by link. Visitors without organiser rights see masked contact details and cannot resend/cancel.
- **Organiser**: in demo mode the browser keeps the `bgc:organizer-key`; on the first created event the server returns the key and the client stores it. The server keeps only the SHA-256 hash. With Clerk, events can also be tied to the Clerk account.
- **`.ics` file**: downloadable from the event page or directly from `GET /api/events/[id]/ics`.
- **Monitoring**: browser (client) errors can be sent to Sentry (no default PII); there is no server-side monitoring.
- **Rate limiting**: event creation 20 requests / 10 minutes / IP; notification resend 5 requests / 5 minutes / event + IP (in memory, per Pages Functions isolate).

### API

| Method & route | Description |
| --- | --- |
| `GET /api/health` | service status + configured integrations |
| `GET /api/events` | upcoming public events; `?scope=mine` for the organiser’s events |
| `POST /api/events` | creates the event; may return `organizerKey` |
| `GET /api/events/[id]` | detail; organiser sees contacts/statuses, others see the masked version |
| `DELETE /api/events/[id]` | cancels the event and sends cancellation notifications |
| `POST /api/events/[id]/notify` | resends missing/failed notifications |
| `GET /api/events/[id]/ics` | `.ics` file (`text/calendar; charset=utf-8`) |

Client headers: `x-bgc-locale` (`ro` / `en`), `x-organizer-key`, `Authorization: Bearer <Clerk token>`. Errors have the shape `{ error, code, issues?, retryAfter? }`.

---

## Sentry (monitoring, client-side)

- Client: `src/instrumentation-client.ts` + `@sentry/nextjs` client init (only with `NEXT_PUBLIC_SENTRY_DSN`; optional legacy fallback `SENTRY_DSN`; `tracesSampleRate` 1.0 dev / 0.1 prod).
- Global error boundary: `src/app/global-error.tsx`.
- **There is no server-side Sentry setup**: no `src/sentry.server.config.ts`, no `src/instrumentation.ts`, no `withSentryConfig` in `next.config.ts`, and no source-map upload. `NEXT_PUBLIC_SENTRY_DSN` is the relevant public DSN.
- Privacy: `dataCollection` without `userInfo`, `cookies`, `httpHeaders`, `httpBodies` or `urlQueryParams`; `sendDefaultPii` is not used.

---

## RO / EN language

- The header switch changes the language instantly without changing the URL.
- The choice is saved in the `bgc_lang` cookie (read server-side before rendering) and in `localStorage` (`bgc:lang`), so it persists across reloads, navigation and inside the native app.
- Game data has complete Romanian and English content (`src/data/games.ts` + `src/data/seeds/`); some game names are localized (e.g. `Cărți de joc` → `Playing Cards`), and search aliases include both languages (for example `Dixit 2` → `Dixit Quest`).
- Forms, validation messages (client + API), emails, WhatsApp messages, legal pages and `.ics` files use the selected language.
- Default: Romanian.

---

## PWA and installation

- Manifest: `/manifest.webmanifest` (standalone, `start_url: /?source=pwa`, 192/512 icons, maskable, shortcuts).
- Service worker: `/sw.js`, registered **only in production builds** and **only on the web** (not in the Capacitor app). It uses network-first for navigations (with fallback to the cached page / `/offline`), cache-first for static assets, and never caches `/api/` or RSC responses.
- Offline: the `/offline` page and the last visited pages remain available; a banner appears when the browser loses connection.
- **Android / desktop**: the “Install” button triggers the native prompt (`beforeinstallprompt`) or shows instructions.
- **iOS (iPhone/iPad)**: open the site in **Safari** → **Share** → **Add to Home Screen**. The app includes `apple-mobile-web-app-capable`, `apple-touch-icon`, splash screens for all common resolutions (`public/splash`), `viewport-fit=cover`, safe-area padding (notch / home indicator), minimum 16px input fonts (no auto-zoom on iOS) and an install card with iOS-specific instructions.
- In production, the PWA requires **HTTPS** (except `localhost`).

---

## Android (Capacitor)

The native project is already generated in `android/` (applicationId `ro.boardgameconn.app`, branded icons and splash screens).

Build machine requirements: up-to-date **Android Studio** with **Android SDK 37** (`compileSdk` / `targetSdk` 37, `minSdk` 26), **JDK 21** and standard Android environment variables.

```bash
# 1. Prepare the shell + copy config into the Android project
CAPACITOR_SERVER_URL=https://boardgameconn.example.com npm run android:sync

# 2. Open in Android Studio (Run / Generate Signed Bundle)
npm run android:open

# or build debug directly from the command line:
CAPACITOR_SERVER_URL=https://boardgameconn.example.com npm run android:build
# APK: android/app/build/outputs/apk/debug/app-debug.apk
```

- `android:prepare` only regenerates `capacitor/www` and prints the steps; `android:sync` runs preparation + `npx cap sync android`.
- Without `CAPACITOR_SERVER_URL`, the native app shows a bilingual local shell where you enter the server URL (saved in `localStorage` under `bgc:server-url`; reset with `?change=1`).
- With `CAPACITOR_SERVER_URL`, the WebView loads the hosted Next.js app directly. Use HTTPS in production; `http://` is allowed only with `cleartext` automatically enabled in the config for local development.
- On this Linux environment there is no Java/Gradle/Android SDK, so the APK could not be compiled; `cap add android` and `cap sync android` ran successfully, and the native icons/splash screens were generated.

---

## iOS (PWA + Capacitor project)

### Option 1 — PWA on iPhone/iPad (no Mac)

Works immediately after an HTTPS deploy: Safari → Share → Add to Home Screen. You get an icon, splash screen, standalone mode, safe-area support, no input zoom and the offline page.

### Option 2 — native Capacitor app (requires macOS + Xcode)

The Xcode project is generated in `ios/` (iOS 16.0+ target, application id `ro.boardgameconn.app`, branded icons and splash screens, SPM integration via `CapApp-SPM`).

On macOS with Xcode and CocoaPods/SPM:

```bash
# Sync the web shell and native project
CAPACITOR_SERVER_URL=https://boardgameconn.example.com npm run ios:sync

# Open in Xcode (select simulator or device, sign in with your Team)
npm run ios:open

# or simulator build from the terminal:
CAPACITOR_SERVER_URL=https://boardgameconn.example.com npm run ios:build
```

- `IOS_DESTINATION` can override the default destination (`generic/platform=iOS Simulator`), e.g. `IOS_DESTINATION='platform=iOS Simulator,name=iPhone 16'`.
- `scripts/build-ios.mjs` checks the platform: on Linux/Windows it clearly explains that a build needs macOS + Xcode and exits with a non-zero code. On this environment only `npx cap add ios` and `npm run ios:sync` ran successfully, not the Xcode build.
- For a physical device you need signing (Apple Developer Team) and an HTTPS URL reachable on the network (ATS blocks plain HTTP in production).
- As with Android, without `CAPACITOR_SERVER_URL` the local shell with a server URL field loads.

---

## Cloudflare Pages (deploy) and Docker (legacy)

The supported deploy target is **Cloudflare Pages (classic) + Pages Functions + D1** (full details in [Step 9](#step-9--cloudflare-pages--production)):

- static export `out/` (via `npm run build`) + `functions/` (server logic: events API, health, public profile, static shells) + D1 `boardgameconn` (binding `DB`).
- variables and secrets are configured in the Pages dashboard (build and runtime environments); `APP_URL` (a plain variable, not a secret) must be the EXACT domain, with `https://`; `NEXT_PUBLIC_*` values (including `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`) are needed at build time and at runtime — after a change, redeploy the project.
- the D1 database is attached to the Pages project (Settings → Bindings → D1: database `boardgameconn`, binding `DB`; the same binding is declared in `wrangler.toml`); D1 migrations are applied to remote before deploy: `npm run db:migrate:remote`.
- full local preview: `npm run build`, `npm run db:migrate:local`, then `npm run preview` (`wrangler pages dev out`).
- Healthcheck: `GET /api/health`.

> `Dockerfile` and `docker-compose.yml` remain in the repository as legacy artifacts: the Docker deployment is no longer supported and does not work with D1. Do not rely on it.

---

## Tests and verification

```bash
npm run typecheck       # TypeScript
npm run test:unit       # Vitest — 9 files, 83 tests (game logic, collections/Clerk, legal, time zones, ICS, validation, notifications, i18n)
npm run test:playwright # Playwright — static export + wrangler pages dev, isolated local D1, demo mode
```

- Unit tests cover Clerk metadata isolation (`unsafeMetadata.boardGameConn`), the public profile (including hiding private data), the full 406-game catalog, Dixit aliases, English content for all 406 games, RO/EN legal documents, notifications (Cal.com/WhatsApp/email), ICS, validation and i18n.
- E2E tests automatically start `scripts/start-test-server.mjs`: it builds the static export, applies the local D1 migrations into an isolated state (`/tmp/opencode/boardgameconn-e2e-state`, reset on every run), serves `out/` with `wrangler pages dev` (binding `APP_URL` via `--binding`) and disables external integrations through a sanitized environment + `CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV=false` (demo mode). Runs with a single worker.
- Playwright needs Chromium: `npx playwright install chromium` or set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to an existing binary (on this machine: `/home/daniel/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`).
- E2E coverage: catalog + search/filters + full 406-game catalog (including the Dixit family) + persistent collection/wishlist; create event → detail → resend → public/“My events” listing → cancel → private event; RO/EN validation; RO↔EN switch without URL change + cookie; manifest/icons/iOS meta/service worker/offline; mobile viewport iPhone 390×844 without overflow, inputs ≥16px, iOS install card.

---

## Project structure

```text
src/
  app/                 Next.js App Router pages (static export; no API routes)
    jocuri/            catalog + game page
    evenimente/        list, create, detail (static shells, populated client-side)
    colectie/          my collection
    profil/            public profile shell (/profil/[username])
    legal/             bilingual legal pages (/legal/[slug])
    global-error.tsx   Sentry error boundary (client)
  components/
    events/            form, card, detail, explorer
    profile/           public profile owner hint
    games/             card, artwork, collection actions, YouTube facade
    layout/            header, footer, language switcher, demo banner
    providers/         i18n, auth, collections, feature flags, PWA
    pwa/               install card, offline, service worker register
  data/                games.ts, seeds/*.ts (including duel.ts), localize.ts
  i18n/                RO/EN dictionaries + client helpers
  lib/                 D1 (db.ts), auth (Clerk backend), public profile, validation, notifications,
                       Cal.com, Resend, WhatsApp, Sentry/config (client), legal-content, ICS, time zones
  instrumentation-client.ts  Sentry initialization (client only)
functions/             Pages Functions — all server logic (D1, auth, notifications)
  api/events/index.ts  POST/GET /api/events
  api/events/[id]/     detail, notify.ts, ics.ts
  api/health.ts        status + feature flags
  api/profiles/[username].ts  public profile JSON (404 when missing)
  evenimente/[id].ts   static shell for /evenimente/[id]
  profil/[username].ts / @[username].ts   shells for /profil/[username] and /@[username]
migrations/            D1 migrations (0001_init.sql)
wrangler.toml          Pages config + D1 binding (DB → boardgameconn)
out/                   generated static export (npm run build)
public/                manifest, sw.js, icons, iOS splash screens, offline assets
scripts/               Capacitor preparation, iOS build, E2E test server (start-test-server.mjs)
android/               generated Capacitor Android project
ios/                   generated Capacitor iOS project
capacitor/             local shell template + generated www (ignored in git)
tests/unit/            Vitest tests (9 files, 83 tests)
tests/e2e/             Playwright tests
docs/
  ro/                  README.md, PRODUCT-REQUIREMENTS.md, DESIGN-SYSTEM.md,
                       ARCHITECTURE.md, AI-AGENTS.md, legal documents
  en/                  English versions of all documents
.env.example           template for local dev only; Dockerfile / docker-compose.yml (legacy)
```

---

## Required credentials and platforms for production

- **Clerk** (account + new application dedicated to BoardGameConn): `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`; enable **Username** (required for public profiles); add the app domain in allowed origins/domains.
- **Cal.com** (account + API key): `CALCOM_BASE_URL`, `CALCOM_API_KEY`, optional `CALCOM_EVENT_TYPE_ID`; the dedicated `boardgameconn` event type is created automatically or can be configured manually. Do not reuse other applications’ event types.
- **Resend** (account + API key + recommended verified domain): `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, optional `RESEND_FROM_NAME`. For testing: `onboarding@resend.dev`.
- **WhatsApp**: no credentials required; `wa.me` links are free and sent manually.
- **Sentry** (optional but recommended, client-side): `NEXT_PUBLIC_SENTRY_DSN` (public); no server-side setup and no source-map upload.
- **Application hosting (Cloudflare Pages)**: a Pages project with the static `out/` export + Pages Functions `functions/` + D1 `boardgameconn` (binding `DB`, per `wrangler.toml`); variables and secrets in the Pages dashboard (including `APP_URL` with the EXACT domain); remote migrations applied before deploy (`npm run db:migrate:remote`, requires Wrangler authentication); build with Node.js ≥ 22.
- **Optional Android/iOS**: `CAPACITOR_SERVER_URL`, Android SDK/JDK + keystore/Google Play account, or macOS/Xcode + Apple certificate/provisioning and App Store account.

Without these keys the app runs in demo mode and unconfigured channels show `skipped` / “Not configured”.

---

## Documentation and legal

- [`PRODUCT-REQUIREMENTS.md`](PRODUCT-REQUIREMENTS.md) — purpose, features, requirements, acceptance criteria.
- [`DESIGN-SYSTEM.md`](DESIGN-SYSTEM.md) — colours, typography, components, accessibility.
- [`ARCHITECTURE.md`](ARCHITECTURE.md) — structure, flows, DB, integrations, decisions.
- [`AI-AGENTS.md`](AI-AGENTS.md) — instructions for AI agents.
- [`PRIVACY_POLICY.md`](PRIVACY_POLICY.md), [`GDPR.md`](GDPR.md), [`TERMS_AND_CONDITIONS.md`](TERMS_AND_CONDITIONS.md), [`COOKIE_POLICY.md`](COOKIE_POLICY.md) — English source documents (Romanian versions are in [`docs/ro`](../ro/README.md)); the in-app versions are at `/legal/privacy`, `/legal/gdpr`, `/legal/terms`, `/legal/cookies`, linked in the footer.

> **Before production:** complete the operator’s official details and have the legal texts reviewed by a lawyer. The current documents use the project contact and explicitly note what must be completed.

---

## Notes and limitations

- **External integrations**: without keys, Cal.com, email and Sentry show as “Not configured” / `skipped`; the app remains usable. WhatsApp always works through `wa.me` links; messages must be sent manually by the organiser.
- **Cal.com**: bookings use your Cal.com account and may be limited by account availability/permissions; the dedicated `boardgameconn` event type does not affect other event types.
- **Resend**: `onboarding@resend.dev` is for testing; verify your own domain for production.
- **Sentry**: runs client-side only (no server-side setup and no source-map upload); personal data is not collected by default.
- **Native Android/iOS**: projects and scripts are included and synced, but native compilation requires Android SDK/JDK and macOS + Xcode respectively; in this Linux environment only `cap add/sync` and the web/PWA/E2E build were verified.
- **iOS PWA**: web push notifications are not part of the app; game-night invitations go by email and the organiser can use WhatsApp links. Offline mode keeps only already visited pages and `/offline`.
- **Data**: in demo mode the collection lives in the current browser; events live in the Cloudflare D1 database `boardgameconn` (SQLite-compatible, serverless), managed by Cloudflare.
- **D1**: the D1 database is serverless and multi-instance, used from Pages Functions through the async D1 APIs; rate limiting is in-memory, per isolate.
- **Legal**: the texts are templates and not legal advice; complete the operator details and review them before launch.
