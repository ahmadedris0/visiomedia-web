import { useEffect, useRef } from 'react'
import { brands, brandsHeading, type Brand } from '../data/content'
import { loadBrandFonts } from '../lib/brandFonts'
import { Marquee } from './ui/Marquee'
import { Reveal } from './ui/Reveal'

// Brand wordmarks are text only. TODO (owner must confirm): see `brands` in src/data/content.ts.
const styleClass: Record<Brand['style'], string> = {
  caps: 'font-sans font-extrabold uppercase tracking-[0.08em]',
  serif: 'font-serif italic tracking-tight',
  script: 'font-serif italic font-light tracking-wide',
  spaced: 'font-sans font-light uppercase tracking-[0.35em]',
  // Names are typed in their own case ("nidmi", "SkinDust"); these styles never change it.
  lower: 'font-sans font-semibold tracking-[-0.03em]',
  light: 'font-display font-light tracking-[0.04em]',
}

function Wordmark({ brand }: { brand: Brand }) {
  return (
    <li
      className={`whitespace-nowrap px-10 text-3xl motion-reduce:px-5 md:motion-reduce:px-8 text-bone/55 transition-colors duration-300 hover:text-bone md:px-16 md:text-5xl ${styleClass[brand.style]}`}
    >
      {brand.name}
      {/* Inline flow with a real space, so the text reads "Nawal Beirut", not "NawalBeirut". */}
      {brand.sub && (
        <>
          {' '}
          <span className="text-[0.45em] font-normal not-italic uppercase tracking-[0.3em] text-mute">{brand.sub}</span>
        </>
      )}
    </li>
  )
}

export function Brands() {
  const ref = useRef<HTMLElement>(null)
  // Fetch the serif brand font only when the strip is about to scroll into view.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          loadBrandFonts()
          io.disconnect()
        }
      },
      { rootMargin: '800px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section ref={ref} aria-labelledby="brands-title" className="relative overflow-hidden border-y border-white/[0.06] bg-ink py-16 md:py-24">
      <Reveal className="shell mb-10 flex items-center gap-6">
        <h2 id="brands-title" className="eyebrow shrink-0">
          {brandsHeading}
        </h2>
        <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
      </Reveal>
      <div className="relative">
        <Marquee
          duration={30}
          controlLabel="brand names"
          fadeFrom="from-ink"
          staticClassName="shell justify-center [&>ul]:gap-y-6 md:[&>ul]:gap-y-10"
        >
          <ul className="flex items-center">
            {brands.map((b) => (
              <Wordmark key={b.name} brand={b} />
            ))}
          </ul>
        </Marquee>
      </div>
    </section>
  )
}
