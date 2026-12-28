// Copy for /seo. Kept out of en.ts so the home page does not download it.
// Every figure comes from a dated audit or commit. Do not add results that were not measured.
export type CaseStudy = {
  id: string
  name: string
  kind: string
  href?: string
  overview: string
  table?: { caption: string; rows: { label: string; before: string; after: string }[] }
  blocks: { title: string; items: string[] }[]
}

export type SeoCopy = {
  title: string
  description: string
  breadcrumb: string
  hero: { status: string; heading: string; lede: string; ask: string; cases: string; promise: string }
  nav: { services: string; method: string; cases: string; tools: string; why: string; contact: string }
  services: { heading: string; meta: string; items: { title: string; body: string }[]; excluded: string }
  method: { heading: string; meta: string; steps: { title: string; body: string }[] }
  cases: { heading: string; meta: string; intro: string; measure: string; before: string; after: string; details: string; visit: string; items: CaseStudy[] }
  tools: { heading: string; meta: string; groups: { title: string; items: string[] }[]; ai: string }
  why: { heading: string; meta: string; items: { title: string; body: string }[] }
  contact: { heading: string; meta: string; intro: string }
}

export const seo: SeoCopy = {
  title: 'Technical SEO for React & Next.js Sites | Junnot Daniel',
  description: 'Technical SEO audits and fixes by a web developer. I find what stops Google from reading your site, fix it in the code and show you the check.',
  breadcrumb: 'Technical SEO',
  hero: {
    status: 'Technical SEO Specialist | SEO Audits & Implementation | React & Next.js',
    heading: 'Technical SEO audits, fixed in the code and checked afterwards.',
    lede: 'I’m a web developer who works on technical SEO. I find what stops Google from reading or understanding your site, fix it in the code, and show you the check before and after.',
    ask: 'Ask about your site',
    cases: 'See the case studies',
    promise: 'I don’t guarantee rankings or traffic. Nobody honestly can.',
  },
  nav: { services: 'Services', method: 'Method', cases: 'Case studies', tools: 'Tools', why: 'Why me', contact: 'Contact' },
  services: {
    heading: 'Services',
    meta: 'What I do',
    items: [
      { title: 'Technical SEO audit', body: 'Indexing, canonicals, sitemap, robots.txt, internal links, titles and structured data. You get a ranked list of problems, with the evidence for each one.' },
      { title: 'SEO fixes in the code', body: 'I make the agreed changes myself instead of leaving you a report to pass on. You approve each change before it goes live.' },
      { title: 'React and Next.js SEO', body: 'Pages that arrive with their content already in the HTML, the right title and canonical on every route, a correct sitemap and real 404 pages.' },
      { title: 'Speed and Core Web Vitals', body: 'Slow loading, layout shifts, heavy images and caching, measured before and after on the same pages.' },
    ],
    excluded: 'Not offered: link building, ranking guarantees and bulk content.',
  },
  method: {
    heading: 'How I work',
    meta: '6 steps',
    steps: [
      { title: 'Understand', body: 'Your site, your goals, and what you have already noticed.' },
      { title: 'Audit', body: 'A crawl, a speed test and, if you give me access, your Search Console data.' },
      { title: 'Investigate', body: 'I check findings by hand. Tools raise false alarms and can underrate serious faults.' },
      { title: 'Prioritise', body: 'You get a short plan, ordered by impact, effort and risk. You choose what goes ahead.' },
      { title: 'Fix', body: 'I work on a copy or a separate branch, with a backup. Nothing reaches your live site without your approval.' },
      { title: 'Validate', body: 'I test the live pages again and report what is fixed, what is not, and what I would do next.' },
    ],
  },
  cases: {
    heading: 'Case studies',
    meta: '2 of my own sites, 1 sample audit',
    intro: 'Two are my own websites and one is a sample audit. None is client work, and each one says what was checked and what was not.',
    measure: 'Check',
    before: 'Before',
    after: 'After',
    details: 'Read the full case study',
    visit: 'Visit the site',
    items: [
      {
        id: 'sheetcompass',
        name: 'SheetCompass: from 14 audit issues to none',
        kind: 'My own website',
        href: 'https://sheetcompass.com/',
        overview: 'A spreadsheet tutorial site I built with React, Vite and TanStack Router. Its pages are generated as complete HTML and served by Cloudflare.',
        table: {
          caption: 'SheetCompass, site audits of 28 and 29 November 2026',
          rows: [
            { label: 'Issues on the same 13 pages', before: '14', after: '0' },
            { label: 'Words on the template page', before: '115', after: '317' },
            { label: 'Pages with no internal link', before: '1', after: '0' },
          ],
        },
        blocks: [
          { title: 'Starting point', items: ['A new site with thin pages, titles that were too long and descriptions that were too short.', 'Most issues were minor: 2 warnings and 12 notices.'] },
          { title: 'Identified, in priority order', items: ['Two pages with too little content.', 'One comparison page that could only be reached from the sitemap.', 'Titles and descriptions outside the useful length.', 'Video dates without a time zone, reported by Search Console.', 'Long-lived files served without caching.'] },
          { title: 'Implemented', items: ['Fuller page content, and rewritten titles and descriptions.', 'Automated tests that reject titles and descriptions of the wrong length.', 'Links to the isolated page from the home page and related pages.', 'Corrected video dates, caching and security headers.'] },
          { title: 'Validated', items: ['A second audit of the same 13 pages found no issues.', 'An audit after the linking fix found no isolated pages.', 'The dates and headers were checked on the live site.'] },
          { title: 'Not shown, and still open', items: ['The site is new and has almost no search traffic yet. This shows technical quality, not growth.', 'One of 10 pages checked in Google on 28 December was not indexed yet.'] },
        ],
      },
      {
        id: 'portfolio',
        name: 'This portfolio: every page pointed Google to a dead address',
        kind: 'My own website, my own mistake',
        overview: 'This site told search engines that its official address was a different one, which returned a 404 error. The audit tool rated it a minor notice, and Lighthouse still scored SEO 100.',
        table: {
          caption: 'This portfolio, checked on 28 December 2026. The “after” column is the live site after the fix, checked the same day.',
          rows: [
            { label: 'Canonical and language links', before: 'Dead address', after: 'Correct address' },
            { label: 'Sitemap and robots.txt', before: 'Dead address', after: 'Correct address' },
            { label: 'Test that prevents a repeat', before: 'None', after: 'Added' },
            { label: 'Audit notices', before: '3', after: '1' },
          ],
        },
        blocks: [
          { title: 'Starting point', items: ['Fast, accessible pages in English and French, with scores of 100 for performance, accessibility and SEO.', 'A search for the site’s address showed no pages from it.'] },
          { title: 'Identified, in priority order', items: ['Canonical, language and sharing addresses named an address that no longer existed.', 'The sitemap and robots.txt named the same dead address.', 'No social sharing image, and one French title slightly too long.'] },
          { title: 'Implemented', items: ['The correct address in all six files that named the old one.', 'The same correction in the hosting settings, then a new build.', 'A test that fails if any of them names another address.', 'A social sharing image for each page and language.'] },
          { title: 'Validated', items: ['Unit, browser and accessibility tests pass.', 'The first deployment fixed the sitemap and robots.txt, but not the page tags: an old hosting setting overrode the code. The live check caught it.', 'After the setting was corrected, both language versions, the sitemap and robots.txt name the correct address.', 'A second audit of the same 4 URLs no longer reports the canonical notices.'] },
          { title: 'Not shown, and still open', items: ['The effect on Google’s index is not known yet.', 'The French title is still slightly too long.'] },
        ],
      },
      {
        id: 'sample',
        name: 'Sample audit: a small service business on WordPress',
        kind: 'Independent audit, not commissioned',
        overview: 'I audited a real business website on my own initiative to show what a report covers. The business is not a client, its name is withheld, and nothing on its site was changed.',
        blocks: [
          { title: 'Starting point', items: ['14 pages crawled in December 2026.', 'HTTPS, redirects, robots.txt, the sitemap and canonicals already worked on the main pages. A good audit says what to leave alone.'] },
          { title: 'Identified, in priority order', items: ['The pricing page showed placeholder contact details, so ready buyers could not reach the business.', 'Generic page titles, and no descriptions on the main pages.', 'Structured data gave an email address as the company name.', 'Empty template pages in the sitemap, and a broken footer link on 9 pages.', 'Uneven mobile speed: Lighthouse scores from 67 to 96.'] },
          { title: 'Recommended', items: ['Correct the contact details first. That matters more than any SEO change.', 'Then rewrite titles and descriptions, correct the structured data and remove the empty pages.', 'Then resize images and set their dimensions on the slow pages.'] },
          { title: 'Implemented and validated', items: ['Nothing. This is an audit only, so there is no before and after.'] },
        ],
      },
    ],
  },
  tools: {
    heading: 'Tools',
    meta: 'What I use, and for what',
    groups: [
      { title: 'Find', items: ['Site audit crawler', 'Google Search Console', 'Lighthouse'] },
      { title: 'Fix', items: ['React', 'Next.js', 'TanStack Start', 'TypeScript', 'Claude Code'] },
      { title: 'Check', items: ['Playwright', 'axe', 'Vitest'] },
    ],
    ai: 'Claude Code is an AI assistant. It helps me investigate and write fixes faster. I review the changes and test them before delivery.',
  },
  why: {
    heading: 'Why work with me',
    meta: 'What to expect',
    items: [
      { title: 'One person, from finding to fix', body: 'I’m a full-stack developer. The person who finds the problem can also change the code.' },
      { title: 'Evidence you can check', body: 'Every finding comes with the page, the proof and a way to test it yourself.' },
      { title: 'Careful with your site', body: 'Backups, limited access and your approval before any live change. An audit alone needs no access.' },
      { title: 'English and French', body: 'I can work and report in either language.' },
    ],
  },
  contact: {
    heading: 'Ask about your site',
    meta: 'Replies by email',
    intro: 'Send me your site’s address and what worries you. I’ll tell you whether I can help. Please don’t send passwords.',
  },
}
