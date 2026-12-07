/**
 * schema.org JSON-LD builders. Output a single connected @graph per page:
 *   TattooParlor (business) ← WebSite ← WebPage ← (BlogPosting | Service | …) + BreadcrumbList + FAQPage
 * Entities reference each other by @id, which is how Google's Knowledge Graph and
 * AI answer engines connect "who you are" with "what this page says".
 *
 * Framework-agnostic: render with
 *   <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(graph)}} />
 */
import {absoluteUrl, pathFor} from './paths'

type Img = {url?: string | null; alt?: string | null; width?: number | null; height?: number | null} | null | undefined
type QA = {question?: string | null; answer?: string | null}
type Ref = {name?: string | null; title?: string | null; slug?: string | null}

export type SettingsLike = {
  siteName?: string | null
  tagline?: string | null
  siteUrl?: string | null
  language?: string | null
  businessType?: string | null
  legalName?: string | null
  businessDescription?: string | null
  foundingDate?: string | null
  founder?: (Ref & {_type?: string}) | null
  logo?: Img
  address?: {streetAddress?: string; addressLocality?: string; addressRegion?: string; state?: string; postalCode?: string; addressCountry?: string} | null
  geo?: {lat?: number; lng?: number} | null
  googleMapsUrl?: string | null
  openingHours?: {days?: string[]; opens?: string; closes?: string}[] | null
  priceRange?: string | null
  areaServed?: string[] | null
  knowsAbout?: string[] | null
  paymentAccepted?: string[] | null
  aggregateRating?: {ratingValue?: number; reviewCount?: number} | null
  phone?: string | null
  email?: string | null
  socialLinks?: {url?: string | null}[] | null
  seoDefaults?: {ogImage?: Img} | null
}

export type DocLike = {
  _id?: string
  _type?: string
  _createdAt?: string
  _updatedAt?: string
  title?: string | null
  name?: string | null
  slug?: string | {current?: string} | null
  serviceType?: string | null
  pageType?: string | null
  excerpt?: string | null
  description?: string | null
  shortDescription?: string | null
  headline?: string | null
  role?: string | null
  shortBio?: string | null
  publishedAt?: string | null
  updatedAt?: string | null
  articleType?: string | null
  tags?: string[] | null
  wordCount?: number | null
  mainImage?: Img
  image?: Img
  author?: (Ref & {_type?: string; role?: string | null; socialLinks?: {url?: string | null}[] | null}) | null
  reviewedBy?: Ref | null
  categories?: (Ref & {parent?: Ref | null})[] | null
  parent?: Ref | null
  answerSummary?: string | null
  faqs?: QA[] | null
  sharedFaqs?: QA[] | null
  howToSteps?: {name?: string | null; text?: string | null; image?: Img}[] | null
  pricing?: {priceFrom?: number | null; priceTo?: number | null} | null
  specialties?: string[] | null
  yearsExperience?: number | null
  previousStudios?: {studio?: string; city?: string; url?: string}[] | null
  socialLinks?: {url?: string | null}[] | null
  seo?: {metaTitle?: string | null; metaDescription?: string | null; ogImage?: Img} | null
  sections?: {_type?: string; faqs?: QA[] | null; emitSchema?: boolean | null; url?: string | null; videoUrl?: string | null; videoTitle?: string | null; uploadDate?: string | null; transcript?: string | null; heading?: string | null; intro?: string | null}[] | null
  posts?: DocLike[] | null
  isHome?: boolean
}

const clean = <T>(obj: T): T => JSON.parse(JSON.stringify(obj, (_k, v) => (v === null || v === '' || (Array.isArray(v) && v.length === 0) ? undefined : v)))
const slugStr = (s: DocLike['slug']) => (typeof s === 'string' ? s : s?.current) || ''

export const ids = (siteUrl: string) => ({
  business: `${siteUrl}/#business`,
  website: `${siteUrl}/#website`,
  logo: `${siteUrl}/#logo`,
  person: (slug: string) => `${siteUrl}/artists/${slug}/#person`,
})

const imageObject = (img: Img, id?: string) =>
  img?.url ? {'@type': 'ImageObject', '@id': id, url: img.url, contentUrl: img.url, width: img.width, height: img.height, caption: img.alt} : undefined

