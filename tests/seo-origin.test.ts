import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

// The canonical origin is written in several places. A mismatch sends search engines to another host, as happened
// until December 2026, when every canonical, hreflang and sitemap URL named a host that returned 404.
const productionOrigin = 'https://junnotdaniel.vercel.app'
const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const siteOrigins = (text: string) => [...new Set(text.match(/https:\/\/[a-z0-9-]+\.vercel\.app/g) ?? [])]

describe('canonical origin', () => {
  it.each(['src/i18n/config.ts', 'public/robots.txt', 'public/sitemap.xml', '.env.example', 'Dockerfile', 'compose.yaml'])(
    '%s names only the production host',
    (path) => expect(siteOrigins(read(path))).toEqual([productionOrigin]),
  )
})
