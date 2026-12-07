import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {CATEGORY_QUERY} from '@cms/queries'
import {jsonLdForDocument} from '@cms/structured-data'
import {AnswerBox} from '@/components/Answer'
import {PostCard} from '@/components/PostCard'
import {RichText} from '@/components/RichText'
import {FaqList} from '@/components/Sections'
import {Breadcrumbs, JsonLd} from '@/components/ui'
import {sanityFetch} from '@/lib/data'
import {asSettingsLike, getSettings, toMetadata} from '@/lib/site'
import type {Faq, PostCard as PostCardT} from '@/lib/types'

export const revalidate = 60

type Category = {
  _id: string
  _type: 'category'
  title: string
  slug: string
  description?: string
  intro?: unknown[]
  answerSummary?: string
  faqs?: Faq[]
  parent?: {title: string; slug: string} | null
  children?: {title: string; slug: string}[]
  posts: PostCardT[]
  [k: string]: unknown
}
type Props = {params: Promise<{slug: string}>}

const getCategory = (slug: string) => sanityFetch<Category | null>(CATEGORY_QUERY, {slug})

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params
  const [s, c] = await Promise.all([getSettings(), getCategory(slug)])
  if (!c) return {}
  const meta = toMetadata(s, c as never)
  // Empty archives are thin pages: noindex until the first post is published.
  return c.posts.length ? meta : {...meta, robots: 'noindex, follow'}
}

export default async function CategoryPage({params}: Props) {
  const {slug} = await params
  const [settings, cat] = await Promise.all([getSettings(), getCategory(slug)])
  if (!cat) notFound()
  return (
    <>
      <JsonLd data={jsonLdForDocument(asSettingsLike(settings), cat as never)} />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            items={[{name: 'Blog', href: '/blog/'}, ...(cat.parent ? [{name: cat.parent.title, href: `/blog/category/${cat.parent.slug}/`}] : []), {name: cat.title, href: `/blog/category/${cat.slug}/`}]}
          />
          <p className="eyebrow">Blog category</p>
          <h1>{cat.title}</h1>
          {cat.description && <p className="hero__sub">{cat.description}</p>}
        </div>
      </section>
      <AnswerBox summary={cat.answerSummary} />
      <section className="section">
        <div className="container">
          <RichText value={cat.intro as never} />
          {cat.children?.length ? (
            <nav className="chips" aria-label="Sub-categories">
              {cat.children.map((c) => (
                <Link key={c.slug} href={`/blog/category/${c.slug}/`} className="chip">
                  {c.title}
                </Link>
              ))}
            </nav>
          ) : null}
          {cat.posts.length ? (
            <div className="post-grid">
              {cat.posts.map((p) => (
                <PostCard key={p._id} post={p} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <h2>No articles here yet</h2>
              <p>
                New posts in <strong>{cat.title}</strong> are on the way. <Link href="/blog/">Back to the blog</Link>.
              </p>
            </div>
          )}
          {cat.faqs?.length ? (
            <div className="narrow section--tight">
              <h2 className="section-title">FAQs</h2>
              <FaqList faqs={cat.faqs} />
            </div>
          ) : null}
        </div>
      </section>
    </>
  )
}
