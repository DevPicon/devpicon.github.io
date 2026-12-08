declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(name: string, params?: Record<string, string | number>) {
  try {
    if (typeof window !== 'undefined' && window.localStorage.getItem('cookie-consent') === 'accepted') {
      window.gtag?.('event', name, params);
    }
  } catch {
    // Storage restrictions and analytics failures must not interrupt an interaction.
  }
}
