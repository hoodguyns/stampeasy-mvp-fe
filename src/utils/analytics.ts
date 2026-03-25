/**
 * Analytics Utility
 * 
 * Tracks user events for product analytics
 * 
 * PRODUCTION NOTES:
 * - Consider privacy regulations (GDPR, CCPA)
 * - Implement consent management
 * - Use production analytics (Google Analytics 4, Mixpanel, Amplitude)
 * - Add user identification for authenticated analytics
 * - Implement event schema validation
 * - Add sampling for high-volume events
 */

import axios from 'axios';

const API_BASE_URL = (import.meta as any).env.VITE_API_BASE_URL || 'http://localhost:3000/api';
const GA_ID = (import.meta as any).env.VITE_GA_ID;

// Event names (type-safe)
export type AnalyticsEvent =
  | 'search'
  | 'vendor_click'
  | 'order_initiated'
  | 'checkout_success'
  | 'signup'
  | 'vendor_signup'
  | 'kyc_submitted'
  | 'page_view'
  | 'vendor_filter_applied'
  | 'pricing_viewed'
  | 'contact_form_submitted';

export interface EventPayload {
  [key: string]: any;
}

/**
 * Track an analytics event
 */
export async function track(event: AnalyticsEvent, payload: EventPayload = {}) {
  const eventData = {
    event,
    payload,
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent,
    url: window.location.href,
    referrer: document.referrer
  };

  // Send to Google Analytics if configured
  if (GA_ID && typeof window.gtag === 'function') {
    window.gtag('event', event, payload);
  }

  // Send to our backend (always)
  try {
    await axios.post(`${API_BASE_URL}/analytics`, eventData);
  } catch (error) {
    // Fail silently - don't break user experience for analytics
    console.error('Analytics error:', error);
  }
}

/**
 * Track page view
 */
export function trackPageView(pagePath: string, pageTitle?: string) {
  track('page_view', {
    page_path: pagePath,
    page_title: pageTitle || document.title
  });
}

/**
 * Track search event
 */
export function trackSearch(query: {
  state?: string;
  documentType?: string;
  searchTerm?: string;
}) {
  track('search', query);
}

/**
 * Track vendor interaction
 */
export function trackVendorClick(vendorId: string, vendorName: string) {
  track('vendor_click', {
    vendor_id: vendorId,
    vendor_name: vendorName
  });
}

/**
 * Track order events
 */
export function trackOrderInitiated(orderData: {
  orderId?: string;
  amount: number;
  documentType: string;
}) {
  track('order_initiated', orderData);
}

export function trackCheckoutSuccess(orderData: {
  orderId: string;
  amount: number;
  paymentMethod: string;
}) {
  track('checkout_success', orderData);
}

/**
 * Track signup events
 */
export function trackSignup(role: 'customer' | 'vendor', userId: string) {
  const event = role === 'vendor' ? 'vendor_signup' : 'signup';
  track(event, {
    user_id: userId,
    role
  });
}

/**
 * Track KYC submission
 */
export function trackKYCSubmitted(kycData: {
  userId: string;
  documentTypes: string[];
}) {
  track('kyc_submitted', kycData);
}

/**
 * Initialize Google Analytics
 * Call this in your main App component
 */
export function initializeAnalytics() {
  if (!GA_ID) {
    console.log('Google Analytics not configured');
    return;
  }

  // Load gtag.js script
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);

  // Initialize gtag
  window.dataLayer = window.dataLayer || [];
  function gtag(...args: any[]) {
    window.dataLayer.push(args);
  }
  window.gtag = gtag;

  gtag('js', new Date());
  gtag('config', GA_ID, {
    send_page_view: false // We'll track page views manually
  });
}

// TypeScript declarations for gtag
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}