'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useEffect, useState, Suspense } from 'react';
import styles from '../page.module.css';
import Image from 'next/image';

const categoryImages: Record<string, string> = {
    nature: '/illustrations/Image 4.png',
    animaux: '/illustrations/Image 7.png',
    corps: '/illustrations/Image 12.png',
    emotions: '/illustrations/Image 6.png',
    univers: '/illustrations/Image 11.png',
    societe: '/illustrations/Image 2.png', // Fallback
    diverse: '/illustrations/Image 2.png'  // Fallback
};
import { findBestMatch, getAnswer, suggestQuestions } from '../../lib/questions';
import { Age, QuestionItem } from '../../data/questions';
import { useSpeech } from '../../hooks/useSpeech';
import { canAskQuestionToday, markQuestionAskedToday, logLimitReached } from '../../lib/dailyLimit';
import { track, trackLimitReached, trackPremiumClick } from '../../lib/analytics';

const formatQuestion = (text: string) => {
    if (!text) return '';
    let formatted = text.trim();
    // Capitalize first letter
    formatted = formatted.charAt(0).toUpperCase() + formatted.slice(1);

    // Add ? if interrogative start and missing ?
    const isInterrogative = /^(Pourquoi|Comment|Quand|Où|Qui|Quel|Quelle)/i.test(formatted);
    if (isInterrogative && !formatted.endsWith('?') && !formatted.endsWith('!') && !formatted.endsWith('.')) {
        formatted += ' ?';
    }

    // Add space before ?
    formatted = formatted.replace(/([^\s])\?$/, '$1 ?');

    return formatted;
};

