import { useEffect, useLayoutEffect, useRef } from 'react'
import { Container } from '../components/ui'
import { gsap, NO_MOTION_PREF_QUERY } from '../lib/gsap'
import './Hero.css'

/** Fraction of the viewport the hero takes to finish its exit. */
const EXIT_DISTANCE = 0.6

/* Ambient motes: the light in the room. Positions and timings are
 * fixed so the field is identical on every reload rather than jittering
 * between them. Purely decorative, hence aria-hidden. */
const MOTES = [
  { left: 9, top: 30, size: 3, drift: 26, duration: 26, delay: 0 },
  { left: 18, top: 64, size: 2, drift: 18, duration: 31, delay: -6 },
  { left: 27, top: 22, size: 2, drift: 22, duration: 24, delay: -12 },
  { left: 36, top: 76, size: 3, drift: 16, duration: 29, delay: -3 },
  { left: 62, top: 26, size: 2, drift: 24, duration: 27, delay: -9 },
  { left: 71, top: 70, size: 3, drift: 20, duration: 33, delay: -15 },
  { left: 80, top: 38, size: 2, drift: 28, duration: 23, delay: -5 },
  { left: 88, top: 62, size: 3, drift: 14, duration: 30, delay: -18 },
  { left: 47, top: 16, size: 2, drift: 20, duration: 25, delay: -11 },
  { left: 55, top: 84, size: 2, drift: 22, duration: 28, delay: -7 },
] as const

/** Splits a phrase into word spans containing per-character spans so typing
 *  never breaks mid-word on wrap and keeps exact final font metrics. */
