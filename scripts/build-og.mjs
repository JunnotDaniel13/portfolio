// Builds the 1200×630 social sharing images in public/og/. Run `npm run build:og` after changing the text.
import { mkdirSync, readFileSync } from 'node:fs'
import { chromium } from '@playwright/test'

const font = (name) => readFileSync(new URL(`../src/assets/${name}`, import.meta.url)).toString('base64')
const display = font('bricolage-latin-wght-normal.woff2')
const body = font('instrument-latin-wght-normal.woff2')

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
    @font-face { font-family: Display; src: url(data:font/woff2;base64,${display}); font-weight: 200 800 }
    @font-face { font-family: Body; src: url(data:font/woff2;base64,${body}); font-weight: 400 700 }
    body { margin: 0; width: 1200px; height: 630px; display: grid; grid-template-columns: 1fr 250px; background: #eef1f9; color: #0f1736; font-family: Body }
    main { box-sizing: border-box; height: 630px; padding: 72px 56px 64px 72px; display: flex; flex-direction: column; justify-content: space-between }
    p { margin: 0; font-size: 28px; font-weight: 600; color: #2636c4 }
    h1 { margin: 0; font: 750 70px/1.04 Display; letter-spacing: -0.03em; text-wrap: balance }
    footer { display: flex; justify-content: space-between; font-size: 26px; font-weight: 600 }
    footer span:last-child { color: #545d80; font-weight: 400 }
    aside { display: grid; grid-template-rows: repeat(5, 1fr) }
    aside i:nth-child(1) { background: #fff } aside i:nth-child(2) { background: #cdd6fb } aside i:nth-child(3) { background: #2f42cf; box-shadow: inset 14px 0 #ffb224 } aside i:nth-child(4) { background: #1c2788 } aside i:nth-child(5) { background: #0f1736 }
  </style>
  <main><p>${kicker}</p><h1>${heading}</h1><footer><span>Jerenason Junnot Daniel</span><span>junnotdaniel.vercel.app</span></footer></main><aside><i></i><i></i><i></i><i></i><i></i></aside>`)
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: `public/og/${name}.png` })
}
await browser.close()
console.log('Sharing images written to public/og/')
