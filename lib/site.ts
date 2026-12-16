import type { LucideIcon } from 'lucide-react'
import { BookHeart, Clapperboard, Feather, Megaphone, Rocket, Smartphone, Store } from 'lucide-react'

export const CONTACT_EMAIL = 'hello@lindabookgrowth.bond'

/**
 * Social links are intentionally empty until the business supplies real URLs.
 * Set a URL string here and every placeholder on the site becomes a live link.
 */
export const SOCIAL_LINKS: { whatsapp: string | null; facebook: string | null } = {
  whatsapp: null,
  facebook: null,
}

export const DISCOVERY_CHAT_HREF = '/contact#enquiry'

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Our Services' },
  { href: '/our-work', label: 'Our Work' },
  { href: '/contact', label: 'Contact' },
] as const

export type Service = {
  slug: string
  title: string
  short: string
  description: string
  includes: string[]
  icon: LucideIcon
  image: string
  imageAlt: string
  note?: string
}

export const SERVICES: Service[] = [
  {
    slug: 'book-launch-campaigns',
    title: 'Book Launch Campaigns',
    short: 'An organised, audience-led introduction to the market for your book.',
    description:
      'Give your book a thoughtful and organised introduction to the market with a launch strategy designed around its audience, genre, and goals.',
    includes: [
      'Book launch strategy',
      'Campaign planning',
      'Preorder promotional planning',
      'Advance Reader Copy (ARC) coordination',
      'Launch team development',
      'Launch-day promotional activities',
      'Post-launch visibility planning',
    ],
    icon: Rocket,
    image: '/images/sample-launch.png',
    imageAlt: 'Book launch visual concept with a hardback book and soft studio light',
  },
  {
    slug: 'amazon-book-marketing',
    title: 'Amazon Book Marketing & Optimization',
    short: 'Listing improvements and marketplace marketing that help your book present itself well.',
    description:
      'Help your book present itself effectively on Amazon through thoughtful listing improvements and marketplace marketing.',
    includes: [
      'Amazon book listing audits',
      'Book title and subtitle guidance',
      'Book description optimization',
      'Keyword and metadata research',
      'Category selection guidance',
      'A+ Content planning',
      'Amazon Author Central support',
      'Amazon Ads management',
      'Marketplace listing optimization',
    ],
    icon: Store,
    image: '/images/sample-cover-mockup.png',
    imageAlt: 'Elegant hardback book cover mockup on a styled surface',
  },
  {
    slug: 'book-advertising',
    title: 'Book Advertising & Paid Promotion',
    short: 'Carefully planned ad campaigns built around your book and its readers.',
    description:
      'Reach potential readers through carefully planned advertising campaigns designed around your book and its target audience.',
    includes: [
      'Amazon advertising',
      'Facebook and Instagram advertising',
      'BookBub advertising',
      'Google advertising',
      'TikTok advertising',
      'Advertising creative development',
      'Ad copywriting',
      'Campaign monitoring and optimization',
      'Performance reporting',
    ],
    icon: Megaphone,
    image: '/images/sample-ad.png',
    imageAlt: 'Book advertising concept layout featuring a book on a burgundy backdrop',
    note: 'Advertising outcomes vary by book and market. We never promise guaranteed sales, rankings, downloads, or readership growth.',
  },
  {
    slug: 'social-media-book-promotion',
    title: 'Social Media Book Promotion',
    short: 'Engaging content and campaigns that build awareness and reader interest.',
    description:
      'Build awareness and reader interest through engaging social media content and campaigns that give your book a stronger digital presence.',
    includes: [
      'BookTok promotional content',
      'Instagram Reels',
      'Short-form promotional videos',
      'Book graphics and quote cards',
      'Social media campaign planning',
      'Creator outreach',
      'Reader engagement strategies',
    ],
    icon: Smartphone,
    image: '/images/sample-social.png',
    imageAlt: 'Social media book promotion concept with a book styled for a post',
  },
  {
    slug: 'reviews-reader-outreach',
    title: 'Reviews & Reader Outreach',
    short: 'Thoughtful outreach that helps your book reach relevant, genuine readers.',
    description:
      'Help your book reach relevant readers and encourage genuine engagement through thoughtful reader outreach.',
    includes: [
      'ARC distribution coordination',
      'Voluntary, honest review outreach',
      'Editorial review submission guidance',
      'Book club outreach',
      'Goodreads and StoryGraph engagement',
      'Reader feedback initiatives',
    ],
    icon: BookHeart,
    image: '/images/reading-nook.png',
    imageAlt: 'A cosy reading nook with a book, blanket and warm light',
    note: 'All reviews are voluntary and honest. We never purchase, incentivise, or guarantee positive reviews.',
  },
  {
    slug: 'author-branding',
    title: 'Author Branding & Platform Development',
    short: 'A consistent author identity and a foundation for lasting reader relationships.',
    description:
      'Build a consistent author identity and create a stronger foundation for long-term reader relationships.',
    includes: [
      'Author website strategy and copy',
      'Book landing pages and sales pages',
      'Author biography development',
      'Reader magnet planning',
      'Email marketing strategy',
      'Author platform development',
    ],
    icon: Feather,
    image: '/images/writing-desk.png',
    imageAlt: "An author's writing desk with notebook, pen and stacked books",
  },
  {
    slug: 'cinematic-book-trailers',
    title: 'Cinematic Book Trailers',
    short: "Cinematic storytelling that brings your book's atmosphere and themes to life.",
    description:
      'Bring the atmosphere, themes, and imagination of your book to life through cinematic promotional storytelling.',
    includes: [
      'Creative trailer concepts',
      'Visual storytelling',
      'Promotional video development',
      'Book cover and title integration',
      'Social media trailer versions',
      'Book launch video concepts',
    ],
    icon: Clapperboard,
    image: '/images/cinematic-trailer.png',
    imageAlt: 'Antique books beside a film clapperboard on a moody, cinematic set',
  },
]

