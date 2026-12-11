import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { unstable_setRequestLocale } from 'next-intl/server';
import { Coffee, HandHeart } from 'lucide-react';
import { locales, type Locale } from '@/i18n';
import { siteMetadata } from '@/lib/site-metadata';

/** Donation links shown on the support page. */
const supportLinks = {
  kofi: 'https://ko-fi.com/devpicon',
  paypal: 'https://www.paypal.me/devpicon',
} as const;

const copy = {
  es: {
    metaTitle: 'Apóyame | Armando Picón',
    eyebrow: 'APOYO',
    title: 'Apóyame',
    description:
      'Las apps, charlas y artículos de este sitio los preparo en mi tiempo libre y los comparto gratis. Si alguno te sirvió y quieres que siga creando, puedes hacer un aporte.',
    kofi: { name: 'Ko-fi', text: 'Invítame un café desde Ko-fi.', cta: 'Ir a Ko-fi' },
    paypal: { name: 'PayPal', text: 'Envía el monto que prefieras con PayPal.me.', cta: 'Ir a PayPal' },
    note: 'Aportar es opcional. Todo lo que publico seguirá siendo gratuito. Gracias por leer, usar y compartir.',
    opens: 'se abre en una pestaña nueva',
  },
  en: {
    metaTitle: 'Support my work | Armando Picón',
    eyebrow: 'SUPPORT',
    title: 'Support my work',
    description:
      'I build the apps, talks and articles on this site in my spare time and share them for free. If something here helped you and you want me to keep making things, you can chip in.',
    kofi: { name: 'Ko-fi', text: 'Buy me a coffee on Ko-fi.', cta: 'Go to Ko-fi' },
    paypal: { name: 'PayPal', text: 'Send any amount you like through PayPal.me.', cta: 'Go to PayPal' },
    note: 'Donating is optional. Everything I publish stays free. Thanks for reading, using and sharing.',
    opens: 'opens in a new tab',
  },
  pt: {
    metaTitle: 'Apoie meu trabalho | Armando Picón',
    eyebrow: 'APOIO',
    title: 'Apoie meu trabalho',
    description:
      'Preparo os apps, palestras e artigos deste site no meu tempo livre e compartilho tudo de graça. Se algo aqui te ajudou e você quer que eu continue criando, pode contribuir.',
    kofi: { name: 'Ko-fi', text: 'Me pague um café no Ko-fi.', cta: 'Ir para o Ko-fi' },
    paypal: { name: 'PayPal', text: 'Envie o valor que preferir pelo PayPal.me.', cta: 'Ir para o PayPal' },
    note: 'Contribuir é opcional. Tudo o que publico continuará gratuito. Obrigado por ler, usar e compartilhar.',
    opens: 'abre em uma nova aba',
  },
} as const;

interface PageProps {
  params: { locale: string };
}

/**
 * Validates the route locale and returns it typed, or renders the 404 page.
 *
 * @param locale Locale segment taken from the URL.
 * @returns The locale as a supported [Locale].
 */
function getLocale(locale: string): Locale {
  if (!locales.includes(locale as Locale)) notFound();
  return locale as Locale;
}

/**
 * Builds the localized metadata (title, canonical, hreflang and social cards) for the support page.
 *
 * @param params Route params that carry the locale.
 * @returns Next.js metadata for `/{locale}/support/`.
 */
export function generateMetadata({ params }: PageProps): Metadata {
  const locale = getLocale(params.locale);
  return siteMetadata(locale, 'support/', copy[locale].metaTitle, copy[locale].description);
}

/**
 * Support page with the Ko-fi and PayPal donation links.
 *
 * @param params Route params that carry the locale.
 * @returns The localized support page.
 */
export default function SupportPage({ params }: PageProps) {
  const locale = getLocale(params.locale);
  unstable_setRequestLocale(locale);
  const t = copy[locale];
  const options = [
    { id: 'kofi', icon: Coffee, url: supportLinks.kofi, ...t.kofi },
    { id: 'paypal', icon: HandHeart, url: supportLinks.paypal, ...t.paypal },
  ];

  return (
    <main className="contact-page support-page" lang={locale}>
      <section className="contact-section contact-hero" aria-labelledby="support-title">
        <div className="contact-hero-inner">
          <p className="contact-eyebrow"><span aria-hidden="true" /> DEV PICON / {t.eyebrow}</p>
          <h1 id="support-title">{t.title}<span>.</span></h1>
          <p className="contact-hero-description">{t.description}</p>
        </div>
      </section>
      <section className="contact-section support-options">
        <div className="contact-section-inner">
          <ul className="support-grid">
            {options.map(({ id, icon: Icon, url, name, text, cta }) => (
              <li key={id}>
                <a
                  className="support-card"
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ga-event="outbound_click"
                  data-ga-label={`support_${id}`}
                  aria-label={`${cta} (${t.opens})`}
                >
                  <Icon className="support-card-icon" size={22} aria-hidden="true" />
                  <span className="support-card-name">{name}</span>
                  <span className="support-card-text">{text}</span>
                  <span className="support-card-cta">{cta} <span aria-hidden="true">↗</span></span>
                </a>
              </li>
            ))}
          </ul>
          <p className="support-note">{t.note}</p>
        </div>
      </section>
    </main>
  );
}
