---
name: Aphorms — The Quiet Folio
description: Warm parchment, deep imperial plum, and restrained antique gold for a calm personal sanctuary of thoughts.
colors:
  primary: "#26042f"
  primary-container: "#3d1a45"
  on-dark-muted: "#ad81b3"
  gold: "#775a19"
  gold-deep: "#5f4815"
  gold-light: "#fed488"
  gold-pale: "#ffdea5"
  tertiary-deep: "#590017"
  error-text: "#ffb2b7"
  surface: "#fbf9f5"
  surface-low: "#f5f3ef"
  surface-card: "#ffffff"
  chip: "#eae8e4"
  on-surface: "#1b1c1a"
  body: "#4d444c"
  outline: "#756b74"
  ink-on-dark: "#f2f0ed"
  placeholder: "#cfc3cd"
  placeholder-on-light: "#756b74"
  overlay-40: "rgba(245, 243, 239, 0.4)"
  overlay-50: "rgba(245, 243, 239, 0.5)"
  tenet-chip: "rgba(254, 212, 136, 0.3)"
typography:
  display:
    fontFamily: "Playfair Display, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.5rem, 5.5vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  headline-lg:
    fontFamily: "Playfair Display, Georgia, Times New Roman, serif"
    fontSize: "clamp(2rem, 4.5vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.167
  headline:
    fontFamily: "Playfair Display, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.625rem, 3vw, 2rem)"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Playfair Display, Georgia, Times New Roman, serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.333
  quote:
    fontFamily: "Playfair Display, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.5rem, 3vw, 2rem)"
    fontWeight: 400
    lineHeight: 1.375
    letterSpacing: "-0.025em"
  numeral:
    fontFamily: "Liberation Serif, Playfair Display, Georgia, serif"
    fontSize: "3rem"
    fontWeight: 400
    lineHeight: 1.167
    letterSpacing: "-0.02em"
  body-lg:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.62
  body:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  button:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.385
    letterSpacing: "0.13em"
  label:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.625rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.0625rem"
rounded:
  chip: "2px"
  sm: "4px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "9999px"
spacing:
  xs: "0.375rem"
  sm: "0.75rem"
  md: "1.5rem"
  lg: "2rem"
  xl: "3.5rem"
  gutter: "clamp(1.25rem, 4vw, 3rem)"
  section-pad-y: "clamp(4.5rem, 9vw, 7rem)"
  section-pad-y-lg: "clamp(5rem, 10vw, 8rem)"
components:
  button-primary:
    backgroundColor: "{colors.primary-container}"
    textColor: "{colors.surface}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0.75rem 1.375rem"
  button-primary-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
  button-invite:
    backgroundColor: "rgba(254, 212, 136, 0.08)"
    textColor: "{colors.gold-pale}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0.875rem 1.5rem"
  button-invite-hover:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.surface-card}"
  chip-note:
    backgroundColor: "{colors.chip}"
    textColor: "{colors.primary}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "0.25rem 0.625rem"
  card-tenet:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.body}"
    rounded: "{rounded.md}"
    padding: "2rem"
  card-pillar:
    backgroundColor: "{colors.surface-low}"
    textColor: "{colors.body}"
    rounded: "{rounded.lg}"
    padding: "2.25rem"
  card-sandbox:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.xl}"
    padding: "3rem"
  input-underline:
    backgroundColor: "transparent"
    textColor: "{colors.surface}"
    typography: "{typography.body-lg}"
    padding: "0.75rem 0.25rem"
  wax-seal:
    backgroundColor: "{colors.tertiary-deep}"
    textColor: "{colors.gold-pale}"
    rounded: "{rounded.full}"
    size: "6.75rem"
---

# Design System: Aphorms — The Quiet Folio

## Overview

**Creative North Star: "The Quiet Folio"**

Aphorms treats personal thinking like a private, well-kept book rather than a social feed. Every surface, margin, and interaction reinforces stillness: warm parchment grounds absorb glare, deep imperial plum anchors headings and focal moments, and antique gold appears sparingly as rule lines, seal rings, and quiet interactive cues.

