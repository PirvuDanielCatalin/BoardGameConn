# BoardGameConn

**Română** | [English](../en/README.md) | [Documentație principală](../../README.md)

Aplicație web instalabilă (PWA) + aplicații native Android și iOS (Capacitor) pentru colecția ta de jocuri de societate, serile de joc și invitațiile pentru participanți.

- **RO / EN** integral: interfață, reguli și conținutul jocurilor, formulare, emailuri, mesaje WhatsApp, fișiere `.ics`, plus comutare instant fără schimbarea URL-ului.
- **406 de jocuri** din catalog, fiecare cu pagină proprie: reguli, date rapide, sfaturi, videoclip YouTube și jocuri similare. Include familia **Dixit**, familiile extinse **UNO**, **Alias**, **Catan**, **Istanbul** (cu Mocha & Baksheesh, Letters & Seals și Caravan Leader), **Ark Nova**, **Canvas**, **Hanabi**, **Potion Explosion**, **BANG!**, **Cascadia**, **Munchkin**, **Everdell**, **Sushi Go**, **The Crew**, **Sequence**, **Ligretto**, edițiile **Carcassonne Big Box** și **Catan Big Box**, plus **Ti-e scris în frunte**, **Jumanji**, **Monopoly Builder**, toate produsele **escape room / detectiv** Dosarul Detectivului și Mystery Case Box și **16 versiuni Duel / dedicate pentru 2 jucători** (7 Wonders Duel, Azul Duel, Splendor Duel, Codenames: Duet, Everdell Duo, Carcassonne: The Castle, Carcassonne für 2, Saboteur: The Duel, Ligretto 2, Exploding Kittens și BANG!).
- **Colecție personală + wishlist**, cu salvare în Clerk sau local în modul demo.
- **Profil public** la `/profil/<username>` (și `/@<username>`): oricine poate vedea numele, fotografia, colecția și lista de dorințe ale unui utilizator Clerk, fără date de contact.
- **Evenimente** cu participanți (email/telefon), jocuri alese, loc, fus orar, vizibilitate publică sau privată.
- **Notificări**: programare Cal.com + invitații pentru participanți prin email HTML cu atașament `.ics` (Resend) și linkuri WhatsApp gratuite (`wa.me`, trimise manual de organizator). Retrimitere și anulare cu notificare. Monitorizare erori cu Sentry.
- **Documentație și legal**: documentele din acest director (`PRODUCT-REQUIREMENTS.md`, `DESIGN-SYSTEM.md`, `ARCHITECTURE.md`, `AI-AGENTS.md`, `PRIVACY_POLICY.md`, `GDPR.md`, `TERMS_AND_CONDITIONS.md`, `COOKIE_POLICY.md`) și versiunile lor în engleză din [`docs/en`](../en/README.md), plus paginile bilingve `/legal/privacy`, `/legal/gdpr`, `/legal/terms`, `/legal/cookies` (legate în footer).
- **PWA** cu manifest, service worker, pagină offline, iconițe și splash screens iOS. Funcționează pe Android, iOS (Safari → Adaugă la ecranul principal) și desktop.
- **Android & iOS nativ** prin proiectele Capacitor incluse în `android/` și `ios/`.

---

## Catalogul de jocuri

Catalogul conține **406 de jocuri** (291 de jocuri de bază/autonome și 115 extensii marcate ca atare), cu reguli și conținut editorial complet în română și engleză. Fiecare pagină are un clip YouTube (încărcat doar după click, prin `youtube-nocookie.com`) și butoane pentru colecție / wishlist.

Familia **Dixit** este completă: **Dixit** și **Dixit Odyssey** ca jocuri de bază, plus toate cele nouă extensii oficiale — **Quest** (fosta Dixit 2), **Journey** (fosta Dixit 3), **Origins** (fosta Dixit 4), **Daydreams** (fosta Dixit 5), **Memories** (fosta Dixit 6), **Revelations** (fosta Dixit 7), **Harmonies** (fosta Dixit 8), **Anniversary** (fosta Dixit 9) și **Mirrors** (fosta Dixit 10). Fiecare extensie are 84 de cărți și necesită orice joc de bază Dixit.

### Catalogul inițial — jocuri de bază (37)

| Slug | Joc | Notă |
| --- | --- | --- |
| `uno` | UNO |  |
| `carcasone` | Carcassonne | Slug păstrat `carcasone`; numele afișat corectat (Carcassonne) |
| `azul` | Azul |  |
| `activity` | Activity |  |
| `wingspan` | Wingspan |  |
| `finspan` | Finspan |  |
| `wirmspan` | Wyrmspan | Nume afișat corectat (Wyrmspan) |
| `carti-de-joc` | Cărți de joc | Pachet de 52 de cărți + reguli de Șeptică |
| `ticket-to-ride` | Ticket to Ride |  |
| `hitster` | Hitster |  |
| `shit-happends` | Shit Happens | Nume afișat corectat (Shit Happens) |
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
| `dixit` | Dixit | Joc de bază (2008); compatibil cu orice extensie Dixit |
| `dixit-odyssey` | Dixit Odyssey | Joc de bază standalone (2011), 3–12 jucători; compatibil cu toate extensiile Dixit |

### Catalogul inițial — extensii (44)

