/**
 * Studio environment. Values come from `.env` (see `.env.example`).
 * Sanity exposes variables prefixed with SANITY_STUDIO_ to the Studio bundle.
 */
export const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'replace-with-project-id'
export const dataset = process.env.SANITY_STUDIO_DATASET || 'production'
export const apiVersion = process.env.SANITY_STUDIO_API_VERSION || '2025-10-01'

/** Public URL of the website – used for SEO previews, canonical URLs and the "open on site" links. */
export const siteUrl = (process.env.SANITY_STUDIO_SITE_URL || 'https://godzinktattoos.com').replace(/\/$/, '')
