import {
  animate,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { ArrowRight, Play } from 'lucide-react'
import { useEffect, useRef, type PointerEvent } from 'react'
import { hero } from '../data/content'
import { useFinePointer, useMediaQuery, usePrefersReducedMotion } from '../hooks/useMediaQuery'
import { Aperture } from './ui/Aperture'
import { Magnetic } from './ui/Magnetic'
import { Marquee } from './ui/Marquee'

const ease = [0.22, 1, 0.36, 1] as const
// Indents are in em so they scale with the headline and stay clear of the iris.
const lineIndent = ['', 'lg:pl-[1.8em]', 'lg:pl-[0.9em]', '']

interface HeroProps {
  /** Becomes true when the preloader lifts (or immediately when it is skipped). */
  ready: boolean
}

export function Hero({ ready }: HeroProps) {
  const ref = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()
  const fine = useFinePointer()
  // Pointer parallax only from xl up: below 1280px the lens sits too close to the CTAs.
  const wide = useMediaQuery('(min-width: 1280px)')

  // Intro: iris opens once the hero is revealed.
  const intro = useMotionValue(reduced ? 1 : 0)
  useEffect(() => {
    if (!ready) return
    if (reduced) {
      intro.set(1)
      return
    }
    const controls = animate(intro, 1, { duration: 2, ease, delay: 0.15 })
    return () => controls.stop()
  }, [ready, reduced, intro])

  // Scroll: iris closes and lens drifts as the hero scrolls away.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const open = useTransform([intro, scrollYProgress], ([i = 0, p = 0]: number[]) => i * (1 - Math.min(p * 1.3, 0.92)))
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 120])
  const lensScale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 1.25])
  const lensY = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '18%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '-22%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, reduced ? 1 : 0])

  // Cursor parallax for the lens.
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })
  const lensX = useTransform(sx, (v) => v * 12)
  const lensYMouse = useTransform(sy, (v) => v * 10)
  const lensRotate = useTransform(sx, (v) => v * 4)

  useEffect(() => {
    if (wide) return
    mx.set(0)
    my.set(0)
  }, [wide, mx, my])

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (!fine || reduced || !wide) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2)
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2)
  }

  const show = ready || reduced
  // Phones show only the first sentence of the subline (the rest stays for screen readers),
  // so the CTA sits above the fold on short screens and nothing sits under the floating button.
  const cut = hero.sub.indexOf('. ') + 1
  const subLead = cut > 0 ? hero.sub.slice(0, cut) : hero.sub
  const subRest = cut > 0 ? hero.sub.slice(cut + 1) : ''

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="hero-title"
      onPointerMove={onPointerMove}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink"
    >
      {/* Backdrop glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_72%_42%,rgba(216,54,49,0.20),transparent_70%),radial-gradient(40%_40%_at_10%_90%,rgba(255,255,255,0.05),transparent_70%)]"
      />

      {/* Lens */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -z-10 left-1/2 top-[38%] w-[118vw] max-w-[560px] -translate-x-1/2 -translate-y-1/2 opacity-30 md:opacity-50 lg:left-auto lg:right-[max(-20vw,-384px)] lg:top-[44%] lg:w-[44vw] lg:max-w-[860px] lg:translate-x-0 lg:opacity-100"
        style={{ y: lensY, scale: lensScale }}
      >
        <motion.div style={{ x: lensX, y: lensYMouse, rotate: lensRotate }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={show ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
            transition={{ duration: 1.6, ease }}
          >
            <Aperture open={open} ringRotate={ringRotate} className="aspect-square w-full" />
          </motion.div>
        </motion.div>
      </motion.div>

      <div className="grain" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />

      <motion.div className="shell relative flex flex-1 flex-col justify-end pb-6 pt-20 sm:pb-8 sm:pt-24" style={{ y: contentY, opacity: contentOpacity }}>
        <motion.p
          className="eyebrow mb-4 max-sm:items-start max-sm:before:mt-[0.35em] sm:mb-5 md:mb-6"
          initial={{ opacity: 0, y: 12 }}
          animate={show ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease, delay: 0.1 }}
        >
          <span className="flex flex-wrap gap-x-3 gap-y-1">
            <span>{hero.eyebrow[0]}</span>
            <span aria-hidden="true" className="max-sm:hidden">
              ·
            </span>
            <span className="sr-only">, </span>
            <span className="whitespace-nowrap">{hero.eyebrow[1]}</span>
          </span>
        </motion.p>

        <h1 id="hero-title" className="display tracking-[-0.015em] text-[min(15.5vw,4rem)] text-bone sm:text-[clamp(3.1rem,10vw,7rem)] lg:text-[length:max(4.5rem,min(8.6vw,calc((100svh_-_27rem)/3.8),8.5rem))]">
          <span className="sr-only">Your Zero to Hero journey starts now.</span>
          <span aria-hidden="true" className="block">
            {hero.titleLines.map((line, li) => (
              <span key={li} className={`block whitespace-nowrap ${lineIndent[li] ?? ''}`}>
                {line.map((word, wi) => (
                  <span
                    key={wi}
                    // Mask room on every side (the tight tracking lets end glyphs overhang their advance,
                    // descenders sit below the 0.95 line box); negative margins keep the layout unchanged.
                    className="-mx-[0.06em] -mb-[0.18em] inline-block overflow-hidden px-[0.06em] pb-[0.18em] align-bottom"
                  >
                    <motion.span
                      className={`inline-block will-change-transform ${word.accent ? 'text-red' : ''}`}
                      initial={{ y: '115%', rotate: 4 }}
                      animate={show ? { y: '0%', rotate: 0 } : {}}
                      transition={{ duration: 1.2, ease, delay: 0.15 + li * 0.11 + wi * 0.06 }}
                    >
                      {word.text}
                    </motion.span>
                    {wi < line.length - 1 && <span className="inline-block w-[0.25em]" />}
                  </span>
                ))}
              </span>
            ))}
          </span>
        </h1>

        <div className="mt-5 grid gap-5 sm:mt-8 sm:gap-8 md:mt-10 lg:grid-cols-[minmax(0,30rem)_auto] lg:items-end lg:justify-start lg:gap-10">
          <motion.p
            className="max-w-xl text-base text-bone/70 md:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={show ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease, delay: 0.7 }}
          >
            {subLead}
            {subRest && <span className="max-sm:sr-only"> {subRest}</span>}
          </motion.p>

          <motion.div
            className="grid gap-1 sm:flex sm:flex-wrap sm:items-center sm:gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={show ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease, delay: 0.85 }}
          >
            <Magnetic className="w-full sm:w-auto">
              <a href="#contact" className="btn btn-primary btn-lg group w-full max-sm:min-h-14 sm:w-auto">
                Start a project
                <ArrowRight className="transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </Magnetic>
            <a
              href="#work"
              className="group inline-flex min-h-12 items-center gap-3 justify-self-start px-2 text-sm font-medium text-bone/80 hover:text-bone sm:hidden"
            >
              <span className="flex size-10 items-center justify-center rounded-full border border-white/20 transition-transform duration-500 group-hover:scale-110">
                <Play className="size-3.5 fill-current" aria-hidden="true" />
              </span>
              View work
            </a>
          </motion.div>
        </div>

        <motion.div
          className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-[0.7rem] uppercase tracking-[0.2em] text-mute sm:mt-10 sm:pt-5 sm:tracking-[0.28em] md:pr-24 lg:mt-8 min-[1800px]:pr-0"
          initial={{ opacity: 0 }}
          animate={show ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.1 }}
        >
          {/* Mobile: looping marquee so the row never wraps; it ends before the floating button. */}
          <Marquee
            duration={14}
            compact
            controlLabel="focus areas"
            className="min-w-0 flex-1 pl-8 pr-16 motion-reduce:pl-0 motion-reduce:pr-20 sm:hidden"
            staticClassName="justify-start [&>ul]:gap-y-2"
            trackClassName="[mask-image:linear-gradient(90deg,black_80%,transparent)]"
          >
            <ul className="flex shrink-0 gap-x-4 whitespace-nowrap pr-4" aria-label="Focus">
              {hero.focus.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </Marquee>
          <ul className="hidden gap-x-5 whitespace-nowrap sm:flex" aria-label="Focus areas">
            {hero.focus.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <a href="#work" className="hidden min-h-11 items-center gap-3 hover:text-bone sm:inline-flex">
            <span>View work</span>
            <span className="relative flex h-9 w-5 justify-center overflow-hidden rounded-full border border-white/25">
              <motion.span
                className="mt-1.5 block h-2 w-0.5 rounded bg-red"
                animate={reduced ? {} : { y: [0, 14, 0], opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
