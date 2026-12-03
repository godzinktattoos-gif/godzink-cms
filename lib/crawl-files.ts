/**
 * Generators for /robots.txt, /sitemap.xml and /llms.txt.
 * Feed them the result of SETTINGS_QUERY and SITEMAP_QUERY (see ./queries.ts).
 */
import {absoluteUrl, pathFor} from './paths'

type Settings = {
  siteName?: string | null
  tagline?: string | null
  siteUrl?: string | null
  businessDescription?: string | null
  llmsSummary?: string | null
  allowIndexing?: boolean | null
  robotsExtra?: string | null
  aiCrawlers?: {userAgent?: string; allow?: boolean}[] | null
  phone?: string | null
  email?: string | null
  address?: {streetAddress?: string; addressLocality?: string; addressRegion?: string; postalCode?: string} | null
  openingHoursText?: string | null
}

type SitemapDoc = {
  _id: string
  _type: string
  title?: string | null
  name?: string | null
  slug?: string | null
  serviceType?: string | null
  description?: string | null
  lastModified?: string | null
  image?: string | null
}

export type SitemapData = {homeId?: string | null; docs: SitemapDoc[]}

const xmlEscape = (s: string) => s.replace(/[<>&'"]/g, (c) => ({'<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;'})[c] as string)

const docPath = (d: SitemapDoc, homeId?: string | null) => pathFor({_type: d._type, slug: d.slug, serviceType: d.serviceType, isHome: d._id === homeId})

export function robotsTxt(s: Settings): string {
  const siteUrl = s.siteUrl || ''
  if (s.allowIndexing === false) return 'User-agent: *\nDisallow: /\n'
  const lines = ['User-agent: *', 'Allow: /', 'Disallow: /api/', 'Disallow: /studio/', '']
  for (const bot of s.aiCrawlers || []) {
    if (!bot.userAgent) continue
    lines.push(`User-agent: ${bot.userAgent}`, bot.allow === false ? 'Disallow: /' : 'Allow: /', '')
  }
  if (s.robotsExtra) lines.push(s.robotsExtra.trim(), '')
  lines.push(`Sitemap: ${siteUrl}/sitemap.xml`)
  return `${lines.join('\n')}\n`
}

export function sitemapXml(s: Settings, data: SitemapData): string {
  const siteUrl = s.siteUrl || ''
  const urls = data.docs
    .map((d) => {
      const loc = absoluteUrl(siteUrl, docPath(d, data.homeId))
      const img = d.image ? `\n    <image:image><image:loc>${xmlEscape(d.image)}</image:loc></image:image>` : ''
      const lastmod = d.lastModified ? `\n    <lastmod>${new Date(d.lastModified).toISOString()}</lastmod>` : ''
      return `  <url>\n    <loc>${xmlEscape(loc)}</loc>${lastmod}${img}\n  </url>`
    })
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`
}

/**
 * llms.txt (https://llmstxt.org) – a Markdown map of the site for AI assistants:
 * who you are, the facts they should quote correctly (NAP, hours), and links to key content.
 */
export function llmsTxt(s: Settings, data: SitemapData): string {
  const siteUrl = s.siteUrl || ''
  const byType = (t: string) => data.docs.filter((d) => d._type === t)
  const line = (d: SitemapDoc) => `- [${d.title || d.name}](${absoluteUrl(siteUrl, docPath(d, data.homeId))})${d.description ? `: ${d.description.replace(/\s+/g, ' ').trim()}` : ''}`
  const a = s.address
  const out: string[] = [`# ${s.siteName}`, '', `> ${(s.llmsSummary || s.businessDescription || s.tagline || '').replace(/\s+/g, ' ').trim()}`, '']
  const facts = [
    a && `- Address: ${[a.streetAddress, a.addressLocality, a.addressRegion, a.postalCode].filter(Boolean).join(', ')}`,
    s.phone && `- Phone: ${s.phone}`,
    s.email && `- Email: ${s.email}`,
    s.openingHoursText && `- Hours: ${s.openingHoursText}`,
  ].filter(Boolean) as string[]
  if (facts.length) out.push('## Key facts', '', ...facts, '')
  const sections: [string, SitemapDoc[]][] = [
    ['Pages', byType('page')],
    ['Tattoo styles', byType('service').filter((d) => d.serviceType !== 'piercing')],
    ['Piercing', byType('service').filter((d) => d.serviceType === 'piercing')],
    ['Artists', byType('person')],
    ['Blog categories', byType('category')],
    ['Blog posts', byType('post')],
  ]
  for (const [heading, docs] of sections) if (docs.length) out.push(`## ${heading}`, '', ...docs.map(line), '')
  return `${out.join('\n').trim()}\n`
}
