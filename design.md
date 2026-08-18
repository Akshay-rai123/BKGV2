# Gold Orbit — Design Direction

Apply this design system to the **existing website only**. Preserve all current pages, sections, routes, content, functionality, and brand identity. This is a visual and layout refinement, not a rebuild.

The desired look is a crisp, premium, dark digital-asset experience: deep space-like backgrounds, delicate orbital geometry, restrained gold illumination, precise typography, and generous controlled spacing.

## Core visual idea

Think **institutional gold meets orbital technology**:

- Near-black / midnight base with depth, never flat pure black everywhere.
- Gold is the only accent colour: warm, metallic, and selective.
- Fine stars, orbital arcs, dotted trajectories, and subtle radial glows add atmosphere.
- Cards look like dark glass or machined metal: thin borders, soft inner highlights, minimal shadows.
- The page should feel spacious and intentional, not crowded with boxes.
- Use imagery and 3D elements sparingly—one strong hero visual is better than many decorative objects.

Do **not** copy the reference brand, purple palette, text, logo, or exact layout. Use its visual principles with this website's own content and gold brand treatment.

---

## 1. Foundations

### Colour tokens

Use these as the default palette. Adapt only if the existing brand has approved gold values.

```css
:root {
  --bg: #05080c;
  --surface: #0b0f14;
  --surface-raised: #121821;
  --surface-gold: #211b10;
  --text: #f3efe5;
  --text-muted: #a6a69f;
  --text-faint: #777a7c;
  --gold-light: #f6d993;
  --gold: #d3a24e;
  --gold-deep: #8c5718;
  --line: rgba(242, 215, 155, 0.16);
  --line-strong: rgba(242, 204, 120, 0.34);
}
```

### Background

- Base background: `--bg`.
- Add only 1–2 very soft radial gold glows on a page, at low opacity.
- Use a sparse, static star field with tiny 1px dots; it must be almost invisible behind content.
- Never use bright gold as a large page background.

```css
background:
  radial-gradient(circle at 74% 6%, rgba(179, 122, 31, 0.14), transparent 25rem),
  radial-gradient(circle at 12% 50%, rgba(147, 88, 18, 0.08), transparent 20rem),
  var(--bg);
```

---

## 2. Typography — crisp before decorative

Typography is the primary design tool. Keep text sharp, readable, and restrained.

### Font pairing

Use one clean modern sans-serif for almost everything and one elegant serif only for intentional emphasis.

```css
--font-sans: "Manrope", "Inter", Arial, sans-serif;
--font-serif: "Playfair Display", Georgia, serif;
--font-mono: "DM Mono", "IBM Plex Mono", monospace;
```

If the existing project already has approved fonts, keep them and follow the same typographic roles.

### Type scale

| Role | Desktop | Mobile | Rules |
|---|---:|---:|---|
| Display / Hero | 72–96px | 52–64px | Sans-serif, medium weight, -0.065em letter spacing, line-height 0.95–1.0 |
| Section title | 48–68px | 38–46px | Sans-serif, medium weight, -0.055em letter spacing, line-height 1.0 |
| Serif emphasis | Match parent | Match parent | Use one key word or short phrase only; gold colour |
| Card title | 15–17px | 15–16px | Sans-serif, 600–700 weight, line-height 1.3 |
| Body | 14–16px | 14–15px | `--text-muted`, line-height 1.65–1.8, max 62–70 characters |
| Eyebrow / label | 9–11px | 9–10px | Mono, uppercase, 0.14–0.2em letter spacing, gold |
| Metadata | 9–11px | 9–10px | Mono, uppercase, faint or muted |

### Typography rules

- Use **sentence case** for large headings. Avoid all-caps main headings.
- Reserve uppercase for labels, navigation, token data, and buttons.
- Use a serif only as a gold italic highlight inside a headline; do not set whole paragraphs in serif.
- Headings must have a deliberate max width. Avoid full-width text lines.
- Never use more than three font weights across a page.
- Do not make body text too faint: muted text must remain readable against dark surfaces.
- Avoid text shadows except a very subtle one over dense 3D imagery.

