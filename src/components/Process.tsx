import { motion, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'
import { processSteps, sections } from '../data/content'
import { Reveal } from './ui/Reveal'
import { SectionHeader } from './ui/SectionHeader'

const ease = [0.22, 1, 0.36, 1] as const

export function Process() {
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 55%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })

  return (
    <section id="process" aria-labelledby="process-title" className="relative py-24 md:py-36">
      <div className="shell grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeader {...sections.process} id="process-title" />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-sm text-bone/60">{sections.process.intro}</p>
          </Reveal>
        </div>

        <ol ref={listRef} className="relative">
          {/* Track + drawn progress line (scaleY only) */}
          <span aria-hidden="true" className="absolute bottom-6 left-[1.4rem] top-6 w-px bg-white/10 md:left-[1.9rem]" />
          <motion.span
            aria-hidden="true"
            className="absolute bottom-6 left-[1.4rem] top-6 w-px origin-top bg-gradient-to-b from-red via-red to-red/30 md:left-[1.9rem]"
            style={{ scaleY }}
          />
          {processSteps.map((step, i) => (
            <motion.li
              key={step.title}
              className="relative grid grid-cols-[2.8rem_1fr] gap-6 py-8 md:grid-cols-[3.8rem_1fr] md:gap-10 md:py-12"
              initial="hidden"
              whileInView="shown"
              viewport={{ once: false, margin: '0px 0px -45% 0px' }}
            >
              <span className="relative z-[1] flex size-11 items-center justify-center rounded-full border border-white/15 bg-ink font-mono text-xs tabular-nums text-bone md:size-[3.8rem] md:text-sm">
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-red shadow-[0_0_30px_rgba(216,54,49,0.55)]"
                  variants={{ hidden: { opacity: 0, scale: 0.3 }, shown: { opacity: 1, scale: 1 } }}
                  transition={{ duration: 0.6, ease }}
                />
                <span className="relative">{String(i + 1).padStart(2, '0')}</span>
              </span>
              <Reveal y={24}>
                <h3 className="font-display text-3xl font-semibold tracking-[-0.035em] text-bone md:text-5xl">{step.title}</h3>
                <p className="mt-3 max-w-lg text-bone/60 md:text-lg">{step.description}</p>
              </Reveal>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
