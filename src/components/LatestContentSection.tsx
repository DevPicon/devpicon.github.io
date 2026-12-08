import ContentCard from './ContentCard';
import { useTranslations, useLocale } from 'next-intl';

interface ContentData {
  videos: Array<{
    title: string;
    description: string;
    url: string;
    date: string;
    image: string;
  }>;
  podcast: {
    title: string;
    description: string;
    url: string;
    date: string;
    image: string;
  };
  blog: {
    title: string;
    description: string;
    url: string;
    date: string;
    image: string;
  };
}

interface LatestContentSectionProps {
  contentData: ContentData;
  children: React.ReactNode;
}

export default function LatestContentSection({ contentData, children }: LatestContentSectionProps) {
  const t = useTranslations();
  const locale = useLocale();
  const { videos, podcast, blog } = contentData;

  return (
    <section id="content" className="latest-section">
      <div className="latest-section-inner">
        <div className="section-heading-row latest-heading-row">
          <p className="section-eyebrow">01 / {t('home.latestContent.sectionLabel')}</p>
          <h2 className="section-title">
            {t('home.latestContent.title')}{' '}
            <span className="section-title-accent">{t('home.latestContent.titleHighlight')}</span>
          </h2>
        </div>

        <a href={`/${locale}/publications/`} data-ga-event="cta_click" data-ga-label="latest_all_publications" className="work-card-link mb-6 inline-flex">
          {locale === 'es' ? 'Ver publicaciones' : locale === 'pt' ? 'Ver publicações' : 'Browse publications'} →
        </a>
        {locale !== 'es' && (
          <p className="latest-note">{t('home.latestContent.note')}</p>
        )}

        <div className="latest-grid">
          {children}
          {videos.map((video, index) => (
            <ContentCard
              key={`video-${index}`}
              type="video"
              title={video.title}
              description={video.description}
              url={video.url}
              date={video.date}
              image={video.image}
            />
          ))}

          <ContentCard
            type="podcast"
            title={podcast.title}
            description={podcast.description}
            url={podcast.url}
            date={podcast.date}
            image={podcast.image}
          />

          <ContentCard
            type="blog"
            title={blog.title}
            description={blog.description}
            url={blog.url}
            date={blog.date}
            image={blog.image}
          />
        </div>
      </div>
    </section>
  );
}
