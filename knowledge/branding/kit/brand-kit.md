# enaasan Brand Kit

**Version:** 1.0 · **Updated:** 2026-12-19 · **Owner:** Siddique Ahamed

This is the one document to hand to anyone building something under the enaasan name: a new page, a report, a
LinkedIn post, a printed workbook, or a separate product such as WorkSim (`app.enaasan.online`).

It describes the brand **as it already exists on enaasan.online**. Nothing here is a redesign. Where the live site
is inconsistent or fails a readability check, this kit says so and gives a recommendation; those are marked
**Recommendation (not yet applied to the site)**.

The four existing branding files stay the detailed source for their topics. This kit summarises them and adds what
they did not cover (logo files, all three themes, contrast, components, new products).

| Topic | Detailed source |
|---|---|
| Mission, vision, values, name origin | `knowledge/branding/brand-guidelines.md` |
| Voice and tone | `knowledge/branding/tone-of-voice.md` |
| Reading level, spelling, numbers | `knowledge/branding/writing-style.md` |
| Colour, type, print rule, imagery | `knowledge/branding/visual-language.md` (now extended by this kit) |

---

## 1. What is in the kit

| File | What it is |
|---|---|
| `knowledge/branding/kit/brand-kit.md` | This guide |
| `knowledge/branding/kit/brand-kit.pdf` | The same guide as a printable PDF, with logo and colour previews |
| `knowledge/branding/kit/tokens.css` | Colours, fonts, sizes and shapes for all three themes, ready to import |
| `knowledge/branding/kit/tokens.json` | The same tokens as data, for apps and design tools |
| `knowledge/assets/logos/*.svg` | Logo master files, lettering converted to outlines |
| `knowledge/assets/logos/png/*.png` | Ready-made PNGs: app icons (16–512 px) and wordmarks (1200 px wide) |
| `scripts/build-brand-logos.py` | Rebuilds the logo SVGs from the Syne font file |

Existing site assets that follow this kit: `favicon.svg`, `assets/og-image.jpg`,
`assets/linkedin/enaasan-logo-400.png`, `assets/linkedin/enaasan-banner-1128x191.png`.

---

## 2. The brand in one minute

- **What enaasan is:** a free, honest career guide for Indian students and young graduates, and the people who
  guide them.
- **The name:** Tamil *en* (my) + *aasan* (teacher). A personal guide, not an institution or a coaching centre.
- **The promise:** every piece of guidance shows its reasoning, its evidence and its uncertainty, so the student
  decides.
- **The voice:** direct, calm, respectful, honest about uncertainty, warm without being sugary.
- **Hard rules that apply to every product:**
  1. No invented, estimated or "modelled" statistics. Every number traces to a named public source or a published
     survey method.
  2. Opinion is labelled "Opinion — not data".
  3. Corrections are public.
  4. Free core guidance; nothing gates the basics.
  5. English first, with Tamil, Telugu and Hindi written or checked by named human reviewers. Never put a machine
     translation over a reviewed one.

---

## 3. Name

- Write the name **lowercase: enaasan**, including at the start of a sentence. This is how the site writes it
  almost everywhere (about 270 lowercase uses against 8 capitalised).
- The site address is **enaasan.online**.
- Product names sit beside the name, not inside it: "WorkSim by enaasan", "Enaasan Research" (the report series
  name already in use, kept capitalised as a series title).
- Never: "EnAasan", "ENAASAN", "Enaasan.com", "en aasan".

---

## 4. Logo

### 4.1 The parts

| Part | Description |
|---|---|
| **Wordmark** | "enaasan" in Syne ExtraBold (800), letter-spacing −0.02em. "en" in the text colour, "aasan" in gold. This is the nav logo on every page. |
| **Icon** | A gold "e" on a navy rounded square. Used for app icons, favicons and social profile pictures. |

The two-colour split is the identity: **en** (my) is the reader, **aasan** (teacher) is the guide, picked out in
gold.

### 4.2 Files

| File | Use on |
|---|---|
| `enaasan-wordmark-on-dark.svg` | Navy or slate backgrounds (chalk + gold). Default. |
| `enaasan-wordmark-on-light.svg` | White, cream or light-theme backgrounds (dark ink + deep gold `#A86F00`) |
| `enaasan-wordmark-mono-navy.svg` | One-colour printing, stamps, light backgrounds where gold is not available |
| `enaasan-wordmark-mono-white.svg` | Photos or busy dark backgrounds |
| `enaasan-wordmark-on-navy-tile.svg` | When the logo needs its own background block (partner pages, slides) |
| `enaasan-icon.svg` | App icon, social avatar (rounded square) |
| `enaasan-icon-square.svg` | Places that crop their own corners or circle (LinkedIn, WhatsApp, app stores) |
| `enaasan-icon-mono-navy.svg` | One-colour icon on light backgrounds |
| `png/enaasan-icon-{16,32,48,180,192,512}.png` | Favicons (16, 32, 48), Apple touch icon (180), Android/PWA (192, 512) |
| `png/enaasan-wordmark-*-1200.png` | Documents and slides where SVG is not accepted |

