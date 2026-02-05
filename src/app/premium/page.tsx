'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import pageStyles from '../page.module.css';
import styles from './premium.module.css';
import { track } from '../../lib/analytics'; // Adjust path if needed

export default function PremiumPage() {
    const [showToast, setShowToast] = useState(false);

    useEffect(() => {
        track('premium_page_view');
    }, []);

    const handleSubscribeClick = () => {
        track('premium_cta_click', { source: 'premium_page' });
        // Simulating the action for now
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    };

    return (
        <div className={styles.wrapper}>
            {/* Header with Back button */}
            <header className={styles.header}>
                <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 'bold' }}>
                    ← Retour
                </Link>
                <Link href="/" className={styles.logo} style={{ textDecoration: 'none' }}>
                    Explique-moi 🌟
                </Link>
            </header>

            {/* Hero */}
            <div className={styles.hero}>
                <div className={styles.heroContent}>
                    <h1 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem', fontSize: '2rem' }}>Explique-moi Premium 👑</h1>
                    <p className={styles.heroSubtitle}>Pour aller plus loin ensemble.</p>
                    <p style={{ marginTop: '10px', color: '#666', maxWidth: '600px' }}>
                        Premium aide les parents à répondre avec plus de sérénité et de profondeur, pour les enfants de 5 à 8 ans.
                    </p>
                </div>

                <div className={styles.heroImage}>
                    <div style={{ maxWidth: '300px', width: '100%' }}>
                        <Image
                            src="/illustrations/Image 1.png"
                            alt="Famille Explique-moi"
                            width={280}
                            height={280}
                            style={{ objectFit: 'contain', width: '100%', height: 'auto' }}
                            priority
                        />
                    </div>
                </div>
            </div>

            {/* Pricing Block */}
            <div className={`${styles.pricingCard} fade-in`}>
                <h2 style={{ fontSize: '1.4rem', color: '#333' }}>Accès Illimité</h2>
                <div className={styles.price}>4,99 € <span style={{ fontSize: '1rem', color: '#999', fontWeight: 'normal' }}>/ mois</span></div>
                <div className={styles.priceSub}>ou 39 € / an</div>

                <button
                    className="btn btn-primary"
                    style={{ fontSize: '1.2rem', padding: '15px 40px', width: '100%', maxWidth: '300px' }}
                    onClick={handleSubscribeClick}
                >
                    Je veux Premium
                </button>

                <p style={{ marginTop: '15px', fontStyle: 'italic', color: '#999', fontSize: '0.85rem' }}>
                    Paiements bientôt disponibles.
                </p>

                {showToast && (
                    <div className={styles.toast}>
                        Merci ! Les paiements arrivent bientôt. Tu peux déjà profiter de la version gratuite.
                    </div>
                )}
            </div>

            <div className={styles.sectionsContainer}>
                {/* Section 1: Ce que Premium débloque (Grid) */}
                <section className={styles.section}>
                    <h2>Ce que Premium débloque</h2>
                    <div className={styles.featuresGrid}>
                        <div className={styles.featureCard}>
                            <h3>Questions illimitées</h3>
                            <p>Plus de limite quotidienne. Posez autant de questions que vous le souhaitez.</p>
                        </div>
                        <div className={styles.featureCard}>
                            <h3>Profils multiples</h3>
                            <p>Créez un profil pour chaque enfant pour un suivi personnalisé.</p>
                        </div>
                        <div className={styles.featureCard}>
                            <h3>Réponses sur-mesure</h3>
                            <p>Explications adaptées au mois près à l'âge de votre enfant.</p>
                        </div>
                        <div className={styles.featureCard}>
                            <h3>Mode Parent</h3>
                            <p>Des conseils pédagogiques pour vous aider à approfondir le sujet.</p>
                        </div>
                        <div className={styles.featureCard}>
                            <h3>Activités & Audio</h3>
                            <p>Des fiches imprimables et la lecture audio des réponses (bientôt).</p>
                        </div>
                    </div>
                </section>

                {/* Section 2: Pourquoi passer en Premium ? */}
                <section className={styles.section}>
                    <h2>Pourquoi passer en Premium ?</h2>
                    <ul className={styles.featureList}>
                        <li>Gagner du temps au quotidien</li>
                        <li>Trouver les mots justes</li>
                        <li>Créer des moments calmes ensemble</li>
                        <li>Éviter les écrans passifs</li>
                    </ul>
                </section>

                {/* Section 3: Toujours pensé pour les familles (Trust) */}
                <section className={styles.section}>
                    <h2>Toujours pensé pour les familles</h2>
                    <ul className={`${styles.featureList} ${styles.trustSection}`}>
                        <li>Pas de publicité</li>
                        <li>Pas d’écrans passifs</li>
                        <li>À utiliser avec un adulte</li>
                        <li>Respect de la vie privée (micro activé uniquement pendant la dictée)</li>
                    </ul>
                </section>

                {/* FAQ Section */}
                <section className={styles.section}>
                    <h2>Questions fréquentes</h2>

                    <div className={styles.faqItem}>
                        <p className={styles.faqQuestion}>Est-ce que mon enfant peut l’utiliser seul ?</p>
                        <p className={styles.faqAnswer}>Explique-moi est pensé pour être utilisé avec un adulte, surtout à 5–6 ans.</p>
                    </div>

                    <div className={styles.faqItem}>
                        <p className={styles.faqQuestion}>Ça marche sans micro ?</p>
                        <p className={styles.faqAnswer}>Oui, tu peux tout faire au clavier.</p>
                    </div>

                    <div className={styles.faqItem}>
                        <p className={styles.faqQuestion}>Quand les paiements seront disponibles ?</p>
                        <p className={styles.faqAnswer}>Bientôt — la page sert d’abord à tester et améliorer l’expérience.</p>
                    </div>
                </section>

            </div>
        </div>
    );
}
