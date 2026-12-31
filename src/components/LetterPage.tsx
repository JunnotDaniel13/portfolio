import { Link } from '@tanstack/react-router'
import type { Messages } from '~/locales/en'
import { MessagesProvider, type Locale } from '~/i18n/config'
import { letterFacts } from '~/data/letter-excerpt'
import { sections } from '~/data/portfolio'
import { letterBody } from '~/data/letter'
import { SiteFooter } from './SiteChrome'
import { SiteHeader } from './SiteHeader'

export function LetterPage({ locale, messages }: { locale: Locale; messages: Messages }) {
  const copy = messages.letter
  const params = { locale: locale === 'fr' ? 'fr' as const : undefined }
  return (
    <MessagesProvider messages={messages}>
      <a className="skip" href="#main">{messages.nav.skip}</a>
      <SiteHeader locale={locale} page="letter" items={sections.map(({ id }) => ({ id, label: messages.nav[id] }))} />
      <main className="main" id="main" tabIndex={-1}>
        <div className="band tint viewer">
          <div className="wrap">
            <div className="viewer-head">
              <h1>{copy.heading}</h1>
              <p>{copy.note}</p>
              <div className="actions">
                <a className="btn primary" href={letterFacts.pdf} download>{copy.download}</a>
                <button className="btn js-only" type="button" onClick={() => window.print()}>{copy.print}</button>
                <Link className="btn" to="/{-$locale}" params={params}>{copy.back}</Link>
              </div>
            </div>
            <article className="paper" lang="en">
              <p className="letterhead">{letterFacts.letterhead}</p>
              <p className="sheet-title">{letterFacts.title}</p>
              <p><time dateTime={letterFacts.dateTime}>{letterFacts.date}</time></p>
              <p>{letterFacts.salutation}</p>
              <p><strong>{letterFacts.subject}</strong></p>
              <p>{letterBody.opening}</p>
              <ul>{letterBody.points.map((point) => <li key={point}>{point}</li>)}</ul>
              {letterBody.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <p className="signature">{letterBody.closing}<br /><strong>{letterFacts.signer}</strong><br />{letterFacts.signerRole}<br />{letterFacts.signerCompany}<br />{letterFacts.signerCountry}</p>
            </article>
            <p className="viewer-after"><a href={`${locale === 'fr' ? '/fr' : '/'}#contact`}>{copy.write}</a></p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </MessagesProvider>
  )
}
