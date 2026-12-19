import type { CSSProperties, ReactNode } from 'react'

interface MarqueeProps {
  children: ReactNode
  /** Seconds for one full loop. */
  duration?: number
  reverse?: boolean
  className?: string
  /** Accessible label; the visual (duplicated) track is hidden from assistive tech. */
  label?: string
}

/**
 * Infinite CSS marquee (transform-only). Content is rendered twice for a seamless loop;
 * pauses on hover and stops under prefers-reduced-motion.
 */
export function Marquee({ children, duration = 40, reverse = false, className = '', label }: MarqueeProps) {
  const style = { '--marquee-duration': `${duration}s` } as CSSProperties
  return (
    <div className={`group relative flex overflow-hidden ${className}`} aria-label={label} role={label ? 'region' : undefined}>
      <div
        className="flex w-max shrink-0 animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none"
        style={{ ...style, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
