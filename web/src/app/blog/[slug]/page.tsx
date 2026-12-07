import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {POST_QUERY} from '@cms/queries'
import {pathFor} from '@cms/paths'
import {jsonLdForDocument} from '@cms/structured-data'
import {AnswerBox} from '@/components/Answer'
import {PostCard} from '@/components/PostCard'
import {RichText} from '@/components/RichText'
import {FaqList} from '@/components/Sections'
import {Breadcrumbs, Img, JsonLd, formatDate} from '@/components/ui'
import {sanityFetch} from '@/lib/data'
import {asSettingsLike, getSettings, toMetadata} from '@/lib/site'
import type {Faq, ImageValue, PostCard as PostCardT} from '@/lib/types'

export const revalidate = 60

type Person = {name?: string; slug?: string; role?: string; shortBio?: string; image?: ImageValue}
type Post = PostCardT & {
  _type: 'post'
  body?: unknown[]
  answerSummary?: string
  keyTakeaways?: string[]
  faqs?: Faq[]
  howToSteps?: {name?: string; text?: string; image?: ImageValue}[]
  author?: Person | null
  reviewedBy?: Person | null
  related?: PostCardT[]
  relatedServices?: {_id: string; title: string; slug: string; serviceType: string; hasLandingPage?: boolean}[]
  [k: string]: unknown
}
type Props = {params: Promise<{slug: string}>}

const getPost = (slug: string) => sanityFetch<Post | null>(POST_QUERY, {slug})

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params
  const [s, post] = await Promise.all([getSettings(), getPost(slug)])
  return post ? toMetadata(s, post as never) : {}
}

export default async function PostPage({params}: Props) {
  const {slug} = await params
  const [settings, post] = await Promise.all([getSettings(), getPost(slug)])
  if (!post || !post.publishedAt || new Date(post.publishedAt) > new Date()) notFound()
  const cat = post.categories?.[0]
  const services = (post.relatedServices || []).filter((s) => s.hasLandingPage !== false)

  return (
    <article>
      <JsonLd data={jsonLdForDocument(asSettingsLike(settings), post as never)} />
      <header className="page-hero">
        <div className="container narrow">
          <Breadcrumbs
            items={[{name: 'Blog', href: '/blog/'}, ...(cat ? [{name: cat.title || '', href: `/blog/category/${cat.slug}/`}] : []), {name: post.title || '', href: `/blog/${post.slug}/`}]}
          />
          {cat && <p className="eyebrow">{cat.title}</p>}
          <h1>{post.title}</h1>
          <p className="meta">
            {post.author?.name && (
              <>
                By <Link href={pathFor({_type: 'person', slug: post.author.slug})}>{post.author.name}</Link> ·{' '}
              </>
            )}
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            {post.updatedAt && (
              <>
                {' '}
                · Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
              </>
            )}
            {post.readingTime ? ` · ${post.readingTime} min read` : ''}
          </p>
        </div>
      </header>
      <div className="container narrow">
        <Img image={post.mainImage} width={1600} priority className="post-hero" />
      </div>
      <AnswerBox summary={post.answerSummary} takeaways={post.keyTakeaways} label="Quick answer" />
      <div className="container narrow section--tight">
        <RichText value={post.body as never} />
        {post.howToSteps?.length ? (
          <section className="howto">
            <h2>Step by step</h2>
            <ol>
              {post.howToSteps.map((st, i) => (
                <li key={i} id={`step-${i + 1}`}>
                  <h3>{st.name}</h3>
                  <p>{st.text}</p>
                  <Img image={st.image} width={900} />
                </li>
              ))}
            </ol>
          </section>
        ) : null}
        {post.faqs?.length ? (
          <section>
            <h2>Frequently asked questions</h2>
            <FaqList faqs={post.faqs} />
          </section>
        ) : null}
        {services.length > 0 && (
          <p className="related-services">
            Related:{' '}
            {services.map((s, i) => (
              <span key={s._id}>
                {i > 0 && ', '}
                <Link href={pathFor({_type: 'service', slug: s.slug, serviceType: s.serviceType})}>{s.title}</Link>
              </span>
            ))}
          </p>
        )}
        {post.author && (
          <aside className="author-box">
            <Img image={post.author.image} width={160} />
            <div>
              <p className="eyebrow">Written by</p>
              <h2>
                <Link href={pathFor({_type: 'person', slug: post.author.slug})}>{post.author.name}</Link>
              </h2>
              {post.author.role && <p className="muted">{post.author.role}</p>}
              {post.author.shortBio && <p>{post.author.shortBio}</p>}
              {post.reviewedBy?.name && <p className="muted">Reviewed by {post.reviewedBy.name}</p>}
            </div>
          </aside>
        )}
      </div>
      {post.related?.length ? (
        <section className="section">
          <div className="container">
            <h2 className="section-title">Keep reading</h2>
            <div className="post-grid">
              {post.related.map((p) => (
                <PostCard key={p._id} post={p} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </article>
  )
}
