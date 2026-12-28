import type { ReactNode } from 'react'
import type { Messages } from '~/locales/en'
import type { CaseStudy, SeoCopy } from '~/locales/seo.en'
import { MessagesProvider, type Locale } from '~/i18n/config'
import { ContactPanel } from './ContactPanel'
import { SiteFooter } from './PortfolioSections'
import { SiteHeader } from './SiteHeader'

const sectionIds = ['services', 'method', 'cases', 'tools', 'why', 'contact'] as const
type SectionId = (typeof sectionIds)[number]
const numberOf = (id: SectionId) => String(sectionIds.indexOf(id) + 1).padStart(2, '0')

function Section({ id, heading, meta, children }: { id: SectionId; heading: string; meta: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`h-${id}`}>
      <span className="numeral" aria-hidden="true">{numberOf(id)}</span>
      <h2 id={`h-${id}`} tabIndex={-1}>{heading}</h2>
      <p className="mono meta">{meta}</p>
      {children}
    </section>
  )
}

function CaseArticle({ study, copy, newTab }: { study: CaseStudy; copy: SeoCopy['cases']; newTab: string }) {
  return (
    <article className="case" id={`case-${study.id}`}>
      <p className="mono">{study.kind}</p>
      <h3>{study.name}</h3>
      <p>{study.overview}</p>
      {study.table && (
        <table>
          <caption>{study.table.caption}</caption>
          <thead><tr><th scope="col">{copy.measure}</th><th scope="col">{copy.before}</th><th scope="col">{copy.after}</th></tr></thead>
          <tbody>{study.table.rows.map((row) => (
            <tr key={row.label}><th scope="row">{row.label}</th><td>{row.before}</td><td>{row.after}</td></tr>
          ))}</tbody>
        </table>
      )}
      <details>
        <summary>{copy.details}<span className="sr-only"> — {study.name}</span></summary>
        {study.blocks.map((block) => (
          <div key={block.title}>
            <h4>{block.title}</h4>
            <ul className="bullets">{block.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
      </details>
      {study.href && <p className="proj-links"><a href={study.href} target="_blank" rel="noreferrer">{copy.visit}<span className="sr-only"> — {study.name} {newTab}</span></a></p>}
    </article>
  )
}

export function SeoPage({ locale, messages, copy }: { locale: Locale; messages: Messages; copy: SeoCopy }) {
  const items = sectionIds.map((id) => ({ id, number: numberOf(id), label: copy.nav[id] }))
  return (
    <MessagesProvider messages={messages}>
      <a className="skip" href="#main">{messages.nav.skip}</a>
      <SiteHeader locale={locale} page="seo" items={items} />
      <main className="main" id="main" tabIndex={-1}>
        <div id="top" className="hero">
          <p className="mono status">{copy.hero.status}</p>
          <h1>{copy.hero.heading}</h1>
          <p className="lede">{copy.hero.lede}</p>
          <div className="actions seo-actions">
            <a className="btn primary" href="#contact">{copy.hero.ask}</a>
            <a className="btn" href="#cases">{copy.hero.cases}</a>
          </div>
          <p className="seo-note">{copy.hero.promise}</p>
        </div>

        <Section id="services" heading={copy.services.heading} meta={copy.services.meta}>
          <ul className="seo-grid">{copy.services.items.map((item) => <li key={item.title}><h3>{item.title}</h3><p>{item.body}</p></li>)}</ul>
          <p className="seo-note">{copy.services.excluded}</p>
        </Section>

        <Section id="method" heading={copy.method.heading} meta={copy.method.meta}>
          <ol className="seo-steps">{copy.method.steps.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.body}</p></li>)}</ol>
        </Section>

        <Section id="cases" heading={copy.cases.heading} meta={copy.cases.meta}>
          <p className="seo-intro">{copy.cases.intro}</p>
          {copy.cases.items.map((study) => <CaseArticle key={study.id} study={study} copy={copy.cases} newTab={messages.hero.newTab} />)}
        </Section>

        <Section id="tools" heading={copy.tools.heading} meta={copy.tools.meta}>
          {copy.tools.groups.map((group) => (
            <div className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <ul className="chips">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
          <p className="seo-note">{copy.tools.ai}</p>
        </Section>

        <Section id="why" heading={copy.why.heading} meta={copy.why.meta}>
          <ul className="seo-grid">{copy.why.items.map((item) => <li key={item.title}><h3>{item.title}</h3><p>{item.body}</p></li>)}</ul>
        </Section>

        <Section id="contact" heading={copy.contact.heading} meta={copy.contact.meta}>
          <p className="seo-intro">{copy.contact.intro}</p>
          <ContactPanel locale={locale} flash={null} status={null} />
        </Section>
        <SiteFooter />
      </main>
    </MessagesProvider>
  )
}
