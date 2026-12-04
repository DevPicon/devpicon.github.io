import { siteMetadata } from '@/lib/site-metadata';
import { unstable_setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';

import type { Locale } from '@/locales';

const content = {
  pt: {
    "title": "Política de privacidade do Velo",
    "description": "Como Velo lida com fotos, preferências e diagnósticos de crash no Android.",
    "updated": "Última atualização · 10 de novembro de 2026",
    "sections": [
      [
        "Quem opera o Velo",
        "Velo é um editor de fotos operado por Armando Picón. Você pode usá-lo sem uma conta Velo."
      ],
      [
        "Fotos e preferências",
        "Velo acessa as fotos que você escolhe e processa-as em seu dispositivo. Ele armazena suas preferências localmente e usa arquivos temporários para pré-visualizações e exportações. Quando você escolhe salvar ou compartilhar um resultado, Velo fornece uma cópia para sua biblioteca de fotos ou para o aplicativo que você seleciona."
      ],
      [
        "Integração Gemini no Android",
        "Quando você pede ao Gemini para aplicar a moldura desfocada do Velo, o Android permite que Velo leia a foto autorizada. Velo gera uma cópia JPEG quadrada em seu cache e dá ao chamador acesso de leitura temporário a esse resultado. Velo mantém o original intacto e processa a foto sem enviá-la para os servidores Velo. O Google lida com os dados que você compartilha com o Gemini sob suas próprias políticas."
      ],
      [
        "Diagnóstico de falhas",
        "Nas versões com relatórios de falhas ativados, o Firebase Crashlytics recebe rastros de erro, identificadores de instalação e informações sobre o dispositivo e o sistema. O Velo usa esses dados para investigar falhas. Os relatórios não incluem fotos, nomes de arquivos nem metadados das fotos."
      ],
      [
        "Como gerenciar e excluir seus dados",
        "Abra as informações do aplicativo Velo nas configurações do Android. Limpar seu cache para remover arquivos temporários ou limpar o armazenamento do aplicativo para também redefinir suas preferências. Para remover as cópias que você salvou em sua biblioteca, exclua-as em seu aplicativo de fotos. Se você compartilhou uma cópia com outro aplicativo, gerencie essa cópia no aplicativo receptor. Para perguntas sobre diagnósticos, use o contato nesta página."
      ]
    ],
    "contactTitle": "Contato",
    "contact": "Para dúvidas sobre privacidade ou solicitações relacionadas aos seus dados, escreva para"
  },
  "es": {
    "title": "Política de privacidad de Velo",
    "description": "Cómo Velo trata las fotos, las preferencias y los datos de diagnóstico en Android.",
    "updated": "Última actualización · 10 de noviembre de 2026",
    "sections": [
      [
        "Quién gestiona Velo",
        "Velo es un editor de fotos de Armando Picón. Puedes usarlo sin crear una cuenta de Velo."
      ],
      [
        "Fotos y preferencias",
        "Velo accede a las fotos que eliges y las procesa en el dispositivo. Guarda tus preferencias localmente y usa archivos temporales para las vistas previas y las exportaciones. Cuando eliges guardar o compartir un resultado, Velo entrega una copia a la galería o a la aplicación que seleccionas."
      ],
      [
        "Integración con Gemini en Android",
        "Cuando pides a Gemini que aplique el marco difuminado de Velo, Android permite que Velo lea la foto autorizada. Velo genera una copia JPEG cuadrada en su caché y concede al solicitante acceso temporal de lectura al resultado. Velo conserva el archivo original y procesa la foto sin enviarla a servidores de Velo. Google gestiona los datos que compartes con Gemini conforme a sus propias políticas."
      ],
      [
        "Diagnósticos de fallos",
        "En versiones con informes de fallos habilitados, Firebase Crashlytics recibe diagnósticos como trazas de errores, identificadores de instalación e información del dispositivo y del sistema. Velo usa estos datos para investigar fallos. Velo no adjunta fotos, nombres de archivo ni metadatos de fotos a los informes."
      ],
      [
        "Cómo gestionar y borrar tus datos",
        "En los ajustes de Android, abre la información de la aplicación Velo. Puedes borrar su caché para eliminar los archivos temporales o borrar el almacenamiento de la app para restablecer también tus preferencias. Para borrar las copias guardadas en la galería, elimínalas desde tu aplicación de fotos. Si compartiste una copia con otra app, gestiona esa copia desde la app que la recibió. Para consultas sobre diagnósticos, usa el contacto de esta página."
      ]
    ],
    "contactTitle": "Contacto",
    "contact": "Para consultas de privacidad o solicitudes sobre tus datos, escribe a"
  },
  "en": {
    "title": "Velo Privacy Policy",
    "description": "How Velo handles photos, preferences, and crash diagnostics on Android.",
    "updated": "Last updated · November 10, 2026",
    "sections": [
      [
        "Who operates Velo",
        "Velo is a photo editor operated by Armando Picón. You can use it without a Velo account."
      ],
      [
        "Photos and preferences",
        "Velo accesses the photos you choose and processes them on your device. It stores your preferences locally and uses temporary files for previews and exports. When you choose to save or share a result, Velo provides a copy to your photo library or to the app you select."
      ],
      [
        "Gemini integration on Android",
        "When you ask Gemini to apply the Velo blurred frame, Android lets Velo read the authorized photo. Velo generates a square JPEG copy in its cache and gives the caller temporary read access to that result. Velo keeps the original intact and processes the photo without sending it to Velo servers. Google handles the data you share with Gemini under its own policies."
      ],
      [
        "Crash diagnostics",
        "In builds with crash reporting enabled, Firebase Crashlytics receives diagnostics such as crash traces, installation identifiers, and device and system information. Velo uses these diagnostics to investigate crashes. Velo does not attach photos, file names, or photo metadata to crash reports."
      ],
      [
        "How to manage and delete your data",
        "Open the Velo app information in Android settings. Clear its cache to remove temporary files or clear its app storage to also reset your preferences. To remove copies you saved to your library, delete them in your photo app. If you shared a copy with another app, manage that copy in the receiving app. For questions about diagnostics, use the contact on this page."
      ]
    ],
    "contactTitle": "Contact",
    "contact": "For privacy questions or requests about your data, email"
  }
} as const;

function getLocale(locale: string): Locale {
  return locale === 'pt' || locale === 'en' ? locale : 'es';
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const locale = getLocale(params.locale);
  const copy = content[locale];

  return siteMetadata(locale, 'privacy/velo/', `${copy.title} - picon.dev`, copy.description);
}

export default function VeloPrivacyPage({ params }: { params: { locale: string } }) {
  const locale = getLocale(params.locale);
  unstable_setRequestLocale(locale);
  const copy = content[locale];
  return (
    <main className="min-h-screen bg-white transition-colors dark:bg-[#0b0f19]">
      <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <header className="mb-12 border-b border-gray-200 pb-8 dark:border-gray-800">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400">
            Velo · Android
          </p>
          <h1 className="mb-4 text-4xl font-bold text-gray-900 dark:text-gray-100 md:text-5xl">
            {copy.title}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">{copy.updated}</p>
        </header>

        <div className="space-y-10">
          {copy.sections.map(([title, body]) => (
            <section key={title}>
              <h2 className="mb-3 text-2xl font-bold text-gray-900 dark:text-gray-100 md:text-3xl">
                {title}
              </h2>
              <p className="text-lg leading-8 text-gray-700 dark:text-gray-300">{body}</p>
            </section>
          ))}

          <section className="rounded-2xl bg-indigo-50 p-6 dark:bg-indigo-950/40">
            <h2 className="mb-3 text-2xl font-bold text-gray-900 dark:text-gray-100 md:text-3xl">
              {copy.contactTitle}
            </h2>
            <p className="text-lg leading-8 text-gray-700 dark:text-gray-300">
              {copy.contact}{' '}
              <a
                className="font-semibold text-indigo-700 underline-offset-4 hover:underline dark:text-indigo-300"
                href="mailto:hello.devpicon@gmail.com"
              >
                hello.devpicon@gmail.com
              </a>
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
