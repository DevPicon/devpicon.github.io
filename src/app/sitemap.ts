import type { MetadataRoute } from 'next';
import { locales } from '@/i18n';
import { publications, publicationUrl } from '@/lib/publications';
import { contentDocumentPaths } from '@/lib/devpicon-content';

/** Static pages served from `public/` that live outside the locale routes. */
const staticPages = [
  '/android-emulator-hub/',
  '/android-emulator-hub/en/',
  '/android-emulator-hub/pt/',
  '/charlas/contexto-por-20-lucas/',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const localizedPages = locales.flatMap((locale) => [
    ...['', '/contact/', '/talks/', '/contributions/', '/apps/', '/privacy/', '/privacy/velo/', '/privacy/markdown-viewer/'].map((route) => ({ url: `https://picon.dev/${locale}${route || '/'}` })),
    { url: publicationUrl(locale) },
    ...Object.values(contentDocumentPaths).map((route) => ({ url: `https://picon.dev/${locale}/${route}/` })),
    ...publications.map((publication) => ({ url: publicationUrl(locale, publication.slug) })),
  ]);

  return [...localizedPages, ...staticPages.map((route) => ({ url: `https://picon.dev${route}` }))];
}
