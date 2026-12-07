import {robotsTxt} from '@cms/crawl-files'
import {getSettings} from '@/lib/site'

export const revalidate = 3600

export async function GET() {
  return new Response(robotsTxt((await getSettings()) as never), {headers: {'Content-Type': 'text/plain; charset=utf-8'}})
}
