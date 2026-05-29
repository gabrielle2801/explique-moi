import Link from 'next/link';
import pageStyles from '../page.module.css';

export default function MentionsLegales() {
    return (
        <div className={pageStyles.wrapper} style={{ padding: '0 20px', maxWidth: '800px', margin: '0 auto' }}>
            <header className={pageStyles.header} style={{ borderBottom: '1px solid var(--border)', padding: '20px 0', marginBottom: '30px' }}>
                <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--primary-color)', fontWeight: 'bold', fontSize: '1rem', transition: 'var(--transition-fast)' }}>
                    ← Retour à l’accueil
                </Link>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: '600' }}>Espace Confiance</div>
            </header>

            <div className="card fade-in" style={{ padding: '40px', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)', background: 'var(--card)', marginBottom: '50px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '30px' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--primary-color)', background: 'var(--primary-light)', padding: '4px 12px', borderRadius: '50px', alignSelf: 'flex-start' }}>
                        Mentions légales
                    </span>
                    <h1 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text-main)', margin: '0', letterSpacing: '-0.5px' }}>
                        Mentions légales
                    </h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', margin: '5px 0 0 0' }}>
                        Dernière mise à jour : <strong>29 mai 2026</strong>
                    </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', lineHeight: '1.6', color: 'var(--text-main)' }}>
                    
                    {/* 1. Éditeur du site */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            1. Éditeur du site
                        </h2>
                        <p style={{ margin: '0 0 12px 0' }}>
                            Explique-moi est un service édité par Gabrielle Coet dans le cadre de son activité indépendante de développement informatique déclarée en Allemagne.
                        </p>
                        <ul style={{ margin: '0', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <li><strong>Éditeur :</strong> Gabrielle Coet</li>
                            <li><strong>Statut juridique :</strong> Entrepreneure individuelle / activité indépendante enregistrée en Allemagne</li>
                            <li><strong>Adresse de l’éditeur :</strong> Hansjakobstr. 80, 81673 München, Allemagne</li>
                            <li><strong>Numéro SIREN / SIRET :</strong> Non applicable, l’activité étant déclarée en Allemagne.</li>
                            <li><strong>TVA Intracommunautaire :</strong> Non applicable à ce jour.</li>
                        </ul>
                    </section>

                    {/* 2. Contact */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            2. Contact
                        </h2>
                        <p style={{ margin: '0 0 10px 0' }}>
                            Pour toute demande, réclamation ou question, l’éditeur du service est joignable à l’adresse e-mail suivante :
                        </p>
                        <div style={{ display: 'inline-block', background: 'var(--bg)', padding: '8px 16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', fontWeight: 'bold', fontSize: '1rem', color: 'var(--primary-color)', fontFamily: 'monospace', wordBreak: 'break-all' }}>
                            explique.moi.app@gmail.com
                        </div>
                    </section>

                    {/* 3. Directrice de la publication */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            3. Directrice de la publication
                        </h2>
                        <p style={{ margin: '0' }}>
                            <strong>La directrice de la publication</strong> du site est : Gabrielle Coet
                        </p>
                    </section>

                    {/* 4. Hébergement */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            4. Hébergement
                        </h2>
                        <p style={{ margin: '0 0 10px 0' }}>
                            L’application Explique-moi est hébergée par :
                        </p>
                        <div style={{ background: 'var(--bg)', padding: '15px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                            <p style={{ margin: '0 0 4px 0', fontWeight: 'bold' }}>Vercel Inc.</p>
                            <p style={{ margin: '0 0 4px 0' }}>440 N Barranca Ave #4133</p>
                            <p style={{ margin: '0 0 4px 0' }}>Covina, CA 91723</p>
                            <p style={{ margin: '0' }}>États-Unis</p>
                        </div>
                    </section>

                    {/* 5. Propriété intellectuelle */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            5. Propriété intellectuelle
                        </h2>
                        <p style={{ margin: '0' }}>
                            L’ensemble des contenus disponibles sur ce site (les textes des explications, la charte graphique, les logos, la structure de navigation, les interfaces utilisateurs et les contenus pédagogiques) est protégé par le droit d’auteur et de la propriété intellectuelle. Toute copie, reproduction, modification ou extraction massive de ces données est strictement interdite sans notre accord préalable et écrit.
                        </p>
                    </section>

                    {/* 6. Responsabilité */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            6. Limite de responsabilité
                        </h2>
                        <p style={{ margin: '0', fontStyle: 'italic' }}>
                            « Explique-moi s’efforce de fournir des contenus clairs et adaptés aux enfants de 5 à 8 ans, mais ne garantit pas l’absence d’erreurs ou d’interruptions. Le service ne remplace pas un parent, l’école ou un professionnel. »
                        </p>
                    </section>

                    {/* 7. Données personnelles */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            7. Données personnelles
                        </h2>
                        <p style={{ margin: '0' }}>
                            Pour toute information relative au traitement de vos données personnelles et à l’exercice de vos droits RGPD, vous pouvez vous reporter à notre page dédiée : <Link href="/confidentialite" style={{ color: 'var(--primary-color)', textDecoration: 'underline', fontWeight: 'bold' }}>Politique de confidentialité</Link>.
                        </p>
                    </section>

                    {/* 8. Conditions d’utilisation */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            8. Conditions d’utilisation et d’abonnement
                        </h2>
                        <p style={{ margin: '0' }}>
                            L’encadrement légal de nos offres gratuites et abonnements payants Premium est détaillé au sein de notre page : <Link href="/conditions" style={{ color: 'var(--primary-color)', textDecoration: 'underline', fontWeight: 'bold' }}>Conditions d’utilisation</Link>.
                        </p>
                    </section>

                </div>
            </div>
        </div>
    );
}
