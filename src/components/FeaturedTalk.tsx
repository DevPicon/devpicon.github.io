import type { Locale } from '@/i18n';
import { talks, talkDate } from '@/lib/talks';

export default function FeaturedTalk({ locale }: { locale: Locale }) {
  const talk = talks[0];
  if (!talk) return null;
  const href = talk.links.slides ?? `/${locale}/talks/#${talk.id}`;
  return (
    <a className="content-card featured-talk" href={href} data-ga-event="talk_click" data-ga-label="featured_talk" data-ga-type={talk.links.slides ? 'slides' : 'talk'}>
      <div className="content-card-meta">
        <span className="content-card-type">{locale === 'es' ? 'Última charla' : locale === 'pt' ? 'Última palestra' : 'Latest talk'}</span>
        <time dateTime={talk.date}>{talkDate(talk.date, locale)}</time>
      </div>
      <h3 lang={talk.titleLanguage}>{talk.title}</h3>
      <p className="content-card-description">{talk.eventTranslations?.[locale] ?? talk.event}</p>
      <span className="work-card-link">
        {talk.links.slides
          ? (locale === 'es' ? 'Ver presentación' : locale === 'pt' ? 'Ver apresentação' : 'View slides')
          : (locale === 'es' ? 'Ver charla' : locale === 'pt' ? 'Ver palestra' : 'View talk')} <span aria-hidden="true">→</span>
      </span>
    </a>
  );
}
