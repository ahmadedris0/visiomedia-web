# CLAUDE.md — VisioMedia Production website

Landing page for **VisioMedia Production**, a production & marketing agency in Antelias, Lebanon.
See `README.md` for commands and where to edit content. This file records the decisions and context behind the project.

## Business facts (source: the client's Instagram profile, @visiomedia)

- Name: VisioMedia Production. Instagram category: Marketing Agency.
- Tagline (from bio): "Your Zero to Hero Journey Starts Now." It is the hero headline.
- Location: Antelias, Lebanon.
- Phone / WhatsApp: +961 71 717 915 → `https://wa.me/96171717915`
- Instagram: https://www.instagram.com/visiomedia/
- Work focus (from posts): cinematic beauty/cosmetics commercials (mascara, brows, makeup), jewelry, product spots, Arabic-language series, social reels. Audience is Arabic/English.
- Brands in their Instagram highlights, shown as text wordmarks in the Brands strip: Hisense, Ruban Rouge, Nawal Beirut, Edeeva Jewelry, رحلة حنظلة. **Not yet confirmed by the owner.**
- Instagram is not reachable from the cloud sandbox. All facts above came from a screenshot the user provided.

## Hard rules (user decisions)

- **Contact is WhatsApp only. No email anywhere**, no `mailto:` and no email placeholders. The contact form builds a message and opens `wa.me/96171717915?text=…` (`src/lib/whatsapp.ts`). WhatsApp CTAs appear in the hero, contact and footer, plus a floating button on every screen.
- **Do not invent** statistics, testimonials, awards or client quotes. Do not show follower or post counts.
- Stack must be **React + Vite + TypeScript** with an advanced, premium UI/UX. The user rejected the first plain-HTML version.
- Beauty & Product Commercials is the first and featured service.

## Brand

