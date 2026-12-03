/**
 * Import the migrated Godz Ink WordPress content into Sanity.
 *
 *   npm run import:wordpress                 # create documents that don't exist yet (safe to re-run)
 *   npm run import:wordpress -- --replace    # overwrite documents with the seed version
 *   npm run import:wordpress -- --dry-run    # show what would happen, write nothing
 *
 * Runs with your logged-in Sanity user (`npx sanity login`), so no API token is needed.
 */
import {createReadStream, existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import path from 'node:path'
import {getCliClient} from 'sanity/cli'
import {seedDocuments} from './seed-data'

const args = process.argv.slice(2)
const DRY_RUN = args.includes('--dry-run')
const REPLACE = args.includes('--replace')
const ASSET_DIR = path.resolve(process.cwd(), 'migration', 'assets')

const client = getCliClient({apiVersion: '2025-10-01'})

type Json = unknown
type Obj = Record<string, Json>

/** Collect every file referenced with `_upload` anywhere in the seed. */
function collectUploads(node: Json, out = new Set<string>()): Set<string> {
  if (Array.isArray(node)) node.forEach((n) => collectUploads(n, out))
  else if (node && typeof node === 'object') {
    const o = node as Obj
    if (typeof o._upload === 'string') out.add(o._upload)
    Object.values(o).forEach((v) => collectUploads(v, out))
  }
  return out
}

/** Replace `_upload` markers with asset references and give every array object a stable `_key`. */
function finalize(node: Json, assets: Map<string, string>, keyPath = ''): Json {
  if (Array.isArray(node)) {
    return node.map((item, i) => {
      const next = finalize(item, assets, `${keyPath}[${i}]`)
      if (next && typeof next === 'object' && !Array.isArray(next) && !(next as Obj)._key) {
        ;(next as Obj)._key = createHash('sha1').update(`${keyPath}[${i}]`).digest('hex').slice(0, 12)
      }
      return next
    })
  }
  if (node && typeof node === 'object') {
    const o: Obj = {}
    for (const [k, v] of Object.entries(node as Obj)) {
      if (k === '_upload') continue
      o[k] = finalize(v, assets, `${keyPath}.${k}`)
    }
    const upload = (node as Obj)._upload
    if (typeof upload === 'string') {
      const assetId = assets.get(upload)
      if (!assetId) throw new Error(`Asset not uploaded: ${upload}`)
      o.asset = {_type: 'reference', _ref: assetId}
    }
    return o
  }
  return node
}

async function uploadAssets(files: Set<string>) {
  const map = new Map<string, string>()
  const missing = [...files].filter((f) => !existsSync(path.join(ASSET_DIR, f)))
  if (missing.length) throw new Error(`Missing files in migration/assets: ${missing.join(', ')}`)

  let i = 0
  for (const file of files) {
    i++
    if (DRY_RUN) {
      map.set(file, `image-dryrun-${i}`)
      continue
    }
    // Sanity de-duplicates identical files, so re-running never creates duplicates.
    const asset = await client.assets.upload('image', createReadStream(path.join(ASSET_DIR, file)), {filename: file})
    map.set(file, asset._id)
    process.stdout.write(`\r  uploaded ${i}/${files.size} images`)
  }
  if (!DRY_RUN) process.stdout.write('\n')
  return map
}

async function main() {
  const {projectId, dataset} = client.config()
  console.log(`\nGodz Ink → Sanity (${projectId}/${dataset})${DRY_RUN ? '  [dry run]' : ''}${REPLACE ? '  [replace]' : ''}\n`)

  const files = collectUploads(seedDocuments)
  console.log(`• ${files.size} images, ${seedDocuments.length} documents`)
  const assets = await uploadAssets(files)

  const docs = seedDocuments.map((d) => finalize(d, assets) as Obj & {_id: string; _type: string})

  const existing = new Set<string>(await client.fetch('*[_id in $ids]._id', {ids: docs.map((d) => d._id)}))
  const toWrite = REPLACE ? docs : docs.filter((d) => !existing.has(d._id))
  const counts = toWrite.reduce<Record<string, number>>((acc, d) => ({...acc, [d._type]: (acc[d._type] || 0) + 1}), {})
  console.log(`• ${toWrite.length} documents to ${REPLACE ? 'create/replace' : 'create'} (${existing.size} already exist${REPLACE ? '' : ' – skipped'})`)
  console.table(counts)

  if (DRY_RUN || !toWrite.length) return

  const tx = client.transaction()
  for (const d of toWrite) (REPLACE ? tx.createOrReplace(d) : tx.createIfNotExists(d))
  await tx.commit({visibility: 'async'})
  console.log('\n✔ Import complete. Open the Studio (npm run dev) and review Site settings first.\n')
}

main().catch((err) => {
  console.error('\n✖ Import failed:', err.message)
  process.exit(1)
})
