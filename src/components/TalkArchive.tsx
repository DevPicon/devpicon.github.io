'use client';

import { useState } from 'react';
import type { Locale } from '@/i18n';
import { talks, talkGroupsForMonth, talkLabels, talkDate, talkTopics, relatedResourcesFor, type TalkAppearance, type TalkTopic } from '@/lib/talks';

const availableTopics = talkTopics.filter((topic) => talks.some((talk) => talk.topics.includes(topic)));
const isPrimaryTopic = (topic: TalkTopic) => topic === 'android' || topic === 'kotlin';

export default function TalkArchive({ locale }: { locale: Locale }) {
  const labels = talkLabels[locale];
  const [selected, setSelected] = useState<TalkTopic | null>(null);
  const visibleTalks = selected ? talks.filter((talk) => talk.topics.includes(selected)) : talks;
  const talkYears = Array.from(new Set(visibleTalks.map((talk) => talk.date.slice(0, 4))));

  return <>
    <div className="talk-topic-filter" role="group" aria-label={labels.topics}>
      <button className="talk-topic-chip" type="button" aria-pressed={selected === null} onClick={() => setSelected(null)}>{labels.allTopics}</button>
      {availableTopics.map((topic) => <button className="talk-topic-chip" data-topic={topic} key={topic} type="button" data-primary={isPrimaryTopic(topic)} aria-pressed={selected === topic} onClick={() => setSelected(topic)}>
        {labels.topicNames[topic]}
      </button>)}
    </div>
    <nav className="talk-year-nav" aria-label={labels.years}>
      {talkYears.map((year) => <a key={year} href={`#year-${year}`}>{year}</a>)}
    </nav>
    <div className="talk-archive">
      {talkYears.map((year) => <section key={year} id={`year-${year}`} className="talk-year" aria-labelledby={`heading-${year}`}>
        <h2 id={`heading-${year}`}>{year}</h2>
        <div>
          {Array.from(new Set(visibleTalks.filter((talk) => talk.date.startsWith(year)).map((talk) => talk.date.slice(0, 7)))).map((month) => <section key={month}>
            <h3 className="talk-month">{month.length === 7
              ? new Intl.DateTimeFormat(locale, { month: 'long', timeZone: 'UTC' }).format(new Date(month + '-01T12:00:00Z'))
              : locale === 'es' ? 'Mes sin registrar' : locale === 'pt' ? 'Mês não informado' : 'Month unspecified'}</h3>
            <ol className="talk-list">
              {talkGroupsForMonth(month, visibleTalks).map((group) => <li key={group[0].id}>
                <article className="talk-entry" id={group[0].groupId ?? group[0].id}>
                  <h4 lang={group[0].titleLanguage}>{group[0].title}</h4>
                  <ul className="talk-topic-tags" aria-label={labels.topicTags}>
                    {talkTopics.filter((topic) => group.some((talk) => talk.topics.includes(topic))).map((topic) =>
                      <li key={topic} className="talk-topic-chip" data-topic={topic} data-primary={isPrimaryTopic(topic)}>{labels.topicNames[topic]}</li>
                    )}
                  </ul>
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
  </>;
}
