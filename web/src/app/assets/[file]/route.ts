import fs from 'node:fs/promises'
import path from 'node:path'
import {ASSET_DIR} from '@/lib/local-dataset'

/** Serves the migrated images (local content mode only – in Sanity mode images come from cdn.sanity.io). */
const TYPES: Record<string, string> = {'.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml'}

export async function GET(_req: Request, {params}: {params: Promise<{file: string}>}) {
  const {file} = await params
  const type = TYPES[path.extname(file).toLowerCase()]
  if (!/^[\w.-]+$/.test(file) || !type) return new Response('Not found', {status: 404})
  try {
    const data = await fs.readFile(path.join(ASSET_DIR, file))
    return new Response(new Uint8Array(data), {headers: {'Content-Type': type, 'Cache-Control': 'public, max-age=31536000, immutable'}})
  } catch {
    return new Response('Not found', {status: 404})
  }
}
