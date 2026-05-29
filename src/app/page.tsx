'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import styles from './home.module.css';
import type { Age } from '../data/questions/types';
import { useVoiceInput } from '../hooks/useVoiceInput';
import { canAskQuestionToday, logLimitReached } from '../lib/dailyLimit';
import { track, trackQuestionSubmitted, trackLimitReached, trackPremiumClick } from '../lib/analytics';
import MissionCard from '../components/MissionCard';
import PopularQuestions from '../components/PopularQuestions';

export default function Home() {
    const router = useRouter();
    const [age, setAge] = useState<Age>(6);
    const [question, setQuestion] = useState<string>('');
    const [loading, setLoading] = useState(false);
    const [limitReached, setLimitReached] = useState(false);

    // Voice Input Integration
    const { isSupported, isListening, error: voiceError, startListening, stopListening } = useVoiceInput();

    useEffect(() => {
        // Check limit on mount
        const allowed = canAskQuestionToday();
        if (!allowed) {
            setLimitReached(true);
            logLimitReached();
            trackLimitReached();
        }
    }, []);

    const handleVoiceResult = (text: string) => {
        track('voice_dictation_used');
        setQuestion(prev => {
            const cleanText = text.trim();
            if (!prev || prev.trim().length === 0) {
                return cleanText.charAt(0).toUpperCase() + cleanText.slice(1);
            }
            return prev + ' ' + cleanText;
        });
    };

    const toggleListening = () => {
        if (isListening) {
            stopListening();
        } else {
            startListening(handleVoiceResult);
        }
    };

    const handleAsk = async (e: React.FormEvent) => {
        e.preventDefault();

        if (limitReached) return;
        if (!question.trim()) return;

        setLoading(true);

        // Slight artificial delay
        await new Promise(resolve => setTimeout(resolve, 500));

        trackQuestionSubmitted();

        const params = new URLSearchParams();
        params.set('age', age.toString());
        params.set('q', question);

        router.push(`/result?${params.toString()}`);
        setLoading(false);
    };

    return (
        <div className={styles.homeWrapper}>
            <div className={styles.homeContainer}>
                
                {/* Header */}
                <header className={styles.header}>
                    <Link href="/" className={styles.headerIconLink} aria-label="Accueil Explique-moi">
                        <Image
                            src="/icons/home-header-illustration.png"
                            alt="Accueil Explique-moi"
                            width={56}
                            height={56}
                            className={styles.headerIcon}
                            priority
                        />
                    </Link>
                    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                        <Link
                            href="/parent"
                            style={{
                                fontSize: '0.95rem',
                                color: 'var(--text-muted)',
                                fontWeight: '700',
                                textDecoration: 'none',
                                transition: 'var(--transition-fast)',
                                cursor: 'pointer'
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--primary-color)' }}
                            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted)' }}
                        >
                            👨‍👩‍👧‍👦 Espace parent
                        </Link>
                        <Link
                            href="/premium"
                            className={styles.premiumLink}
                            onClick={() => trackPremiumClick({ source: 'header' })}
                        >
                            Passer Premium 👑
                        </Link>
                    </div>
                </header>

                {/* Hero compact */}
                <div className={styles.hero}>
                    <h2 className={styles.heroTitle}>Explique-moi 🌟</h2>
                    <p className={styles.heroSubtitle}>
                        Les grandes questions expliquées simplement aux enfants de 5 à 8 ans.
                    </p>
                    <div className={styles.reassuranceBand}>
                        <span className={styles.reassuranceTag}>🛡️ Sans publicité</span>
                        <span className={styles.reassuranceDivider}>•</span>
                        <span className={styles.reassuranceTag}>🎯 Adapté à l’âge</span>
                        <span className={styles.reassuranceDivider}>•</span>
                        <span className={styles.reassuranceTag}>🧩 Activités simples</span>
                    </div>
                    <p style={{ color: 'var(--text-muted)', marginTop: '1.25rem', fontSize: '1.05rem', lineHeight: '1.6' }}>
                        Des mots simples, une petite activité, et un moment calme ensemble.
                    </p>
                </div>

                {/* Main Content Area */}
                <div className={styles.mainContentArea}>
                    
                    {/* Left column */}
                    <div className={styles.leftColumn}>
                        <div id="question-form">
                            {limitReached ? (
                                <div className={`${styles.questionCard} fade-in`} style={{ textAlign: 'center' }}>
                                    {/* Child UX Section */}
                                    <div style={{ marginBottom: '20px' }}>
                                        <Image
                                            src="/illustrations/Image 10.png"
                                            alt="Découverte terminée pour aujourd’hui"
                                            width={140}
                                            height={140}
                                            style={{ objectFit: 'contain', margin: '0 auto' }}
                                        />
                                    </div>

                                    <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: 'var(--text-main)', marginBottom: '10px' }}>
                                        La découverte gratuite d’aujourd’hui est terminée ☀️
                                    </h2>
                                    <p style={{ margin: '10px 0 15px', lineHeight: '1.6', color: 'var(--text-muted)', fontSize: '1.05rem', fontWeight: 600 }}>
                                        Tu pourras revenir demain pour poser une nouvelle question.
                                    </p>
                                    
                                    <p style={{ fontStyle: 'italic', color: '#78350F', fontSize: '0.95rem', background: '#FFFDF5', padding: '12px 16px', borderRadius: '16px', border: '1px dashed var(--accent-color)', margin: '1.5rem 0', lineHeight: '1.5', fontWeight: 500 }}>
                                        En attendant, tu peux refaire la petite activité proposée avec un adulte. 🧩
                                    </p>

                                    {/* Parents Premium Conversion Section */}
                                    <div style={{ borderTop: '2px solid #F1F5F9', marginTop: '24px', paddingTop: '24px', textAlign: 'left' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                                            <span style={{ fontSize: '1.25rem' }}>👑</span>
                                            <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#B7791F', margin: 0 }}>Coin des Parents</h3>
                                        </div>
                                        <p style={{ fontSize: '0.92rem', color: '#7c5a16', fontWeight: 700, margin: '0 0 12px 0', lineHeight: '1.5' }}>
                                            Avec Premium, les familles peuvent continuer à explorer sans limite.
                                        </p>
                                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '18px' }}>
                                            <span style={{ fontSize: '0.8rem', background: '#FFFDF5', color: '#92400E', padding: '4px 10px', borderRadius: '12px', border: '1px solid rgba(212, 175, 55, 0.2)', fontWeight: 700 }}>Questions illimitées</span>
                                            <span style={{ fontSize: '0.8rem', background: '#FFFDF5', color: '#92400E', padding: '4px 10px', borderRadius: '12px', border: '1px solid rgba(212, 175, 55, 0.2)', fontWeight: 700 }}>Missions thématiques</span>
                                            <span style={{ fontSize: '0.8rem', background: '#FFFDF5', color: '#92400E', padding: '4px 10px', borderRadius: '12px', border: '1px solid rgba(212, 175, 55, 0.2)', fontWeight: 700 }}>Activités simples</span>
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                            <Link
                                                href="/premium"
                                                className="btn btn-primary"
                                                style={{
                                                    background: 'linear-gradient(135deg, var(--premium-gold) 0%, #B7791F 100%)',
                                                    borderColor: 'var(--premium-gold)',
                                                    color: '#FFF',
                                                    boxShadow: '0 4px 12px rgba(212, 175, 55, 0.25)',
                                                    fontWeight: 800,
                                                    fontSize: '1rem',
                                                    padding: '14px 24px'
                                                }}
                                                onClick={() => {
                                                    trackPremiumClick({ source: 'limit_ui' });
                                                }}
                                            >
                                                Découvrir Premium
                                            </Link>
                                            <button
                                                onClick={() => router.push('/')}
                                                className="btn"
                                                style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-muted)', fontSize: '0.95rem', padding: '12px 24px' }}
                                            >
                                                Revenir demain
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className={styles.questionCard}>
                                    <h3 className={styles.questionTitle}>Pose ta question</h3>
                                    <form onSubmit={handleAsk}>
                                        <div className={styles.ageSelector}>
                                            <p className={styles.ageTitle}>Tu as quel âge ?</p>
                                            <div className={styles.ages}>
                                                {([5, 6, 7, 8] as Age[]).map((a) => (
                                                    <button
                                                        key={a}
                                                        type="button"
                                                        className={`${styles.ageBtn} ${age === a ? styles.activeAge : ''}`}
                                                        onClick={() => setAge(a)}
                                                    >
                                                        {a} ans
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <textarea
                                            className={styles.textarea}
                                            placeholder="Pourquoi le ciel est bleu ? Pourquoi les chats ronronnent ?"
                                            value={question}
                                            onChange={(e) => setQuestion(e.target.value)}
                                            rows={3}
                                        />

                                        {/* Voice Input Controls */}
                                        {isSupported && (
                                            <div className={styles.voiceControls}>
                                                <button
                                                    type="button"
                                                    onClick={toggleListening}
                                                    className={`${styles.voiceBtn} ${isListening ? styles.voiceBtnActive : ''}`}
                                                >
                                                    <span style={{ fontSize: '1.2rem' }} className={isListening ? styles.pulse : ''}>
                                                        {isListening ? '🔴' : '🎤'}
                                                    </span>
                                                    {isListening ? "J’écoute..." : "Dicter la question"}
                                                </button>
                                                <span className={styles.voiceAdulteNote}>* À utiliser avec un adulte</span>
                                            </div>
                                        )}

                                        <button
                                            type="submit"
                                            className={styles.submitBtn}
                                            disabled={loading}
                                        >
                                            {loading ? "Je réfléchis..." : "Explique-moi !"}
                                        </button>
                                    </form>
                                </div>
                            )}
                        </div>

                        <div className={styles.popularWrapper}>
                            <PopularQuestions age={age} />
                        </div>
                    </div>

                    {/* Right column */}
                    <div className={styles.rightColumn}>
                        <div className={styles.missionSection}>
                            <MissionCard age={age} />
                        </div>

                        {/* Encart Premium discret */}
                        <div className={styles.premiumBlockCard}>
                            <div className={styles.premiumBlockHeader}>
                                <span className={styles.premiumBlockBadge}>FORMULE ILLIMITÉE</span>
                                <h3 className={styles.premiumBlockTitle}>Pour les familles curieuses 👑</h3>
                            </div>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.5', margin: 0 }}>
                                Questions illimitées, missions thématiques et activités simples pour explorer sans limite.
                            </p>
                            <div className={styles.premiumBlockPricing}>
                                <div className={styles.premiumPriceItem}>
                                    <span className={styles.premiumPriceVal}>3,99 €</span>
                                    <span className={styles.premiumPriceFreq}>/ mois</span>
                                </div>
                                <div className={styles.premiumPriceDivider}>ou</div>
                                <div className={styles.premiumPriceItem}>
                                    <span className={styles.premiumPriceVal}>30 €</span>
                                    <span className={styles.premiumPriceFreq}>/ an</span>
                                </div>
                            </div>
                            <Link
                                href="/premium"
                                className={styles.premiumBlockCta}
                                onClick={() => trackPremiumClick({ source: 'home_premium_block' })}
                            >
                                Découvrir Premium
                            </Link>
                        </div>
                    </div>

                </div>

                {/* Section Confiance Parentale */}
                <section className={styles.trustSection}>
                    <h3 className={styles.trustSectionTitle}>🤝 Conçu pour grandir en toute confiance</h3>
                    <div className={styles.trustGrid}>
                        <div className={styles.trustCard}>
                            <span className={styles.trustIcon}>🎯</span>
                            <h4 className={styles.trustCardTitle}>Réponses adaptées</h4>
                            <p className={styles.trustCardDesc}>Des mots simples et des explications pensées pour les 5-8 ans.</p>
                        </div>
                        <div className={styles.trustCard}>
                            <span className={styles.trustIcon}>🛡️</span>
                            <h4 className={styles.trustCardTitle}>Expérience sécurisée</h4>
                            <p className={styles.trustCardDesc}>Sans publicité, avec un espace parent séparé.</p>
                        </div>
                        <div className={styles.trustCard}>
                            <span className={styles.trustIcon}>🧩</span>
                            <h4 className={styles.trustCardTitle}>Activités en famille</h4>
                            <p className={styles.trustCardDesc}>Des idées simples pour prolonger la curiosité hors écran.</p>
                        </div>
                        <div className={styles.trustCard}>
                            <span className={styles.trustIcon}>☀️</span>
                            <h4 className={styles.trustCardTitle}>Ton rassurant</h4>
                            <p className={styles.trustCardDesc}>Une approche douce, sans dramatiser ni compliquer.</p>
                        </div>
                    </div>
                </section>

            </div>
        </div>
    );
}