The landing experience is light-only (`color-scheme: light`) and deliberately centered like an archival folio (`780px` reading column) inside generous outer parchment margins. Motion follows the physical metaphor of opening a sealed scroll and reading calmly downward—opening on a wax-sealed folio gate, typing the hero statement with a straight pen-drawn underline and dot, unwrapping each section cleanly via `GSAP ScrollTrigger` (`clip-path` + weighted upward settle), and weaving translucent calligraphic quill strokes behind the outer margins.

**Key Characteristics:**
- Warm ivory-parchment ground with tonal surface shifts instead of harsh borders or heavy shadows.
- Three-voice typography: Playfair Display for editorial statements, Newsreader for calm reading prose, Inter for uppercase metadata and controls.
- Plain, accessible language paired with quiet, bookish dignity—never loud engagement UI, vanity metrics, or agency-style spectacle.
- Native scrolling preserved with `prefers-reduced-motion` fallbacks and no-JS readability.
- Brand mark **The Ruled A** rendered flat in plum on parchment and pale gold on dark plum or crimson wax.

## Colors

The palette pairs warm rag-paper neutrals with deep plum ink, muted antique gold accents, and a single ceremonial crimson reserved for the wax seal.

### Primary
- **Imperial Plum** (`primary`): Headings, the closing Invitation band, the top section hairline rule, the flat section-edge dot motif, and the Peace tenet card.
- **Plum Container** (`primary-container`): Primary action buttons (Save Note), icon tiles in Four Simple Parts, and elevated dark UI surfaces.
- **Muted Plum on Dark** (`on-dark-muted`): Quiet secondary borders (such as the Invitation email underline) and muted metadata on deep plum surfaces.

### Secondary
- **Antique Gold** (`gold`): Accent phrase in the Hero quote, straight Hero underline stroke, section eyebrow labels, links, and hover states.
- **Antique Gold Deep** (`gold-deep`): Darker hover depth for solid gold controls.
- **Pale Gold Light** (`gold-light`): Drawn link underlines on hover/focus, focus ring outlines on dark plum surfaces, scroll ribbon gradients, and translucent gold wash on the Invitation button.
- **Gold Pale** (`gold-pale`): High-contrast accents on dark plum and crimson wax (The Ruled A mark, Invitation CTA text, status messages, and Peace tenet numeral).

### Tertiary
- **Crimson Wax Seal** (`tertiary-deep`): Reserved exclusively for the circular molded wax seal medallion on the entry scroll gate.
- **Soft Rose Error** (`error-text`): Accessible inline error feedback inside the dark Invitation band.

### Neutral
- **Parchment Canvas** (`surface`): Primary page background and seamless Hero/Header/Footer canvas.
- **Alabaster Low** (`surface-low`): Alternating section bands, Four Simple Parts cards, the scroll gate's outer margins, and the Sandbox action deck tint.
- **Pure Card Paper** (`surface-card`): Focal elevated cards (Tenets, sample Note card, interactive Sandbox card).
- **Chip Linen** (`chip`): Soft neutral tag backgrounds, hairline dividers, and subtle folio edge lines.
- **Ink Charcoal** (`on-surface`): High-contrast text inside editable fields and featured quotes.
- **Editorial Body Ink** (`body`): Default body prose across light parchment surfaces.
- **Muted Slate Ink** (`outline`): Metadata, captions, signature link rest state, and light-surface placeholders (`placeholder-on-light`) — tuned darker than raw Figma muted gray to clear WCAG AA 4.5:1 contrast.
- **Ink on Dark** (`ink-on-dark`): Default body copy on the deep plum Invitation band.
- **Soft Mauve Placeholder** (`placeholder`): Input placeholder text on the dark Invitation band.

### Named Rules
**The Restrained Gold Rule.** Gold highlights emphasis, rules, and interactive confirmation—never flood backgrounds or large card bodies with saturated gold.

