import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const pages = [
  { path: '/seo', lang: 'en', other: '/fr/seo', home: '/' },
  { path: '/fr/seo', lang: 'fr', other: '/seo', home: '/fr' },
] as const

for (const { path, lang, other, home } of pages) {
  test(`${path} has its own metadata, structured data and one h1`, async ({ page }) => {
    await page.goto(path)
    await expect(page.locator('html')).toHaveAttribute('lang', lang)
    await expect(page).toHaveTitle(/SEO.*Junnot Daniel/)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('.rail li a[aria-current]')).toHaveCount(1) // the Portfolio link must not look current
    await expect(page.locator('link[rel=canonical]')).toHaveCount(1)
    expect(new URL(await page.locator('link[rel=canonical]').getAttribute('href') ?? '').pathname).toBe(path)
    for (const [hreflang, target] of [['en', '/seo'], ['fr', '/fr/seo'], ['x-default', '/seo']]) {
      expect(new URL(await page.locator(`link[rel=alternate][hreflang=${hreflang}]`).getAttribute('href') ?? '').pathname).toBe(target)
    }
    const data = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() ?? '')
    expect(data['@graph'].map((node: { '@type': string }) => node['@type'])).toEqual(['Service', 'BreadcrumbList'])
  })

  test(`${path} links to the other language and back to the portfolio`, async ({ page }) => {
    await page.goto(path)
    await page.locator('.rail .lang').click()
    await expect(page).toHaveURL(new RegExp(`${other}$`))
    await expect(page.locator('html')).toHaveAttribute('lang', lang === 'en' ? 'fr' : 'en')
    await page.goto(path)
    await page.locator('.rail').getByRole('link', { name: 'Portfolio' }).click()
    await expect(page).toHaveURL(new RegExp(`:3000${home}$`))
    await page.locator('#about a').click()
    await expect(page).toHaveURL(new RegExp(`${path}$`))
  })

  for (const color of ['light', 'dark'] as const) {
    for (const width of [320, 1280]) {
      test(`axe and reflow ${path} ${color} ${width}px, case studies open`, async ({ page }) => {
        await page.addInitScript((choice) => localStorage.setItem('portfolio-theme', choice), color)
        await page.setViewportSize({ width, height: 800 })
        await page.goto(path)
        await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true')
        await page.locator('details').evaluateAll((nodes) => nodes.forEach((node) => { (node as HTMLDetailsElement).open = true }))
        const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
        expect(results.violations).toEqual([])
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      })
    }
  }
}

test('/en/seo redirects and unknown languages return 404', async ({ request }) => {
  const redirect = await request.get('/en/seo', { maxRedirects: 0 })
  expect(redirect.status()).toBe(301)
  expect(redirect.headers().location).toBe('/seo')
  expect((await request.get('/de/seo')).status()).toBe(404)
})

test('the contact form on /seo validates and completes the honeypot flow', async ({ page }) => {
  await page.goto('/seo')
  await expect(page.locator('form[data-contact-form]')).toHaveAttribute('data-form-hydrated', 'true')
  await page.getByRole('button', { name: 'Send message' }).click()
  await expect(page.locator('#contact-name')).toBeFocused()
  await page.locator('#contact-name').fill('Alex Martin')
  await page.locator('#contact-email').fill('alex@example.com')
  await page.locator('#contact-message').fill('This is a complete test message.')
  await page.locator('#contact-website').fill('spam', { force: true })
  await page.getByRole('button', { name: 'Send message' }).click()
  await expect(page.locator('#contact-status')).toContainText('Thank you')
})
