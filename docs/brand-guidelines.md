# FITOFARM-2024 Brand Guidelines v4.0

> Last updated: 2026-12-09
> Status: Active. Source of truth for the website (`client/src/styles/base/_tokens.scss` implements it).

## Quick Reference

| Element | Value |
|---------|-------|
| Brand green | #009444 (the logo green) |
| Action green | #00803C (buttons, links, small green text) |
| Deep green | #005226 (the contact band) |
| Ground | #F0F9F4 graph paper, #CEE9D9 footer |
| Accent | #FBBC05 (the gold bar under titles, stars) |
| Fonts | TBC Contractica Regular + TBC Contractica CAPS Black; Onest Cyrillic for Russian |
| Voice | Calm, Precise, Caring, Georgian |
| Style | The first website's look, made with more care: graph paper, hard offset shadows, rounded pills |
| Motion | Quiet: blocks rise into place as they scroll in; none of it with reduced motion |
| Addresses | Georgian at `/`, the other languages under `/en`, `/ru`, `/de` |

---

## 0. Brand Essence

FITOFARM-2024 is a Georgian pharmaceutical company that makes herbal dietary supplements
(Fitosed, Diabetol-1) from plants, at its own production site in Tkibuli.

- **Promise:** a natural path to peacefulness — "ბუნებრივი გზა სიმშვიდისკენ".
- **Proof we lead with:** plant-based composition, every ingredient on the label, sold in the
  major Georgian pharmacy chains (Aversi, PSP, GPC, PharmaDepot), made in Tkibuli.
- **Where the look comes from:** the first website (2024). Its design idea was taken from
  seo.ge: a pale graph-paper ground, white blocks with a hard dark shadow set off down-right,
  rounded pill buttons, short green lines before small labels, a gold bar under centred titles,
  a dark green band for the contact details and a mint footer with a dot grid. That site is the
  reference for every page; seo.ge itself could not be opened while v3 was made.
- **Structure is fixed:** each page keeps the sections of the first website, in the same order
  (section 8). A redesign changes how they look, not what they are.

---

## 1. Color Palette

Every green is the logo's own hue (148°). The logo colours are sampled from `logo.webp`;
darker shades of the same hue exist only where text needs more contrast.

### Logo colours

| Name | Hex | Usage |
|------|-----|-------|
| Green 600 (logo) | #009444 | Lines (eyebrow, nav underline, bullets), icons, the "-2024", large green text, focus ring |
| Green 300 (logo leaf) | #84B887 | Lines and icons on the deep band; one of the eyebrow dots; every fourth leaflet number |
| Red 500 (logo heart) | #ED1C24 | The mark; outside it only as one small dot among the eyebrow dots |

### Shades of the logo green

| Name | Hex | Usage |
|------|-----|-------|
| Green 700 | #00803C | Buttons, links, small green text (eyebrows, the home lead) |
| Green 800 | #006630 | Button hover, small green text on the Mint 200 footer |
| Green 900 | #005226 | The contact band behind the addresses and phones |

### Grounds

| Name | Hex | Usage |
|------|-----|-------|
| Mint 50 | #F0F9F4 | Graph-paper sections (`.is-ground`), fields |
| Mint 100 | #DCEAE2 | The graph-paper lines (47px squares) |
| Mint 200 | #CEE9D9 | The footer (`.is-mint`) |
| Mint 400 | #A4CCB5 | The footer's dot grid (24px) |
| White | #FFFFFF | Cards, the reviews section, the product leaflet |

### Gold

| Name | Hex | Usage |
|------|-----|-------|
| Gold 400 | #FBBC05 | The bar under titles, stars, the "-2024" and labels on the deep band, icon and number tiles (Ink 900 sign) |
| Gold 700 | #A87800 | Large numerals on white (01, 02, 03), empty-star outlines in the rating input |

### Neutrals

| Name | Hex | Usage |
|------|-----|-------|
| Ink 900 | #131418 | Titles |
| Ink 800 | #2D2F32 | The hard shadow block |
| Ink 700 | #44474D | Running text |
| Ink 500 | #64676C | Secondary text: dates, counts, captions |

### The statutory notice

The medical disclaimer keeps the first website's pale yellow slip: Cream 50 #FFFCE4 ground,
Sand 300 #ECDAB2 border, Umber 800 #403C2E text, Amber 600 #C9922B icon (decorative; the
text starts with the word "Warning").

