import { MotionConfig } from 'motion/react'
import { useCallback, useState } from 'react'
import { About } from './components/About'
import { Brands } from './components/Brands'
import { Contact } from './components/Contact'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { KeywordStrip } from './components/KeywordStrip'
import { Nav } from './components/Nav'
import { Preloader } from './components/Preloader'
import { Process } from './components/Process'
import { Services } from './components/Services'
import { Work } from './components/Work'
import { Cursor } from './components/ui/Cursor'
import { SmoothScrollProvider } from './hooks/useSmoothScroll'

const SEEN_KEY = 'vm-intro-seen'

/** Preloader runs once per session and never under prefers-reduced-motion. */
function shouldShowPreloader(): boolean {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return sessionStorage.getItem(SEEN_KEY) !== '1'
  } catch {
    return false
  }
}

export default function App() {
  const [preloading, setPreloading] = useState(shouldShowPreloader)
  const [ready, setReady] = useState(() => !shouldShowPreloader())

  const onReveal = useCallback(() => {
    setReady(true)
    try {
      sessionStorage.setItem(SEEN_KEY, '1')
    } catch {
      /* storage unavailable: ignore */
    }
  }, [])
  const onDone = useCallback(() => setPreloading(false), [])

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        {preloading && <Preloader onReveal={onReveal} onDone={onDone} />}
        <Cursor />
        <Nav />
        <main id="main">
          <Hero ready={ready} />
          <KeywordStrip />
          <Services />
          <Work />
          <Brands />
          <Process />
          <About />
          <Contact />
        </main>
        <Footer />
        <FloatingWhatsApp show={ready} />
      </SmoothScrollProvider>
    </MotionConfig>
  )
}
