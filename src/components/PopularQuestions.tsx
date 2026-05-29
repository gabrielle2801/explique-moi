"use client";

import { useRouter } from "next/navigation";
import styles from "./PopularQuestions.module.css";

const POPULAR_QUESTIONS = [
    "Pourquoi le ciel est bleu ?",
    "Pourquoi le chat ronronne quand on le caresse ?",
    "Pourquoi on doit dormir tous les soirs ?",
    "Pourquoi il pleut de l'eau ?",
    "Pourquoi l'eau de la mer est salée quand on la goûte ?"
];

type PopularQuestionsProps = {
    age?: 5 | 6 | 7 | 8;
};

export default function PopularQuestions({ age = 6 }: PopularQuestionsProps) {
    const router = useRouter();

    const handleQuestionClick = (question: string) => {
        router.push(`/result?age=${age}&q=${encodeURIComponent(question)}`);
    };

    return (
        <section className={styles.popularSection}>
            <h2 className={styles.sectionTitle}>
                💡 Questions populaires
            </h2>
            <div className={styles.popularGrid}>
                {POPULAR_QUESTIONS.map((q) => (
                    <button
                        key={q}
                        onClick={() => handleQuestionClick(q)}
                        className={styles.popularCard}
                        type="button"
                    >
                        <span className={styles.popularCardText}>
                            {q}
                        </span>
                        <svg
                            className={styles.popularCardIcon}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                ))}
            </div>
        </section>
    );
}
