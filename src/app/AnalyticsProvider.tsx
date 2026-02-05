"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function AnalyticsProvider() {
  const pathname = usePathname();

  useEffect(() => {
    // Pageview GoatCounter (App Router compatible)
    if (typeof window !== "undefined" && window.goatcounter?.count) {
      window.goatcounter.count({
        path: pathname,
        title: document.title,
        event: false, // pageview (pas un event custom)
      });
    }
  }, [pathname]);

  return null;
}