| Slug | Joc | Notă |
| --- | --- | --- |
| `uno-reverse` | UNO Reverse | Extensie oficială; necesită UNO |
| `saboteur-2` | Saboteur 2 | Extensie; necesită Saboteur |
| `wingspan-european` | Wingspan: European Expansion | Extensie; necesită Wingspan |
| `wingspan-oceania` | Wingspan: Oceania Expansion | Extensie; necesită Wingspan |
| `wingspan-asia` | Wingspan: Asia | Standalone sau combinabil cu Wingspan |
| `wingspan-americas` | Wingspan: Americas Expansion | Extensie; necesită Wingspan |
| `splendor-cities` | Cities of Splendor | Extensie; necesită Splendor |
| `splendor-silk-road` | Splendor: The Silk Road | Extensie; necesită Splendor |
| `splendor-sun-never-sets` | Splendor: The Sun Never Sets | Extensie; necesită Splendor |
| `exploding-kittens-imploding` | Exploding Kittens: Imploding Kittens | Extensie; necesită Exploding Kittens |
| `exploding-kittens-streaking` | Exploding Kittens: Streaking Kittens | Extensie; necesită Exploding Kittens |
| `exploding-kittens-barking` | Exploding Kittens: Barking Kittens | Extensie; necesită Exploding Kittens |
| `7-wonders-leaders` | 7 Wonders: Leaders | Extensie; necesită 7 Wonders |
| `7-wonders-cities` | 7 Wonders: Cities | Extensie; necesită 7 Wonders |
| `7-wonders-armada` | 7 Wonders: Armada | Extensie; necesită 7 Wonders |
| `7-wonders-edifice` | 7 Wonders: Edifice | Extensie; necesită 7 Wonders |
| `pandemic-on-the-brink` | Pandemic: On the Brink | Extensie; necesită Pandemic |
| `pandemic-in-the-lab` | Pandemic: In the Lab | Extensie; necesită Pandemic |
| `pandemic-state-of-emergency` | Pandemic: State of Emergency | Extensie; necesită Pandemic |
| `unstable-unicorns-dragons` | Unstable Unicorns: Dragons | Extensie; necesită Unstable Unicorns |
| `unstable-unicorns-rainbow-apocalypse` | Unstable Unicorns: Rainbow Apocalypse | Extensie; necesită Unstable Unicorns |
| `unstable-unicorns-legends` | Unstable Unicorns: Unicorns of Legend | Extensie; necesită Unstable Unicorns |
| `unstable-unicorns-adventures` | Unstable Unicorns: Adventures | Extensie; necesită Unstable Unicorns |
| `unstable-unicorns-nightmares` | Unstable Unicorns: Nightmares | Extensie; necesită Unstable Unicorns |
| `unstable-unicorns-christmas` | Unstable Unicorns: Christmas Special | Extensie; necesită Unstable Unicorns |
| `carcassonne-inns-cathedrals` | Carcassonne: Cârciumi și Catedrale | Extensie; necesită Carcassonne |
| `carcassonne-traders-builders` | Carcassonne: Comercianți și Constructori | Extensie; necesită Carcassonne |
| `carcassonne-dragon-fairy` | Carcassonne: Dragonul și Zâna | Extensie; necesită Carcassonne |
| `carcassonne-towers-thieves` | Carcassonne: Turnuri și Hoți | Extensie; necesită Carcassonne |
| `carcassonne-messengers-mayors` | Carcassonne: Mesageri și Primari | Extensie; necesită Carcassonne |
| `carcassonne-jousts-crests` | Carcassonne: Turniruri și Steme | Extensie; necesită Carcassonne |
| `carcassonne-siege-defense` | Carcassonne: Asediu și Apărare | Extensie; necesită Carcassonne |
| `carcassonne-castles-bridges` | Carcassonne: Castele și Poduri | Extensie; necesită Carcassonne |
| `carcassonne-sheep-shepherds` | Carcassonne: Oi și Păstori | Extensie; necesită Carcassonne |
| `carcassonne-circus-artists` | Carcassonne: Circ și Artiști | Extensie; necesită Carcassonne |
| `dixit-quest` | Dixit Quest | Extensie (fosta Dixit 2); necesită un joc de bază Dixit; 84 de cărți |
| `dixit-journey` | Dixit Journey | Extensie (fosta Dixit 3); necesită un joc de bază Dixit; 84 de cărți |
| `dixit-origins` | Dixit Origins | Extensie (fosta Dixit 4); necesită un joc de bază Dixit; 84 de cărți |
| `dixit-daydreams` | Dixit Daydreams | Extensie (fosta Dixit 5); necesită un joc de bază Dixit; 84 de cărți |
| `dixit-memories` | Dixit Memories | Extensie (fosta Dixit 6); necesită un joc de bază Dixit; 84 de cărți |
| `dixit-revelations` | Dixit Revelations | Extensie (fosta Dixit 7); necesită un joc de bază Dixit; 84 de cărți |
| `dixit-harmonies` | Dixit Harmonies | Extensie (fosta Dixit 8); necesită un joc de bază Dixit; 84 de cărți |
| `dixit-anniversary` | Dixit Anniversary | Extensie (fosta Dixit 9); necesită un joc de bază Dixit; 84 de cărți |
| `dixit-mirrors` | Dixit Mirrors | Extensie (fosta Dixit 10); necesită un joc de bază Dixit; 84 de cărți |

### Familii extinse (299 de jocuri adăugate)

Jocurile de mai jos completează colecția cu toate edițiile, extensiile și variantele cerute, precum și cu produsele escape room / detectiv de pe site-urile Dosarul Detectivului și Mystery Case Box.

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
- **Escape & detectiv (22):** TOXIC – personalizat de tine, Insula Iubirilor Criminale + Set investigație, Cazuri Paranormale – Spiritele Doftanei, Crima Virală + Set de Investigație, Dosarul Detectivului Junior, Starter pack: 3 cazuri de crimă, Ultima Petrecere, Tragedia de pe Litoral, Mesagerul lui Aegir, Enigma Ecaterinei, Furt Calificat, Cursa mortală, 30 Mini Cazuri de Crimă, Crima de la Circul Radovan, Crima de la Orfelinatul Stavrache, Crima de la Ospiciul Obregia, Crima din Balta Vrăjitoarelor, Crima din Hotelul Cișmigiu, Crima din Lacul Roșu, Crima din Pădurea Hoia-Baciu, Operațiunea Racoviță: Seiful Polar, Ultimul Jurnal de Expediție

### Versiuni Duel / dedicate pentru 2 jucători (16 adăugate)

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

## Pornire rapidă (mod demo)

Cerințe: **Node.js ≥ 22** (recomandat 24) și npm.

Comenzile de mai jos se rulează din rădăcina repository-ului (din acest director: `cd ../..`).

```bash
cp .env.example .env
npm install
npm run dev
```

