import { AnimatePresence, motion } from 'motion/react'
import { CheckCircle2, Info } from 'lucide-react'
import { useEffect } from 'react'

interface ToastProps {
  message: string | null
  onDismiss: () => void
  duration?: number
  /** success: green check; info: neutral notice (e.g. an action that could not be confirmed). */
  tone?: 'success' | 'info'
}

/** Small status toast announced to screen readers via a polite live region. */
export function Toast({ message, onDismiss, duration = 6000, tone = 'success' }: ToastProps) {
  useEffect(() => {
    if (!message) return
    const t = window.setTimeout(onDismiss, duration)
    return () => window.clearTimeout(t)
  }, [message, duration, onDismiss])

  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4">
      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex items-center gap-3 max-w-xl rounded-3xl border border-white/10 bg-ink-3/90 px-5 py-3 text-sm text-bone shadow-2xl backdrop-blur-xl"
          >
            {tone === 'success' ? (
              <CheckCircle2 className="size-5 shrink-0 text-wa" aria-hidden="true" />
            ) : (
              <Info className="size-5 shrink-0 text-red-soft" aria-hidden="true" />
            )}
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
