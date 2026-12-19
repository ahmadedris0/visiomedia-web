import type { ReactNode } from 'react'
import { MaskText, Reveal } from './Reveal'

interface SectionHeaderProps {
  index: string
  label: string
  title: string
  id: string
  children?: ReactNode
  className?: string
}

export function SectionHeader({ index, label, title, id, children, className = '' }: SectionHeaderProps) {
  return (
    <header className={`flex flex-col gap-6 ${className}`}>
      <Reveal>
        <p className="eyebrow">
          <span className="tabular-nums text-bone">{index}</span>
          <span aria-hidden="true">/</span>
          {label}
        </p>
      </Reveal>
      <h2 id={id} className="display max-w-[16ch] text-[clamp(2.2rem,4.6vw,4.6rem)] text-bone">
        <MaskText text={title} />
      </h2>
      {children}
    </header>
  )
}