const DAY_MAP: Record<string, string> = {
  Monday: 'https://schema.org/Monday',
  Tuesday: 'https://schema.org/Tuesday',
  Wednesday: 'https://schema.org/Wednesday',
  Thursday: 'https://schema.org/Thursday',
  Friday: 'https://schema.org/Friday',
  Saturday: 'https://schema.org/Saturday',
  Sunday: 'https://schema.org/Sunday',
}

// ---------------------------------------------------------------------------

/** The business entity (TattooParlor ⊂ LocalBusiness ⊂ Organization). Output on every page. */
export function businessNode(s: SettingsLike) {
  const url = s.siteUrl || ''
  const id = ids(url)
  return clean({
    '@type': [s.businessType || 'TattooParlor', 'Organization'],
    '@id': id.business,
    name: s.siteName,
    legalName: s.legalName,
    alternateName: s.legalName && s.legalName !== s.siteName ? s.siteName : undefined,
    slogan: s.tagline,
    description: s.businessDescription,
    url: `${url}/`,
    logo: imageObject(s.logo, id.logo),
    image: s.seoDefaults?.ogImage?.url ? [s.seoDefaults.ogImage.url] : s.logo?.url ? [s.logo.url] : undefined,
    telephone: s.phone,
    email: s.email,
    priceRange: s.priceRange,
    foundingDate: s.foundingDate,
    founder: s.founder?.slug ? {'@id': id.person(s.founder.slug)} : s.founder?.name ? {'@type': 'Person', name: s.founder.name} : undefined,
    address: s.address
      ? {
          '@type': 'PostalAddress',
          streetAddress: [s.address.streetAddress, s.address.addressLocality].filter(Boolean).join(', '),
          addressLocality: s.address.addressRegion,
          addressRegion: s.address.state || s.address.addressRegion,
          postalCode: s.address.postalCode,
          addressCountry: s.address.addressCountry || 'IN',
        }
      : undefined,
    geo: s.geo?.lat && s.geo?.lng ? {'@type': 'GeoCoordinates', latitude: s.geo.lat, longitude: s.geo.lng} : undefined,
    hasMap: s.googleMapsUrl,
    openingHoursSpecification: s.openingHours?.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: (h.days || []).map((d) => DAY_MAP[d] || d),
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: s.areaServed?.map((name) => ({'@type': 'City', name})),
    knowsAbout: s.knowsAbout,
    paymentAccepted: s.paymentAccepted?.join(', '),
    aggregateRating:
      s.aggregateRating?.ratingValue && s.aggregateRating?.reviewCount
        ? {'@type': 'AggregateRating', ratingValue: s.aggregateRating.ratingValue, reviewCount: s.aggregateRating.reviewCount, bestRating: 5}
        : undefined,
    sameAs: s.socialLinks?.map((l) => l.url).filter(Boolean),
    contactPoint: s.phone ? {'@type': 'ContactPoint', telephone: s.phone, contactType: 'customer service', areaServed: 'IN', availableLanguage: ['English', 'Hindi']} : undefined,
  })
}

export function websiteNode(s: SettingsLike) {
  const url = s.siteUrl || ''
  return clean({
    '@type': 'WebSite',
    '@id': ids(url).website,
    url: `${url}/`,
    name: s.siteName,
    description: s.tagline,
    inLanguage: s.language || 'en-IN',
    publisher: {'@id': ids(url).business},
  })
}

export function breadcrumbNode(s: SettingsLike, trail: {name: string; path: string}[], pageUrl: string) {
  const url = s.siteUrl || ''
  const items = [{name: 'Home', path: '/'}, ...trail]
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: items.map((it, i) => ({'@type': 'ListItem', position: i + 1, name: it.name, item: absoluteUrl(url, it.path)})),
  }
}

export function faqNode(faqs: QA[], pageUrl: string) {
  const valid = faqs.filter((f) => f.question && f.answer)
  if (!valid.length) return undefined
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: valid.map((f) => ({'@type': 'Question', name: f.question, acceptedAnswer: {'@type': 'Answer', text: f.answer}})),
  }
}

