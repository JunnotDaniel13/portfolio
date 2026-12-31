import { Link } from '@tanstack/react-router'
import type { WorkCopy } from '~/locales/work.en'
import { imageUrl } from '~/lib/images'
import { education, experiences, layers, projects, pulseScreens, skillGroups } from '~/data/portfolio'
import { letterFacts } from '~/data/letter-excerpt'
import { useCopy, type Locale, type MessageKey } from '~/i18n/config'
import { NoBreakHyphen } from './NoBreakHyphen'
import { SectionHeader } from './SectionHeader'

// Screen switcher built on native radio buttons: it works before hydration and without JavaScript, and arrow
// keys move between screens. Hidden screens are lazy images, so they cost nothing until they are chosen.
function PulseTour() {
  const t = useCopy()
  return (
    <fieldset className="tour">
      <legend className="sr-only">{t('tour.label')}</legend>
      {pulseScreens.map((screen, index) => (
        <span className="tab" key={screen}>
          <input type="radio" name="pulse-screen" id={`screen-${screen}`} defaultChecked={index === 0} />
          <label htmlFor={`screen-${screen}`}>{t(`tour.${screen}`)}</label>
        </span>
      ))}
      <div className="stage">
        {pulseScreens.map((screen) => (
          <img key={screen} className={`shot shot-${screen}`} src={imageUrl(`pulse-${screen}-1440.webp`)} srcSet={`${imageUrl(`pulse-${screen}-720.webp`)} 720w, ${imageUrl(`pulse-${screen}-1440.webp`)} 1440w`} sizes="(min-width:1240px) 1160px, 94vw" width="1440" height="900" alt={screen === 'overview' ? t('projects.pulse.alt') : t(`tour.${screen}Alt`)} loading="lazy" decoding="async" />
        ))}
      </div>
    </fieldset>
  )
}

export function WorkSection({ locale, work }: { locale: Locale; work: WorkCopy }) {
  const t = useCopy()
  return (
    <section id="work" className="band night" aria-labelledby="h-work">
      <div className="wrap">
        <SectionHeader id="work" titleKey="sections.work" />
        <div className="company">
          <h3>{work.heading}</h3>
          <p className="company-source">{work.source} <Link to="/{-$locale}/recommendation" params={{ locale: locale === 'fr' ? 'fr' : undefined }}>{work.link}</Link></p>
          <ul className="company-grid">
            {work.items.map((item) => (
              <li className="company-card" key={item.name}>
                <p className="role">{item.role}</p>
                <h4>{item.name}</h4>
                <p>{item.text}</p>
                {item.url && <a href={item.url} target="_blank" rel="noreferrer">{item.linkLabel}</a>}
              </li>
            ))}
          </ul>
        </div>
        {projects.map((project) => {
          const name = t(`projects.${project.id}.name`)
          // Same sentences as the catalog, grouped into three columns: features, teams and security, the rest.
          const [first, second, ...rest] = t(`projects.${project.id}.description`).split(/(?<=\.) (?=\p{Lu})/u)
          const demo = 'demo' in project ? project.demo : undefined // links render only when a real URL exists
          return (
            <article className="proj" key={project.id}>
              <div className="proj-head">
                <h3>{name}</h3>
                <p><NoBreakHyphen>{t(`projects.${project.id}.summary`)}</NoBreakHyphen></p>
                {demo && <a className="btn sun" href={demo} target="_blank" rel="noreferrer">{t('projects.demo')}<span className="sr-only"> — {name} {t('hero.newTab')}</span></a>}
              </div>
              <PulseTour />
              <p className="tour-note">{t('tour.note')}</p>
              <div className="proj-about">
                <p><NoBreakHyphen>{first}</NoBreakHyphen></p>
                <p><NoBreakHyphen>{second}</NoBreakHyphen></p>
                <p><NoBreakHyphen>{rest.join(' ')}</NoBreakHyphen></p>
              </div>
              <div className="proj-foot">
                <p className="role">{t(`projects.${project.id}.role`)}</p>
                <ul className="chips" aria-label="Technologies">{project.tools.map((tool) => <li key={tool}><NoBreakHyphen>{tool}</NoBreakHyphen></li>)}</ul>
              </div>
            </article>
          )
        })}
        <article className="compass">
          <img src={imageUrl('sheetcompass-home-1440.webp')} srcSet={`${imageUrl('sheetcompass-home-720.webp')} 720w, ${imageUrl('sheetcompass-home-1440.webp')} 1440w`} sizes="(min-width:860px) 640px, 94vw" width="1440" height="900" alt={work.compass.alt} loading="lazy" decoding="async" />
          <div>
            <p className="kind">{work.compass.kind}</p>
            <h3>SheetCompass</h3>
            <p>{work.compass.text}</p>
            <a className="btn" href="https://sheetcompass.com/" target="_blank" rel="noreferrer">{work.compass.link}</a>
          </div>
        </article>
      </div>
    </section>
  )
}

