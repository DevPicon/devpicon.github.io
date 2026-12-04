'use client';

import { useEffect, useState } from 'react';
import { Languages, Menu, Moon, Sun, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import AnimatedText from '@/components/AnimatedText';

const brandPhrases = ['Developer', 'Mobile', 'Applied AI'];

function applyTheme(dark: boolean) {
  document.documentElement.classList.toggle('dark', dark);
  document.documentElement.classList.toggle('light', !dark);
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const t = useTranslations('nav');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const currentPath = pathname.replace(/\/$/, '');

  const homeLink = { label: t('home'), href: '/' + locale };
  const contactLink = { label: t('contact'), href: '/' + locale + '/contact' };
  const sectionLinks = [
    { label: t('publications'), href: '/' + locale + '/publications' },
    { label: t('talks'), href: '/' + locale + '/talks' },
    { label: t('apps'), href: '/' + locale + '/apps' },
    { label: t('about'), href: '/' + locale + '/#about' },
  ];
  // The wordmark and the Contact button already cover Home and Contact on wide screens,
  // so the desktop row lists only the sections; the mobile panel keeps every link.
  const navLinks = [homeLink, ...sectionLinks, contactLink];

  useEffect(() => {
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    function syncTheme() {
      let saved = null;
      try { saved = localStorage.getItem('theme'); } catch { return; }
      applyTheme(saved === 'light' || saved === 'dark' ? saved === 'dark' : system.matches);
    }
    function onStorage(event: StorageEvent) {
      if (event.key === 'theme' || event.key === null) syncTheme();
    }
    system.addEventListener('change', syncTheme);
    window.addEventListener('storage', onStorage);
    return () => {
      system.removeEventListener('change', syncTheme);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const toggleTheme = () => {
    const dark = !document.documentElement.classList.contains('dark');
    applyTheme(dark);
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* Session-only choice. */ }
  };

  const toggleLanguage = () => {
    const newLocale = locale === 'es' ? 'en' : 'es';
    router.push(pathname.replace('/' + locale, '/' + newLocale));
  };

  return (
    <nav className="site-nav" aria-label={t('navigationLabel')}>
      <div className="site-nav-inner">
        <div className="site-nav-left">
          <div className="site-nav-links">
            {sectionLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={currentPath === link.href ? 'page' : undefined}
                className="site-nav-link"
              >
                {link.label}
              </a>
            ))}
          </div>
          <button
            className="nav-icon-button mobile-menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? t('closeMenu') : t('openMenu')}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <a className="site-brand" href={'/' + locale} aria-label={t('homeLinkLabel')}>
          <span>ARMANDO PICÓN</span>
          <small className="brand-tagline" aria-label="Developer · Mobile · Applied AI">
            <AnimatedText phrases={brandPhrases} />
          </small>
        </a>

        <div className="site-nav-right">
          <a className="site-nav-cta" href={'/' + locale + '/contact'}>
            {t('contact')}
            <span aria-hidden="true">↗</span>
          </a>
          <button
            onClick={toggleLanguage}
            className="nav-icon-button language-button"
            aria-label={locale === 'es' ? t('switchToEnglish') : t('switchToSpanish')}
            title={locale === 'es' ? t('switchToEnglish') : t('switchToSpanish')}
          >
            <Languages size={17} aria-hidden="true" />
            <span>{locale === 'es' ? 'EN' : 'ES'}</span>
          </button>
          <button
            onClick={toggleTheme}
            className="nav-icon-button theme-button"
          >
            <span className="hidden dark:block"><Sun size={17} aria-hidden="true" /><span className="sr-only">{t('switchToLight')}</span></span>
            <span className="block dark:hidden"><Moon size={17} aria-hidden="true" /><span className="sr-only">{t('switchToDark')}</span></span>
          </button>
        </div>

        {isMenuOpen && (
          <div className="mobile-nav-panel">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={currentPath === link.href ? 'page' : undefined}
                onClick={() => setIsMenuOpen(false)}
                className="mobile-nav-link"
              >
                {link.label}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
