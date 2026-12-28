import { siteOrigin, type Locale } from '~/i18n/config'

// Sharing tags that are the same on every page. Images come from scripts/build-og.mjs.
export function socialImageMeta(page: 'home' | 'seo', locale: Locale, alt: string) {
  const image = `${siteOrigin}/og/${page}-${locale}.png`
  return [
    { property: 'og:site_name', content: 'Jerenason Junnot Daniel' },
    { property: 'og:locale:alternate', content: locale === 'fr' ? 'en_US' : 'fr_FR' },
    { property: 'og:image', content: image },
    { property: 'og:image:type', content: 'image/png' },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: alt },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:image', content: image },
    { name: 'twitter:image:alt', content: alt },
  ]
}
