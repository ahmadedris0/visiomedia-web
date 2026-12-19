import { useMotionValue, useScroll, useTransform, motion } from 'motion/react'
import { useRef } from 'react'
import { about, sections } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'
import { Aperture } from './ui/Aperture'
import { Reveal } from './ui/Reveal'
import { ScrollText } from './ui/ScrollText'
import { SectionHeader } from './ui/SectionHeader'

export function About() {
  const ref = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rotate = useTransform(scrollYProgress, [0, 1], [-30, reduced ? -30 : 60])
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', reduced ? '-10%' : '15%'])
  const open = useMotionValue(0.82)

  return (
    <section ref={ref} id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-ink-2 py-24 md:py-36">
      <motion.div
        aria-hidden="true"
        style={{ rotate, y }}
        className="pointer-events-none absolute -right-[30vw] top-0 w-[70vw] max-w-[900px] opacity-[0.18] md:-right-[12vw] md:w-[46vw]"
      >
        <Aperture open={open} className="aspect-square w-full" />
      </motion.div>

      <div className="shell relative">
        <SectionHeader {...sections.about} id="about-title" />
        <ScrollText
          text={about.body}
          className="mt-12 max-w-5xl font-display text-[clamp(1.6rem,3.4vw,3.2rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-bone md:mt-16"
        />

        <ul className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.08] md:mt-28 md:grid-cols-3">
          {about.values.map((v, i) => (
            <li key={v.title} className="bg-ink-2">
              <Reveal delay={i * 0.1} className="flex h-full flex-col gap-4 p-8 md:p-10">
                <span className="font-mono text-xs text-red-soft tabular-nums">0{i + 1}</span>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-bone">{v.title}</h3>
                <p className="text-bone/60">{v.description}</p>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-10 flex flex-wrap gap-3 text-sm text-bone/70">
          {about.facts.map((t) => (
            <span key={t} className="rounded-full border border-white/10 px-4 py-2">
              {t}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
