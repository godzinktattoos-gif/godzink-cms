/* Loose shapes of the GROQ results in ../../lib/queries.ts (run `npm run typegen` in the root for exact types). */

export type ImageValue = {
  url?: string | null
  alt?: string | null
  caption?: string | null
  width?: number | null
  height?: number | null
  lqip?: string | null
} | null

export type LinkValue = {
  label?: string | null
  linkType?: string | null
  href?: string | null
  openInNewTab?: boolean | null
  nofollow?: boolean | null
  internal?: {_type?: string; slug?: string | null; serviceType?: string | null; title?: string | null} | null
} | null

export type NavItem = {link?: LinkValue; children?: LinkValue[] | null}

export type Settings = {
  siteName?: string
  tagline?: string
  siteUrl?: string
  language?: string
  logo?: ImageValue
  logoLight?: ImageValue
  favicon?: string | null
  homePageId?: string
  phone?: string | null
  whatsappNumber?: string | null
  whatsappMessage?: string | null
  email?: string | null
  address?: {streetAddress?: string; addressLocality?: string; addressRegion?: string; state?: string; postalCode?: string} | null
  googleMapsUrl?: string | null
  openingHoursText?: string | null
  socialLinks?: {platform?: string; url?: string; handle?: string}[] | null
  mainNav?: NavItem[] | null
  footerNav?: NavItem[] | null
  headerCta?: LinkValue
  bookingLink?: LinkValue
  footerText?: string | null
  copyright?: string | null
  gtmId?: string | null
  businessDescription?: string | null
  seoDefaults?: {ogImage?: ImageValue; metaDescription?: string; titleTemplate?: string} | null
  [key: string]: unknown
}

export type Portfolio = {_id: string; title?: string; slug?: string; placement?: string; description?: string; image?: ImageValue}
export type Faq = {_id?: string; question?: string; answer?: string}
export type PostCard = {
  _id: string
  title?: string
  slug?: string
  excerpt?: string
  publishedAt?: string
  updatedAt?: string
  readingTime?: number
  mainImage?: ImageValue
  categories?: {title?: string; slug?: string}[] | null
  author?: {name?: string; slug?: string} | null
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Section = {_type: string; _key: string; [key: string]: any}
