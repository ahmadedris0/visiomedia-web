import { motion, type HTMLMotionProps } from 'motion/react'
import type { ReactNode } from 'react'

const ease = [0.22, 1, 0.36, 1] as const

interface RevealProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode
  delay?: number
  y?: number
}

/** Fades + lifts content in once it enters the viewport. */
export function Reveal({ children, delay = 0, y = 32, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

interface MaskTextProps {
  text: string
  className?: string
  /** Animate when in view (default) or when `play` becomes true. */
  play?: boolean
  delay?: number
  stagger?: number
}

/**
 * Per-word mask reveal: each word slides up from behind its own clipping box.
 * The full string is exposed once to assistive tech; the split words are aria-hidden.
 */
export function MaskText({ text, className, play, delay = 0, stagger = 0.045 }: MaskTextProps) {
  const words = text.split(' ')
  const controlled = play !== undefined
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            <motion.span
              className="inline-block will-change-transform"
              initial={{ y: '110%' }}
              {...(controlled
                ? { animate: play ? { y: '0%' } : { y: '110%' } }
                : { whileInView: { y: '0%' }, viewport: { once: true, margin: '0px 0px -8% 0px' } })}
              transition={{ duration: 1, ease, delay: delay + i * stagger }}
            >
              {word}
            </motion.span>
            {i < words.length - 1 && '\u00a0'}
          </span>
        ))}
      </span>
    </span>
  )
}
