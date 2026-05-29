'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';
import type { Age } from '../data/questions/types';
import { useVoiceInput } from '../hooks/useVoiceInput';
import { canAskQuestionToday, logLimitReached } from '../lib/dailyLimit';
import { track, trackQuestionSubmitted, trackLimitReached, trackPremiumClick } from '../lib/analytics';
import { useRef } from 'react';
import Image from 'next/image';

export default function Home() {
    const router = useRouter();
    const [age, setAge] = useState<Age>(6);
    const [question, setQuestion] = useState<string>('');
    const [loading, setLoading] = useState(false);
    const [limitReached, setLimitReached] = useState(false);
    const hasTrackedLimit = useRef(false);

    // Voice Input Integration
    const { isSupported, isListening, error: voiceError, startListening, stopListening } = useVoiceInput();

    useEffect(() => {
        // Check limit on mount
        const allowed = canAskQuestionToday();
        if (!allowed) {
            setLimitReached(true);
            logLimitReached();

            // Guarded at the session level in trackLimitReached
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
            // Append if text already exists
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

        // Navigate to result page (LIMIT IS NOT MARKED HERE anymore)
        const params = new URLSearchParams();
        params.set('age', age.toString());
        params.set('q', question);

        router.push(`/result?${params.toString()}`);
        setLoading(false);
    };



    return (
        <div className={styles.wrapper}>
            <header className={styles.header}>
                <h1 className={styles.logo}>Explique-moi 🌟</h1>
                <Link
                    href="/premium"
                    className={styles.premiumLink}
                    onClick={() => trackPremiumClick({ source: 'header' })}
                >
                    Passer Premium 👑
                </Link>
            </header>

            {/* Hero Section */}
            <div className={styles.hero}>
                <div className={styles.twoColumnHero}>
                    <div className={styles.heroContent}>
                        <p className={styles.heroSubtitle}>Les grandes questions expliquées simplement aux enfants de 5 à 8 ans.</p>

                        {/* Unified Info Band (Warm Neutral) */}
                        <div className={styles.infoBand}>
                            <span title="Version gratuite">🌟 1 question / jour</span>
                            <span style={{ opacity: 0.3 }}>|</span>
                            <span>🔒 Privé & Sécurisé</span>
                            <span style={{ opacity: 0.3 }}>|</span>
                            <span>👨‍👩‍👧 Avec un adulte</span>
                        </div>

                        <p style={{ color: '#666', marginBottom: '1.5rem', fontSize: '1rem', lineHeight: '1.6' }}>
                            Des mots simples, une petite activité, et un moment calme ensemble.
                        </p>
                    </div>

                    <div className={styles.heroImage}>
                        <Image
                            src="/illustrations/Image 5.png"
                            alt="Mascotte éducative Explique-moi"
                            width={320}
                            height={320}
                            style={{
                                maxWidth: '100%',
                                height: 'auto',
                                objectFit: 'contain',
                                maxHeight: '280px',
                                filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.1))'
                            }}
                            priority
                        />
                    </div>
                </div>
            </div>

            {/* Main Interaction (Question Form) */}
            <div id="question-form">
                {limitReached ? (
                    <div className="card fade-in" style={{ textAlign: 'center', border: '2px solid var(--border)', maxWidth: '550px', margin: '-4rem auto 0', position: 'relative', zIndex: 10 }}>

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

                        <h2 style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--text-main)', marginBottom: '10px' }}>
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
                    <div className={`${styles.cardAction} fade-in`}>
                        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: 'var(--primary-color)' }}>Pose ta question</h2>
                        <form onSubmit={handleAsk}>
                            <div className={styles.ageGroup}>
                                <p style={{ textAlign: 'center', marginBottom: '10px' }}>Tu as quel âge ?</p>
                                <div className={styles.ages}>
                                    {([5, 6, 7, 8] as Age[]).map((a) => (
                                        <button
                                            key={a}
                                            type="button"
                                            className={`btn ${age === a ? styles.activeAge : ''}`}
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
                                <>
                                    <div style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                                        <button
                                            type="button"
                                            onClick={toggleListening}
                                            className="btn"
                                            style={{
                                                background: isListening ? '#ffebee' : '#f5f5f5',
                                                color: isListening ? '#d32f2f' : '#555',
                                                border: isListening ? '1px solid #d32f2f' : '1px solid #ccc',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                                padding: '8px 12px',
                                                fontSize: '0.9rem',
                                                transition: 'all 0.2s ease',
                                                borderRadius: '20px'
                                            }}
                                            title="À utiliser avec un adulte"
                                        >
                                            <span style={{ fontSize: '1.2rem', animation: isListening ? 'pulse 1.5s infinite' : 'none' }}>
                                                {isListening ? '🔴' : '🎤'}
                                            </span>
                                            {isListening ? "J'écoute..." : "Dicter la question"}
                                        </button>
                                    </div>
                                    <p style={{ fontSize: '0.75rem', color: '#999', marginTop: '-10px', marginBottom: '15px', textAlign: 'center' }}>
                                        Micro activé uniquement pendant la dictée.
                                    </p>
                                </>
                            )}

                            <button
                                type="submit"
                                className={`btn btn-primary ${styles.submitBtn}`}
                                disabled={loading}
                                style={{ borderRadius: '15px', fontWeight: 'bold' }}
                            >
                                {loading ? 'Je réfléchis...' : 'Explique-moi !'}
                            </button>
                        </form>
                    </div>
                )}
            </div>

            {/* Content Sections */}
            <div className={styles.sectionsContainer}>

                {/* Section Pourquoi */}
                <section className={styles.section}>
                    <div className={styles.alternatingSection}>
                        <div className={styles.sectionContent}>
                            <h2>Pourquoi Explique-moi ?</h2>
                            <ul className={styles.featureList}>
                                <li>Explications adaptées à l’âge (5, 6, 7 ou 8 ans)</li>
                                <li>Mots simples, vrais et rassurants</li>
                                <li>Une petite activité à faire ensemble</li>
                                <li>Le parent au cœur de l’échange</li>
                            </ul>
                        </div>
                        <div className={styles.sectionVisual}>
                            <Image
                                src="/illustrations/Image 2.png"
                                alt="Livre ouvert"
                                width={160}
                                height={160}
                                style={{ objectFit: 'contain' }}
                            />
                        </div>
                    </div>
                </section>

                {/* Section Partage - Visual Left on Desktop */}
                <section className={styles.section}>
                    <div className={styles.alternatingSection}>
                        <div className={styles.sectionContent}>
                            <h2>Une application à partager</h2>
                            <p style={{ lineHeight: '1.6', color: '#555', fontSize: '1.05rem' }}>
                                Cette application est conçue pour créer un moment de calme et d’échange entre le parent et l’enfant.
                                Prenez le temps de <strong>discuter</strong>, d’<strong>observer</strong> autour de vous ou de faire un petit <strong>dessin</strong> ensemble.
                            </p>
                        </div>
                        <div className={styles.sectionVisual}>
                            <span style={{ fontSize: '5rem' }}>👨‍👩‍👧</span>
                        </div>
                    </div>
                </section>

                {/* Trust/Pour Qui Section - Highlighted */}
                <section className={`${styles.section} ${styles.trustSection}`}>
                    <h2>Pour qui ?</h2>
                    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                        <ul className={styles.featureList} style={{ alignItems: 'center' }}>
                            <li>Enfants curieux de 5 à 8 ans</li>
                            <li>Parents, grands-parents, famille</li>
                            <li>Éducateurs pour des temps calmes</li>
                        </ul>
                        <p style={{ marginTop: '20px', fontSize: '0.95rem', color: '#666', fontStyle: 'italic', background: 'white', padding: '8px 16px', borderRadius: '20px', display: 'inline-block' }}>
                            Pensé pour être utilisé avec un adulte.
                        </p>
                    </div>
                </section>

                {/* Final Interaction Block: Examples + CTA */}
                <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
                    {/* Section Exemples - More compact */}
                    <section className={styles.section} style={{ width: '100%', maxWidth: '800px' }}>
                        <h2 style={{ textAlign: 'center', fontSize: '1.2rem', marginBottom: '1.5rem' }}>Exemples de questions</h2>
                        <div className={styles.exampleQuestions} style={{ background: 'white', border: '1px solid #eee', boxShadow: '0 2px 10px rgba(0,0,0,0.03)' }}>
                            <p>« Pourquoi le ciel est bleu ? »</p>
                            <p>« Pourquoi les chats ronronnent ? »</p>
                            <p>« Pourquoi on dort ? »</p>
                            <p>« Pourquoi il pleut ? »</p>
                            <p>« Pourquoi la mer est salée ? »</p>
                        </div>
                    </section>

                    {/* Bottom CTA to wrap up - Connected to examples */}
                    <div style={{ textAlign: 'center' }}>
                        <button
                            onClick={() => document.getElementById('question-form')?.scrollIntoView({ behavior: 'smooth' })}
                            className="btn btn-primary"
                            style={{
                                background: 'var(--accent-color)',
                                border: 'none',
                                color: '#333',
                                padding: '16px 32px',
                                fontSize: '1.1rem',
                                boxShadow: '0 4px 15px rgba(248, 231, 28, 0.3)'
                            }}
                        >
                            Poser une question maintenant
                        </button>
                    </div>
                </div>

            </div>
        </div >
    );
}
