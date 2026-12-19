import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { ArrowUpRight, Play } from 'lucide-react'
import { lazy, Suspense, useLayoutEffect, useRef, useState, type FocusEvent } from 'react'
import { contact, sections, showreelLabel, work, type WorkItem } from '../data/content'
import { useLenis } from '../hooks/useLenis'
import { useIsDesktop, usePrefersReducedMotion } from '../hooks/useMediaQuery'
import { InstagramIcon } from './ui/Icons'
import { Reveal } from './ui/Reveal'
import { SectionHeader } from './ui/SectionHeader'

const ShowreelModal = lazy(() => import('./ShowreelModal'))

/* ------------------------------------------------------------------ */

function Placeholder({ item, index }: { item: WorkItem; index: number }) {
  const [a, b, c] = item.palette
  if (item.image) {
    return <img src={item.image} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
  }
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0"
      style={{
        background: `radial-gradient(70% 60% at ${index % 2 ? '70% 30%' : '30% 70%'}, ${b}cc, transparent 70%), radial-gradient(50% 50% at ${
          index % 2 ? '20% 80%' : '80% 20%'
        }, ${b}55, transparent 70%), linear-gradient(160deg, ${a}, ${c})`,
      }}
    >
      {/* light streak */}
      <div
        className="absolute -inset-x-1/4 top-1/2 h-px -rotate-12 opacity-60"
        style={{ background: `linear-gradient(90deg, transparent, ${b}, #fff, ${b}, transparent)` }}
      />
      {/* lens bokeh */}
      <div className="absolute right-[12%] top-[16%] size-24 rounded-full border border-white/10 bg-white/[0.04] blur-[1px]" />
      <div className="absolute bottom-[18%] left-[14%] size-10 rounded-full bg-white/10 blur-md" />
    </div>
  )
}

function WorkCard({ item, index, horizontal }: { item: WorkItem; index: number; horizontal: boolean }) {
  const portrait = item.orientation === 'portrait'
  const size = horizontal
    ? portrait
      ? 'h-[64vh] w-[min(36vh,30vw)]'
      : 'h-[64vh] w-[min(86vh,52vw)]'
    : 'aspect-[4/5] w-full sm:aspect-[16/11]'
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="view"
      className={`group relative block shrink-0 overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-ink-3 ${size} ${
        horizontal && portrait ? 'self-end' : ''
      }`}
    >
      <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-cine)] group-hover:scale-[1.06]">
        <Placeholder item={item} index={index} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" aria-hidden="true" />
      {/* Film frame details */}
      <div className="absolute inset-x-5 top-5 flex items-center justify-between text-[0.65rem] uppercase tracking-[0.25em] text-white/70">
        <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1 backdrop-blur-sm">
          {item.category}
          <span className="sr-only">: </span>
        </span>
        <span className="font-mono tabular-nums" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
        <div>
          <p className="font-display text-2xl font-bold text-white md:text-3xl">{item.title}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/60">
            <span className="sr-only">. </span>View on Instagram<span className="sr-only"> (opens in a new tab)</span>
          </p>
        </div>
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:rotate-45">
          <ArrowUpRight className="size-5" aria-hidden="true" />
        </span>
      </div>
    </a>
  )
}

function ShowreelCard({ onOpen, horizontal }: { onOpen: () => void; horizontal: boolean }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      data-cursor="play"
      aria-haspopup="dialog"
      className={`group relative block shrink-0 overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink-3 text-left ${
        horizontal ? 'h-[64vh] w-[min(86vh,52vw)]' : 'aspect-video w-full'
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_50%,rgba(216,54,49,0.45),transparent_70%),linear-gradient(135deg,#1a0505,#050505)] transition-transform duration-[1.2s] ease-[var(--ease-cine)] group-hover:scale-105"
      />
      {/* Letterbox bars */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[9%] bg-black" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[9%] bg-black" />
      <span className="absolute left-6 top-[13%] text-[0.65rem] uppercase tracking-[0.3em] text-white/70" aria-hidden="true">
        ● {showreelLabel}
      </span>
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="relative flex size-24 items-center justify-center rounded-full bg-red text-white shadow-[0_0_60px_rgba(216,54,49,0.6)] transition-transform duration-500 group-hover:scale-110 md:size-28">
          <span className="absolute inset-0 animate-ping rounded-full bg-red/40 motion-reduce:hidden" aria-hidden="true" />
          <Play className="relative ml-1 size-8 fill-current" aria-hidden="true" />
        </span>
      </span>
      <span className="absolute bottom-[13%] left-6 font-display text-2xl font-bold text-white md:text-4xl">
        Play the showreel
      </span>
    </button>
  )
}

/* ------------------------------------------------------------------ */

export function Work() {
  const desktop = useIsDesktop()
  const reduced = usePrefersReducedMotion()
  const horizontal = desktop && !reduced
  const [reelOpen, setReelOpen] = useState(false)
  // Load the modal chunk on first open, then keep it mounted so exit animations play.
  const [reelLoaded, setReelLoaded] = useState(false)
  const openReel = () => {
    setReelLoaded(true)
    setReelOpen(true)
  }

  return (
    <section id="work" aria-labelledby="work-title" className="relative bg-ink-2">
      {horizontal ? <HorizontalWork onOpenReel={openReel} /> : <StackedWork onOpenReel={openReel} />}
      {reelLoaded && (
        <Suspense fallback={null}>
          <ShowreelModal open={reelOpen} onClose={() => setReelOpen(false)} />
        </Suspense>
      )}
    </section>
  )
}

function WorkIntro({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flex shrink-0 flex-col justify-between gap-10 ${compact ? '' : 'h-[64vh] w-[min(34rem,36vw)]'}`}>
      <SectionHeader {...sections.work} id="work-title" />
      <Reveal delay={0.15}>
        <p className="max-w-sm text-bone/60">{sections.work.intro}</p>
        <a
          href={contact.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-bone hover:text-red-soft"
        >
          <InstagramIcon className="size-4" /> {contact.instagramHandle}
          <span className="sr-only"> on Instagram (opens in a new tab)</span>
        </a>
      </Reveal>
    </div>
  )
}

