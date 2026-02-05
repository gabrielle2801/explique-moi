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
    }
}

export function track(eventName: string, props?: AnalyticsProps) {
    if (typeof window === 'undefined') return;

    // 1. Plausible
    if (window.plausible) {
        window.plausible(eventName, { props });
    }

    // 2. PostHog
    if (window.posthog) {
        // Only if initialized
        try {
            window.posthog.capture(eventName, props);
        } catch (e) {
            console.error('[Analytics] PostHog capture failed', e);
        }
    }

    // 3. Fallback / Dev Logging
    // Log if explicitly in dev OR if no other provider is active (to ensure visibility)
    const hasProvider = !!(window.plausible || window.posthog);
    const isDev = process.env.NODE_ENV === 'development';

    if (isDev || !hasProvider) {
        console.log(`[Analytics] call: ${eventName}`, props || {});
    }
}
