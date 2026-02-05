'use client';

import { useEffect } from 'react';
import Script from 'next/script';

export default function AnalyticsProvider() {
    const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
    const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
    const posthogHost = process.env.NEXT_PUBLIC_POSTHOG_HOST;

    useEffect(() => {
        if (typeof window === 'undefined') return;

        // Init PostHog if configured
        if (posthogKey && posthogHost) {
            import('posthog-js').then(({ default: posthog }) => {
                posthog.init(posthogKey, {
                    api_host: posthogHost,
                    loaded: (ph) => {
                        if (process.env.NODE_ENV === 'development') ph.opt_out_capturing();
                    },
                    capture_pageview: false, // We track manually if needed, or let Next.js router handle it broadly? 
                    // Actually usually standard is auto-capture. But for privacy we might prefer explicit.
                    // For this MVP, let's keep it simple.
                });
            });
        }
    }, [posthogKey, posthogHost]);

    return (
        <>
            {/* Plausible Script Injection */}
            {plausibleDomain && (
                <Script
                    defer
                    data-domain={plausibleDomain}
                    src="https://plausible.io/js/script.js"
                />
            )}
        </>
    );
}
