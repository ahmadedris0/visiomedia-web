import { Pause, Play } from 'lucide-react'
import { useState, type CSSProperties, type ReactNode } from 'react'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'

interface MarqueeProps {
  children: ReactNode
  /** Seconds for one full loop. */
  duration?: number
  reverse?: boolean
  className?: string
  /** Accessible label; the visual (duplicated) track is hidden from assistive tech. */
  label?: string
  /** What is scrolling, for the pause button's label (e.g. "brand names"). */
  controlLabel?: string
  /** Classes for the clipping wrapper around the moving track (e.g. an edge-fade mask). */
  trackClassName?: string
  /** Smaller visual pause button, for dense rows (the hit area stays 44px; the row pads for it). */
  compact?: boolean
  /** Classes for the static, wrapping row shown under prefers-reduced-motion (alignment, gaps). */
  staticClassName?: string
}

/**
 * Infinite CSS marquee (transform-only). Content is rendered twice for a seamless loop.
 * Pauses on hover and on keyboard focus inside the moving items (not on its own button),
 * and has a Pause/Play button for touch and keyboard users (WCAG 2.2.2). The button gets
 * its own space at the row's start (left), so it never covers the items, its focus ring stays
 * inside the viewport, and the floating WhatsApp button (bottom right) never covers it.
 *
 * Under prefers-reduced-motion it renders a single, static copy that wraps onto as many
 * lines as needed, so every item stays visible (no duplicate, no button).
 */
export function Marquee({
  children,
  duration = 40,
  reverse = false,
  className = '',
  label,
  controlLabel = 'scrolling text',
  trackClassName = '',
  compact = false,
  staticClassName = 'justify-center',
}: MarqueeProps) {
  const [paused, setPaused] = useState(false)
  const reduced = usePrefersReducedMotion()
  const region = { 'aria-label': label, role: label ? 'region' : undefined }

  if (reduced) {
    // A <ul> child wraps too and inherits the row's alignment, so lists keep their semantics.
    return (
      <div {...region} className={`flex flex-wrap items-center [&>ul]:min-w-0 [&>ul]:shrink [&>ul]:flex-wrap [&>ul]:[justify-content:inherit] ${staticClassName} ${className}`}>
        {children}
      </div>
    )
  }

  const style = { '--marquee-duration': `${duration}s` } as CSSProperties
  return (
    <div {...region} className={`relative flex ${compact ? '' : 'pl-14 md:pl-16'} ${className}`}>
      <div className={`group/track flex min-w-0 flex-1 overflow-hidden ${trackClassName}`}>
        <div
          className={`flex w-max shrink-0 animate-marquee group-focus-within/track:[animation-play-state:paused] group-hover/track:[animation-play-state:paused] ${
            paused ? '[animation-play-state:paused]' : ''
          }`}
          style={{ ...style, animationDirection: reverse ? 'reverse' : 'normal' }}
        >
          <div className="flex shrink-0 items-center">{children}</div>
          <div className="flex shrink-0 items-center" aria-hidden="true">
            {children}
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={`Pause ${controlLabel}`}
        className={`absolute top-1/2 z-[1] flex size-11 -translate-y-1/2 items-center justify-center rounded-full ${compact ? '-left-2.5' : 'left-2 md:left-3'}`}
      >
        <span
          className={`flex ${compact ? 'size-6' : 'size-8'} items-center justify-center rounded-full border border-white/15 bg-ink/85 text-bone/80 backdrop-blur-sm transition-colors hover:text-bone`}
        >
          {paused ? (
            <Play className={`${compact ? 'size-2.5' : 'size-3.5'} fill-current`} aria-hidden="true" />
          ) : (
            <Pause className={`${compact ? 'size-2.5' : 'size-3.5'} fill-current`} aria-hidden="true" />
          )}
        </span>
      </button>
    </div>
  )
}
