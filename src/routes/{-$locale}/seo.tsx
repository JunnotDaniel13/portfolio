import { createFileRoute, notFound, redirect } from '@tanstack/react-router'
import { SeoPage } from '~/components/SeoPage'
import { isLocale, loadMessages, loadSeoCopy, localePath, seoPath, siteOrigin } from '~/i18n/config'
import { socialImageMeta } from '~/lib/social-meta'

export const Route = createFileRoute('/{-$locale}/seo')({
  beforeLoad: ({ params }) => {
    if (params.locale === 'en') {
      throw redirect({ to: '/{-$locale}/seo', params: { locale: undefined }, statusCode: 301 })
    }
    if (params.locale !== undefined && !isLocale(params.locale)) throw notFound()
    return { locale: params.locale === 'fr' ? 'fr' as const : 'en' as const }
  },
  loader: async ({ context }) => {
    const [messages, copy] = await Promise.all([loadMessages(context.locale), loadSeoCopy(context.locale)])
    return { messages, copy }
  },
  head: ({ loaderData, match }) => {
    if (!loaderData) throw new Error('Localized messages were not loaded')
    const { copy } = loaderData
    const locale = match.context.locale
    const canonical = `${siteOrigin}${seoPath(locale)}`
    const home = `${siteOrigin}${localePath(locale)}`
    return {
      meta: [
        { title: copy.title },
        { name: 'description', content: copy.description },
        { property: 'og:title', content: copy.title },
        { property: 'og:description', content: copy.description },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: canonical },
        { property: 'og:locale', content: locale === 'fr' ? 'fr_FR' : 'en_US' },
        ...socialImageMeta('seo', locale, copy.title),
      ],
      links: [
        { rel: 'canonical', href: canonical },
        { rel: 'alternate', hrefLang: 'en', href: `${siteOrigin}${seoPath('en')}` },
        { rel: 'alternate', hrefLang: 'fr', href: `${siteOrigin}${seoPath('fr')}` },
        { rel: 'alternate', hrefLang: 'x-default', href: `${siteOrigin}${seoPath('en')}` },
      ],
      scripts: [{
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              name: copy.breadcrumb,
              description: copy.description,
              url: canonical,
              serviceType: copy.services.items.map((item) => item.title),
              provider: { '@type': 'Person', name: 'Jerenason Junnot Daniel', alternateName: 'Junnot Daniel', url: siteOrigin },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Junnot Daniel', item: home },
                { '@type': 'ListItem', position: 2, name: copy.breadcrumb, item: canonical },
              ],
            },
          ],
        }).replace(/</g, '\\u003c'),
      }],
    }
  },
  component: Seo,
})

function Seo() {
  const { messages, copy } = Route.useLoaderData()
  const { locale } = Route.useRouteContext()
  return <SeoPage locale={locale} messages={messages} copy={copy} />
}
