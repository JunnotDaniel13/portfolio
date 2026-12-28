import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { socialImageMeta } from '~/lib/social-meta'

describe('social sharing images', () => {
  it.each([['home', 'en'], ['home', 'fr'], ['seo', 'en'], ['seo', 'fr']] as const)('%s %s points to a 1200×630 PNG that exists', (page, locale) => {
    const url = socialImageMeta(page, locale, 'alt').find((tag) => tag.property === 'og:image')!.content
    const png = readFileSync(new URL(`../public${new URL(url).pathname}`, import.meta.url))
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630])
  })
})
