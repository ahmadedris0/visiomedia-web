import { motion } from 'motion/react'
import { whatsappUrl } from '../lib/whatsapp'
import { WhatsAppIcon } from './ui/Icons'

/** Persistent WhatsApp button, visible on every screen size. */
export function FloatingWhatsApp({ show }: { show: boolean }) {
  return (
    <aside aria-label="Quick contact">
      <motion.a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with VisioMedia Production on WhatsApp (opens in a new tab)"
        className="group fixed bottom-5 right-5 z-[50] flex size-14 items-center justify-center rounded-full bg-wa text-ink shadow-[0_12px_40px_-8px_rgba(37,211,102,0.6)] md:bottom-8 md:right-8 md:size-16"
        initial={{ scale: 0, opacity: 0 }}
        animate={show ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        <span
          className="absolute inset-0 animate-ping rounded-full bg-wa/40 [animation-duration:2.4s] motion-reduce:hidden"
          aria-hidden="true"
        />
        {/* Dark glyph on WhatsApp green: about 10:1, where white on this green is under 2:1. */}
        <WhatsAppIcon className="relative size-7 md:size-8" />
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-bone px-4 py-2 text-sm font-semibold text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block">
          Chat on WhatsApp
        </span>
      </motion.a>
    </aside>
  )
}
