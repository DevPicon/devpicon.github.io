import { locales, languageNames, type Locale } from '@/locales';
import { siteMetadata } from '@/lib/site-metadata';
import FeaturedTalk from '@/components/FeaturedTalk';
import HeroSection from "@/components/HeroSection";
import LatestContentSection from "@/components/LatestContentSection";
import contentData from "@/data/content.json";
import { unstable_setRequestLocale, getTranslations } from 'next-intl/server';

interface FocusCard {
  title: string;
  description: string;
  href?: string;
}

export async function generateMetadata({ params }: { params: { locale: Locale } }) {
  const { locale } = params;
  const t = await getTranslations({ locale, namespace: 'metadata.home' });

  return siteMetadata(locale, '', t('title'), t('description'));
}

export default async function Home({ params }: { params: { locale: Locale } }) {
  const { locale } = params;
  unstable_setRequestLocale(locale);
  const about = await getTranslations({ locale, namespace: 'about' });
  const focusT = await getTranslations({ locale, namespace: 'CurrentFocus' });

  const focusCards: FocusCard[] = [
    {
      title: focusT('aiLabsTitle'),
      description: focusT('aiLabsDesc'),
      href: 'https://github.com/DevPicon/ondevice-ai-labs',
    },
    {
      title: focusT('sslTitle'),
      description: focusT('sslDesc'),
      href: 'https://github.com/DevPicon/ssl-pinning-hands-on',
    },
    {
      title: focusT('kmpTitle'),
      description: focusT('kmpDesc'),
    },
  ];

  return (
    <main className="home-page">
      <noscript>
        {locales.filter(code => code !== locale).map(code => (
          <a key={code} className="block px-6 py-3 underline" href={`/${code}/`} lang={code}>{languageNames[code]}</a>
        ))}
      </noscript>
      <HeroSection />
      <LatestContentSection contentData={contentData.latestContent}>
        <FeaturedTalk locale={locale} />
      </LatestContentSection>
      <section id="focus" className="work-section">
        <div className="work-section-inner">
          <div className="section-heading-row">
            <p className="section-eyebrow">02 / {focusT('sectionLabel')}</p>
            <h2 className="section-title">{focusT('title')}</h2>
          </div>
          <div className="work-grid">
            {focusCards.map((card, index) => {
              const className = "work-card";

              if (card.href) {
                return (
                  <a
                    key={card.title}
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={className}
                  >
                    <span className="work-card-number" aria-hidden="true">0{index + 1}</span>
                    <h3 className="work-card-title">
                      {card.title}
                    </h3>
                    <p className="work-card-description">
                      {card.description}
                    </p>
                    <span className="work-card-link">{focusT('explore')} <span aria-hidden="true">↗</span></span>
                  </a>
                );
              }

              return (
                <div key={card.title} className={className}>
                  <span className="work-card-number" aria-hidden="true">0{index + 1}</span>
                  <h3 className="work-card-title">
                    {card.title}
                  </h3>
                  <p className="work-card-description">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section id="about" aria-labelledby="about-title" className="work-section scroll-mt-20">
        <div className="work-section-inner">
          <h2 id="about-title" className="section-eyebrow">{about('title')}</h2>
          <p className="section-title max-w-3xl">{about('role')}</p>
          <div className="mt-6 max-w-prose space-y-4 text-lg leading-relaxed">
            <p>{about('description')}</p>
            <p>{about('current')}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