All SVGs have the lettering **converted to outlines**, so they look identical on every device whether or not Syne
is installed. On web pages, the nav logo stays as live text (`en<span>aasan</span>` in Syne 800) so it can be
translated and read by screen readers.

### 4.3 Clear space and minimum size

- **Clear space:** keep empty space around the wordmark at least the height of the letter "e" on every side.
- **Minimum size:** wordmark 80 px wide on screen, 20 mm wide in print. Icon 16 px.
- Below those sizes, use the icon instead of the wordmark.

### 4.4 Do not

- Change the colours, swap which half is gold, or make both halves gold.
- Stretch, rotate, outline, add shadows or gradients.
- Set the wordmark in another font, or re-type it in capitals.
- Put the two-colour wordmark on a mid-tone or photo background where either half becomes hard to read; use a mono
  version instead.
- Put the gold-on-dark wordmark on a light background (the chalk "en" disappears).

### 4.5 Known inconsistency

`favicon.svg` on the live site draws the "e" as live text in Arial Black, so it renders in whichever bold font the
device has. **Recommendation (not yet applied to the site):** replace it with `enaasan-icon.svg` and add the PNG
sizes as `<link rel="icon">` and `apple-touch-icon` tags.

---

## 5. Colour

### 5.1 Palettes

The site has three reader-selectable themes. **Dark is the default and the brand's primary look.** Token names
are the same in every theme, so components never hard-code a colour.

| Token | Role | Dark (default) | Light | Slate |
|---|---|---|---|---|
| `--night` | Page background | `#0D1B2A` | `#F5F0E8` | `#2D3748` |
| `--ink` | Secondary surface (footer, panels) | `#14273A` | `#EBE5DC` | `#374354` |
| `--card` | Cards, sections | `#192F44` | `#E2DBCE` | `#425062` |
| `--border` | Hairlines, dividers | `#1E3A52` | `#D4CCBF` | `#4A5A6E` |
| `--gold` | Accent: links, CTAs, emphasis | `#F0A500` | `#C8860E` | `#F0A500` |
| `--glow` | Hover/active state of gold | `#FFD166` | `#E0A800` | `#FFD166` |
| `--chalk` | Primary text | `#F2EFE9` | `#2A2520` | `#F0F4F8` |
| `--mist` | Secondary text | `#A8C0D4` | `#5A5047` | `#C8D4E0` |
| `--faint` | Captions, footer copy | `#4A6580` | `#8B8179` | `#8A98AC` |

### 5.2 Readability (contrast), measured

WCAG AA needs **4.5 : 1** for normal text and **3 : 1** for large text (about 24 px, or 19 px bold) and for icons.
Ratios below are calculated from the hex values above.

| Text colour | Dark: on night / on card | Light: on night / on card | Slate: on night / on card |
|---|---|---|---|
| chalk | 15.2 / 12.0 ✅ | 13.4 / 11.0 ✅ | 10.9 / 7.4 ✅ |
| mist | 9.2 / 7.3 ✅ | 6.9 / 5.7 ✅ | 8.0 / 5.5 ✅ |
| gold | 8.4 / 6.6 ✅ | **2.7 / 2.2 ❌** | 5.8 / 4.0 ⚠️ large only on card |
| glow | 12.1 / 9.5 ✅ | **1.9 / 1.6 ❌** | 8.3 / 5.7 ✅ |
| faint | **2.9 / 2.3 ❌** | **3.4 / 2.8 ❌** | 4.1 / 2.8 ❌ |

Gold button with navy text (dark and slate): 8.4 : 1 ✅. In the light theme the site's buttons use `--night` (cream) text on gold: **2.7 : 1 ❌**. Dark text (`--chalk`, `#2A2520`) on the same gold gives 5.0 : 1 ✅, which is why `tokens.css` sets `--on-gold` to `#2A2520` in the light theme.

**Rules that follow from this:**

1. **Body text is `--chalk`; supporting text is `--mist`.** Both pass in every theme.
2. **`--faint` is decorative only** (dividers, watermarks, disabled states). Never use it for text a reader needs,
   including captions, source lines and footers.
