import Link from 'next/link';
import pageStyles from '../page.module.css';

export default function Conditions() {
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
                        CGU & CGV
                    </span>
                    <h1 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text-main)', margin: '0', letterSpacing: '-0.5px' }}>
                        Conditions générales d’utilisation et d’abonnement
                    </h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', margin: '5px 0 0 0' }}>
                        Dernière mise à jour : <strong>29 mai 2026</strong>
                    </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', lineHeight: '1.6', color: 'var(--text-main)' }}>
                    
                    {/* 1. Introduction */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            1. Introduction
                        </h2>
                        <p style={{ margin: '0' }}>
                            Bienvenue sur <strong>Explique-moi</strong> ! Cette application est conçue pour les familles, afin d’accompagner et de nourrir la curiosité naturelle des enfants curieux âgés de 5 à 8 ans grâce à des explications adaptées.
                        </p>
                    </section>

                    {/* 2. Acceptation des conditions */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            2. Acceptation des conditions
                        </h2>
                        <p style={{ margin: '0' }}>
                            L’accès et l’utilisation du service <strong>Explique-moi</strong> impliquent l’acceptation pleine et entière des présentes conditions générales. Si vous n’acceptez pas ces conditions, nous vous prions de ne pas utiliser notre service.
                        </p>
                    </section>

                    {/* 3. Description du service */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            3. Description du service
                        </h2>
                        <p style={{ margin: '0' }}>
                            Explique-moi propose un ensemble d’outils pédagogiques pour les familles, incluant des réponses adaptées à l’âge de l’enfant, des propositions d’activités simples à faire à la maison, des missions thématiques ludiques, un espace parent sécurisé, ainsi qu’une offre Premium avec accès illimité.
                        </p>
                    </section>

                    {/* 4. Usage familial */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            4. Usage familial
                        </h2>
                        <p style={{ margin: '0' }}>
                            Le service est strictement destiné à un usage personnel, privé, familial et non commercial. Toute exploitation commerciale ou revente des réponses ou des données de l’application est rigoureusement interdite.
                        </p>
                    </section>

                    {/* 5. Compte parent */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px', background: 'var(--primary-light)', padding: '15px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px', marginTop: '0' }}>
                            5. Compte parent exclusivement
                        </h2>
                        <p style={{ margin: '0 0 10px 0' }}>
                            La création d’un compte sur Explique-moi est réservée aux parents ou aux adultes responsables (tuteurs, éducateurs). 
                        </p>
                        <p style={{ margin: '0', fontWeight: 'bold' }}>
                            Aucun compte enfant n’est créé au sein de l’application. L’usage par un enfant doit obligatoirement s’effectuer sous le contrôle direct et la responsabilité d’un parent ou adulte référent.
                        </p>
                    </section>

                    {/* 6. Rôle pédagogique */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            6. Rôle pédagogique et limites
                        </h2>
                        <p style={{ margin: '0' }}>
                            Explique-moi est conçu comme un outil d’accompagnement, de soutien à l’apprentissage et de médiation en famille. Il ne remplace en aucun cas le dialogue avec le parent, l’enseignement prodigué à l’école, les conseils d’un professionnel de santé, d’un psychologue ou de tout autre spécialiste qualifié.
                        </p>
                    </section>

                    {/* 7. Nature des réponses */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            7. Nature des réponses fournies
                        </h2>
                        <p style={{ margin: '0' }}>
                            Les réponses générées par notre technologie sont vulgarisées et simplifiées pour être compréhensibles par des enfants de 5 à 8 ans. Elles ne prétendent pas à l’exhaustivité scientifique et peuvent contenir des simplifications et métaphores pédagogiques visant à faciliter la transmission des connaissances.
                        </p>
                    </section>

                    {/* 8. Offre gratuite */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            8. Offre gratuite
                        </h2>
                        <p style={{ margin: '0' }}>
                            La version gratuite de l’application permet une utilisation limitée pour découvrir le service. Par exemple, elle autorise 1 question gratuite par jour. Cette limite gratuite est mesurée de manière technique et est susceptible d’être ajustée pour maintenir la qualité du service.
                        </p>
                    </section>

                    {/* 9. Abonnement Premium */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            9. Abonnement Premium
                        </h2>
                        <p style={{ margin: '0' }}>
                            La souscription à l’abonnement Premium supprime le quota quotidien et débloque un accès illimité aux questions, ainsi qu’à l’intégralité des fonctionnalités premium et thématiques exclusives offertes par l’application Explique-moi.
                        </p>
                    </section>

                    {/* 10. Prix */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px', background: 'rgba(212, 175, 55, 0.03)', padding: '15px', borderRadius: 'var(--radius-md)', border: '1px solid rgba(212, 175, 55, 0.2)' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#B8860B', marginBottom: '12px', marginTop: '0' }}>
                            10. Tarifs applicables
                        </h2>
                        <p style={{ margin: '0 0 10px 0' }}>
                            Les tarifs officiels de nos abonnements Premium sont les suivants :
                        </p>
                        <ul style={{ margin: '0', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px', fontWeight: 'bold' }}>
                            <li>Formule Mensuelle : 3,99 € / mois</li>
                            <li>Formule Annuelle : 30 € / an</li>
                        </ul>
                    </section>

                    {/* 11. Renouvellement automatique */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            11. Renouvellement automatique
                        </h2>
                        <p style={{ margin: '0' }}>
                            Afin d’assurer la continuité de votre accès Premium, les abonnements sont renouvelés automatiquement et tacitement à la fin de chaque période de facturation (mensuelle ou annuelle), au tarif en vigueur, sauf en cas de résiliation préalable par vos soins.
                        </p>
                    </section>

                    {/* 12. Résiliation */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            12. Modalités de résiliation
                        </h2>
                        <p style={{ margin: '0' }}>
                            Le parent peut gérer son abonnement et le résilier facilement à tout moment depuis son espace parent sécurisé, via le portail Stripe. Suite à une résiliation, l’accès aux avantages Premium reste actif et pleinement disponible jusqu’à la fin de la période déjà payée.
                        </p>
                    </section>

                    {/* 13. Paiement et facturation */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            13. Paiement et facturation sécurisés
                        </h2>
                        <p style={{ margin: '0' }}>
                            Les règlements, la gestion des cartes bancaires et la facturation sont gérés entièrement et de manière sécurisée par Stripe. 
                            <strong>Explique-moi ne voit pas et ne conserve pas vos numéros de cartes de paiement ou données bancaires sur ses serveurs.</strong>
                        </p>
                    </section>

                    {/* 14. Droit de rétractation */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            14. Droit de rétractation et remboursements
                        </h2>
                        <p style={{ margin: '0', fontStyle: 'italic' }}>
                            « Les demandes de remboursement ou de rétractation sont traitées conformément aux règles légales applicables. Lorsque le service Premium est utilisé immédiatement après l’abonnement, certaines règles spécifiques peuvent s’appliquer. »
                        </p>
                    </section>

                    {/* 15. Usage raisonnable */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            15. Usage loyal et raisonnable
                        </h2>
                        <p style={{ margin: '0' }}>
                            Toute activité d’extraction automatisée de données (scraping), d’automatisation massive des requêtes, de copie systématique des textes ou de détournement des services à des fins malveillantes est strictement interdite et donnera lieu à des poursuites.
                        </p>
                    </section>

                    {/* 16. Propriété intellectuelle */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            16. Propriété intellectuelle
                        </h2>
                        <p style={{ margin: '0' }}>
                            L’ensemble de l’application, de sa structure, de ses codes source, de ses textes, de ses interfaces graphiques et de ses illustrations graphiques constituent des œuvres protégées par le droit d’auteur et demeurent la propriété exclusive d’Explique-moi et de ses titulaires de droits.
                        </p>
                    </section>

                    {/* 17. Suspension */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            17. Suspension ou fermeture de compte
                        </h2>
                        <p style={{ margin: '0' }}>
                            Explique-moi se réserve la faculté de suspendre temporairement ou de fermer définitivement tout compte parent en cas de violation des présentes conditions, de contournement frauduleux des limitations techniques gratuites ou d’atteinte à la sécurité générale du service.
                        </p>
                    </section>

                    {/* 18. Responsabilité */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            18. Limite de responsabilité
                        </h2>
                        <p style={{ margin: '0' }}>
                            Bien que nous fassions tous nos efforts pour assurer le fonctionnement ininterrompu et la haute fiabilité d’Explique-moi, le service est fourni sans garantie de disponibilité absolue. Nous ne serions être tenus responsables d’éventuelles coupures réseau, d’erreurs de fait mineures dans les réponses vulgarisées ou d’interruptions pour maintenance technique.
                        </p>
                    </section>

                    {/* 19. Données personnelles */}
                    <section style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '12px' }}>
                            19. Données personnelles
                        </h2>
                        <p style={{ margin: '0' }}>
                            Nous prenons grand soin des données personnelles des familles. Pour en savoir plus sur l’exercice de vos droits et nos pratiques de collecte, vous pouvez consulter à tout moment notre <Link href="/confidentialite" style={{ color: 'var(--primary-color)', textDecoration: 'underline', fontWeight: 'bold' }}>Politique de confidentialité</Link>.
                        </p>
                    </section>

                    {/* 20 & 21. Contact et mise à jour */}
                    <section style={{ background: 'var(--primary-light)', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                        <h2 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '10px', marginTop: '0' }}>
                            20. Contact
                        </h2>
                        <p style={{ margin: '0 0 15px 0' }}>
                            Pour toute demande d’assistance, question sur votre facturation ou question sur ces conditions, vous pouvez nous contacter par email :
                        </p>
                        <div style={{ display: 'inline-block', background: 'var(--card)', padding: '10px 20px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', fontWeight: 'bold', fontSize: '1.05rem', color: 'var(--primary-color)', fontFamily: 'monospace', marginBottom: '10px', wordBreak: 'break-all' }}>
                            explique.moi.app@gmail.com
                        </div>
                    </section>

                </div>
            </div>
        </div>
    );
}
