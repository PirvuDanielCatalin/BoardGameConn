# BoardGameConn

**Română** | [English](README_en.md) | [Documentație principală](README.md)

Aplicație web instalabilă (PWA) + aplicații native Android și iOS (Capacitor) pentru colecția ta de jocuri de societate, serile de joc și invitațiile trimise automat.

- **RO / EN** integral: interfață, reguli și conținutul jocurilor, formulare, emailuri, SMS, fișiere `.ics`, plus comutare instant fără schimbarea URL-ului.
- **396 de jocuri** din catalog, fiecare cu pagină proprie: reguli, date rapide, sfaturi, videoclip YouTube și jocuri similare. Include familia **Dixit**, familiile extinse **UNO**, **Alias**, **Catan**, **Ark Nova**, **Canvas**, **Hanabi**, **Potion Explosion**, **BANG!**, **Cascadia**, **Munchkin**, **Everdell**, **Sushi Go**, **The Crew**, **Sequence**, **Ligretto** toate produsele **escape room / detectiv** Dosarul Detectivului și Mystery Case Box, plus **16 versiuni Duel / dedicate pentru 2 jucători** (7 Wonders Duel, Azul Duel, Splendor Duel, Codenames: Duet, Everdell Duo, Carcassonne: The Castle, Carcassonne für 2, Saboteur: The Duel, Ligretto 2, Exploding Kittens și BANG!).
- **Colecție personală + wishlist**, cu salvare în Clerk sau local în modul demo.
- **Profil public** la `/profil/<username>` (și `/@<username>`): oricine poate vedea numele, fotografia, colecția și lista de dorințe ale unui utilizator Clerk, fără date de contact.
- **Evenimente** cu participanți (email/telefon), jocuri alese, loc, fus orar, vizibilitate publică sau privată.
- **Notificări**: eveniment Google Calendar + invitații pentru participanți, email HTML cu atașament `.ics` (Resend) și SMS (Twilio). Retrimitere și anulare cu notificare.
- **PWA** cu manifest, service worker, pagină offline, iconițe și splash screens iOS. Funcționează pe Android, iOS (Safari → Adaugă la ecranul principal) și desktop.
- **Android & iOS nativ** prin proiectele Capacitor incluse în `android/` și `ios/`.

---

## Catalogul de jocuri

Catalogul conține **396 de jocuri** (287 de jocuri de bază/autonome și 109 extensii marcate ca atare), cu reguli și conținut editorial complet în română și engleză. Fiecare pagină are un clip YouTube (încărcat doar după click, prin `youtube-nocookie.com`) și butoane pentru colecție / wishlist.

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

## Plan exact pentru credentiale

Acest ghid este pentru oricine descarcă repository-ul: arată exact ce conturi și chei trebuie obținute, de unde le obții, unde le pui în proiect și cum verifici că au funcționat. Toate integrările externe sunt opționale; fără nicio cheie, aplicația rulează în mod demo.

### Unde se așază credentialele

| Mediu | Locația exactă | Ce faci |
| --- | --- | --- |
| Dev / producție Node | fișierul `.env` din rădăcina repository-ului | `cp .env.example .env`, apoi completezi `.env` |
| Docker Compose | același `.env` din rădăcină | `docker compose up --build -d`; fișierul este citit de `env_file: .env` |
| Native Android/iOS | variabila de build/sync `CAPACITOR_SERVER_URL` | o pasezi la `cap sync` / build; cheia de semnare Android sau certificatul iOS nu stau în `.env` |

Reguli obligatorii:

- nu commiti niciodată `.env`;
- lasă variabilele goale pentru integrările pe care nu le folosești;
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` este publică, dar `CLERK_SECRET_KEY`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_PRIVATE_KEY`, `RESEND_API_KEY` și `TWILIO_AUTH_TOKEN` rămân exclusiv server-side;
- după modificarea `.env`, repornește `npm run dev` sau rulează `npm run build && npm run start`; în Docker rulează `docker compose up --build -d`.

### Matricea de credentiale

