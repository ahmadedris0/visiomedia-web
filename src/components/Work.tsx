import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from 'lucide-react'
import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from 'react'
import { contact, sections, showreelLabel, work, type WorkItem } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'
import { InstagramIcon } from './ui/Icons'
import { Reveal } from './ui/Reveal'
import { SectionHeader } from './ui/SectionHeader'

const ShowreelModal = lazy(() => import('./ShowreelModal'))

/** Every card shares one shape; the frame fills its slide. */
const cardBase =
  'group relative flex aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] border bg-ink-3 text-left md:rounded-[1.75rem]'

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

function WorkCard({ item, index }: { item: WorkItem; index: number }) {
  return (
    <a href={item.href} target="_blank" rel="noopener noreferrer" data-cursor="view" className={`${cardBase} border-white/[0.08]`}>
      <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-cine)] group-hover:scale-[1.05]">
        <Placeholder item={item} index={index} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" aria-hidden="true" />
      {/* Film frame details */}
      <div className="absolute inset-x-5 top-5 flex items-center justify-between text-[0.65rem] uppercase tracking-[0.22em] text-white/75">
        <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1 backdrop-blur-sm">
          {item.category}
          <span className="sr-only">: </span>
        </span>
        <span className="font-mono tabular-nums" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="font-display text-2xl font-semibold leading-tight tracking-[-0.025em] text-white md:text-[1.75rem]">{item.title}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/65">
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

