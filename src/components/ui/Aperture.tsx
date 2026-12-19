import { motion, useMotionValueEvent, type MotionValue } from 'motion/react'
import { useEffect, useId, useRef } from 'react'

const BLADES = 7
const RIM = 92
/** Degrees each blade swings around its rim pivot when fully open. */
const OPEN_ANGLE = -38

interface ApertureProps {
  /** 0 = closed iris, 1 = fully open. */
  open: MotionValue<number>
  /** Optional rotation (deg) of the outer focus ring. */
  ringRotate?: MotionValue<number>
  variant?: 'dark' | 'light'
  className?: string
  /** Show the outer tick ring. */
  ring?: boolean
}

/**
 * SVG camera iris inspired by the logo's "O". Blades pivot on the rim and are driven
 * by a motion value, so it can be tied to time (preloader) or scroll (hero).
 */
export function Aperture({ open, ringRotate, variant = 'dark', className, ring = true }: ApertureProps) {
  const uid = useId().replace(/:/g, '')
  const bladeRefs = useRef<Array<SVGGElement | null>>([])

  const apply = (v: number) => {
    const clamped = Math.min(Math.max(v, 0), 1)
    const t = `rotate(${(OPEN_ANGLE * clamped).toFixed(3)})`
    for (const el of bladeRefs.current) el?.setAttribute('transform', t)
  }
  useMotionValueEvent(open, 'change', apply)
  useEffect(() => apply(open.get()), [open])

  const light = variant === 'light'
  const bladeFill = light ? '#f4f2ee' : `url(#blade-${uid})`
  const bladeStroke = light ? '#0a0a0a' : 'rgba(255,255,255,0.16)'

  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`eye-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#1a0203" />
          <stop offset="0.3" stopColor="#7d1514" />
          <stop offset="0.72" stopColor="#d83631" />
          <stop offset="0.92" stopColor="#ef5a4f" />
          <stop offset="1" stopColor="#5c0d0c" />
        </radialGradient>
        <linearGradient id={`blade-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2b2b2b" />
          <stop offset="0.55" stopColor="#151515" />
          <stop offset="1" stopColor="#090909" />
        </linearGradient>
        <radialGradient id={`glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0.55" stopColor="#d83631" stopOpacity="0.55" />
          <stop offset="1" stopColor="#d83631" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`clip-${uid}`}>
          <circle r={RIM} />
        </clipPath>
      </defs>

      {!light && <circle r="100" fill={`url(#glow-${uid})`} opacity="0.5" />}

      {ring && (
        <motion.g style={ringRotate ? { rotate: ringRotate } : undefined}>
          <circle r="99" fill="none" stroke={light ? '#0a0a0a' : 'rgba(255,255,255,0.14)'} strokeWidth="0.4" />
          {Array.from({ length: 72 }, (_, i) => (
            <line
              key={i}
              x1="0"
              y1={-99}
              x2="0"
              y2={i % 6 === 0 ? -95.5 : -97.5}
              stroke={i % 18 === 0 ? '#d83631' : light ? '#0a0a0a' : 'rgba(255,255,255,0.35)'}
              strokeWidth={i % 6 === 0 ? 0.7 : 0.35}
              transform={`rotate(${i * 5})`}
            />
          ))}
        </motion.g>
      )}

      <circle r={RIM + 1.5} fill={light ? '#0a0a0a' : '#0d0d0d'} />
      <circle r={RIM} fill="#050505" />
      <circle r="58" fill={`url(#eye-${uid})`} />
      <circle r="17" fill="#060606" />
      <circle cx="-14" cy="-15" r="6" fill="#fff" opacity="0.85" />
      <circle cx="9" cy="10" r="2.2" fill="#fff" opacity="0.35" />

      <g clipPath={`url(#clip-${uid})`}>
        {Array.from({ length: BLADES }, (_, i) => (
          <g key={i} transform={`rotate(${(360 / BLADES) * i})`}>
            <g transform={`translate(${RIM} 0)`}>
              <g ref={(el) => void (bladeRefs.current[i] = el)}>
                <path
                  d="M-112 6 C-70 -14 -30 -30 10 -30 L10 104 C-20 70 -70 36 -112 6 Z"
                  fill={bladeFill}
                  stroke={bladeStroke}
                  strokeWidth={light ? 2.4 : 0.8}
                  strokeLinejoin="round"
                />
              </g>
            </g>
          </g>
        ))}
      </g>
      <circle r={RIM} fill="none" stroke={light ? '#0a0a0a' : 'rgba(255,255,255,0.22)'} strokeWidth={light ? 3 : 0.8} />
    </svg>
  )
}