Example:

```html
<h1>Gold, <em>connected.</em></h1>
```

```css
h1 { font: 500 clamp(3.5rem, 7vw, 6rem)/0.97 var(--font-sans); letter-spacing: -0.065em; }
h1 em { font-family: var(--font-serif); font-weight: 600; color: var(--gold); }
```

---

## 3. Layout and spacing

### Main container

Every content section must share one container.

```css
.container {
  width: min(100% - 80px, 1280px);
  margin-inline: auto;
}
```

- Desktop: 1280px max-width and 40px horizontal padding.
- Tablet: 32px horizontal padding.
- Mobile: 20px horizontal padding.
- Do not use arbitrary left offsets, negative margins, or different containers per section.

### Spacing scale

Use only this rhythm for most spacing values:

`8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 120, 160`

- Typical section padding: `120–160px` desktop, `80–96px` mobile.
- Gap between an eyebrow and title: `16–20px`.
- Gap from title to body text: `20–28px`.
- Gap between cards: `12–20px`.
- Keep each section visually calm; do not stack many different spacing values.

### Section transitions

Use occasional curved or orbital dividers between major sections—not every section.

```css
.arc-divider::before {
  content: "";
  position: absolute;
  width: 125%;
  height: 170px;
  left: -12.5%;
  top: 0;
  border-top: 1px solid var(--line-strong);
  border-radius: 50% 50% 0 0;
}
```

---

## 4. Header

- A slim header with the logo at left, central navigation, and one compact gold pill action at right.
- Header content sits inside the global container.
- Use a translucent dark surface and `backdrop-filter: blur(10px)` only when the header is sticky.
- Make the header 52–60px high. Nothing should look oversized.
- Navigation: 11–12px, muted, medium weight. Use gold only on hover or active state.
- The primary action is a rounded gold gradient pill; keep its text compact and uppercase.

Do not add a heavy nav bar, thick borders, or multiple competing buttons.

---

## 5. Hero

### Composition

Desktop uses an asymmetrical 2-column layout:

- Left: eyebrow, display heading, one concise paragraph, primary action, optional text action.
- Right: one interactive 3D gold object or high-quality branded visual.

On mobile, stack the copy above the visual. Do not shrink a desktop composition until it overlaps.

### 3D visual

Use a single central gold object such as a faceted orb, token, abstract mineral, or reserve-inspired form.

- Surround it with 2–3 thin elliptical orbit paths and sparse particles.
- Give it low-speed ambient rotation and a subtle cursor response.
- Use warm physical lighting, realistic metallic highlights, and a dark background.
- Keep interactive motion slow and calm.
- Provide a static fallback and respect `prefers-reduced-motion`.

Do not use neon, bright purple, excessive particles, or multiple large 3D scenes.

### Hero data card

One small floating data card is enough. It can highlight a key number such as supply, reserve ratio, or network.

- 140–180px wide.
- Dark glass surface with a thin gold top edge.
- Number in a serif or display style; label in compact mono text.
- Position within the hero art area, never over critical headline text.

---

## 6. Cards and content panels

### Standard card

```css
.card {
  background: linear-gradient(145deg, rgba(31, 30, 24, .7), rgba(11, 14, 18, .75));
  border: 1px solid var(--line);
  border-radius: 14px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .035);
}
```

- Border radius: 12–16px. Avoid extreme pill-shaped content cards.
- Cards should have no more than one accent border or glow.
- Hover: translate upward 3–5px and brighten the border slightly; avoid dramatic scale effects.
- Align all card content with consistent internal padding: 20–28px desktop, 18–22px mobile.

### Data grids

