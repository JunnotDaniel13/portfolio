import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const tags = ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']

for (const [path, lang] of [['/recommendation', 'en'], ['/fr/recommendation', 'fr']] as const) {
  test(`${path} shows the whole letter in its original wording, without the signer's private contacts`, async ({ page, request }) => {
    await page.goto(path)
    await expect(page.locator('html')).toHaveAttribute('lang', lang)
    await expect(page.locator('h1')).toHaveCount(1)
    const letter = page.locator('article.paper')
    await expect(letter).toHaveAttribute('lang', 'en')
    await expect(letter.locator('li')).toHaveCount(5)
    await expect(letter).toContainText('Arvish Mungur')
    await expect(letter).toContainText('Technical Lead')
    const html = await (await request.get(path)).text()
    // Generic patterns on purpose: the test must not contain the private values it guards against.
    const body = html.slice(html.indexOf('<article class="paper"'), html.indexOf('</article>'))
    expect(body.length).toBeGreaterThan(500)
    expect(body).not.toMatch(/\+\d[\d ]{6,}\d|[\w.+-]+@[\w-]+\.\w+/)
    const pdf = await request.get('/Junnot-Daniel-Recommendation-Solar-Transit.pdf')
    expect(pdf.status()).toBe(200)
    expect(new URL(await page.locator('link[rel=canonical]').getAttribute('href') ?? '').pathname).toBe(path)
  })

  for (const color of ['light', 'dark'] as const) {
    for (const width of [320, 1280]) {
      test(`axe and reflow ${path} ${color} ${width}px`, async ({ page }) => {
        await page.addInitScript((choice) => localStorage.setItem('portfolio-theme', choice), color)
        await page.setViewportSize({ width, height: 800 })
        await page.goto(path)
        expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations).toEqual([])
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      })
    }
  }
}

test('/en/recommendation redirects', async ({ request }) => {
  const redirect = await request.get('/en/recommendation', { maxRedirects: 0 })
  expect(redirect.status()).toBe(301)
  expect(redirect.headers().location).toBe('/recommendation')
})

test('the Pulse screens switch by click and arrow keys, with and without JavaScript', async ({ browser }) => {
  for (const javaScriptEnabled of [true, false]) {
    const context = await browser.newContext({ javaScriptEnabled })
    const page = await context.newPage()
    await page.goto(new URL('/', test.info().project.use.baseURL).href)
    await expect(page.locator('.shot-overview')).toBeVisible()
    await page.locator('label[for=screen-users]').click()
    await expect(page.locator('.shot-users')).toBeVisible()
    await expect(page.locator('.shot-overview')).toBeHidden()
    await page.locator('#screen-users').focus()
    await page.keyboard.press('ArrowRight')
    await expect(page.locator('.shot-team')).toBeVisible()
    await context.close()
  }
})

test('every stack layer in the hero leads to its experience block', async ({ page }) => {
  await page.goto('/')
  const links = page.locator('.stack a')
  await expect(links).toHaveCount(5)
  for (const href of await links.evaluateAll((anchors) => anchors.map((a) => a.getAttribute('href')!))) {
    await expect(page.locator(href)).toHaveCount(1)
  }
  await expect(page.locator('.depth li')).toHaveCount(6) // no experience bullet lost or repeated
})

test('the sidebar fits without horizontal or vertical overflow, in either language', async ({ page }) => {
  for (const path of ['/', '/fr', '/seo', '/fr/seo']) {
    for (const width of [1100, 1280, 1440]) {
      await page.setViewportSize({ width, height: 800 })
      await page.goto(path)
      const header = page.locator('.rail')
      expect(await header.evaluate((node) => node.scrollWidth <= node.clientWidth && node.scrollHeight <= node.clientHeight), `${path} ${width}`).toBe(true)
      expect((await header.boundingBox())!.width, `${path} ${width}`).toBe(240)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    }
  }
})

test('no section heading spills out of its column at laptop widths', async ({ page }) => {
  for (const path of ['/', '/fr', '/seo', '/fr/seo']) {
    for (const width of [1100, 1280, 1366]) {
      await page.setViewportSize({ width, height: 800 })
      await page.goto(path)
      const spilled = await page.locator('h2').evaluateAll((nodes) => nodes.filter((node) => node.scrollWidth > node.clientWidth + 1).map((node) => node.textContent))
      expect(spilled, `${path} ${width}`).toEqual([])
    }
  }
})

test('the five work areas from the letter are listed in both languages, with working links', async ({ page }) => {
  for (const path of ['/', '/fr']) {
    await page.goto(path)
    await expect(page.locator('.company-card')).toHaveCount(5)
    await expect(page.locator('.company')).toContainText('PVGIS')
    await expect(page.locator('.company-card a')).toHaveAttribute('href', `https://pvgis.com/${path === '/' ? 'en' : 'fr'}`)
    await expect(page.locator('.company-source a')).toHaveAttribute('href', path === '/' ? '/recommendation' : '/fr/recommendation')
  }
})

test('SheetCompass is shown with its screenshot and live link in both languages', async ({ page }) => {
  for (const path of ['/', '/fr']) {
    await page.goto(path)
    await expect(page.locator('.compass a')).toHaveAttribute('href', 'https://sheetcompass.com/')
    await page.locator('.compass img').scrollIntoViewIfNeeded()
    await expect.poll(() => page.locator('.compass img').evaluate((node: HTMLImageElement) => node.naturalWidth)).toBeGreaterThan(0)
  }
})

test('the sidebar highlight returns to the first section at the top of the page', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true')
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await expect(page.locator('.rail a[aria-current]')).not.toHaveText('Work')
  await page.evaluate(() => window.scrollTo(0, 0))
  await expect(page.locator('.rail a[aria-current]')).toHaveText('Work')
})

test('menu, project text and pages stay accessible (no form submission)', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 })
  await page.goto('/fr')
  await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true')
  await page.getByRole('button', { name: 'Menu' }).click()
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations).toEqual([])
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true')
  await expect(page.locator('.proj-about p')).toHaveCount(3)
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations).toEqual([])
})