export const SERVICE_TITLES = SERVICES.map((s) => s.title)

export type PortfolioItem = {
  title: string
  category: string
  image: string
  alt: string
  shape: 'tall' | 'square' | 'wide'
}

export const PORTFOLIO_CATEGORIES = [
  'Book Promotion Graphics',
  'Social Media Creatives',
  'Book Advertising Concepts',
  'Book Launch Visuals',
  'Cinematic Book Trailer Concepts',
] as const

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    title: 'Hardback Cover Mockup',
    category: 'Book Promotion Graphics',
    image: '/images/sample-cover-mockup.png',
    alt: 'Sample design: hardback book cover mockup',
    shape: 'tall',
  },
  {
    title: 'Feed Post Creative',
    category: 'Social Media Creatives',
    image: '/images/sample-social.png',
    alt: 'Sample design: social media post featuring a styled book',
    shape: 'square',
  },
  {
    title: 'Reader Ad Layout',
    category: 'Book Advertising Concepts',
    image: '/images/sample-ad.png',
    alt: 'Sample design: book advertising concept layout',
    shape: 'square',
  },
  {
    title: 'Quote Card Series',
    category: 'Social Media Creatives',
    image: '/images/sample-quote.png',
    alt: 'Sample design: literary quote card graphic',
    shape: 'tall',
  },
  {
    title: 'Launch Day Visual',
    category: 'Book Launch Visuals',
    image: '/images/sample-launch.png',
    alt: 'Sample design: book launch announcement visual',
    shape: 'wide',
  },
  {
    title: 'Atmospheric Trailer Frame',
    category: 'Cinematic Book Trailer Concepts',
    image: '/images/sample-trailer-forest.png',
    alt: 'Concept placeholder: misty forest frame for a book trailer',
    shape: 'wide',
  },
  {
    title: 'Letters & Memory Still',
    category: 'Cinematic Book Trailer Concepts',
    image: '/images/sample-trailer-letters.png',
    alt: 'Concept placeholder: old letters and a book in cinematic light',
    shape: 'square',
  },
]
