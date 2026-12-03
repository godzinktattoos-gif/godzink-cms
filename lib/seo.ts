/**
 * Resolve <head> metadata for any document with sensible fallbacks:
 *   document SEO override → document fields → Site settings defaults.
 * Returns a plain object that maps 1:1 onto Next.js `Metadata`, Astro <head>, etc.
 */
import {absoluteUrl, pathFor} from './paths'
import type {DocLike, SettingsLike} from './structured-data'

type SeoSettings = SettingsLike & {
  allowIndexing?: boolean | null
  googleSiteVerification?: string | null
  bingSiteVerification?: string | null
  seoDefaults?: {
    titleTemplate?: string | null
    homeTitle?: string | null
    metaDescription?: string | null
    ogImage?: {url?: string | null; alt?: string | null; width?: number | null; height?: number | null} | null
    twitterHandle?: string | null
  } | null
}

type SeoDoc = DocLike & {
  seo?: {
    metaTitle?: string | null
    metaDescription?: string | null
    canonicalUrl?: string | null
    noIndex?: boolean | null
    noFollow?: boolean | null
    ogTitle?: string | null
    ogDescription?: string | null
    ogImage?: {url?: string | null; alt?: string | null; width?: number | null; height?: number | null} | null
  } | null
}

export type ResolvedMeta = {
  title: string
  description?: string
  canonical: string
  robots: string
  openGraph: {
    type: 'website' | 'article' | 'profile'
    url: string
    siteName?: string
    title: string
    description?: string
    locale: string
    images: {url: string; width?: number; height?: number; alt?: string}[]
    publishedTime?: string
    modifiedTime?: string
    authors?: string[]
    section?: string
    tags?: string[]
  }
  twitter: {card: 'summary_large_image'; site?: string; title: string; description?: string; images: string[]}
  verification: {google?: string; bing?: string}
}

const ogImg = (img?: {url?: string | null; alt?: string | null; width?: number | null; height?: number | null} | null) =>
  img?.url ? {url: `${img.url}?w=1200&h=630&fit=crop&auto=format`, width: 1200, height: 630, alt: img.alt || undefined} : undefined

export function resolveMeta(settings: SeoSettings, doc: SeoDoc): ResolvedMeta {
  const siteUrl = settings.siteUrl || ''
  const d = settings.seoDefaults || {}
  const path = pathFor({_type: doc._type, slug: doc.slug, serviceType: doc.serviceType, isHome: doc.isHome})
  const isHome = path === '/'

  const base = doc.seo?.metaTitle || doc.title || doc.name || settings.siteName || ''
  const template = d.titleTemplate || `%s - ${settings.siteName}`
  const title = isHome ? doc.seo?.metaTitle || d.homeTitle || `${settings.siteName} - ${settings.tagline}` : template.replace('%s', base)

  const description = doc.seo?.metaDescription || doc.excerpt || doc.shortDescription || doc.description || d.metaDescription || undefined
  const canonical = doc.seo?.canonicalUrl ? absoluteUrl(siteUrl, doc.seo.canonicalUrl.replace(/^https?:\/\/[^/]+/, '')) : absoluteUrl(siteUrl, path)

  const index = settings.allowIndexing !== false && !doc.seo?.noIndex
  const robots = [index ? 'index' : 'noindex', doc.seo?.noFollow ? 'nofollow' : 'follow', 'max-image-preview:large', 'max-snippet:-1', 'max-video-preview:-1'].join(', ')

  const image = ogImg(doc.seo?.ogImage) || ogImg(doc.mainImage) || ogImg(doc.image) || ogImg(d.ogImage)
  const ogTitle = doc.seo?.ogTitle || (isHome ? title : base)
  const ogDescription = doc.seo?.ogDescription || description

  return {
    title,
    description,
    canonical,
    robots,
    openGraph: {
      type: doc._type === 'post' ? 'article' : doc._type === 'person' ? 'profile' : 'website',
      url: canonical,
      siteName: settings.siteName || undefined,
      title: ogTitle,
      description: ogDescription,
      locale: (settings.language || 'en-IN').replace('-', '_'),
      images: image ? [image] : [],
      ...(doc._type === 'post'
        ? {
            publishedTime: doc.publishedAt || undefined,
            modifiedTime: doc.updatedAt || doc._updatedAt || undefined,
            authors: doc.author?.name ? [doc.author.name] : undefined,
            section: doc.categories?.[0]?.title || undefined,
            tags: doc.tags || undefined,
          }
        : {}),
    },
    twitter: {card: 'summary_large_image', site: d.twitterHandle || undefined, title: ogTitle, description: ogDescription, images: image ? [image.url] : []},
    verification: {google: settings.googleSiteVerification || undefined, bing: settings.bingSiteVerification || undefined},
  }
}
