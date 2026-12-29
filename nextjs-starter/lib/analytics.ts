'use client';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Safely sends a GA4 / Google Ads gtag event.
 * If gtag.js has not finished hydrating yet, queues the call into window.dataLayer
 * using the standard gtag arguments convention so no early events are lost.
 */
export function sendGtag(...args: unknown[]) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag(...args);
    return;
  }
  window.dataLayer = window.dataLayer || [];
  // Standard gtag.js expects an Arguments object; emulate via helper call
  (function pushArgs(..._unused: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  })(...args);
}

export function trackEvent(eventName: string, params?: Record<string, unknown>) {
  sendGtag('event', eventName, params || {});
}
