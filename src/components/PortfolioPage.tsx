import type { Messages } from '~/locales/en'
import type { WorkCopy } from '~/locales/work.en'
import { MessagesProvider, type Locale } from '~/i18n/config'
import type { ContactFlash } from '~/server/flash'
import { SiteHeader } from './SiteHeader'
import { Hero } from './Hero'
import { AboutSection, EducationSection, ExperienceSection, RecommendationSection, SkillsSection, WorkSection } from './PortfolioSections'
import { SiteFooter } from './SiteChrome'
import { SectionHeader } from './SectionHeader'
import { ContactPanel, type ContactStatus } from './ContactPanel'
import { sections } from '~/data/portfolio'

export function PortfolioPage({ locale, messages, work, flash, status }: {
  locale: Locale
  messages: Messages
  work: WorkCopy
  flash: ContactFlash | null
  status: ContactStatus
}) {
  const items = sections.map(({ id }) => ({ id, label: messages.nav[id] }))

  return (
    <MessagesProvider messages={messages}>
      <a className="skip" href="#main">{messages.nav.skip}</a>
      <SiteHeader locale={locale} page="home" items={items} />
      <main className="main" id="main" tabIndex={-1}>
        <Hero locale={locale} />
        <WorkSection locale={locale} work={work} />
        <ExperienceSection />
        <RecommendationSection locale={locale} />
        <AboutSection locale={locale} />
        <SkillsSection />
        <EducationSection />
        <section id="contact" className="band night" aria-labelledby="h-contact">
          <div className="wrap">
            <SectionHeader id="contact" titleKey="sections.contact" />
            <p className="intro">{messages.sections.contactMeta}</p>
            <ContactPanel locale={locale} flash={flash} status={status} />
          </div>
        </section>
      </main>
      <SiteFooter />
    </MessagesProvider>
  )
}
