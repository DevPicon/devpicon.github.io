import { fireEvent, render, screen } from '@testing-library/react';
import PublicationsPage from '@/app/[locale]/publications/page';
import PublicationPage, { generateMetadata } from '@/app/[locale]/publications/[slug]/page';
import { getPublication, readPublication } from '@/lib/publications';

jest.mock('@/i18n', () => ({ locales: ['es', 'en', 'pt'] }));

jest.mock('next/navigation', () => ({
  notFound: () => { throw new Error('NEXT_NOT_FOUND'); },
}));

describe('Bilingual publications', () => {
  it.each(['es', 'en'])('links the %s index to its complete article', (locale) => {
    render(<PublicationsPage params={{ locale }} />);
    const title = locale === 'es' ? /la ia puede escribir/i : /ai can write/i;
    expect(screen.getByRole('link', { name: title })).toHaveAttribute('href', `/${locale}/publications/ai-assisted-engineering/`);
  });

  it.each(['es', 'en'])('renders the %s article, six references and a language alternative', (locale) => {
    render(<PublicationPage params={{ locale, slug: 'ai-assisted-engineering' }} />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('heading', { name: locale === 'es' ? 'Mantener explícita la decisión de aceptar' : 'Keep the acceptance decision explicit' })).toBeInTheDocument();
    const other = locale === 'es' ? 'en' : 'es';
    expect(screen.getByRole('link', { name: locale === 'es' ? 'Read in English' : 'Leer en español' })).toHaveAttribute('href', `/${other}/publications/ai-assisted-engineering/`);
    const externalLinks = screen.getAllByRole('link').filter((link) => {
      const href = link.getAttribute('href');
      return href?.startsWith('https://') && !href.startsWith('https://dev.to/') && !href.startsWith('https://picon.dev/');
    });
    expect(externalLinks).toHaveLength(6);
    expect(screen.getByRole('link', { name: /^De la idea al prototipo móvil/ })).toHaveAttribute('href', `https://picon.dev/${locale}/talks/#de-la-idea-al-prototipo-movil`);
    expect(screen.getByText(locale === 'es' ? /el ejemplo móvil es hipotético/i : /the mobile example is hypothetical/i)).toBeInTheDocument();
    expect(screen.getByText('PROJECT_GUIDE.md')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: locale === 'es' ? 'Comentar en DEV Community ↗' : 'Discuss on DEV Community ↗' })).toHaveAttribute('href', 'https://dev.to/devpicon/ai-can-write-more-of-the-code-we-still-have-to-engineer-the-system-3e7#comments');
  });

  it('lists cross-posted articles once with both sources in Portuguese', () => {
    render(<PublicationsPage params={{ locale: 'pt' }} />);
    const article = /Scalable dependency management with version catalogs/;
    expect(screen.getAllByRole('heading', { name: article })).toHaveLength(1);
    const links = screen.getAllByRole('link', { name: article });
    expect(links.map(link => link.getAttribute('href'))).toEqual([
      expect.stringMatching(/^https:\/\/dev\.to\/devpicon\//),
      expect.stringMatching(/^https:\/\/devpicon\.medium\.com\//),
    ]);
  });

  it.each(['es', 'en', 'pt'])('filters the whole catalog by topic in %s', locale => {
    const { container } = render(<PublicationsPage params={{ locale }} />);
    const select = screen.getByRole('combobox');
    const entries = () => Array.from(container.querySelectorAll('.publication-entry, .publication-archive li:has(> h4)'));
    const total = entries().length;
    for (const entry of entries()) {
      const tags = Array.from(entry.querySelectorAll('.publication-tags li'), el => el.textContent);
      expect(new Set(tags).size).toBeGreaterThanOrEqual(5);
    }
    fireEvent.change(select, { target: { value: 'multiplatform' } });
    expect(screen.getByRole('heading', { name: /Gemma 4 E2B/ })).toBeInTheDocument();
    for (const entry of entries()) {
      const tags = Array.from(entry.querySelectorAll('.publication-tags li'), el => el.textContent);
      expect(tags).toEqual(expect.arrayContaining(['android', 'ios', 'multiplatform']));
    }
    fireEvent.change(select, { target: { value: 'Firebase' } });
    expect(entries()).toHaveLength(5);
    expect(container.querySelector('.publication-entry')).toBeNull();
    expect(screen.queryByRole('link', { name: '2026' })).toBeNull();
    fireEvent.change(select, { target: { value: 'Context engineering' } });
    expect(entries()).toHaveLength(1);
    expect(container.querySelector('.publication-archive')).toBeNull();
    fireEvent.change(select, { target: { value: '' } });
    expect(entries()).toHaveLength(total);
  });

  it('keeps source references identical across translations', () => {
    const publication = getPublication('ai-assisted-engineering')!;
    const links = (locale: 'es' | 'en' | 'pt') => readPublication(publication, locale).match(/https:\/\/(?!picon\.dev\/)[^)]+/g);
    expect(links('es')).toEqual(links('en'));
    expect(links('pt')).toEqual(links('en'));
  });

  it('declares a separate canonical for each translation and both alternatives', () => {
    const metadata = generateMetadata({ params: { locale: 'es', slug: 'ai-assisted-engineering' } });
    expect(metadata.alternates).toEqual({
      canonical: 'https://picon.dev/es/publications/ai-assisted-engineering/',
      languages: {
        es: 'https://picon.dev/es/publications/ai-assisted-engineering/',
        en: 'https://picon.dev/en/publications/ai-assisted-engineering/',
        pt: 'https://picon.dev/pt/publications/ai-assisted-engineering/',
      },
    });
  });

  it('rejects unknown article slugs', () => {
    expect(() => PublicationPage({ params: { locale: 'es', slug: 'missing' } })).toThrow('NEXT_NOT_FOUND');
  });
});
