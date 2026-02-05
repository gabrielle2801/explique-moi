import { Outfit } from 'next/font/google';
import './globals.css';

const outfit = Outfit({ subsets: ['latin'] });

export const metadata = {
    title: 'Explique-moi 🌟',
    description: 'Réponses adaptées pour les enfants curieux',
    manifest: '/manifest.webmanifest',
    themeColor: '#4fc3f7',
    appleWebApp: {
        capable: true,
        statusBarStyle: 'default',
        title: 'Explique-moi',
    },
    icons: {
        icon: [
            { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
            { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' }
        ],
        apple: '/apple-touch-icon.png',
    },
};

import AnalyticsProvider from './AnalyticsProvider';
import Footer from '../components/Footer';

export default function RootLayout({ children }) {
    return (
        <html lang="fr">
            <body className={outfit.className}>
                <AnalyticsProvider />
                <main className="container">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}
