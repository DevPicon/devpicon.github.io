import { getRequestConfig } from 'next-intl/server';

export { locales, type Locale } from './locales';

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = await requestLocale;

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default
  };
});
