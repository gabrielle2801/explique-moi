"use client";

import Link from "next/link";
import styles from "./PopularQuestions.module.css";

const POPULAR_QUESTIONS = [
    { text: "Pourquoi le ciel est bleu ?", slug: "pourquoi-le-ciel-est-bleu" },
    { text: "Pourquoi les chats ronronnent ?", slug: "pourquoi-les-chats-ronronnent" },
    { text: "Pourquoi les avions volent ?", slug: "pourquoi-les-avions-volent" },
    { text: "Pourquoi la lune change de forme ?", slug: "pourquoi-la-lune-change-de-forme" },
];

export default function PopularQuestions() {
    return (
        <section className={styles.popularSection}>
            <h2 className={styles.sectionTitle}>
                💡 Questions populaires
            </h2>
            <div className={styles.popularGrid}>
                {POPULAR_QUESTIONS.map((q) => (
                    <Link
                        key={q.slug}
                        href={`/question/${q.slug}`}
                        className={styles.popularCard}
                    >
                        <span className={styles.popularCardText}>
                            {q.text}
                        </span>
                        <svg
                            className={styles.popularCardIcon}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                ))}
            </div>
        </section>
    );
}
