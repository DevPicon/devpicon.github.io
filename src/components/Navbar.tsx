'use client';

import { trackEvent } from '@/lib/analytics';

import { useEffect, useState } from 'react';
import { locales, languageNames } from '@/locales';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';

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
    trackEvent('theme_toggle', { theme: dark ? 'dark' : 'light' });
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* Session-only choice. */ }
  };

  const changeLanguage = (language: string) => {
    trackEvent('language_switch', { from_locale: locale, to_locale: language });
    router.push(pathname.replace(/^\/[^/]+/, '/' + language) + window.location.search + window.location.hash);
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
          <small className="brand-tagline">Mobile · On-device AI</small>
        </a>

        <div className="site-nav-right">
          <a className="site-nav-cta" data-ga-event="cta_click" data-ga-label="nav_contact" href={'/' + locale + '/contact'}>
            {t('contact')}
            <span aria-hidden="true">↗</span>
          </a>
          <select className="language-select" aria-label={t('language')} value={locale}
            onChange={(event) => changeLanguage(event.target.value)}>
            {locales.map((code) => <option key={code} value={code} lang={code} aria-label={languageNames[code]}>{code.toUpperCase()}</option>)}
          </select>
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
                data-ga-event={link === contactLink ? 'cta_click' : undefined}
                data-ga-label={link === contactLink ? 'nav_contact' : undefined}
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
