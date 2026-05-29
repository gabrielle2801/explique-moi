"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./MissionCard.module.css";

interface MissionCardProps {
  age?: number;
}

export default function MissionCard({ age = 7 }: MissionCardProps) {
  const router = useRouter();

  const missionTheme = "Le ciel et l’espace";
  const missionQuestions = [
    "Pourquoi le ciel est bleu ?",
    "Pourquoi la Lune change de forme tout le temps ?",
    "Pourquoi le Soleil part se cacher le soir ?",
    "Pourquoi la lune brille la nuit ?",
    "Pourquoi la Lune ne tombe pas sur nous ?"
  ];

  // Simple daily rotation logic
  const dayStamp = Math.floor(Date.now() / 86400000);
  const dayIndex = dayStamp % missionQuestions.length;
  const currentQuestion = missionQuestions[dayIndex];
  const currentStep = (dayIndex % 5) + 1;

  const handleStartStep = () => {
    const params = new URLSearchParams();
    params.set("age", age.toString());
    params.set("q", currentQuestion);
    params.set("mission", "moment");
    params.set("missionTheme", missionTheme);
    params.set("missionStep", currentStep.toString());

    router.push(`/result?${params.toString()}`);
  };

  return (
    <div className={styles.missionCard}>
      <div className={styles.missionAccent}></div>
      
      <h3 className={styles.missionTitle}>Mission du moment ✨</h3>
      <p className={styles.missionThemeSubtitle}>
        Aujourd’hui, on explore : <strong>{missionTheme}</strong>
      </p>

      <div className={styles.stepContainer}>
        <span className={styles.stepBadge}>Étape du jour</span>
        <p className={styles.stepQuestion}>« {currentQuestion} »</p>
      </div>

      <div className={styles.missionInfoText}>
        <p className={styles.infoLine}>💡 Gratuit : une nouvelle étape chaque jour.</p>
        <p className={styles.infoLine}>👑 Premium : les familles peuvent continuer les explorations sans attendre.</p>
      </div>

      <div className={styles.actionArea}>
        <button onClick={handleStartStep} className={styles.missionActionBtn}>
          Découvrir l’étape du jour
        </button>
        <Link href="/premium" className={styles.parentPremiumLink}>
          Découvrir Premium
        </Link>
      </div>
    </div>
  );
}
