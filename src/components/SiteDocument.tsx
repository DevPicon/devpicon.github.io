import type { Locale } from "@/locales";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../styles/globals.css";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/devpicon-black.png', sizes: '64x64', type: 'image/png', media: '(prefers-color-scheme: light)' },
      { url: '/devpicon-white.png', sizes: '64x64', type: 'image/png', media: '(prefers-color-scheme: dark)' },
    ],
  },
  title: "Armando Picón | Mobile Developer & Content Creator",
  description: "Android Engineer, Technical Leader, Speaker, Designer, and Content Creator",
};

// Runs during HTML parsing, before the browser can paint the page or hydrate React.
const initialTheme = `(() => {
  let theme;
  try { theme = localStorage.getItem('theme'); } catch {}
  if (theme !== 'light' && theme !== 'dark') {
    theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.classList.toggle('dark', theme === 'dark');
  document.documentElement.classList.toggle('light', theme === 'light');
})();`;

export default function SiteDocument({
  locale,
  children,
}: Readonly<{
  locale: Locale;
  children: React.ReactNode;
}>) {
  return (
    <html lang={locale} className="dark" suppressHydrationWarning>
      {/* The static App Router document needs a parser-blocking theme script. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head><script dangerouslySetInnerHTML={{ __html: initialTheme }} /></head>
      <body className={inter.className}>
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
