# BoardGameConn

[Română](README_ro.md) | **English** | [Main documentation](README.md)

Installable web app (PWA) + native Android and iOS apps (Capacitor) for your board-game collection, game nights and automatically sent invitations.

- **Full RO / EN support**: interface, game rules and content, forms, emails, SMS, `.ics` files, plus an instant language switch without changing the URL.
- **396 games** in the catalog, each with its own page: rules, quick facts, tips, YouTube video and related games. Includes the **Dixit** family, the expanded **UNO**, **Alias**, **Catan**, **Ark Nova**, **Canvas**, **Hanabi**, **Potion Explosion**, **BANG!**, **Cascadia**, **Munchkin**, **Everdell**, **Sushi Go**, **The Crew**, **Sequence** and **Ligretto** families, all **escape-room / detective** products from Dosarul Detectivului and Mystery Case Box, plus **16 Duel / dedicated two-player editions** (7 Wonders Duel, Azul Duel, Splendor Duel, Codenames: Duet, Everdell Duo, Carcassonne: The Castle, Carcassonne für 2, Saboteur: The Duel, Ligretto 2, Exploding Kittens and BANG!).
- **Personal collection + wishlist**, saved in Clerk or locally in demo mode.
- **Public profile** at `/profil/<username>` (and `/@<username>`): anyone can see a Clerk user’s name, photo, collection and wishlist, with no contact details.
- **Events** with participants (email/phone), chosen games, venue, time zone, public or private visibility.
- **Notifications**: Google Calendar event + participant invitations, HTML email with `.ics` attachment (Resend) and SMS (Twilio). Resend and cancel with notification.
- **PWA** with manifest, service worker, offline page, icons and iOS splash screens. Works on Android, iOS (Safari → Add to Home Screen) and desktop.
- **Native Android & iOS** through the Capacitor projects included in `android/` and `ios/`.

---

## Game catalog

The catalog contains **396 games** (287 base/standalone games and 109 expansions marked as such), with complete editorial content and rules in Romanian and English. Every page has a YouTube video (loaded only after click, via `youtube-nocookie.com`) and collection / wishlist buttons.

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

```bash
cp .env.example .env
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

With no keys configured, the app runs in **demo mode**:

- authentication is local (profile saved in `localStorage`, no password);
- collection and wishlist are saved in `localStorage` (`bgc:collections`, `bgc:lang`, `bgc:organizer-key` etc.);
- events are saved in SQLite at `data/boardgameconn.db` (configure with `DATABASE_PATH`);
- Google Calendar, email and SMS show as “Not configured” / `skipped`, and events can still be created, listed, resent and cancelled without external services.

Production build:

```bash
npm run build
npm run start
```

---

## Exact credential setup plan

This guide is for anyone who clones the repository. It explains exactly which accounts and credentials to obtain, where to get them, where to place them in the project, and how to verify the configuration. All external integrations are optional; without any credentials, the app runs in demo mode.

### Where credentials go

| Environment | Exact location | What you do |
| --- | --- | --- |
| Dev / production Node | `.env` file in the repository root | `cp .env.example .env`, then complete `.env` |
| Docker Compose | the same root `.env` file | `docker compose up --build -d`; it is loaded through `env_file: .env` |
| Native Android/iOS | build/sync variable `CAPACITOR_SERVER_URL` | pass it during `cap sync` / build; Android signing keystore or iOS certificate is not stored in `.env` |

Mandatory rules:

- never commit `.env`;
- leave variables empty for integrations you do not use;
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` is public, but `CLERK_SECRET_KEY`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_PRIVATE_KEY`, `RESEND_API_KEY`, and `TWILIO_AUTH_TOKEN` stay server-side only;
- after changing `.env`, restart `npm run dev` or run `npm run build && npm run start`; in Docker run `docker compose up --build -d`.

### Credential matrix

| Integration | What to obtain | Where you get it | Where it goes |
| --- | --- | --- | --- |
| App | final public HTTPS URL | your hosting provider | `APP_URL` in `.env` |
| SQLite database | persistent file path | server, persistent disk, or Docker volume | `DATABASE_PATH` in `.env`; Docker compose uses `/data/boardgameconn.db` |
| Authentication + public profile | Clerk publishable key + secret key + enabled Username | dashboard.clerk.com | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` in `.env` |
| Google Calendar | OAuth client + refresh token, or service account JSON | Google Cloud Console | `GOOGLE_*` in `.env` |
| Email invitations | Resend API key + verified sender address | resend.com | `RESEND_*` in `.env` |
| SMS invitations | Twilio Account SID, Auth Token, sender number | console.twilio.com | `TWILIO_*` in `.env` |
| Native apps | public web server URL | your final deployment | `CAPACITOR_SERVER_URL` during `cap sync` |

