/**
 * Single source of truth for public URL paths, shared by the Studio (SEO preview,
 * "open on site") and the website (links, sitemap, canonical URLs, JSON-LD).
 *
 * Trailing slashes match the old WordPress permalinks (/about-us/, /contact/ …)
 * so existing Google rankings and backlinks keep working after the migration.
 */
export type PathInput = {
  _type?: string
  slug?: string | {current?: string} | null
  serviceType?: string | null
  isHome?: boolean | null
}

const slugOf = (slug: PathInput['slug']) => (typeof slug === 'string' ? slug : slug?.current) || ''

export function pathFor(doc: PathInput): string {
  const slug = slugOf(doc.slug)
  switch (doc._type) {
    case 'page':
      return doc.isHome || slug === 'home' || !slug ? '/' : `/${slug}/`
    case 'post':
      return `/blog/${slug}/`
    case 'category':
      return `/blog/category/${slug}/`
    case 'service':
      return doc.serviceType === 'piercing' ? `/piercing/${slug}/` : `/tattoos/${slug}/`
    case 'person':
      return `/artists/${slug}/`
    case 'portfolioItem':
      return `/portfolio/${slug}/`
    default:
      return slug ? `/${slug}/` : '/'
  }
}

export const absoluteUrl = (siteUrl: string, path: string) => `${siteUrl.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`
