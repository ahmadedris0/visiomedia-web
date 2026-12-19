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
- Fonts (from npm via @fontsource, no CDN): Syne 700/800 for display, Inter Variable for body, Noto Kufi Arabic for Arabic text.
- Motif: the camera aperture/iris (`src/components/ui/Aperture.tsx`), used in the preloader, hero, services feature card, about and footer.

## Stack & structure

React 19, Vite 8, TypeScript 7 (strict + `noUncheckedIndexedAccess`), Tailwind CSS v4 (`@tailwindcss/vite`, tokens in `src/index.css`), `motion` (framer-motion), `lenis` (smooth scroll), `lucide-react`, oxlint.

- `src/data/content.ts`: **all copy and contact info** (typed), plus `SHOWREEL_URL`.
- `src/lib/whatsapp.ts`: `buildInquiryText`, `whatsappUrl`, `openWhatsApp`. `openWhatsApp` clicks a temporary `<a target=_blank>` instead of calling `window.open`, so it works inside sandboxed iframes.
- `src/components/`, in page order: Preloader, Nav, Hero, KeywordStrip, Services (bento grid), Work (horizontal pinned scroll on desktop) + ShowreelModal (lazy), Brands, Process (scroll-drawn timeline), About, Contact, Footer, FloatingWhatsApp.
- `src/components/ui/`: Aperture, Cursor, Magnetic, Marquee, Reveal/MaskText, ScrollText, SectionHeader, Toast, Icons.
- `src/hooks/`: useMediaQuery, useScrollDirection, useActiveSection, useFocusTrap, useSmoothScroll (Lenis provider).

## Conventions

- Use only `import.meta.env.BASE_URL`-relative paths for `public/` assets, never a hard-coded leading `/`. The site must also work when served from a sub-path.
- Animate only transform/opacity. Everything must respect `prefers-reduced-motion` (`MotionConfig reducedMotion="user"`; Lenis, cursor, grain and marquees turn off).
- Accessibility: semantic sections, focus trap + Esc on the mobile menu and showreel modal, visible focus, labelled form fields with inline validation.
- Desktop hero: the headline and CTAs must not overlap the red iris at 1280–1920 widths (this was fixed once; keep it that way). On mobile the keyword strip is a marquee.
- Before finishing a change, run `npm run build` (includes `tsc -b`). Check visually with Playwright screenshots at 1440x900 and 375x812.

## Preview / deployment

- Private preview on claude.ai (owner-only artifact): https://claude.ai/artifact/6AJUAv16preHdbJQpa13cD. It is built with `npx vite build --base=./` and the contents of `dist/` are published as files.
- Production hosting is not set up yet. Planned: Vercel or Netlify (default `npm run build`, output `dist`).
- After choosing a domain: add canonical, `og:url` and an absolute `og:image` (ideally 1200x630) in `index.html`.

## Open TODOs

- [ ] Showreel URL → `SHOWREEL_URL` in `src/data/content.ts`.
- [ ] Six work cards: real titles, links and thumbnails (`image` field). They are currently gradient placeholders linking to Instagram.
- [ ] Owner to confirm the brands list.
- [ ] Owner to confirm the "Marketing & Campaigns" service. It was added because of the Instagram category.
- [ ] Copy written by Claude (subline "We see stories before we shoot them", About text, values, section intros) is placeholder. The owner may rewrite it.
- [ ] Optional Arabic version / RTL toggle (discussed, not built).
- [ ] Domain + production deploy.

## History

1. A plain HTML/CSS/JS version was built first. It was rejected because the user wants React. It was outside this repo and is not kept.
2. Rebuilt as React + Vite + TS with advanced motion and interaction.
3. Fixes: hero text/iris overlap, mobile keyword row wrap, absolute logo path, sandbox-safe WhatsApp opening.