- Desktop: 4 columns. Tablet: 2 columns. Mobile: 1 column.
- Treat each item as a quiet dark card rather than a heavy table.
- Labels use mono uppercase; values are clean sans-serif.
- Do not put dense paragraphs in a token data cell.

### Feature panels

For a major feature section, use one large rounded dark panel with a subtle gold radial glow in one corner. Place a 2-column content layout inside it.

- Left: heading, supporting copy, optional action.
- Right: vertically divided feature rows or a single visualization.
- Use dividers instead of enclosing every row in a box.

---

## 7. Orbital decoration

Decorative graphics support the information hierarchy; they do not replace it.

- Use fine 1px lines in `rgba(242, 204, 119, 0.12–0.35)`.
- Mix one solid arc with one dotted or dashed orbital line.
- Keep graphics behind text and interactive elements.
- Use glow very sparingly: a gold glow should fade into black, never form a bright halo.
- Create most decoration with CSS or canvas so it remains lightweight and responsive.

Avoid decorative graphics behind small body text or buttons.

---

## 8. Buttons and interactions

### Primary button

```css
.button-primary {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  padding: 14px 20px;
  border-radius: 999px;
  background: linear-gradient(110deg, var(--gold-deep), var(--gold-light) 52%, var(--gold-deep));
  color: #110d06;
  font: 800 10px/1 var(--font-sans);
  letter-spacing: .1em;
  text-transform: uppercase;
  text-decoration: none;
}
```

### Secondary action

Use a simple text link with an arrow. No filled border unless the existing design needs it.

### Motion

- Button hover: 150–220ms, subtle brightness and 1–2px lift.
- Card hover: 200–260ms, 3–5px lift.
- 3D object: constant slow movement only.
- Do not animate every item on scroll.
- All non-essential animation must be disabled or reduced with `prefers-reduced-motion`.

---

## 9. Responsive behavior

### Desktop — 1280px and above

- Maintain generous whitespace and 2- or 4-column systems.
- Keep the hero visual contained inside the right column.
- Navigation is horizontal.

### Tablet — 768px to 1279px

- Reduce columns naturally: 4 → 2, two-column sections may remain two-column only if text is not cramped.
- Reduce section padding to 96–112px.
- Move floating hero cards inside the visual boundary.

### Mobile — below 768px

- Use one content column. Do not force desktop panels to remain side by side.
- Increase legibility before preserving decorative geometry.
- Hero visual becomes a 280–340px tall canvas beneath the copy.
- Hide or simplify non-essential orbit lines and floating labels.
- Token and feature grids become a single column.
- Footer columns become stacked or a simple 2-column grid.
- Confirm there is no horizontal overflow at 390px wide.

---

## 10. Implementation guardrails

1. Work inside the existing codebase; do not create a new app or replace current routes.
2. Preserve existing content and functionality. Change only visual styling and layout where needed.
3. Use CSS Grid and Flexbox for structure. Do not fix layouts with absolute positioning, negative margins, or arbitrary pixel offsets.
4. Keep one global container and one spacing system across all pages.
5. Avoid gradients on plain text except small key numbers or logo marks.
6. Keep gold as an accent, not a replacement for readable off-white text.
7. Do not introduce purple, blue neon, generic glassmorphism, stock crypto icons, or excessive blur.
8. Avoid copying the reference website’s content, brand assets, logo, or exact composition.

## Final visual checklist

- [ ] Every major section shares the same left and right alignment.
- [ ] Headings are crisp, short, and never unintentionally wrap.
- [ ] Body copy is readable, muted—not dim.
- [ ] Gold is restrained and consistently warm.
- [ ] Decorative stars and arcs sit behind content.
- [ ] Cards are layered and premium, not a wall of boxes.
- [ ] The hero has one memorable focal point.
- [ ] Desktop, tablet, and mobile have no clipping, overlap, or horizontal scrolling.
- [ ] Motion is calm and respects reduced-motion preferences.
