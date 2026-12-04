# PLAN — Aphorm Landing Page: Royal Scroll Theme

Base spec: `docs/SPEC-ROYAL-SCROLL.md` (approved).
Work branch: `feat/royal-scroll` (local only — **no push** unless asked).

Each task has a test. Test-first per the build loop:
1. @tester writes the failing test / check
2. Implement the minimum to pass
3. Run format, lint, type-check, tests; show output
4. Commit

---

## Phase 11 — Royal Scroll Theme

- [ ] **11.1 Layout shell — centered scroll column**
  Add a `.scroll-column` wrapper (max-width ~780px, `margin: 0 auto`, parchment
  background, equal side margins) around all 7 sections in `App.tsx`. Header
  and Footer stay full-width outside the column.
  Test: `npm run build` exits 0; `.scroll-column` present in markup; all 7
  sections are descendants of it; column is centered at 1440px.

- [ ] **11.2 Remove Phase 10 parallax drift**
  Remove `data-parallax` / `data-parallax-layer` attributes from all sections,
  remove `useParallax()` call from `App.tsx`. Remove now-unused
  `src/lib/parallax.js`, `src/lib/parallax.d.ts`, `scripts/parallax-selfcheck.mjs`
  (replaced by the single unroll motion).
  Test: `grep -rn "data-parallax\|useParallax" src` returns nothing;
  `npm run typecheck` exits 0 (no dangling imports).

- [ ] **11.3 Scroll-unroll motion**
  Adjust the reveal so sections rise into view along the central axis as one
  orchestrated unroll (hairline draws first, then content rises — consistent
  timing down the page, not independent staggered fades). Fenced under
  `.has-js` and `prefers-reduced-motion: no-preference`; fully static under
  `prefers-reduced-motion: reduce` and on touch.
  Test: reveal still works under normal motion; under reduced motion all
  sections are fully visible (no `opacity: 0` trapped states).

- [ ] **11.4 Section edge motifs**
  Add a hairline imperial-plum rule at each section's top edge plus a subtle
  flat wax-seal / thread motif (CSS or inline SVG, no glow/shadow/gradient,
  no fake paper texture).
  Test: motifs render in CSS; build clean; no `background-image` pointing to
  external parchment/grain assets.

- [ ] **11.5 Invitation (S7) dark band within scroll column**
  Confirm the dark Grand Invitation section sits inside the scroll column as a
  dark block against parchment margins (imperial contrast, not full-width).
  Test: `.invite` is a descendant of `.scroll-column`; background remains
  `--primary`.

- [ ] **11.6 Re-verify production hygiene**
  `npm run typecheck`, `npm run lint`, `npm run build` all exit 0 with zero
  errors; `dist/` produced.
  Test: run all three; assert zero errors.

- [ ] **11.7 Responsive audit at 1440 / 1024 / 768 / 390 / 320**
  Equal left/right edges at every width; no horizontal scrollbar; type keeps
  editorial character.
  Test: CSS media queries cover each breakpoint; manual browser check at each
  width (no Playwright in this environment — CSS-level inspection + manual
  check, per Phase 9 divergence).

- [ ] **11.8 Update AGENTS.md and ROUTINE.md**
  Reflect the scroll-column layout, any changed run/verify commands, and the
  Royal Scroll theme as the current visual direction.
  Test: `AGENTS.md` and `ROUTINE.md` mention `npm install` / `npm run dev` /
  `npm run build` → `dist`; no stale parallax references.

- [ ] **11.9 Commit on `feat/royal-scroll` (no push)**
  One commit per concern; `git status` clean after commit.
  Test: `git status --short` clean; branch is `feat/royal-scroll`; not on
  `main`.

---

## Divergences from earlier plans

- **Parallax (Phase 10) is removed**, not kept: the Royal Scroll replaces
  scattered per-element drift with one orchestrated unroll motion.
- **No new dependencies** — layout and motion use existing React + CSS only.
- **No push** — commits stay on `feat/royal-scroll` locally until the user
  asks for a push.
- **No Playwright** — breakpoint verification is CSS-level + manual browser
  check (same as Phase 9).

---

**To proceed:** reply "approved" and I'll start task 11.1 (test-first).
