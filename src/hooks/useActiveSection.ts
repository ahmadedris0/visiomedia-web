import { useEffect, useState } from 'react'

/**
 * Tracks which of the given sections (by id) is crossing the middle of the viewport.
 * Returns null when none is, e.g. at the top of the page or over sections without a
 * nav item (Brands), so the nav highlight never goes stale.
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null)
    if (!els.length) return
    const inBand = new Map<string, boolean>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) inBand.set(entry.target.id, entry.isIntersecting)
        setActive(ids.find((id) => inBand.get(id)) ?? null)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])

  return active
}
