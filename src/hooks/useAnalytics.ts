
export const useAnalytics = () => {
  const trackEvent = (eventName: string, eventCategory: string, eventLabel?: string, value?: number) => {
    if (typeof gtag !== 'undefined') {
      gtag('event', eventName, {
        event_category: eventCategory,
        event_label: eventLabel,
        value: value || 1
      });
    }
  };

  const trackPageView = (pagePath: string, pageTitle: string) => {
    if (typeof gtag !== 'undefined') {
      gtag('config', 'G-PMZ1TZ96SJ', {
        page_path: pagePath,
        page_title: pageTitle
      });
    }
  };

  const trackUserEngagement = (engagementType: string, duration?: number) => {
    if (typeof gtag !== 'undefined') {
      gtag('event', 'user_engagement', {
        event_category: 'engagement',
        event_label: engagementType,
        value: duration || 1
      });
    }
  };

  const trackDownload = (fileName: string) => {
    if (typeof gtag !== 'undefined') {
      gtag('event', 'file_download', {
        event_category: 'downloads',
        event_label: fileName,
        value: 1
      });
    }
  };

  const trackOutboundLink = (url: string, linkText: string) => {
    if (typeof gtag !== 'undefined') {
      gtag('event', 'click', {
        event_category: 'outbound',
        event_label: `${linkText}: ${url}`,
        value: 1
      });
    }
  };

  return {
    trackEvent,
    trackPageView,
    trackUserEngagement,
    trackDownload,
    trackOutboundLink
  };
};
