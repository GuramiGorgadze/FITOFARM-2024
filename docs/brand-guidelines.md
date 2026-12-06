# FITOFARM-2024 Brand Guidelines v2.0

> Last updated: 2026-12-06
> Status: Active. Source of truth for the website (`client/src/styles/base/_tokens.scss` implements it).

## Quick Reference

| Element | Value |
|---------|-------|
| Primary Color | #1A5E1E (Forest 700) |
| Secondary Color | #CFE8D6 (Mint 200) |
| Accent Color | #D9A441 (Gold 400) |
| Primary Font | TBC Contractica (Regular + CAPS Black) |
| Fallback Font | Onest (only for glyphs TBC Contractica lacks: Cyrillic, №, arrows) |
| Voice | Calm, Precise, Caring, Georgian |
| Style | Flat, typographic, pharmacy-clear |

---

## 0. Brand Essence

FITOFARM-2024 is a Georgian pharmaceutical company that makes herbal dietary supplements
(Fitosed, Diabetol-1) from plants, at its own production site in the Tkibuli highlands.

- **Promise:** a natural path to peacefulness — "ბუნებრივი გზა სიმშვიდისკენ".
- **Proof we lead with:** 100% plant-based composition, every ingredient printed on the label,
  sold in the major Georgian pharmacy chains (Aversi, PSP, GPC, PharmaDepot), registered and
  certified in Georgia, made in Tkibuli.
- **The website should feel like the packaging:** a green box, a white label panel, heavy
  Georgian capitals, the composition printed plainly. It is a pharmacy product, not a lifestyle
  brand.

---

## 1. Color Palette

All colors come from the original identity (logo, packaging, first website). Tints and shades
marked *derived* exist only to meet contrast requirements.

### Primary Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Forest 900 | #123F14 | rgb(18,63,20) | Dark panels, footer, headline color on mint, hover of primary |
| Forest 700 | #1A5E1E | rgb(26,94,30) | Primary buttons, links, active navigation, key numbers |
| Forest 600 | #2F7D33 | rgb(47,125,51) | Secondary green (large text, icons) |
| Forest 500 | #2F8A4F | rgb(47,138,79) | Focus ring, non-text UI only (4.31:1 on white) |

### Secondary Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Mint 200 | #CFE8D6 | rgb(207,232,214) | Hero and feature bands (the original page background) |
| Mint 50 | #EFF8F1 | rgb(239,248,241) | Quiet surfaces: image panels, notices, table headers |
| Gold 400 | #D9A441 | rgb(217,164,65) | Accent on Forest 900 only: "-2024" in the wordmark, stars on dark |
| Gold 600 *(derived)* | #A8781F | rgb(168,120,31) | Rating stars on light backgrounds (3.91:1, icons only) |

### Neutral Palette

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Background | #FFFFFF | rgb(255,255,255) | Page background, cards, label panels |
| Ink | #17241A | rgb(23,36,26) | Headings and body text |
| Ink Muted *(derived)* | #4A5C4F | rgb(74,92,79) | Captions, meta text, table labels |
| Sage | #6B8F71 | rgb(107,143,113) | Form-field borders (3.63:1), dividers that must be visible |
| Line | #E2EBE4 | rgb(226,235,228) | Hairlines between rows, card borders (decorative) |

### Semantic Colors

| State | Hex | Usage |
|-------|-----|-------|
| Success | #1A5E1E | Confirmations (reuses Forest 700) |
| Caution | Mint 50 panel, Forest 700 icon, Ink text | The medical disclaimer (Gold 600 is never used for text: 3.91:1) |
| Error | #C4161C | Field errors, failed submissions (derived from the logo red) |
| Info | #1A5E1E | Informational notices |

### Proportion

- ~65% white and Mint 50 (calm, clinical base)
- ~30% greens and Mint 200 (identity: bands, buttons, headlines)
- ≤5% gold (the "-2024", stars, one accent rule)

### Accessibility

