/**
 * Structured content for the Aphorms landing page.
 * Plain, intermediate-friendly copy aligned with PRODUCT.md.
 */

export type Tenet = {
  numeral: string
  eyebrow: string
  title: string
  body: string
}

export const TENETS: Tenet[] = [
  {
    numeral: 'I',
    eyebrow: 'No Noise',
    title: 'Authenticity',
    body: 'No follower counts, engagement traps, or trending feeds—just your honest thoughts.',
  },
  {
    numeral: 'II',
    eyebrow: 'Clear Type',
    title: 'Elegance',
    body: 'Generous margins and calm proportions give every sentence room to breathe.',
  },
  {
    numeral: 'III',
    eyebrow: 'Built to Last',
    title: 'Timelessness',
    body: 'Quiet, book-inspired design that stays steady instead of chasing fleeting trends.',
  },
  {
    numeral: 'IV',
    eyebrow: 'Private First',
    title: 'Freedom',
    body: 'Every note starts private. You decide what stays yours and what you ever share.',
  },
]

export const PEACE_TENET = {
  numeral: 'V',
  eyebrow: 'Calm Focus',
  title: 'Peace',
  body: 'A quiet haven away from noisy feeds, built for unhurried thinking and reflection.',
}

export type Pillar = {
  chamber: string
  title: string
  body: string
}

/* A fixed 4-tuple, not an array: Pillars.tsx destructures exactly four entries. */
export const PILLARS: readonly [Pillar, Pillar, Pillar, Pillar] = [
  {
    chamber: '01 • Capture',
    title: 'Private Notes',
    body: 'Jot down passing thoughts or aphorisms without friction in a calm, clean layout.',
  },
  {
    chamber: '02 • Organize',
    title: 'Personal Shelves',
    body: 'Group your writing into your own topics—from personal notes to favorite ideas.',
  },
  {
    chamber: '03 • Reflect',
    title: 'Distraction-Free Writing & AI',
    body: 'Write without clutter, and talk through ideas with an intellectual AI companion.',
  },
  {
    chamber: '04 • Share',
    title: 'Quiet Sharing',
    body: 'Share finished thoughts with real people when you want—no spam or comment wars.',
  },
]

export type AnatomyFeature = {
  index: string
  title: string
  body: string
}

export const ANATOMY_FEATURES: AnatomyFeature[] = [
  {
    index: '1',
    title: 'Easy on the Eyes',
    body: 'Warm parchment tones reduce glare during late-night reading and writing.',
  },
  {
    index: '2',
    title: 'Private by Default',
    body: 'Nothing goes public unless you choose to share it—no hidden feeds or metrics.',
  },
  {
    index: '3',
    title: 'Revisit & Refine',
    body: 'Thoughts mature over time. Add dated notes and revisions as your ideas grow.',
  },
]
