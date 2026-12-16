import { useLayoutEffect, useRef } from 'react'
import { gsap, NO_MOTION_PREF_QUERY, ScrollTrigger } from '../lib/gsap'
import './StoryQuillBackdrop.css'

/**
 * Full-viewport Awwwards-style storytelling backdrop.
 * As the visitor scrolls from Hero through Invitation, five restrained
 * calligraphic layers — ledger arcs, vertical folio rules, a minimal
 * geometric quill outline, flowing ink curves, and a closing seal ring —
 * draw themselves sequentially in translucent antique-gold ink behind
 * the content. Purely decorative (`aria-hidden`), native-scroll driven
 * via GSAP ScrollTrigger (`scrub: 1.4`), and static under reduced motion.
 */
export function StoryQuillBackdrop() {
  const rootRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const scope = rootRef.current
    if (!scope) return

    const paths = Array.from(scope.querySelectorAll<SVGGeometryElement>('[data-story-stroke]'))
    const quillGroup = scope.querySelector<SVGGElement>('[data-story-quill]')
    const dots = Array.from(scope.querySelectorAll<SVGCircleElement>('[data-story-dot]'))

    if (paths.length === 0) return

    const mm = gsap.matchMedia()

    mm.add(NO_MOTION_PREF_QUERY, () => {
      const prepared = paths.map((el) => {
        const len = el.getTotalLength()
        gsap.set(el, {
          strokeDasharray: len,
          strokeDashoffset: len,
        })
        return { el, len, chapter: Number(el.dataset.chapter ?? '0') }
      })

      if (dots.length > 0) {
        gsap.set(dots, { opacity: 0, scale: 0.4, transformOrigin: '50% 50%' })
      }

      if (quillGroup) {
        gsap.set(quillGroup, {
          y: 36,
          rotation: -6,
          transformOrigin: '50% 50%',
        })
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.4,
          invalidateOnRefresh: true,
        },
      })

      /* Draw each chapter's ink strokes in staggered overlapping narrative beats */
      for (const { el, chapter } of prepared) {
        const startAt = Math.min(0.82, chapter * 0.17)
        tl.to(
          el,
          {
            strokeDashoffset: 0,
            duration: 0.28,
            ease: 'none',
          },
          startAt,
        )
      }

      /* Gently glide & tilt the giant geometric quill silhouette as you read */
      if (quillGroup) {
        tl.to(
          quillGroup,
          {
            y: -48,
            rotation: 5,
            duration: 1,
            ease: 'none',
          },
          0,
        )
      }

      /* Quietly settle ink anchor dots as each chapter concludes */
      dots.forEach((dot, idx) => {
        tl.to(
          dot,
          {
            opacity: 0.22,
            scale: 1,
            duration: 0.08,
            ease: 'power2.out',
          },
          Math.min(0.92, 0.18 + idx * 0.22),
        )
      })

      ScrollTrigger.refresh()

      return () => {
        tl.scrollTrigger?.kill()
        tl.kill()
      }
    })

    return () => mm.revert()
  }, [])

  return (
    <div ref={rootRef} className="story-quill" aria-hidden="true">
      <div className="story-quill__wash" />
      <svg
        className="story-quill__svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Chapter 0 — Opening folio arcs */}
        <path
          data-story-stroke
          data-chapter="0"
          className="story-quill__stroke story-quill__stroke--gold-soft"
          d="M -60 720 C 260 540, 420 180, 740 120 C 1020 68, 1240 200, 1510 80"
        />
        <path
          data-story-stroke
          data-chapter="0"
          className="story-quill__stroke story-quill__stroke--plum"
          d="M 120 -40 L 120 940"
        />
        <path
          data-story-stroke
          data-chapter="0"
          className="story-quill__stroke story-quill__stroke--plum"
          d="M 1320 -40 L 1320 940"
        />

        {/* Chapter 1 — Ledger margin sweep & serif baseline */}
        <path
          data-story-stroke
          data-chapter="1"
          className="story-quill__stroke story-quill__stroke--gold"
          d="M 64 160 C 190 290, 90 520, 210 740"
        />
        <path
          data-story-stroke
          data-chapter="1"
          className="story-quill__stroke story-quill__stroke--gold-soft"
          d="M 40 780 Q 260 760 440 830"
        />

        {/* Chapter 2 — Minimalist architectural quill feather & nib outline on right field */}
        <g data-story-quill>
          <path
            data-story-stroke
            data-chapter="2"
            className="story-quill__stroke story-quill__stroke--quill"
            d="M 1220 710 C 1275 560, 1345 360, 1390 150 C 1260 220, 1185 370, 1165 535 C 1158 595, 1175 660, 1220 710 Z"
          />
          <path
            data-story-stroke
            data-chapter="2"
            className="story-quill__stroke story-quill__stroke--gold-soft"
            d="M 1188 785 L 1390 150"
          />
          <path
            data-story-stroke
            data-chapter="2"
            className="story-quill__stroke story-quill__stroke--gold"
            d="M 1212 430 L 1285 405 M 1192 500 L 1268 475 M 1182 570 L 1252 548"
          />
        </g>

        {/* Chapter 3 — Flowing cursive ink ribbon curves across lower margins */}
        <path
          data-story-stroke
          data-chapter="3"
          className="story-quill__stroke story-quill__stroke--gold"
          d="M -40 420 C 140 340, 230 560, 160 760 C 110 900, 310 880, 420 780"
        />
        <path
          data-story-stroke
          data-chapter="3"
          className="story-quill__stroke story-quill__stroke--plum"
          d="M 1480 610 C 1320 700, 1180 620, 1080 790"
        />

        {/* Chapter 4 — Converging geometric seal ring completing the narrative */}
        <circle
          data-story-stroke
          data-chapter="4"
          className="story-quill__stroke story-quill__stroke--gold-soft"
          cx="188"
          cy="240"
          r="92"
        />
        <circle
          data-story-stroke
          data-chapter="4"
          className="story-quill__stroke story-quill__stroke--gold"
          cx="188"
          cy="240"
          r="64"
        />

        {/* Quiet anchor ink drops */}
        <circle data-story-dot className="story-quill__dot" cx="120" cy="160" r="3" />
        <circle data-story-dot className="story-quill__dot" cx="1320" cy="710" r="3" />
        <circle data-story-dot className="story-quill__dot" cx="188" cy="240" r="3.5" />
      </svg>
    </div>
  )
}
