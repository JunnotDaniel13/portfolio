import versions from '~/data/image-versions.json'

/** `/images/<file>?v=<content hash>`: immutable-cacheable, yet a changed image gets a new URL. */
export function imageUrl(file: string) {
  const version = (versions as Record<string, string>)[file]
  return version ? `/images/${file}?v=${version}` : `/images/${file}`
}
