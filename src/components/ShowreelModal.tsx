import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { useRef } from 'react'
import { contact, SHOWREEL_URL } from '../data/content'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { useScrollLock } from '../hooks/useLenis'
import { InstagramIcon } from './ui/Icons'

interface ShowreelModalProps {
  open: boolean
  onClose: () => void
}

const isVideoFile = (url: string) => /\.(mp4|webm|mov)(\?.*)?$/i.test(url)

/** Lightbox for the showreel. Esc / backdrop / close button dismiss; focus is trapped. */
export default function ShowreelModal({ open, onClose }: ShowreelModalProps) {
  const ref = useRef<HTMLDivElement>(null)
  useFocusTrap(ref, open, onClose)
  useScrollLock(open)
  const url = SHOWREEL_URL.trim()

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 md:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <button
            type="button"
            aria-label="Close showreel"
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
          />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label="VisioMedia Production showreel"
            className="relative w-full max-w-6xl"
            initial={{ scale: 0.92, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-3 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close showreel"
                className="flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm text-bone hover:bg-white/10"
              >
                <X className="size-4" aria-hidden="true" /> Close{' '}
                <span className="text-mute" aria-hidden="true">
                  (Esc)
                </span>
              </button>
            </div>
            {/* Fixed 16:9 frame for the player; the empty state sizes to its content so it never clips on phones. */}
            <div
              className={`relative overflow-hidden rounded-2xl border border-white/10 bg-ink-3 ${url ? 'aspect-video' : 'min-h-[min(22rem,70svh)] md:aspect-video md:min-h-0'}`}
            >
              {url ? (
                isVideoFile(url) ? (
                  <video src={url} controls autoPlay muted playsInline className="size-full object-cover" />
                ) : (
                  <iframe
                    src={url}
                    title="VisioMedia Production showreel"
                    allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                    // YouTube/Vimeo players need scripts + same-origin; popups let "Watch on YouTube" open a tab.
                    sandbox="allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox"
                    loading="lazy"
                    className="size-full"
                  />
                )
              ) : (
                <div className="flex size-full min-h-[inherit] flex-col items-center justify-center gap-5 bg-[radial-gradient(60%_60%_at_50%_50%,rgba(216,54,49,0.25),transparent_70%)] p-8 text-center">
                  <p className="display display-caps text-3xl text-bone md:text-5xl">Showreel coming soon</p>
                  <p className="max-w-md text-bone/70">Watch our latest work on Instagram in the meantime.</p>
                  <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    <InstagramIcon /> {contact.instagramHandle}
                    <span className="sr-only"> on Instagram (opens in a new tab)</span>
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
