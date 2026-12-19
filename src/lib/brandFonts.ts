import kufiArabicUrl from '@fontsource-variable/noto-kufi-arabic/files/noto-kufi-arabic-arabic-wght-normal.woff2?url'

/** Arabic-script ranges of the Noto Kufi Arabic "arabic" subset (from @fontsource's wght.css). */
const ARABIC_RANGE =
  'U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0897-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC'

let loaded = false

/**
 * Loads the fonts used only by the Brands strip, on demand, so visitors who never scroll
 * that far never download them (font-display: swap; system fonts show until then):
 * - Cormorant Garamond italic 300/400, latin subset (serif wordmarks)
 * - Noto Kufi Arabic, Arabic subset only (Arabic wordmark)
 */
export function loadBrandFonts() {
  if (loaded) return
  loaded = true
  void import('@fontsource/cormorant-garamond/latin-300-italic.css')
  void import('@fontsource/cormorant-garamond/latin-400-italic.css')
  if (typeof FontFace === 'undefined') return
  const face = new FontFace('Noto Kufi Arabic Variable', `url(${kufiArabicUrl}) format('woff2')`, {
    weight: '100 900',
    style: 'normal',
    display: 'swap',
    unicodeRange: ARABIC_RANGE,
  })
  document.fonts.add(face)
  face.load().catch(() => {
    /* offline or blocked: the system Arabic font stays in place */
  })
}
