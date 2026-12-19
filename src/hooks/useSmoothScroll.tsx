import Lenis from 'lenis'
import { useEffect, type ReactNode } from 'react'
import { lenisStore } from './useLenis'
import { usePrefersReducedMotion } from './useMediaQuery'

/** Element an in-page hash points at (`#`, `#top` and unknown ids mean the top of the page). */
function hashTarget(hash: string): HTMLElement | null {
  const id = decodeURIComponent(hash.replace(/^#/, ''))
  return id === '' || id === 'top' ? null : document.getElementById(id)
}

function focusTarget(target: HTMLElement | null) {
  const focusEl = target ?? document.getElementById('main')
  if (!focusEl) return
  if (!focusEl.hasAttribute('tabindex')) focusEl.setAttribute('tabindex', '-1')
  focusEl.focus({ preventScroll: true })
}

/**
 * Deep link on first load: the browser jumps to the hash before React has drawn the
 * sections, and web fonts and lazy content can still change heights after that, so keep
 * the target in place while the layout settles, until the visitor scrolls themselves or
 * a few seconds pass. Returns a function that stops following.
 */
function followInitialHash(align: (target: HTMLElement) => void): () => void {
  const initial = hashTarget(window.location.hash)
  if (!initial) return () => {}
  const run = () => align(initial)
  const ro = new ResizeObserver(run)
  const events = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const
  let frame = 0
  let stopped = false
  const stop = () => {
    stopped = true
    ro.disconnect()
    window.clearTimeout(timer)
    cancelAnimationFrame(frame)
    for (const t of events) window.removeEventListener(t, stop)
  }
  const timer = window.setTimeout(stop, 4000)
  for (const t of events) window.addEventListener(t, stop, { passive: true })
  ro.observe(document.body)
  frame = requestAnimationFrame(run)
  // Web fonts change line heights and wrapping: align once more when they are in.
  void document.fonts?.ready.then(() => {
    if (!stopped && hashTarget(window.location.hash) === initial) frame = requestAnimationFrame(run)
  })
  return stop
}

/**
 * Runs Lenis smooth scrolling (disabled under prefers-reduced-motion, where native
 * anchors + CSS scroll-padding take over; a deep link is still re-aligned after render,
 * because the browser jumps to it before React has drawn the section). In-page links
 * (href="#id") are smoothly scrolled, focus moves to the target and the URL hash is
 * updated with pushState, so deep links and the Back button keep working.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) {
      // Native scrolling: scrollIntoView honours the CSS scroll-padding-top for the fixed nav.
      return followInitialHash((target) => target.scrollIntoView({ block: 'start', behavior: 'instant' }))
    }
    const instance = new Lenis({ autoRaf: true, lerp: 0.1 })
    lenisStore.set(instance)

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]')
      if (!link) return
      const hash = link.getAttribute('href') ?? '#'
      const target = hashTarget(hash)
      const id = hash.slice(1)
      if (id !== '' && id !== 'top' && !target) return
      e.preventDefault()
      // Lenis computes an element target from its own scroll position, which lags the page by
      // a frame after a native scroll (e.g. the browser scrolling a just-focused link into
      // view). Sync it with the real position and page height first, or a quick click/Enter
      // lands hundreds of pixels off. Lenis honours CSS scroll-padding-top for the fixed nav.
      instance.resize()
      instance.scrollTo(target ?? 0, { duration: 1.4, force: true })
      const nextHash = target ? `#${target.id}` : '#top'
      if (window.location.hash !== nextHash) history.pushState(null, '', nextHash)
      focusTarget(target)
    }

    // Back/forward between in-page hashes: scroll to the entry's target.
    const onPop = () => {
      instance.resize()
      instance.scrollTo(hashTarget(window.location.hash) ?? 0, { duration: 1.1, force: true })
    }

    const stopFollowing = followInitialHash((target) => {
      instance.resize() // refresh Lenis' scroll limit before jumping, or it clamps to the old height
      instance.scrollTo(target, { immediate: true, force: true })
    })

    document.addEventListener('click', onClick)
    window.addEventListener('popstate', onPop)
    return () => {
      stopFollowing()
      document.removeEventListener('click', onClick)
      window.removeEventListener('popstate', onPop)
      instance.destroy()
      lenisStore.set(null)
    }
  }, [reduced])

  return <>{children}</>
}