3. **In the light theme, gold is for fills, borders and underlines, never for text.** Underline links in
   `--chalk` with a gold underline (the pattern the home page already uses for "First Job Desk").
4. On slate cards, gold text only at large sizes.

**Recommendation (not yet applied to the site):** add two tokens and switch text that currently uses `--faint`
or light-theme `--gold`:

| New token | Dark | Light | Slate | Checked ratio |
|---|---|---|---|---|
| `--gold-text` (gold that is safe for text) | `#F0A500` | `#855700` | `#F0A500` | light: 5.5 on night, 4.5 on card |
| `--caption` (replaces `--faint` for text) | `#8197AE` | `#665D55` | `#C8D4E0` | dark: 5.8 / 4.6; light: 5.7 / 4.7; slate: same as mist |

The language-switcher pills use `rgba(212, 175, 55, …)` (`#D4AF37`), which is not a brand colour.
**Recommendation:** use `--gold` and `--glow`.

### 5.3 How much colour

- Navy is the room, gold is the signal. Gold marks "this matters" (a CTA, a key number, a highlighted bar); used
  everywhere, it stops meaning anything.
- One accent only. Products under the enaasan name do not add a second brand colour. Charts and category labels
  may use extra colours for data (see §8.6), never for branding.

---

## 6. Typography

| Font | Weights | Used for |
|---|---|---|
| **Syne** | 600 / 700 / 800 | Wordmark, headings, big numbers |
| **DM Sans** | 400 / 500 / 600 (+ 400 italic) | Body text, UI, buttons |
| **DM Mono** | 400 / 500 | Eyebrows, tags, small uppercase labels. Never body text. |
| **Noto Sans Tamil / Telugu / Devanagari** | 400 / 500 / 700 | Tamil, Telugu and Hindi text (set per language with `:lang()`) |

All are free under the SIL Open Font License, served from Google Fonts.

| Style | Font | Size | Notes |
|---|---|---|---|
| Hero headline | Syne 800 | `clamp(2.4rem, 8vw, 5.2rem)` | letter-spacing −0.02em; one phrase may be gold |
| Section heading (H2) | Syne 700 | `clamp(1.6rem, 4vw, 2.4rem)` | letter-spacing −0.025em, line-height 1.2 |
| Card title (H3) | Syne 700 | 1–1.15rem | |
| Body | DM Sans 400 | 1rem | line-height about 1.6 |
| Small / meta | DM Sans 400 | 0.85rem | in `--mist` |
| Eyebrow / tag | DM Mono 400–500 | 0.62–0.68rem | UPPERCASE, letter-spacing 0.07–0.1em |

Rules:

- Sentence case for headings ("What can I do after 12th?"), not Title Case.
- Headings in Indic languages use the Noto font, not Syne (Syne has no Tamil, Telugu or Devanagari letters).
- Do not set long text in Syne or DM Mono.

---

## 7. Layout and shape

| Token | Value | Used for |
|---|---|---|
| `--page-max` | 1060 px | Main content width |
| `--prose-max` | 720 px | Reading width for long text |
| `--gutter` | 24 px (20 px below 560 px wide) | Side padding |
| `--radius` | 14 px | Cards, panels, callouts |
| `--radius-lg` | 22 px | Large cards |
| `--radius-pill` | 100 px | Buttons, chips, theme and language pills |
| `--radius-tag` | 4 px | Small DM Mono tags |

- Design for a phone first: most readers are on phones. No sideways scrolling at 390 px wide.
- Whitespace is part of the calm voice. If a page feels crowded, split it or use a list or table.
- Respect "reduce motion" settings: animations switch off (the site already does this).

---

## 8. Components

Taken from the live site. Build new products from these before inventing new ones.

### 8.1 Buttons and links

- **Primary button:** gold fill, navy text (`--on-gold`), DM Sans 600, pill shape, padding about 9–12 px × 20–24 px.
  One primary button per view.
- **Secondary action:** text link in gold with an arrow ("Explore streams →").
- **Links in body text:** gold in dark and slate; in light, chalk text with a gold underline (2 px, offset 3 px).

### 8.2 Cards

`--card` background, 1 px `--border`, `--radius` corners, 20–24 px padding. Interactive cards lift 2 px on hover and
take a gold or category-coloured border. A coloured left border (3 px) marks the card's category.

### 8.3 Eyebrows and tags

- **Eyebrow:** small DM Mono uppercase label above a heading ("CAREER FAQ", "STEP 1 — PICK A CAREER FIELD").
- **Tag:** DM Mono uppercase, 1 px border in its own colour, `--radius-tag`. Examples: "New role", "Opinion — not
  data", "Planned".

### 8.4 Callouts (the honest notes)

