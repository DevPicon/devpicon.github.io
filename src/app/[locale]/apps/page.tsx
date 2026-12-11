import { siteMetadata } from '@/lib/site-metadata';
import Image from 'next/image';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { unstable_setRequestLocale } from 'next-intl/server';
import { locales, type Locale } from '@/i18n';

const copy = {
  pt: {
    "title": "Aplicativos",
    "description": "Aplicativos móveis e ferramentas de desenvolvimento por Armando Picón.",
    "privacy": "Política de privacidade",
    "notes": "Notas técnicas",
    "apps": [
      {
        "id": "velo",
        "screenshots": [
          {
            "file": "velo-1",
            "alt": "Cortando a foto KotlinConf em Velo"
          },
          {
            "file": "velo-2",
            "alt": "Prévia da moldura desfocada antes de salvar"
          }
        ],
        "name": "Velo",
        "platforms": "Android e iOS",
        "description": "Transforma uma fotografia numa imagem quadrada com um fundo borrado.",
        "notes": [
          "No iOS, o fluxo Select Photos → Velo → Quick Look foi verificado em um iPhone.",
          "No Android, AppFunctions retornou um 1080 × 1080 JPEG em um telefone Samsung. O fluxo completo de Gemini ainda precisa de verificação."
        ]
      },
      {
        "id": "markdown-viewer",
        "screenshots": [
          {
            "file": "markdown-viewer-1",
            "alt": "Abrir um arquivo Markdown"
          },
          {
            "file": "markdown-viewer-2",
            "alt": "Documento Markdown renderizado"
          }
        ],
        "name": "Markdown Viewer",
        "platforms": "Android",
        "description": "Abre e exibe arquivos Markdown armazenados em seu dispositivo.",
        "notes": [
          "O visualizador exibe no dispositivo o arquivo escolhido no seletor de documentos ou aberto em outro aplicativo."
        ]
      }
    ]
  },
  es: {
    title: 'Apps',
    description: 'Aplicaciones móviles y herramientas para desarrollo creadas por Armando Picón.',
    privacy: 'Política de privacidad',
    notes: 'Notas técnicas',
    apps: [
      {
        id: 'velo',
        screenshots: [{ file: 'velo-1', alt: 'Encuadre de la foto de KotlinConf en Velo' }, { file: 'velo-2', alt: 'Vista previa del marco difuminado antes de guardar' }],
        name: 'Velo',
        platforms: 'Android e iOS',
        description: 'Convierte una foto en una imagen cuadrada con fondo difuminado.',
        notes: [
          'En iOS, el flujo Seleccionar fotos → Velo → Vista rápida se verificó en un iPhone.',
          'En Android, AppFunctions devolvió un JPEG de 1080 × 1080 en un Samsung. Falta verificar el flujo completo desde Gemini.',
        ],
      },
      {
        id: 'markdown-viewer',
        screenshots: [{ file: 'markdown-viewer-1', alt: 'Pantalla para abrir un archivo Markdown' }, { file: 'markdown-viewer-2', alt: 'Documento Markdown renderizado' }],
        name: 'Markdown Viewer',
        platforms: 'Android',
        description: 'Abre y lee archivos Markdown guardados en tu dispositivo.',
        notes: [
          'El visor abre el archivo que eliges en el selector de documentos o desde otra app y lo renderiza en el dispositivo.',
        ],
      },
    ],
  },
  en: {
    title: 'Apps',
    description: 'Mobile apps and developer tools by Armando Picón.',
    privacy: 'Privacy policy',
    notes: 'Technical notes',
    apps: [
      {
        id: 'velo',
        screenshots: [{ file: 'velo-1', alt: 'Cropping the KotlinConf photo in Velo' }, { file: 'velo-2', alt: 'Preview of the blurred frame before saving' }],
        name: 'Velo',
        platforms: 'Android and iOS',
        description: 'Turns a photo into a square image with a blurred background.',
        notes: [
          'On iOS, the Select Photos → Velo → Quick Look flow was verified on an iPhone.',
          'On Android, AppFunctions returned a 1080 × 1080 JPEG on a Samsung phone. The full Gemini flow still needs verification.',
        ],
      },
      {
        id: 'markdown-viewer',
        screenshots: [{ file: 'markdown-viewer-1', alt: 'Open a Markdown file' }, { file: 'markdown-viewer-2', alt: 'Rendered Markdown document' }],
        name: 'Markdown Viewer',
        platforms: 'Android',
        description: 'Opens and displays Markdown files stored on your device.',
        notes: [
          'The viewer opens the file you select in the document picker or open from another app and renders it on your device.',
        ],
      },
    ],
  },
} as const;

interface PageProps {
  params: { locale: string };
}

function getLocale(locale: string): Locale {
  if (!locales.includes(locale as Locale)) notFound();
  return locale as Locale;
}

