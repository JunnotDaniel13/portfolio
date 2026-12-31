import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { Link } from '@tanstack/react-router'
import { personal } from '~/data/portfolio'
import { localePath, useCopy, type Locale } from '~/i18n/config'
import { themeStorageKey, type ThemeChoice } from '~/theme'

function EnvelopeIcon() {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
}

function MenuIcon({ open }: { open: boolean }) {
  // Visual state matches aria-expanded: hamburger when closed, close (X) when open.
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} /></svg>
}

type NavItem = { id: string; label: string }
type Page = 'home' | 'seo' | 'letter'
const routes = { home: '/{-$locale}', seo: '/{-$locale}/seo', letter: '/{-$locale}/recommendation' } as const
// Keep in step with the sidebar breakpoint in header.css.
const DESKTOP = '(min-width:1100px)'


export function SiteHeader({ locale, page, items }: { locale: Locale; page: Page; items: NavItem[] }) {
  const t = useCopy()
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState(items[0]?.id)
  const [theme, setTheme] = useState<ThemeChoice>('system')
  const menuRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const barRef = useRef<HTMLElement>(null)

  useEffect(() => {
    // Test/diagnostic marker: set once React has attached (the no-JS baseline never sets it).
    document.documentElement.dataset.hydrated = 'true'
  }, [])

  useEffect(() => {
    const stored = localStorage.getItem(themeStorageKey)
    if (stored === 'light' || stored === 'dark' || stored === 'system') setTheme(stored)
  }, [])

  useEffect(() => {
    const bar = barRef.current
    if (!bar || typeof ResizeObserver === 'undefined') return
    const update = () => {
      const hidden = matchMedia(DESKTOP).matches || matchMedia('(max-height:480px)').matches
      document.documentElement.style.setProperty('--bar-h', hidden ? '0px' : `${bar.getBoundingClientRect().height}px`)
    }
    const observer = new ResizeObserver(update)
    observer.observe(bar)
    window.addEventListener('resize', update)
    update()
    return () => { observer.disconnect(); window.removeEventListener('resize', update) }
  }, [])

  useEffect(() => {
    const outside = (event: Event) => {
      const target = event.target
      if (!(target instanceof Node)) return
      if (!menuRef.current?.contains(target) && !toggleRef.current?.contains(target)) setMenuOpen(false)
    }
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    const desktop = matchMedia(DESKTOP)
    const closeAtDesktop = () => { if (desktop.matches) setMenuOpen(false) }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', keydown)
    desktop.addEventListener('change', closeAtDesktop)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', keydown)
      desktop.removeEventListener('change', closeAtDesktop)
    }
  }, [menuOpen])

  const itemIds = items.map(({ id }) => id).join(' ')
  useEffect(() => {
    const elements = itemIds.split(' ').map((id) => document.getElementById(id)).filter((element): element is HTMLElement => Boolean(element))
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible[0]?.target.id) setActive(visible[0].target.id)
      // Back above the first section (in the hero): nothing intersects, so don't leave a later item highlighted.
      else if (elements[0] && elements[0].getBoundingClientRect().top > window.innerHeight * 0.35) setActive(elements[0].id)
    }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [itemIds])

  function focusSection(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault()
    setMenuOpen(false)
    const section = document.getElementById(id)
    const heading = document.getElementById(`h-${id}`)
    heading?.focus({ preventScroll: true })
    section?.scrollIntoView()
    history.pushState(null, '', `#${id}`)
  }

  function chooseTheme(choice: ThemeChoice) {
    setTheme(choice)
    localStorage.setItem(themeStorageKey, choice)
    if (choice === 'system') delete document.documentElement.dataset.theme
    else document.documentElement.dataset.theme = choice
  }

  const otherLocale = locale === 'fr' ? 'en' : 'fr'
  const homeHref = page === 'home' ? '#top' : localePath(locale)
  const languageLink = <Link className="lang" to={routes[page]} params={{ locale: otherLocale === 'fr' ? 'fr' : undefined }} lang={otherLocale} hrefLang={otherLocale}>{otherLocale === 'fr' ? 'Français' : 'English'}</Link>
  const themeGroup = (id: string) => (
    <div role="group" aria-labelledby={id} className="theme-control js-only">
      <div className="legend" id={id}>{t('nav.theme')}</div>
      <div className="seg">
        {(['system', 'light', 'dark'] as const).map((choice) => (
          <button type="button" key={choice} aria-pressed={theme === choice} onClick={() => chooseTheme(choice)}>{t(`nav.${choice}`)}</button>
        ))}
      </div>
    </div>
  )
  // The letter page has none of the sections itself: its links go to the home page, with "Letter" marked.
  const anchorBase = page === 'letter' ? localePath(locale) : ''
  const current = page === 'letter' ? 'recommendation' : active
  const sectionLinks = (onNavigate = false) => <>{items.map(({ id, label }) => (
    <li key={id} data-id={id}>
      <a href={`${anchorBase}#${id}`} aria-current={current === id ? 'location' : undefined} onClick={onNavigate && !anchorBase ? (event) => focusSection(event, id) : undefined}>
        <span>{label}</span>
      </a>
    </li>
  ))}
    <li>
      <Link to={page === 'home' ? '/{-$locale}/seo' : '/{-$locale}'} params={{ locale: locale === 'fr' ? 'fr' : undefined }} activeOptions={{ exact: true }}>
        <span>{t(page === 'home' ? 'nav.seo' : 'nav.portfolio')}</span>
      </Link>
    </li>
  </>
  const contactLabel = locale === 'fr' ? t('nav.contactMe') : t('nav.contact')
  const contactHref = `${page === 'letter' ? localePath(locale) : ''}#contact`
  const goContact = page === 'letter' ? undefined : (event: MouseEvent<HTMLAnchorElement>) => focusSection(event, 'contact')

  return (
    <>
      <header className="rail">
        <a className="name" href={homeHref} aria-label={t('nav.home')}><span className="mark" aria-hidden="true"><i /><i /><i /></span><span>{personal.name}</span></a>
        <nav aria-label={t('nav.sections')}><ul>{sectionLinks(true)}</ul></nav>
        <div className="ctl">
          <a className="btn primary" href={contactHref} onClick={goContact}>{contactLabel}</a>
          <nav aria-label={t('nav.language')}>{languageLink}</nav>
          {themeGroup('theme-rail')}
        </div>
      </header>

      <header className="bar" ref={barRef}>
        <a className="logo" href={homeHref} aria-label={t('nav.monogram')}><span className="mark" aria-hidden="true"><i /><i /><i /></span><span className="full">{personal.name}</span><span className="jd" aria-hidden="true">JD</span></a>
        <nav aria-label={t('nav.language')} className="bar-language">{languageLink}</nav>
        <a className="btn-i contact-shortcut" href={contactHref} aria-label={contactLabel} onClick={goContact}><EnvelopeIcon /><span className="contact-label">{contactLabel}</span></a>
        <button ref={toggleRef} className="btn-i menu-toggle js-only" type="button" aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={t('nav.menu')} onClick={() => setMenuOpen((open) => !open)}><MenuIcon open={menuOpen} /></button>
      </header>

      <nav className="no-js-nav" aria-label={t('nav.sections')}><ul>{sectionLinks()}</ul></nav>
      <nav ref={menuRef} className="menu" id="mobile-menu" data-open={menuOpen} aria-label={t('nav.sections')}>
        <ul>{sectionLinks(true)}</ul>
        {themeGroup('theme-menu')}
      </nav>
    </>
  )
}
