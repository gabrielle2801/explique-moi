import Link from 'next/link';

export default function Footer() {
    return (
        <footer style={{
            textAlign: 'center',
            padding: '20px',
            fontSize: '0.8rem',
            color: '#888',
            marginTop: 'auto',
            borderTop: '1px solid #eaeaea',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            alignItems: 'center'
        }}>
            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', justifyContent: 'center' }}>
                <Link href="/mentions-legales" style={{ textDecoration: 'none', color: 'inherit' }}>
                    Mentions légales
                </Link>
                <span>•</span>
                <Link href="/confidentialite" style={{ textDecoration: 'none', color: 'inherit' }}>
                    Politique de confidentialité
                </Link>
                <span>•</span>
                <a href="mailto:contact@explique-moi.com" style={{ textDecoration: 'none', color: 'inherit' }}>
                    Contact
                </a>
            </div>
            <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>
                Explique-moi © {new Date().getFullYear()} — Fait avec ❤️ pour les familles
            </div>
        </footer>
    );
}
