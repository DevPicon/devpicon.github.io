import type { Metadata } from 'next';
import { openGraphLocales, type Locale } from '@/locales';

const origin = 'https://picon.dev';

export function siteMetadata(locale: Locale, path: string, title: string, description: string, entry = false): Metadata {
  const languages = { es: origin + '/es/' + path, en: origin + '/en/' + path, pt: origin + '/pt/' + path };
  const url = entry ? origin + '/' : languages[locale];
  const image = {
    url: origin + '/images/devpicon-social-' + locale + '.jpg',
    width: 1200,
    height: 630,
    alt: locale === 'es' ? 'Armando Picón en KotlinConf. Android, Kotlin e IA en el dispositivo.'
      : locale === 'pt' ? 'Armando Picón na KotlinConf. Android, Kotlin e IA no dispositivo.'
      : 'Armando Picón at KotlinConf. Android, Kotlin and on-device AI.',
  };
  return {
    title, description,
    alternates: {
      canonical: url,
      languages: path ? languages : { ...languages, 'x-default': origin + '/' },
    },
    openGraph: {
      type: 'website', siteName: 'picon.dev', title, description, url,
      locale: openGraphLocales[locale], images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