| Pair | Ratio | Level |
|------|-------|-------|
| Ink on White | 16.11:1 | AAA |
| Ink on Mint 200 | 12.40:1 | AAA |
| Ink Muted on White | 7.16:1 | AAA |
| Ink Muted on Mint 200 | 5.51:1 | AA |
| White on Forest 700 (buttons) | 7.88:1 | AAA |
| Forest 700 on White (links) | 7.88:1 | AAA |
| Forest 700 on Mint 200 | 6.07:1 | AA |
| White / Mint 50 on Forest 900 | 12.02 / 11.09:1 | AAA |
| Mint 200 on Forest 900 | 9.25:1 | AAA |
| Gold 400 on Forest 900 | 5.35:1 | AA |
| Error on White | 6.04:1 | AA |
| Sage (field border) on White | 3.63:1 | UI 3:1 |
| Gold 600 (stars) on White / Mint 50 / Mint 200 | 3.91 / 3.61 / 3.01:1 | UI 3:1 |
| Forest 500 (focus ring) on White / Mint 200 | 4.31 / 3.32:1 | UI 3:1 |
| Gold 400 (focus ring) on Forest 900 | 5.35:1 | UI 3:1 |

Never: Gold 400 on white (2.25:1), Forest 500 for text (4.31:1), Line as a field border (1.22:1).

---

## 2. Typography

### Font Stack

```css
--font-heading: 'TBC Contractica Caps', 'Onest Variable', system-ui, sans-serif; /* 900 */
--font-body: 'TBC Contractica', 'Onest Variable', system-ui, sans-serif;         /* 400 */
```

- **TBC Contractica Regular (400)** — all running text, navigation, form fields, tables.
- **TBC Contractica CAPS Black (900)** — headlines, buttons, labels, key numbers. It turns
  Georgian into heavy capitals (the packaging face); Latin keeps upper and lower case.
- **Onest (fallback)** — TBC Contractica has no Cyrillic. Onest comes second in both stacks,
  so the browser uses it only for the glyphs TBC lacks (Russian text, №, arrows). Its files are
  split by `unicode-range`, so a Georgian or English page downloads none of it unless it
  contains one of those glyphs.
- The family has two styles only. Hierarchy comes from size and the Regular/CAPS contrast;
  synthetic bold and italic are switched off (`font-synthesis: none`).
- Never apply `text-transform: uppercase` to Georgian: the browser converts it to Mtavruli code
  points, which CAPS Black does not contain. Latin and Cyrillic labels may be uppercased.
- Self-hosted (`client/public/fonts`, `@fontsource-variable/onest`); the two TBC files are
  preloaded.

### Type Scale

| Element | Size (Desktop) | Size (Mobile) | Font | Line Height |
|---------|----------------|---------------|------|-------------|
| Display (home H1) | 64px | 36px | CAPS Black | 1.05 |
| H1 (page title) | 48px | 28px (26px at 320px) | CAPS Black | 1.1 |
| H2 | 40px | 28px (26px at 320px) | CAPS Black | 1.1 |
| H3 | 26px | 22px | CAPS Black | 1.2 |
| H4 / Label | 14px | 14px | CAPS Black | 1.3 |
| Lead | 20px | 18px | Regular | 1.6 |
| Body | 17px | 17px | Regular | 1.65 (Georgian 1.7) |
| Small | 15px | 15px | Regular | 1.5 |
| Caption | 14px | 14px | Regular | 1.45 |

- Body text measure: 60–70 characters (`max-width: 65ch`).
- Long compound words in page titles get a soft hyphen in the locale files (`\u00AD`, as in
  "Geschäfts\u00ADbedingungen"), so a phone breaks them at the right place. Headings also
  carry `overflow-wrap: break-word` as a safety net.
- Numbers that line up (phones, volumes, ratings, prices): `font-variant-numeric: tabular-nums`.
- Latin/Cyrillic labels: uppercase, letter-spacing 0.06em. Georgian labels: no transform,
  letter-spacing 0.02em.

---

## 3. Logo Usage

### Variants

