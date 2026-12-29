# Design System — BoardGameConn

Sistemul vizual este **neo-brutalist jucăuș**: hârtie caldă, chenare groase cerneala, umbre dure offset, accente puternice și tipografie groasă. Se aplică tuturor paginilor web; aplicațiile Capacitor încarcă aceeași interfață.

## 1. Principii

1. **Claritate înainte de decor:** fiecare ecran are un titlu clar, un singur scop principal și acțiuni evidente.
2. **Carduri tactile:** suprafețele importante sunt carduri cu chenar 2–3px și umbră dură; fără blur sau gradiente pe componente.
3. **Contrast puternic:** text închis pe hârtie/crem; culorile saturate sunt rezervate accentelor și statusurilor.
4. **Ierarhie prin tipografie:** Bricolage Grotesque pentru titluri, DM Sans pentru corp; majuscule doar pentru etichete scurte.
5. **Mobil first:** ținte de atingere ≥ 44px, spațiere generoasă, safe-area respectată.
6. **Conținut localizat:** toate textele vizibile trec prin dicționarele RO/EN; fără string-uri hardcodate în componente.

## 2. Culori (tokens Tailwind)

Definite în `src/app/globals.css` (`@theme`):

| Token | Hex | Folosire |
| --- | --- | --- |
| `ink` | `#1d1a16` | text principal, chenare, fundal footer |
| `ink-soft` | `#332e27` | paragrafe pe fundal deschis |
| `paper` | `#f5ead2` | fundal principal pagină |
| `cream` | `#fbf4e4` | fundal carduri și inputuri |
| `forest` | `#1f4b3f` | acțiune primară, linkuri, focus |
| `forest-light` | `#2f6b5b` | accente verzi, status pozitiv pe închis |
| `terra` | `#d2552f` | accent principal secundar, acțiuni distructive |
| `terra-dark` | `#9f3215` | hover destructive, erori |
| `mustard` | `#e9b13a` | evidențiere, eyebrow, accente calde |
| `teal` | `#1c7f80` | accente informaționale |
| `berry` | `#9b2c52` | accente ocazionale |
| `muted` | `#5f574c` | text secundar, helper |

Fundalul paginii include gradiente radiale subtile (mustard/teal) și un model de puncte; nu se adaugă alte fundaluri decorative peste carduri.

## 3. Tipografie

- **Display:** Bricolage Grotesque — variabila `--font-bricolage`, clasă Tailwind `font-display` (titluri, brand, cifre mari).
- **Body:** DM Sans — variabila `--font-dm-sans`, clasă `font-body` (text curent, formulare, tabele).
- Încărcate cu `next/font/google`, subseturi `latin` + `latin-ext`, `display: swap`.
- Ierarhie: `.section-title` (3xl → 4xl → 2.6rem), titluri card `font-display` bold, eyebrow `.section-eyebrow`, corp `.prose-copy`, helper `.field-help`.

## 4. Umbre, chenare, colțuri

- `--shadow-hard`: `6px 6px 0 0 #1d1a16` — carduri mari și butoane primare.
- `--shadow-hard-sm`: `3px 3px 0 0 #1d1a16` — carduri mici, inputuri, butoane mici.
- `--shadow-hard-lg`: `10px 10px 0 0 #1d1a16` — elemente hero ocazionale.
- `--shadow-hard-paper` / `--shadow-hard-mustard` — umbre pe fundal închis.
- Carduri: `.neo-card` (border 3px, radius `rounded-2xl`), `.neo-card-soft` (border 2px, umbră mică).
- Butoane: `.neo-btn` + variantă; la hover se ridică 1px și umbra crește, la active coboară și umbra dispare.

## 5. Componente și clase utilitare

| Clasă | Rol |
| --- | --- |
| `.container-page` | lățime maximă 80rem, padding responsive + safe-area |
| `.neo-card`, `.neo-card-soft` | containere de conținut |
| `.neo-btn`, `-primary`, `-secondary`, `-terra`, `-danger`, `-ghost`, `-sm` | butoane |
| `.chip-soft`, `.chip-ink`, `.chip-mustard`, `.chip-forest`, `.chip-terra` | etichete/statusuri |
| `.section-eyebrow`, `.section-title`, `.section-subtitle` | antet de secțiune |
| `.field-label`, `.field-input`, `.field-help`, `.field-error` | formulare |
| `.prose-copy`, `.link-inline` | text lung și linkuri în text |
| `.table-clean` | tabele simple |
| `.skip-link` | acces rapid la conținut |

