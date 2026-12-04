import { unstable_setRequestLocale } from 'next-intl/server';

export function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  return { robots: { index: false }, alternates: { canonical: `https://picon.dev/${locale}/talks/` } };
}

export default function ContributionsPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const href = `/${locale}/talks/`;
  return <main>
    <meta httpEquiv="refresh" content={`0;url=${href}`} />
    <a href={href}>{locale === 'es' ? 'Charlas y Talleres' : locale === 'pt' ? 'Palestras e oficinas' : 'Talks and Workshops'}</a>
  </main>;
}
