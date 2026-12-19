import { keywords } from '../data/content'
import { Marquee } from './ui/Marquee'

function Star() {
  return (
    <svg viewBox="0 0 24 24" className="mx-6 size-5 shrink-0 text-red motion-reduce:mx-3 md:mx-10 md:size-7 md:motion-reduce:mx-6" aria-hidden="true">
      <path fill="currentColor" d="M12 0c.6 6.4 5 11.4 12 12-7 .6-11.4 5.6-12 12-.6-6.4-5-11.4-12-12 7-.6 11.4-5.6 12-12z" />
    </svg>
  )
}

/** Big kinetic marquee of services/keywords between hero and services. */
export function KeywordStrip() {
  return (
    // The tilted band is wider than the viewport; clip it horizontally so the page never scrolls sideways.
    <div className="overflow-x-clip">
      <div className="relative -rotate-2 border-y border-white/10 bg-ink-2 py-5 md:py-7" role="presentation">
        <Marquee
          duration={45}
          controlLabel="service keywords"
          trackClassName="[mask-image:linear-gradient(90deg,transparent,black_4%,black_92%,transparent)]"
          staticClassName="shell justify-center gap-y-3 md:gap-y-4"
        >
          {keywords.map((k, i) => (
            // Static (reduced-motion) row: smaller words, no star after the last one.
            <span key={k} className="flex items-center motion-reduce:last:[&>svg]:hidden">
              <span
                className={`display display-caps whitespace-nowrap text-[clamp(2rem,5vw,4.5rem)] motion-reduce:whitespace-normal motion-reduce:text-center motion-reduce:text-[clamp(1.25rem,2.6vw,2.25rem)] ${i % 2 ? 'text-outline' : 'text-bone'}`}
              >
                {k}
              </span>
              <Star />
            </span>
          ))}
        </Marquee>
        <p className="sr-only">{keywords.join(', ')}</p>
      </div>
    </div>
  )
}
