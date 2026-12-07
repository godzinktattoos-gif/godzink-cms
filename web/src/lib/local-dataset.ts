import 'server-only'
import fs from 'node:fs'
import path from 'node:path'
import {evaluate, parse} from 'groq-js'
import {imageSize} from 'image-size'
import {seedDocuments} from '@seed'

/**
 * Offline content source: the migrated WordPress content (scripts/seed-data.ts)
 * turned into a Sanity-shaped dataset, so the real GROQ queries run unchanged.
 */
export const ASSET_DIR = path.join(process.cwd(), '..', 'migration', 'assets')

type Obj = Record<string, unknown>
let cache: Obj[] | null = null

function buildDataset(): Obj[] {
  const assets = new Map<string, Obj>()

  const assetFor = (file: string) => {
    const id = `image-local-${file.replace(/[^a-zA-Z0-9]/g, '')}`
    if (!assets.has(file)) {
      let width = 1080
      let height = 1350
      try {
        const size = imageSize(fs.readFileSync(path.join(ASSET_DIR, file)))
        width = size.width ?? width
        height = size.height ?? height
      } catch {
        /* keep defaults */
      }
      assets.set(file, {
        _id: id,
        _type: 'sanity.imageAsset',
        url: `/assets/${file}`,
        originalFilename: file,
        metadata: {dimensions: {width, height, aspectRatio: width / height}},
      })
    }
    return id
  }

  const finalize = (node: unknown, keyPath: string): unknown => {
    if (Array.isArray(node)) {
      return node.map((item, i) => {
        const v = finalize(item, `${keyPath}.${i}`)
        if (v && typeof v === 'object' && !Array.isArray(v) && !(v as Obj)._key) (v as Obj)._key = `k${i}`
        return v
      })
    }
    if (node && typeof node === 'object') {
      const out: Obj = {}
      for (const [k, v] of Object.entries(node as Obj)) if (k !== '_upload') out[k] = finalize(v, `${keyPath}.${k}`)
      const upload = (node as Obj)._upload
      if (typeof upload === 'string') out.asset = {_type: 'reference', _ref: assetFor(upload)}
      return out
    }
    return node
  }

  const now = new Date().toISOString()
  const docs = seedDocuments.map((d) => ({_createdAt: now, _updatedAt: now, ...(finalize(d, d._id) as Obj)}))
  return [...docs, ...assets.values()]
}

export async function localFetch<T>(query: string, params: Record<string, unknown> = {}): Promise<T> {
  if (!cache || process.env.NODE_ENV === 'development') cache = buildDataset()
  const tree = parse(query, {params})
  const result = await evaluate(tree, {dataset: cache, params, timestamp: new Date()})
  return (await result.get()) as T
}