function ResultContent() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const ageParam = searchParams.get('age');
    const qParam = searchParams.get('q');

    const [age, setAge] = useState<Age>(6);
    const [match, setMatch] = useState<QuestionItem | null>(null);
    const [suggestions, setSuggestions] = useState<QuestionItem[]>([]);
    const [loading, setLoading] = useState(true);

    const { isSupported, isPlaying, isPaused, speak, pause, resume, cancel } = useSpeech();

    // Daily Limit Logic using top-level imports ensures consistent behavior
    // and better tree-shaking.

    useEffect(() => {
        if (!qParam) {
            router.push('/');
            return;
        }

        // Parse Age
        let parsedAge: Age = 6;
        if (ageParam && ['5', '6', '7', '8'].includes(ageParam)) {
            parsedAge = parseInt(ageParam) as Age;
        }
        setAge(parsedAge);

        // Find Match
        // findBestMatch now returns { match: QuestionItem | null, suggestions: QuestionItem[] }
        const { match: foundMatch, suggestions: searchSuggestions } = findBestMatch(qParam);

        if (foundMatch) {
            // Check limit using the MATCHED question TEXT
            if (!canAskQuestionToday(foundMatch.question)) {
                // Limit reached AND different question
                console.log('[Result] Limit reached for new question, redirecting home.');
                logLimitReached();
                trackLimitReached();
                router.push('/');
                return;
            }

            // Allowed: Mark it as the daily question
            markQuestionAskedToday(foundMatch.question);

            setMatch(foundMatch);
            // Storage.ts legacy counter removed as per audit.

            // Track successful answer
            track('question_answered_today', {
                age: parsedAge,
                category: foundMatch.category,
                questionId: foundMatch.id
            });
            console.log('question_answered_today', { id: foundMatch.id, q: qParam });
        } else {
            // No high-confidence match found
            setMatch(null);
            setSuggestions(searchSuggestions.length > 0 ? searchSuggestions : suggestQuestions(3));
        }

        setLoading(false);

    }, [qParam, ageParam, router]);

    // Stop audio when content changes
    useEffect(() => {
        cancel();
    }, [match, age, cancel]);

    const handleSpeak = () => {
        if (!match) return;

        track('tts_play_clicked');

        if (isPlaying) {
            if (isPaused) {
                resume();
            } else {
                pause();
            }
        } else {
            const answerText = getAnswer(match, age);
            // Combine answer and activity with a natural pause
            const textToRead = `${answerText}. Petite activité : ${match.activity.prompt}`;
            speak(textToRead);
        }
    };

    const handleSuggestionClick = (text: string) => {
        // Redirect to result page with new question
        const params = new URLSearchParams();
        params.set('age', age.toString());
        params.set('q', text);
        router.push(`/result?${params.toString()}`);
    };

    if (loading) {
        return (
            <div className="card fade-in">
                <p>Je cherche...</p>
            </div>
        );
    }

    return (
        <div className={styles.wrapper}>
            <header className={styles.header}>
                <Link href="/" style={{ textDecoration: 'none' }}>
                    <h1 className={styles.logo}>Explique-moi 🌟</h1>
                </Link>
                <Link
                    href="/premium"
                    className={styles.premiumLink}
                    onClick={() => trackPremiumClick({ source: 'header' })}
                >
                    Passer Premium 👑
                </Link>
            </header>

            {match ? (
                <div className="card fade-in">


                    {/* Category Badge + Image Area */}
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        marginBottom: '15px'
                    }}>
                        <div style={{ marginBottom: '10px' }}>
                            <Image
                                src={categoryImages[match.category] || categoryImages.nature}
                                alt={`Illustration catégorie ${match.category}`}
                                width={140}
                                height={140}
                                style={{
                                    objectFit: 'contain',
                                    width: match.category === 'emotions' ? '100px' : '140px'
                                }}
                            />
                        </div>

                        <div style={{
                            display: 'inline-block',
                            background: '#e0f7fa',
                            color: '#006064',
                            padding: '4px 8px',
                            borderRadius: '12px',
                            fontSize: '0.8rem',
                            fontWeight: 'bold'
                        }}>
                            {({
                                nature: "Nature 🌿",
                                animaux: "Animaux 🐾",
                                corps: "Le Corps 🦴",
                                emotions: "Émotions 💖",
                                univers: "L'Univers 🚀",
                                societe: "Société 🤝",
                                diverse: "Divers ✨"
                            } as any)[match.category] || "Découverte 💡"}
                        </div>
                    </div>

                    <p style={{ fontSize: '1.2rem', marginBottom: '5px', fontWeight: 'bold', color: 'var(--primary-color)' }}>
                        Ta question : {formatQuestion(qParam || '')}
                    </p>
                    <p style={{ fontSize: '0.85rem', color: '#888', fontStyle: 'italic', marginBottom: '15px' }}>
                        C’était la question du jour.
                    </p>

                    <div style={{ marginBottom: '20px', display: 'flex', gap: '5px', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '0.9rem', color: '#666' }}>Âge :</span>
                        {([5, 6, 7, 8] as Age[]).map((a) => (
                            <button
                                key={a}
                                onClick={() => {
                                    const params = new URLSearchParams();
                                    params.set('age', a.toString());
                                    params.set('q', qParam || '');
                                    router.push(`/result?${params.toString()}`);
                                }}
                                className="btn"
                                style={{
                                    padding: '5px 12px',
                                    fontSize: '0.9rem',
                                    background: age === a ? 'var(--primary-color)' : '#eee',
                                    color: age === a ? 'white' : '#333',
                                    minWidth: 'auto'
                                }}
                            >
                                {a} ans
                            </button>
                        ))}
                    </div>

                    {/* Audio Player Control */}
                    {isSupported && match && (
                        <div style={{ margin: '10px 0', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <button
                                    onClick={handleSpeak}
                                    className="btn"
                                    style={{
                                        background: isPlaying && !isPaused ? '#e0f7fa' : '#fff',
                                        border: '2px solid var(--primary-color)',
                                        color: 'var(--primary-color)',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        padding: '8px 16px'
                                    }}
                                    aria-label={isPlaying && !isPaused ? "Mettre en pause la lecture" : "Lire la réponse à haute voix"}
                                >
                                    <span style={{ fontSize: '1.2rem' }}>
                                        {isPlaying && !isPaused ? '⏸️' : (isPaused ? '▶️' : '🔊')}
                                    </span>
                                    {isPlaying && !isPaused ? 'Pause' : (isPaused ? 'Reprendre' : 'Écouter')}
                                </button>

                                {isPlaying && (
                                    <button
                                        onClick={cancel}
                                        className="btn"
                                        style={{
                                            background: '#fff',
                                            border: '2px solid #ef5350',
                                            color: '#ef5350',
                                            padding: '8px 12px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}
                                        aria-label="Arrêter la lecture"
                                    >
                                        <span style={{ fontSize: '1.2rem' }}>⏹</span>
                                    </button>
                                )}
                            </div>
                            <p style={{ fontSize: '0.75rem', color: '#888', marginTop: '5px' }}>
                                Lecture audio, à utiliser avec un adulte 🎧
                            </p>
                        </div>
                    )}

                    <h2>Voici l'explication :</h2>
                    <p className={styles.explanation}>
                        {getAnswer(match, age)}
                    </p>

                    <div className={styles.activity}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '10px' }}>
                            <h3 style={{ margin: 0 }}>Petite activité :</h3>
                            <span style={{
                                fontSize: '0.85rem',
                                padding: '4px 8px',
                                borderRadius: '12px',
                                background: '#fff9c4',
                                color: '#fbc02d',
                                border: '1px solid #fbc02d',
                                fontWeight: 'bold',
                                display: 'inline-block'
                            }}>
                                {({
                                    observation: "Observation 👀",
                                    discussion: "Discussion 💬",
                                    dessin: "Dessin 🎨",
                                    'mini-defi': "Défi 🎯",
                                    experience: "Expérience 🔬"
                                } as any)[match.activity.type] || "Activité ✨"}
                            </span>
                        </div>
                        <p>{match.activity.prompt}</p>
                    </div>

                    <p style={{ textAlign: 'center', marginTop: '30px', marginBottom: '5px', color: '#666' }}>Tu veux continuer ? 🙂</p>
                    <Link href="/" className="btn" style={{ background: '#eee', width: '100%', textAlign: 'center', display: 'block', textDecoration: 'none' }}>
                        Poser une autre question
                    </Link>
                    <div style={{ textAlign: 'center', marginTop: '10px' }}>
                        <Link href="/" style={{ color: '#666', fontSize: '0.9rem', textDecoration: 'underline' }}>
                            Retour à l'accueil
                        </Link>
                    </div>
                </div>
            ) : (
                <div className="card fade-in">
                    <h2>Mince ! 🤔</h2>
                    <p>Je n’ai pas trouvé exactement cette question ✨ Essaie d’autres mots.</p>

                    <div style={{ marginTop: '20px' }}>
                        <p style={{ marginBottom: '10px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Essaie celles-ci :</p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                            {suggestions.map((s) => (
                                <button
                                    key={s.id}
                                    className="btn"
                                    style={{ fontSize: '0.9rem', padding: '8px 16px', background: 'var(--background-color)' }}
                                    onClick={() => handleSuggestionClick(s.question)}
                                >
                                    {s.question}
                                </button>
                            ))}
                        </div>
                    </div>

                    <Link href="/" className="btn btn-primary" style={{ marginTop: '20px', width: '100%', display: "block", textAlign: "center", textDecoration: "none" }}>
                        Réessayer
                    </Link>
                </div>
            )}
        </div>
    );
}

export default function ResultPage() {
    return (
        <Suspense fallback={<div>Chargement...</div>}>
            <ResultContent />
        </Suspense>
    );
}