Deschide [http://localhost:3000](http://localhost:3000).

Fără nicio cheie configurată aplicația rulează în **mod demo**:

- autentificarea este locală (profil salvat în `localStorage`, fără parolă);
- colecția și wishlist-ul se salvează în `localStorage` (`bgc:collections`, `bgc:lang`, `bgc:organizer-key` etc.);
- evenimentele se salvează în baza **Cloudflare D1** `boardgameconn` (SQLite-compatibilă, binding `DB` declarat în `wrangler.toml`); în dezvoltare locală, starea D1 rulează prin `wrangler pages dev`;
- Cal.com, emailul și Sentry apar ca „Neconfigurat” / `skipped`, iar linkurile WhatsApp (`wa.me`) sunt mereu disponibile pentru organizator, fără chei API;
- evenimentul poate fi creat, listat, retrimis și anulat fără servicii externe.

Build de producție și previzualizare locală (export static + Pages Functions + D1 local):

```bash
npm run build            # export static în out/
npm run db:migrate:local # aplica migrările D1 locale (wrangler)
npm run preview          # servește out/ cu wrangler pages dev
```

---

## Plan exact pentru credentiale

Acest ghid este pentru oricine descarcă repository-ul: arată exact ce conturi și chei trebuie obținute, de unde le obții, unde le pui în proiect și cum verifici că au funcționat. Toate integrările externe sunt opționale; fără nicio cheie, aplicația rulează în mod demo. WhatsApp nu are nevoie de nicio cheie (folosește linkuri `wa.me`).

### Unde se așază credentialele

| Mediu | Locația exactă | Ce faci |
| --- | --- | --- |
| Dezvoltare locală / build | fișierul `.env` din rădăcina repository-ului | `cp .env.example .env`, apoi completezi `.env`; este citit de `npm run dev` și de `npm run build` (export static) |
| Cloudflare Pages (producție) | variabile și secrete din dashboard-ul Pages (Settings → Environment variables, medii build și runtime) | adaugi variabilele de build și de runtime (vezi Pasul 9); fișierul `.env` nu este citit de Pages; baza D1 (binding `DB`) se atașează proiectului în dashboard / `wrangler.toml` |
| Native Android/iOS | variabila de build/sync `CAPACITOR_SERVER_URL` | o pasezi la `cap sync` / build; cheia de semnare Android sau certificatul iOS nu stau în `.env` |

Reguli obligatorii:

- nu commiti niciodată `.env`;
- lasă variabilele goale pentru integrările pe care nu le folosești;
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` și `NEXT_PUBLIC_SENTRY_DSN` sunt publice (ajung în browser și sunt inline-ate la build pentru exportul static), dar `CLERK_SECRET_KEY`, `CALCOM_API_KEY` și `RESEND_API_KEY` rămân exclusiv secrete, citite la runtime de Pages Functions (`env`);
- nu pune niciodată cheile reale în `.env.example`, README, capturi de ecran sau în chat;
- după modificarea `.env`, repornește `npm run dev` sau rulează `npm run build`; pentru previzualizarea locală rulează `npm run db:migrate:local && npm run preview`; pentru producție, actualizează variabilele/secretele din dashboard-ul Pages și redescheie deployment-ul.

### Matricea de credentiale

| Integrare | Ce obții | De unde obții | Unde pui |
| --- | --- | --- | --- |
| Aplicație | URL-ul public HTTPS final | provider-ul de hosting | `APP_URL` în `.env` (dev) / în variabilele Pages (producție) |
| Bază D1 (SQLite-compatibilă) | baza Cloudflare D1 `boardgameconn` + binding `DB` | Cloudflare dashboard (Wrangler) | bindingul este declarat în `wrangler.toml` și atașat proiectului Pages (Production + Preview); migrațiile se aplică cu `npm run db:migrate:remote` |
| Autentificare + profil public | Clerk publishable key + secret key + Username activat | dashboard.clerk.com (aplicație dedicată BoardGameConn) | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` în `.env` (dev) / în Pages (producție) |
| Programări evenimente | Cal.com API key (+ opțional event type ID) | app.cal.com → Settings → Developer → API keys | `CALCOM_BASE_URL`, `CALCOM_API_KEY`, opțional `CALCOM_EVENT_TYPE_ID` în `.env` / Pages |
| Email invitații | Resend API key + adresă expeditor | resend.com | `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `RESEND_FROM_NAME` în `.env` / Pages |
| WhatsApp | nimic — linkuri gratuite `wa.me` | nu necesită cont sau API | nu are variabile; integrarea e mereu activă |
| Monitorizare erori | Sentry DSN (client-side) | sentry.io → proiect | `NEXT_PUBLIC_SENTRY_DSN` în `.env` / Pages; opțional fallback legacy `SENTRY_DSN` |
| Native app | URL-ul public al serverului web | deployment-ul final | `CAPACITOR_SERVER_URL` la `cap sync` / build |

### Pasul 1 — clone + pornire fără credentiale

```bash
git clone <repo-url>
cd BoardGameConn
cp .env.example .env
npm install
npm run dev
```

Deschide [http://localhost:3000](http://localhost:3000). Aici nu ai nevoie de nicio cheie. Dacă vrei doar aplicația locală de catalog/colecție/evenimente, poți opri aici.

### Pasul 2 — setează URL-ul public și baza de date

În `.env`:

```env
APP_URL=https://boardgameconn.example.com
```

- Folosește domeniul final, cu `https://` și fără slash final.
- Pentru testare locală poți lăsa `http://localhost:3000`.
- `APP_URL` este folosit în linkurile din emailuri, fișierele `.ics` și paginile publicate (citit la runtime de Pages Functions, iar în dev din `.env`).
- Baza de date este **Cloudflare D1** (SQLite-compatibilă): baza `boardgameconn`, binding `DB` (declarate în `wrangler.toml`). Local: `npm run db:migrate:local`; producție: `npm run db:migrate:remote` (necesită autenticare Wrangler), aplicată **înainte** de deploy.

### Pasul 3 — Clerk (autentificare + profil public)

1. Intră pe [dashboard.clerk.com](https://dashboard.clerk.com) și creează o **aplicație nouă, dedicată BoardGameConn** (nu reutiliza cheile altui proiect).
2. Din **API Keys** copiază:
   - `Publishable key` în `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `Secret key` în `CLERK_SECRET_KEY`
3. În Clerk Dashboard, la **User & Authentication**, activează **Username** (obligatoriu pentru profilul public `/profil/<username>`).
4. În **Domains / Allowed origins**, adaugă domeniul aplicației (ex. `https://boardgameconn.example.com`) și `http://localhost:3000` pentru dezvoltare.
5. Nu sunt necesare rute proprii de sign-in și nici `CLERK_APP_ID`/URL suplimentar: aplicația folosește modalul Clerk și cheile publishable/secret.

Unde pui:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
```

Verificare:

- bannerul de mod demo dispare;
- `GET /api/health` arată `"clerk": true`;
- `/profil/<username>` se deschide pentru utilizatorii cu username setat.

### Pasul 4 — Cal.com (programări evenimente)

1. Intră pe [app.cal.com](https://app.cal.com) în contul tău.
2. Din **Settings → Developer → API keys** creează o cheie API (poți limita accesul la evenimente/programări).
3. Completează în `.env`:

```env
CALCOM_BASE_URL=https://api.cal.com
CALCOM_API_KEY=cal_live_...
# opțional: forțează un event type dedicat existent
# CALCOM_EVENT_TYPE_ID=123456
```

Cum funcționează:

- La prima programare, aplicația caută în contul Cal.com un event type cu slug-ul `boardgameconn`; dacă nu există, creează unul dedicat (titlu `BoardGameConn`, durate configurabile 15–720 min, locație `attendeeDefined`, programul implicit al contului). Nu modifică event type-urile altor aplicații din cont.
- Dacă vrei să controlezi manual event type-ul, creează-l în Cal.com și pune ID-ul lui în `CALCOM_EVENT_TYPE_ID`.
- La creare, aplicația apelează `POST /v2/bookings` cu organizatorul ca attendee, ceilalți participanți cu email ca `guests`, descrierea evenimentului și metadata `{ app: 'BoardGameConn', eventId }`. La anulare apelează `POST /v2/bookings/{uid}/cancel`.
- Dacă apelul eșuează, evenimentul rămâne în aplicație cu `calendarStatus = "failed"` și poate fi retrimis din pagina evenimentului.

Verificare rapidă a cheii (opțional):

```bash
curl -H "Authorization: Bearer $CALCOM_API_KEY" -H "cal-api-version: 2024-08-13" https://api.cal.com/v2/me
```

### Pasul 5 — Resend (email)

1. Creează cont pe [resend.com](https://resend.com).
2. Pentru producție, adaugă domeniul expeditor și verifică DNS-ul (SPF/DKIM/DMARC conform panoului Resend), apoi folosește o adresă de pe domeniul verificat (ex. `invitatii@domeniul-tau.ro`).
3. Pentru teste se poate folosi expeditorul implicit `onboarding@resend.dev` (trimite doar către adresa contului Resend).
4. Generează un API key din **API Keys**.

Unde pui:

```env
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=onboarding@resend.dev
RESEND_FROM_NAME=BoardGameConn
```

Verificare: creează un eveniment cu participant care are email; statusul emailului ar trebui să devină `sent`.

### Pasul 6 — WhatsApp (gratuit, fără chei)

Nu ai nimic de configurat: aplicația construiește linkuri `https://wa.me/<număr>?text=<mesaj>` cu mesajul de invitație sau anulare în limba evenimentului. Pe pagina evenimentului, organizatorul vede butonul **Deschide WhatsApp** pentru fiecare participant cu telefon; mesajul se trimite manual din contul propriu WhatsApp. Nu există costuri API, trial-uri sau variabile de mediu.

### Pasul 7 — Sentry (monitorizare erori, client-side)

Sentry rulează **doar în browser** (inițializare client în `src/instrumentation-client.ts` + error boundary global). Nu există configurare Sentry server-side, nu există `withSentryConfig` în build și nu se încarcă source maps.

1. Creează un proiect pe [sentry.io](https://sentry.io) (sau folosește unul existent).
2. Din **Settings → Client Keys (DSN)** copiază DSN-ul proiectului.
3. Completează în `.env` (dev) sau în variabilele Pages (producție):

```env
NEXT_PUBLIC_SENTRY_DSN=https://<key>@o<org>.ingest.de.sentry.io/<project>
# opțional, fallback legacy pentru flag-ul de feature:
# SENTRY_DSN=https://<key>@o<org>.ingest.de.sentry.io/<project>
```

- Inițializarea client folosește `dataCollection` restrâns (fără identitate, cookie-uri, antete, corpuri de cerere sau parametri din URL). Nu se folosește `sendDefaultPii`.
- `NEXT_PUBLIC_SENTRY_DSN` este public (vizibil în browser și inline-at la build pentru exportul static).

Verificare: pornește aplicația, provoacă o eroare într-o pagină sau verifică în Sentry evenimentele primite; opțional rulează un eveniment de test cu `Sentry.captureException`.

### Pasul 8 — verificare finală

Rulează build-ul de producție (previzualizare locală: export static + Pages Functions + D1 local):

```bash
npm run build
npm run db:migrate:local
npm run preview
```

Apoi verifică din exterior:

```bash
curl https://boardgameconn.example.com/api/health
```

Așteaptă JSON-ul:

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

După aceea testează o dată complet:

1. deschide `/evenimente/nou`;
2. creează un eveniment privat sau public;
3. verifică pagina evenimentului pentru statusurile Cal.com/email și butoanele WhatsApp;
4. deschide `/api/events/<id>/ics` și verifică fișierul `.ics`;
5. deschide `/legal/privacy`, `/legal/gdpr`, `/legal/terms`, `/legal/cookies`;
6. dacă ai Clerk, deschide `/profil/<username>`.

### Pasul 9 — Cloudflare Pages / producție

Aplicația se livrează pe **Cloudflare Pages (clasic)** cu **Pages Functions** (directorul `functions/`) și **D1**. Deployment-ul nu folosește Docker (fișierele `Dockerfile` / `docker-compose.yml` sunt legacy și nu se mai folosesc) și nici Workers/OpenNext.

1. **Conectează repository-ul** la un proiect Cloudflare Pages:
   - **Framework preset: None** (aplicația este un export static Next.js cu comanda proprie de build; presetul Next.js nu e necesar pentru că nu există server component runtime pe Pages).
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - Asigură-te că build-ul folosește **Node ≥ 22**: fișierul `.node-version` din rădăcina repository-ului conține deja `22`; alternativ, poți seta `NODE_VERSION=22` în setările Pages.
2. **Variabile și secrete** (Settings → Environment variables), pentru mediile **Production** și **Preview**:
   - `APP_URL` (domeniul EXACT, `https://`, fără slash final) — este o variabilă simplă de build + runtime, **nu** un secret; o setezi în mediile build și runtime.
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, `CALCOM_BASE_URL`, `CALCOM_API_KEY`, opțional `CALCOM_EVENT_TYPE_ID`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `RESEND_FROM_NAME`, `NEXT_PUBLIC_SENTRY_DSN`.
   - Valorile `NEXT_PUBLIC_*` (inclusiv `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`) trebuie să existe **atât la build, cât și la runtime** (sunt inline-ate în exportul static și citite și de Functions); după orice modificare a variabilelor de build, redescheie deployment-ul.
   - Publice: `APP_URL`, `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SENTRY_DSN`. Secrete: `CLERK_SECRET_KEY`, `CALCOM_API_KEY`, `RESEND_API_KEY`.
3. **Baza D1:** atașază baza `boardgameconn` la proiectul Pages (Dashboard → proiect → Settings → Bindings → D1: baza `boardgameconn`, cu numele de binding `DB`), pentru **Production** și **Preview**. Același binding `DB` (aceeași bază) este declarat și în `wrangler.toml`. Apoi aplică migrațiile în producție, **înainte** de deploy:

   ```bash
   npx wrangler login          # o dată, autentificarea Wrangler
   npm run db:migrate:remote   # wrangler d1 migrations apply boardgameconn --remote
   ```

4. **Deploy:** fiecare push pe branch-ul de producție redeployează proiectul; local poți deploya direct cu `npx wrangler pages deploy out`.

Verificare post-deploy:

```bash
curl https://boardgameconn.example.com/api/health
```

Healthcheck-ul folosește `GET /api/health` (Pages Function) și arată flag-urile de feature.

### Pasul 10 — Android / iOS

- Rulează mai întâi deployment-ul web și notează URL-ul public.
- La `cap sync` / build-ul native, pasează `CAPACITOR_SERVER_URL=https://boardgameconn.example.com`.
- Android: folosește Android Studio + keystore debug/release; pentru publicare, keystore-ul de release și Google Play sunt gestionate în Android Studio / Play Console, nu în `.env`.
- iOS: folosește macOS + Xcode; certificatul, provisioningul și Team-ul Apple sunt gestionate în Xcode / Apple Developer, nu în `.env`.
- Fără `CAPACITOR_SERVER_URL`, aplicația nativă arată shell-ul local în care introduce adresa serverului.

### Securitate

- Ține secretele în `.env` local (dev, gitignorat) și în variabilele/secretele dashboard-ului Pages (producție); nu le commiti și nu le distribui.
- Rotăște imediat cheile dacă au fost expuse (inclusiv într-un chat, captură sau log).
- Folosește chei de test pentru dezvoltare și chei de producție separate.
- Nu reutiliza chei Clerk, Cal.com sau Resend de la alte aplicații.
- Pentru Resend, limitează expeditorul la domeniul verificat și păstrează cheia doar pe server.
- Pentru Sentry (client-side), verifică setările de privacy ale proiectului (`dataCollection` fără PII).
- Baza D1 este gestionată de Cloudflare; schema se aplică prin migrațiile din `migrations/`, înainte de deploy.

---

## Variabile de mediu

Toate variabilele sunt documentate în [`.env.example`](../../.env.example). Fiecare integrare este opțională.

| Grup | Variabile | Efect când lipsesc |
| --- | --- | --- |
| Aplicație | `APP_URL` (în `.env` local; în variabilele Pages în producție) | se deduce din request (`x-forwarded-host`/`x-forwarded-proto`); în producție setează domeniul EXACT ca să fie corectă în emailuri/`.ics` |
| Bază D1 | binding `DB` → baza `boardgameconn` (declarată în `wrangler.toml`; atașată proiectului Pages în dashboard); migrații în `migrations/` | endpoint-urile de evenimente eșuează; aplică migrațiile (`npm run db:migrate:local` / `npm run db:migrate:remote`) |
| Clerk | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`; Username activat în Clerk pentru profil public | mod demo (profil + colecție local în browser, fără profil public) |
| Cal.com | `CALCOM_BASE_URL` (implicit `https://api.cal.com`), `CALCOM_API_KEY`, opțional `CALCOM_EVENT_TYPE_ID` | calendar `skipped`, fără programări Cal.com |
| Email | `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, opțional `RESEND_FROM_NAME` | email `skipped` |
| WhatsApp | — (linkuri `wa.me`, fără API) | întotdeauna disponibil pentru organizator |
| Sentry | `NEXT_PUBLIC_SENTRY_DSN` (public, inline-at la build); opțional fallback legacy `SENTRY_DSN` | fără monitorizare Sentry (client-side) |
| Capacitor | `CAPACITOR_SERVER_URL` (la `cap sync` / build nativ) | shell local unde introduci adresa serverului |

`/api/health` întoarce starea integrărilor:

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

## Clerk (aplicație dedicată)

BoardGameConn folosește o aplicație Clerk proprie: chei publishable/secret, `unsafeMetadata` pentru colecție, localizări `roRO` / `enUS`, tema `neobrutalism`.

- BoardGameConn salvează colecția **exclusiv** în `unsafeMetadata.boardGameConn.collections` (obiect `{ "<slug>": "p" | "w" }`);
- cheile din afara spațiului `boardGameConn` **nu sunt niciodată citite, modificate sau șterse**;
- actualizările trimit doar `{ unsafeMetadata: { boardGameConn: { collections: ... } } }`, deci restul metadatelor rămâne intact;
- parsarea tolerează date vechi/invalide doar în interiorul `boardGameConn.collections` și ignoră slugurile necunoscute;
- testele unitare verifică izolarea metadatelor și faptul că update-ul nu atinge cheile din afara namespace-ului.

Configurare Clerk:

1. Creează o aplicație nouă în [dashboard.clerk.com](https://dashboard.clerk.com), dedicată BoardGameConn.
2. Copiază `Publishable key` în `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` și `Secret key` în `CLERK_SECRET_KEY`.
3. Adaugă domeniul aplicației în setările Clerk (allowed origins / domains), mai ales în producție.
4. Activează **Username** în Clerk Dashboard → **User & Authentication** (identificatorul folosit în URL-ul profilului public).
5. Nu este nevoie de rute proprii de sign-in: autentificarea se face prin modalul Clerk (`openSignIn`), iar API-ul verifică tokenul `Authorization: Bearer <token>` cu `verifyToken` și `CLERK_SECRET_KEY`.

Când Clerk este configurat:

- utilizatorii neautentificați pot răsfoi catalogul și evenimentele publice;
- acțiunile de colecție / wishlist deschid modalul de autentificare;
- profilul și colecția se sincronizează în Clerk; cheia de organizator rămâne locală pentru administrarea evenimentelor create în browser;
- `GET /api/events?scope=mine` și evenimentele administrate folosesc identitatea Clerk și/sau cheia de organizator.

### Profil public

Fiecare utilizator Clerk care are un `username` setat primește o pagină publică la `https://<domeniul-tau>/profil/<username>` (alias `/@<username>`). Pagina este un shell static (exportat în `out/`), încărcat și populat client-side: datele vin de la `GET /api/profiles/<username>` (o Pages Function care folosește `@clerk/backend` + `CLERK_SECRET_KEY`), iar rutele shell `/profil/[username]` și `@[username]` servesc shell-ul client, cu 404 când username-ul nu există. Pagina afișează:

- numele, fotografia și `@username` — niciodată emailul sau telefonul;
- jocurile marcate „În colecție” și „Wishlist”, citite **doar** din `unsafeMetadata.boardGameConn.collections`;
- linkuri către paginile jocurilor din catalog.

Din header, utilizatorul autentificat are un buton către propriul profil public. Dacă nu are încă username, butonul deschide profilul Clerk pentru a-l seta. În modul demo (fără Clerk) profilurile publice nu există.

---

## Cal.com (programări)

Aplicația creează o programare Cal.com pentru fiecare eveniment (când `CALCOM_API_KEY` este configurat) și o anulează la anularea evenimentului.

### Configurare

1. În [app.cal.com](https://app.cal.com), mergi la **Settings → Developer → API keys** și creează o cheie API.
2. Completează în `.env`:

```env
CALCOM_BASE_URL=https://api.cal.com
CALCOM_API_KEY=cal_live_...
# opțional
CALCOM_EVENT_TYPE_ID=123456
```

### Comportament

- Event type-ul dedicat are slug-ul `boardgameconn`, titlul `BoardGameConn`, durate de 15–720 minute și locația `attendeeDefined`. Dacă nu există, este creat automat la prima programare; poți seta manual `CALCOM_EVENT_TYPE_ID`.
- Event type-urile altor aplicații din cont (ex. astrologie) nu sunt modificate sau folosite.
- Programarea trimite: `start` (ISO UTC), `attendee` (organizatorul sau primul participant cu email), `guests` (ceilalți participanți cu email), descrierea evenimentului, locația, `metadata: { app: 'BoardGameConn', eventId }` și durata evenimentului.
- Statusul calendarului: `skipped` (fără cheie), `created` (programare reușită), `failed` (eroare Cal.com, cu mesaj), `deleted` (anulată).
- Dacă apelul eșuează, evenimentul rămâne disponibil și poate fi retrimis din pagina evenimentului.

---

---

## Email (Resend)

1. Creează un cont pe [resend.com](https://resend.com), adaugă și verifică domeniul expeditorului.
2. Generează un API key și completează:

```env
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=invitatii@domeniul-tau.ro
RESEND_FROM_NAME=BoardGameConn
```

Pentru teste poți folosi `RESEND_FROM_EMAIL=onboarding@resend.dev` (trimite doar către adresa contului Resend).

Emailurile sunt HTML responsive, în limba evenimentului (RO sau EN), includ rezumatul serii, locul, linkul către eveniment, butonul „Adaugă în calendarul tău”, linkul Cal.com (dacă există) și un atașament `.ics` (invitație sau anulare). La anulare se trimite un email de anulare cu `.ics` actualizat.

---

## WhatsApp (linkuri gratuite)

Nu este nevoie de Twilio, WhatsApp Business API sau vreun cont plătit. Aplicația pregătește local mesajul de invitație sau anulare (în limba evenimentului) și un link `https://wa.me/<număr>?text=<mesaj>`. Pe pagina evenimentului, organizatorul vede butonul **Deschide WhatsApp** pentru fiecare participant cu telefon; mesajul se trimite manual din contul propriu WhatsApp. Nu există status automat „trimis” și nici costuri API.

---

---

## Evenimente și notificări

- Creare din `/evenimente/nou`: titlu, descriere, dată, oră de start, durată, fus orar, loc, adresă, jocuri (minimum unul), participanți (nume + email și/sau telefon), organizator, vizibilitate publică/privată, trimitere imediată sau amânată.
- Invitațiile folosesc limba selectată în aplicație în momentul creării; schimbarea limbii ulterioară nu rescrie invitațiile deja trimise.
- Pagina evenimentului arată statusul Cal.com și statusul emailului per participant (trimis / în așteptare / eșuat / sărit), plus acțiunea WhatsApp pentru organizator.
- **Retrimitere** (`POST /api/events/[id]/notify`): trimite doar emailurile care nu sunt deja `sent` și reîncearcă programarea Cal.com eșuată sau sărită când există configurare; nu este disponibilă când evenimentul e anulat sau când trimiterea imediată a fost dezactivată.
- **Anulare**: marchează evenimentul anulat, anulează programarea Cal.com și trimite emailuri de anulare.
- **Vizibilitate**: evenimentele publice apar în `/evenimente`; cele private sunt accesibile doar cu linkul. Vizitatorii fără drept de organizator văd datele de contact mascate și nu pot retrimite/anula.
- **Organizator**: în modul demo browserul păstrează cheia `bgc:organizer-key`; la primul eveniment creat serverul întoarce cheia și clientul o salvează. Serverul păstrează doar hash-ul SHA-256. Cu Clerk, evenimentele pot fi legate și de contul Clerk.
- **Fișier `.ics`**: descărcabil din pagina evenimentului sau direct de la `GET /api/events/[id]/ics`.
- **Monitorizare**: erorile din browser (client) pot fi trimise către Sentry (fără PII implicit); nu există monitorizare server-side.
- **Rate limiting**: creare evenimente 20 cereri / 10 minute / IP; retrimitere notificări 5 cereri / 5 minute / eveniment + IP (în memorie, per izolate Pages Functions).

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

## Sentry (monitorizare, client-side)

- Client: `src/instrumentation-client.ts` + inițializarea `@sentry/nextjs` client (doar cu `NEXT_PUBLIC_SENTRY_DSN`; fallback legacy opțional `SENTRY_DSN`; `tracesSampleRate` 1.0 dev / 0.1 prod).
- Error boundary global: `src/app/global-error.tsx`.
- **Nu există configurare Sentry server-side**: nu există `src/sentry.server.config.ts`, nu există `src/instrumentation.ts`, nu există `withSentryConfig` în `next.config.ts` și nu există upload de source maps. `NEXT_PUBLIC_SENTRY_DSN` este DSN-ul public relevant.
- Privacy: `dataCollection` fără `userInfo`, `cookies`, `httpHeaders`, `httpBodies` sau `urlQueryParams`; nu se folosește `sendDefaultPii`.

---

## Limba RO / EN

- Comutatorul din header schimbă limba instant, fără schimbarea URL-ului.
- Alegerea este salvată în cookie-ul `bgc_lang` (citit pe server înainte de randare) și în `localStorage` (`bgc:lang`), deci persistă la reload, navigare și în aplicația nativă.
- Datele de joc au conținut complet în română și engleză (`src/data/games.ts` + `src/data/seeds/`); numele unor jocuri sunt localizate (ex. `Cărți de joc` → `Playing Cards`), iar aliasurile de căutare includ ambele limbi (de exemplu `Dixit 2` → `Dixit Quest`).
- Formularele, mesajele de validare (client + API), emailurile, mesajele WhatsApp, paginile legale și fișierele `.ics` folosesc limba selectată.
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

## Cloudflare Pages (deploy) și Docker (legacy)

Deploys-ul susținut este **Cloudflare Pages (clasic) + Pages Functions + D1** (detalii complete în [Pasul 9](#pasul-9--cloudflare-pages--producție)):

- exportul static `out/` (comanda `npm run build`) + `functions/` (logica server: API evenimente, health, profil public, shell-uri statice) + D1 `boardgameconn` (binding `DB`).
- variabilele și secretele se configurează în dashboard-ul Pages (mediile build și runtime); `APP_URL` (variabilă simplă, nu secret) trebuie să fie domeniul EXACT, cu `https://`; valorile `NEXT_PUBLIC_*` (inclusiv `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`) sunt necesare atât la build, cât și la runtime — după o modificare, redescheie deployment-ul.
- baza D1 se atașează proiectului Pages (Settings → Bindings → D1: baza `boardgameconn`, binding `DB`; același binding este declarat în `wrangler.toml`); migrațiile D1 se aplică la remote înainte de deploy: `npm run db:migrate:remote`.
- previzualizare locală completă: `npm run build`, `npm run db:migrate:local`, apoi `npm run preview` (`wrangler pages dev out`).
- Healthcheck: `GET /api/health`.

> `Dockerfile` și `docker-compose.yml` rămân în repository ca artefacte legacy: deployment-ul Docker nu mai este susținut și nu funcționează cu D1. Nu te baza pe el.

---

## Teste și verificări

```bash
npm run typecheck     # TypeScript
npm run test:unit     # Vitest — 9 fișiere, 83 teste (logică jocuri, colecții/Clerk, legal, fus orar, ICS, validare, notificări, i18n)
npm run test:playwright  # Playwright — export static + wrangler pages dev, D1 local izolat, mod demo
```

- Testele unitare acoperă izolarea metadatelor Clerk (`unsafeMetadata.boardGameConn`), profilul public (inclusiv ascunderea datelor private), catalogul complet de 406 de jocuri, aliasurile Dixit, conținutul EN pentru toate cele 406 de jocuri, documentele legale RO/EN, notificările (Cal.com/WhatsApp/email), ICS, validarea și i18n.
- Testele E2E pornesc automat `scripts/start-test-server.mjs`: construiește exportul static, aplică migrațiile D1 locale într-o stare izolată (`/tmp/opencode/boardgameconn-e2e-state`, resetată la fiecare rulare), servește `out/` cu `wrangler pages dev` (cu bindingul `APP_URL` trecut prin `--binding`) și dezactivează integrările externe prin mediu sanitizat + `CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV=false` (mod demo). Rulează cu un singur worker.
- Pentru Playwright ai nevoie de Chromium: `npx playwright install chromium` sau setează `PLAYWRIGHT_CHROMIUM_EXECUTABLE` către un binar existent (pe această mașină: `/home/daniel/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`).
- Acoperire E2E: catalog + căutare/filtre + catalogul complet de 406 de jocuri (inclusiv familia Dixit) + colecție/wishlist persistentă; creare eveniment → detaliu → retrimitere → listare publică/„Evenimentele mele” → anulare → eveniment privat; validare RO/EN; comutare RO↔EN fără schimbare URL + cookie; manifest/iconițe/meta iOS/service worker/offline; viewport mobil iPhone 390×844 fără overflow, inputuri ≥16px, card instalare iOS.

---

## Structura proiectului

```text
src/
  app/                 pagini Next.js App Router (export static; fără rute API)
    jocuri/            catalog + pagină joc
    evenimente/        listă, creare, detaliu (shell static, populat client-side)
    colectie/          colecția mea
    profil/            shell profil public (/profil/[username])
    legal/             pagini legale bilingve (/legal/[slug])
    global-error.tsx   error boundary Sentry (client)
  components/
    events/            formular, card, detaliu, explorator
    profile/           indicator proprietar profil public
    games/             card, artwork, acțiuni colecție, YouTube facade
    layout/            header, footer, comutator limbă, banner demo
    providers/         i18n, auth, colecții, feature flags, PWA
    pwa/               card instalare, offline, service worker register
  data/                games.ts, seeds/*.ts (inclusiv duel.ts), localize.ts
  i18n/                dicționare RO/EN + client helpers
  lib/                 D1 (db.ts), auth (Clerk backend), profil public, validare, notificări,
                       Cal.com, Resend, WhatsApp, Sentry/config (client), legal-content, ICS, fus orar
  instrumentation-client.ts  initializare Sentry (doar client)
functions/             Pages Functions — toată logica server (D1, auth, notificări)
  api/events/index.ts  POST/GET /api/events
  api/events/[id]/     detaliu, notify.ts, ics.ts
  api/health.ts        stare + feature flags
  api/profiles/[username].ts  JSON profil public (404 dacă nu există)
  evenimente/[id].ts   shell static pentru /evenimente/[id]
  profil/[username].ts / @[username].ts   shell pentru /profil/[username] și /@[username]
migrations/            migrații D1 (0001_init.sql)
wrangler.toml          config Pages + binding D1 (DB → boardgameconn)
out/                   exportul static generat (comanda npm run build)
public/                manifest, sw.js, iconițe, splash screens iOS, offline assets
scripts/               pregătire Capacitor, build iOS, server test E2E (start-test-server.mjs)
android/               proiect Capacitor Android generat
ios/                   proiect Capacitor iOS generat
capacitor/             template shell local + www generat (ignorat în git)
tests/unit/            teste Vitest (9 fișiere, 83 teste)
tests/e2e/             teste Playwright
docs/
  ro/                  README.md, PRODUCT-REQUIREMENTS.md, DESIGN-SYSTEM.md,
                       ARCHITECTURE.md, AI-AGENTS.md, documente legale
  en/                  versiunile în engleză ale tuturor documentelor
.env.example           template doar pentru dev local; Dockerfile / docker-compose.yml (legacy)
```

---

## Credențiale și platforme necesare pentru producție

- **Clerk** (cont + aplicație nouă dedicată BoardGameConn): `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`; activare **Username** (obligatoriu pentru profil public); domeniul aplicației în allowed origins/domains.
- **Cal.com** (cont + API key): `CALCOM_BASE_URL`, `CALCOM_API_KEY`, opțional `CALCOM_EVENT_TYPE_ID`; event type-ul dedicat `boardgameconn` este creat automat sau poate fi configurat manual. Nu reutiliza event type-urile altor aplicații.
- **Resend** (cont + API key + domeniu verificat recomandat): `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, opțional `RESEND_FROM_NAME`. Pentru teste: `onboarding@resend.dev`.
- **WhatsApp**: nu necesită credențiale; linkurile `wa.me` sunt gratuite și se trimit manual.
- **Sentry** (opțional recomandat, client-side): `NEXT_PUBLIC_SENTRY_DSN` (public); fără configurare server-side și fără upload de source maps.
- **Găzduire aplicație (Cloudflare Pages)**: proiect Pages cu export static `out/` + Pages Functions `functions/` + D1 `boardgameconn` (binding `DB`, conform `wrangler.toml`); variabile și secrete în dashboard-ul Pages (inclusiv `APP_URL` cu domeniul EXACT); migrații aplicate la remote înainte de deploy (`npm run db:migrate:remote`, necesită autentificarea Wrangler); build cu Node.js ≥ 22.
- **Opțional Android/iOS**: `CAPACITOR_SERVER_URL`, Android SDK/JDK + keystore/cont Google Play, respectiv macOS/Xcode + certificat/provisioning Apple și cont App Store.

Fără aceste chei aplicația rulează în mod demo, iar canalele neconfigurate apar `skipped` / „Neconfigurat”.

---

## Documentație și legal

- [`PRODUCT-REQUIREMENTS.md`](PRODUCT-REQUIREMENTS.md) — scop, funcții, cerințe, criterii de acceptare.
- [`DESIGN-SYSTEM.md`](DESIGN-SYSTEM.md) — culori, tipografie, componente, accesibilitate.
- [`ARCHITECTURE.md`](ARCHITECTURE.md) — structură, fluxuri, DB, integrări, decizii.
- [`AI-AGENTS.md`](AI-AGENTS.md) — reguli pentru agenți AI.
- [`PRIVACY_POLICY.md`](PRIVACY_POLICY.md), [`GDPR.md`](GDPR.md), [`TERMS_AND_CONDITIONS.md`](TERMS_AND_CONDITIONS.md), [`COOKIE_POLICY.md`](COOKIE_POLICY.md) — documente sursă în română (versiunile în engleză sunt în [`docs/en`](../en/README.md)); versiunile din aplicație sunt la `/legal/privacy`, `/legal/gdpr`, `/legal/terms`, `/legal/cookies`, legate în footer.

> **Înainte de producție:** completează datele oficiale ale operatorului și revizuiește textele legale cu un jurist. Documentele actuale folosesc datele de contact ale proiectului și menționează explicit necesitatea completării.

---

## Note și limitări

- **Integrări externe**: fără chei, Cal.com, emailul și Sentry sunt marcate „Neconfigurat” / `skipped`; aplicația rămâne utilizabilă. WhatsApp funcționează mereu prin linkuri `wa.me`; mesajele trebuie trimise manual de organizator.
- **Cal.com**: programările folosesc contul tău Cal.com și pot fi limitate de disponibilitatea/permisiunile contului; event type-ul `boardgameconn` este dedicat și nu afectează alte event type-uri.
- **Resend**: `onboarding@resend.dev` este pentru teste; pentru producție verifică un domeniu propriu.
- **Sentry**: rulează doar client-side (fără configurare server-side și fără upload de source maps); datele personale nu sunt colectate implicit.
- **Android/iOS nativ**: proiectele și scripturile sunt incluse și sincronizate, dar compilarea nativă necesită Android SDK/JDK, respectiv macOS + Xcode; în acest mediu Linux s-au verificat doar `cap add/sync` și build-ul web/PWA/E2E.
- **PWA iOS**: notificările push web nu fac parte din aplicație; notificările serilor sunt trimise prin email, iar organizatorul poate folosi linkurile WhatsApp. Offline-ul păstrează doar paginile vizitate deja și `/offline`.
- **Date**: în modul demo colecția stă în browserul curent; evenimentele stau în baza Cloudflare D1 `boardgameconn` (SQLite-compatibilă, serverless), gestionată de Cloudflare.
- **D1**: baza D1 funcționează serverless/multi-instance, pe Pages Functions cu API-uri async; rate limiting-ul este în memorie, per izolate.
- **Legal**: textele sunt șabloane și nu constituie consultanță juridică; completează datele operatorului și revizuiește-le înainte de lansare.
