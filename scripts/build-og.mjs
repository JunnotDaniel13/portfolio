// Builds the 1200×630 social sharing images in public/og/. Run `npm run build:og` after changing the text.
import { mkdirSync, readFileSync } from 'node:fs'
import { chromium } from '@playwright/test'

const font = (name) => readFileSync(new URL(`../src/assets/${name}`, import.meta.url)).toString('base64')
const sans = font('geist-latin-wght-normal.woff2')
const mono = font('geist-mono-latin-wght-normal.woff2')

const images = {
  'home-en': ['Full-stack JavaScript developer', 'From the database to the browser.'],
  'home-fr': ['Développement JavaScript full-stack', 'De la base de données au navigateur.'],
  'seo-en': ['Technical SEO for React and Next.js', 'Technical SEO audits, fixed in the code and checked afterwards.'],
  'seo-fr': ['SEO technique pour React et Next.js', 'Des audits SEO techniques, corrigés dans le code, puis vérifiés.'],
}

mkdirSync('public/og', { recursive: true })
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH })
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
for (const [name, [kicker, heading]] of Object.entries(images)) {
  await page.setContent(`<style>
    @font-face { font-family: Geist; src: url(data:font/woff2;base64,${sans}); font-weight: 100 900 }
    @font-face { font-family: GeistMono; src: url(data:font/woff2;base64,${mono}); font-weight: 100 900 }
    body { margin: 0; width: 1200px; height: 630px; box-sizing: border-box; padding: 80px; display: flex; flex-direction: column; justify-content: space-between; background: #0b0d12; color: #e8eaf0; font-family: Geist; border-top: 12px solid #5eead4 }
    p { margin: 0; font: 26px GeistMono; color: #9aa3b5 }
    .kicker { color: #5eead4 }
    h1 { margin: 0; font-size: 68px; line-height: 1.12; letter-spacing: -0.02em; max-width: 1000px; text-wrap: balance }
    footer { display: flex; justify-content: space-between; font-size: 30px; font-weight: 600 }
  </style>
  <p class="kicker">${kicker}</p><h1>${heading}</h1><footer><span>Jerenason Junnot Daniel</span><p>junnotdaniel.vercel.app</p></footer>`)
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: `public/og/${name}.png` })
}
await browser.close()
console.log('Sharing images written to public/og/')