export function generateMetadata({ params }: PageProps): Metadata {
  const locale = getLocale(params.locale);
  return siteMetadata(locale, 'apps/', 'Apps | Armando Picón', copy[locale].description);
}

export default function AppsPage({ params }: PageProps) {
  const locale = getLocale(params.locale);
  unstable_setRequestLocale(locale);
  const labels = copy[locale];

  return (
    <main className="apps-page" lang={locale}>
      <div className="apps-index">
        <header className="mb-10">
          <h1 className="mb-4 text-4xl font-bold md:text-5xl">
            {labels.title}
          </h1>
          <p className="text-lg text-[var(--site-muted)]">{labels.description}</p>
        </header>
        <div className="grid gap-6 sm:grid-cols-2">
          {labels.apps.map((app) => (
            <article
              key={app.id}
              id={app.id}
              aria-labelledby={`app-${app.id}`}
              className="scroll-mt-24 rounded-2xl border border-[var(--site-line)] bg-[var(--site-panel)] p-6"
            >
              <p className="mb-2 text-sm font-medium text-[var(--site-muted)]">{app.platforms}</p>
              <h2 id={`app-${app.id}`} className="mb-3 text-2xl font-bold">
                {app.name}
              </h2>
              <p className="mb-5 text-[var(--site-muted)]">{app.description}</p>
              <div className="mb-5 grid grid-cols-2 items-start gap-2">
                {app.screenshots.map(({ file, alt }) => (
                  <a key={file} href={`/images/apps/${file}.webp`} data-ga-event="app_click" data-ga-label="screenshot" data-ga-type={app.id}>
                    <Image src={`/images/apps/${file}.webp`} alt={alt} width={540} height={1200}
                      className="h-auto w-full rounded-lg" />
                  </a>
                ))}
              </div>
              <h3 className="mb-2 font-semibold">{labels.notes}</h3>
              <ul className="mb-5 list-disc space-y-2 pl-5 text-[var(--site-muted)]">
                {app.notes.map((note) => <li key={note}>{note}</li>)}
              </ul>
              <a
                href={`/${locale}/privacy/${app.id}/`} data-ga-event="app_click" data-ga-label="privacy" data-ga-type={app.id}
                aria-label={`${labels.privacy} · ${app.name}`}
                className="font-semibold text-[var(--site-accent-soft)] underline underline-offset-4"
              >
                {labels.privacy}
              </a>
            </article>
          ))}
        </div>
        <article className="mt-6 rounded-2xl border border-[var(--site-line)] bg-[var(--site-panel)] p-6">
          <p className="mb-2 text-sm text-[var(--site-muted)]">macOS</p>
          <h2 className="mb-3 text-2xl font-bold">Emulator Hub for Android</h2>
          <p className="mb-5">{locale === 'es'
            ? 'Crea, inicia y administra emuladores Android desde tu Mac.'
            : locale === 'pt' ? 'Crie, inicie e gerencie emuladores Android no Mac.' : 'Create, launch and manage Android emulators on your Mac.'}</p>
          <Image src="/android-emulator-hub/assets/hub-foldable.webp" width={2400} height={1600}
            className="mb-4 h-auto w-full rounded-lg" alt={locale === 'es' ? 'Emulator Hub con un emulador plegable' : locale === 'pt' ? 'Emulator Hub com um emulador de dispositivo dobrável' : 'Emulator Hub with a foldable emulator'} />
          <a className="font-semibold text-[var(--site-accent-soft)] underline underline-offset-4"
            href={locale === 'es' ? '/android-emulator-hub/' : locale === 'pt' ? '/android-emulator-hub/pt/' : '/android-emulator-hub/en/'}>
            {locale === 'es' ? 'Ver versión en desarrollo' : locale === 'pt' ? 'Ver versão em desenvolvimento' : 'View preview'}
          </a>
        </article>
        <article className="mt-6 rounded-2xl border border-[var(--site-line)] bg-[var(--site-panel)] p-6">
          <p className="mb-2 text-sm text-[var(--site-muted)]">macOS · Apple Silicon</p>
          <h2 className="mb-3 text-2xl font-bold">CueFloat</h2>
          <p className="mb-4">{locale === 'es' ? 'Lee tu guion cerca de la cámara mientras presentas.' : locale === 'pt' ? 'Leia seu roteiro perto da câmera durante a apresentação.' : 'Keep your script near the camera while presenting.'}</p>
          <a className="font-semibold text-[var(--site-accent-soft)] underline underline-offset-4"
            href={locale === 'es' ? '/cuefloat/' : `/cuefloat/${locale}/`}>
            {locale === 'es' ? 'Ver CueFloat' : locale === 'pt' ? 'Conheça o CueFloat' : 'Explore CueFloat'}
          </a>
        </article>
      </div>
    </main>
  );
}