**The Dual-Context Contrast Rule.** On light parchment, focus rings use antique gold (`gold`); on dark plum (`primary`), switch focus rings to pale gold (`gold-light`) and placeholders to `placeholder` to preserve WCAG contrast floors.

## Typography

**Display Font:** Playfair Display (with Georgia, Times New Roman, serif fallbacks)
**Body Font:** Newsreader (with Georgia, Times New Roman, serif fallbacks)
**UI / Label Font:** Inter (with system-ui, -apple-system, Segoe UI, sans-serif fallbacks)
**Numeral Font:** Liberation Serif (falling back to Playfair Display, Georgia, serif)

**Character:** A literary pairing combining Playfair Display's expressive italic contrast for proclamation lines with Newsreader's warm, sustained legibility for prose, grounded by crisp uppercase tracked Inter for compact controls and metadata.

### Hierarchy
- **Display** (400, `clamp(2.5rem, 5.5vw, 4.5rem)`, line-height 1.12, tracking `-0.025em`): Hero quote only, with italic emphasis on *thought* and gold italic on *plate to be tasted*.
- **Headline Large** (400, `clamp(2rem, 4.5vw, 3rem)`, line-height 1.167): Closing Invitation heading on deep plum.
- **Headline** (500, `clamp(1.625rem, 3vw, 2rem)`, line-height 1.25, tracking `-0.025em`): Section titles and scroll-gate heading.
- **Title** (500, `1.5rem`, line-height 1.333): Card headings (Tenets, Anatomy features, Pillars).
- **Quote** (400, `clamp(1.5rem, 3vw, 2rem)`, line-height 1.375, tracking `-0.025em`): Featured aphorisms inside cards.
- **Numeral** (400, `3rem`, line-height 1.167, tracking `-0.02em`): Roman numerals `I–V` in the Five Quiet Commitments grid.
- **Body Large** (400, `1.1875rem`, line-height 1.62): Lead prose, Sandbox textarea, Invitation subtext, and dark Peace card copy.
- **Body** (400, `1rem`, line-height 1.625): Standard prose across sections and cards; keep reading measure comfortable (`65–75ch` max).
- **Button** (500, `0.8125rem`, line-height 1.385, tracking `0.13em`, uppercase): All buttons and primary action links.
- **Label** (600, `0.625rem`, line-height 1.4, tracking `0.0625rem`, uppercase): Chips, section eyebrows, status lines, and footer metadata.

### Named Rules
**The Clear Hierarchy Rule.** Reserve italic Playfair Display strictly for hero poetic emphasis and focal titles; reserve uppercase tracked Inter strictly for labels, nav links, chips, and buttons—never for long reading sentences.

## Layout

The page uses a single centered reading folio inside full-width parchment margins:
- **Outer Shell:** `Header` and `Footer` span full width (`max-width: 80rem` inner container with responsive `--gutter` side padding).
- **Scroll Column:** All seven sections (`Hero`, `Tenets`, `Pillars`, `Anatomy`, `DualRitual`, `Sandbox`, `Invitation`) sit inside `<main className="scroll-column">` constrained to `48.75rem` (`780px`) and centered with `margin-inline: auto`.
- **Ambient Backdrop:** `StoryQuillBackdrop` is fixed full-viewport (`z-index: 0`, `pointer-events: none`) behind content, letting its translucent antique-gold arcs and geometric quill silhouette breathe through the Hero and outer parchment margins without boxing off the Hero.
- **Vertical Rhythm:** Standard sections use `clamp(4.5rem, 9vw, 7rem)` vertical padding; the closing Invitation band uses `clamp(5rem, 10vw, 8rem)`.
- **Responsive Breakpoints:**
  - **Desktop (≥1024px):** Tenets render as a 3-column grid with Peace spanning 2 columns; Pillars render as a symmetric equal 2×2 grid; Anatomy and DualRitual sit side by side.
  - **Tablet (768px–1023px):** Tenets shift to 2 columns (Peace full width); header nav stays intact; margins narrow evenly.
  - **Mobile (<768px):** All multi-column grids stack cleanly to 1 column; header collapses non-CTA links leaving the brand mark and `Begin`; buttons span full width; minimum `44px` touch target height enforced on every link, input, and button.

