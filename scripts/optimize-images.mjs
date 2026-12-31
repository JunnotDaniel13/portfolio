import { createHash } from 'node:crypto'
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const root = process.cwd()
const output = path.join(root, 'public', 'images')
await mkdir(output, { recursive: true })
// Screens of the Pulse demo, shown in the project tour. WebP only.
const screens = ['overview', 'users', 'team', 'billing', 'command', 'dark']

const encoders = {
  webp: (image, quality) => image.clone().webp({ quality }).toBuffer(),
  jpg: (image, quality) => image.clone().jpeg({ quality, mozjpeg: true }).toBuffer(),
  png: (image, quality) => image.clone().png({ palette: true, quality, effort: 8 }).toBuffer(),
}

async function writeCapped(image, target, format, cap) {
  let quality = format === 'webp' ? 76 : 82
  let buffer
  while (quality >= 24) {
    buffer = await encoders[format](image, quality)
    if (buffer.byteLength <= cap) break
    quality -= 4
  }
  if (!buffer || buffer.byteLength > cap) throw new Error(`Could not keep ${target} under ${cap} bytes`)
  await writeFile(target, buffer) // write the capped buffer as-is; re-encoding it through sharp would discard the cap
  return buffer.byteLength
}

const written = []
async function emit(image, name, ext, webpCap, fallbackCap) {
  for (const [format, cap] of [['webp', webpCap], [ext, fallbackCap]]) {
    const target = path.join(output, `${name}.${format}`)
    const size = await writeCapped(image, target, format, cap)
    written.push(target)
    console.log(`${path.basename(target)}: ${size} bytes`)
  }
}

for (const screen of screens) {
  for (const width of [720, 1440]) {
    const height = Math.round(width * 10 / 16)
    const image = sharp(path.join(root, 'assets-src', 'projects', 'pulse-tour', `${screen}.png`)).resize(width, height, { fit: 'cover', position: 'top' })
    const target = path.join(output, `pulse-${screen}-${width}.webp`)
    console.log(`${path.basename(target)}: ${await writeCapped(image, target, 'webp', 90 * 1024)} bytes`)
    written.push(target)
  }
}

for (const width of [720, 1440]) {
  const image = sharp(path.join(root, 'assets-src', 'projects', 'sheetcompass', 'home.png')).resize(width, Math.round(width * 10 / 16))
  const target = path.join(output, `sheetcompass-home-${width}.webp`)
  console.log(`${path.basename(target)}: ${await writeCapped(image, target, 'webp', 90 * 1024)} bytes`)
  written.push(target)
}

const profileSource = path.join(root, 'assets-src', 'profile.png')
await emit(sharp(profileSource).resize(220, 220, { fit: 'cover' }), 'profile', 'png', 30 * 1024, 60 * 1024)
await emit(sharp(profileSource).resize(440, 440, { fit: 'cover' }), 'profile-440', 'png', 60 * 1024, 160 * 1024)

const files = await Promise.all(written.map((file) => stat(file)))
if (files.some((file) => file.size === 0)) throw new Error('An optimized image is empty')

// Stable filenames + a content hash per file. Components request `/images/<file>?v=<hash>`, so the files can be
// cached for a year as immutable and a changed image still gets a new URL.
const versions = {}
for (const file of written.sort()) {
  versions[path.basename(file)] = createHash('sha256').update(await readFile(file)).digest('hex').slice(0, 10)
}
await writeFile(path.join(root, 'src', 'data', 'image-versions.json'), `${JSON.stringify(versions, null, 2)}\n`)
