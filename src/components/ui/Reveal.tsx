import { motion, type HTMLMotionProps } from 'motion/react'
import { Fragment, type ReactNode } from 'react'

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

/**
 * Optical kerning for display headings. Two pairs have almost no built-in air in Inter Tight
 * ("yt" 0.005em, "ry" 0.0175em), so the display tracking makes them touch. Their first glyph
 * gets a hair of extra room (em, so it scales; measured >= 0.5px gap at 375-1920). The span
 * breaks the font's own pair kerning, which the "ry" value already accounts for. The visual
 * copy is aria-hidden, so screen readers still read whole words.
 */
const KERN_PAIRS: Record<string, string> = { yt: 'mr-[0.02em]', ry: 'mr-[0.025em]' }
const KERN_RE = /yt|ry/

function opticalKern(word: string): ReactNode {
  const m = KERN_RE.exec(word)
  if (!m) return word
  const i = m.index
  return (
    <>
      {word.slice(0, i)}
      <span className={KERN_PAIRS[m[0]]}>{word[i]}</span>
      {opticalKern(word.slice(i + 1))}
    </>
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
          // A normal space between the masks (not a no-break space inside them) lets long
          // headings wrap without an empty trailing mask at narrow widths.
          <Fragment key={`${word}-${i}`}>
            <span className="-mx-[0.08em] inline-block overflow-hidden px-[0.08em] pb-[0.14em] -mb-[0.14em] align-bottom">
              <motion.span
                className="inline-block will-change-transform"
                initial={{ y: '110%' }}
                {...(controlled
                  ? { animate: play ? { y: '0%' } : { y: '110%' } }
                  : { whileInView: { y: '0%' }, viewport: { once: true, margin: '0px 0px -8% 0px' } })}
                transition={{ duration: 1, ease, delay: delay + i * stagger }}
              >
                {opticalKern(word)}
              </motion.span>
            </span>
            {i < words.length - 1 && ' '}
          </Fragment>
        ))}
      </span>
    </span>
  )
}
