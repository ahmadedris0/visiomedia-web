import { contact, site } from '../data/content'

export const WHATSAPP_BASE = `https://wa.me/${contact.whatsappNumber}`

export interface WhatsAppInquiry {
  name: string
  projectType: string
  message: string
}

/** Plain-text message sent to WhatsApp from the contact form. */
export function buildInquiryText({ name, projectType, message }: WhatsAppInquiry): string {
  return `Hi ${site.name}!\n\nName: ${name.trim()}\nProject type: ${projectType}\n\n${message.trim()}`
}

/** wa.me link, optionally with a prefilled message. */
export function whatsappUrl(text?: string): string {
  return text ? `${WHATSAPP_BASE}?text=${encodeURIComponent(text)}` : WHATSAPP_BASE
}

export type OpenResult = 'opened' | 'unconfirmed'

/** True only for a real, still-open window (not null, not a stub object some wrappers return). */
function isOpenWindow(win: unknown): win is Window {
  return (
    typeof win === 'object' &&
    win !== null &&
    typeof (win as Window).focus === 'function' &&
    (win as Window).closed === false
  )
}

/**
 * Opens WhatsApp in a new tab with one `window.open` call and reports whether that
 * could be confirmed. Exactly one attempt per user action, so a visitor never gets
 * two tabs:
 *
 * - `window.open` returns a real, open window: 'opened'.
 * - It returns null, a non-window value, or throws (pop-up blocker, or a sandboxed
 *   frame without allow-popups): 'unconfirmed'. Nothing else is tried automatically
 *   (a second, scripted link click could open a duplicate tab when `window.open` did
 *   open one but returned null). The caller keeps the message and shows a visible
 *   `<a target="_blank">` the visitor taps; a real tap on a link still works in
 *   sandboxed frames such as the claude.ai preview.
 */
export function openWhatsApp(url: string): OpenResult {
  let win: unknown = null
  try {
    win = window.open(url, '_blank')
  } catch {
    return 'unconfirmed'
  }
  if (!isOpenWindow(win)) return 'unconfirmed'
  // Equivalent of rel="noopener noreferrer" for a window we opened ourselves.
  try {
    win.opener = null
  } catch {
    /* cross-origin already: nothing to clear */
  }
  return 'opened'
}
