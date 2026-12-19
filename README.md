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
- Logo/favicon: nav logo `public/logo-nav.webp` + `logo-nav.png` (fallback), favicons `favicon-32.png`, `favicon-48.png`, `apple-touch-icon.png`. Share image: `public/logo.png`. Source masters (not deployed): `design/logo-alpha.png`, `design/mark.png`.
- **Security headers:** `vercel.json` (Vercel) and `public/_headers` (Netlify); keep them in sync. Extend the CSP if you embed a new third-party origin.

Contact is WhatsApp-only (no email anywhere). The form opens `wa.me/96171717915?text=…`
in a new tab with a single attempt. When the new tab can't be confirmed (pop-up blocked, or a
sandboxed preview frame), nothing else opens by itself: the form keeps the message, shows
"If WhatsApp didn't open, tap the button below." and an "Open WhatsApp with your message"
button the visitor can tap (hidden again if the fields become invalid). Name is capped at 100
characters and the message at 1,500 (with a live counter).

## TODO

- [ ] Paste the showreel URL into `SHOWREEL_URL`.
- [ ] Replace the work placeholders (titles, links, gradients) with real projects and thumbnails (`image` field).
- [ ] Owner must confirm every brand in the "Brands we've worked with" strip may be listed publicly.
- [ ] After choosing a domain: add `<link rel="canonical">`, `og:url`, and absolute `og:image` URLs in `index.html`; ideally add a 1200x630 social share image.
