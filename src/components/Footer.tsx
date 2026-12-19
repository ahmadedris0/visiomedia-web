import { motion, useMotionValue, useScroll, useTransform } from 'motion/react'
import { ArrowUp } from 'lucide-react'
import { useRef } from 'react'
import { contact, navItems, site } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'
import { whatsappUrl } from '../lib/whatsapp'
import { Aperture } from './ui/Aperture'
import { InstagramIcon, WhatsAppIcon } from './ui/Icons'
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
          <p className="display max-w-md text-[clamp(1.75rem,8vw,2.25rem)] uppercase text-bone md:text-5xl">
            Ready for your <span className="italic text-red">hero</span> moment?
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <a href={whatsappUrl()} target="_blank" rel="noopener" className="btn btn-primary">
                <WhatsAppIcon /> Chat on WhatsApp
              </a>
            </Magnetic>
            <Magnetic>
              <a href={contact.instagramUrl} target="_blank" rel="noopener" className="btn btn-ghost">
                <InstagramIcon /> {contact.instagramHandle}
              </a>
            </Magnetic>
          </div>
        </div>
        <nav aria-label="Footer">
          <p className="text-xs uppercase tracking-[0.25em] text-mute">Menu</p>
          <ul className="mt-5 flex flex-col gap-2">
            {navItems.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="text-lg text-bone/80 transition-colors hover:text-red">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-mute">Contact</p>
          <ul className="mt-5 flex flex-col gap-2 text-lg text-bone/80">
            <li>
              <a href={whatsappUrl()} target="_blank" rel="noopener" className="hover:text-red">
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={contact.instagramUrl} target="_blank" rel="noopener" className="hover:text-red">
                Instagram
              </a>
            </li>
            <li>{contact.location}</li>
          </ul>
        </div>
      </div>

      {/* Oversized wordmark: VISI(aperture)MEDIA */}
      <motion.div aria-hidden="true" style={reduced ? undefined : { y }} className="mt-16 select-none px-3 pb-4 md:mt-24 md:pb-6">
        <p className="display flex items-center justify-center whitespace-nowrap text-[10.4vw] uppercase leading-[0.85] tracking-[-0.04em] text-bone">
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
        <a href="#top" className="inline-flex items-center gap-2 hover:text-bone">
          Back to top <ArrowUp className="size-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
