import {sitemapXml, type SitemapData} from '@cms/crawl-files'
import {SITEMAP_QUERY} from '@cms/queries'
import {sanityFetch} from '@/lib/data'
import {getSettings} from '@/lib/site'

export const revalidate = 3600

export async function GET() {
  const [settings, data] = await Promise.all([getSettings(), sanityFetch<SitemapData>(SITEMAP_QUERY)])
  return new Response(sitemapXml(settings as never, data), {headers: {'Content-Type': 'application/xml; charset=utf-8'}})
}