export function personNode(s: SettingsLike, p: DocLike) {
  const url = s.siteUrl || ''
  const slug = slugStr(p.slug)
  return clean({
    '@type': 'Person',
    '@id': ids(url).person(slug),
    name: p.name,
    url: absoluteUrl(url, pathFor({_type: 'person', slug})),
    jobTitle: p.role,
    image: p.image?.url,
    description: p.shortBio ?? p.description,
    knowsAbout: p.specialties,
    worksFor: {'@id': ids(url).business},
    sameAs: p.socialLinks?.map((l) => l.url).filter(Boolean),
  })
}

function videoNodes(doc: DocLike, pageUrl: string) {
  return (doc.sections || [])
    .filter((sec) => (sec._type === 'videoSection' && sec.url) || (sec._type === 'artistSection' && sec.videoUrl))
    .map((sec, i) => {
      const videoUrl = (sec.url || sec.videoUrl) as string
      const yt = videoUrl.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/)?.[1]
      return clean({
        '@type': 'VideoObject',
        '@id': `${pageUrl}#video-${i + 1}`,
        name: sec.videoTitle || sec.heading,
        description: sec.intro || sec.videoTitle || sec.heading,
        thumbnailUrl: yt ? `https://i.ytimg.com/vi/${yt}/hqdefault.jpg` : undefined,
        embedUrl: yt ? `https://www.youtube.com/embed/${yt}` : undefined,
        contentUrl: videoUrl,
        uploadDate: sec.uploadDate,
        transcript: sec.transcript,
      })
    })
}

// ---------------------------------------------------------------------------

/**
 * Build the full JSON-LD graph for any document returned by the queries in ./queries.ts.
 * Used by the website AND by the Studio's "Structured data" tab, so editors see exactly what is published.
 */
