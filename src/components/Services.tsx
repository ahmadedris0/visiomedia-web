import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { useRef, type PointerEvent } from 'react'
import { sections, services, type Service } from '../data/content'
import { useFinePointer, usePrefersReducedMotion } from '../hooks/useMediaQuery'
import { Aperture } from './ui/Aperture'
import { Reveal } from './ui/Reveal'
import { SectionHeader } from './ui/SectionHeader'

const sizeClass: Record<Service['size'], string> = {
  feature: 'md:col-span-2 lg:row-span-2',
  wide: 'lg:col-span-2',
  regular: '',
}

function ServiceCard({ service, index, last }: { service: Service; index: number; last: boolean }) {
  const ref = useRef<HTMLLIElement>(null)
  const spot = useRef<HTMLDivElement>(null)
  const fine = useFinePointer()
  const reduced = usePrefersReducedMotion()
  const interactive = fine && !reduced

  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 })

  const onMove = (e: PointerEvent<HTMLLIElement>) => {
    if (!interactive || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    // Spotlight follows the pointer via transform only.
    if (spot.current) spot.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
    px.set(x / r.width - 0.5)
    py.set(y / r.height - 0.5)
  }
  const onLeave = () => {
    px.set(0)
    py.set(0)
  }

  const Icon = service.icon
  const feature = service.size === 'feature'

  return (
    <motion.li
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={interactive ? { rotateX, rotateY, transformPerspective: 1000 } : undefined}
      className={`group relative isolate flex min-h-[15rem] flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-2 p-6 md:p-8 ${sizeClass[service.size]} ${last ? 'md:max-lg:col-span-2' : ''} ${
        feature ? 'min-h-[24rem] bg-gradient-to-br from-[#1a0707] via-ink-2 to-ink-2' : ''
      }`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: (index % 4) * 0.07 }}
    >
      {/* Hover spotlight */}
      <div
        ref={spot}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 -z-10 size-[28rem] rounded-full bg-[radial-gradient(circle,rgba(216,54,49,0.22),transparent_62%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ transform: 'translate3d(50%, 50%, 0)' }}
      />
      {/* Border glow on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 ring-1 ring-inset ring-red/40 transition-opacity duration-500 group-hover:opacity-100"
      />

      {feature && (
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 w-56 opacity-40 md:-right-16 md:-top-16 md:opacity-70 transition-transform duration-[1.2s] ease-[var(--ease-cine)] group-hover:rotate-[30deg] md:w-96">
          <StaticAperture />
        </div>
      )}

      <div className="flex items-start justify-between">
        <span className="flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-bone transition-colors duration-500 group-hover:border-red/50 group-hover:text-red">
          <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
        </span>
        <span className="text-xs font-medium text-mute tabular-nums">{String(index + 1).padStart(2, '0')}</span>
      </div>

      <div className="relative mt-auto pt-10">
        <h3 className={`font-display font-semibold leading-tight tracking-heading text-bone ${feature ? 'text-3xl md:text-5xl' : 'text-xl md:text-2xl'}`}>
          {service.title}
        </h3>
        <p className={`mt-3 text-bone/60 ${feature ? 'max-w-md text-base md:text-lg' : 'text-sm md:text-[0.95rem]'}`}>{service.description}</p>
        {service.tags && (
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Specialties">
            {service.tags.map((t) => (
              <li key={t} className="rounded-full border border-white/12 px-3 py-1 text-xs text-bone/80">
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.li>
  )
}

function StaticAperture() {
  const open = useMotionValue(0.7)
  return <Aperture open={open} className="aspect-square w-full" />
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative py-24 md:py-36">
      <div className="shell">
        <div className="mb-14 flex flex-col gap-8 md:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader {...sections.services} id="services-title" />
          <Reveal delay={0.2} className="max-w-sm">
            <p className="text-bone/60">{sections.services.intro}</p>
            <a href="#contact" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-bone hover:text-red-soft">
              Start a project <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(15rem,auto)]">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} last={i === services.length - 1} />
          ))}
        </ul>
      </div>
    </section>
  )
}
