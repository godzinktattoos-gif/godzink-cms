import {llmsTxt, type SitemapData} from '@cms/crawl-files'
import {SITEMAP_QUERY} from '@cms/queries'
import {sanityFetch} from '@/lib/data'
import {getSettings} from '@/lib/site'

export const revalidate = 3600

/** https://llmstxt.org – a Markdown brief of the site for AI assistants. */
export async function GET() {
  const [settings, data] = await Promise.all([getSettings(), sanityFetch<SitemapData>(SITEMAP_QUERY)])
  return new Response(llmsTxt(settings as never, data), {headers: {'Content-Type': 'text/markdown; charset=utf-8'}})
}
