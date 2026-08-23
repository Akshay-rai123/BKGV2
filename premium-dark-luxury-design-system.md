# Premium Dark Luxury Website Design System

## Visual Direction

Style: **Luxury Finance + Editorial + Institutional + Minimal Dark UI**

The visual language should feel:
- Premium
- Sophisticated
- Trustworthy
- Institutional
- Modern
- Minimal
- Editorial rather than overly "techy"

Avoid bright gradients, excessive glassmorphism, neon colors, oversized UI elements, and cartoonish effects.

---

## Color Palette

| Purpose | Color | HEX |
|---|---|---|
| Main Background | Near Black | `#0A0A0A` |
| Secondary Background | Blue-Black | `#0D1015` |
| Main Heading | Warm Ivory | `#F4EFE5` |
| Primary Accent | Muted Champagne Gold | `#C9A35A` |
| Body Text | Cool Gray | `#8A8B91` |
| Muted Text | Dim Gray | `#686A70` |
| Borders | Subtle Gray | `#202329` |
| Pure Black | Black | `#000000` |

### Color Guidelines

The gold should be **muted champagne gold**, not bright yellow.

Use gold primarily for:
- Important keywords
- Italic emphasis
- Small decorative lines
- Active states
- Premium CTAs
- Subtle hover effects

Do not use gold everywhere.

---

## Typography

### Primary Display Font

**Cormorant Garamond**

Recommended:
- Weight: `400–500`
- Large editorial headlines
- Hero sections
- Important statements

Example:

> We are refining  
> the *platform.*

The italic portion can use the champagne gold accent.

### Alternative Display Fonts

If Cormorant Garamond is unavailable:
1. Bodoni Moda
2. DM Serif Display

---

### Body Font

**Inter**

Recommended:
- Weight: `400`
- Clean paragraphs
- Navigation
- Buttons
- Forms
- General UI

---

### Micro / Technical Font

**IBM Plex Mono**

Use for:
- Navigation micro-labels
- Section labels
- Status indicators
- Metadata
- Small uppercase headings
- Technical information

Recommended:
- Weight: `400`
- Text transform: uppercase
- Letter spacing: `0.18em–0.25em`

Example:

`FOR INQUIRIES`

---

## CSS Variables

```css
:root {
  --bg: #0A0A0A;
  --bg-secondary: #0D1015;

  --ivory: #F4EFE5;
  --gold: #C9A35A;

  --text: #8A8B91;
  --muted: #686A70;
  --border: #202329;

  --black: #000000;
}
```

---

## Background

Do not use a completely flat black background.

Use an extremely subtle atmospheric gradient:

```css
body {
  background:
    radial-gradient(
      ellipse at 50% 45%,
      rgba(25, 29, 36, 0.55) 0%,
      rgba(10, 10, 10, 0) 60%
    ),
    #0A0A0A;
}
```

The gradient should be barely visible.

The overall page should still look almost black.

---

## Borders

Use extremely subtle borders:

```css
border: 1px solid rgba(255, 255, 255, 0.07);
```

Avoid bright white borders.

Borders should only become noticeable when the user looks closely.

---

## Typography CSS

### Display Heading

```css
.heading {
  font-family: "Cormorant Garamond", serif;
  font-weight: 500;
  color: #F4EFE5;
  line-height: 0.95;
}
```

### Body Text

```css
.body {
  font-family: "Inter", sans-serif;
  font-weight: 400;
  color: #8A8B91;
  line-height: 1.7;
}
```

### Micro Label

```css
.micro-label {
  font-family: "IBM Plex Mono", monospace;
  font-size: 10px;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: #686A70;
}
```

---

## Layout Principles

Use generous whitespace.

The design should breathe.

Recommended characteristics:

- Large vertical spacing
- Narrow readable text columns
- Strong visual hierarchy
- Centered hero compositions when appropriate
- Minimal navigation
- Thin separators
- Subtle transitions
- No unnecessary cards

