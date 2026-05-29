"use client";

import { useEffect, useState, useMemo, Suspense } from "react";
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useParams } from "next/navigation";
import { getAnswer } from "../../../lib/shared/answers";
import type { QuestionItem, Age } from "../../../data/questions/types";
import styles from "../../result/page.module.css";
import { useMissionProgress } from "../../../hooks/useMissionProgress";



function getCategoryMeta(category: string) {
    switch (category) {
        case "nature_meteo": return { label: "Nature", emoji: "🌿" };
        case "animaux": return { label: "Animaux", emoji: "🐾" };
        case "espace": return { label: "Espace", emoji: "🌌" };
        case "corps_humain": return { label: "Corps humain", emoji: "🧠" };
        case "sciences": return { label: "Sciences", emoji: "🔬" };
        case "technologies": return { label: "Technologie", emoji: "🤖" };
        case "plantes": return { label: "Plantes", emoji: "🌱" };
        case "transports": return { label: "Transports", emoji: "🚗" };
        case "emotions_societe": return { label: "Émotions", emoji: "💛" };
        case "histoire": return { label: "Histoire", emoji: "🏰" };
        case "geographie_cultures": return { label: "Géographie", emoji: "🌍" };
        case "objets_quotidien": return { label: "Objets", emoji: "🧩" };
        default: return { label: category, emoji: "✨" };
    }
}

function SpeakButton({ text }: { text: string }) {
    const [speaking, setSpeaking] = useState(false);
    const [supported, setSupported] = useState(false);

    useEffect(() => {
        if (typeof window !== "undefined" && "speechSynthesis" in window) setSupported(true);
    }, []);

    const toggleSpeak = () => {
        if (!supported) return;
        if (speaking) {
            window.speechSynthesis.cancel();
            setSpeaking(false);
        } else {
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(text);
            u.lang = "fr-FR";
            u.onend = () => setSpeaking(false);
            window.speechSynthesis.speak(u);
            setSpeaking(true);
        }
    };

    useEffect(() => {
        return () => {
            if (typeof window !== "undefined" && "speechSynthesis" in window) {
                window.speechSynthesis.cancel();
            }
        };
    }, []);

    if (!supported) return null;

    return (
        <div className={styles.audioBlock}>
            <button onClick={toggleSpeak} className={styles.listenBtn}>
                <span>🔊</span>{speaking ? "Arrêter" : "Écouter"}
            </button>
            <p className={styles.audioHint}>Lecture audio, à utiliser avec un adulte 🎧</p>
        </div>
    );
}