| Integrare | Ce obții | De unde obții | Unde pui |
| --- | --- | --- | --- |
| Aplicație | URL-ul public HTTPS final | provider-ul de hosting | `APP_URL` în `.env` |
| Bază SQLite | cale persistentă | server, disc persistent sau volum Docker | `DATABASE_PATH` în `.env`; în Docker compusul implicit `/data/boardgameconn.db` |
| Autentificare + profil public | Clerk publishable key + secret key + Username activat | dashboard.clerk.com | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` în `.env` |
| Google Calendar | OAuth client + refresh token sau service account JSON | Google Cloud Console | `GOOGLE_*` în `.env` |
| Email invitații | Resend API key + email verificat | resend.com | `RESEND_*` în `.env` |
| SMS invitații | Twilio Account SID, Auth Token, număr expeditor | console.twilio.com | `TWILIO_*` în `.env` |
| Native app | URL-ul public al serverului web | deployment-ul final | `CAPACITOR_SERVER_URL` la `cap sync` |

### Pasul 1 — clone + pornire fără credentiale

```bash
git clone <repo-url>
cd BoardGameConn
cp .env.example .env
npm install
npm run dev
```

Deschide [http://localhost:3000](http://localhost:3000). Aici nu ai nevoie de nicio cheie. Dacă vrei doar aplicația de catalog/colecție/evenimente locală, poți opri aici.

### Pasul 2 — setează URL-ul public

În `.env`:

```env
APP_URL=https://boardgameconn.example.com
```

- Folosește domeniul final, cu `https://` și fără slash final.
- Pentru testare locală poți lăsa `http://localhost:3000`.
- Acest URL este folosit în linkurile din emailuri, fișierele `.ics` și paginile publicate.

### Pasul 3 — Clerk (autentificare + profil public)