### Semantic

| State | Value |
|-------|-------|
| Success | Green 700 |
| Error | Red 700 #C4161C (from the heart red) |
| Decorative | Red 700 also fills every third icon or number tile, with a white sign |
| Highlight (active menu row, contents entry) | Gold 400 at 16% |

### Proportion

- ~70% Mint 50 graph paper and white
- ~25% greens: buttons, lines, the band, the footer
- ≤5% gold: the bars under titles, stars, the "-2024" on the band

### Accessibility

| Pair | Ratio | Level |
|------|-------|-------|
| Ink 900 on White / Mint 200 | 18.41 / 14.27:1 | AAA |
| Ink 700 (text) on White / Mint 50 / Mint 200 | 9.32 / 8.68 / 7.22:1 | AAA |
| Ink 500 on White / Mint 50 | 5.68 / 5.29:1 | AA |
| White on Green 700 (buttons), Green 700 on White (links) | 5.06:1 | AA |
| Green 700 on Mint 50 | 4.71:1 | AA |
| White on Green 800 (button hover) | 7.14:1 | AAA |
| Green 800 on Mint 200 (footer) | 5.53:1 | AA |
| White / Mint 200 on Green 900 (band) | 9.40 / 7.29:1 | AAA |
| Gold 400 on Green 900 | 5.50:1 | AA |
| Green 300 on Green 900 (lines, icons) | 4.11:1 | UI 3:1 |
| Logo green on White / Mint 50 / Mint 200 | 3.95 / 3.68 / 3.06:1 | Large text and UI only |
| Gold 700 on White / Mint 50 | 3.92 / 3.66:1 | Large text and UI only |
| Umber 800 on Cream 50 (notice) | 10.66:1 | AAA |
| Red 700 on White (errors), White on Red 700 (tiles) | 6.04:1 | AA |
| Ink 900 on Gold 400 / Green 300 (tiles) | 10.78 / 8.05:1 | AAA |

Never: the logo green for small text (use Green 700 or 800), Gold 400 for text on light grounds
(1.71:1), the heart red for text, buttons or states (errors use Red 700).

The logo's four colours (green, leaf, heart, gold) may meet only in small decorative marks: the
four eyebrow dots, and icon or number tiles that take them in turn. They never carry meaning.

---

## 2. Typography

### Font stack

```css
--font-family-caps: 'TBC Contractica Caps', 'Onest Cyrillic', system-ui, sans-serif; /* 900 */
--font-family-text: 'TBC Contractica', 'Onest Cyrillic', system-ui, sans-serif;      /* 400 */
```

- **CAPS Black** — page and section titles, the wordmark, product names, card titles, big
  numerals (the score, 404, 01–03). It turns Georgian into heavy capitals.
- **Regular** — everything else. As on the first website, small bold text (eyebrows, buttons,
  footer titles, field labels, `strong`) is the Regular emboldened at weight 700
  (`font-synthesis: weight`); italics are never faked.
- **Onest Cyrillic** — TBC Contractica has no Cyrillic. Onest (OFL) comes second in both
  stacks and is limited by `unicode-range` to Russian letters, № and a few signs, so Latin and
  digits stay TBC. It is self-hosted as three static cuts matched to the TBC style each one
  stands in for: Text (weight 330, TBC Regular's stroke; Onest 400 is ~15% darker), Bold (540,
  the emboldened Regular) and Black (900, CAPS Black), with `size-adjust` 96 / 97 / 102% so
  Russian sits at TBC's x-height and "ФИТОФАРМ-2024" keeps one line.
- Never apply `text-transform: uppercase` to Georgian: the browser would switch to Mtavruli
  code points the fonts lack. Latin and Cyrillic labels are uppercased with 0.06em tracking.

### Type scale

| Role | Size | Font | Line height |
|------|------|------|-------------|
| H1 (page title) | 26px at 320px → 56px | CAPS Black | 1.1 |
| Home name ("ფიტოფარმ-2024") | fitted to the column, 32–112px | CAPS Black | 1 |
| Header tagline | fitted to the wordmark, 7–13px | Regular | 1.2 |
| H2 | 26 → 40px | CAPS Black | 1.1 |
| H3, card titles | 18 → 22px | CAPS Black | 1.2 |
| Lead | 18 → 24px | Regular | 1.45–1.55 |
| Body | 17px | Regular | 1.65 |
| Small | 15px | Regular | 1.5 |
| Caption | 14px | Regular | 1.45 |
| Label, eyebrow | 13px | Regular 700 | 1.35 |
| Button | 15 → 16px | Regular 700 | 1 |