| Variant | File | Use Case |
|---------|------|----------|
| Mark | client/src/assets/logo.webp | Header, footer, favicon, product label |
| Mark + wordmark | Mark + "ფიტოფარმ-2024" set in CAPS Black | Header, footer |

The logo's own red (#E81820) and greens (#009040, #80B880) appear only inside the mark.

The wordmark is typeset, not drawn: the name in CAPS Black, "-2024" in Forest 700 on light
backgrounds and Gold 400 on Forest 900.

### Clear Space

Minimum clear space = one quarter of the mark's height on every side.

### Minimum Size

| Context | Minimum Width |
|---------|---------------|
| Digital - Mark + wordmark | 140px |
| Digital - Mark | 24px |

### Don'ts

- Don't recolor the mark or place it on Mint 200 without its white tile
- Don't rotate, skew, outline or add shadows to the mark
- Don't put the mark on photographs
- Don't rebuild the mark as an illustration or reuse its heart as decoration

---

## 4. Voice & Tone

### Brand Personality

| Trait | Description |
|-------|-------------|
| **Calm** | We sell peace of mind; the copy never shouts |
| **Precise** | Doses, volumes and composition are stated exactly |
| **Caring** | Plain words for people who are unwell or worried |
| **Georgian** | Proud of Tkibuli and Georgian nature, without folklore clichés |

### Voice Chart

| Trait | We Are | We Are Not |
|-------|--------|------------|
| Calm | Reassuring, unhurried | Sleepy, vague |
| Precise | Factual, specific | Clinical jargon without explanation |
| Caring | Warm, respectful | Sentimental, patronizing |
| Georgian | Local, rooted | Touristic, kitsch |

### Tone by Context

| Context | Tone | Example |
|---------|------|---------|
| Product | Factual first | "Drops for oral use. 25 ml." |
| Marketing | Quiet confidence | "A natural path to peacefulness." |
| Medical caution | Clear, responsible | "Consult a doctor before use." |
| Error messages | Calm, solution-focused | "Please enter a valid email address." |
| Success | Brief, warm | "Thank you for your rating!" |

### Prohibited Terms

| Avoid (and why) |
|-----------------|
| "Cure", "miracle", "guaranteed": supplements make no curative claims |
| "Revolutionary", "best-in-class": overselling, unverifiable |
| "Detox", "superfood": wellness clichés |
| "100% safe": no medical product is |

---

## 5. Imagery Guidelines

### Photography Style

- **Subjects:** the real products, the real production line, the real place (Tkibuli)
- **Lighting:** natural daylight
- **Color treatment:** none beyond correction; greens must stay true to the packaging
- **Composition:** product centered with breathing room; shown in plain rectangles (4px radius)

### Illustrations

- None. No drawn bottles, botanical clip-art, mountains, seals or decorative waves.
- A product without a photo is shown as a **label panel**: the packaging layout set in type
  (Latin name, Georgian name in CAPS Black, composition, volumes, the mark).

### Icons

- Bootstrap Icons, outline style, 1em–1.25em, `currentColor`
- Functional only (phone, mail, location, external link, arrows, menu); never decorative
- Decorative icons get `aria-hidden="true"`; icon-only buttons get an accessible name

---

## 6. Design Components

Flat design: solid color planes, 1px hairlines, no shadows, no gradients, no textures.

### Buttons

| Type | Background | Text | Border | Border Radius |
|------|------------|------|--------|---------------|
| Primary | #1A5E1E → hover #123F14 | #FFFFFF | none | 4px |
| Secondary | Transparent → hover #EFF8F1 | #1A5E1E | 2px #1A5E1E | 4px |
| On dark | #FFFFFF → hover #CFE8D6 | #123F14 | none | 4px |
| Text link | none | #1A5E1E, underlined | none | — |

Buttons are 48px high (44px compact, in product cards), CAPS Black 15px (14px compact).

### Touch Targets

Anything tapped on its own is at least 44px tall (`--tap-target`, `@include tap-target`):
buttons, navigation, footer links, phone numbers, the contents list, the breadcrumb. Links
inside a sentence are exempt; a card title is exempt because its "Read more" button goes to
the same page.

