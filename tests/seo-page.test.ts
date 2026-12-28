import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { seoPath, siteOrigin } from '~/i18n/config'
import { seo as en } from '~/locales/seo.en'
import { seo as fr } from '~/locales/seo.fr'

// Same keys, same array lengths, same case-study ids: a study added in one language only fails here.
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape)
  if (typeof value === 'object' && value !== null) return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, key === 'id' ? child : shape(child)]))
  return typeof value
}
const strings = (value: unknown): string[] => typeof value === 'string' ? [value] : typeof value === 'object' && value !== null ? Object.values(value).flatMap(strings) : []

describe('SEO page copy', () => {
  it('has the same structure in English and French, with no empty text', () => {
    expect(shape(fr)).toEqual(shape(en))
    for (const text of [...strings(en), ...strings(fr)]) expect(text.trim()).not.toBe('')
  })

  it.each([['en', en], ['fr', fr]] as const)('%s title and description fit in search results', (_, copy) => {
    expect(copy.title.length).toBeLessThanOrEqual(60)
    expect(copy.description.length).toBeGreaterThanOrEqual(70)
    expect(copy.description.length).toBeLessThanOrEqual(160)
  })

  it('reports the same before and after figures in both languages', () => {
    const figures = (copy: typeof en) => copy.cases.items.map((study) => study.table?.rows.map(({ before, after }) => [before, after].filter((value) => /^\d+$/.test(value))))
    expect(figures(fr)).toEqual(figures(en))
  })

  it('is listed in the sitemap in both languages', () => {
    const sitemap = readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8')
    for (const locale of ['en', 'fr'] as const) expect(sitemap).toContain(`<loc>${siteOrigin}${seoPath(locale)}</loc>`)
  })
})
