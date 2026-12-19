import type Lenis from 'lenis'
import { useEffect, useSyncExternalStore } from 'react'

/* Tiny external store for the active Lenis instance (null when smooth scroll is off). */
let current: Lenis | null = null
const listeners = new Set<() => void>()

export const lenisStore = {
  get: () => current,
  set(next: Lenis | null) {
    current = next
    listeners.forEach((l) => l())
  },
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => listeners.delete(listener)
  },
}

/** The running Lenis instance, or null under prefers-reduced-motion. */
export function useLenis(): Lenis | null {
  return useSyncExternalStore(lenisStore.subscribe, lenisStore.get, () => null)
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
