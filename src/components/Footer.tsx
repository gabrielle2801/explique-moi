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
             <div style={{ display: 'flex', gap: '8px 16px', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', lineHeight: '2' }}>
                <Link href="/mentions-legales" style={{ textDecoration: 'none', color: 'inherit', padding: '6px 8px', borderRadius: '4px', transition: 'var(--transition-fast)' }}>
                    Mentions légales
                </Link>
                <span style={{ color: '#ccc', userSelect: 'none' }}>•</span>
                <Link href="/confidentialite" style={{ textDecoration: 'none', color: 'inherit', padding: '6px 8px', borderRadius: '4px', transition: 'var(--transition-fast)' }}>
                    Politique de confidentialité
                </Link>
                <span style={{ color: '#ccc', userSelect: 'none' }}>•</span>
                <Link href="/conditions" style={{ textDecoration: 'none', color: 'inherit', padding: '6px 8px', borderRadius: '4px', transition: 'var(--transition-fast)' }}>
                    Conditions d’utilisation
                </Link>
                <span style={{ color: '#ccc', userSelect: 'none' }}>•</span>
                <a href="mailto:explique.moi.app@gmail.com" style={{ textDecoration: 'none', color: 'inherit', padding: '6px 8px', borderRadius: '4px', transition: 'var(--transition-fast)' }}>
                    Contact
                </a>
            </div>
            <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>
                Explique-moi © {new Date().getFullYear()} — Fait avec ❤️ pour les familles
            </div>
        </footer>
    );
}
