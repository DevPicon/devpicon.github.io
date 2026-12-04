import { siteMetadata } from '@/lib/site-metadata';
import messages from '../../../messages/es.json';
import PreferredLanguageRedirect from '@/components/PreferredLanguageRedirect';

const { title, description } = messages.metadata.home;
export const metadata = siteMetadata('es', '', title, description, true);

export default function RootPage() {
  return (
    <main className="mx-auto max-w-xl px-8 py-16">
      <h1 className="mb-6 text-3xl font-bold">Armando Picón</h1>
      <nav className="flex gap-6 underline" aria-label="Idioma / Language">
        <a href="/es/" lang="es" hrefLang="es">Español</a>
        <a href="/en/" lang="en" hrefLang="en">English</a>
        <a href="/pt/" lang="pt" hrefLang="pt">Português</a>
      </nav>
      <PreferredLanguageRedirect />
      <noscript><meta httpEquiv="refresh" content="0;url=/es/" /></noscript>
    </main>
  );
}
