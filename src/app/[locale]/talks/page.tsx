import { siteMetadata } from '@/lib/site-metadata';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { unstable_setRequestLocale } from 'next-intl/server';
import { locales, Locale } from '@/i18n';
import { talkLabels } from '@/lib/talks';
import TalkArchive from '@/components/TalkArchive';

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
      <TalkArchive locale={locale} />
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
