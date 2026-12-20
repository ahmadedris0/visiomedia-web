let loaded = false

/**
 * Loads the font used only by the Brands strip, on demand, so visitors who never scroll
 * that far never download it (font-display: swap; a system serif shows until then):
 * Cormorant Garamond italic 300/400, latin subset (the serif wordmarks).
 */
export function loadBrandFonts() {
  if (loaded) return
  loaded = true
  void import('@fontsource/cormorant-garamond/latin-300-italic.css')
  void import('@fontsource/cormorant-garamond/latin-400-italic.css')
}
