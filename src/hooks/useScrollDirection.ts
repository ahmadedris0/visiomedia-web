import { useEffect, useState } from 'react'

/** Returns whether the nav should be hidden (scrolling down past threshold) and whether page is scrolled. */
export function useScrollDirection(threshold = 120) {
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    let ticking = false
    const update = () => {
      const y = window.scrollY
      const delta = y - last
      setScrolled(y > 20)
      if (Math.abs(delta) > 6) {
        setHidden(delta > 0 && y > threshold)
        last = y
      }
      ticking = false
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return { hidden, scrolled }
}
