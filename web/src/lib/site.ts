import 'server-only'
import {cache} from 'react'
import type {Metadata} from 'next'
import {SETTINGS_QUERY} from '@cms/queries'
import {pathFor} from '@cms/paths'
import {resolveMeta} from '@cms/seo'
import type {DocLike, SettingsLike} from '@cms/structured-data'
import {sanityFetch} from './data'
import type {LinkValue, ImageValue, Settings} from './types'

export const getSettings = cache(async () => {
  const s = await sanityFetch<Settings | null>(SETTINGS_QUERY)
  if (!s) throw new Error('Site settings are missing – run the import or create them in the Studio.')
  return s
})

export function linkHref(link?: LinkValue | null): string {
  if (!link) return '#'
  if (link.linkType === 'internal' && link.internal) {
    return pathFor({_type: link.internal._type, slug: link.internal.slug, serviceType: link.internal.serviceType})
  }
  return link.href || '#'
}

/** Sanity CDN images get resized/converted on the fly; local images are served as-is. */
export function imgSrc(image?: ImageValue | null, width?: number): string | undefined {
  const url = image?.url
  if (!url) return undefined
  if (url.startsWith('https://cdn.sanity.io') && width) return `${url}?w=${width}&auto=format&fit=max&q=80`
  return url
}

export const youtubeId = (url?: string | null) => url?.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/)?.[1]

export const whatsappHref = (s: Settings, text?: string) =>
  s.whatsappNumber ? `https://wa.me/${s.whatsappNumber}?text=${encodeURIComponent(text || s.whatsappMessage || 'Hi')}` : undefined

/** Convert lib/seo.ts output into Next.js Metadata. */
export function toMetadata(settings: Settings, doc: DocLike): Metadata {
  const m = resolveMeta(settings as never, doc as never)
  return {
    metadataBase: new URL(settings.siteUrl || 'https://godzinktattoos.com'),
    title: {absolute: m.title},
    description: m.description,
    alternates: {canonical: m.canonical},
    robots: m.robots,
    openGraph: {...m.openGraph, images: m.openGraph.images},
    twitter: m.twitter,
    verification: {google: m.verification.google, other: m.verification.bing ? {'msvalidate.01': m.verification.bing} : undefined},
    icons: settings.favicon ? {icon: settings.favicon} : undefined,
  }
}

export const asSettingsLike = (s: Settings) => s as unknown as SettingsLike
