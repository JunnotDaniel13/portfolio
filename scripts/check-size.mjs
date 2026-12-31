import { readdir, readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { gzipSync } from 'node:zlib'

const root = process.cwd()
const assets = path.join(root, '.output', 'public', 'assets')
const files = (await readdir(assets)).filter((file) => file.endsWith('.js'))
const sizes = new Map()
for (const file of files) sizes.set(file, gzipSync(await readFile(path.join(assets, file)), { level: 9 }).byteLength)
function one(prefix) {
  const matches = files.filter((file) => file.startsWith(prefix))
  if (matches.length !== 1) throw new Error(`Expected one ${prefix}*.js asset, found: ${matches.join(', ') || 'none'}`)
  return matches[0]
}
const entry = one('index-')
const contact = one('ContactForm-')
// Everything a page downloads before it is interactive: the entry, its route chunk, its copy, and every chunk those
// import statically. Shared chunks are followed so that splitting code cannot hide bytes from this gate.
async function firstLoad(roots) {
  const seen = new Set()
  const queue = [...roots]
  while (queue.length) {
    const file = queue.pop()
    if (seen.has(file)) continue
    seen.add(file)
    const code = await readFile(path.join(assets, file), 'utf8')
    for (const [, dependency] of code.matchAll(/(?:from|import)\s*["'`]\.\/([^"'`]+\.js)["'`]/g)) queue.push(dependency)
  }
  return { chunks: [...seen], bytes: [...seen].reduce((sum, file) => sum + sizes.get(file), 0) }
}
const pages = {}
for (const locale of ['en', 'fr']) {
  pages[`home ${locale}`] = await firstLoad([entry, one('_-_locale_-'), one(`${locale}-`), one(`work.${locale}-`)])
  pages[`seo ${locale}`] = await firstLoad([entry, one('seo-'), one(`${locale}-`), one(`seo.${locale}-`)])
}
for (const [name, { bytes, chunks }] of Object.entries(pages)) console.log(`first load (${name}): ${bytes} bytes gz = ${chunks.join(' + ')}`)
console.log(`lazy contact: ${sizes.get(contact)} bytes gz (${contact})`)
for (const { bytes } of Object.values(pages)) if (bytes > 130_000) throw new Error(`First-load JS gate failed: ${bytes} > 130000 bytes gz`)
if (sizes.get(contact) > 45_000) throw new Error(`Contact chunk gate failed: ${sizes.get(contact)} > 45000 bytes gz`)

for (const [file, cap] of [['bricolage-latin-wght-normal.woff2', 45 * 1024], ['instrument-latin-wght-normal.woff2', 30 * 1024]]) {
  const size = (await stat(path.join(root, 'src', 'assets', file))).size
  console.log(`${file}: ${size} bytes`)
  if (size > cap) throw new Error(`${file} exceeds ${cap} bytes`)
}
for (const file of await readdir(path.join(root, 'public', 'images'))) {
  const size = (await stat(path.join(root, 'public', 'images', file))).size
  const isWebp = file.endsWith('.webp')
    // Profile portraits: 220px (hero avatar) and 440px (about). Pulse tour screens: WebP only.
  const cap = file.startsWith('profile-440') ? (isWebp ? 60 : 160) * 1024 : file.startsWith('profile') ? (isWebp ? 30 : 60) * 1024 : 90 * 1024
  if (size > cap) throw new Error(`${file} exceeds ${cap} bytes`)
}
console.log('All JavaScript, font and image size gates passed.')
