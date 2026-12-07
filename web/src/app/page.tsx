import type {Metadata} from 'next'
import {notFound} from 'next/navigation'
import {HOME_PAGE_QUERY} from '@cms/queries'
import {jsonLdForDocument} from '@cms/structured-data'
import {Sections} from '@/components/Sections'
import {JsonLd} from '@/components/ui'
import {AnswerBox} from '@/components/Answer'
import {sanityFetch} from '@/lib/data'
import {asSettingsLike, getSettings, toMetadata} from '@/lib/site'
import type {Section} from '@/lib/types'

export const revalidate = 60

type HomePage = {_id: string; _type: 'page'; title: string; slug: string; answerSummary?: string; sections?: Section[]; [k: string]: unknown}

const getHome = () => sanityFetch<HomePage | null>(HOME_PAGE_QUERY)

export async function generateMetadata(): Promise<Metadata> {
  const [settings, page] = await Promise.all([getSettings(), getHome()])
  return page ? toMetadata(settings, {...page, isHome: true}) : {}
}

export default async function HomePage() {
  const [settings, page] = await Promise.all([getSettings(), getHome()])
  if (!page) notFound()
  const [hero, ...rest] = page.sections || []
  return (
    <>
      <JsonLd data={jsonLdForDocument(asSettingsLike(settings), {...page, isHome: true} as never)} />
      <Sections sections={hero ? [hero] : []} settings={settings} isHome />
      <AnswerBox summary={page.answerSummary} />
      <Sections sections={rest} settings={settings} isHome />
    </>
  )
}
