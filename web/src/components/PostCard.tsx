import Link from 'next/link'
import {pathFor} from '@cms/paths'
import type {PostCard as PostCardT} from '@/lib/types'
import {Img, formatDate} from './ui'

export function PostCard({post}: {post: PostCardT}) {
  const href = pathFor({_type: 'post', slug: post.slug})
  return (
    <article className="post-card">
      <Link href={href} className="post-card__media" tabIndex={-1} aria-hidden>
        <Img image={post.mainImage} width={800} />
      </Link>
      <div className="post-card__body">
        {post.categories?.[0] && <p className="eyebrow">{post.categories[0].title}</p>}
        <h3>
          <Link href={href}>{post.title}</Link>
        </h3>
        {post.excerpt && <p>{post.excerpt}</p>}
        <p className="meta">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          {post.readingTime ? ` · ${post.readingTime} min read` : ''}
        </p>
      </div>
    </article>
  )
}