### Fields

48px high, white, 1px Sage border, 4px radius; focus: 3px Forest 500 outline; error: Error
border plus a message under the field.

### Section Contexts

A section takes one of three grounds by class. Each re-maps the semantic tokens, so the
components inside need no variants of their own.

| Class | Ground | What changes |
|-------|--------|--------------|
| (none) | White | The default |
| `.is-brand` | Mint 200 | Headings in Forest 900, hairlines darker |
| `.is-subtle` | Mint 50 | Hairlines in Mint 200 |
| `.is-inverse` | Forest 900 | Text Mint 50 / Mint 200, links white, stars and focus ring Gold 400 |

### Label Panel

The packaging face set in type (`ProductLabel.jsx`): white panel, a 14px Forest 700 band on
top, the Latin name in spaced capitals, the Georgian name in CAPS Black (Forest 700), the
form, "Composition" and its list, then the volumes and the mark. It stands in for a photo
and, on the home page, shows every ingredient. A long list runs in two columns only when
the panel itself is at least 25rem wide (a container query), so a German compound such as
"Lebensmittelzusatzstoff" always fits.

### Product Cards

- **Row** (products page): photo or label panel beside the text, 5:7; on phones the photo is
  a square above the text.
- **Stacked** (home): label panel above the text; neighbouring cards share rows through CSS
  subgrid, so their panels and texts line up.
- Each card: form · volume, the name, a short description, the rating, then "Read more"
  (primary) and "Where to buy" (secondary).

### Facts Strip

Three plain facts after the home hero (100% plant-based, 30 years, the number of pharmacy
chains): the number in CAPS Black, Forest 700, its label in Ink Muted. Three across from
768px; on phones each fact is one row, number left.

### Contents List

Beside long documents (terms, privacy, the product leaflet): a Mint 50 box on phones, a
sticky column from 1024px. Each entry has a 2px left rule in Mint 200 that turns Forest 700
for the section in view.

### Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| 1 | 4px | Icon gaps |
| 2 | 8px | Compact elements |
| 3 | 12px | Field padding |
| 4 | 16px | Standard spacing |
| 6 | 24px | Grid gutter, card padding (mobile) |
| 8 | 32px | Card padding |
| 12 | 48px | Block spacing |
| 16 | 64px | Section padding (mobile) |
| 24 | 96px | Section padding (desktop) |

### Border Radius

| Element | Radius |
|---------|--------|
| Buttons, fields, cards, images, panels | 4px |
| Scrollbar thumb | full |

### Layout

- 12-column grid, max width 1200px, 24px gutters (20px on phones)
- Left-aligned text; headings sit on the grid, never centered stacks of eyebrow + title + lead
- Sections are separated by background color bands or a 1px hairline, never by decorative shapes

### Motion

- Color, background and border transitions only: 150ms ease (state-and-variants spec)
- No scroll reveals, parallax, rotating or floating elements
- The one animation: the thin progress line on the loading screen
- `prefers-reduced-motion`: transitions off, smooth scrolling off, the progress line shown full
  and still

---

## 7. Visual Don'ts (lessons from v1)

| Avoid | Reason |
|-------|--------|
| Cream "paper" backgrounds, grain | Generic wellness look; not our palette |
| Serif display fonts, italics | Our face is TBC Contractica |
| Eyebrow labels with leaf icons above every heading | Template pattern, adds noise |
| Arch-shaped image masks, rotating badges | Decoration that says nothing |
| Mountain ridges, waves between sections | Ornament instead of structure |
| Drawn product bottles and herb clip-art | Fake; we have the real packaging |
| Soft shadows and hover lift on cards | Not flat; feels like a template |
| Pill chips with icons for every ingredient | Clutter; list ingredients as text |
| Fade-in on scroll for every block | Slows reading, adds nothing |

---

## Changelog

| Version | Date | Changes |
|---------|------|---------|
| 2.0 | 2026-12-06 | Flat redesign on the original identity: TBC Contractica, original greens, mint and gold |
| 1.0 | 2024 | Original website identity |