export function ExperienceSection() {
  const t = useCopy()
  return (
    <section id="experience" className="band" aria-labelledby="h-experience">
      <div className="wrap">
        <SectionHeader id="experience" titleKey="sections.experience" />
        {experiences.map(({ id, company, stack }) => (
          <article className="exp" key={id}>
            <header>
              <h3>{t(`experience.${id}.title`)}, {company}</h3>
              <p className="when">{t(`experience.${id}.period`)}</p>
              <p className="used"><strong>{t('experience.stack')}</strong> {stack.join(', ')}</p>
            </header>
            <div className="depths">
              {layers.map((layer) => (
                <div className="depth" id={`layer-${layer.id}`} key={layer.id} tabIndex={-1}>
                  <h4>{t(`layers.${layer.id}` as MessageKey)}</h4>
                  <ul>{layer.bullets.map((bullet) => <li key={bullet}>{t(`experience.${id}.b${bullet}` as MessageKey)}</li>)}</ul>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function RecommendationSection({ locale }: { locale: Locale }) {
  const t = useCopy()
  const params = { locale: locale === 'fr' ? 'fr' as const : undefined }
  return (
    <section id="recommendation" className="band tint" aria-labelledby="h-recommendation">
      <div className="wrap rec">
        <div>
          <SectionHeader id="recommendation" titleKey="sections.recommendation" />
          <figure>
            <blockquote lang="en" cite={letterFacts.pdf}><p>“{letterFacts.quote}”</p></blockquote>
            <figcaption lang="en"><strong>{letterFacts.signer}</strong><span>{letterFacts.signerRole}, {letterFacts.signerCompany}</span><time dateTime={letterFacts.dateTime}>{letterFacts.date}</time></figcaption>
          </figure>
          <div className="actions">
            <Link className="btn primary" to="/{-$locale}/recommendation" params={params}>{t('letter.read')}</Link>
            <a className="btn" href={letterFacts.pdf} download>{t('letter.download')}</a>
          </div>
        </div>
        <Link className="sheet-link" to="/{-$locale}/recommendation" params={params} aria-label={t('letter.preview')}>
          <span className="sheet" lang="en" aria-hidden="true">
            <span className="letterhead">{letterFacts.letterhead}</span>
            <span className="sheet-title">{letterFacts.title}</span>
            <span>{letterFacts.date}</span>
            <span>{letterFacts.salutation}</span>
            <b>{letterFacts.subject}</b>
            <span>{letterFacts.opening}</span>
          </span>
        </Link>
      </div>
    </section>
  )
}

export function AboutSection({ locale }: { locale: Locale }) {
  const t = useCopy()
  return (
    <section id="about" className="band" aria-labelledby="h-about">
      <div className="wrap about">
        <picture><source type="image/webp" srcSet={imageUrl('profile-440.webp')} /><img src={imageUrl('profile-440.png')} width="440" height="440" alt={t('about.imageAlt')} loading="lazy" decoding="async" /></picture>
        <div>
          <SectionHeader id="about" titleKey="sections.about" />
          <p className="first">{t('about.first')}</p>
          <p>{t('about.second')}</p>
          <p>{t('about.seo')} <Link to="/{-$locale}/seo" params={{ locale: locale === 'fr' ? 'fr' : undefined }}>{t('about.seoLink')}</Link></p>
        </div>
      </div>
    </section>
  )
}

export function SkillsSection() {
  const t = useCopy()
  return (
    <section id="skills" className="band tint" aria-labelledby="h-skills">
      <div className="wrap split">
        <SectionHeader id="skills" titleKey="sections.skills" />
        <div className="rows">
          {skillGroups.map((group) => (
            <div className="row" key={group.id}>
              <h3>{t(`skills.${group.id}` as MessageKey)}</h3>
              <ul className="inline-list">{group.skills.map((skill) => <li key={skill}><NoBreakHyphen>{skill}</NoBreakHyphen></li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function EducationSection() {
  const t = useCopy()
  return (
    <section id="education" className="band" aria-labelledby="h-education">
      <div className="wrap split">
        <SectionHeader id="education" titleKey="sections.education" />
        <ol className="rows edu">
          {education.map(({ id, institution }) => (
            <li className="row" key={id}>
              <p className="when">{t(`education.${id}.period`)}</p>
              <div>
                <h3>{t(`education.${id}.title`)}</h3>
                <p>{institution}</p>
                <p className="course">{t(`education.${id}.coursework`)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