- Body text measure: about 65 characters.
- Long compound words in page titles carry a soft hyphen in the locale files (`­`).
- Two-tone titles: in the locale files the words between asterisks (`"About *Us*"`) are set
  in the logo green by `<Accent>`; one accent per title, at its end, on large text only.
- Numbers that line up (phones, volumes, ratings): `font-variant-numeric: tabular-nums`.

---

## 3. Logo Usage

| Variant | Use |
|---------|-----|
| Mark (`client/src/assets/logo.webp`) | Header, footer, contact band (on a white tile), favicon, product label |
| Mark + typeset wordmark | Header, footer, contact band |

The wordmark is typeset: the name in CAPS Black, "-2024" in the logo green on light grounds
and in Gold 400 on the deep band. In the header the tagline under it is fitted to the name's
width; on the narrowest phones, where it would fall under 7px, it closes up its letter-spacing
instead.

- Clear space: a quarter of the mark's height on every side. Minimum: 24px (mark), 140px
  (mark + wordmark).
- Don't recolour, rotate, outline or add shadows to the mark; on the deep band it sits on a
  white tile; don't reuse the heart as decoration.

---

## 4. Voice & Tone

| Trait | We are | We are not |
|-------|--------|------------|
| Calm | Reassuring, unhurried | Sleepy, vague |
| Precise | Factual: doses, volumes, composition | Jargon without explanation |
| Caring | Warm, respectful | Sentimental, patronizing |
| Georgian | Proud of Tkibuli and Georgian nature | Touristic, kitsch |

| Context | Example |
|---------|---------|
| Product | "Drops for oral use. 25 ml." |
| Marketing | "A natural path to peacefulness." |
| Medical caution | "Consult a doctor before use." |
| Errors | "Please enter a valid email address." |
| Success | "Thank you for your rating!" |

Avoid "cure", "miracle", "guaranteed", "revolutionary", "detox", "superfood", "100% safe".

---

## 5. Imagery

- **Photographs:** the real products, the real pharmacy shelf, the real place. Portrait product
  photos keep their 528:730 format; never crop the bottle.
- In a product card the photo sits inset 16px with 12px corners; elsewhere a photo sits in a
  frame with the hard shadow (`.media-frame`).
- **No photo:** the product shows its **label panel** — the packaging set in type (green band,
  Latin name, the name in CAPS Black sized to the panel's width, form, composition, volumes and
  the mark). It fills the same portrait frame as a photo.
- **Icons:** Bootstrap Icons, `currentColor`, functional only; decorative icons are
  `aria-hidden`, icon-only buttons have an accessible name.
- No drawn bottles, herb clip-art, mountains or waves. The few ornaments are typographic or
  flat: the faint sprig pattern on the contact band, the quote marks, the eyebrow dots and the
  hero's light (section 6).

---

## 6. Visual Language

The motifs of the first website, each with one job:

| Motif | Spec | Where |
|-------|------|-------|
| Graph paper | Mint 50 with 1px Mint 100 lines every 47px | Page grounds (`.is-ground`) |
| Hard shadow | A flat Ink 800 block offset 5 / 8 / 10px down-right, no blur | Cards, photos, buttons, forms |
| Lift | On hover a block rises 3px, its shadow grows by 3px and turns logo green, its corners swap | Cards, photos, tiles |
| Leaf corners | 24px and 8px on opposite corners | Cards, frames, the score |
| Pills | Full radius | Buttons, rating badges, the language switch, map links |
| Eyebrow | A 30px × 3px logo-green line, then a 13px bold label in Green 700 | Above titles, footer column titles |
| Gold bar | 72 × 5px, Gold 400, rounded | Under centred titles |
| Call tab | A Green 700 tab hanging from the header's lower edge, right | Every page |
| Contact band | Green 900 with a faint sprig pattern, addresses and phones, gold labels | Home |
| Mint footer | Mint 200 with a 24px dot grid, five columns, gold bar over the credits | Every page |
| Two-tone title | The closing word of a title in the logo green (`*…*` in the locale files) | Home reviews, About, Products, Ratings |
| Eyebrow dots | Four 6px dots ahead of the line, 4px apart: Green 600, Green 300, Red 500, Gold 400 | The reviews eyebrow |
| Quote mark | A 128px "”" in CAPS Black, logo green at 10%, lower right, its foot cut by the card | Review cards |
| Pull quote | 20px text in the title colour after a hanging 72px logo-green "“" | About, the second paragraph of "Who we are" |
| Icon tiles | 44px, 8px radius, 3px hard shadow; Green 700, Gold 400, Red 700 in turn | About, the three reasons |
| Number tiles | 28px, the leaflet's 01, 02 …; Green 700, Red 700, Gold 400, Green 300 in turn | The product leaflet |
| Motto | "Nature • Quality • Care", 12px bold, running up the hero's left edge after a green line | Home, from 1280px |
| Light | Two faint pools on the hero's paper: logo green at 11% by the photo, gold at 12% under the words | Home hero only |
| Social circles | 36px outlined circles, filled Green 700 on hover | Footer |

