import { useLayoutEffect } from 'react'
import { gsap, NO_MOTION_PREF_QUERY, ScrollTrigger } from '../lib/gsap'

/**
 * Orchestrates the "gift unwrap" reveal for every `[data-reveal]` section:
 * - Imperial-plum top hairline draws left-to-right (`.is-in` + background-size).
 * - Section container unwraps smoothly via `clip-path: inset(10% 0% 0% 0%)` -> `0%`
 *   paired with a weighted upward settle (`y: 32 -> 0`, `opacity: 0 -> 1`,
 *   `duration: 0.95`, `ease: "power3.out"`).
 * - Calm 2-tier pacing (`0.1s` stagger between section header/intro and body/grid)
 *   rather than chaotic per-card tile pop-ins.
 *
 * Scoped inside `gsap.matchMedia()` for `(prefers-reduced-motion: no-preference)`,
 * so reduced-motion visitors and no-JS environments see all content immediately.
 */
export function useReveal() {
  useLayoutEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (sections.length === 0) return

    const mm = gsap.matchMedia()

    mm.add(NO_MOTION_PREF_QUERY, () => {
      const triggers: ScrollTrigger[] = []

      for (const section of sections) {
        const container = section.querySelector<HTMLElement>(':scope > .container')
        if (!container) {
          section.classList.add('is-in')
          continue
        }

        const header = container.querySelector<HTMLElement>(':scope > header')
        const bodyNodes = Array.from(container.children).filter(
          (el): el is HTMLElement => el !== header,
        )

        /* Partition Invitation (which has no <header>) into 2 composed tiers:
           intro (emblem + title + subtitle) and action (form + status + guarantees). */
        const tierOne: HTMLElement[] = header
          ? [header]
          : bodyNodes.slice(0, Math.min(3, bodyNodes.length))
        const tierTwo: HTMLElement[] = header
          ? bodyNodes
          : bodyNodes.slice(Math.min(3, bodyNodes.length))

        gsap.set(section, { backgroundSize: '0% 1px' })
        gsap.set(container, {
          opacity: 0,
          y: 32,
          clipPath: 'inset(10% 0% 0% 0%)',
        })
        if (tierOne.length > 0) gsap.set(tierOne, { opacity: 0, y: 14 })
        if (tierTwo.length > 0) gsap.set(tierTwo, { opacity: 0, y: 18 })

        const reveal = () => {
          section.classList.add('is-in')

          const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

          tl.to(
            section,
            {
              backgroundSize: '100% 1px',
              duration: 0.55,
              ease: 'power2.out',
            },
            0,
          ).to(
            container,
            {
              opacity: 1,
              y: 0,
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.95,
              clearProps: 'clipPath,transform',
            },
            0.05,
          )

          if (tierOne.length > 0) {
            tl.to(
              tierOne,
              {
                opacity: 1,
                y: 0,
                duration: 0.7,
                clearProps: 'transform',
              },
              0.12,
            )
          }

          if (tierTwo.length > 0) {
            tl.to(
              tierTwo,
              {
                opacity: 1,
                y: 0,
                duration: 0.78,
                clearProps: 'transform',
              },
              0.22,
            )
          }
        }

        const st = ScrollTrigger.create({
          trigger: section,
          start: 'top 82%',
          once: true,
          onEnter: reveal,
          onEnterBack: reveal,
        })

        triggers.push(st)
      }

      ScrollTrigger.refresh()

      return () => {
        for (const st of triggers) st.kill()
      }
    })

    /* Ensure reduced-motion / unmatched queries never leave sections unmarked. */
    if (!window.matchMedia(NO_MOTION_PREF_QUERY).matches) {
      for (const section of sections) section.classList.add('is-in')
    }

    return () => mm.revert()
  }, [])
}
