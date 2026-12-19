/**
 * All site copy and contact details live here.
 * Edit this file to change text, services, work items, brands or contact info.
 */
import type { LucideIcon } from 'lucide-react'
import {
  Camera,
  Clapperboard,
  Megaphone,
  Music2,
  PartyPopper,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
} from 'lucide-react'

/* ------------------------------------------------------------------ */
/* Contact (WhatsApp only, there is intentionally no email anywhere)   */
/* ------------------------------------------------------------------ */
export const contact = {
  /** International number without "+" or spaces, used for wa.me links. */
  whatsappNumber: '96171717915',
  phoneDisplay: '+961 71 717 915',
  instagramUrl: 'https://www.instagram.com/visiomedia/',
  instagramHandle: '@visiomedia',
  location: 'Antelias, Lebanon',
} as const

/**
 * Showreel video. Leave empty to show the "coming soon" state.
 * Accepts a direct video file (.mp4/.webm) or an embed URL, e.g.
 * "https://www.youtube-nocookie.com/embed/VIDEO_ID?autoplay=1" or
 * "https://player.vimeo.com/video/VIDEO_ID?autoplay=1".
 */
// TODO: paste the showreel URL here once it is published.
export const SHOWREEL_URL = ''

/** Small label on the showreel card. */
export const showreelLabel = 'Showreel 2026'

export const site = {
  name: 'VisioMedia Production',
  shortName: 'VisioMedia',
  tagline: 'Your Zero to Hero Journey Starts Now.',
  descriptor: 'Production & Marketing Agency',
} as const

export interface NavItem {
  id: SectionId
  label: string
}

export type SectionId = 'services' | 'work' | 'process' | 'about' | 'contact'