export function jsonLdForDocument(s: SettingsLike, doc: DocLike) {
  const siteUrl = s.siteUrl || ''
  const id = ids(siteUrl)
  const path = pathFor({_type: doc._type, slug: doc.slug, serviceType: doc.serviceType, isHome: doc.isHome})
  const pageUrl = absoluteUrl(siteUrl, path)
  const title = doc.seo?.metaTitle || doc.title || doc.name || ''
  const description = doc.seo?.metaDescription || doc.excerpt || doc.shortDescription || doc.description || undefined
  const primaryImage = doc.seo?.ogImage || doc.mainImage || doc.image
  const nodes: unknown[] = [businessNode(s), websiteNode(s)]
  const trail: {name: string; path: string}[] = []

  const webPage: Record<string, unknown> = {
    '@type': doc._type === 'page' ? doc.pageType || 'WebPage' : doc._type === 'category' ? 'CollectionPage' : doc._type === 'person' ? 'ProfilePage' : 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: title,
    description,
    isPartOf: {'@id': id.website},
    about: {'@id': id.business},
    inLanguage: s.language || 'en-IN',
    primaryImageOfPage: imageObject(primaryImage, `${pageUrl}#primaryimage`),
    dateModified: doc.updatedAt || doc._updatedAt,
    // Voice assistants read these parts aloud
    speakable: doc.answerSummary ? {'@type': 'SpeakableSpecification', cssSelector: ['h1', '[data-speakable]']} : undefined,
  }
  if (doc._type === 'page' && doc.pageType === 'FAQPage') webPage['@type'] = 'WebPage' // FAQPage node is emitted separately below

  switch (doc._type) {
    case 'post': {
      const cat = doc.categories?.[0]
      trail.push({name: 'Blog', path: '/blog/'})
      if (cat?.slug) trail.push({name: cat.title || '', path: pathFor({_type: 'category', slug: cat.slug})})
      trail.push({name: doc.title || '', path})
      const authorSlug = doc.author?.slug
      nodes.push(
        clean({
          '@type': doc.articleType || 'BlogPosting',
          '@id': `${pageUrl}#article`,
          headline: doc.title,
          description,
          abstract: doc.answerSummary,
          image: primaryImage?.url ? [primaryImage.url] : undefined,
          datePublished: doc.publishedAt,
          dateModified: doc.updatedAt || doc._updatedAt || doc.publishedAt,
          author: authorSlug ? {'@id': id.person(authorSlug)} : doc.author?.name ? {'@type': 'Person', name: doc.author.name} : {'@id': id.business},
          reviewedBy: doc.reviewedBy?.slug ? {'@id': id.person(doc.reviewedBy.slug)} : undefined,
          publisher: {'@id': id.business},
          mainEntityOfPage: {'@id': `${pageUrl}#webpage`},
          isPartOf: {'@id': id.website},
          articleSection: doc.categories?.map((c) => c.title).filter(Boolean),
          keywords: doc.tags?.join(', '),
          wordCount: doc.wordCount,
          inLanguage: s.language || 'en-IN',
        }),
      )
      if (doc.author?.slug) nodes.push(personNode(s, {...doc.author, _type: 'person'} as DocLike))
      if (doc.howToSteps?.length) {
        nodes.push(
          clean({
            '@type': 'HowTo',
            '@id': `${pageUrl}#howto`,
            name: doc.title,
            description,
            step: doc.howToSteps.map((st, i) => ({'@type': 'HowToStep', position: i + 1, name: st.name, text: st.text, image: st.image?.url, url: `${pageUrl}#step-${i + 1}`})),
          }),
        )
      }
      break
    }
    case 'category': {
      trail.push({name: 'Blog', path: '/blog/'})
      if (doc.parent?.slug) trail.push({name: doc.parent.title || '', path: pathFor({_type: 'category', slug: doc.parent.slug})})
      trail.push({name: doc.title || '', path})
      if (doc.posts?.length) {
        webPage.mainEntity = {
          '@type': 'ItemList',
          itemListElement: doc.posts.map((p, i) => ({'@type': 'ListItem', position: i + 1, url: absoluteUrl(siteUrl, pathFor({_type: 'post', slug: p.slug}))})),
        }
      }
      break
    }
    case 'service': {
      // Parent crumb must be a real page: tattoo styles live on /find-your-style/, piercing has no index page.
      if (doc.serviceType !== 'piercing') trail.push({name: 'Find Your Style', path: '/find-your-style/'})
      trail.push({name: doc.title || '', path})
      nodes.push(
        clean({
          '@type': 'Service',
          '@id': `${pageUrl}#service`,
          name: doc.title,
          serviceType: doc.serviceType === 'piercing' ? 'Body piercing' : 'Tattooing',
          description: doc.shortDescription,
          image: doc.image?.url,
          url: pageUrl,
          provider: {'@id': id.business},
          areaServed: s.areaServed?.map((name) => ({'@type': 'City', name})),
          offers:
            doc.pricing?.priceFrom != null
              ? {
                  '@type': 'Offer',
                  priceCurrency: 'INR',
                  price: doc.pricing.priceFrom,
                  priceSpecification: {'@type': 'PriceSpecification', priceCurrency: 'INR', minPrice: doc.pricing.priceFrom, maxPrice: doc.pricing.priceTo ?? undefined},
                }
              : undefined,
        }),
      )
      break
    }
    case 'person': {
      trail.push({name: 'About Us', path: '/about-us/'}, {name: doc.name || '', path})
      const node = personNode(s, doc)
      webPage.mainEntity = {'@id': node['@id']}
      nodes.push(node)
      break
    }
    case 'page':
      if (!doc.isHome && path !== '/') trail.push({name: doc.title || '', path})
      break
  }

  if (trail.length) webPage.breadcrumb = {'@id': `${pageUrl}#breadcrumb`}
  nodes.push(clean(webPage))
  if (trail.length) nodes.push(breadcrumbNode(s, trail, pageUrl))

  // FAQs: inline FAQs + shared FAQs + FAQ sections that opt in
  const faqs: QA[] = [
    ...(doc.faqs || []),
    ...(doc.sharedFaqs || []),
    ...(doc.sections || []).filter((sec) => sec._type === 'faqSection' && sec.emitSchema !== false).flatMap((sec) => sec.faqs || []),
  ]
  const seen = new Set<string>()
  const uniqueFaqs = faqs.filter((f) => f.question && !seen.has(f.question) && seen.add(f.question))
  const faq = faqNode(uniqueFaqs, pageUrl)
  if (faq) nodes.push(faq)

  nodes.push(...videoNodes(doc, pageUrl))

  return {'@context': 'https://schema.org', '@graph': nodes}
}
