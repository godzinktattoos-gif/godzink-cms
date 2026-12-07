import type {Metadata} from 'next'
import {notFound} from 'next/navigation'
import {PERSON_QUERY} from '@cms/queries'
import {jsonLdForDocument} from '@cms/structured-data'
import {PostCard} from '@/components/PostCard'
import {RichText} from '@/components/RichText'
import {Breadcrumbs, Img, JsonLd} from '@/components/ui'
import {sanityFetch} from '@/lib/data'
import {asSettingsLike, getSettings, toMetadata} from '@/lib/site'
import type {ImageValue, Portfolio, PostCard as PostCardT} from '@/lib/types'

export const revalidate = 60

type Person = {
  _id: string
  _type: 'person'
  name: string
  slug: string
  role?: string
  image?: ImageValue
  shortBio?: string
  bio?: unknown[]
  quote?: string
  yearsExperience?: number
  previousStudios?: {studio: string; city?: string}[]
  specialties?: string[]
  socialLinks?: {platform: string; url: string}[]
  portfolio: Portfolio[]
  posts: PostCardT[]
  [k: string]: unknown
}
type Props = {params: Promise<{slug: string}>}

const getPerson = (slug: string) => sanityFetch<Person | null>(PERSON_QUERY, {slug})

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params
  const [s, p] = await Promise.all([getSettings(), getPerson(slug)])
  return p ? toMetadata(s, {...p, description: p.shortBio} as never) : {}
}

export default async function ArtistPage({params}: Props) {
  const {slug} = await params
  const [settings, p] = await Promise.all([getSettings(), getPerson(slug)])
  if (!p) notFound()
  return (
    <>
      <JsonLd data={jsonLdForDocument(asSettingsLike(settings), p as never)} />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{name: 'About Us', href: '/about-us/'}, {name: p.name, href: `/artists/${p.slug}/`}]} />
          {p.role && <p className="eyebrow">{p.role}</p>}
          <h1>{p.name}</h1>
          {p.shortBio && <p className="hero__sub">{p.shortBio}</p>}
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div className="split__text">
            <RichText value={p.bio as never} />
            {p.quote && (
              <blockquote className="pull-quote">
                <p>“{p.quote}”</p>
              </blockquote>
            )}
          </div>
          <aside className="facts">
            {p.image?.url && <Img image={p.image} width={800} />}
            <dl>
              {p.yearsExperience ? (
                <>
                  <dt>Experience</dt>
                  <dd>{p.yearsExperience}+ years</dd>
                </>
              ) : null}
              {p.previousStudios?.length ? (
                <>
                  <dt>Previously at</dt>
                  {p.previousStudios.map((x) => (
                    <dd key={x.studio}>
                      {x.studio}
                      {x.city ? ` (${x.city})` : ''}
                    </dd>
                  ))}
                </>
              ) : null}
              {p.specialties?.length ? (
                <>
                  <dt>Specialties</dt>
                  <dd>{p.specialties.join(', ')}</dd>
                </>
              ) : null}
              {p.socialLinks?.length ? (
                <>
                  <dt>Follow</dt>
                  {p.socialLinks.map((l) => (
                    <dd key={l.url}>
                      <a href={l.url} target="_blank" rel="noopener noreferrer me">
                        {l.platform}
                      </a>
                    </dd>
                  ))}
                </>
              ) : null}
            </dl>
          </aside>
        </div>
      </section>
      {p.portfolio.length > 0 && (
        <section className="section section--alt">
          <div className="container">
            <h2 className="section-title">Work by {p.name.split(' ')[0]}</h2>
            <div className="gallery gallery--masonry">
              {p.portfolio.map((x) => (
                <figure className="tile" key={x._id}>
                  <Img image={x.image} width={700} />
                  <figcaption>{x.title}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}
      {p.posts.length > 0 && (
        <section className="section">
          <div className="container">
            <h2 className="section-title">Articles by {p.name.split(' ')[0]}</h2>
            <div className="post-grid">
              {p.posts.map((x) => (
                <PostCard key={x._id} post={x} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
