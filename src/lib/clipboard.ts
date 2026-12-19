/**
 * Copies text to the clipboard. Tries the async Clipboard API first; where it is missing or
 * refused (older browsers, sandboxed iframes without clipboard-write), falls back to a hidden
 * textarea + `document.execCommand('copy')`, which still works inside a user gesture.
 * Resolves true only when one of the two reports success.
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    /* refused: try the legacy path below */
  }
  return legacyCopy(text)
}

function legacyCopy(text: string): boolean {
  const active = document.activeElement instanceof HTMLElement ? document.activeElement : null
  const ta = document.createElement('textarea')
  ta.value = text
  ta.setAttribute('readonly', '')
  ta.setAttribute('aria-hidden', 'true')
  // Off-screen but still selectable; fixed so selecting it does not scroll the page.
  ta.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0;pointer-events:none'
  document.body.append(ta)
  ta.select()
  ta.setSelectionRange(0, text.length)
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  ta.remove()
  active?.focus({ preventScroll: true })
  return ok
}
