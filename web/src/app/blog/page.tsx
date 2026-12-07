import type {Metadata} from 'next'
import Link from 'next/link'
import {CATEGORIES_QUERY, POSTS_QUERY} from '@cms/queries'
import {breadcrumbNode, businessNode, websiteNode} from '@cms/structured-data'
import {PostCard} from '@/components/PostCard'
import {Breadcrumbs, JsonLd} from '@/components/ui'
import {sanityFetch} from '@/lib/data'
import {asSettingsLike, getSettings} from '@/lib/site'
import type {PostCard as PostCardT} from '@/lib/types'

export const revalidate = 60

type Cat = {_id: string; title: string; slug: string; description?: string; postCount: number}

export async function generateMetadata(): Promise<Metadata> {
  const [s, posts] = await Promise.all([getSettings(), sanityFetch<PostCardT[]>(POSTS_QUERY, {start: 0, end: 1})])
  const title = (s.seoDefaults?.titleTemplate || '%s').replace('%s', 'Tattoo & Piercing Blog')
  return {
    title: {absolute: title},
    description: 'Tattoo ideas, aftercare guides, first-tattoo advice and piercing tips from Godz Ink Tattoos & Piercings, Noida.',
    alternates: {canonical: `${s.siteUrl}/blog/`},
    // An empty blog index is thin content – keep it out of the index until the first post is live.
    robots: posts.length ? 'index, follow' : 'noindex, follow',
  }
}

export default async function BlogIndex() {
  const [settings, posts, categories] = await Promise.all([
    getSettings(),
    sanityFetch<PostCardT[]>(POSTS_QUERY, {start: 0, end: 24}),
    sanityFetch<Cat[]>(CATEGORIES_QUERY),
  ])
  const s = asSettingsLike(settings)
  const url = `${settings.siteUrl}/blog/`
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            businessNode(s),
            websiteNode(s),
            {'@type': 'CollectionPage', '@id': `${url}#webpage`, url, name: 'Blog', isPartOf: {'@id': `${settings.siteUrl}/#website`}},
            breadcrumbNode(s, [{name: 'Blog', path: '/blog/'}], url),
          ],
        }}
      />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{name: 'Blog', href: '/blog/'}]} />
          <p className="eyebrow">The Godz Ink Journal</p>
          <h1>Tattoo & Piercing Blog</h1>
          <p className="hero__sub">Ideas, meanings, aftercare and honest advice from the studio.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {categories.length > 0 && (
            <nav aria-label="Blog categories" className="chips">
              {categories.map((c) => (
                <Link key={c._id} href={`/blog/category/${c.slug}/`} className="chip">
                  {c.title}
                  {c.postCount ? <span>{c.postCount}</span> : null}
                </Link>
              ))}
            </nav>
          )}
          {posts.length ? (
            <div className="post-grid">
              {posts.map((p) => (
                <PostCard key={p._id} post={p} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <h2>First articles coming soon</h2>
              <p>We’re writing guides on tattoo aftercare, first-tattoo nerves, styles and piercing. Meanwhile, browse our styles or book a chat with the studio.</p>
              <div className="actions actions--center">
                <Link className="btn btn--primary" href="/find-your-style/">
                  Find your style
                </Link>
                <Link className="btn btn--ghost" href="/contact/">
                  Contact us
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
