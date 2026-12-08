import SiteDocument from '@/components/SiteDocument';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, unstable_setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales, Locale } from '@/i18n';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AnalyticsEvents from '@/components/AnalyticsEvents';
import CookieConsent from '@/components/CookieConsent';

export { metadata } from '@/components/SiteDocument';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const { locale } = params;

  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  // Enable static rendering
  unstable_setRequestLocale(locale);

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  return (
    <SiteDocument locale={locale as Locale}>
      <NextIntlClientProvider messages={messages} locale={locale}>
        <div className="fixed top-0 left-0 right-0 z-50">
          <Navbar />
        </div>
        <div style={{ paddingTop: '4rem' }}>
          {children}
        </div>
        <Footer />
        <CookieConsent />
        <AnalyticsEvents />
      </NextIntlClientProvider>
    </SiteDocument>
  );
}