### Butoane
- **Primar:** `.neo-btn neo-btn-primary` (fundal forest, text paper) — acțiunea principală.
- **Secundar:** `.neo-btn neo-btn-secondary` (paper → mustard la hover) — acțiuni alternative.
- **Terra:** `.neo-btn neo-btn-terra` — call-to-action cald.
- **Danger:** `.neo-btn neo-btn-danger` — anulare/ștergere; cere confirmare.
- **Ghost:** `.neo-btn neo-btn-ghost` — acțiuni terțiare.
- Toate butoanele au `disabled:opacity-60`, `cursor-pointer`, focus vizibil.

### Statusuri și mesaje
- Statusuri de notificare (`sent`, `failed`, `skipped`, `pending`) folosesc pastile cu iconiță + text, niciodată doar culoare.
- Mesajele de eroare sunt în `text-terra-dark`, asociate câmpului prin `aria-describedby`/`aria-invalid`.
- Stările goale au titlu + explicație + acțiune (ex. „Niciun joc găsit” + resetare filtre).

## 6. Layout și responsive

- Header lipicios; conținut în `<main id="main">`, footer închis la final.
- Breakpoints Tailwind: `sm` 640px, `md` 768px, `lg` 1024px.
- Griduri: carduri catalog `sm:grid-cols-2 xl:grid-cols-3` (sau similar), pagini detaliu cu sidebar `lg:grid-cols-[minmax(0,1fr)_...]`.
- Footer: 5 coloane pe desktop (`brand`, `Explore`, `Plan`, `Integrations`, `Legal`), stivuite pe mobil.
- Pagina legală: card intro, apoi grid `lg:grid-cols-[260px_minmax(0,1fr)]` cu cuprins sticky și secțiuni numerotate.
- Se respectă `env(safe-area-inset-*)` pentru notch-uri și bare iOS.

## 7. Mișcare și interacțiune

- Tranziții 150ms pe butoane/hover; fără animații care să întârzie acțiunea.
- `scroll-behavior: smooth` cu `scroll-padding-top: 6rem` pentru ancore.
- Focus vizibil global: `outline: 3px solid forest; outline-offset: 2px`.
- Se respectă `prefers-reduced-motion` pentru animații decorative (dacă sunt adăugate ulterior).

## 8. Accesibilitate

- Un singur `h1` pe pagină; ierarhie `h2`/`h3` consecventă.
- Iconițele decorative au `aria-hidden="true"`; cele interactive au nume accesibil.
- Toate inputurile au `<label>`; checkbox-urile și radiourile au etichete vizibile.
- Contrast minim AA; nu se folosește culoarea ca unic indicator.
- Linkuri cu text descriptiv; evită „click aici”.
- Meniul mobil și dialogurile prind focusul și se închid cu Escape (unde există).

## 9. Ton și conținut

- Voce prietenoasă, directă, în română naturală și engleză idiomatică.
- Diacritice românești corecte (ă, â, î, ș, ț); fără amestec de limbi în aceeași pagină.
- Etichete de acțiune la persoana a II-a („Adaugă în colecție”, „Creează evenimentul”).
- Statusuri demo clare: „Neconfigurat”, „Netrimis”, fără jargon tehnic în fața utilizatorului.
- Documentele legale au ton formal, numerotare clară și dată de actualizare.

## 10. Do / Don't

**Da**
- Folosește tokenii și clasele existente înainte de a crea stiluri noi.
- Păstrează chenarele groase și umbrele dure pentru consistență.
- Testează pe mobil (inclusiv safe-area) și în ambele limbi.
- Adaugă chei noi în ambele dicționare (`ro.ts` și `en.ts`).

**Nu**
- Nu introduce gradiente pe butoane/carduri sau umbre difuze.
- Nu hardcoda texte în componente; folosește dicționarul.
- Nu folosi culori noi fără actualizarea tokenilor din `globals.css`.
- Nu elimina contururile de focus pentru estetică.
- Nu afișa date de contact complete vizitatorilor (folosește mascarea existentă).
