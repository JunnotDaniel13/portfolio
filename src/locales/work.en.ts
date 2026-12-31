// Work at Solar Transit Ltd, as described in the recommendation letter (src/data/letter.ts). Do not add features,
// tools or results the letter does not state. Loaded only by the home page, so it costs the other pages nothing.
export const work = {
  heading: 'At Solar Transit Ltd',
  source: 'As described in my recommendation letter.',
  link: 'Read the letter',
  compass: {
    kind: 'My own website',
    text: 'A spreadsheet tutorial site I built with React, Vite and TanStack Router. Its pages are generated as complete HTML and served by Cloudflare. Excel and Google Sheets videos, each with a practice file.',
    link: 'Visit sheetcompass.com',
    alt: 'Sheet Compass home page: Excel tutorials with a practice file for every video',
  },
  items: [
    { name: 'Solar design and roof-simulation application', role: 'One of its two principal developers', text: 'Interactive solar-panel placement with obstacle collision handling, a three-dimensional roof viewer and integration with PVGIS simulation capabilities.' },
    { url: 'https://pvgis.com/en', linkLabel: 'Visit pvgis.com', name: 'PVGIS client platform', role: 'Developer', text: 'Registration and social sign-in, folder management, subscription and payment functionality, single sign-on with Solar Site Visit (SSV), and real-time device pairing.' },
    { name: 'Real-time PDF engine', role: 'Co-developer', text: 'The PDF viewing application and its API, including live progress streaming, right-to-left language support and internationalisation.' },
    { name: 'Reusable application infrastructure', role: 'Developer', text: 'Shared notifications, workflow and translation capabilities within a Laravel foundation used across multiple applications.' },
    { name: 'Solar Rent and operational systems', role: 'Contributor', text: 'SMS workflows, financing pre-validation and bulk invoice uploads, alongside ERP and Odoo analytics dashboards.' },
  ],
}

export type WorkCopy = typeof work
