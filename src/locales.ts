export const locales = ['es', 'en', 'pt'] as const;
export type Locale = (typeof locales)[number];
export const languageNames = { es: 'Español', en: 'English', pt: 'Português' };
export const openGraphLocales = { es: 'es_CL', en: 'en_US', pt: 'pt_BR' };
