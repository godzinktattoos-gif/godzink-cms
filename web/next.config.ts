import path from 'node:path'
import type {NextConfig} from 'next'

const repoRoot = path.join(__dirname, '..')

const nextConfig: NextConfig = {
  // Match the old WordPress permalinks (/about-us/, /contact/) so rankings and backlinks carry over.
  trailingSlash: true,
  // The site imports shared code from the CMS repo root (../lib, ../scripts/seed-data.ts).
  turbopack: {root: repoRoot},
  outputFileTracingRoot: repoRoot,
  outputFileTracingIncludes: {'/**': ['../migration/assets/**']},
  images: {unoptimized: true},
  poweredByHeader: false,
}

export default nextConfig