function QuestionContent() {
    const router = useRouter();
    const params = useParams();
    const slug = params.slug as string;
    const { advanceMission } = useMissionProgress();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [match, setMatch] = useState<QuestionItem | null>(null);
    const [age, setAge] = useState<Age>(7);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const fetchQuestion = async () => {
            if (!slug) return;
            try {
                setLoading(true);
                const res = await fetch(`/api/question?id=${slug}`);
                if (res.ok) {
                    const q = await res.json();
                    setMatch(q);
                    advanceMission(q.id); // Mark step as finished/viewed!
                } else {
                    setError("Question introuvable.");
                }
            } catch (err: any) {
                setError("Erreur lors du chargement de la question.");
            } finally {
                setLoading(false);
            }
        };
        fetchQuestion();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [slug]);

    const activityText = match?.activity?.description || "";
    const answerText = match ? getAnswer(match, age) : "";
    const speakText = match ? `${match.question}. ${answerText}. Page d'activité: ${match.activity?.title}. ${activityText}` : "";

    return (
        <div className="card fade-in" style={{ width: '100%', maxWidth: '800px' }}>
            {loading && <p className={styles.messageText}>Chargement...</p>}

            {!loading && error && (
                <div>
                    <h2 className={styles.messageTitle}>⚠️ Petit souci</h2>
                    <p className={styles.messageText}>{error}</p>
                    <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                        <button onClick={() => router.push("/")} className="btn btn-primary">Retour</button>
                    </div>
                </div>
            )}

            {!loading && !error && match && (
                <div>
                    <div className={styles.resultHeader}>
                        <Image
                            src="/illustrations/Image 4.png"
                            alt="Illustration idée"
                            width={200}
                            height={130}
                            priority
                            style={{ objectFit: "contain" }}
                        />
                        <div className={styles.categoryPill}>
                            {getCategoryMeta(match.category).label} {getCategoryMeta(match.category).emoji}
                        </div>
                    </div>

                    <div className={styles.topContent}>
                        <div className={styles.leftMeta}>
                            <div className={styles.questionLine}>
                                <span className={styles.questionPrefix}>Ta question :</span>{" "}
                                <span className={styles.questionValue}>{match.question}</span>
                            </div>
                        </div>

                        <div className={styles.centerControls}>
                            <div className={styles.ageRow}>
                                <span className={styles.ageLabel}>Âge :</span>
                                <div className={styles.agePills}>
                                    {([5, 6, 7, 8] as Age[]).map((a) => (
                                        <button
                                            key={a}
                                            type="button"
                                            className={`${styles.agePill} ${age === a ? styles.agePillActive : ""}`}
                                            onClick={() => setAge(a)}
                                        >
                                            {a} ans
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <SpeakButton text={speakText} />
                        </div>
                    </div>

                    <div className={styles.explanationBlock} style={{ marginTop: '1.5rem' }}>
                        <h3 className={styles.explanationTitle}>
                            Voici l&apos;explication :
                        </h3>
                        <p className={styles.answerText}>
                            {answerText}
                        </p>
                        <div className={styles.curiosityBlock}>
                            <span className={styles.curiosityIcon}>🔥</span>
                            <span>Mission accomplie !</span>
                        </div>
                    </div>

                    {match.activity && (
                        <div className={styles.activityBox}>
                            <div className={styles.activityHeader}>
                                <span className={styles.activityTitleCentered}>
                                    {match.activity.title || "Petite activité :"}
                                </span>
                            </div>
                            <p className={styles.activityText}>
                                {match.activity.description}
                            </p>
                        </div>
                    )}

                    <div className={styles.ctaContainer}>
                        <p className={styles.continueText}>Que veux-tu faire maintenant ? 🙂</p>

                        <div className={styles.ctaBlock}>
                            <button
                                onClick={() => router.push("/")}
                                className={styles.bigCta}
                                style={{ background: "#4f46e5", color: "white" }}
                            >
                                Continuer la mission
                            </button>

                            <button
                                onClick={() => router.push("/")}
                                className={styles.backLink}
                            >
                                Retour à l&apos;accueil
                            </button>

                            <button
                                className={styles.copyBtn}
                                onClick={async () => {
                                    try {
                                        await navigator.clipboard.writeText(
                                            `${match?.question}\n\n${answerText}\n\nActivité : ${match?.activity?.title}\n${activityText}`
                                        );
                                        setCopied(true);
                                        setTimeout(() => setCopied(false), 1500);
                                    } catch (e) {
                                        console.error("Copy failed", e);
                                    }
                                }}
                            >
                                📋 Copier la réponse
                            </button>
                            {copied && <div className={styles.copyFeedback}>Copié ✅</div>}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default function QuestionPage() {
    return (
        <div className={styles.wrapper}>
            <header className={styles.header}>
                <Link href="/" className={styles.logo}>Explique-moi 🌟</Link>
                <Link href="/premium" className={styles.premiumLink}>
                    Passer Premium 👑
                </Link>
            </header>
            <main className={styles.resultContainer}>
                <Suspense fallback={<p className={styles.messageText}>Chargement...</p>}>
                    <QuestionContent />
                </Suspense>
            </main>
        </div>
    );
}
