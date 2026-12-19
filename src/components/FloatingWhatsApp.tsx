import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { whatsappUrl } from '../lib/whatsapp'
import { WhatsAppIcon } from './ui/Icons'

/** True while the Contact section covers a good part of the viewport. */
function useContactInView(): boolean {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = document.getElementById('contact')
    if (!el || typeof IntersectionObserver === 'undefined') return
    // Only the middle band of the viewport counts, so the button returns as soon as the
    // section is mostly scrolled past (and before it is reached).
    const io = new IntersectionObserver(([entry]) => setInView(entry?.isIntersecting ?? false), {
      rootMargin: '-35% 0px -35% 0px',
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return inView
}

/**
 * Persistent WhatsApp button on every screen size. It steps aside while the Contact
 * section (whose form already opens WhatsApp) is in view, but never while it has keyboard
 * focus (focus would fall back to the page): it hides once focus moves on.
 */
export function FloatingWhatsApp({ show }: { show: boolean }) {
  const contactInView = useContactInView()
  const [focused, setFocused] = useState(false)
  // Unmounting while focused fires no blur event: forget the focus when the button is removed.
  if (!show && focused) setFocused(false)
  const visible = show && (!contactInView || focused)

  return (
    <aside aria-label="Quick contact">
      <AnimatePresence>
        {visible && (
          <motion.a
            key="wa"
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with VisioMedia Production on WhatsApp (opens in a new tab)"
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className="group fixed bottom-5 right-5 z-[50] flex size-14 items-center justify-center rounded-full bg-wa text-ink shadow-[0_12px_40px_-8px_rgba(37,211,102,0.6)] md:bottom-8 md:right-8 md:size-16"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.6, opacity: 0, transition: { duration: 0.2 } }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            <span
              className="absolute inset-0 animate-ping rounded-full bg-wa/40 [animation-duration:2.4s] [animation-iteration-count:3] motion-reduce:hidden"
              aria-hidden="true"
            />
            {/* Dark glyph on WhatsApp green: about 10:1, where white on this green is under 2:1. */}
            <WhatsAppIcon className="relative size-7 md:size-8" />
            <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-bone px-4 py-2 text-sm font-semibold text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block">
              Chat on WhatsApp
            </span>
          </motion.a>
        )}
      </AnimatePresence>
    </aside>
  )
}
