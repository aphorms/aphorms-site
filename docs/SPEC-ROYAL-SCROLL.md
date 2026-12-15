# SPEC — Aphorm Landing Page: Royal Scroll Theme

Base spec: `docs/SPEC.md` (the landing page — approved and implemented).
This document scopes the **Royal Scroll theme**: a single centered vellum scroll
column on parchment margins, imperial plum + antique gold accents restrained,
one orchestrated scroll-unroll motion replacing scattered parallax drift,
flat clean edges, subtle wax-seal/thread motifs at section edges.

## 1. Goals

1. **One unifying scroll shell** around all 7 existing sections. The Hero
   displays the quote, hand-drawn SVG flourish, one-sentence subtitle,
   signature, and downward scroll cue; Tenets, Pillars, Anatomy, DualRitual,
   Sandbox, and Invitation retain their markup and structure (with brand copy
   aligned to **Aphorms**).
2. **One orchestrated unwrap motion:** as the visitor scrolls, each section
   draws its top imperial-plum hairline and unwraps via `clip-path` + weighted
   upward settle (`power3.out`) through GSAP `ScrollTrigger`. Replaces the
   earlier CSS-only unroll and Phase 10 parallax drift, without any floating pen
   overlay.
3. **Flat, clean edges:** equal left/right content edges, no curled-paper
   deckle effects, no fake paper texture, no ornament for ornament's sake.
4. **Restrained imperial accents:** plum `#26042f` as royal thread/seal,
   antique gold `#775a19` as illumination. Subtle wax-seal / thread motifs at
   section edges.
5. **Accessibility preserved:** motion disabled under `prefers-reduced-motion`
   and on touch; content fully visible and static in those cases; all
   existing ARIA/labels/focus rings intact.
6. **GSAP (`ScrollTrigger`) only** — no other new runtime dependencies, no
   scroll-jacking (native scroll preserved), no backend, no dark mode, no auth.

## 2. Non-goals

- **No redesign of section internals.** Copy, composition, tokens unchanged.
- **No new sections.** Hero stays line-alone; all 7 sections retained.
- **No per-element parallax drift.** Replaced by the single unroll motion.
- **No fake paper texture** (deckle edges, grain, parchment image backgrounds).
- **No push to GitHub** unless the user asks. Work stays on `feat/royal-scroll`.

## 3. Users

- Primary: first-time visitor on `aphorms.casa` deciding whether Aphorm is for
  them. The scroll shell must feel dignified, not decorative.
- Secondary: the visitor using the "Taste a Thought" sandbox — the one working
  widget.

## 4. Layout

- **One centered vellum scroll column**, `max-width: var(--reading-max)`
  (~780px), flanked by wide parchment margins — like an imperial folio.
- Equal left/right content edges at every width.
- All 7 sections live inside the scroll column; no full-width alternating
  bands.
- Hairline imperial-plum rules at section edges (replaces the drawn-scroll
  hairline).
- At mobile (<768), the column fills the width with normal side padding;
  margins narrow but stay equal.

## 5. Motion

- **Hero reveal:** Smooth character typing across the quote, straight
  left-to-right gold pen underline ending with an ink dot, subtitle, signature,
  and bottom scroll cue (`Scroll`).
- **Section gift unwrap:** Each `[data-reveal]` section draws its imperial-plum
  top hairline and unwraps its `.container` (`clip-path: inset(10% 0% 0% 0%)` →
  `0%`, `y: 32` → `0`, `duration: 0.95s`, `ease: "power3.out"`) with calm
  2-tier pacing (`start: "top 82%"`, `once: true`).
- Disabled under `prefers-reduced-motion: reduce` via `gsap.matchMedia()` —
  all content fully visible, nothing hidden behind an animation that did not
  run.
- Fenced under `.has-js` so no-JS visitors see everything.

## 6. Accents

- Imperial plum `--primary` (`#26042f`) as royal thread/seal.
- Antique gold `--gold` (`#775a19`) as illumination — used sparingly for
  thread rules and wax-seal motifs only.
- Subtle wax-seal / thread motifs at section edges (flat SVG or CSS, no glow,
  no shadow, no gradient).
- Hero line-alone kept; no emblem added beneath it (per discovery Q6).

## 7. Constraints

- Stack: React 19 + TypeScript + Vite; `gsap` (`ScrollTrigger`) as the sole animation runtime.
- Build output `dist/`; Cloudflare Pages build `npm run build`, output `dist`.
- All assets local; no `figma.com/api` references.
- `color-scheme: light` only.
- WCAG AA contrast maintained.
- All existing accessibility (labels, `aria-describedby`, focus rings,
  landmarks, one `h1`) preserved.

## 8. Acceptance criteria (done = all true)

1. `npm run typecheck` → zero errors.
2. `npm run lint` → zero errors.
3. `npm run build` → zero errors, `dist/` produced.
4. All 7 sections render inside the centered scroll column at 1440, 1024,
   768, 390 and 320 px with no horizontal scrollbar at any width.
5. Equal left/right content edges at every width.
6. Scroll unroll motion present under normal conditions; fully static,
   fully visible under `prefers-reduced-motion: reduce` and on touch.
7. WCAG AA contrast unchanged (tokens already verified).
8. All existing accessibility preserved (labels, status messages, focus
   rings, landmarks, one `h1`).
9. No `figma.com/api` runtime requests; all assets local.
10. No console errors or 404s on load.
11. Nothing pushed to GitHub unless the user asks (work on `feat/royal-scroll`).

## 9. Edge cases

- Scroll unroll interrupted by fast scroll → sections still resolve to fully
  visible state (no content trapped mid-animation).
- Resize during scroll → unroll recalculates, no layout break.
- No JS → `<noscript>` block shows H1, subtitle, CTA; page readable.
- Font CDN unreachable → fallback stacks keep page legible.

## 10. What I'm not doing (naming it, per ponytail)

- Per-section parallax drift (Phase 10) — replaced by the single unroll.
- Curled/deckle paper edges or parchment image backgrounds — fake texture.
- New sections, rewritten copy, or redesigned section internals.
- Wax-seal emblem beneath the hero line (discovery Q6: keep line-alone).
- Pushing to GitHub unless asked.

---

**To approve:** reply "approved" or list changes. On approval I will write
`docs/PLAN.md` Royal Scroll phase tasks and execute them test-first.
