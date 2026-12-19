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

/**
 * Opens WhatsApp in a new tab via a temporary link click (works inside sandboxed
 * frames where window.open is refused). Falls back to same-tab navigation.
 */
export function openWhatsApp(url: string): 'new-tab' | 'same-tab' {
  try {
    const a = document.createElement('a')
    a.href = url
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
    document.body.appendChild(a)
    a.click()
    a.remove()
    return 'new-tab'
  } catch {
    window.location.href = url
    return 'same-tab'
  }
}
