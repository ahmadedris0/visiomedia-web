import { animate, motion, useMotionValue } from 'motion/react'
import { useEffect, useState } from 'react'
import { site } from '../data/content'
import { Aperture } from './ui/Aperture'

const ease = [0.65, 0, 0.35, 1] as const

interface PreloaderProps {
  /** Fires when the curtain starts lifting (start hero animations). */
  onReveal: () => void
  /** Fires once the curtain is gone (unmount). */
  onDone: () => void
}

/**
 * Short intro: the aperture "O" opens, then the curtain lifts to reveal the hero.
 * Only mounted on a first visit per session and when motion is allowed (see App).
 */
export function Preloader({ onReveal, onDone }: PreloaderProps) {
  const open = useMotionValue(0)
  const [lifting, setLifting] = useState(false)

  useEffect(() => {
    let cancelled = false
    const fontsReady = Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))])
    const run = async () => {
      await new Promise((r) => setTimeout(r, 250))
      await animate(open, 1, { duration: 1.3, ease })
      await fontsReady
      if (cancelled) return
      setLifting(true)
      onReveal()
    }
    void run()
    return () => {
      cancelled = true
    }
  }, [open, onReveal])

  return (
    <motion.div
      role="presentation"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-ink"
      initial={{ y: '0%' }}
      animate={lifting ? { y: '-100%' } : { y: '0%' }}
      transition={{ duration: 0.9, ease }}
      onAnimationComplete={() => lifting && onDone()}
    >
      <div className="flex flex-col items-center gap-8">
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={lifting ? { scale: 1.6, opacity: 0 } : { scale: 1, opacity: 1 }}
          transition={{ duration: lifting ? 0.7 : 0.6, ease }}
        >
          <Aperture open={open} variant="light" ring={false} className="size-28 md:size-36" />
        </motion.div>
        <motion.p
          className="font-display text-xs font-semibold uppercase tracking-[0.5em] text-mute"
          initial={{ opacity: 0, y: 8 }}
          animate={lifting ? { opacity: 0 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: lifting ? 0 : 0.3 }}
        >
          {site.name}
        </motion.p>
      </div>
    </motion.div>
  )
}