function StackedWork({ onOpenReel }: { onOpenReel: () => void }) {
  return (
    <div className="shell py-24 md:py-32">
      <WorkIntro compact />
      <div className="mt-12 flex flex-col gap-5">
        <Reveal>
          <ShowreelCard onOpen={onOpenReel} horizontal={false} />
        </Reveal>
        <ul className="grid gap-5 sm:grid-cols-2">
          {work.map((item, i) => (
            <li key={`${item.title}-${i}`}>
              <Reveal delay={(i % 2) * 0.08}>
                <WorkCard item={item} index={i} horizontal={false} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** Desktop: section is pinned while vertical scroll drives a horizontal track. */
function HorizontalWork({ onOpenReel }: { onOpenReel: () => void }) {
  const outer = useRef<HTMLDivElement>(null)
  const sticky = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const lenis = useLenis()
  const [distance, setDistance] = useState(0)

  useLayoutEffect(() => {
    const el = track.current
    if (!el) return
    const measure = () => setDistance(Math.max(0, el.scrollWidth - window.innerWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  const x = useTransform(smooth, (p) => -p * distance)
  const progress = useTransform(smooth, [0, 1], [0, 1])

  // Keyboard users tabbing into an off-screen card: scroll the page so the card sits
  // fully in view (centred). The browser's own focus scrolling would shift the clipped
  // sticky container sideways instead, so undo that first.
  const onFocusCapture = (e: FocusEvent<HTMLDivElement>) => {
    const outerEl = outer.current
    const trackEl = track.current
    if (!outerEl || !trackEl || distance === 0) return
    const card = (e.target as HTMLElement).closest<HTMLElement>('a, button')
    if (!card) return
    const resetNativeScroll = () => {
      if (sticky.current) sticky.current.scrollLeft = 0
    }
    resetNativeScroll()
    requestAnimationFrame(resetNativeScroll)
    // Find the track child that contains the focused element (cards are direct children).
    let item: HTMLElement = card
    while (item.parentElement && item.parentElement !== trackEl) item = item.parentElement
    const center = item.offsetLeft + item.offsetWidth / 2
    const p = Math.min(1, Math.max(0, (center - window.innerWidth / 2) / distance))
    const top = outerEl.getBoundingClientRect().top + window.scrollY + p * (outerEl.offsetHeight - window.innerHeight)
    if (lenis) lenis.scrollTo(top, { immediate: true, force: true })
    else window.scrollTo({ top })
  }

  return (
    <div ref={outer} style={{ height: `calc(100vh + ${distance}px)` }} className="relative">
      <div ref={sticky} className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex items-center gap-8 pl-[max(2rem,calc((100vw-1320px)/2))] pr-[8vw]" onFocusCapture={onFocusCapture}>
          <WorkIntro />
          <ShowreelCard onOpen={onOpenReel} horizontal />
          {work.map((item, i) => (
            <WorkCard key={`${item.title}-${i}`} item={item} index={i} horizontal />
          ))}
          <div className="flex h-[64vh] w-[31rem] shrink-0 flex-col justify-center gap-6">
            <p className="display text-[clamp(2.25rem,3vw,3rem)] uppercase text-bone">
              More on <span className="text-red">Instagram</span>
            </p>
            <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-fit">
              <InstagramIcon /> {contact.instagramHandle}
              <span className="sr-only"> on Instagram (opens in a new tab)</span>
            </a>
          </div>
        </motion.div>
        {/* progress bar */}
        <div className="absolute inset-x-0 bottom-10 mx-auto h-px w-[min(1320px,100%-4rem)] bg-white/10" aria-hidden="true">
          <motion.div className="h-full origin-left bg-red" style={{ scaleX: progress }} />
        </div>
      </div>
    </div>
  )
}
