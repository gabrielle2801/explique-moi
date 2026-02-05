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
        path: `/e/${encoded}`,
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
