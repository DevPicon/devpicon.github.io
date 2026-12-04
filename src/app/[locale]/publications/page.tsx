import PublicationCatalog from '@/components/PublicationCatalog';
import { siteMetadata } from '@/lib/site-metadata';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { unstable_setRequestLocale } from 'next-intl/server';
import { locales, Locale } from '@/i18n';
import { publications, publicationLabels } from '@/lib/publications';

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
      <PublicationCatalog locale={locale} readLabel={labels.read} originals={publications.map(article => ({
        slug: article.slug, date: article.date, tags: article.tags,
        title: article.title[locale], summary: article.summary[locale],
      }))} />

    </div>
  </main>;
}