Soft shadows (`0 8px 24px` at 6%) are kept for small repeated items only: review cards, the
rating pill, the score.

---

## 7. Components

### Buttons

| Type | Background | Text | Border | Shadow |
|------|------------|------|--------|--------|
| Primary | Green 700 → hover Green 800 | White | 2px, same as background | 5px Ink 800 → hover Green 800 |
| Outline | White | Green 700 | 2px Green 700 | 5px Ink 800 |

Pill shaped, 48px high (44px small), label in Regular 700. Hover moves the button 2px up-left
and nudges its arrow; press moves it 2px down-right.

### Touch targets

Anything tapped on its own is at least 44 × 44px: buttons, navigation, footer links, phone
numbers, language options. Where a link must stay visually small (the call tab, one-line
addresses on the band, the 36px pills of the language switch) an invisible `::after` extends its
hit area. The switch's options are 44px wide from about 1230px and 38px at 1024px, where the
header is full. Links inside sentences are exempt.

### Language switch

From 1024px the header shows the four languages as a pill: KA · EN · RU · DE, 12px bold, a Green
700 marker with a 2px hard shadow that slides to the current one (450ms). Each option is a link to
the same page in that language, with its full name for screen readers. Below 1024px the flag
menu stays.

### Contact lines

In the contact band and the address lists every icon sits in one 20px column
(`--address-icon`), so phones, e-mail and addresses start at the same x. Labels before wrapped
text (eyebrows, numbers, icons) align with its first line.

### Fields

Mint 50 fill, 1px Ink 16% border, 8px radius; hover: logo-green border; focus: white fill and a
3px logo-green outline 3px out; error: Red 700 border and a message under the field.

### Cards

- **Product card:** white, hairline, leaf corners, 8px hard shadow and lift; the portrait photo
  or label panel inset at the top, then the name (the link, stretched over the card), volume,
  rating and a "Read more" pill.
- **Review card:** white, hairline, leaf corners, soft shadow; avatar initial, name, date, stars.
- **Form card** (contact, rating, login): white, 10px hard shadow, lifts while in use.

### Product details

- **Spec table:** white, alternate rows on Mint 50, labels in Ink 500 with a dividing rule;
  the status row in bold. On phones each label sits above its value.
- **Pharmacy tiles:** white tiles with the chain's logo, 5px hard shadow and lift.
- **Office card:** pin, "View on map", arrow; 8px hard shadow.

### Contents list (terms, privacy)

A white card with a 3px gold top edge, sticky from 1024px; the entry in view gets the gold
highlight and a gold left mark.

### Section contexts

| Class | Ground | What changes |
|-------|--------|--------------|
| (none) | White | The default |
| `.is-ground` | Graph paper | — |
| `.is-mint` | Mint 200 + dots | Text in Ink 700, small green text in Green 800 |
| `.is-inverse` | Green 900 | Text white / Mint 200, labels and focus ring Gold 400, lines Green 300 |

### Spacing, radius, layout

- Spacing: a 4px base (4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96px).
- Radius: 4px (small marks), 8px (fields, notice, label panel), 24px (the large leaf corner), full
  (pills).
- Layout: content up to 1200px, gutters 20px on phones growing to 56px; text is left-aligned,
  section titles are centred under an eyebrow with the gold bar.

### Motion

The page settles into place; nothing performs. All of it is CSS on a few attributes and one
small hook (`useReveal`), and none of it holds content back.

