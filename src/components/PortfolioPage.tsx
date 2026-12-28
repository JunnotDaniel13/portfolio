import type { Messages } from '~/locales/en'
import { MessagesProvider, type Locale } from '~/i18n/config'
import type { ContactFlash } from '~/server/flash'
import { SiteHeader } from './SiteHeader'
import { Hero } from './Hero'
import { AboutSection, EducationSection, ExperienceSection, SiteFooter, SkillsSection, WorkSection } from './PortfolioSections'
import { SectionHeader } from './SectionHeader'
import { ContactPanel, type ContactStatus } from './ContactPanel'
import { sections } from '~/data/portfolio'

export function PortfolioPage({ locale, messages, flash, status }: {
  locale: Locale
  messages: Messages
  flash: ContactFlash | null
  status: ContactStatus
}) {
  const items = sections.map(({ id, number }) => ({ id, number, label: messages.nav[id] }))

  return (
    <MessagesProvider messages={messages}>
      <a className="skip" href="#main">{messages.nav.skip}</a>
      <SiteHeader locale={locale} page="home" items={items} />
      <main className="main" id="main" tabIndex={-1}>
        <Hero locale={locale} />
        <WorkSection />
        <ExperienceSection />
        <AboutSection locale={locale} />
        <SkillsSection />
        <EducationSection />
        <section id="contact" aria-labelledby="h-contact">
          <SectionHeader id="contact" number="06" titleKey="sections.contact" metaKey="sections.contactMeta" />
          <ContactPanel locale={locale} flash={flash} status={status} />
        </section>
        <SiteFooter />
      </main>
    </MessagesProvider>
  )
}