The screenshot's premium appearance comes heavily from **spacing and restraint**, not decoration.

---

## Hero Section

The hero should have:

1. Small uppercase micro-label
2. Large serif headline
3. Gold italic keyword
4. Short muted description
5. Thin decorative divider
6. Supporting paragraph
7. Minimal CTA/contact element

Example hierarchy:

```text
A BRIEF NOTICE

We are refining
the platform.

Short supporting statement goes here.

────────────

Additional information or supporting copy.

[ FOR INQUIRIES ]
contact@example.com
```

---

## Buttons

Buttons should be understated.

Avoid:
- Huge rounded buttons
- Neon glow
- Excessive shadows
- Gradient buttons

Recommended:

```css
.button {
  background: transparent;
  border: 1px solid rgba(255,255,255,0.10);
  color: #F4EFE5;
  padding: 14px 24px;
  transition: all 300ms ease;
}

.button:hover {
  border-color: #C9A35A;
  color: #C9A35A;
}
```

Use small-radius or square corners rather than highly rounded pill buttons.

---

## Cards

If cards are required, keep them extremely minimal.

```css
.card {
  background: rgba(13, 16, 21, 0.45);
  border: 1px solid rgba(255,255,255,0.07);
}
```

Do not overuse cards.

A premium institutional website should rely more on:
- Typography
- Whitespace
- Dividers
- Sections
- Grid structure

than on cards.

---

## Navigation

Navigation should be minimal and refined.

Recommended:
- Small logo
- Few navigation links
- One understated CTA
- Thin bottom border
- Plenty of horizontal spacing

Navigation text:

```css
font-family: "IBM Plex Mono", monospace;
font-size: 10px;
letter-spacing: 0.16em;
text-transform: uppercase;
```

---

## Animation

Animations should be **slow and subtle**.

Recommended:
- Fade-in
- Slight upward movement
- Text reveal
- Soft opacity transitions
- Gentle background movement
- Subtle hover transitions

Avoid:
- Bouncy animations
- Fast spinning objects
- Excessive parallax
- Neon animations
- Constant movement

Recommended timing:

```css
transition: all 400ms cubic-bezier(0.22, 1, 0.36, 1);
```

---

## Image Treatment

Images should feel cinematic and premium.

Recommended:
- Dark exposure
- Low saturation
- Warm highlights
- Deep shadows
- Subtle grain
- Strong negative space

Avoid overly colorful stock photography.

---

## Design Formula

Use this as the core visual formula:

**90% near-black / dark blue-black**

+

**Warm ivory typography**

+

**Small amounts of champagne gold**

+

**Editorial serif headlines**

+

**Clean sans-serif UI**

+

**Monospace micro-labels**

+

**Large whitespace**

+

**Very subtle borders**

=

**Premium institutional / luxury-finance aesthetic**

---

## Recommended Font Stack

```css
font-family: "Inter", Arial, sans-serif;
```

```css
font-family: "Cormorant Garamond", Georgia, serif;
```

```css
font-family: "IBM Plex Mono", monospace;
```

---

## Implementation Checklist

- [ ] Use `#0A0A0A` as the primary background
- [ ] Add an extremely subtle blue-black radial atmosphere
- [ ] Use `#F4EFE5` for primary headings
- [ ] Use `#C9A35A` sparingly as the premium accent
- [ ] Use Cormorant Garamond for major headings
- [ ] Use Inter for normal UI and body copy
- [ ] Use IBM Plex Mono for micro-labels
- [ ] Keep borders around `rgba(255,255,255,0.07)`
- [ ] Use generous whitespace
- [ ] Keep animations slow and subtle
- [ ] Avoid excessive rounded cards
- [ ] Avoid neon gradients
- [ ] Avoid overly bright colors
- [ ] Maintain a luxury editorial/institutional feeling