function ShowreelCard({ onOpen }: { onOpen: () => void }) {
  return (
    <button type="button" onClick={onOpen} data-cursor="play" aria-haspopup="dialog" className={`${cardBase} border-white/10`}>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_50%,rgba(216,54,49,0.5),transparent_70%),linear-gradient(160deg,#1a0505,#050505)] transition-transform duration-[1.2s] ease-[var(--ease-cine)] group-hover:scale-105"
      />
      {/* Letterbox bars */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[8%] bg-black" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[8%] bg-black" />
      <span className="absolute left-5 top-[11%] text-[0.65rem] uppercase tracking-[0.3em] text-white/75" aria-hidden="true">
        ● {showreelLabel}
      </span>
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="relative flex size-20 items-center justify-center rounded-full bg-red text-white shadow-[0_0_60px_rgba(216,54,49,0.6)] transition-transform duration-500 group-hover:scale-110 md:size-24">
          <Play className="relative ml-1 size-7 fill-current" aria-hidden="true" />
        </span>
      </span>
      <span className="absolute bottom-[11%] left-5 font-display text-2xl font-semibold tracking-[-0.025em] text-white md:text-[1.75rem]">
        Play the showreel
      </span>
    </button>
  )
}

function InstagramCard() {
  return (
    <a
      href={contact.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${cardBase} flex-col justify-between border-white/[0.08] bg-ink p-6 transition-colors duration-500 hover:border-white/25 md:p-8`}
    >
      <InstagramIcon className="size-7 text-red" />
      <span>
        <span className="display block text-[clamp(2.25rem,3.4vw,3.25rem)] text-bone">
          More on <span className="text-red">Instagram</span>
        </span>
        <span className="mt-5 flex items-center justify-between gap-4 text-sm font-medium text-bone/75">
          {contact.instagramHandle}
          <span className="sr-only"> (opens in a new tab)</span>
          <span className="flex size-11 items-center justify-center rounded-full border border-white/20 transition-transform duration-500 group-hover:rotate-45">
            <ArrowUpRight className="size-5" aria-hidden="true" />
          </span>
        </span>
      </span>
    </a>
  )
}

/* ------------------------------------------------------------------ */

interface ScrollState {
  /** 1-based scroll step and the number of steps (one step = one card). */
  step: number
  steps: number
  atStart: boolean
  atEnd: boolean
  progress: number
}

const SLIDE_SELECTOR = ':scope > li'

/**
 * Selected work: a native horizontal carousel at every size (CSS scroll-snap, touch swipe,
 * trackpad and shift + wheel). The vertical wheel is never captured: it keeps scrolling the
 * page (Lenis only ignores horizontal gestures here, via data-lenis-prevent-horizontal).
 */
export function Work() {
  const reduced = usePrefersReducedMotion()
  const listId = useId()
  const scroller = useRef<HTMLUListElement>(null)
  const [state, setState] = useState<ScrollState>({ step: 1, steps: 1, atStart: true, atEnd: false, progress: 0 })
  const [reelOpen, setReelOpen] = useState(false)
  // Load the modal chunk on first open, then keep it mounted so exit animations play.
  const [reelLoaded, setReelLoaded] = useState(false)
  const openReel = () => {
    setReelLoaded(true)
    setReelOpen(true)
  }

  const slides = useCallback(() => [...(scroller.current?.querySelectorAll<HTMLElement>(SLIDE_SELECTOR) ?? [])], [])

  /** Distance between two neighbouring slides (card width + gap). */
  const stepSize = useCallback(() => {
    const [a, b] = slides()
    if (!a) return 1
    return b ? b.offsetLeft - a.offsetLeft : a.offsetWidth
  }, [slides])

  const measure = useCallback(() => {
    const el = scroller.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    const size = stepSize()
    const steps = Math.max(1, Math.ceil(max / size - 0.05) + 1)
    const atStart = el.scrollLeft <= 2
    const atEnd = el.scrollLeft >= max - 2
    const step = atEnd ? steps : Math.min(steps, Math.round(el.scrollLeft / size) + 1)
    setState((s) =>
      s.step === step && s.steps === steps && s.atStart === atStart && s.atEnd === atEnd && Math.abs(s.progress - el.scrollLeft / Math.max(1, max)) < 0.002
        ? s
        : { step, steps, atStart, atEnd, progress: max > 0 ? el.scrollLeft / max : 0 },
    )
  }, [stepSize])

  useEffect(() => {
    const el = scroller.current
    if (!el) return
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    }
    // Shift + mouse wheel: some browsers report it as vertical (deltaY + shiftKey). Turn it
    // into horizontal scrolling here, before the page-level smooth scroller sees it.
    const onWheel = (e: WheelEvent) => {
      if (!e.shiftKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return
      const max = el.scrollWidth - el.clientWidth
      if ((e.deltaY < 0 && el.scrollLeft <= 0) || (e.deltaY > 0 && el.scrollLeft >= max - 1)) return
      e.preventDefault()
      e.stopPropagation()
      el.scrollBy({ left: e.deltaY * (e.deltaMode === 1 ? 16 : 1), behavior: 'auto' })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    el.addEventListener('scroll', onScroll, { passive: true })
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      el.removeEventListener('scroll', onScroll)
      el.removeEventListener('wheel', onWheel)
    }
  }, [measure])

  const behavior: ScrollBehavior = reduced ? 'auto' : 'smooth'

  const go = (dir: -1 | 1) => {
    const el = scroller.current
    if (!el) return
    if ((dir < 0 && state.atStart) || (dir > 0 && state.atEnd)) return
    // Snap to the next slide boundary from the current position.
    const size = stepSize()
    const target = (Math.round(el.scrollLeft / size) + dir) * size
    el.scrollTo({ left: target, behavior })
  }

  /** Scroll a slide fully into view (aligned to the start edge) if any part of it is hidden. */
  const reveal = (slide: HTMLElement) => {
    const el = scroller.current
    const first = slides()[0]
    if (!el || !first) return
    const x = slide.offsetLeft - el.scrollLeft
    if (x < 0 || x + slide.offsetWidth > el.clientWidth) el.scrollTo({ left: slide.offsetLeft - first.offsetLeft, behavior })
  }

  const onFocus = (e: FocusEvent<HTMLUListElement>) => {
    const slide = (e.target as HTMLElement).closest<HTMLElement>('li')
    if (slide) reveal(slide)
  }

  // Arrow keys move focus card to card (Home/End jump to the ends).
  const onKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End']
    if (!keys.includes(e.key) || e.altKey || e.ctrlKey || e.metaKey) return
    const all = slides()
    const current = (e.target as HTMLElement).closest<HTMLElement>('li')
    const i = current ? all.indexOf(current) : -1
    if (i < 0) return
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? all.length - 1 : i + (e.key === 'ArrowRight' ? 1 : -1)
    const target = all[next]?.querySelector<HTMLElement>('a, button')
    if (!target) return
    e.preventDefault()
    target.focus({ preventScroll: true })
  }

  const total = work.length + 2
  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <section id="work" aria-labelledby="work-title" className="relative overflow-hidden bg-ink-2 py-20 md:py-24 lg:py-[clamp(4rem,8svh,6rem)]">
      <div className="shell flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
        <SectionHeader {...sections.work} id="work-title" />
        <Reveal delay={0.15} className="max-w-sm md:pb-2">
          <p className="text-bone/60">{sections.work.intro}</p>
        </Reveal>
      </div>

      <Reveal y={24} className="mt-10 md:mt-12">
        <ul
          ref={scroller}
          id={listId}
          aria-label={`Selected work, ${total} items`}
          data-lenis-prevent-horizontal
          onFocus={onFocus}
          onKeyDown={onKeyDown}
          className="work-track relative flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain py-2"
        >
          <li className="work-slide">
            <ShowreelCard onOpen={openReel} />
          </li>
          {work.map((item, i) => (
            <li key={`${item.title}-${i}`} className="work-slide">
              <WorkCard item={item} index={i} />
            </li>
          ))}
          <li className="work-slide">
            <InstagramCard />
          </li>
        </ul>
      </Reveal>

      {/* Right padding keeps the arrows clear of the floating WhatsApp button. */}
      <div className="shell mt-6 flex items-center gap-5 pr-16 md:mt-8 md:pr-24 min-[1600px]:pr-0">
        <div className="h-px flex-1 bg-white/10" aria-hidden="true">
          <div
            className="h-full origin-left bg-red transition-transform duration-300 ease-out"
            style={{ transform: `scaleX(${Math.max(0.04, state.progress)})` }}
          />
        </div>
        <p className="font-mono text-xs tabular-nums text-mute">
          <span className="sr-only">Position </span>
          <span className="text-bone">{pad(state.step)}</span>
          <span aria-hidden="true"> / </span>
          <span className="sr-only"> of </span>
          {pad(state.steps)}
        </p>
        <div className="flex gap-2">
          {(
            [
              [-1, 'Previous work', state.atStart, ArrowLeft],
              [1, 'Next work', state.atEnd, ArrowRight],
            ] as const
          ).map(([dir, label, disabled, Icon]) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              aria-controls={listId}
              aria-disabled={disabled || undefined}
              onClick={() => go(dir)}
              className="flex size-11 items-center justify-center rounded-full border border-white/20 text-bone transition-[color,background-color,border-color,opacity] duration-300 hover:border-bone hover:bg-bone hover:text-ink aria-disabled:cursor-default aria-disabled:opacity-35 aria-disabled:hover:border-white/20 aria-disabled:hover:bg-transparent aria-disabled:hover:text-bone"
            >
              <Icon className="size-4" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      {reelLoaded && (
        <Suspense fallback={null}>
          <ShowreelModal open={reelOpen} onClose={() => setReelOpen(false)} />
        </Suspense>
      )}
    </section>
  )
}
