# VisioMedia Production, landing page

React 19 + Vite + TypeScript (strict) + Tailwind CSS v4, animated with `motion` and smooth-scrolled with `lenis`.

## Commands

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check (tsc -b) + production build to dist/
npm run preview   # serve the production build
```

## Where to edit

- **All copy, services, work items, brands and contact info:** `src/data/content.ts`
- **Showreel video:** `SHOWREEL_URL` in `src/data/content.ts` (mp4/webm file or a YouTube/Vimeo embed URL)
- **WhatsApp message format:** `src/lib/whatsapp.ts`
- **Colors, fonts, buttons, form fields:** `src/index.css` (`@theme` tokens + component classes)
- Sections live in `src/components/`, shared UI in `src/components/ui/`, hooks in `src/hooks/`.
- Logo/favicon: `public/logo.png`, `public/logo-alpha.png` (transparent, used in the nav), `public/mark.png`.

Contact is WhatsApp-only (no email anywhere). The form opens `wa.me/96171717915?text=…`
in a new tab, or in the same tab if pop-ups are blocked.

## TODO

- [ ] Paste the showreel URL into `SHOWREEL_URL`.
- [ ] Replace the work placeholders (titles, links, gradients) with real projects and thumbnails (`image` field).
- [ ] Owner must confirm every brand in the "Brands we've worked with" strip may be listed publicly.
- [ ] After choosing a domain: add `<link rel="canonical">`, `og:url`, and absolute `og:image` URLs in `index.html`; ideally add a 1200x630 social share image.
