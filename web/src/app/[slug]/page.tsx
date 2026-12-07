import type {Metadata} from 'next'
import {notFound, permanentRedirect, redirect} from 'next/navigation'
import {PAGE_QUERY, REDIRECTS_QUERY} from '@cms/queries'
import {jsonLdForDocument} from '@cms/structured-data'
import {AnswerBox} from '@/components/Answer'
import {RichText} from '@/components/RichText'
import {FaqList, Sections} from '@/components/Sections'
import {Breadcrumbs, JsonLd} from '@/components/ui'
import {sanityFetch} from '@/lib/data'
import {asSettingsLike, getSettings, toMetadata} from '@/lib/site'
import type {Faq, Section} from '@/lib/types'

export const revalidate = 60

type Page = {
  _id: string
  _type: 'page'
  title: string
  slug: string
  showBreadcrumbs?: boolean
  answerSummary?: string
  faqs?: Faq[]
  sections?: Section[]
  body?: unknown[]
  [k: string]: unknown
}
type Props = {params: Promise<{slug: string}>}

const getPage = (slug: string) => sanityFetch<Page | null>(PAGE_QUERY, {slug})

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params
  const [settings, page] = await Promise.all([getSettings(), getPage(slug)])
  return page ? toMetadata(settings, page) : {}
}

export default async function CmsPage({params}: Props) {
  const {slug} = await params
  const settings = await getSettings()
  const page = await getPage(slug)

  if (!page || page._id === settings.homePageId) {
    if (page) permanentRedirect('/')
    // Editor-managed redirects (Studio → Redirects)
    const redirects = await sanityFetch<{source: string; destination: string; permanent?: boolean}[]>(REDIRECTS_QUERY)
    const hit = redirects.find((r) => r.source.replace(/\/?$/, '/') === `/${slug}/`)
    if (hit) (hit.permanent === false ? redirect : permanentRedirect)(hit.destination)
    notFound()
  }

  const firstIsHero = page.sections?.[0]?._type === 'heroSection'
  return (
    <>
      <JsonLd data={jsonLdForDocument(asSettingsLike(settings), page as never)} />
      {!firstIsHero && (
        <div className="container page-title">
          <h1>{page.title}</h1>
        </div>
      )}
      <Sections sections={page.sections?.slice(0, 1)} settings={settings} />
      {page.showBreadcrumbs !== false && (
        <div className="container crumbs-bar">
          <Breadcrumbs items={[{name: page.title, href: `/${page.slug}/`}]} />
        </div>
      )}
      <AnswerBox summary={page.answerSummary} />
      <Sections sections={page.sections?.slice(1)} settings={settings} />
      {page.body?.length ? (
        <section className="section">
          <div className="container narrow">
            <RichText value={page.body as never} />
          </div>
        </section>
      ) : null}
      {page.faqs?.length ? (
        <section className="section">
          <div className="container narrow">
            <h2 className="section-title">FAQs</h2>
            <FaqList faqs={page.faqs} />
          </div>
        </section>
      ) : null}
    </>
  )
}
