import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'
import { useFinePointer, usePrefersReducedMotion } from '../../hooks/useMediaQuery'

type CursorMode = 'default' | 'link' | 'media'

/**
 * Desktop-only custom cursor: a dot plus a trailing ring that grows over links and
 * shows a label (from `data-cursor="play" | "view"`) over media. Disabled on touch
 * devices and under prefers-reduced-motion.
 */
export function Cursor() {
  const fine = useFinePointer()
  const reduced = usePrefersReducedMotion()
  const enabled = fine && !reduced

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 })
  const ry = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 })

  const [mode, setMode] = useState<CursorMode>('default')
  const [label, setLabel] = useState('')
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)

  useEffect(() => {
    if (!enabled) return
    const root = document.documentElement
    root.classList.add('has-cursor')

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
    }
    const onOver = (e: PointerEvent) => {
      const target = e.target as Element | null
      const media = target?.closest<HTMLElement>('[data-cursor]')
      if (media) {
        setMode('media')
        setLabel(media.dataset.cursor ?? '')
        return
      }
      const interactive = target?.closest('a, button, select, label, [role="button"], input[type="submit"]')
      setMode(interactive ? 'link' : 'default')
      setLabel('')
    }
    const onLeave = () => setVisible(false)
    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    return () => {
      root.classList.remove('has-cursor')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  // Ring is drawn at its largest size (96px) and scaled down, so the label stays crisp.
  const ringScale = mode === 'media' ? 1 : mode === 'link' ? 0.66 : 0.4
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
      <motion.div
        className="absolute left-0 top-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red"
        style={{ x, y }}
        animate={{ opacity: visible && mode !== 'media' ? 1 : 0, scale: pressed ? 0.5 : 1 }}
        transition={{ duration: 0.2 }}
      />
      <motion.div className="absolute left-0 top-0" style={{ x: rx, y: ry }}>
        <motion.div
          className={`flex size-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border ${
            mode === 'media' ? 'border-transparent bg-red' : 'border-2 border-bone/50'
          }`}
          animate={{ opacity: visible ? 1 : 0, scale: pressed ? ringScale * 0.85 : ringScale }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        >
          <AnimatePresence>
            {mode === 'media' && label && (
              <motion.span
                key={label}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                className="text-[11px] font-bold uppercase tracking-[0.22em] text-white"
              >
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  )
}