1. Creează un cont/aplicație în [dashboard.clerk.com](https://dashboard.clerk.com) sau reutilizează application-ul Crystalica dacă vrei același cont.
2. Copiază:
   - `Publishable key` în `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `Secret key` în `CLERK_SECRET_KEY`
3. În Clerk Dashboard, la **User & Authentication**, activează **Username**.
4. Adaugă domeniul aplicației în allowed origins/domains pentru Clerk, mai ales în producție.
5. Pentru fiecare utilizator care vrea profil public, cere setarea username-ului în profilul Clerk.

Unde pui:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_...
CLERK_SECRET_KEY=sk_...
```

Verificare:

- bannerul de mod demo dispare;
- `GET /api/health` arată `"clerk": true`;
- `/profil/<username>` se deschide pentru utilizatorii cu username setat.

### Pasul 4 — Google Calendar

Alege o singură varianta.

#### Varianta A — OAuth2 pentru un cont Gmail personal

1. În [Google Cloud Console](https://console.cloud.google.com/), alege/creează proiectul.
2. Activează **Google Calendar API**.
3. Configurează **OAuth consent screen** și adaugă scope-ul `https://www.googleapis.com/auth/calendar.events`.
4. Creează un **OAuth Client ID** de tip **Web application**; pentru playground adaugă redirect-ul `https://developers.google.com/oauthplayground`.
5. Deschide [OAuth 2.0 Playground](https://developers.google.com/oauthplayground), activează „Use your own OAuth credentials”, introdu Client ID/Secret, autorizează scope-ul și schimbă tokenurile.
6. Copiază **Refresh token**.

Unde pui:

```env
GOOGLE_CALENDAR_ID=primary
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
GOOGLE_REFRESH_TOKEN=...
```

Notă: în mod Testing, Google poate expira refresh tokenul după 7 zile; pentru producție publică aplicația OAuth sau folosește varianta B.

#### Varianta B — service account pentru Google Workspace / domeniu

1. În Google Cloud Console, activează **Google Calendar API**.
2. Creează un **Service Account** și apoi un **JSON key**.
3. Din JSON-ul descărcat:
   - `client_email` → `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - `private_key` → `GOOGLE_PRIVATE_KEY` (pe o singură linie, cu `\n` ca escape-uri)
4. Partajează calendarul țintă cu adresa de service account, cu permisiunea **Make changes to events**.
5. Setează `GOOGLE_CALENDAR_ID` pe ID-ul calendarului; pentru impersonare, adaugă `GOOGLE_IMPERSONATE_EMAIL`.

Unde pui:

```env
GOOGLE_CALENDAR_ID=calendar-id@group.calendar.google.com
GOOGLE_SERVICE_ACCOUNT_EMAIL=...
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
GOOGLE_IMPERSONATE_EMAIL=...
```

Verificare: creează un eveniment cu participanți cu email; statusul calendarului ar trebui să devină `sent`.

### Pasul 5 — Resend (email direct)

1. Creează cont pe [resend.com](https://resend.com).
2. Adaugă domeniul expeditor și verifică DNS-ul (TXT/SPF/DKIM/DMARC, conform panoului Resend).
3. Generează un API key.
4. Alege adresa de expeditor de pe domeniu verificat, de ex. `invitatii@domeniul-tau.ro`.

Unde pui:

```env
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=invitatii@domeniul-tau.ro
RESEND_FROM_NAME=BoardGameConn
```

Verificare: creează eveniment cu participant care are email; statusul emailului ar trebui să devină `sent`.

### Pasul 6 — Twilio (SMS)

1. În [console.twilio.com](https://console.twilio.com/), notează **Account SID** și **Auth Token**.
2. Cumpără sau verifică un număr SMS capabil să trimită mesaje, în format E.164.
3. Pe conturile trial, numerele destinate trebuie verificate în Twilio înainte de a primi SMS.

Unde pui:

```env
TWILIO_ACCOUNT_SID=AC...
TWILIO_AUTH_TOKEN=...
TWILIO_FROM_NUMBER=+40...
```

Verificare: creează eveniment cu participant care are telefon; statusul SMS-ului ar trebui să devină `sent`.

### Pasul 7 — verificare finală

Rulează build-ul de producție:

```bash
npm run build
npm run start
```

Poi verifica din exterior:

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
    "googleCalendar": true,
    "email": true,
    "sms": true
  },
  "appUrl": "https://boardgameconn.example.com"
}
```

După aceea testează o dată complet:

1. deschide `/evenimente/nou`;
2. creează un eveniment privat sau public;
3. verifică pagina evenimentului pentru statusurile calendar/email/SMS;
4. deschide `/api/events/<id>/ics` și verifică fișierul `.ics`;
5. dacă ai Clerk, deschide `/profil/<username>`.

### Pasul 8 — Docker / producție

```bash
cp .env.example .env
# completează cheile în .env
docker compose up --build -d
```

- `APP_PORT` expune portul public (implicit 3000); containerul ascultă intern pe 3000.
- Baza SQLite este persistată în volumul `bgc-data` la `/data/boardgameconn.db`.
- Setează `APP_URL` la adresa publică finală.
- Healthcheck-ul folosește `GET /api/health`.

### Pasul 9 — Android / iOS

- Rulează mai întâi deployment-ul web și notează URL-ul public.
- La `cap sync` / build-ul native, pasează `CAPACITOR_SERVER_URL=https://boardgameconn.example.com`.
- Android: folosește Android Studio + keystore debug/release; pentru publicare, keystore-ul de release și Google Play sunt gestionate în Android Studio / Play Console, nu în `.env`.
- iOS: folosește macOS + Xcode; certificatul, provisioningul și Team-ul Apple sunt gestionate în Xcode / Apple Developer, nu în `.env`.
- Fără `CAPACITOR_SERVER_URL`, aplicația nativă arată shell-ul local în care introduce adresa serverului.

### Securitate

- Ține `.env` pe server și în secret manager / variabile de mediu protejate; nu îl commiti.
- Rotăște cheile dacă au fost expuse.
- Folosește doar cheile de care ai nevoie; dacă nu ai Twilio, lasă `TWILIO_*` goale.
- Pentru Google Calendar, preferă service account cu permisiuni minime în producție.
- Pentru Resend, limitează expeditorul la domeniul verificat.
- Pentru Twilio, alege un număr expeditor dedicat și verifică numerele pe trial.

## Variabile de mediu

Toate variabilele sunt documentate în [`.env.example`](.env.example). Fiecare integrare este opțională.

| Grup | Variabile | Efect când lipsesc |
| --- | --- | --- |
| Aplicație | `APP_URL`, `DATABASE_PATH`, `PORT`, `HOSTNAME` | `APP_URL` se deduce din request; DB implicit `./data/boardgameconn.db` |
| Clerk | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`; Username activat în Clerk pentru profil public | mod demo (profil + colecție local în browser, fără profil public) |
| Google Calendar | `GOOGLE_CALENDAR_ID` + (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`) **sau** (`GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`, opțional `GOOGLE_IMPERSONATE_EMAIL`) | calendar `skipped` |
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
4. Activează **Username** în Clerk Dashboard → **User & Authentication** (identificatorul folosit în URL-ul profilului public).
5. Nu este nevoie de rute proprii de sign-in: autentificarea se face prin modalul Clerk (`openSignIn`), iar API-ul verifică tokenul `Authorization: Bearer <token>` cu `verifyToken` și `CLERK_SECRET_KEY`.

Când Clerk este configurat:

- utilizatorii neautentificați pot răsfoi catalogul și evenimentele publice;
- acțiunile de colecție / wishlist deschid modalul de autentificare;
- profilul și colecția se sincronizează în Clerk; cheia de organizator rămâne locală pentru administrarea evenimentelor create în browser;
- `GET /api/events?scope=mine` și evenimentele administrate folosesc identitatea Clerk și/sau cheia de organizator.

### Profil public

Fiecare utilizator Clerk care are un `username` setat primește o pagină publică la `https://<domeniul-tau>/profil/<username>` (alias `/@<username>`). Pagina este randată pe server din Clerk Backend API cu `CLERK_SECRET_KEY` și afișează:

- numele, fotografia și `@username` — niciodată emailul sau telefonul;
- jocurile marcate „În colecție” și „Wishlist”, citite **doar** din `unsafeMetadata.boardGameConn.collections`;
- linkuri către paginile jocurilor din catalog.

Din header, utilizatorul autentificat are un buton către propriul profil public. Dacă nu are încă username, butonul deschide profilul Clerk pentru a-l seta. În modul demo (fără Clerk) profilurile publice nu există.

---

## Google Calendar

Aplicația creează evenimentul în Google Calendar și trimite invitațiile participanților cu email (`sendUpdates=all`). Sunt acceptate două metode.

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

- evenimentul este creat cu titlul, descrierea, locul, data/ora și participanții cu email; invitațiile Google Calendar pleacă direct către aceștia;
- dacă apelul Google eșuează, evenimentul există în continuare, cu `calendarStatus = "failed"`, și poate fi retrimis din pagina evenimentului;
- dacă Google reușește dar Resend nu este configurat sau eșuează, emailul este marcat `sent` cu furnizorul `google-calendar` (Google trimite propriile invitații participanților cu email);
- fără Google și fără Resend, notificările rămân `skipped` / „Neconfigurat”.

---

## Email (Resend)

1. Creează un cont pe [resend.com](https://resend.com), adaugă și verifică domeniul expeditorului.
2. Generează un API key și completează:

```env
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=invitatii@domeniul-tau.ro
RESEND_FROM_NAME=BoardGameConn
```

Emailurile sunt HTML responsive, în limba evenimentului (RO sau EN), includ rezumatul serii, locul, linkul către eveniment și un atașament `.ics` (invitație sau anulare). La anulare se trimite un email de anulare cu `.ics` actualizat.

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

- Creare din `/evenimente/nou`: titlu, descriere, dată, oră de start, durată, fus orar, loc, adresă, jocuri (minimum unul), participanți (nume + email și/sau telefon), organizator, vizibilitate publică/privată, trimitere imediată sau amânată.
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
- Datele de joc au conținut complet în română și engleză (`src/data/games.ts`, `src/data/seeds/` + `src/data/content-en.ts`); numele unor jocuri sunt localizate (ex. `Cărți de joc` → `Playing Cards`), iar aliasurile de căutare includ ambele limbi (de exemplu `Dixit 2` → `Dixit Quest`).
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

- Testele unitare acoperă izolarea metadatelor Clerk față de Crystalica (`unsafeMetadata.boardGameConn`), profilul public (inclusiv ascunderea datelor private), catalogul complet de 396 de jocuri, aliasurile Dixit și conținutul EN pentru toate cele 396 de jocuri.
- Testele E2E pornesc automat `scripts/start-test-server.mjs`, care folosește o bază SQLite separată în `/tmp/opencode` și dezactivează toate integrările externe (mod demo). Rulează cu un singur worker.
- Pentru Playwright ai nevoie de Chromium: `npx playwright install chromium` sau setează `PLAYWRIGHT_CHROMIUM_EXECUTABLE` către un binar existent.
- Acoperire E2E: catalog + căutare/filtre + catalogul complet de 396 de jocuri (inclusiv familia Dixit) + colecție/wishlist persistentă; creare eveniment → detaliu → retrimitere → listare publică/„Evenimentele mele” → anulare → eveniment privat; validare RO/EN; comutare RO↔EN fără schimbare URL + cookie; manifest/iconițe/meta iOS/service worker/offline; viewport mobil iPhone 390×844 fără overflow, inputuri ≥16px, card instalare iOS.

---

## Structura proiectului

```text
src/
  app/                 pagini Next.js App Router + rute API
    api/events/        evenimente, notify, ics, health
    jocuri/            catalog + pagină joc
    evenimente/        listă, creare, detaliu
    colectie/          colecția mea
    profil/            profil public Clerk (/profil/[username])
  components/
    events/            formular, card, detaliu, explorator
    profile/           indicator proprietar profil public
    games/             card, artwork, acțiuni colecție, YouTube facade
    layout/            header, footer, comutator limbă, banner demo
    providers/         i18n, auth, colecții, feature flags, PWA
    pwa/               card instalare, offline, service worker register
  data/                games.ts (bază RO), seeds/ (catalog extins, inclusiv dixit.ts),
                       content-en.ts (EN), localize.ts
  i18n/                dicționare RO/EN + server/client helpers
  lib/                 DB, auth, profil public, validare, notificări, Google/Resend/Twilio, ICS, fus orar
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

## Credențiale și platforme necesare pentru producție

- **Clerk** (cont + application): `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`; activare **Username** (obligatoriu pentru profil public); domeniul aplicației în allowed origins/domains. Poți reutiliza cheile Crystalica.
- **Google Cloud** (proiect + facturare dacă e necesar): activează **Google Calendar API**; creează fie OAuth Client (Web application) + refresh token (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`), fie Service Account cu cheie JSON (`GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`, opțional `GOOGLE_IMPERSONATE_EMAIL`) și partajează calendarul cu permisiunea de modificare; setează `GOOGLE_CALENDAR_ID`. Scope: `https://www.googleapis.com/auth/calendar.events`.
- **Resend** (cont + domeniu verificat): `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, opțional `RESEND_FROM_NAME`.
- **Twilio** (cont + număr SMS E.164): `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM_NUMBER`; pe trial, numerele destinatar trebuie verificate.
- **Găzduire aplicație**: URL public HTTPS în `APP_URL`, `DATABASE_PATH` pe disc persistent/volum pentru SQLite și backup, Node.js ≥ 22 (sau Docker/Compose).
- **Opțional Android/iOS**: `CAPACITOR_SERVER_URL`, Android SDK/JDK + keystore/cont Google Play, respectiv macOS/Xcode + certificat/provisioning Apple și cont App Store.

Fără aceste chei aplicația rulează în mod demo, iar canalele neconfigurate apar `skipped`.

---

## Note și limitări

- **Clerk / Crystalica**: izolarea metadatelor este acoperită de teste; totuși, dacă ambele aplicații sunt deschise simultan în același browser cu același cont Clerk, o salvare făcută de Crystalica pornind de la un `user.unsafeMetadata` vechi poate șterge temporar cheia `boardGameConn` (nu și invers). Reîncarcă pagina Crystalica înainte de a o folosi sau folosește un Clerk application separat pentru izolare totală.
- **Integrări externe**: fără chei, toate canalele sunt marcate „Neconfigurat” / `skipped`; aplicația rămâne utilizabilă. Google, Resend și Twilio necesită conturi și configurare proprie; costurile și limitele lor se aplică.
- **Android/iOS nativ**: proiectele și scripturile sunt incluse și sincronizate, dar compilarea nativă necesită Android SDK/JDK, respectiv macOS + Xcode; în acest mediu Linux s-au verificat doar `cap add/sync` și build-ul web/PWA/E2E.
- **PWA iOS**: notificările push web nu fac parte din aplicație; notificările serilor sunt trimise prin email/calendar/SMS către participanți. Offline-ul păstrează doar paginile vizitate deja și `/offline`.
- **Date**: în modul demo colecția stă în browserul curent; evenimentele stau în SQLite — fă backup la fișierul DB / volumul Docker.