## Elevation & Depth

Depth uses calm tonal layering across three warm neutral stops (`surface`, `surface-low`, `surface-card`), with soft ambient shadows reserved strictly for focal cards and the ceremonial wax seal.

### Shadow Vocabulary
- **Card** (`0 1px 1px rgba(0, 0, 0, 0.05)`): Subtle grounding beneath crisp white tenet cards sitting on `surface-low`.
- **Lifted** (`0 10px 15px -3px rgba(0, 0, 0, 0.1)`): One step up for the dark plum Peace tenet card.
- **Elevated** (`0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)`): Reserved for the interactive Sandbox card.
- **Button** (`0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)`): Gentle lift on solid primary buttons.
- **Wax Seal Shadow** (`drop-shadow(0 12px 20px rgba(38, 4, 47, 0.22))`): Soft plum-tinted drop shadow giving the scalloped entry wax seal subtle physical weight against the scroll seam.

### Named Rules
**The Earned Shadow Rule.** Keep structural grids, rows, and nested notes flat via tonal shifts (`surface` vs `surface-low`). Reserve pronounced shadows strictly for focal interactive objects (the Sandbox card and the Wax Seal medallion).

## Shapes

The form language balances crisp hand-trimmed paper geometry against pure circular seals:
- **Cards & Containers:** `8px` (`md`) for Tenet cards and Sandbox action deck, `12px` (`lg`) for Pillars cards and icon tiles, `16px` (`xl`) for the focal Sandbox card.
- **Controls & Inputs:** `4px` (`sm`) for buttons; bottom-hairline (`border-radius: 0`) for the dark Invitation email field so it feels like writing on a ledger line.
- **Chips:** `2px` (`chip`) crisp rectilinear corners.
- **Seals & Motifs:** Pure circles (`9999px`) for the flat `10px` plum section-edge dot, scroll-cue ink drop, and the scalloped crimson wax seal perimeter.
- **Dividers:** Each `[data-reveal]` section displays a flat `1px` imperial-plum top hairline anchored by a solid `10px` plum dot at top-left.

## Components

### Buttons
- **Shape:** Gently squared (`4px` radius), uppercase tracked Inter (`0.8125rem`, `0.13em`), minimum `44px` tall.
- **Primary (`Save Note`):** Plum container (`primary-container`) with parchment ink (`surface`) and button shadow. Hover shifts to deeper `primary` and lifts `1px`; active presses to `scale(0.985)`.
- **Invitation Outlined (`Notify Me`):** Translucent gold wash (`rgba(254, 212, 136, 0.08)`), `1px` border in `gold-light`, text in `gold-pale`, paired with the seal icon. Hover fills solid `gold` with white ink.

### Chips & Tags
- **Style:** Rectilinear `2px` radius, `0.25rem 0.625rem` padding, uppercase `label` Inter (`0.625rem`).
- **Variants:** Neutral linen (`chip` bg, `primary` text) for `Personal Note` tags; soft gold wash (`tenet-chip` bg, `gold` text) on light tenet cards; `primary-container` pill (`12px` radius) with `gold-pale` text on the dark Peace card.

### Cards / Containers
- **Tenet Card:** `8px` radius, `surface-card` bg, subtle `card` shadow, `2rem` padding (no cramped fixed min-height). Peace spans 2 columns in `primary` with `lifted` shadow.
- **Pillar Card:** Equal 2×2 grid, `12px` radius, `surface-low` bg, flat (no shadow), `2.25rem` padding, icon tile + heading + plain-language copy only (no nested preview cards).
- **Sandbox Card:** `16px` radius, `surface-card` bg, `elevated` shadow, `3rem` padding (`1.5rem` mobile), housing transparent editable title/body fields, the `overlay-50` action deck, and a live `role="status"` feedback line.

