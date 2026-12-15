# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Reflective thinkers and writers capturing aphorisms, philosophical musings, reflections, and dark humor privately before selectively sharing them.
- **Secondary:** First-time and returning visitors on `aphorms.casa` evaluating whether Aphorms is for them and trying the interactive "Taste a Thought" sandbox.

## Product Purpose

Aphorms is a quiet personal library and sanctuary for capturing, storing, and maturing thoughts—paired with an intellectual AI companion for dialogue and a deliberative Public Salon for selective human sharing—without algorithmic feeds, follower counts, or vanity engagement loops.

Success means a visitor immediately grasps Aphorms's calm, distraction-free purpose, can experience inscribing a thought in the sandbox, and—once the application backend is built—can write, organize, converse with the AI companion, and publish single thought plates on their own terms.

## Positioning

A private-by-default thought vault with an intellectual AI companion and a slow, deliberative Public Salon—combining quiet solitude for thinking ("YouTube for Aphorisms" without noisy social mechanics) with deliberate, selective sharing.

## Operating Context

- **Current shipped scope (`aphorms.casa`):** Static single-page landing site (React 19 + TypeScript + Vite) deployed on Cloudflare Pages, featuring seven editorial sections and the local-only "Taste a Thought" interactive sandbox and invitation email form.
- **Deferred product phases:** Authentication, Personal Library/Dashboard, Thought Editor, Thought Detail, Living Bookshelves/Collections, Rediscovery, and the Intellectual AI Companion live in product planning (`IDEA.md`, `docs/SPEC.md` §11) and are not yet implemented.
- **Workflow artifacts & units:** Thought Plates (the core unit of writing), Living Bookshelves (thematic folios), the Distraction-Free Quill (composition canvas), the Companion (intellectual AI dialogue), and the Public Salon (selective publication).

## Capabilities and Constraints

- **No backend, auth, or persistence yet:** The current site is a client-rendered static bundle (`dist/`) with no API endpoints, database, or user accounts.
- **Placeholder confirmations:** The "Taste a Thought" sandbox (`Sealed into the private ledger`) and Grand Invitation form (`Your private vault is reserved`) operate strictly in local React state and are placeholder confirmations until a backend exists.
- **No unsupported cryptographic/encryption claims:** Do not claim client-side encryption, zero-telemetry cryptographic verification, or "Seal Intact" security guarantees unless actually implemented and verified.
- **No dark mode (current landing scope):** Light-only experience (`color-scheme: light`) for the current landing page.
- **Undecided product facts:** Backend/auth provider details, AI companion conversation mechanics and data model, and pricing/monetization remain undecided.

## Brand Commitments

- **Brand name:** **Aphorms** *(note: current codebase/copy still uses "Aphorm" in several places and should be aligned to "Aphorms")*.
- **Canonical tagline:** **"Every thought deserves a plate to be tasted."** *(note: current site copy says "needs" in places and should align to "deserves")*.
- **Brand mark:** Keep **The Ruled A** mark (`public/assets/aphorm-mark.svg`, `public/assets/aphorm-mark-gold.svg`, `public/favicon.svg`).
- **Core values:** Authenticity, Elegance, Understated Regality, Freedom, Peace.
- **Author attribution:** `Lucifer516-sudoer`.

## Evidence on Hand

- **Local assets & product docs:** `IDEA.md`, `docs/SPEC.md`, `docs/SPEC-ROYAL-SCROLL.md`, `docs/DECISIONS.md`, `src/data/content.ts`, `public/assets/aphorm-mark.svg`, `public/assets/aphorm-mark-gold.svg`, `public/img/*.svg` (25 local SVG icons).
- **Sample / editorial copy (not external proof):** `SALON_QUOTES` ("Curator Aurelius", "Scribe Eleanor" in `src/data/content.ts`), `TEMPLATES`, tenets, and pillars are authored sample/editorial copy—never cite them as real user testimonials, live usage metrics, or press.
- **Absences not to fabricate:** No external user testimonials, press quotes, customer counts, benchmark numbers, or implemented encryption guarantees exist on hand.

## Product Principles

1. **Private contemplation before performance:** Capture and reflection stay private by default; sharing to the Public Salon is always deliberate and free of vanity metrics.
2. **Quiet focus over digital noise:** Protect the thinker's attention—avoid algorithmic feeds, engagement counters, and unnecessary chrome.
3. **Voice and intellectual depth:** Preserve the author's authentic voice (from philosophical musings to dark humor) and pair solitary writing with thoughtful AI dialogue.
4. **Honesty in capabilities and proof:** Never invent testimonials, reservation guarantees, or cryptographic claims that the shipped software does not back.

## Accessibility & Inclusion

- Meet WCAG AA contrast across all body text, muted labels, and interactive controls.
- Maintain semantic landmarks (`header`, `main`, `section`, `footer`), one `h1`, non-skipped heading levels, programmatic input labels, and announced validation/status messages.
- Support full keyboard navigation with visible focus indicators, `prefers-reduced-motion` static fallbacks, and `<noscript>` readability.
