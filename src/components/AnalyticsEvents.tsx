'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { trackEvent } from '@/lib/analytics';

function trackClick(event: MouseEvent) {
  if (!(event.target instanceof Element)) return;
  const control = event.target.closest<HTMLElement>('a,button');
  if (!control) return;

  const page_locale = location.pathname.split('/')[1];
  const { gaEvent, gaLabel, gaType } = control.dataset;
  const link = control instanceof HTMLAnchorElement ? control : null;
  if (link?.protocol === 'mailto:') {
    trackEvent('email_click', { link_label: 'mailto', page_locale });
    return;
  }

  const external = link && ['http:', 'https:'].includes(link.protocol) && link.host !== location.host;
  if (gaEvent && gaLabel) {
    trackEvent(gaEvent, {
      link_label: gaLabel, page_locale,
      ...(gaType && { content_type: gaType }),
      ...(gaEvent === 'outbound_click' && external && { link_domain: link.host }),
    });
  } else if (external) {
    trackEvent('outbound_click', { link_domain: link.host, link_label: gaLabel || link.host, page_locale });
  }
}

// A locale switch can remount the layout within the same document. A full reload resets this value.
let lastPath: string | undefined;

export default function AnalyticsEvents() {
  const pathname = usePathname();
  useEffect(() => {
    document.addEventListener('click', trackClick, true);
    return () => document.removeEventListener('click', trackClick, true);
  }, []);

  useEffect(() => {
    if (lastPath !== undefined && lastPath !== pathname) {
      trackEvent('page_view', { page_location: location.origin + pathname, page_locale: pathname.split('/')[1] });
    }
    lastPath = pathname;
  }, [pathname]);
  return null;
}
