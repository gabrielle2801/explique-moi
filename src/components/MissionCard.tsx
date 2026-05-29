"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useMissionProgress } from "../hooks/useMissionProgress";

import { QuestionItem } from "../data/questions/types";
import styles from "./MissionCard.module.css";

export default function MissionCard() {
    const router = useRouter();
    const { missionState, isLoaded, isGenerating, startNewMission } = useMissionProgress();
    const [currentQuestion, setCurrentQuestion] = useState<QuestionItem | null>(null);

    useEffect(() => {
        if (missionState && missionState.step <= 5) {
            const currentSlug = missionState.questionSlugs[missionState.step - 1];
            if (currentSlug) {
                fetch(`/api/question?id=${currentSlug}`)
                    .then(res => res.json())
                    .then(q => setQuestionData(q))
                    .catch(() => setQuestionData(null));
            }
        }
    }, [missionState]);

    const setQuestionData = (q: QuestionItem | null) => {
        setCurrentQuestion(q);
    };

    if (!isLoaded) return null;

    if (!missionState) {
        return (
            <div className={styles.missionCard}>
                <h3 className={styles.missionTitle}>
                    🚀 Mission du moment
                </h3>
                <p className={styles.missionDesc}>
                    Découvre 5 questions d&apos;affilée sur un thème surprenant.
                </p>
                <button
                    onClick={() => startNewMission()}
                    disabled={isGenerating}
                    className={styles.missionActionBtn}
                >
                    {isGenerating ? "Création en cours..." : "Commencer l'aventure"}
                </button>
            </div>
        );
    }

    const { step, questionSlugs } = missionState;

    if (step > 5) {
        return (
            <div className={styles.missionCard}>
                <h3 className={`${styles.missionTitle} ${styles.missionTitleGreen}`}>🎉 Mission accomplie !</h3>
                <p className={styles.missionDesc}>Bravo, tu as terminé cette aventure avec succès.</p>
                <button
                    onClick={() => startNewMission(questionSlugs)}
                    disabled={isGenerating}
                    className={styles.missionActionBtn}
                >
                    {isGenerating ? "Création en cours..." : "Découvrir une nouvelle mission"}
                </button>
            </div>
        );
    }

    const remaining = 5 - step + 1;

    return (
        <div className={styles.missionCard}>
            {/* Yellow accent bar at top */}
            <div className={styles.missionAccent}></div>

            <div className={styles.missionHeader}>
                <h3 className={styles.sectionTitle} style={{ margin: 0 }}>
                    <span>🚀</span> Mission en cours
                </h3>
                <span className={styles.missionBadge}>
                    {step} / 5
                </span>
            </div>

            <div className={styles.progressBarContainer}>
                <div
                    className={styles.progressBarFill}
                    style={{ width: `${(step / 5) * 100}%` }}
                ></div>
            </div>

            <p className={styles.missionRemaining}>
                {remaining > 1 ? `Encore ${remaining} questions pour terminer la mission !` : "Dernière question de la mission !"}
            </p>

            <p className={styles.missionCurrentQuestion}>
                {currentQuestion ? currentQuestion.question : "Chargement de la question..."}
            </p>

            <button
                onClick={() => {
                    if (currentQuestion) {
                        router.push(`/question/${currentQuestion.id}`);
                    }
                }}
                disabled={!currentQuestion}
                className={styles.missionContinueBtn}
            >
                Continuer la mission
            </button>
        </div>
    );
}
