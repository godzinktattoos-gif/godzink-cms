import 'server-only'
import {createClient, type QueryParams} from '@sanity/client'
import {localFetch} from './local-dataset'

// Also accepts the NEXT_PUBLIC_ names that Vercel's Sanity integration sets.
const env = process.env
const projectId = env.SANITY_PROJECT_ID || env.NEXT_PUBLIC_SANITY_PROJECT_ID || env.SANITY_STUDIO_PROJECT_ID || ''
const dataset = env.SANITY_DATASET || env.NEXT_PUBLIC_SANITY_DATASET || env.SANITY_STUDIO_DATASET || 'production'
const apiVersion = process.env.SANITY_API_VERSION || '2025-10-01'

/** True when a real Sanity project is configured; otherwise the bundled migrated content is used. */
export const usingSanity = /^[a-z0-9-]+$/.test(projectId) && !projectId.startsWith('replace')

const client = usingSanity
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: !process.env.SANITY_READ_TOKEN,
      token: process.env.SANITY_READ_TOKEN || undefined,
      perspective: 'published',
    })
  : null

/**
 * Run a GROQ query from @cms/queries. Same query, same result shape in both modes:
 * - Sanity mode: the Content Lake API (cached for 60s via Next's fetch cache)
 * - Local mode: groq-js over scripts/seed-data.ts with images served from /assets/
 */
export async function sanityFetch<T>(query: string, params: QueryParams = {}): Promise<T> {
  if (client) return client.fetch<T>(query, params, {next: {revalidate: 60}})
  return localFetch<T>(query, params)
}
