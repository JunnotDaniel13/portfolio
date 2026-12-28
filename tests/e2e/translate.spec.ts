import { expect, test, type Page } from '@playwright/test'

// Imitates a browser translator (Chrome, Google Translate): each text node is swapped for a <font>,
// including text React adds later. React must never have to remove one of those original text nodes.
async function translate(page: Page) {
  await page.evaluate(() => {
    const swap = () => {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
      const nodes: ChildNode[] = []
      while (walker.nextNode()) {
        const node = walker.currentNode as ChildNode
        if (node.textContent?.trim() && !['SCRIPT', 'STYLE', 'FONT', 'TEXTAREA'].includes(node.parentNode!.nodeName)) nodes.push(node)
      }
      for (const node of nodes) {
        const font = document.createElement('font')
        font.textContent = node.textContent
        node.replaceWith(font)
      }
    }
    swap()
    new MutationObserver(swap).observe(document.body, { childList: true, subtree: true, characterData: true })
  })
}

async function open(page: Page, path: string) {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()) })
  await page.goto(path)
  await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true')
  await page.waitForLoadState('networkidle')
  await translate(page)
  return async () => {
    await page.waitForTimeout(300)
    await expect(page.getByText('Something went wrong')).toHaveCount(0)
    expect(errors.filter((error) => error.includes('Node'))).toEqual([])
  }
}

for (const path of ['/', '/seo']) {
  test(`${path} survives a language switch while translated`, async ({ page }) => {
    const intact = await open(page, path)
    await page.locator('.rail a[hreflang="fr"]').click()
    await expect(page).toHaveURL(/\/fr/)
    await intact()
    await page.locator('.rail a[hreflang="en"]').click()
    await expect(page).not.toHaveURL(/\/fr/)
    await intact()
  })

  test(`${path} survives page changes and contact errors while translated`, async ({ page }) => {
    const intact = await open(page, path)
    await page.locator('[data-contact-form] [type="submit"]').click()
    await intact()
    await page.locator('.rail nav a').last().click()
    await intact()
    await page.locator('.rail nav a').last().click()
    await intact()
  })
}

test('the copy email button survives being translated', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  const intact = await open(page, '/')
  await page.locator('.hero button').click()
  await intact()
  await page.waitForTimeout(2600) // the label switches back
  await intact()
})