| Callout | Look | Use |
|---|---|---|
| Honest note / tip | `--ink` or faint panel, `--radius`, starts with 💡 | A caveat, "what this does not tell you" |
| Verify note | Same, with "verify with the official source" | Fees, dates, cut-offs, anything that changes |
| **Opinion box** | `--ink` panel with an "Opinion — not data" tag in `--glow` | Practitioner experience. No uncited numbers inside. |
| "Why this is growing" / evidence box | 3 px gold left border, numbered source links underneath | Any claim backed by a source |

### 8.5 Sources and citations

Every number has a visible source: the dataset or report name, table or page, year, and a link. Reports end with a
numbered Sources table and an APA-style "How to cite" line ("Ahamed, S. (2026). …").

### 8.6 Charts

From the Research Reports:

- Horizontal bars on an **exact scale**: no minimum bar width that distorts small values.
- Value labels outside the bar end.
- Grey or mist bars for context, **gold for the one bar the reader should notice**.
- Every chart has a source line naming the table.
- Extra colours only to tell data series apart, never decoration.

### 8.7 Icons

Simple line icons on a 24 × 24 grid, 1.8 px stroke, round ends and corners, `currentColor`. A checkbox is a
checkbox everywhere. No mixing with filled or 3D icon sets. Emoji appear only as category markers and the 💡 note
marker, as on the current site.

### 8.8 Theme and language switchers

Every page offers dark / light / slate and English / Tamil / Telugu / Hindi. New products keep both switchers in
the same place (top bar, right).

---

## 9. Print

The print-friendliness rule in `visual-language.md` applies to every printable item, including WorkSim
certificates or summaries if they are ever printed:

- No full-page dark covers. White or cream base; navy and gold as accents only.
- Use `enaasan-wordmark-on-light.svg` or `enaasan-wordmark-mono-navy.svg` on printed pages.
- Reports already switch to a light palette under `@media print` (see `reports/reports.css`).

---

## 10. Images and social

| Asset | Size | Rule |
|---|---|---|
| Link preview (Open Graph) | 1200 × 627 or 1200 × 630 | Lead with the one number or idea; name the source on the image; dark navy with gold highlight |
| LinkedIn logo | 400 × 400 | `assets/linkedin/enaasan-logo-400.png` or `png/enaasan-icon-square-400.png` |
| LinkedIn banner | 1128 × 191 | `assets/linkedin/enaasan-banner-1128x191.png`; keep the bottom-left clear (the logo overlaps it) |
| Phone / WhatsApp status | 1080 × 1920 | Portrait version, as with the gig-work pyramid |

- **Illustration:** not yet defined. When it is, keep it simple and warm, in the brand colours.
- **Photography:** not used. If added: real Indian settings, no glossy corporate stock.
- Every number on an image must appear in the page's sources.

---

## 11. New products under the enaasan name

Applies to WorkSim and anything after it.

1. **Name:** "<Product> by enaasan" (e.g. "WorkSim by enaasan"). Product name in Syne 700 or 800, in `--chalk`;
   "by enaasan" uses the wordmark at a smaller size, or plain text with "aasan" in gold.
2. **Address:** a subdomain of enaasan.online (e.g. `app.enaasan.online`), so readers know it is the same
   organisation.
3. **Look:** import `knowledge/branding/kit/tokens.css`. Same fonts, same three themes, same components. No new
   accent colour.
4. **Voice:** the same voice and writing rules. Product copy is reviewed against `tone-of-voice.md` and
   `writing-style.md`.
5. **Honesty rules carry over:** no invented numbers, opinion labelled, fictional content labelled as fictional
   (WorkSim job packs), clear statement of what the product is not ("try before you choose", not work
   experience).
6. **Languages:** all interface text in a keyed strings file from day one, English first, Tamil, Telugu and Hindi
   by human reviewers.
7. **Back link:** a visible link back to enaasan.online in the header or footer.

### Checklist before a new product goes public

- [ ] Uses `tokens.css`; no hard-coded colours outside it
- [ ] Logo and icon from `knowledge/assets/logos/`, not redrawn
- [ ] Text passes contrast in all three themes (rules in §5.2)
- [ ] Works at 390 px wide with no sideways scrolling
- [ ] Every number has a source; opinion labelled
- [ ] Interface text in a strings file; translations reviewed by a named person
- [ ] Favicon and app icons set from `png/`
- [ ] Privacy note says what is collected and where it goes
- [ ] Link back to enaasan.online

---

## 12. Change log

| Version | Date | Change |
|---|---|---|
| 1.0 | 2026-12-19 | First kit: logo files, tokens for all three themes, measured contrast, components, new-product rules |
