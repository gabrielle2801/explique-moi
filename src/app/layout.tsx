import { Outfit } from "next/font/google";
import Script from "next/script";
import "./globals.css";

import AnalyticsProvider from "./AnalyticsProvider";
import Footer from "../components/Footer";

import type { Viewport } from "next";

const outfit = Outfit({ subsets: ["latin"] });

export const viewport: Viewport = {
  themeColor: "#4f46e5",
};

export const metadata = {
  title: "Explique-moi 🌟",
  description: "Réponses adaptées pour les enfants curieux",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Explique-moi",
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const goatCounterUrl = process.env.NEXT_PUBLIC_GOATCOUNTER_URL;
  const sanitizedUrl = goatCounterUrl?.replace(/\/$/, "");

  return (
    <html lang="fr">
      <body className={outfit.className}>
        {sanitizedUrl ? (
          <Script
            id="goatcounter-script"
            strategy="afterInteractive"
            src="https://gc.zgo.at/count.js"
            data-goatcounter={`${sanitizedUrl}/count`}
          />
        ) : null}

        <AnalyticsProvider />
        <main className="container">{children}</main>
        <Footer />

      </body>
    </html>
  );
}
