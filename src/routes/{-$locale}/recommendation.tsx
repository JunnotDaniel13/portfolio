import { createFileRoute, notFound, redirect } from '@tanstack/react-router'
import { LetterPage } from '~/components/LetterPage'
import { isLocale, letterPath, loadMessages, siteOrigin } from '~/i18n/config'
import { socialImageMeta } from '~/lib/social-meta'

export const Route = createFileRoute('/{-$locale}/recommendation')({
  beforeLoad: ({ params }) => {
    if (params.locale === 'en') {
      throw redirect({ to: '/{-$locale}/recommendation', params: { locale: undefined }, statusCode: 301 })
    }
    if (params.locale !== undefined && !isLocale(params.locale)) throw notFound()
    return { locale: params.locale === 'fr' ? 'fr' as const : 'en' as const }
  },
  loader: async ({ context }) => ({ messages: await loadMessages(context.locale) }),
  head: ({ loaderData, match }) => {
    if (!loaderData) throw new Error('Localized messages were not loaded')
    const locale = match.context.locale
    const { metaTitle: title, metaDescription: description } = loaderData.messages.letter
    const canonical = `${siteOrigin}${letterPath(locale)}`
    return {
      meta: [
        { title },
        { name: 'description', content: description },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:type', content: 'article' },
        { property: 'og:url', content: canonical },
        { property: 'og:locale', content: locale === 'fr' ? 'fr_FR' : 'en_US' },
        ...socialImageMeta('home', locale, title),
      ],
      links: [
        { rel: 'canonical', href: canonical },
        { rel: 'alternate', hrefLang: 'en', href: `${siteOrigin}${letterPath('en')}` },
        { rel: 'alternate', hrefLang: 'fr', href: `${siteOrigin}${letterPath('fr')}` },
        { rel: 'alternate', hrefLang: 'x-default', href: `${siteOrigin}${letterPath('en')}` },
      ],
    }
  },
  component: Recommendation,
})

function Recommendation() {
  const { messages } = Route.useLoaderData()
  const { locale } = Route.useRouteContext()
  return <LetterPage locale={locale} messages={messages} />
}