| Kind | What moves | Timing |
|------|------------|--------|
| Interface | Underlines grow from the left, menus drop in, buttons lift, the language marker slides, the loader's rings turn | 150–450ms, ease-out |
| Entrances | Blocks rise 20px and fade in as they scroll into view; cards land as their shadow grows; photos are uncovered from the bottom while the picture settles from 108%; gold bars and eyebrow lines draw out (centred bars from the middle) | 700ms (photos 1s, picture 1.4s); blocks that arrive together follow in reading order, 90ms apart |
| Scroll-linked | The header takes a soft shadow over the first 96px and a 2px logo-green line that grows with the page; the About production photo drifts inside its frame | Tied to scrolling (`animation-timeline`) where the browser supports it; elsewhere the header keeps its plain edge |
| Ambient | The hero's light pools drift | 22s, back and forth |
| Hover | Product photos zoom 5% inside their frame | 700ms |

- Mark a block with `data-reveal`: empty for text, `card`, `photo` or `line`. `useReveal`
  reveals it when it enters the viewport; what is in the first screen appears as the loader
  lifts. Print and reduced motion show everything at once.
- Tokens: `--duration-fast` 150ms, `--duration-base` 250ms, `--duration-reveal` 700ms,
  `--duration-reveal-slow` 1s, `--duration-settle` 1.4s, `--reveal-distance` 20px,
  `--reveal-stagger` 90ms, `--ease-out` cubic-bezier(0.22, 1, 0.36, 1).
- `prefers-reduced-motion`: no entrances and no drift (the hero's light stays still);
  transitions are off, so states change at once. The header's line stays, because it moves
  only as the reader scrolls.

---

## 8. Page Structure

Each page has the sections of the first website, in this order. Don't add sections.

| Page | Sections |
|------|----------|
| Home | Hero (eyebrow, rating, name, gold bar, lead, text, button, photo) · Reviews · Contact band |
| About | Title · Who we are + map · Our products + photo · Why us (three reasons) |
| Contact | Call us (phones) and Write to us beside the form |
| Products | Title · product cards · disclaimer |
| Product | Photo + title, rating, characteristics, short description, where to buy · Full leaflet · Disclaimer · Ratings |
| Ratings | Title and intro · score, form and reviews |
| Terms, Privacy | Title, last updated · contents list beside the text |
| 404, Login | Title with the gold bar and one action |

### Addresses

Georgian is at the root and the other languages have a prefix, as on seo.ge: `/about`,
`/en/about`, `/ru/about`, `/de/about`; `/ka/…` redirects to the root. Links keep the reader's
language and the switch leads to the same page in another one. Each page has its own title,
description (the `seo` keys in the locale files), canonical address and hreflang links; the
build writes them into a prerendered copy of every page in every language, with `sitemap.xml`,
`robots.txt` and a 1200 × 630 share card per language.

---

## 9. Don'ts

| Avoid | Reason |
|-------|--------|
| New sections, strips of facts, extra bands | The first website's structure is fixed |
| Blurred, soft shadows on cards and photos | The hard offset block is the signature |
| Greens that are not the logo's hue | The palette is the logo's |
| CAPS Black for small labels and buttons | The first website set them in bold Regular; CAPS is for titles |
| Uppercased Georgian | Turns into Mtavruli the fonts lack |
| The heart red for text, buttons or states | It belongs to the mark; outside it, it is only one of the decorative dots and tiles |
| Gradient fills, glass, grain, decorative waves | Not part of the identity; the hero's two faint pools of light are the one exception |
| Bounces, spins, parallax on text, long entrances | The page settles; it doesn't perform |
| Content that waits to be scrolled to before it shows in the first screen | The first screen arrives with the page |

---

## Changelog

| Version | Date | Changes |
|---------|------|---------|
| 4.0 | 2026-12-09 | seo.ge-style details inside the existing sections (two-tone titles, eyebrow dots, quote marks, pull quote, icon and number tiles, motto, hero light, social circles, KA/EN/RU/DE switch); quiet scroll entrances and a scroll-linked header; the language in the address; Onest Cyrillic cut to TBC's stroke and x-height; alignment fixes |
| 3.0 | 2026-12-08 | Back to the first website's look and sections (graph paper, hard shadows, pills, eyebrows, gold bar, call tab, contact band, mint footer), made with more care; all greens from the logo; small labels in bold Regular |
| 2.0 | 2026-12-06 | Flat redesign on the original identity: TBC Contractica, original greens, mint and gold |
| 1.0 | 2024 | Original website identity |
