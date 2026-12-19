import { motion, useMotionValue, useScroll, useTransform } from 'motion/react'
import { ArrowRight, ArrowUp } from 'lucide-react'
import { useRef } from 'react'
import { contact, navItems, site } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'
import { whatsappUrl } from '../lib/whatsapp'
import { Aperture } from './ui/Aperture'
import { InstagramIcon } from './ui/Icons'
import { Magnetic } from './ui/Magnetic'

const year = new Date().getFullYear()

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['40%', '0%'])
  const open = useTransform(scrollYProgress, [0.3, 1], [0, 1])
  const staticOpen = useMotionValue(1)

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-white/[0.08] bg-ink pt-20 md:pt-28">
      <div className="shell grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="display max-w-md text-[clamp(2rem,9vw,2.5rem)] text-bone md:text-5xl">
            Ready for your <span className="text-red">hero</span> moment?
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <a href="#contact" className="btn btn-primary group">
                Start a project
                <ArrowRight className="transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <InstagramIcon /> {contact.instagramHandle}
              </a>
            </Magnetic>
          </div>
        </div>
        <nav aria-label="Footer">
          <p className="text-xs uppercase tracking-[0.25em] text-mute">Menu</p>
          <ul className="mt-4 flex flex-col">
            {navItems.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="inline-flex min-h-11 items-center text-lg text-bone/80 transition-colors hover:text-red-soft">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-mute">Contact</p>
          <ul className="mt-4 flex flex-col text-lg text-bone/80">
            <li>
              {/* The footer's one, quiet WhatsApp link. */}
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-red-soft">
                {contact.phoneDisplay}
                <span className="text-xs uppercase tracking-[0.2em] text-mute">WhatsApp</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-red-soft">
                Instagram
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li className="flex min-h-11 items-center">{contact.location}</li>
          </ul>
        </div>
      </div>

      {/* Oversized wordmark: VISI(aperture)MEDIA */}
      <motion.div aria-hidden="true" style={reduced ? undefined : { y }} className="mt-16 select-none px-3 pb-4 md:mt-24 md:pb-6">
        <p className="display display-caps flex items-center justify-center whitespace-nowrap text-[10.4vw] leading-[0.85] text-bone">
          <span>Visi</span>
          <span className="relative mx-[0.02em] inline-block size-[0.74em]">
            <Aperture open={reduced ? staticOpen : open} variant="light" ring={false} className="absolute inset-0 size-full" />
          </span>
          <span>media</span>
        </p>
      </motion.div>

      <div className="shell flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pb-24 pt-6 text-sm text-mute md:flex-row md:items-center md:pb-8 md:pr-24">
        <p>
          © {year} {site.name}. All rights reserved.
        </p>
        <p className="font-medium text-bone/70">{site.tagline}</p>
        <a href="#top" className="inline-flex min-h-11 items-center gap-2 hover:text-bone">
          Back to top <ArrowUp className="size-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
