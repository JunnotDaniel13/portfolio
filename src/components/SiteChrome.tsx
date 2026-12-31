// Shared by every page. Kept apart from PortfolioSections so other routes don't download the home sections.
import { personal } from '~/data/portfolio'
import { useCopy } from '~/i18n/config'

export function ContactDetails() {
  const t = useCopy()
  return (
    <div>
      <address>
        <a className="big-mail" href={`mailto:${personal.email}`}>{personal.email}</a>
        <a href={`tel:${personal.phoneHref}`}>{personal.phone}</a>
        <span>{personal.address}</span>
      </address>
      <ul className="soc">{personal.social.map(({ label, href }) => <li key={label}><a href={href} target="_blank" rel="noreferrer">{label}<span className="sr-only"> {t('hero.newTab')}</span></a></li>)}</ul>
    </div>
  )
}

export function SiteFooter() {
  const t = useCopy()
  return <footer className="night"><div className="wrap"><span>{t('footer.copyright')}</span><a href={personal.source} target="_blank" rel="noreferrer">{t('footer.source')}<span className="sr-only"> {t('hero.newTab')}</span></a></div></footer>
}
