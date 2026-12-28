import { lazy, Suspense } from 'react'
import type { Locale } from '~/i18n/config'
import type { ContactErrors } from '~/server/contact-schema'
import type { ContactFlash } from '~/server/flash'
import { ContactDetails } from './PortfolioSections'
import '~/lib/contact-capture'

const LazyContactForm = lazy(() => import('./ContactForm'))

export type ContactStatus = 'sent' | 'error' | null

export function ContactPanel({ locale, flash, status }: { locale: Locale; flash: ContactFlash | null; status: ContactStatus }) {
  const initialValues = flash?.values ?? { name: '', email: '', message: '' }
  const serverErrors: ContactErrors = flash?.errors ?? {}
  return (
    <div className="contact">
      <ContactDetails />
      <Suspense fallback={null}>
        <LazyContactForm locale={locale} initialValues={initialValues} serverErrors={serverErrors} initialStatus={status} hasFlash={Boolean(flash)} />
      </Suspense>
    </div>
  )
}