export const navItems: readonly NavItem[] = [
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

/* ------------------------------------------------------------------ */
/* Section headings                                                    */
/* ------------------------------------------------------------------ */
export interface SectionCopy {
  index: string
  label: string
  title: string
  intro?: string
}

export const sections = {
  services: {
    index: '01',
    label: 'Services',
    title: 'Everything it takes to put your brand on screen.',
    intro: 'From a single reel to a full campaign: concept, shoot, post and marketing, in Arabic and English, under one roof.',
  },
  work: {
    index: '02',
    label: 'Work',
    title: 'Selected work.',
    intro: 'A glimpse of what we make. Scroll through, then see more on our Instagram.',
  },
  process: {
    index: '03',
    label: 'Process',
    title: 'From idea to final frame.',
    intro: 'A clear, collaborative path from the first conversation to the files on your screen.',
  },
  about: { index: '04', label: 'About', title: 'A production house built around the eye.' },
  contact: { index: '05', label: 'Contact', title: "Let's make it happen." },
} satisfies Record<SectionId, SectionCopy>

export const brandsHeading = "Brands we've worked with"

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */
export const hero = {
  /** Rendered as two groups; the separator is hidden when they wrap onto two lines (mobile). */
  eyebrow: [site.descriptor, contact.location],
  /** Each entry renders on its own line; `accent` words are set in red italic. */
  titleLines: [
    [{ text: 'Your' }, { text: 'Zero' }],
    [{ text: 'to' }, { text: 'Hero', accent: true }],
    [{ text: 'journey' }],
    [{ text: 'starts' }, { text: 'now.', accent: true }],
  ] as ReadonlyArray<ReadonlyArray<{ text: string; accent?: boolean }>>,
  sub: 'We see stories before we shoot them. VisioMedia Production creates cinematic beauty and product commercials, brand campaigns, Arabic-language series and social content, from the first idea to the final frame.',
  focus: ['Beauty', 'Jewelry', 'Product', 'Series', 'Reels'],
} as const

export const keywords: readonly string[] = [
  'Beauty Commercials',
  'Brand Films',
  'Music Videos',
  'Jewelry',
  'Arabic Series',
  'Social Reels',
  'Photography',
  'Color Grading',
  'Campaigns',
]

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */
export interface Service {
  title: string
  description: string
  icon: LucideIcon
  /** Bento layout hint for large screens. */
  size: 'feature' | 'wide' | 'regular'
  tags?: readonly string[]
}

export const services: readonly Service[] = [
  {
    title: 'Beauty & Product Commercials',
    description:
      'Macro detail, glossy light and slow-motion texture for cosmetics, makeup, jewelry and products that need to look irresistible.',
    icon: Sparkles,
    size: 'feature',
    tags: ['Mascara', 'Brows', 'Makeup', 'Jewelry', 'Product spots'],
  },
  {
    title: 'Brand Films',
    description:
      'Concept-led spots, campaigns and Arabic or English series that make people feel something, and remember who made them feel it.',
    icon: Clapperboard,
    size: 'regular',
  },
  {
    title: 'Music Videos',
    description:
      'Bold visual worlds built around the track, from performance pieces to narrative and experimental concepts.',
    icon: Music2,
    size: 'regular',
  },
  {
    title: 'Event Coverage',
    description:
      'Launches, conferences, weddings and live shows, captured discreetly with multi-camera setups and fast turnarounds.',
    icon: PartyPopper,
    size: 'regular',
  },
  {
    title: 'Social Content & Reels',
    description: 'Vertical-first content shot and cut for the feed: short, sharp and made to stop the scroll.',
    icon: Smartphone,
    size: 'regular',
  },
  {
    title: 'Photography',
    description:
      'Campaign, product, jewelry and portrait photography with the same cinematic lighting and grading as our films.',
    icon: Camera,
    size: 'regular',
  },
  {
    title: 'Post-Production',
    description:
      'Editing, color grading, sound design, motion graphics and Arabic/English subtitling, in-house from rough cut to master.',
    icon: SlidersHorizontal,
    size: 'wide',
  },
  {
    title: 'Marketing & Campaigns',
    description:
      'Content plans and campaign rollouts that turn great footage into a brand people follow, from zero to hero.',
    icon: Megaphone,
    size: 'regular',
  },
]

/* ------------------------------------------------------------------ */
/* Work                                                                */
/* ------------------------------------------------------------------ */
export interface WorkItem {
  category: string
  /** TODO: replace with the real project title. */
  title: string
  /** TODO: point at the real project (Instagram post/reel). */
  href: string
  /** Placeholder gradient; TODO: swap for a real thumbnail via `image`. */
  palette: readonly [string, string, string]
  image?: string
  orientation: 'landscape' | 'portrait'
}

// TODO: replace placeholders (titles, links, gradients) with real projects and thumbnails.
export const work: readonly WorkItem[] = [
  {
    category: 'Beauty Commercial',
    title: 'Mascara spot',
    href: contact.instagramUrl,
    palette: ['#3b0a0a', '#d83631', '#120303'],
    orientation: 'landscape',
  },
  {
    category: 'Jewelry',
    title: 'Jewelry film',
    href: contact.instagramUrl,
    palette: ['#1d1a14', '#b89b62', '#070605'],
    orientation: 'portrait',
  },
  {
    category: 'Arabic Series',
    title: 'Arabic-language series',
    href: contact.instagramUrl,
    palette: ['#0c1420', '#3d5a80', '#04070b'],
    orientation: 'landscape',
  },
  {
    category: 'Product Commercial',
    title: 'Product spot',
    href: contact.instagramUrl,
    palette: ['#18121e', '#8a5cf6', '#06040a'],
    orientation: 'portrait',
  },
  {
    category: 'Brows & Makeup',
    title: 'Brow & makeup campaign',
    href: contact.instagramUrl,
    palette: ['#2a1210', '#e08a6a', '#0b0504'],
    orientation: 'landscape',
  },
  {
    category: 'Social / Reels',
    title: 'Social reels',
    href: contact.instagramUrl,
    palette: ['#0f1a14', '#3fae7a', '#040806'],
    orientation: 'portrait',
  },
]

/* ------------------------------------------------------------------ */
/* Brands                                                              */
/* ------------------------------------------------------------------ */
export interface Brand {
  name: string
  /** Optional second word set lighter. */
  sub?: string
  style: 'caps' | 'serif' | 'script' | 'spaced' | 'arabic'
  lang?: 'ar'
}

// TODO (owner must confirm): client list taken from Instagram highlights. Confirm each
// brand is OK to list publicly before going live. Text wordmarks only, no logos.
export const brands: readonly Brand[] = [
  { name: 'Hisense', style: 'caps' },
  { name: 'Ruban Rouge', style: 'serif' },
  { name: 'Nawal', sub: 'Beirut', style: 'spaced' },
  { name: 'Edeeva', sub: 'Jewelry', style: 'script' },
  { name: 'رحلة حنظلة', style: 'arabic', lang: 'ar' },
]

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */
export interface Step {
  title: string
  description: string
}

export const processSteps: readonly Step[] = [
  { title: 'Concept', description: 'We listen, dig into your goals and audience, and shape the idea, treatment and moodboard.' },
  {
    title: 'Pre-production',
    description: 'Script, storyboard, locations, casting, crew and schedule, so the shoot day runs smoothly.',
  },
  { title: 'Shoot', description: 'Cinema cameras, lighting and sound in the hands of a crew that knows how to work on set.' },
  { title: 'Post', description: 'Edit, color, sound and graphics, with clear review rounds so you stay in the loop.' },
  {
    title: 'Delivery',
    description: 'Masters and cut-downs in every format you need, ready for screens, socials and broadcast.',
  },
]

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */
export const about = {
  title: 'A production house built around the eye.',
  body: "VisioMedia Production is a production and marketing agency based in Antelias, Lebanon. We make cinematic commercials for beauty, cosmetics and jewelry brands, campaigns and series in Arabic and English, and the social content that keeps brands growing. Whether it's a single reel or a full campaign, every project gets the same cinematic care.",
  values: [
    { title: 'Story first', description: 'Every shot serves the message. We plan the narrative before we pick up a camera.' },
    { title: 'Cinematic craft', description: 'Considered lighting, composition, grading and sound, at every scale and budget.' },
    {
      title: 'Bilingual, end to end',
      description: 'Concept, shoot, post and marketing under one roof, for Arabic and English audiences alike.',
    },
  ],
  facts: ['Antelias, Lebanon', 'Arabic & English', 'Concept → Delivery', 'In-house post-production'],
} as const

/* ------------------------------------------------------------------ */
/* Contact section                                                     */
/* ------------------------------------------------------------------ */
export const contactSection = {
  // Placeholder copy written by Claude; the owner may rewrite it.
  title: "Let's make it happen.",
  body: 'Tell us about your project, timeline and budget. The form opens WhatsApp with your message ready to send.',
  projectTypes: [
    'Beauty / Product Commercial',
    'Brand Film',
    'Music Video',
    'Event Coverage',
    'Social Content & Reels',
    'Photography',
    'Post-Production',
    'Marketing / Campaign',
    'Other',
  ],
} as const
