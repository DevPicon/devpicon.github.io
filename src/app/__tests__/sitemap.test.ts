import sitemap from '@/app/sitemap';

jest.mock('@/i18n', () => ({ locales: ['es', 'en', 'pt'] }));

describe('sitemap', () => {
  const urls = sitemap().map((entry) => entry.url);

  it.each(['es', 'en', 'pt'])('lists the %s app, contribution and privacy pages', (locale) => {
    for (const route of ['apps/', 'talks/', 'support/', 'privacy/velo/', 'privacy/devpicon-content/', 'apps/devpicon-content/']) {
      expect(urls).toContain(`https://picon.dev/${locale}/${route}`);
    }
  });

  it('lists the static Emulator Hub and talk pages', () => {
    expect(urls).toEqual(expect.arrayContaining([
      'https://picon.dev/android-emulator-hub/',
      'https://picon.dev/android-emulator-hub/en/',
      'https://picon.dev/android-emulator-hub/pt/',
      'https://picon.dev/charlas/contexto-por-20-lucas/',
    ]));
  });

  it('has no duplicate URLs', () => {
    expect(new Set(urls).size).toBe(urls.length);
  });
});