function TypedWords({ text }: { text: string }) {
  const words = text.split(' ')
  return (
    <>
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`}>
          <span className="hero__word">
            {Array.from(word).map((ch, cIdx) => (
              <span key={`${wIdx}-${cIdx}`} className="hero__char">
                {ch}
              </span>
            ))}
          </span>
          {wIdx < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </>
  )
}

export function Hero({ ready = true }: { ready?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null)

  /* Scroll-exit variable: drives outer element fade/translate cleanly
     without touching the inner elements animated by GSAP on arrival. */
  useEffect(() => {
    const root = document.documentElement

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0

    const update = () => {
      frame = 0
      const limit = window.innerHeight * EXIT_DISTANCE
      const progress = Math.min(Math.max(window.scrollY / limit, 0), 1)
      root.style.setProperty('--hero-progress', progress.toFixed(4))
    }

    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })

    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame !== 0) cancelAnimationFrame(frame)
      root.style.removeProperty('--hero-progress')
    }
  }, [])

  /* Hero arrival:
     1. Smooth per-character typing animation across the quote with a subtle ink caret.
     2. Straight pen-stroked underline drawn left-to-right, ending with an ink dot.
     3. Subtitle, signature, and downward scroll cue settling cleanly above the fold. */
  useLayoutEffect(() => {
    const scope = sectionRef.current
    if (!scope) return

    const mm = gsap.matchMedia()

    mm.add(NO_MOTION_PREF_QUERY, () => {
      const chars = scope.querySelectorAll<HTMLElement>('.hero__char')
      const caret = scope.querySelector<HTMLElement>('.hero__caret')
      const flourishPath = scope.querySelector<SVGPathElement>('.hero__flourish-path')
      const flourishDot = scope.querySelector<SVGCircleElement>('.hero__flourish-dot')
      const stemPath = scope.querySelector<SVGPathElement>('.hero__scroll-stem-path')
      const subtitle = scope.querySelector<HTMLElement>('.hero__subtitle-inner')
      const signature = scope.querySelector<HTMLElement>('.hero__signature-inner')
      const scrollDrop = scope.querySelector<HTMLElement>('.hero__scroll-drop')
      const scrollLabel = scope.querySelector<HTMLElement>('.hero__scroll-label')

      const flourishLength = flourishPath ? flourishPath.getTotalLength() : 0
      const stemLength = stemPath ? stemPath.getTotalLength() : 0

      if (flourishPath && flourishLength > 0) {
        gsap.set(flourishPath, {
          strokeDasharray: flourishLength,
          strokeDashoffset: flourishLength,
        })
      }

      if (flourishDot) {
        gsap.set(flourishDot, {
          opacity: 0,
          scale: 0,
          transformOrigin: '50% 50%',
        })
      }

      if (stemPath && stemLength > 0) {
        gsap.set(stemPath, {
          strokeDasharray: stemLength,
          strokeDashoffset: stemLength,
        })
      }

      /* While the wax-sealed scroll is still closed, hold the Hero at frame 0
         so the typing + pen stroke surprise plays as the scroll unrolls. */
      if (!ready) {
        gsap.set(chars, { opacity: 0, y: 4 })
        if (caret) gsap.set(caret, { opacity: 0 })
        gsap.set([subtitle, signature, scrollDrop, scrollLabel].filter(Boolean), { opacity: 0 })
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      /* 1. Smooth character typing across the headline */
      if (chars.length > 0) {
        tl.fromTo(
          chars,
          { opacity: 0, y: 4 },
          {
            opacity: 1,
            y: 0,
            duration: 0.22,
            stagger: 0.028,
            ease: 'power2.out',
            clearProps: 'transform',
          },
          0.1,
        )
      }

      if (caret) {
        tl.fromTo(
          caret,
          { opacity: 0 },
          { opacity: 0.85, duration: 0.15 },
          0.1,
        ).to(
          caret,
          { opacity: 0, duration: 0.3, ease: 'power2.out' },
          1.45,
        )
      }

      /* 2. Straight pen stroke left-to-right, then tap the dot */
      if (flourishPath && flourishLength > 0) {
        tl.to(
          flourishPath,
          {
            strokeDashoffset: 0,
            duration: 1.0,
            ease: 'power2.inOut',
          },
          0.7,
        )
      }

      if (flourishDot) {
        tl.to(
          flourishDot,
          {
            opacity: 1,
            scale: 1,
            duration: 0.24,
            ease: 'power2.out',
          },
          1.66,
        )
      }

      /* 3. Subtitle, signature, and downward scroll cue */
      tl.fromTo(
        [subtitle, signature].filter(Boolean),
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          clearProps: 'transform',
        },
        1.1,
      )

      if (stemPath && stemLength > 0) {
        tl.to(
          stemPath,
          {
            strokeDashoffset: 0,
            duration: 0.5,
            ease: 'power2.out',
          },
          1.75,
        )
      }

      tl.fromTo(
        [scrollDrop, scrollLabel].filter(Boolean),
        { opacity: 0, y: -4 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.08,
          clearProps: 'transform',
        },
        1.95,
      )

      if (scrollDrop) {
        gsap.to(scrollDrop, {
          y: 5,
          opacity: 0.55,
          duration: 1.6,
          delay: 2.4,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        })
      }
    })

    return () => mm.revert()
  }, [ready])

  return (
    <section ref={sectionRef} className="hero" id="top" aria-labelledby="hero-title">
      <span className="hero__glow hero__glow--plum" aria-hidden="true" />
      <span className="hero__glow hero__glow--rose" aria-hidden="true" />

      <div className="hero__motes" aria-hidden="true">
        {MOTES.map((mote) => (
          <span
            key={`${mote.left}-${mote.top}`}
            className="hero__mote"
            style={
              {
                left: `${mote.left}%`,
                top: `${mote.top}%`,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
                '--mote-drift': `${mote.drift}px`,
                '--mote-duration': `${mote.duration}s`,
                '--mote-delay': `${mote.delay}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="hero__reveal">
        <Container className="hero__inner">
          <h1 className="hero__title" id="hero-title">
            <span className="hero__line hero__line--first">
              <TypedWords text="Every" />{' '}
              <em>
                <TypedWords text="thought" />
              </em>{' '}
              <TypedWords text="deserves a" />{' '}
            </span>
            <span className="hero__line hero__line--second">
              <em className="hero__title-accent">
                <TypedWords text="plate to be tasted" />
              </em>
              <span className="hero__char">.</span>
              <span className="hero__caret" aria-hidden="true" />
            </span>
          </h1>

          {/* Straight pen-stroked rule left-to-right ending with an ink dot */}
          <div className="hero__flourish" aria-hidden="true">
            <svg
              className="hero__flourish-svg"
              viewBox="0 0 320 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                className="hero__flourish-path"
                d="M16 9 L290 9"
                strokeLinecap="round"
              />
              <circle className="hero__flourish-dot" cx="301" cy="9" r="2.75" />
            </svg>
          </div>

          <p className="hero__subtitle">
            <span className="hero__subtitle-inner">
              A quiet sanctuary to write aphorisms in private, converse with an intellectual AI
              companion, and share with real people only when you choose.
            </span>
          </p>

          <p className="hero__signature">
            <span className="hero__signature-inner">
              <a
                className="hero__signature-link"
                href="https://github.com/Lucifer516-sudoer/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>- Lucifer516-sudoer</span>
                <svg
                  className="hero__signature-arrow"
                  width="11"
                  height="11"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 9 9 3M4.5 3H9v4.5"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </span>
          </p>
        </Container>
      </div>

      <a className="hero__scroll-cue" href="#tenets" aria-label="Scroll to The Five Royal Tenets">
        <svg
          className="hero__scroll-stem"
          viewBox="0 0 12 36"
          width="12"
          height="36"
          fill="none"
          aria-hidden="true"
        >
          <path
            className="hero__scroll-stem-path"
            d="M6 1 L6 35"
            strokeLinecap="round"
          />
        </svg>
        <span className="hero__scroll-drop" aria-hidden="true" />
        <span className="hero__scroll-label">Scroll</span>
      </a>
    </section>
  )
}
