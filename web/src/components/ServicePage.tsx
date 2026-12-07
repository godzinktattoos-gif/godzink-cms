import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {SERVICE_QUERY} from '@cms/queries'
import {jsonLdForDocument} from '@cms/structured-data'
import {AnswerBox} from '@/components/Answer'
import {PostCard} from '@/components/PostCard'
import {RichText} from '@/components/RichText'
import {FaqList} from '@/components/Sections'
import {Breadcrumbs, Img, JsonLd} from '@/components/ui'
import {sanityFetch} from '@/lib/data'
import {asSettingsLike, getSettings, linkHref, toMetadata} from '@/lib/site'
import type {Faq, ImageValue, Portfolio, PostCard as PostCardT} from '@/lib/types'

type Service = {
  _id: string
  _type: 'service'
  title: string
  slug: string
  serviceType: 'tattoo' | 'piercing'
  headline?: string
  shortDescription?: string
  image?: ImageValue
  body?: unknown[]
  hasLandingPage?: boolean
  answerSummary?: string
  keyTakeaways?: string[]
  faqs?: Faq[]
  sharedFaqs?: Faq[]
  pricing?: {priceFrom?: number; priceTo?: number; priceNote?: string; duration?: string}
  portfolio: Portfolio[]
  offers: {title: string; discountValue: number; discountType: string}[]
  posts: PostCardT[]
  [k: string]: unknown
}

const get = (serviceType: string, slug: string) => sanityFetch<Service | null>(SERVICE_QUERY, {serviceType, slug})

export async function serviceMetadata(serviceType: string, slug: string): Promise<Metadata> {
  const [s, svc] = await Promise.all([getSettings(), get(serviceType, slug)])
  return svc && svc.hasLandingPage !== false ? toMetadata(s, svc as never) : {}
}

/** Landing page for a tattoo style or piercing service (only when "Has its own page" is on in the Studio). */
export async function ServicePage({serviceType, slug}: {serviceType: string; slug: string}) {
  const [settings, svc] = await Promise.all([getSettings(), get(serviceType, slug)])
  if (!svc || svc.hasLandingPage === false) notFound()
  const faqs = [...(svc.faqs || []), ...(svc.sharedFaqs || [])]
  const price = svc.pricing?.priceFrom
  return (
    <>
      <JsonLd data={jsonLdForDocument(asSettingsLike(settings), svc as never)} />
      <section className="page-hero">
        <div className="container split">
          <div>
            <Breadcrumbs items={[...(serviceType === 'tattoo' ? [{name: 'Find Your Style', href: '/find-your-style/'}] : []), {name: svc.title, href: `/${serviceType === 'piercing' ? 'piercing' : 'tattoos'}/${svc.slug}/`}]} />
            {svc.headline && <p className="eyebrow">{svc.headline}</p>}
            <h1>{svc.title}</h1>
            <p className="hero__sub">{svc.shortDescription}</p>
            {svc.offers.map((o) => (
              <p className="badge" key={o.title}>
                {o.discountType === 'amount' ? `₹${o.discountValue}` : `${o.discountValue}%`} off – {o.title}
              </p>
            ))}
            {price != null && (
              <p className="muted">
                From ₹{price.toLocaleString('en-IN')}
                {svc.pricing?.priceNote ? ` · ${svc.pricing.priceNote}` : ''}
              </p>
            )}
            <div className="actions">
              <Link className="btn btn--primary" href={linkHref(settings.bookingLink) || '/contact/'}>
                Book a consultation
              </Link>
            </div>
          </div>
          <Img image={svc.image} width={1000} priority />
        </div>
      </section>
      <AnswerBox summary={svc.answerSummary} takeaways={svc.keyTakeaways} />
      {svc.body?.length ? (
        <section className="section">
          <div className="container narrow">
            <RichText value={svc.body as never} />
          </div>
        </section>
      ) : null}
      {svc.portfolio.length > 0 && (
        <section className="section section--alt">
          <div className="container">
            <h2 className="section-title">{svc.title} by Godz Ink</h2>
            <div className="gallery gallery--masonry">
              {svc.portfolio.map((p) => (
                <figure className="tile" key={p._id}>
                  <Img image={p.image} width={700} />
                  <figcaption>{p.title}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}
      {faqs.length > 0 && (
        <section className="section">
          <div className="container narrow">
            <h2 className="section-title">{svc.title}: FAQs</h2>
            <FaqList faqs={faqs} />
          </div>
        </section>
      )}
      {svc.posts.length > 0 && (
        <section className="section">
          <div className="container">
            <h2 className="section-title">Read more</h2>
            <div className="post-grid">
              {svc.posts.map((p) => (
                <PostCard key={p._id} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
