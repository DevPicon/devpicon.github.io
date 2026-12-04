import archive from '@/data/publication-archive.json';
import { languageNames } from '@/locales';
import { siteMetadata } from '@/lib/site-metadata';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { unstable_setRequestLocale } from 'next-intl/server';
import { locales, Locale } from '@/i18n';
import { publications, publicationLabels, publicationDate } from '@/lib/publications';

const years = Array.from(new Set(archive.map(article => article.date.slice(0, 4)))).sort().reverse();
const archiveHeading = { es: 'Artículos en Medium y DEV', en: 'Articles on Medium and DEV', pt: 'Artigos no Medium e no DEV' };

interface PageProps { params: { locale: string } }

export function generateMetadata({ params }: PageProps): Metadata {
  if (!locales.includes(params.locale as Locale)) notFound();
  const locale = params.locale as Locale;
  const labels = publicationLabels[locale];
  return siteMetadata(locale, 'publications/', `${labels.title} | Armando Picón`, labels.description);
}

export default function PublicationsPage({ params }: PageProps) {
  if (!locales.includes(params.locale as Locale)) notFound();
  const locale = params.locale as Locale;
  unstable_setRequestLocale(locale);
  const labels = publicationLabels[locale];

  return <main className="publications-page" lang={locale}>
    <div className="publications-index">
      <header className="publications-intro">
        <p className="section-eyebrow">ARMANDO PICÓN / {labels.title}</p>
        <h1>{labels.title}</h1>
        <p>{labels.description}</p>
      </header>
      <div className="publication-list">
        {publications.map((publication) => <article key={publication.slug} className="publication-entry">
          <p className="publication-meta"><time dateTime={publication.date}>{publicationDate(publication.date, locale)}</time></p>
          <h2><a href={`/${locale}/publications/${publication.slug}/`}>{publication.title[locale]}</a></h2>
          <p>{publication.summary[locale]}</p>
          <a className="publication-read" href={`/${locale}/publications/${publication.slug}/`}>{labels.read} <span aria-hidden="true">↗</span></a>
        </article>)}
      </div>
      <section className="publication-archive" aria-labelledby="archive">
        <h2 id="archive">{archiveHeading[locale]}</h2>
        <nav aria-label={archiveHeading[locale]} className="archive-years">
          {years.map(year => <a key={year} href={`#year-${year}`}>{year}</a>)}
        </nav>
        {years.map(year => <section key={year} aria-labelledby={`year-${year}`}>
          <h3 id={`year-${year}`}>{year}</h3>
          <ul>
            {archive.filter(article => article.date.startsWith(year)).map(article => <li key={article.title}>
              <p className="publication-meta"><time dateTime={article.date}>{publicationDate(article.date, locale)}</time> · <span lang={article.language}>{languageNames[article.language as Locale]}</span></p>
              <h4 lang={article.language}>{article.title}</h4>
              <div className="archive-links">{Object.entries(article.links).map(([site, href]) => (
                <a key={site} href={href} hrefLang={article.language} aria-label={`${article.title} · ${site}`}>{site} ↗</a>
              ))}</div>
            </li>)}
          </ul>
        </section>)}
      </section>
    </div>
  </main>;
}
