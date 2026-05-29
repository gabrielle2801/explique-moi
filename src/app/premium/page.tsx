'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './premium.module.css';
import { track } from '../../lib/analytics';
import { createClient } from '../../lib/supabase/client';

export default function PremiumPage() {
    const [user, setUser] = useState<any>(null);
    const [loadingPlan, setLoadingPlan] = useState<'monthly' | 'yearly' | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [acceptedConditions, setAcceptedConditions] = useState<boolean>(false);

    useEffect(() => {
        track('premium_page_view');

        // Capture d'un éventuel retour d'annulation depuis Stripe Checkout
        const params = new URLSearchParams(window.location.search);
        if (params.get('checkout') === 'cancel') {
            setErrorMsg('Le paiement a été annulé. Vous pouvez réessayer quand vous le souhaitez.');
        }

        const supabase = createClient();
        supabase.auth.getUser().then(({ data }) => {
            if (data?.user) {
                setUser(data.user);
            }
        });
    }, []);

    const handleSubscribeClick = async (planKey: 'mensuel' | 'annuel') => {
        setErrorMsg(null);

        if (!acceptedConditions) {
            setErrorMsg('Veuillez accepter les conditions avant de continuer.');
            const checkboxElement = document.getElementById('conditions-checkbox-container');
            if (checkboxElement) {
                checkboxElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        const plan: 'monthly' | 'yearly' = planKey === 'mensuel' ? 'monthly' : 'yearly';
        track('premium_cta_click', { source: 'premium_page', plan });

        const supabase = createClient();
        const { data: { user: currentUser } } = await supabase.auth.getUser();

        if (!currentUser) {
            // Utilisateur non connecté : redirection directe vers l'espace de connexion parent
            window.location.href = '/parent/login';
            return;
        }

        setLoadingPlan(plan);
        try {
            const response = await fetch('/api/stripe/checkout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ plan }),
            });

            const data = await response.json();

            if (!response.ok) {
                if (response.status === 401 && data.redirectTo) {
                    window.location.href = data.redirectTo;
                    return;
                }
                throw new Error(data.error || 'Erreur lors de l’initialisation du paiement.');
            }

            if (data.url) {
                // Redirection vers l'environnement sécurisé de Stripe Checkout
                window.location.href = data.url;
            } else {
                throw new Error('URL de paiement non reçue du serveur.');
            }
        } catch (err: any) {
            console.error('[Checkout Error]', err);
            setErrorMsg(
                err.message || 'Une erreur est survenue lors de la redirection vers la page de paiement. Veuillez réessayer.'
            );
            setLoadingPlan(null);
        }
    };

    return (
        <div className={styles.wrapper}>
            {/* Header with Back button */}
            <header className={styles.header}>
                <Link href="/" className={styles.backLink}>
                    ← Retour à l&apos;accueil
                </Link>
                <Link href="/" className={styles.logo}>
                    Explique-moi 🌟
                </Link>
                <Link href="/parent" className={styles.parentLink}>
                    Espace parent
                </Link>
            </header>

            {/* Hero */}
            <section className={styles.hero}>
                <h1 className={styles.heroTitle}>Explique-moi Premium 👑</h1>
                <p className={styles.heroSubtitle}>
                    Pour accompagner la curiosité des enfants de 5 à 8 ans, sans limite et sans publicité.
                </p>
                <div className={styles.reassuranceTags}>
                    <span className={styles.reassuranceTag}>🛡️ Adapté à l’âge</span>
                    <span className={styles.reassuranceTag}>🧩 Activités simples</span>
                    <span className={styles.reassuranceTag}>🚫 Sans publicité</span>
                </div>
            </section>

            {/* Pricing Section */}
            <section className={styles.pricingSection}>
                {errorMsg && (
                    <div className={styles.errorMessage}>
                        ⚠️ {errorMsg}
                    </div>
                )}

                {/* Acceptance Checkbox */}
                <div id="conditions-checkbox-container" style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                    maxWidth: '680px',
                    margin: '0 auto 28px auto',
                    padding: '16px 20px',
                    backgroundColor: 'var(--primary-light)',
                    border: errorMsg === 'Veuillez accepter les conditions avant de continuer.' ? '2px solid #E59E0B' : '1px solid var(--border)',
                    borderRadius: 'var(--radius-md)',
                    transition: 'var(--transition-fast)',
                    textAlign: 'left'
                }}>
                    <input
                        type="checkbox"
                        id="accept-conditions"
                        checked={acceptedConditions}
                        onChange={(e) => {
                            setAcceptedConditions(e.target.checked);
                            if (e.target.checked && errorMsg === 'Veuillez accepter les conditions avant de continuer.') {
                                setErrorMsg(null);
                            }
                        }}
                        style={{
                            width: '20px',
                            height: '20px',
                            cursor: 'pointer',
                            marginTop: '2px',
                            accentColor: 'var(--primary-color)'
                        }}
                    />
                    <label htmlFor="accept-conditions" style={{
                        fontSize: '0.92rem',
                        color: 'var(--text-main)',
                        cursor: 'pointer',
                        userSelect: 'none',
                        lineHeight: '1.4',
                        fontWeight: '600'
                    }}>
                        J’accepte les <Link href="/conditions" target="_blank" style={{ color: 'var(--primary-color)', fontWeight: 'bold', textDecoration: 'underline' }}>Conditions d’utilisation et d’abonnement</Link> et je reconnais avoir pris connaissance de la <Link href="/confidentialite" target="_blank" style={{ color: 'var(--primary-color)', fontWeight: 'bold', textDecoration: 'underline' }}>Politique de confidentialité</Link>.
                    </label>
                </div>

                <div className={styles.pricingGrid}>
                    
                    {/* Monthly Card */}
                    <div className={styles.pricingCard}>
                        <div className={styles.pricingCardHeader}>
                            <h2 className={styles.planName}>Mensuel</h2>
                            <p className={styles.planCommitment}>Sans engagement</p>
                        </div>
                        <div className={styles.planPrice}>
                            <span className={styles.priceAmount}>3,99 €</span>
                            <span className={styles.priceFrequency}>/ mois</span>
                        </div>
                        <p className={styles.planWording}>
                            Sans engagement, gestion simple depuis l’espace abonnement.
                        </p>
                        <button
                            className={styles.subscribeBtnStandard}
                            onClick={() => handleSubscribeClick('mensuel')}
                            disabled={loadingPlan !== null}
                        >
                            {loadingPlan === 'monthly' ? 'Redirection en cours...' : 'Choisir le mensuel'}
                        </button>
                    </div>

                    {/* Annual Card - Recommended */}
                    <div className={`${styles.pricingCard} ${styles.pricingCardRecommended}`}>
                        <div className={styles.recommendedBadge}>✨ Recommandé</div>
                        <div className={styles.pricingCardHeader}>
                            <h2 className={styles.planName}>Annuel</h2>
                            <p className={styles.planCommitment}>Économisez environ 37 %</p>
                        </div>
                        <div className={styles.planPrice}>
                            <span className={styles.priceAmount}>30 €</span>
                            <span className={styles.priceFrequency}>/ an</span>
                        </div>
                        <p className={styles.priceEquivalent}>soit 2,50 € / mois</p>
                        <p className={styles.planWording}>
                            Accès complet pendant un an pour accompagner sa curiosité au quotidien.
                        </p>
                        <button
                            className={styles.subscribeBtnRecommended}
                            onClick={() => handleSubscribeClick('annuel')}
                            disabled={loadingPlan !== null}
                        >
                            {loadingPlan === 'yearly' ? 'Redirection en cours...' : 'Choisir l’annuel'}
                        </button>
                    </div>

                </div>
            </section>


            {/* Benefits Grid */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Les avantages Premium</h2>
                <div className={styles.featuresGrid}>
                    
                    <div className={styles.featureCard}>
                        <div className={styles.featureIcon}>♾️</div>
                        <h3>Questions illimitées</h3>
                        <p>Plus aucune limite quotidienne, laissez-les explorer librement.</p>
                    </div>

                    <div className={styles.featureCard}>
                        <div className={styles.featureIcon}>🎯</div>
                        <h3>Réponses adaptées</h3>
                        <p>Des explications adaptées à l’âge choisi avec des mots simples.</p>
                    </div>

                    <div className={styles.featureCard}>
                        <div className={styles.featureIcon}>🗺️</div>
                        <h3>Missions thématiques</h3>
                        <p>Des aventures ludiques pour explorer le monde et apprendre en s&apos;amusant.</p>
                    </div>

                    <div className={styles.featureCard}>
                        <div className={styles.featureIcon}>🧩</div>
                        <h3>Activités simples</h3>
                        <p>Des idées concrètes à faire hors écran pour prolonger la découverte.</p>
                    </div>

                    <div className={styles.featureCard}>
                        <div className={styles.featureIcon}>🚫</div>
                        <h3>Sans publicité</h3>
                        <p>Une expérience calme, sans publicité, centrée sur la curiosité.</p>
                    </div>

                    <div className={styles.featureCard}>
                        <div className={styles.featureIcon}>👨‍👩‍👧‍👦</div>
                        <h3>Pensé pour les familles</h3>
                        <p>Un produit doux et sécurisé, idéal pour partager des moments de complicité.</p>
                    </div>

                </div>
            </section>

            {/* Comparison Table */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Comparez les offres</h2>
                <div className={styles.tableResponsive}>
                    <table className={styles.comparisonTable}>
                        <thead>
                            <tr>
                                <th>Fonctionnalité</th>
                                <th>Version Gratuite</th>
                                <th>Version Premium</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className={styles.featureName}>Questions par jour</td>
                                <td>1 question</td>
                                <td className={styles.premiumValue}>Illimitées</td>
                            </tr>
                            <tr>
                                <td className={styles.featureName}>Réponses adaptées (5-8 ans)</td>
                                <td>Oui</td>
                                <td className={styles.premiumValue}>Oui</td>
                            </tr>
                            <tr>
                                <td className={styles.featureName}>Activités simples</td>
                                <td>Oui</td>
                                <td className={styles.premiumValue}>Oui</td>
                            </tr>
                            <tr>
                                <td className={styles.featureName}>Missions thématiques</td>
                                <td>Découverte</td>
                                <td className={styles.premiumValue}>Accès étendu</td>
                            </tr>
                            <tr>
                                <td className={styles.featureName}>Publicité</td>
                                <td>Sans publicité</td>
                                <td className={styles.premiumValue}>Sans publicité</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Parental Trust Section */}
            <section className={styles.trustSection}>
                <h2 className={styles.trustSectionTitle}>Confiance parentale</h2>
                <div className={styles.trustGrid}>
                    <div className={styles.trustCard}>
                        <span className={styles.trustCardIcon}>🛡️</span>
                        <h4>Une expérience sans publicité</h4>
                        <p>Aucun bandeau publicitaire, aucune distraction pour préserver l&apos;attention de l&apos;enfant.</p>
                    </div>
                    <div className={styles.trustCard}>
                        <span className={styles.trustCardIcon}>🧸</span>
                        <h4>Des réponses formulées avec douceur</h4>
                        <p>Des contenus rassurants, calmes et non anxiogènes adaptés à la sensibilité des plus jeunes.</p>
                    </div>
                    <div className={styles.trustCard}>
                        <span className={styles.trustCardIcon}>👶</span>
                        <h4>Des contenus pensés pour les 5-8 ans</h4>
                        <p>Rédigés pour être clairs, simples et adaptés aux jeunes enfants.</p>
                    </div>
                    <div className={styles.trustCard}>
                        <span className={styles.trustCardIcon}>💬</span>
                        <h4>Une approche complémentaire</h4>
                        <p>Un support à la discussion parent-enfant pour s&apos;émerveiller et apprendre ensemble hors écran.</p>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Questions fréquentes</h2>
                <div className={styles.faqList}>
                    
                    <div className={styles.faqItem}>
                        <h4 className={styles.faqQuestion}>Puis-je annuler l’abonnement ?</h4>
                        <p className={styles.faqAnswer}>
                            Oui, l&apos;offre mensuelle est sans engagement et la gestion se fait en toute simplicité depuis l&apos;espace abonnement.
                        </p>
                    </div>

                    <div className={styles.faqItem}>
                        <h4 className={styles.faqQuestion}>Est-ce adapté à plusieurs enfants ?</h4>
                        <p className={styles.faqAnswer}>
                            Tout à fait. Vous pouvez adapter l&apos;âge d&apos;explication (de 5 à 8 ans) à tout moment en un clic pour chaque question posée.
                        </p>
                    </div>

                    <div className={styles.faqItem}>
                        <h4 className={styles.faqQuestion}>Y a-t-il de la publicité ?</h4>
                        <p className={styles.faqAnswer}>
                            Non. Explique-moi est entièrement sans publicité pour offrir une expérience calme et sereine.
                        </p>
                    </div>

                    <div className={styles.faqItem}>
                        <h4 className={styles.faqQuestion}>Les réponses sont-elles adaptées à l’âge ?</h4>
                        <p className={styles.faqAnswer}>
                            Oui, chaque explication est adaptée aux enfants de 5 à 8 ans selon l&apos;âge sélectionné afin de rester parfaitement compréhensible.
                        </p>
                    </div>

                    <div className={styles.faqItem}>
                        <h4 className={styles.faqQuestion}>Quand le paiement sera-t-il disponible ?</h4>
                        <p className={styles.faqAnswer}>
                            Le paiement sera activé prochainement via Stripe. En attendant, profitez pleinement de la version gratuite pour explorer l&apos;application !
                        </p>
                    </div>

                </div>
            </section>

            {/* Final CTA */}
            <section className={styles.finalCtaSection}>
                <h2 className={styles.finalCtaTitle}>Prêt à accompagner sa curiosité ?</h2>
                <p className={styles.finalCtaSubtitle}>
                    Découvrez une manière douce, calme et intelligente de répondre à toutes ses questions.
                </p>
                <button
                    className={styles.finalCtaBtn}
                    onClick={() => handleSubscribeClick('annuel')}
                    disabled={loadingPlan !== null}
                >
                    {loadingPlan === 'yearly' ? 'Redirection en cours...' : 'Choisir l’annuel'}
                </button>
            </section>
        </div>
    );
}

