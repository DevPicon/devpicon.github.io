import { fireEvent, render, screen } from '@testing-library/react';
import { usePathname } from 'next/navigation';
import AnalyticsEvents from '../AnalyticsEvents';

jest.mock('next/navigation', () => ({ usePathname: jest.fn() }));

beforeEach(() => {
  history.replaceState(null, '', '/es/');
  jest.mocked(usePathname).mockReturnValue('/es/');
  localStorage.setItem('cookie-consent', 'accepted');
  window.gtag = jest.fn();
});
afterEach(() => {
  delete window.gtag;
  localStorage.clear();
});

it('dispatches marked clicks once, resolves nested targets and keeps outbound parameters anonymous', () => {
  render(<div onClick={event => event.preventDefault()}>
    <AnalyticsEvents />
    <a href="https://example.org/slides" data-ga-event="talk_resource_click" data-ga-label="slides" data-ga-type="talk"><span>Slides</span></a>
    <a href="https://example.org/private?query=value">External</a>
    <a href="https://example.org/profile" data-ga-event="outbound_click" data-ga-label="speakerdeck">Profile</a>
    <a href="mailto:private@example.org?subject=hello">Mail</a>
    <a href="/es/apps/">Apps</a>
    <button data-ga-event="cta_click" data-ga-label="hero_contact">Contact</button>
  </div>);
  for (const text of ['Slides', 'External', 'Profile', 'Mail', 'Apps', 'Contact']) {
    fireEvent.click(screen.getByText(text));
  }
  expect(jest.mocked(window.gtag!).mock.calls).toEqual([
    ['event', 'talk_resource_click', { page_locale: 'es', link_label: 'slides', content_type: 'talk' }],
    ['event', 'outbound_click', { page_locale: 'es', link_label: 'example.org', link_domain: 'example.org' }],
    ['event', 'outbound_click', { page_locale: 'es', link_label: 'speakerdeck', link_domain: 'example.org' }],
    ['event', 'email_click', { page_locale: 'es', link_label: 'mailto' }],
    ['event', 'cta_click', { page_locale: 'es', link_label: 'hero_contact' }],
  ]);
});

it('leaves initial page views to GA and tracks one view when a locale change remounts the layout', () => {
  const first = render(<AnalyticsEvents />);
  expect(window.gtag).not.toHaveBeenCalled();
  first.unmount();
  history.pushState(null, '', '/pt/?private=value');
  jest.mocked(usePathname).mockReturnValue('/pt/');
  const next = render(<AnalyticsEvents />);
  next.rerender(<AnalyticsEvents />);
  expect(window.gtag).toHaveBeenCalledTimes(1);
  expect(window.gtag).toHaveBeenCalledWith('event', 'page_view', {
    page_location: location.origin + '/pt/', page_locale: 'pt',
  });
});
