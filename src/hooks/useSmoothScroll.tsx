import Lenis from 'lenis'
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { usePrefersReducedMotion } from './useMediaQuery'

const LenisContext = createContext<Lenis | null>(null)

/**
 * Provides a Lenis smooth-scroll instance (disabled under prefers-reduced-motion,
 * where native anchors + CSS scroll-padding take over).
 * In-page links (href="#id") are smoothly scrolled and focus moves to the target.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion()
  const [lenis, setLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    if (reduced) return
    const instance = new Lenis({ autoRaf: true, lerp: 0.1 })
    setLenis(instance)

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]')
      if (!link) return
      const id = link.getAttribute('href')!.slice(1)
      const target = id === '' || id === 'top' ? null : document.getElementById(id)
      if (id !== '' && id !== 'top' && !target) return
      e.preventDefault()
      // Lenis already honours CSS scroll-padding-top (set in index.css) for the fixed nav.
      instance.scrollTo(target ?? 0, { duration: 1.4, force: true })
      const focusEl = target ?? document.getElementById('main')
      if (focusEl) {
        if (!focusEl.hasAttribute('tabindex')) focusEl.setAttribute('tabindex', '-1')
        focusEl.focus({ preventScroll: true })
      }
    }
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('click', onClick)
      instance.destroy()
      setLenis(null)
    }
  }, [reduced])

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
}

export function useLenis() {
  return useContext(LenisContext)
}

/** Locks page scroll (e.g. while a modal or menu is open). */
export function useScrollLock(locked: boolean) {
  const lenis = useLenis()
  useEffect(() => {
    if (!locked) return
    lenis?.stop()
    const root = document.documentElement
    const prev = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      lenis?.start()
      root.style.overflow = prev
    }
  }, [locked, lenis])
}
