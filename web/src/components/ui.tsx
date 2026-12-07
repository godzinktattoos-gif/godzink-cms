import Link from 'next/link'
import type {ReactNode} from 'react'
import {imgSrc, linkHref} from '@/lib/site'
import type {ImageValue, LinkValue} from '@/lib/types'

export function Img({
  image,
  width = 1200,
  className,
  priority,
  sizes,
}: {
  image?: ImageValue
  width?: number
  className?: string
  priority?: boolean
  sizes?: string
}) {
  const src = imgSrc(image, width)
  if (!src) return null
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={image?.alt || ''}
      width={image?.width || undefined}
      height={image?.height || undefined}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      sizes={sizes}
    />
  )
}

export function SmartLink({link, className, children}: {link?: LinkValue; className?: string; children?: ReactNode}) {
  if (!link) return null
  const href = linkHref(link)
  const external = /^(https?:|mailto:|tel:)/.test(href)
  const rel = [link.openInNewTab ? 'noopener noreferrer' : '', link.nofollow ? 'nofollow' : ''].filter(Boolean).join(' ') || undefined
  const content = children ?? link.label
  if (external) {
    return (
      <a href={href} className={className} target={link.openInNewTab ? '_blank' : undefined} rel={rel}>
        {content}
      </a>
    )
  }
  return (
    <Link href={href} className={className} target={link.openInNewTab ? '_blank' : undefined}>
      {content}
    </Link>
  )
}

export const Button = ({link, variant = 'primary'}: {link?: LinkValue; variant?: 'primary' | 'ghost'}) =>
  link ? <SmartLink link={link} className={`btn btn--${variant}`} /> : null

export function JsonLd({data}: {data: unknown}) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(data).replace(/</g, '\\u003c')}} />
}

export function SectionHead({eyebrow, heading, intro, as = 'h2', center}: {eyebrow?: string; heading?: string; intro?: string; as?: 'h1' | 'h2'; center?: boolean}) {
  if (!eyebrow && !heading && !intro) return null
  const H = as
  return (
    <header className={`section-head${center ? ' section-head--center' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {heading && <H className="section-title">{heading}</H>}
      {intro && <p className="section-intro">{intro}</p>}
    </header>
  )
}

export function YouTube({url, title}: {url?: string | null; title?: string | null}) {
  const id = url?.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/)?.[1]
  if (!id) return null
  return (
    <div className="video">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title={title || 'Video'}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}

export function Breadcrumbs({items}: {items: {name: string; href: string}[]}) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <ol>
        <li>
          <Link href="/">Home</Link>
        </li>
        {items.map((it, i) => (
          <li key={it.href}>{i === items.length - 1 ? <span aria-current="page">{it.name}</span> : <Link href={it.href}>{it.name}</Link>}</li>
        ))}
      </ol>
    </nav>
  )
}

export const formatDate = (d?: string | null) =>
  d ? new Date(d).toLocaleDateString('en-IN', {day: 'numeric', month: 'long', year: 'numeric'}) : ''
