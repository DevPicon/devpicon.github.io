import { unstable_setRequestLocale } from 'next-intl/server';

export const metadata = { robots: { index: false } };

export default function ContributionsPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const href = `/${locale}/talks/`;
  return <main>
    <meta httpEquiv="refresh" content={`0;url=${href}`} />
    <a href={href}>{locale === 'es' ? 'Charlas y Talleres' : 'Talks and Workshops'}</a>
  </main>;
}
