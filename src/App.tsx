import { useState } from 'react'
import { ScrollSealGate } from './components/ScrollSealGate'
import { StoryQuillBackdrop } from './components/StoryQuillBackdrop'
import { Footer } from './sections/Footer'
import { Header } from './sections/Header'
import { Hero } from './sections/Hero'
import { Invitation } from './sections/Invitation'
import { Pillars } from './sections/Pillars'
import { Sandbox } from './sections/Sandbox'
import { Tenets } from './sections/Tenets'
import { Anatomy } from './sections/Anatomy'
import { DualRitual } from './sections/DualRitual'
import { useReveal } from './hooks/useReveal'

function hasDeepLinkHash(): boolean {
  if (typeof window === 'undefined') return false
  const hash = window.location.hash
  return Boolean(hash && hash !== '#top')
}

export function App() {
  const [gateMounted, setGateMounted] = useState(() => !hasDeepLinkHash())
  const [heroReady, setHeroReady] = useState(() => hasDeepLinkHash())

  useReveal()

  return (
    <div className="page-shell">
      <StoryQuillBackdrop />
      {gateMounted && (
        <ScrollSealGate
          onRevealStart={() => setHeroReady(true)}
          onOpened={() => {
            setGateMounted(false)
            document.getElementById('main')?.focus({ preventScroll: true })
          }}
        />
      )}
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      {/* tabIndex={-1} lets the skip link move focus, not just scroll. */}
      <main id="main" className="scroll-column" tabIndex={-1}>
        <Hero ready={heroReady} />
        <Tenets />
        <Pillars />
        <Anatomy />
        <DualRitual />
        <Sandbox />
        <Invitation />
      </main>
      <Footer />
    </div>
  )
}
