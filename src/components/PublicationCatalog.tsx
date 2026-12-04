'use client';

import { useState } from 'react';
import archive from '@/data/publication-archive.json';
import { languageNames, type Locale } from '@/locales';
import { displayDate } from '@/lib/display-date';
import { tagLabel } from '@/lib/publication-tags';

const archiveHeading = { es: 'Artículos en Medium y DEV', en: 'Articles on Medium and DEV', pt: 'Artigos no Medium e no DEV' };

const filterCopy = {
  es: { label: 'Filtrar por tema', all: 'Todos los temas' },
  en: { label: 'Filter by topic', all: 'All topics' },
  pt: { label: 'Filtrar por tema', all: 'Todos os temas' },
};

interface Original {
  slug: string;
  date: string;
  title: string;
  summary: string;
  tags: string[];
}

function Tags({ tags, locale }: { tags: string[]; locale: Locale }) {
  return <ul className="publication-tags">
    {tags.map(tag => <li key={tag}>{tagLabel(tag, locale)}</li>)}
  </ul>;
}

export default function PublicationCatalog({ locale, originals, readLabel }: {
  locale: Locale;
  originals: Original[];
  readLabel: string;
}) {
  const [selected, select] = useState('');
  const counts = new Map<string, number>();
  for (const { tags } of [...originals, ...archive]) {
    for (const tag of tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  const options = Array.from(counts.keys()).sort((a, b) => tagLabel(a, locale).localeCompare(tagLabel(b, locale), locale));
  const matches = ({ tags }: { tags: string[] }) => !selected || tags.includes(selected);
  const visibleOriginals = originals.filter(matches);
  const visibleArchive = archive.filter(matches);
  const years = Array.from(new Set(visibleArchive.map(article => article.date.slice(0, 4)))).sort().reverse();
  return <>
    <label className="publication-filter">{filterCopy[locale].label}
      <select value={selected} onChange={event => select(event.target.value)}>
        <option value="">{filterCopy[locale].all} ({originals.length + archive.length})</option>
        {options.map(tag => <option key={tag} value={tag}>{tagLabel(tag, locale)} ({counts.get(tag)})</option>)}
      </select>
    </label>
      <div className="publication-list">
        {visibleOriginals.map((publication) => <article key={publication.slug} className="publication-entry">
          <p className="publication-meta"><time dateTime={publication.date}>{displayDate(publication.date, locale)}</time></p>
          <h2><a href={`/${locale}/publications/${publication.slug}/`}>{publication.title}</a></h2>
          <p>{publication.summary}</p>
          <Tags tags={publication.tags} locale={locale} />
          <a className="publication-read" href={`/${locale}/publications/${publication.slug}/`}>{readLabel} <span aria-hidden="true">↗</span></a>
        </article>)}
      </div>
      {visibleArchive.length > 0 && <section className="publication-archive" aria-labelledby="archive">
        <h2 id="archive">{archiveHeading[locale]}</h2>
        <nav aria-label={archiveHeading[locale]} className="archive-years">
          {years.map(year => <a key={year} href={`#year-${year}`}>{year}</a>)}
        </nav>
        {years.map(year => <section key={year} aria-labelledby={`year-${year}`}>
          <h3 id={`year-${year}`}>{year}</h3>
          <ul>
            {visibleArchive.filter(article => article.date.startsWith(year)).map(article => <li key={article.title}>
              <p className="publication-meta"><time dateTime={article.date}>{displayDate(article.date, locale)}</time> · <span lang={article.language}>{languageNames[article.language as Locale]}</span></p>
              <h4 lang={article.language}>{article.title}</h4>
              <Tags tags={article.tags} locale={locale} />
              <div className="archive-links">{Object.entries(article.links).map(([site, href]) => (
                <a key={site} href={href} hrefLang={article.language} aria-label={`${article.title} · ${site}`}>{site} ↗</a>
              ))}</div>
            </li>)}
          </ul>
        </section>)}
      </section>}
  </>;
}
