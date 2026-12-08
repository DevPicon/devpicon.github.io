import { trackEvent } from '../analytics';

beforeEach(() => localStorage.setItem('cookie-consent', 'accepted'));
afterEach(() => {
  delete window.gtag;
  localStorage.clear();
});

it('tolerates missing and failing analytics', () => {
  expect(() => trackEvent('email_copy')).not.toThrow();
  window.gtag = () => { throw new Error('blocked'); };
  expect(() => trackEvent('email_copy')).not.toThrow();
});

it('forwards the event name and fixed parameters', () => {
  window.gtag = jest.fn();
  const params = { event_label: 'Newsletter Form', value: 1 };
  trackEvent('newsletter_subscription', params);
  expect(window.gtag).toHaveBeenCalledWith('event', 'newsletter_subscription', params);
});

it('skips custom events before consent and after rejection', () => {
  window.gtag = jest.fn();
  localStorage.clear();
  trackEvent('cta_click');
  localStorage.setItem('cookie-consent', 'rejected');
  trackEvent('cta_click');
  expect(window.gtag).not.toHaveBeenCalled();
});