### Inputs / Fields
- **Sandbox Editor:** Borderless transparent `<input>` (Playfair Display italic `1.5rem`) and `<textarea>` (Newsreader `1.1875rem`), placeholder in `placeholder-on-light`, gold `:focus-visible` outline (`2px solid`, `4px` offset).
- **Invitation Email:** Transparent bottom-hairline field (`1px solid on-dark-muted`, `border-radius: 0`), italic Newsreader `1.1875rem`, `placeholder` tint on dark, transitions to `gold-light` bottom border and focus ring on `:focus-visible`.

### Navigation
- **Header:** Full-width top bar (`padding-block: 1.5rem`) holding **The Ruled A** mark (`30px`, scales `1.08` on hover), `Aphorms` Playfair Display wordmark, and uppercase Inter anchor links (`44px` min-height) with a drawn `gold-light` bottom rule on hover/focus (`background-size: 0 -> 100% 1px`). Mobile hides non-CTA links, keeping `Begin`.
- **Footer:** Full-width restrained bar with `26px` mark, wordmark + canonical tagline, matching drawn-underline links, and `aphorms.casa • - Lucifer516-sudoer` signoff.

### Signature Components
- **Wax-Sealed Scroll Gate (`ScrollSealGate`):** Fixed initial overlay framing a centered `780px` parchment scroll with subtle rolled top/bottom tonal gradients, horizontal gold binding ribbon, and a scalloped crimson wax seal carrying the gold **The Ruled A** mark. Clicking releases the seal, parts the ribbon, and slowly unrolls both halves (`1.45s`, `power3.inOut`) as the Hero begins its typing reveal. Deep-link hashes (`#tenets`, `#sandbox`, etc.) bypass it automatically; `prefers-reduced-motion: reduce` opens instantaneously.
- **Hero Typing & Straight Pen Rule:** Word-safe per-character smooth glide typing across *"Every thought deserves a plate to be tasted."* with a subtle gold caret, followed by a perfectly straight left-to-right gold stroke (`1.0s`, `power2.inOut`) ending with a plum ink dot, one-sentence subtitle, GitHub-linked `- Lucifer516-sudoer` signature, and downward `"Scroll"` cue.
- **Storytelling Quill Backdrop (`StoryQuillBackdrop`):** Fixed full-viewport low-opacity SVG layer (`z-index: 0`, `pointer-events: none`) that draws five overlapping narrative beats—folio arcs, margin rules, a geometric quill silhouette, cursive sweeps, and a closing seal ring—scrubbed smoothly to native scroll via `GSAP ScrollTrigger` (`scrub: 1.4`).

## Do's and Don'ts

### Do:
- **Do** use CSS custom properties from `src/styles/tokens.css` in every stylesheet; never hardcode raw hex values in section CSS.
- **Do** keep **Aphorms** as the brand name, **"Every thought deserves a plate to be tasted."** as the canonical tagline, and **The Ruled A** flat mark without added glow/container noise.
- **Do** maintain plain, accessible copy that intermediate readers understand immediately (avoid unnecessary archival/literary jargon in UI controls).
- **Do** preserve native browser scrolling, `44px` minimum touch targets, WCAG AA contrast (`outline` / `placeholder-on-light` on light, `gold-light` / `placeholder` on dark), and `prefers-reduced-motion` static fallbacks.
- **Do** gate GSAP reveals inside `gsap.matchMedia()` for `(prefers-reduced-motion: no-preference)` so content is never trapped invisible.

### Don't:
- **Don't** nest bordered or shadowed mini-cards inside content cards (keep cards calm and flat-surfaced).
- **Don't** add unrequested floating pens, parallax drift, scroll-jacking libraries (e.g., Lenis), or chaotic per-tile stagger animations.
- **Don't** introduce dark mode styles on the current landing page (`color-scheme: light` only).
- **Don't** add fake paper/grain image textures, deckle borders, or unsupported cryptographic/encryption claims.
- **Don't** cite `DESIGN.md` prose from before this document; `src/styles/tokens.css` and this file are aligned as the single source of truth.
