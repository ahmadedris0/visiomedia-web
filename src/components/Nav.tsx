import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { contact, navItems } from '../data/content'
import { useActiveSection } from '../hooks/useActiveSection'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { useScrollLock } from '../hooks/useLenis'
import { useScrollDirection } from '../hooks/useScrollDirection'
import { whatsappUrl } from '../lib/whatsapp'
import { InstagramIcon, WhatsAppIcon } from './ui/Icons'
import { Magnetic } from './ui/Magnetic'

const ease = [0.22, 1, 0.36, 1] as const
const base = import.meta.env.BASE_URL

/** Nav wordmark: 348px-wide WebP (about 2x its display size) with a PNG fallback. */
function Logo({ className }: { className: string }) {
  return (
    <picture>
      <source srcSet={`${base}logo-nav.webp`} type="image/webp" />
      <img src={`${base}logo-nav.png`} alt="" width={348} height={86} className={className} />
    </picture>
  )
}
const sectionIds = navItems.map((n) => n.id)

export function Nav() {
  const { hidden, scrolled } = useScrollDirection()
  const active = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)
  // Keep the bar on screen while a keyboard user is inside it, even after scrolling down.
  const [focusWithin, setFocusWithin] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  const close = useCallback(() => setOpen(false), [])
  useFocusTrap(menuRef, open, close)
  useScrollLock(open)

  // Close the mobile menu if the viewport grows to desktop.
  useEffect(() => {
    const mql = window.matchMedia('(min-width: 1024px)')
    const onChange = () => mql.matches && setOpen(false)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  const showBar = !hidden || open || focusWithin

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[95] -translate-y-24 rounded-full bg-red px-5 py-3 text-sm font-semibold text-white focus:translate-y-0"
      >
        Skip to content
      </a>

      <motion.header
        className="fixed inset-x-0 top-0 z-[60]"
        initial={false}
        animate={{ y: showBar ? 0 : '-110%' }}
        transition={{ duration: 0.5, ease }}
        onFocus={() => setFocusWithin(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocusWithin(false)
        }}
      >
        <div
          className={`transition-[background-color,border-color] duration-500 ${
            scrolled && !open ? 'border-b border-white/[0.06] bg-ink/60 backdrop-blur-xl backdrop-saturate-150' : 'border-b border-transparent'
          }`}
        >
          <div className="shell flex h-[72px] items-center justify-between gap-6">
            <a href="#top" className="relative z-[2] flex min-h-11 shrink-0 items-center rounded-md" aria-label="VisioMedia Production, back to top">
              <Logo className="h-8 w-auto md:h-9" />
            </a>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] p-1 backdrop-blur-md">
                {navItems.map((item) => {
                  const isActive = active === item.id
                  return (
                    <li key={item.id} className="relative">
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full bg-white/[0.09]"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                      <a
                        href={`#${item.id}`}
                        aria-current={isActive ? 'location' : undefined}
                        className={`relative block rounded-full px-4 py-2 text-sm transition-colors duration-300 after:absolute after:inset-x-0 after:-inset-y-1 after:content-[''] ${
                          isActive ? 'text-bone' : 'text-mute hover:text-bone'
                        }`}
                      >
                        {isActive && <span className="absolute left-2 top-1/2 size-1 -translate-y-1/2 rounded-full bg-red" aria-hidden="true" />}
                        {item.label}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <div className="relative z-[2] flex items-center gap-3">
              <div className="hidden sm:block">
                <Magnetic>
                  <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary !min-h-11 !px-5 text-sm">
                    <WhatsAppIcon />
                    Let&rsquo;s talk
                  </a>
                </Magnetic>
              </div>
              <button
                ref={toggleRef}
                type="button"
                className="relative flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md lg:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                onClick={() => setOpen((o) => !o)}
              >
                <motion.span
                  className="absolute h-[1.5px] w-5 rounded bg-bone"
                  animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
                  transition={{ duration: 0.4, ease }}
                />
                <motion.span
                  className="absolute h-[1.5px] w-5 rounded bg-bone"
                  animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
                  transition={{ duration: 0.4, ease }}
                />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Exit is kept ≤300ms so the dialog leaves the DOM promptly after Esc/close. */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[65] flex flex-col bg-ink lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.22 } }}
            transition={{ duration: 0.35 }}
          >
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -right-1/3 top-1/4 size-[120vw] rounded-full bg-[radial-gradient(circle,rgba(216,54,49,0.28),transparent_60%)]"
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0, transition: { duration: 0.22 } }}
              transition={{ duration: 1, ease }}
            />
            {/* Close button inside the dialog so the focus trap contains it. */}
            <div className="shell relative flex h-[72px] items-center justify-between">
              <a href="#top" onClick={close} className="flex min-h-11 items-center rounded-md" aria-label="VisioMedia Production, back to top">
                <Logo className="h-8 w-auto" />
              </a>
              <button
                type="button"
                onClick={() => {
                  close()
                  toggleRef.current?.focus()
                }}
                className="relative flex size-11 items-center justify-center rounded-full border border-white/15 text-sm"
                aria-label="Close menu"
              >
                <span className="absolute h-[1.5px] w-5 rotate-45 rounded bg-bone" />
                <span className="absolute h-[1.5px] w-5 -rotate-45 rounded bg-bone" />
              </button>
            </div>
            <nav aria-label="Mobile" className="shell relative flex flex-1 flex-col justify-center">
              <ul className="flex flex-col gap-1">
                {navItems.map((item, i) => (
                  <li key={item.id} className="overflow-hidden">
                    <motion.a
                      href={`#${item.id}`}
                      onClick={close}
                      aria-current={active === item.id ? 'location' : undefined}
                      className="group flex items-baseline gap-4 py-1"
                      initial={{ y: '105%' }}
                      animate={{ y: '0%' }}
                      exit={{ y: '-105%', transition: { duration: 0.18, ease, delay: i * 0.01 } }}
                      transition={{ duration: 0.8, ease, delay: 0.1 + i * 0.06 }}
                    >
                      <span className="w-8 font-mono text-xs text-mute tabular-nums">0{i + 1}</span>
                      <span
                        className={`display text-[clamp(2.2rem,10.5vw,5rem)] ${
                          active === item.id ? 'text-red' : 'text-bone'
                        }`}
                      >
                        {item.label}
                      </span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="shell relative flex flex-col gap-4 pb-10 pt-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.18 } }}
              transition={{ duration: 0.6, delay: 0.45 }}
            >
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">
                <WhatsAppIcon /> Chat on WhatsApp
              </a>
              <div className="flex items-center justify-between text-sm text-mute">
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-bone">
                  {contact.phoneDisplay}
                  <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
                </a>
                <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-bone">
                  <InstagramIcon className="size-4" /> {contact.instagramHandle}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
