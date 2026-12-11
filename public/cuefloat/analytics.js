(() => {
  const banner = document.querySelector('.consent');
  const consentKey = 'cookie-consent';
  const measurementId = 'G-WRZ0G12DGD';

  function startAnalytics() {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    window.gtag('js', new Date());
    // The config command sends the initial page_view automatically.
    window.gtag('config', measurementId);
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.append(tag);
  }

  let choice;
  try {
    choice = localStorage.getItem(consentKey);
  } catch {
    // Visitors can still choose for this page if storage is unavailable.
  }
  if (choice === 'accepted') {
    startAnalytics();
  } else if (choice !== 'rejected') {
    banner.hidden = false;
    banner.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-choice]');
      if (!button || banner.hidden) return;
      banner.hidden = true;
      try {
        localStorage.setItem(consentKey, button.dataset.choice);
      } catch {
        // Apply the choice to this page only.
      }
      if (button.dataset.choice === 'accepted') startAnalytics();
    });
  }
})();
