import { Pause, Play } from 'lucide-react'
import { useState, type CSSProperties, type ReactNode } from 'react'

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
  /** Smaller visual pause button at the start of the row, for dense rows (the hit area stays 44px). */
  compact?: boolean
}

/**
 * Infinite CSS marquee (transform-only). Content is rendered twice for a seamless loop.
 * Pauses on hover and on keyboard focus inside, and has a Pause/Play button for touch
 * and keyboard users (WCAG 2.2.2). Stops, and hides the button, under prefers-reduced-motion.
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
}: MarqueeProps) {
  const [paused, setPaused] = useState(false)
  const style = { '--marquee-duration': `${duration}s` } as CSSProperties
  return (
    <div className={`group relative flex ${className}`} aria-label={label} role={label ? 'region' : undefined}>
      <div className={`flex min-w-0 flex-1 overflow-hidden ${trackClassName}`}>
        <div
          className={`flex w-max shrink-0 animate-marquee group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused] motion-reduce:animate-none ${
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
        className={`absolute top-1/2 z-[1] flex size-11 -translate-y-1/2 items-center justify-center rounded-full motion-reduce:hidden ${compact ? '-left-2.5' : 'right-1'}`}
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