- Logo: the "VISI◉MEDIA / PRODUCTION" wordmark, where the O is a camera aperture with a red eye. Files: `public/logo.png`, `public/logo-alpha.png` (transparent, used in the nav), `public/mark.png` (aperture icon, used as the favicon).
- Colours: black/near-black, white, accent red `#d83631` (sampled from the logo's eye).
- Fonts (from npm via @fontsource, no CDN): Syne 700/800 for display, Inter Variable for body, Noto Kufi Arabic (Arabic subset only) for Arabic text, Cormorant Garamond italic 300/400 (latin) as `--font-serif` for the serif brand wordmarks. Syne 800 and Inter latin are preloaded by a small plugin in `vite.config.ts` (hashed names, respects `base`); Syne's local fallback has measured metric overrides in `src/index.css`. The two Brands-only fonts load on demand near the strip (`src/lib/brandFonts.ts`).
- Logo files: the nav uses `public/logo-nav.webp` (348px) with `logo-nav.png` fallback via `<picture>`; favicons are `favicon-32.png`, `favicon-48.png`, `apple-touch-icon.png`. `logo-alpha.png` and `mark.png` are kept as masters.
- Motif: the camera aperture/iris (`src/components/ui/Aperture.tsx`), used in the preloader, hero, services feature card, about and footer.

## Stack & structure

React 19, Vite 8, TypeScript 7 (strict + `noUncheckedIndexedAccess`), Tailwind CSS v4 (`@tailwindcss/vite`, tokens in `src/index.css`), `motion` (framer-motion), `lenis` (smooth scroll), `lucide-react`, oxlint.

- `src/data/content.ts`: **all copy and contact info** (typed), plus `SHOWREEL_URL`.
- `src/lib/whatsapp.ts`: `buildInquiryText`, `whatsappUrl`, `openWhatsApp`. `openWhatsApp` tries `window.open` (confirmable: returns `'opened'`); if that returns null or throws, it clicks a temporary `<a target=_blank>` (still works in sandboxed iframes such as the claude.ai preview) and returns `'unconfirmed'`. On `'unconfirmed'` the form keeps the message, shows an info toast and a tappable "Open WhatsApp with your message" link. Name max 100 chars, message max 1500 (counter + validation).
- `src/components/`, in page order: Preloader, Nav, Hero, KeywordStrip, Services (bento grid), Work (horizontal pinned scroll on desktop) + ShowreelModal (lazy), Brands, Process (scroll-drawn timeline), About, Contact, Footer, FloatingWhatsApp.
- `src/components/ui/`: Aperture, Cursor, Magnetic, Marquee, Reveal/MaskText, ScrollText, SectionHeader, Toast, Icons.
- `src/hooks/`: useMediaQuery, useScrollDirection, useActiveSection, useFocusTrap, useSmoothScroll (Lenis provider; in-page links push the URL hash, Back and deep links work), useLenis (`useLenis`, `useScrollLock`).
- `vercel.json` and `public/_headers` (Netlify) carry the same security headers: CSP (`script-src 'self'`; `style-src` needs `'unsafe-inline'` because React/motion write inline `style` attributes; `img-src data:` for the CSS grain SVG; `frame-src` YouTube-nocookie + Vimeo for the showreel), nosniff, Referrer-Policy, Permissions-Policy, HSTS, X-Frame-Options, immutable caching for `/assets/*`. Keep both files in sync; if you embed anything new from another origin, extend the CSP. Verified with 0 CSP violations on the built site.

## Conventions

- Use only `import.meta.env.BASE_URL`-relative paths for `public/` assets, never a hard-coded leading `/`. The site must also work when served from a sub-path.
- Animate only transform/opacity. Everything must respect `prefers-reduced-motion` (`MotionConfig reducedMotion="user"`; Lenis, cursor, grain and marquees turn off). Marquees also pause on hover/focus and have a Pause button (WCAG 2.2.2).
- Accessibility: semantic sections, focus trap + Esc on the mobile menu and showreel modal, visible focus, labelled form fields with inline validation (error below the underline), tap targets ≥44px, external links `rel="noopener noreferrer"`. Small red text uses `text-red-soft` (brand `#d83631` is only 4.2:1 on black, so keep it for large text and graphics). axe-core: 0 violations at 1440 and 375.
- Desktop hero: the headline and CTAs must not overlap the iris disc at 1280–1920 widths, and the hero must fit 100svh on laptop screens. The headline size is `max(4.5rem, min(7.4vw, (100svh - 27rem)/3.7, 8rem))`, indents are in em, the lens sits at `right: -20vw; width: 44vw; top: 44%`, and pointer parallax is ±18px. Re-measure clearance (words + CTAs vs the r=93.5 disc, with the pointer at the far left) after any change to these. On mobile the hero focus row is a marquee. The page uses `overflow-x: clip` on html (not hidden, so sticky still works).
- Before finishing a change, run `npm run build` (includes `tsc -b`). Check visually with Playwright screenshots at 1440x900 and 375x812.

## Preview / deployment

- Private preview on claude.ai (owner-only artifact): https://claude.ai/artifact/6AJUAv16preHdbJQpa13cD. It is built with `npx vite build --base=./` and the contents of `dist/` are published as files.
- Production hosting is not set up yet. Planned: Vercel or Netlify (default `npm run build`, output `dist`).
- After choosing a domain: add canonical, `og:url` and an absolute `og:image` (ideally 1200x630) in `index.html`. Until then og/twitter/JSON-LD image paths use `%BASE_URL%logo.png` (relative; most scrapers need an absolute URL).
- The CSP's `frame-ancestors 'self'` / X-Frame-Options only apply on Vercel/Netlify; they do not affect the claude.ai preview.

## Open TODOs

- [ ] Showreel URL → `SHOWREEL_URL` in `src/data/content.ts`.
- [ ] Six work cards: real titles, links and thumbnails (`image` field). They are currently gradient placeholders linking to Instagram.
- [ ] Owner to confirm the brands list.
- [ ] Owner to confirm the "Marketing & Campaigns" service. It was added because of the Instagram category.
- [ ] Copy written by Claude (subline "We see stories before we shoot them", About text, values, section intros, the contact heading "Let's make it happen.") is placeholder. The owner may rewrite it.
- [ ] Optional Arabic version / RTL toggle (discussed, not built).
- [ ] Domain + production deploy (then canonical, `og:url`, absolute `og:image`; see above).
- [ ] Showreel label "Showreel 2026" (`showreelLabel` in `src/data/content.ts`): update the year when the reel changes.

## History

1. A plain HTML/CSS/JS version was built first. It was rejected because the user wants React. It was outside this repo and is not kept.
2. Rebuilt as React + Vite + TS with advanced motion and interaction.
3. Fixes: hero text/iris overlap, mobile keyword row wrap, absolute logo path, sandbox-safe WhatsApp opening.
4. QA audit fixes (Dec 2026): hero iris clearance + 100svh fit, horizontal overflow (320px contact/footer, Work end panel, tilted strip), honest WhatsApp hand-off with fallback link, form length limits and error placement, nav visible on keyboard focus, mobile CLS 0.18 → ~0.01 (font preload + fallback metrics), marquee pause control, tap targets, contrast tokens, hash/back/deep-link support, security headers, lazy brand fonts, WebP logo + small favicons, removed shipped TODO/claude:search tags, contact heading no longer repeats the hero.