### Step 1 — clone and run without credentials

```bash
git clone <repo-url>
cd BoardGameConn
cp .env.example .env
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No credentials are required. If you only need the local catalog / collection / events experience, you can stop here.

### Step 2 — set the public URL

In `.env`:

```env
APP_URL=https://boardgameconn.example.com
```

- Use the final domain, with `https://` and no trailing slash.
- For local testing you can keep `http://localhost:3000`.
- This URL is used in email links, `.ics` files, and published pages.

### Step 3 — Clerk (authentication + public profile)

1. Create an account/application in [dashboard.clerk.com](https://dashboard.clerk.com), or reuse the Crystalica application if you want the same account.
2. Copy:
   - `Publishable key` into `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `Secret key` into `CLERK_SECRET_KEY`
3. In the Clerk Dashboard, under **User & Authentication**, enable **Username**.
4. Add your application domain to Clerk’s allowed origins/domains, especially in production.
5. For each user who needs a public profile, set a username in their Clerk profile.

Where to place:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_...
CLERK_SECRET_KEY=sk_...
```

Verification:

- the demo banner disappears;
- `GET /api/health` shows `"clerk": true`;
- `/profil/<username>` opens for users who have set a username.

### Step 4 — Google Calendar

Choose exactly one option.

#### Option A — OAuth2 for a personal Gmail account

1. In [Google Cloud Console](https://console.cloud.google.com/), select or create a project.
2. Enable the **Google Calendar API**.
3. Configure the **OAuth consent screen** and add the scope `https://www.googleapis.com/auth/calendar.events`.
4. Create an **OAuth Client ID** of type **Web application**; add `https://developers.google.com/oauthplayground` as a redirect for the playground flow.
5. Open [OAuth 2.0 Playground](https://developers.google.com/oauthplayground), enable “Use your own OAuth credentials”, enter the Client ID/Secret, authorize the scope, and exchange tokens.
6. Copy the **Refresh token**.

Where to place:

```env
GOOGLE_CALENDAR_ID=primary
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
GOOGLE_REFRESH_TOKEN=...
```

Note: in Testing mode, Google may expire the refresh token after 7 days. Publish the OAuth app or use Option B for production.

#### Option B — service account for Google Workspace / domain

1. In Google Cloud Console, enable the **Google Calendar API**.
2. Create a **Service Account** and then create a **JSON key**.
3. From the downloaded JSON:
   - `client_email` → `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - `private_key` → `GOOGLE_PRIVATE_KEY` (single line, with `\n` escapes)
4. Share the target calendar with the service account email with **Make changes to events** permission.
5. Set `GOOGLE_CALENDAR_ID` to the calendar ID; for impersonation, also set `GOOGLE_IMPERSONATE_EMAIL`.

Where to place:

```env
GOOGLE_CALENDAR_ID=calendar-id@group.calendar.google.com
GOOGLE_SERVICE_ACCOUNT_EMAIL=...
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
GOOGLE_IMPERSONATE_EMAIL=...
```

Verification: create an event with email participants; the calendar status should become `sent`.

### Step 5 — Resend (direct email)

1. Create an account at [resend.com](https://resend.com).
2. Add your sender domain and verify DNS (TXT/SPF/DKIM/DMARC according to Resend’s panel).
3. Generate an API key.
4. Choose a verified sender address, for example `invitations@your-domain.com`.

Where to place:

```env
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=invitations@your-domain.com
RESEND_FROM_NAME=BoardGameConn
```

Verification: create an event with an email participant; the email status should become `sent`.

### Step 6 — Twilio (SMS)

1. In [console.twilio.com](https://console.twilio.com/), note the **Account SID** and **Auth Token**.
2. Buy or verify an SMS-capable sender number in E.164 format.
3. On trial accounts, recipient phone numbers must be verified in Twilio before receiving SMS.

Where to place:

```env
TWILIO_ACCOUNT_SID=AC...
TWILIO_AUTH_TOKEN=...
TWILIO_FROM_NUMBER=+40...
```

Verification: create an event with a phone-number participant; the SMS status should become `sent`.

### Step 7 — final verification

Run the production build:

```bash
npm run build
npm run start
```

Then check externally:

```bash
curl https://boardgameconn.example.com/api/health
```

Expected JSON:

```json
{
  "ok": true,
  "service": "boardgameconn",
  "features": {
    "clerk": true,
    "googleCalendar": true,
    "email": true,
    "sms": true
  },
  "appUrl": "https://boardgameconn.example.com"
}
```

Then test the full path once:

1. open `/evenimente/nou`;
2. create a public or private event;
3. check calendar/email/SMS statuses on the event page;
4. open `/api/events/<id>/ics` and verify the `.ics` file;
5. if Clerk is configured, open `/profil/<username>`.

### Step 8 — Docker / production

```bash
cp .env.example .env
# fill in the needed credentials in .env
docker compose up --build -d
```

- `APP_PORT` exposes the public port (default 3000); the container listens internally on 3000.
- SQLite is persisted in the `bgc-data` volume at `/data/boardgameconn.db`.
- Set `APP_URL` to the final public address.
- The health check uses `GET /api/health`.

### Step 9 — Android / iOS

- Deploy the web app first and note the public URL.
- During native `cap sync` / build, pass `CAPACITOR_SERVER_URL=https://boardgameconn.example.com`.
- Android: use Android Studio plus a debug/release keystore; release signing and Google Play are managed in Android Studio / Play Console, not in `.env`.
- iOS: use macOS + Xcode; Apple certificate, provisioning, and team settings are managed in Xcode / Apple Developer, not in `.env`.
- Without `CAPACITOR_SERVER_URL`, the native app shows the local shell where the server URL can be entered.

### Security

- Keep `.env` on the server or in a protected secret manager / environment variables; never commit it.
- Rotate any credential that has been exposed.
- Use only the credentials you need; if you do not use Twilio, leave `TWILIO_*` empty.
- For Google Calendar, prefer a service account with minimal permissions in production.
- For Resend, restrict the sender to your verified domain.
- For Twilio, use a dedicated sender number and verify recipient numbers on trial.

## Environment variables

All variables are documented in [`.env.example`](.env.example). Every integration is optional.

| Group | Variables | Effect when missing |
| --- | --- | --- |
| App | `APP_URL`, `DATABASE_PATH`, `PORT`, `HOSTNAME` | `APP_URL` is derived from the request; default DB `./data/boardgameconn.db` |
| Clerk | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`; Username enabled in Clerk for the public profile | demo mode (local profile + collection in the browser, no public profile) |
| Google Calendar | `GOOGLE_CALENDAR_ID` + (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`) **or** (`GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`, optional `GOOGLE_IMPERSONATE_EMAIL`) | calendar `skipped` |
| Email | `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, optional `RESEND_FROM_NAME` | email `skipped` |
| SMS | `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM_NUMBER` | SMS `skipped` |
| Capacitor | `CAPACITOR_SERVER_URL` (during `cap sync` / native build) | local shell where you enter the server URL |

`/api/health` returns the integration status:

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

## Clerk and Crystalica compatibility

BoardGameConn uses Clerk in the same way as the Crystalica project (publishable/secret keys, `unsafeMetadata` for the collection, `roRO` / `enUS` localizations, `neobrutalism` theme).

**You can reuse the same Clerk keys as Crystalica without affecting Crystalica.** Data is isolated as follows:

- BoardGameConn saves its collection **exclusively** under `unsafeMetadata.boardGameConn.collections` (object `{ "<slug>": "p" | "w" }`);
- the top-level `unsafeMetadata.collections` and `unsafeMetadata.followed` keys used by Crystalica are **never read, modified or deleted** by BoardGameConn;
- updates use `user.updateMetadata` (deep merge), sending only `{ unsafeMetadata: { boardGameConn: { collections: ... } } }`, so every other key in `unsafeMetadata` stays intact;
- collection deletions send `null` only inside its own namespace;
- parsing tolerates old/invalid data only inside `boardGameConn.collections` and ignores unknown slugs;
- unit tests explicitly verify that the update sent to Clerk does not contain the `collections` or `followed` key.

> Recommendation: if you use both apps at the same time with the same Clerk account, reload the Crystalica page before editing your portfolio there — Crystalica saves its metadata through a `user.update` using the whole `unsafeMetadata` object held in page memory. BoardGameConn does not lose Crystalica data during its own updates. For complete isolation between apps, you can create a second Clerk application with different keys; both options work.

Clerk setup:

1. Create an application in [dashboard.clerk.com](https://dashboard.clerk.com) (or reuse Crystalica's).
2. Copy the `Publishable key` into `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and the `Secret key` into `CLERK_SECRET_KEY`.
3. Add the app domain in Clerk settings (allowed origins / domains), especially in production.
4. Enable **Username** in Clerk Dashboard → **User & Authentication** (the identifier used in the public profile URL).
5. No custom sign-in routes are needed: authentication uses the Clerk modal (`openSignIn`), and the API verifies the `Authorization: Bearer <token>` token with `verifyToken` and `CLERK_SECRET_KEY`.

When Clerk is configured:

- unauthenticated users can browse the catalog and public events;
- collection / wishlist actions open the sign-in modal;
- profile and collection sync to Clerk; the organizer key stays local for managing events created in the browser;
- `GET /api/events?scope=mine` and organizer-managed events use the Clerk identity and/or the organizer key.

### Public profile

Every Clerk user with a `username` gets a public page at `https://<your-domain>/profil/<username>` (alias `/@<username>`). The page is server-rendered from the Clerk Backend API using `CLERK_SECRET_KEY` and shows:

- name, photo and `@username` — never email or phone;
- games marked “In collection” and “Wishlist”, read **only** from `unsafeMetadata.boardGameConn.collections`;
- links to the catalog game pages.

In the header, signed-in users get a button to their own public profile. If they have no username yet, the button opens the Clerk profile to set one. In demo mode (no Clerk), public profiles do not exist.

---

## Google Calendar

The app creates the event in Google Calendar and sends invitations to participants by email (`sendUpdates=all`). Two methods are supported.

### Option A — OAuth2 (personal Gmail account)

1. In [Google Cloud Console](https://console.cloud.google.com/), create a project and enable the **Google Calendar API**.
2. Configure the **OAuth consent screen** (External or Internal) and add the scope `https://www.googleapis.com/auth/calendar.events`.
3. Create a **Web application** **OAuth Client ID**. To obtain a refresh token, you can add the redirect URI `https://developers.google.com/oauthplayground`.
4. Open [OAuth 2.0 Playground](https://developers.google.com/oauthplayground), tick “Use your own OAuth credentials” in Settings, enter the Client ID/Secret, authorize the scope `https://www.googleapis.com/auth/calendar.events` and exchange it for tokens.
5. Fill in `.env`:

```env
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
GOOGLE_REFRESH_TOKEN=...
GOOGLE_CALENDAR_ID=primary
```

> In “Testing” mode, Google may expire the refresh token after 7 days. Publish the app or use the service-account option for stability.

### Option B — service account (Google Workspace / domain)

1. Enable the Google Calendar API and create a **Service Account** with a JSON key.
2. Copy `client_email` into `GOOGLE_SERVICE_ACCOUNT_EMAIL` and `private_key` into `GOOGLE_PRIVATE_KEY` (keep `\n` escapes on a single line in `.env`).
3. Share the target calendar with the service account email with “Make changes to events” permission, and set `GOOGLE_CALENDAR_ID` to the calendar ID (or `primary` when using impersonation).
4. To send on behalf of a user in the domain, enable domain-wide delegation and set `GOOGLE_IMPERSONATE_EMAIL`.

Behaviour:

- the event is created with title, description, venue, date/time and participants with an email; Google Calendar invitations go directly to them;
- if the Google call fails, the event still exists with `calendarStatus = "failed"` and can be resent from the event page;
- if Google succeeds but Resend is not configured or fails, the email is marked `sent` with provider `google-calendar` (Google sends its own email invitations to participants);
- without Google and Resend, notifications stay `skipped` / “Not configured”.

---

## Email (Resend)

1. Create an account at [resend.com](https://resend.com), add and verify the sender domain.
2. Generate an API key and fill in:

```env
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=invitations@your-domain.com
RESEND_FROM_NAME=BoardGameConn
```

Emails are responsive HTML, in the event language (RO or EN), and include the evening summary, venue, event link and an `.ics` attachment (invitation or cancellation). Cancellation sends a cancellation email with an updated `.ics`.

---

## SMS (Twilio)

1. In a [Twilio](https://www.twilio.com/) account, buy or verify an E.164 sender number.
2. Fill in:

```env
TWILIO_ACCOUNT_SID=AC...
TWILIO_AUTH_TOKEN=...
TWILIO_FROM_NUMBER=+40...
```

Participant numbers are normalized (e.g. `0712 345 678` → `+40712345678`). Messages are in the event language and proactively truncated at 320 characters. Twilio trial accounts can only send to verified numbers.

---

## Events and notifications

- Create from `/evenimente/nou`: title, description, date, start time, duration, time zone, venue, address, games (at least one), participants (name + email and/or phone), organizer, public/private visibility, immediate or delayed sending.
- Invitations use the app language selected at creation time; changing the language later does not rewrite already sent invitations.
- The event page shows status per channel (calendar, email, SMS) and per participant (sent / pending / failed / skipped).
- **Resend** (`POST /api/events/[id]/notify`): sends only channels not already `sent` and retries a failed calendar entry; unavailable when the event is cancelled or immediate sending was disabled.
- **Cancel**: marks the event cancelled, deletes the Google Calendar event (`sendUpdates=all`) and sends cancellation notifications by email/SMS.
- **Visibility**: public events appear in `/evenimente`; private ones are accessible only via their link. Visitors without organizer rights see masked contact details and cannot resend/cancel.
- **Organizer**: in demo mode the browser stores the `bgc:organizer-key`; on the first created event the server returns the key and the client saves it. The server stores only its SHA-256 hash. With Clerk, events can also be linked to the Clerk account.
- **`.ics` file**: downloadable from the event page or directly from `GET /api/events/[id]/ics`.
- **Rate limiting**: event creation 20 requests / 10 minutes / IP; notification resend 5 requests / 5 minutes / event + IP.

### API

| Method & route | Description |
| --- | --- |
| `GET /api/health` | service status + configured integrations |
| `GET /api/events` | upcoming public events; `?scope=mine` for the organizer's events |
| `POST /api/events` | creates the event; may return `organizerKey` |
| `GET /api/events/[id]` | detail; organizer sees contacts/statuses, others see the masked version |
| `DELETE /api/events/[id]` | cancels the event and sends cancellation notifications |
| `POST /api/events/[id]/notify` | resends missing/failed notifications |
| `GET /api/events/[id]/ics` | `.ics` file (`text/calendar; charset=utf-8`) |

Client headers: `x-bgc-locale` (`ro` / `en`), `x-organizer-key`, `Authorization: Bearer <Clerk token>`. Errors have the shape `{ error, code, issues?, retryAfter? }`.

---

## RO / EN language

- The header switch changes the language instantly without changing the URL.
- The choice is saved in the `bgc_lang` cookie (read server-side before rendering) and in `localStorage` (`bgc:lang`), so it persists across reloads, navigation and inside the native app.
- Game data has complete Romanian and English content (`src/data/games.ts`, `src/data/seeds/` + `src/data/content-en.ts`); some game names are localized (e.g. `Cărți de joc` → `Playing Cards`), and search aliases include both languages (for example `Dixit 2` → `Dixit Quest`).
- Forms, validation messages (client + API), emails, SMS and `.ics` files use the selected language.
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

## Docker

```bash
cp .env.example .env
# optionally fill in Clerk / Google / Resend / Twilio keys in .env
docker compose up --build -d
```

- The app listens on [http://localhost:3000](http://localhost:3000) (change the public port with `APP_PORT` in `.env`).
- The SQLite database is persisted in the `bgc-data` volume at `/data/boardgameconn.db`.
- The image uses the Next.js `output: standalone` build and runs as an unprivileged user (`nextjs`).
- Set `APP_URL` to the public address (e.g. `https://boardgameconn.example.com`) so links in emails/ICS are correct. Behind a reverse proxy (Caddy/Nginx/Traefik), ensure HTTPS for PWA, Clerk and installation.
- Healthcheck: `GET /api/health`.

---

## Tests and verification

```bash
npm run typecheck   # TypeScript
npm run test        # Vitest — game logic, collections/Clerk, time zones, ICS, validation, notifications, i18n
npm run test:e2e    # Playwright — production build + isolated server on 127.0.0.1:3123
```

- Unit tests also cover Clerk metadata isolation from Crystalica (`unsafeMetadata.boardGameConn`), the public profile (including hiding private data), the full 396-game catalog, Dixit aliases and English content for all 396 games.
- E2E tests automatically start `scripts/start-test-server.mjs`, which uses a separate SQLite database in `/tmp/opencode` and disables all external integrations (demo mode). They run with a single worker.
- Playwright needs Chromium: `npx playwright install chromium` or set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to an existing binary.
- E2E coverage: catalog + search/filters + complete 396-game catalog (including the Dixit family) + persistent collection/wishlist; create event → detail → resend → public listing/“My events” → cancel → private event; RO/EN validation; RO↔EN switching without URL change + cookie; manifest/icons/iOS meta/service worker/offline; iPhone 390×844 mobile viewport with no overflow, inputs ≥16px, iOS install card.

---

## Project structure

```text
src/
  app/                 Next.js App Router pages + API routes
    api/events/        events, notify, ics, health
    jocuri/            catalog + game page
    evenimente/        list, create, detail
    colectie/          my collection
    profil/            Clerk public profile (/profil/[username])
  components/
    events/            form, card, detail, explorer
    profile/           public profile owner hint
    games/             card, artwork, collection actions, YouTube facade
    layout/            header, footer, language switch, demo banner
    providers/         i18n, auth, collections, feature flags, PWA
    pwa/               install card, offline, service worker register
  data/                games.ts (RO base), seeds/ (extended catalog, including dixit.ts),
                       content-en.ts (EN), localize.ts
  i18n/                RO/EN dictionaries + server/client helpers
  lib/                 DB, auth, public profile, validation, notifications, Google/Resend/Twilio, ICS, time zones
public/                manifest, sw.js, icons, iOS splash screens, offline assets
scripts/               Capacitor preparation, iOS build, E2E test server
android/               generated Capacitor Android project
ios/                   generated Capacitor iOS project
capacitor/             local shell template + generated www (ignored in git)
tests/unit/            Vitest tests
tests/e2e/             Playwright tests
Dockerfile, docker-compose.yml, .env.example
```

---

## Required credentials and platforms for production

- **Clerk** (account + application): `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`; enable **Username** (required for public profiles); add the app domain in allowed origins/domains. Crystalica keys can be reused.
- **Google Cloud** (project + billing if needed): enable **Google Calendar API**; create either an OAuth Client (Web application) + refresh token (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`) or a Service Account with a JSON key (`GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`, optional `GOOGLE_IMPERSONATE_EMAIL`) and share the calendar with edit permission; set `GOOGLE_CALENDAR_ID`. Scope: `https://www.googleapis.com/auth/calendar.events`.
- **Resend** (account + verified domain): `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, optional `RESEND_FROM_NAME`.
- **Twilio** (account + E.164 SMS number): `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM_NUMBER`; on trial, recipient numbers must be verified.
- **App hosting**: public HTTPS URL in `APP_URL`, persistent disk/volume for `DATABASE_PATH` SQLite and backups, Node.js ≥ 22 (or Docker/Compose).
- **Optional Android/iOS**: `CAPACITOR_SERVER_URL`, Android SDK/JDK + keystore/Google Play account, or macOS/Xcode + Apple certificate/provisioning and App Store account.

Without these keys the app runs in demo mode and unconfigured channels show `skipped`.

---

## Notes and limitations

- **Clerk / Crystalica**: metadata isolation is covered by tests; however, if both apps are open at the same time in the same browser with the same Clerk account, a save made by Crystalica starting from a stale `user.unsafeMetadata` may temporarily delete the `boardGameConn` key (not the other way around). Reload the Crystalica page before using it or use a separate Clerk application for complete isolation.
- **External integrations**: without keys, all channels are marked “Not configured” / `skipped`; the app remains usable. Google, Resend and Twilio require their own accounts and configuration; their costs and limits apply.
- **Native Android/iOS**: projects and scripts are included and synced, but native builds require Android SDK/JDK and macOS + Xcode respectively; in this Linux environment only `cap add/sync` and the web/PWA/E2E build were verified.
- **iOS PWA**: web push notifications are not part of the app; game-night notifications are sent by email/calendar/SMS to participants. Offline mode keeps only already visited pages and `/offline`.
- **Data**: in demo mode the collection lives in the current browser; events live in SQLite — back up the DB file / Docker volume.
