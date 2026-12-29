# Design System — BoardGameConn

The visual system is **playful neo-brutalist**: warm paper, thick ink outlines, hard offset shadows, strong accents and bold typography. It applies to all web pages; the Capacitor apps load the same interface.

## 1. Principles

1. **Clarity before decoration:** every screen has a clear title, a single primary goal and obvious actions.
2. **Tactile cards:** important surfaces are cards with a 2–3px border and hard shadow; no blur or gradients on components.
3. **Strong contrast:** dark text on paper/cream; saturated colours are reserved for accents and statuses.
4. **Hierarchy through typography:** Bricolage Grotesque for headings, DM Sans for body; uppercase only for short labels.
5. **Mobile first:** touch targets ≥ 44px, generous spacing, safe-area respected.
6. **Localised content:** all visible text goes through the RO/EN dictionaries; no hardcoded strings in components.

## 2. Colours (Tailwind tokens)

Defined in `src/app/globals.css` (`@theme`):

| Token | Hex | Use |
| --- | --- | --- |
| `ink` | `#1d1a16` | main text, borders, footer background |
| `ink-soft` | `#332e27` | paragraphs on light backgrounds |
| `paper` | `#f5ead2` | main page background |
| `cream` | `#fbf4e4` | card and input background |
| `forest` | `#1f4b3f` | primary action, links, focus |
| `forest-light` | `#2f6b5b` | green accents, positive status on dark |
| `terra` | `#d2552f` | secondary main accent, destructive actions |
| `terra-dark` | `#9f3215` | destructive hover, errors |
| `mustard` | `#e9b13a` | highlights, eyebrow, warm accents |
| `teal` | `#1c7f80` | informational accents |
| `berry` | `#9b2c52` | occasional accents |
| `muted` | `#5f574c` | secondary text, helpers |

The page background includes subtle radial gradients (mustard/teal) and a dot pattern; no other decorative backgrounds are added over cards.

## 3. Typography

- **Display:** Bricolage Grotesque — `--font-bricolage` variable, Tailwind class `font-display` (headings, brand, large numbers).
- **Body:** DM Sans — `--font-dm-sans` variable, `font-body` class (body text, forms, tables).
- Loaded with `next/font/google`, `latin` + `latin-ext` subsets, `display: swap`.
- Hierarchy: `.section-title` (3xl → 4xl → 2.6rem), bold `font-display` card titles, `.section-eyebrow` eyebrow, `.prose-copy` body, `.field-help` helper.

## 4. Shadows, borders, corners

- `--shadow-hard`: `6px 6px 0 0 #1d1a16` — large cards and primary buttons.
- `--shadow-hard-sm`: `3px 3px 0 0 #1d1a16` — small cards, inputs, small buttons.
- `--shadow-hard-lg`: `10px 10px 0 0 #1d1a16` — occasional hero elements.
- `--shadow-hard-paper` / `--shadow-hard-mustard` — shadows on dark backgrounds.
- Cards: `.neo-card` (3px border, `rounded-2xl` radius), `.neo-card-soft` (2px border, small shadow).
- Buttons: `.neo-btn` + variant; on hover it lifts 1px and the shadow grows, on active it drops and the shadow disappears.

## 5. Components and utility classes

| Class | Role |
| --- | --- |
| `.container-page` | max width 80rem, responsive padding + safe-area |
| `.neo-card`, `.neo-card-soft` | content containers |
| `.neo-btn`, `-primary`, `-secondary`, `-terra`, `-danger`, `-ghost`, `-sm` | buttons |
| `.chip-soft`, `.chip-ink`, `.chip-mustard`, `.chip-forest`, `.chip-terra` | labels/statuses |
| `.section-eyebrow`, `.section-title`, `.section-subtitle` | section header |
| `.field-label`, `.field-input`, `.field-help`, `.field-error` | forms |
| `.prose-copy`, `.link-inline` | long text and inline links |
| `.table-clean` | simple tables |
| `.skip-link` | skip to content |

### Buttons
- **Primary:** `.neo-btn neo-btn-primary` (forest background, paper text) — main action.
- **Secondary:** `.neo-btn neo-btn-secondary` (paper → mustard on hover) — alternative actions.
- **Terra:** `.neo-btn neo-btn-terra` — warm call-to-action.
- **Danger:** `.neo-btn neo-btn-danger` — cancel/delete; requires confirmation.
- **Ghost:** `.neo-btn neo-btn-ghost` — tertiary actions.
- All buttons have `disabled:opacity-60`, `cursor-pointer`, visible focus.

### Statuses and messages
- Notification statuses (`sent`, `failed`, `skipped`, `pending`) use pills with icon + text, never colour alone.
- Error messages are in `text-terra-dark`, linked to the field via `aria-describedby`/`aria-invalid`.
- Empty states have title + explanation + action (e.g. “No games found” + reset filters).

## 6. Layout and responsive

- Sticky header; content in `<main id="main">`, footer closed at the end.
- Tailwind breakpoints: `sm` 640px, `md` 768px, `lg` 1024px.
- Grids: catalogue cards `sm:grid-cols-2 xl:grid-cols-3` (or similar), detail pages with sidebar `lg:grid-cols-[minmax(0,1fr)_...]`.
- Footer: 5 columns on desktop (`brand`, `Explore`, `Plan`, `Integrations`, `Legal`), stacked on mobile.
- Legal page: intro card, then grid `lg:grid-cols-[260px_minmax(0,1fr)]` with sticky table of contents and numbered sections.
- Respect `env(safe-area-inset-*)` for notches and iOS bars.

## 7. Motion and interaction

- 150ms transitions on buttons/hover; no animations that delay action.
- `scroll-behavior: smooth` with `scroll-padding-top: 6rem` for anchors.
- Global visible focus: `outline: 3px solid forest; outline-offset: 2px`.
- Respect `prefers-reduced-motion` for decorative animations (if added later).

## 8. Accessibility

- One `h1` per page; consistent `h2`/`h3` hierarchy.
- Decorative icons have `aria-hidden="true"`; interactive ones have an accessible name.
- All inputs have `<label>`; checkboxes and radios have visible labels.
- Minimum AA contrast; colour is not the sole indicator.
- Links have descriptive text; avoid “click here”.
- Mobile menu and dialogs trap focus and close with Escape (where present).

## 9. Tone and content

- Friendly, direct voice in natural Romanian and idiomatic English.
- Correct Romanian diacritics (ă, â, î, ș, ț); no mixing of languages on the same page.
- Action labels in the second person (“Add to collection”, “Create event”).
- Clear demo statuses: “Not configured”, “Not sent”, without technical jargon in front of the user.
- Legal documents use a formal tone, clear numbering and an update date.

## 10. Do / Don't

**Do**
- Use existing tokens and classes before creating new styles.
- Keep thick borders and hard shadows for consistency.
- Test on mobile (including safe-area) and in both languages.
- Add new keys to both dictionaries (`ro.ts` and `en.ts`).

**Don't**
- Do not introduce gradients on buttons/cards or diffuse shadows.
- Do not hardcode text in components; use the dictionary.
- Do not use new colours without updating the tokens in `globals.css`.
- Do not remove focus outlines for aesthetics.
- Do not show full contact details to visitors (use the existing masking).
