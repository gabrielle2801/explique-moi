import Link from 'next/link';
import pageStyles from '../page.module.css';

export default function Confidentialite() {
    return (
        <div className={pageStyles.wrapper}>
            <header className={pageStyles.header}>
                <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 'bold' }}>
                    ← Retour
                </Link>
                <div className={pageStyles.logo} style={{ fontSize: '1.2rem' }}>Politique de confidentialité</div>
            </header>

            <div className="card fade-in" style={{ marginTop: '20px' }}>
                <h1 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Politique de confidentialité</h1>

                <p style={{ marginBottom: '20px', fontStyle: 'italic' }}>La protection de la vie privée des familles est une priorité pour Explique-moi.</p>

                <section style={{ marginBottom: '20px' }}>
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>1. Données personnelles</h2>
                    <p>Explique-moi ne collecte aucune donnée personnelle concernant les enfants.</p>
                    <p style={{ marginTop: '10px' }}>L’application peut collecter de manière limitée des informations techniques anonymes (type d’appareil, navigateur) ainsi que des données d’usage anonymisées, uniquement dans le but d’améliorer l’application.</p>
                    <p style={{ marginTop: '10px' }}>Aucune donnée ne permet d’identifier personnellement un utilisateur ou un enfant.</p>
                </section>

                <section style={{ marginBottom: '20px' }}>
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>2. Utilisation du micro et de l’audio</h2>
                    <p>La fonctionnalité de dictée vocale active le micro de l’appareil uniquement lorsque l’utilisateur clique volontairement sur le bouton « Dicter la question ».</p>
                    <p style={{ marginTop: '10px' }}>Aucun enregistrement audio n’est stocké, conservé ou transmis à un serveur.</p>
                    <p style={{ marginTop: '10px' }}>La lecture audio des réponses utilise les capacités vocales natives du navigateur.</p>
                </section>

                <section style={{ marginBottom: '20px' }}>
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>3. Cookies et outils de mesure d’audience</h2>
                    <p>Explique-moi utilise uniquement des outils de mesure d’audience respectueux de la vie privée, sans cookies publicitaires et sans suivi individualisé.</p>
                    <p style={{ marginTop: '10px' }}>Les données collectées servent uniquement à comprendre l’usage de l’application et à en améliorer le fonctionnement.</p>
                </section>

                <section style={{ marginBottom: '20px' }}>
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>4. Utilisation par les enfants</h2>
                    <p>Explique-moi est conçu pour être utilisé avec un adulte. L’application ne propose pas de création de compte enfant et ne cible pas une utilisation autonome par les enfants.</p>
                </section>

                <section style={{ marginBottom: '20px' }}>
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>5. Contact</h2>
                    <p>Pour toute question relative à la protection des données personnelles :</p>
                    <p>[ton email de contact]</p>
                </section>

                <section>
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>6. Évolution de la politique</h2>
                    <p>Cette politique de confidentialité peut être mise à jour afin de rester conforme aux évolutions légales et techniques.</p>
                </section>
            </div>
        </div>
    );
}
