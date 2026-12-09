import { useCallback } from 'react';

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1']);

function isAnalyticsEnabled(): boolean {
  if (typeof window === 'undefined' || typeof gtag !== 'function') {
    return false;
  }
  const host = window.location.hostname;
  return !LOCAL_HOSTS.has(host) && !host.endsWith('.local');
}

export const useAnalytics = () => {
  const trackEvent = useCallback(
    (eventName: string, eventCategory: string, eventLabel?: string, value?: number) => {
      if (!isAnalyticsEnabled()) return;
      gtag('event', eventName, {
        event_category: eventCategory,
        event_label: eventLabel,
        value: value ?? 1,
      });
    },
    []
  );

  const trackPageView = useCallback((pagePath: string, pageTitle: string) => {
    if (!isAnalyticsEnabled()) return;
    gtag('event', 'page_view', {
      page_path: pagePath,
      page_location: window.location.href,
      page_title: pageTitle,
    });
  }, []);

  const trackUserEngagement = useCallback((engagementType: string, duration?: number) => {
    if (!isAnalyticsEnabled()) return;
    gtag('event', 'user_engagement', {
      event_category: 'engagement',
      event_label: engagementType,
      value: duration ?? 1,
    });
  }, []);

  const trackDownload = useCallback((fileName: string) => {
    if (!isAnalyticsEnabled()) return;
    gtag('event', 'file_download', {
      event_category: 'downloads',
      event_label: fileName,
      value: 1,
    });
  }, []);

  const trackOutboundLink = useCallback((url: string, linkText: string) => {
    if (!isAnalyticsEnabled()) return;
    gtag('event', 'click', {
      event_category: 'outbound',
      event_label: `${linkText}: ${url}`,
      value: 1,
    });
  }, []);

  const trackResumeClick = useCallback((source: string) => {
    if (!isAnalyticsEnabled()) return;
    gtag('event', 'resume_click', {
      event_category: 'career',
      event_label: source,
    });
  }, []);

  const trackCaseStudyOpen = useCallback(
    (studyId: string, studyTitle: string, source: string) => {
      if (!isAnalyticsEnabled()) return;
      gtag('event', 'case_study_open', {
        event_category: 'portfolio',
        study_id: studyId,
        event_label: studyTitle,
        source,
      });
    },
    []
  );

  const trackSocialClick = useCallback((platform: string, source: string) => {
    if (!isAnalyticsEnabled()) return;
    gtag('event', 'social_click', {
      event_category: 'outbound',
      platform,
      source,
    });
  }, []);

  const trackSideBrandClick = useCallback((brand: 'takaful' | 'lasagna', source: string) => {
    if (!isAnalyticsEnabled()) return;
    gtag('event', 'side_brand_click', {
      event_category: 'conversion',
      brand,
      source,
    });
  }, []);

  return {
    trackEvent,
    trackPageView,
    trackUserEngagement,
    trackDownload,
    trackOutboundLink,
    trackResumeClick,
    trackCaseStudyOpen,
    trackSocialClick,
    trackSideBrandClick,
  };
};
