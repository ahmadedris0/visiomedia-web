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

- **Contact is WhatsApp only. No email anywhere**, no `mailto:` and no email placeholders. The contact form builds a message and opens `wa.me/96171717915?text=…` (`src/lib/whatsapp.ts`). WhatsApp CTAs (user decision, Dec 2026: "too much talk with WhatsApp buttons") are limited to: the floating button (hidden while the Contact section is in view), the contact form submit, and one quiet link in the footer contact column. The hero, nav and mobile menu use "Start a project" → `#contact` instead; no WhatsApp buttons there. Keep WhatsApp wording out of eyebrows, subtitles and helper text. The "Open WhatsApp" link and "Copy message" button appear only in the form's unconfirmed state.
- **Do not invent** statistics, testimonials, awards or client quotes. Do not show follower or post counts.
- Stack must be **React + Vite + TypeScript** with an advanced, premium UI/UX. The user rejected the first plain-HTML version.
- Beauty & Product Commercials is the first and featured service.

## Brand

- Logo: the "VISI◉MEDIA / PRODUCTION" wordmark, where the O is a camera aperture with a red eye. Shipped: `public/logo.png` (share image). Masters, not deployed: `design/logo-alpha.png` (transparent wordmark) and `design/mark.png` (aperture icon); the nav logo and favicons were exported from them.
- Colours: black/near-black, white, accent red `#d83631` (sampled from the logo's eye).
- Fonts (from npm via @fontsource, no CDN): **Inter Tight Variable** for display (user decision, Dec 2026: Syne was rejected as unclear; `.display` = 700, -0.035em, line-height 0.95; h3s 600 with -0.025 to -0.035em; uppercase display text adds `.display-caps`, -0.015em; accent words are red upright, no italic, so no italic font file is loaded), Inter Variable for body, Noto Kufi Arabic (Arabic subset only) for Arabic text, Cormorant Garamond italic 300/400 (latin) as `--font-serif`, kept only for the two serif brand wordmarks in the Brands strip (it imitates each brand's own lettering). Inter Tight latin and Inter latin are preloaded by a small plugin in `vite.config.ts` (hashed names, respects `base`). `Inter Tight Fallback` (in `src/index.css`) is local Arial Bold for weights 600–900 (`size-adjust: 96.5%`, measured width ratio 0.964) and Arial for 100–599 (98.4%), with ascent/descent = Inter Tight's 0.969/0.242 em divided by the size-adjust; measured CLS with the font delayed 1.5s: 0.0002, and no clipping with the font blocked. The two Brands-only fonts load on demand near the strip (`src/lib/brandFonts.ts`).
- Logo files: the nav uses `public/logo-nav.webp` (348px) with `logo-nav.png` fallback via `<picture>`; favicons are `favicon-32.png`, `favicon-48.png`, `apple-touch-icon.png`, linked as `%BASE_URL%…` in `index.html`. Source masters live in `design/` (outside `public/`, so they are not deployed).
- Motif: the camera aperture/iris (`src/components/ui/Aperture.tsx`), used in the preloader, hero, services feature card, about and footer.

## Stack & structure

React 19, Vite 8, TypeScript 7 (strict + `noUncheckedIndexedAccess`), Tailwind CSS v4 (`@tailwindcss/vite`, tokens in `src/index.css`), `motion` (framer-motion), `lenis` (smooth scroll), `lucide-react`, oxlint.

- `src/data/content.ts`: **all copy and contact info** (typed), plus `SHOWREEL_URL`.
- `src/lib/clipboard.ts`: `copyText` (Clipboard API, then hidden textarea + `execCommand('copy')` fallback; works in sandboxed frames without `allow-popups`). `src/lib/whatsapp.ts`: `buildInquiryText`, `whatsappUrl`, `openWhatsApp`. `openWhatsApp` makes exactly ONE `window.open` call per submit and returns `'opened'` only for a real, still-open window (`typeof win.focus === 'function' && !win.closed`); null, a non-window value or a throw return `'unconfirmed'`. It never auto-clicks a fallback link (that could open a second tab when `window.open` opened one but returned null). On `'unconfirmed'` the form keeps the message, shows the toast "If WhatsApp didn't open, use the buttons below. Your message is kept.", a visible "Open WhatsApp" `<a target=_blank>` and a "Copy message" button (toast: "Message copied, paste it in WhatsApp to +961 71 717 915") (a real tap works in sandboxed frames with `allow-popups`; a frame without `allow-popups` blocks every new tab, link taps included). The link and the copy button always carry the current fields and disappear once they become invalid, until the next send. Decision: 0 or 1 tab per user action. Name max 100 chars, message max 1500 (counter + validation).
- `src/components/`, in page order: Preloader, Nav, Hero, KeywordStrip, Services (bento grid), Work (native horizontal carousel at all sizes: CSS scroll-snap, `.work-track`/`.work-slide` in `index.css`; ~3 cards + peek on desktop, 2 + peek on tablets, ~1.15 on phones; slide width capped by `100svh` so the section is about one screen tall; prev/next buttons with `aria-disabled` at the ends, a progress line and an `01 / 06` step count; arrow keys/Home/End move focus card to card and a focused card is scrolled fully into view; `data-lenis-prevent-horizontal` lets trackpad/horizontal wheel scroll natively, shift+wheel is turned into horizontal scroll, the vertical wheel always scrolls the page; showreel card first, "More on Instagram" card last) + ShowreelModal (lazy), Brands, Process (scroll-drawn timeline), About, Contact, Footer, FloatingWhatsApp.
- `src/components/ui/`: Aperture, Cursor, Magnetic, Marquee, Reveal/MaskText, ScrollText, SectionHeader, Toast, Icons.
- `src/hooks/`: useMediaQuery, useScrollDirection, useActiveSection, useFocusTrap, useSmoothScroll (Lenis provider; in-page links push the URL hash, Back and deep links work; deep links are re-aligned after render and after `document.fonts.ready` in both motion modes, because the browser jumps before React has drawn the target), useLenis (`useLenis`, `useScrollLock`).
- `vercel.json` and `public/_headers` (Netlify) carry the same security headers: CSP (`script-src 'self'`; `style-src` needs `'unsafe-inline'` because React/motion write inline `style` attributes; `img-src data:` for the CSS grain SVG; `frame-src` YouTube-nocookie + Vimeo for the showreel), nosniff, Referrer-Policy, Permissions-Policy, HSTS, X-Frame-Options, immutable caching for `/assets/*`. Keep both files in sync; if you embed anything new from another origin, extend the CSP. Verified with 0 CSP violations on the built site.

## Conventions

- Use only `import.meta.env.BASE_URL`-relative paths for `public/` assets, never a hard-coded leading `/`. The site must also work when served from a sub-path.
- Animate only transform/opacity. Everything must respect `prefers-reduced-motion` (`MotionConfig reducedMotion="user"`; Lenis, cursor and grain turn off). Under reduced motion `Marquee` renders one static copy that wraps (centred by default, `staticClassName` to tune), with no duplicate and no button, so every item is visible at 320–1440. With motion, marquees pause on hover/focus of the items (not of their own button, so Play works while it has focus) and have a Pause button in its own space at the row end (WCAG 2.2.2). The mobile menu (user decision, Dec 2026: the old giant display words looked unprofessional) is a plain list: Inter 22px medium, hairline dividers, 59px rows, small muted mono index numbers, a red dot on the active item, location + Instagram in a small row at the bottom, no glow; items fade/slide 10px in; exit animations stay ≤300ms.
- Accessibility: semantic sections, focus trap + Esc on the mobile menu and showreel modal, visible focus, labelled form fields with inline validation (error below the underline), tap targets ≥44px, external links `rel="noopener noreferrer"`. Small red text uses `text-red-soft` (brand `#d83631` is only 4.2:1 on black, so keep it for large text and graphics). axe-core: 0 violations at 1440 and 375.
- Desktop hero: one primary CTA ("Start a project"). The headline and CTA must not overlap the iris disc at 1024–2560 widths (≥20px), and the hero must fit 100svh on laptop screens. The headline size is `max(4.5rem, min(8.6vw, (100svh - 27rem)/3.8, 8.5rem))` (mobile `min(15.5vw, 4rem)`, sm `clamp(3.1rem, 10vw, 7rem)`); every word mask has `px/-mx 0.06em` and `pb/-mb 0.18em` room (0 clipped pixels vs overflow-visible, web font and fallback), indents are in em, the lens sits at `right: max(-20vw, -384px); width: 44vw (max 860px); top: 44%` (the clamp only changes widths above 1920, so the iris stays readable at 2560), and pointer parallax is ±12px x / ±10px y / ±4° and only at ≥1280px (off below xl, where the lens is close to the CTAs). Re-measure clearance (words + CTAs vs the r=93.5 disc, pointer at rest and at TL/L/BL/B/TR) at 1024x768 through 2560x1440 after any change to these; Dec 2026 with Inter Tight: worst 123px at 1024x768 (the CTA is nearest), 251px at 1280x720, 377px at 1440x900, 497px at 1920x1080; the hero fits 100svh at all eight sizes. On mobile the hero focus row is a marquee. The page uses `overflow-x: clip` on html (not hidden, so sticky still works).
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
- [ ] Mouse drag on the Work carousel (optional; arrows, keyboard, touch, trackpad and shift+wheel work).
- [ ] Domain + production deploy (then canonical, `og:url`, absolute `og:image`; see above).

## History

1. A plain HTML/CSS/JS version was built first. It was rejected because the user wants React. It was outside this repo and is not kept.
2. Rebuilt as React + Vite + TS with advanced motion and interaction.
3. Fixes: hero text/iris overlap, mobile keyword row wrap, absolute logo path, sandbox-safe WhatsApp opening.
4. QA audit fixes (Dec 2026): hero iris clearance + 100svh fit, horizontal overflow (320px contact/footer, Work end panel, tilted strip), honest WhatsApp hand-off with fallback link, form length limits and error placement, nav visible on keyboard focus, mobile CLS 0.18 → ~0.01 (font preload + fallback metrics), marquee pause control, tap targets, contrast tokens, hash/back/deep-link support, security headers, lazy brand fonts, WebP logo + small favicons, removed shipped TODO/claude:search tags, contact heading no longer repeats the hero.
5. Second QA pass fixes (Dec 2026): deep links under reduced motion, readable/unclipped Syne fallback, static wrapping marquees under reduced motion, one-tab WhatsApp hand-off (no auto link click, real-window check, link hidden when fields are invalid), Play works while the button has focus, Brands pause button gets its own space, faster mobile-menu exit, design masters moved out of `public/`, `%BASE_URL%` favicons, iris clamp for 2560 and no parallax below 1280, showreel label without a year.
6. User design changes + third QA pass (Dec 2026): display font Syne → Inter Tight (measured fallback metrics, CLS ≈ 0); WhatsApp CTAs cut from 8 to 3 (floating button that hides over Contact, form submit, one footer link; hero/nav use "Start a project"); refined mobile menu; Work became a horizontal scroll-snap carousel at all sizes (page height at 1440 12,240 → 8,045px), pinned-scroll code removed; "Copy message" fallback; h2 word masks wrap with normal spaces (320px), hero masks no longer shave glyphs, Brands wordmarks read "Nawal Beirut".
