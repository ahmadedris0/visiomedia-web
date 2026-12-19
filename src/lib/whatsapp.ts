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

/**
 * Opens WhatsApp in a new tab and reports whether that could be confirmed.
 *
 * 1. `window.open` returns the new window when it really opened: 'opened'.
 * 2. If it returns null or throws (pop-up blocker, or a sandboxed frame that refuses
 *    `window.open`), fall back to clicking a temporary `<a target=_blank>`, which
 *    sandboxed frames such as the claude.ai preview still allow. That click cannot
 *    be confirmed, so the result is 'unconfirmed' and the caller should keep the
 *    user's message and show a link they can tap themselves.
 */
export function openWhatsApp(url: string): OpenResult {
  try {
    const win = window.open(url, '_blank')
    if (win) {
      // Equivalent of rel="noopener noreferrer" for a window we opened ourselves.
      try {
        win.opener = null
      } catch {
        /* cross-origin already: nothing to clear */
      }
      return 'opened'
    }
  } catch {
    /* refused: fall through to the link click */
  }
  try {
    const a = document.createElement('a')
    a.href = url
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
    document.body.appendChild(a)
    a.click()
    a.remove()
  } catch {
    /* ignore: the caller shows a visible link */
  }
  return 'unconfirmed'
}
