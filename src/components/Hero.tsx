import { useEffect, useState, type MouseEvent } from 'react'
import { layers, personal } from '~/data/portfolio'
import { useCopy, type Locale, type MessageKey } from '~/i18n/config'
import { imageUrl } from '~/lib/images'
import { NoBreakHyphen } from './NoBreakHyphen'

export function Hero({ locale }: { locale: Locale }) {
  const t = useCopy()
  const [copyStatus, setCopyStatus] = useState('')

  function focusContact(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()
    document.getElementById('h-contact')?.focus({ preventScroll: true })
    document.getElementById('contact')?.scrollIntoView()
    history.pushState(null, '', '#contact')
  }

  const copied = copyStatus === t('hero.copied')

  useEffect(() => {
    if (!copyStatus) return
    const timer = window.setTimeout(() => setCopyStatus(''), 2500)
    return () => window.clearTimeout(timer)
  }, [copyStatus])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(personal.email)
      setCopyStatus(t('hero.copied'))
    } catch {
      const element = document.getElementById('hero-email')
      if (element) {
        const selection = window.getSelection()
        const range = document.createRange()
        range.selectNodeContents(element)
        selection?.removeAllRanges()
        selection?.addRange(range)
      }
      setCopyStatus(t('hero.copyFailed'))
    }
  }

  return (
    <div id="top" className="hero">
      <div className="wrap hero-grid">
        <div>
          <p className="status"><NoBreakHyphen>{t('hero.status')}</NoBreakHyphen></p>
          <h1>
            <span className="who">
              <picture><source type="image/webp" srcSet={imageUrl('profile.webp')} /><img src={imageUrl('profile.png')} width="56" height="56" alt="" /></picture>
              <span>{personal.name}</span>
            </span>{' '}
            <span className="statement"><NoBreakHyphen>{t('hero.title')}</NoBreakHyphen></span>
          </h1>
          <div className="actions">
            <a className="btn primary" href="#contact" onClick={focusContact}>{t('hero.write')}</a>
            <button className={`btn js-only${copied ? ' copied' : ''}`} type="button" onClick={copyEmail}><span>{copied ? t('hero.copied') : t('hero.copy')}</span></button>
            <a className="btn" href={personal.resume[locale]} target="_blank" rel="noreferrer" hrefLang={locale}>{t('hero.resume')}<span className="sr-only"> {t('hero.newTab')}</span></a>
          </div>
          <a className="email" id="hero-email" href={`mailto:${personal.email}`}>{personal.email}</a>
          <span className="sr-only" role="status" aria-live="polite">{copyStatus}</span>
          <p className="lede"><NoBreakHyphen>{t('hero.lede')}</NoBreakHyphen></p>
        </div>
        <nav className="stack" aria-label={t('layers.heading')}>
          <p className="stack-title" aria-hidden="true">{t('layers.heading')}</p>
          <ol>
            {layers.map((layer) => (
              <li key={layer.id}>
                <a href={`#layer-${layer.id}`}>
                  <strong>{t(`layers.${layer.id}` as MessageKey)}</strong>
                  <span>{layer.tools.join(', ')}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  )
}
