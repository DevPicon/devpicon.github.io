import { siteMetadata } from '@/lib/site-metadata';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { unstable_setRequestLocale } from 'next-intl/server';
import { locales, Locale } from '@/i18n';
import { talks, talkGroupsForMonth, talkYears, talkLabels, talkDate, relatedResourcesFor, TalkAppearance } from '@/lib/talks';

interface PageProps { params: { locale: string } }

export function generateMetadata({ params }: PageProps): Metadata {
  if (!locales.includes(params.locale as Locale)) notFound();
  const locale = params.locale as Locale;
  const labels = talkLabels[locale];
  return siteMetadata(locale, 'talks/', `${labels.title} | Armando Picón`, labels.description);
}

export default function TalksPage({ params }: PageProps) {
  if (!locales.includes(params.locale as Locale)) notFound();
  const locale = params.locale as Locale;
  unstable_setRequestLocale(locale);
  const labels = talkLabels[locale];

  return <main className="talks-page" lang={locale}>
    <div className="talks-index">
      <header className="talks-intro">
        <p className="section-eyebrow">ARMANDO PICÓN / {labels.title}</p>
        <h1>{labels.title}<span aria-hidden="true">.</span></h1>
        <p>{labels.description}</p>
        <nav className="talk-profile-links" aria-label={labels.profiles}>
          <a href="https://speakerdeck.com/devpicon" data-ga-event="outbound_click" data-ga-label="speakerdeck" target="_blank" rel="noopener noreferrer">Speaker Deck <span aria-hidden="true">↗</span></a>
          <a href="https://sessionize.com/devpicon" data-ga-event="outbound_click" data-ga-label="sessionize" target="_blank" rel="noopener noreferrer">{labels.speakerProfile} <span aria-hidden="true">↗</span></a>
        </nav>
      </header>
      <nav className="talk-year-nav" aria-label={labels.years}>
        {talkYears.map((year) => <a key={year} href={`#year-${year}`}>{year}</a>)}
      </nav>
      <div className="talk-archive">
        {talkYears.map((year) => <section key={year} id={`year-${year}`} className="talk-year" aria-labelledby={`heading-${year}`}>
          <h2 id={`heading-${year}`}>{year}</h2>
          <div>
            {Array.from(new Set(talks.filter((talk) => talk.date.startsWith(year)).map((talk) => talk.date.slice(0, 7)))).map((month) => <section key={month}>
              <h3 className="talk-month">{month.length === 7
                ? new Intl.DateTimeFormat(locale, { month: 'long', timeZone: 'UTC' }).format(new Date(month + '-01T12:00:00Z'))
                : locale === 'es' ? 'Mes sin registrar' : locale === 'pt' ? 'Mês não informado' : 'Month unspecified'}</h3>
              <ol className="talk-list">
                {talkGroupsForMonth(month).map((group) => <li key={group[0].id}>
                  <article className="talk-entry" id={group[0].groupId ?? group[0].id}>
                    <h4 lang={group[0].titleLanguage}>{group[0].title}</h4>
                    {group.map((talk) => <div key={talk.id} id={talk.groupId ? talk.id : undefined} className="talk-appearance">
                      <p className="talk-event">{talk.eventTranslations?.[locale] ?? talk.event}{talk.location && <span> · {talk.location}</span>}</p>
                      <div className="talk-meta">
                        <time dateTime={talk.date}>{talkDate(talk.date, locale)}</time>
                        <span className="talk-language" aria-label={`${labels.language}: ${labels.languages[talk.language]}`}>{labels.languages[talk.language]}</span>
                        {talk.mode && <span>{labels.modes[talk.mode]}</span>}
                      </div>
                      <div className="talk-materials">
                        {(Object.entries(talk.links) as [keyof TalkAppearance['links'], string][]).map(([kind, href]) => <a key={kind} href={href} data-ga-event="talk_resource_click" data-ga-label={kind} data-ga-type="talk" target="_blank" rel="noopener noreferrer">
                          {labels.links[kind]} <span aria-hidden="true">↗</span>
                        </a>)}
                      </div>
                      {talk.relatedResourceIds?.length ? <section className="talk-practice" aria-labelledby={`practice-${talk.id}`}>
                        <h5 id={`practice-${talk.id}`}>{labels.practice}</h5>
                        <ul>
                          {relatedResourcesFor(talk).map((resource) => <li key={resource.id}>
                            <a href={resource.url} data-ga-event="talk_resource_click" data-ga-label="resource" data-ga-type="talk" target="_blank" rel="noopener noreferrer" lang={resource.titleLanguage}>
                              {resource.title} <span aria-hidden="true">↗</span>
                            </a>
                            <span className="talk-resource-meta">{labels.resourceKinds[resource.kind]} · {labels.languages[resource.language]}</span>
                          </li>)}
                        </ul>
                      </section> : null}
                    </div>)}
                  </article>
                </li>)}
              </ol>
            </section>)}
          </div>
        </section>)}
      </div>
      <section className="talk-year" aria-labelledby="other-materials">
        <h2 id="other-materials">{locale === 'es' ? 'Otros materiales' : locale === 'pt' ? 'Outros materiais' : 'Other materials'}</h2>
        <div className="talk-entry talk-materials flex-wrap">
          <a href="https://speakerdeck.com/devpicon/gemini-in-android-studio">Gemini in Android Studio ↗</a>
          <a href="https://speakerdeck.com/devpicon/desmitificando-clean-architecture-en-android">Desmitificando Clean Architecture en Android ↗</a>
        </div>
      </section>
    </div>
  </main>;
}
