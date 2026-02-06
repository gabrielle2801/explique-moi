// Privacy-friendly analytics wrapper

type AnalyticsProps = Record<string, any>;

// Define window types for external libraries
declare global {
  interface Window {
    plausible?: (eventName: string, options?: { props?: AnalyticsProps }) => void;
    posthog?: {
      capture: (eventName: string, properties?: AnalyticsProps) => void;
      init: (apiKey: string, options?: any) => void;
    };
    goatcounter?: {
      count: (data: { path: string; title: string; event: boolean }) => void;
    };
  }
}

/**
 * Canonical event names (keep them stable).
 */
export const EVENTS = {
  QUESTION_SUBMITTED: "question_submitted",
  LIMIT_REACHED: "limit_reached",
  PREMIUM_CLICK: "premium_click",
} as const;

export type EventName = (typeof EVENTS)[keyof typeof EVENTS];

/**
 * Main tracking function:
 * - Supports Plausible, PostHog, GoatCounter (if present)
 * - Falls back to console logs in dev
 */
export function track(eventName: string, props?: AnalyticsProps) {
  if (typeof window === "undefined") return;

  // 1) Plausible (si tu l'utilises encore)
  if (window.plausible) {
    window.plausible(eventName, { props });
  }

  // 2) PostHog (si tu l'utilises encore)
  if (window.posthog) {
    try {
      window.posthog.capture(eventName, props);
    } catch (e) {
      console.error("[Analytics] PostHog capture failed", e);
    }
  }

  // 3) GoatCounter
  if (window.goatcounter?.count) {
    try {
      const encoded = encodeURIComponent(eventName);
      window.goatcounter.count({
        // Keep a dedicated "events" namespace for readability in GoatCounter
        path: `/event/${encoded}`,
        title: eventName,
        event: true,
      });
    } catch (e) {
      console.error("[Analytics] GoatCounter count failed", e);
    }
  }

  // 4) Fallback / Dev Logging
  const hasProvider = !!(window.plausible || window.posthog || window.goatcounter);
  const isDev = process.env.NODE_ENV === "development";

  if (isDev || !hasProvider) {
    console.log(`[Analytics] call: ${eventName}`, props || {});
  }
}

/**
 * Backward-compatible alias.
 * You can keep using trackEvent("premium_click") everywhere if you want.
 */
export function trackEvent(eventName: string, props?: AnalyticsProps) {
  return track(eventName, props);
}

/**
 * Optional convenience helpers for your 3 key events
 * (to reduce typos and make call sites super readable)
 */
export function trackQuestionSubmitted(props?: AnalyticsProps) {
  return track(EVENTS.QUESTION_SUBMITTED, props);
}

export function trackLimitReached(props?: AnalyticsProps) {
  if (typeof window !== "undefined") {
    // Guard: fire only once per session
    const KEY = "gc_limit_reached_fired";
    if (sessionStorage.getItem(KEY)) return;
    sessionStorage.setItem(KEY, "true");
  }
  return track(EVENTS.LIMIT_REACHED, props);
}

export function trackPremiumClick(props?: AnalyticsProps) {
  return track(EVENTS.PREMIUM_CLICK, props);
}
