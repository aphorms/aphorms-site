import { useEffect, useRef, useState } from 'react'
import { Insignia } from './ui'
import { gsap, prefersReducedMotion, ScrollTrigger } from '../lib/gsap'
import './ScrollSealGate.css'

type ScrollSealGateProps = {
  /** Called as the scroll begins parting so Hero starts its typing reveal. */
  onRevealStart: () => void
  /** Called once the scroll flaps finish unrolling and the overlay unmounts. */
  onOpened: () => void
}

/**
 * Initial wax-sealed folio gate.
 * Clicking the Aphorms wax seal breaks the center ribbon, slowly parts the
 * upper and lower parchment scroll halves, and unveils the Hero typing reveal.
 */
export function ScrollSealGate({ onRevealStart, onOpened }: ScrollSealGateProps) {
  const gateRef = useRef<HTMLDivElement>(null)
  const topHalfRef = useRef<HTMLDivElement>(null)
  const bottomHalfRef = useRef<HTMLDivElement>(null)
  const ribbonRef = useRef<HTMLDivElement>(null)
  const sealWrapRef = useRef<HTMLDivElement>(null)

  const [isOpening, setIsOpening] = useState(false)

  /* Lock root scrolling while the wax seal overlay is mounted.
     Restores unconditionally on unmount (including prefers-reduced-motion). */
  useEffect(() => {
    const prevBodyOverflow = document.body.style.overflow
    const prevHtmlOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevBodyOverflow
      document.documentElement.style.overflow = prevHtmlOverflow
    }
  }, [])

  const handleOpen = () => {
    if (isOpening) return
    setIsOpening(true)

    if (prefersReducedMotion()) {
      onRevealStart()
      onOpened()
      requestAnimationFrame(() => ScrollTrigger.refresh())
      return
    }

    const tl = gsap.timeline({
      onComplete: () => {
        onOpened()
        requestAnimationFrame(() => ScrollTrigger.refresh())
      },
    })

    /* 1. Seal releases and gold binding ribbon parts from the center. */
    tl.to(sealWrapRef.current, {
      scale: 0.84,
      opacity: 0,
      duration: 0.45,
      ease: 'power2.inOut',
    })
      .to(
        ribbonRef.current,
        {
          scaleX: 0,
          opacity: 0,
          duration: 0.55,
          ease: 'power2.inOut',
          transformOrigin: '50% 50%',
        },
        0.08,
      )
      /* 2. Scroll slowly unrolls open while Hero begins typing underneath. */
      .add(() => {
        onRevealStart()
      }, 0.65)
      .to(
        topHalfRef.current,
        {
          yPercent: -102,
          duration: 1.45,
          ease: 'power3.inOut',
        },
        0.34,
      )
      .to(
        bottomHalfRef.current,
        {
          yPercent: 102,
          duration: 1.45,
          ease: 'power3.inOut',
        },
        0.34,
      )
  }

  return (
    <div
      ref={gateRef}
      className="seal-gate"
      role="dialog"
      aria-modal="true"
      aria-labelledby="seal-gate-title"
    >
      <div ref={topHalfRef} className="seal-gate__half seal-gate__half--top">
        <div className="seal-gate__sheet">
          <p className="seal-gate__eyebrow">Aphorms • Private Folio</p>
          <h2 className="seal-gate__title" id="seal-gate-title">
            Sealed for Quiet Reading
          </h2>
        </div>
      </div>

      <div ref={bottomHalfRef} className="seal-gate__half seal-gate__half--bottom">
        <div className="seal-gate__sheet">
          <p className="seal-gate__prompt">
            Break the wax seal to unroll the scroll.
          </p>
          <p className="seal-gate__hint">Click the emblem</p>
        </div>
      </div>

      <div ref={ribbonRef} className="seal-gate__ribbon" aria-hidden="true" />

      <div ref={sealWrapRef} className="seal-gate__seal-wrap">
        <button
          type="button"
          className="seal-gate__seal"
          onClick={handleOpen}
          disabled={isOpening}
          aria-label="Break the Aphorms wax seal to unroll the scroll"
        >
          {/* Scalloped molded wax perimeter + embossed antique-gold ring */}
          <svg
            className="seal-gate__wax-svg"
            viewBox="0 0 120 120"
            aria-hidden="true"
          >
            <path
              className="seal-gate__wax-body"
              d="M60 5 C71 4 79 9 88 14 C97 19 106 26 110 36 C115 47 116 58 113 70 C110 81 104 92 94 100 C84 109 73 114 60 115 C47 115 36 109 26 101 C17 93 10 83 7 71 C4 59 5 47 10 36 C15 25 23 18 33 13 C42 8 50 5 60 5 Z"
            />
            <circle className="seal-gate__wax-ring" cx="60" cy="60" r="42" />
          </svg>
          <Insignia variant="gold" size={40} />
        </button>
      </div>
    </div>
  )
}
