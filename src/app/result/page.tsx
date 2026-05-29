"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import type { MatchResponse, UXMode, QuestionSuggestion } from "../../lib/engine/types";
import { getAnswer } from "../../lib/shared/answers";
import type { QuestionItem, Age } from "../../data/questions/types";
import styles from "./page.module.css";

function getCategoryMeta(category: string) {
  switch (category) {
    case "nature_meteo":
      return { label: "Nature", emoji: "🌿", image: "/illustrations/Image 1.png" };
    case "animaux":
      return { label: "Animaux", emoji: "🐾", image: "/illustrations/Image 2.png" };
    case "espace":
      return { label: "Espace", emoji: "🌌", image: "/illustrations/Image 3.png" };
    case "corps_humain":
      return { label: "Corps humain", emoji: "🧠", image: "/illustrations/Image 4.png" };
    case "sciences":
      return { label: "Sciences", emoji: "🔬", image: "/illustrations/Image 5.png" };
    case "technologies":
      return { label: "Technologie", emoji: "🤖", image: "/illustrations/Image 6.png" };
    case "plantes":
      return { label: "Plantes", emoji: "🌱", image: "/illustrations/Image 7.png" };
    case "transports":
      return { label: "Transports", emoji: "🚗", image: "/illustrations/Image 8.png" };
    case "emotions_societe":
      return { label: "Émotions", emoji: "💛", image: "/illustrations/Image 9.png" };
    case "histoire":
      return { label: "Histoire", emoji: "🏰", image: "/illustrations/Image 11.png" };
    case "geographie_cultures":
      return { label: "Géographie", emoji: "🌍", image: "/illustrations/Image 12.png" };
    case "objets_quotidien":
      return { label: "Objets", emoji: "🧩", image: "/illustrations/Image 10.png" };
    default:
      return { label: category, emoji: "✨", image: "/illustrations/Image 1.png" };
  }
}

function getSuggestionTitle(mode: UXMode | null) {
  if (mode === "DIRECT_ANSWER") return "Pour aller plus loin…";
  if (mode === "AMBIGUITY") return "Tu voulais peut-être dire…";
  return "Essaie plutôt avec ces questions…";
}

function getBridgeMessage(result: MatchResponse): string | null {
  const r = result as MatchResponse & {
    debug?: {
      reason?: string;
      topScore?: number;
      top1Score?: number;
      score?: number;
      finalScore?: number;
      top1?: { score?: { final?: number; exactScore?: number } };
    };
    score?: { final?: number; exactScore?: number };
  };

  if (r.type !== "DIRECT_ANSWER") return null;

  const reason = r.debug?.reason || "";
  const exactScore =
    r.score?.exactScore ??
    r.debug?.top1?.score?.exactScore ??
    undefined;

  const finalScore =
    r.score?.final ??
    r.debug?.topScore ??
    r.debug?.top1Score ??
    r.debug?.score ??
    r.debug?.finalScore ??
    r.debug?.top1?.score?.final ??
    undefined;

  const lowExact = exactScore === 0;
  const lowFinal = typeof finalScore === "number" && finalScore < 6;
  const moderateFinal = typeof finalScore === "number" && finalScore < 8;

  if (lowExact || lowFinal) {
    return "Je n'ai pas la réponse exacte, mais j'ai trouvé ceci :";
  }

  if (reason === "DIRECT_HIGH_CONFIDENCE" && moderateFinal) {
    return "J’ai trouvé une réponse très proche à ta question :";
  }

  return null;
}

function groupSuggestionsByCategory(items: QuestionSuggestion[]) {
  const groups = new Map<string, QuestionSuggestion[]>();

  for (const item of items) {
    const category = item.category || "autres";
    const current = groups.get(category) || [];
    current.push(item);
    groups.set(category, current);
  }

  return Array.from(groups.entries()).map(([category, suggestions]) => ({
    category,
    suggestions,
    meta: getCategoryMeta(category),
  }));
}

function SpeakButton({ text }: { text: string }) {
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      setSupported(true);
    }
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
        <span>{speaking ? "⏹️" : "🔊"}</span>
        {speaking ? "Arrêter la lecture" : "Écouter la réponse"}
      </button>
    </div>
  );
}

function ResultContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  const qParam = searchParams.get("q") || "";
  const ageParam = searchParams.get("age") || "";
  const missionParam = searchParams.get("mission") || "";
  const missionThemeParam = searchParams.get("missionTheme") || "";
  const missionStepParam = searchParams.get("missionStep") || "";

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [match, setMatch] = useState<QuestionItem | null>(null);
  const [suggestions, setSuggestions] = useState<QuestionSuggestion[]>([]);
  const [mode, setMode] = useState<UXMode | null>(null);
  const [age, setAge] = useState<Age>(7);
  const [bridgeMessage, setBridgeMessage] = useState<string | null>(null);
  const [isLimited, setIsLimited] = useState(false);

  const parsedAge = useMemo(() => Number(ageParam), [ageParam]);
  const groupedSuggestions = useMemo(
    () => groupSuggestionsByCategory(suggestions.slice(0, 3)),
    [suggestions]
  );

  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        setLoading(true);
        setError(null);
        setMatch(null);
        setSuggestions([]);
        setBridgeMessage(null);

        if (!qParam.trim()) {
          throw new Error("Missing query parameter 'q' (empty).");
        }

        const a = parsedAge;
        if (a === 5 || a === 6 || a === 7 || a === 8) {
          setAge(a);
        } else {
          setAge(7);
        }

        console.log("[UI] URL query read:", qParam);
        console.log("[UI] Request body mapped:", JSON.stringify({ query: qParam }));

        const res = await fetch("/api/search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: qParam }),
        });

        if (!res.ok) {
          throw new Error(`Erreur réseau (${res.status})`);
        }

        const result = (await res.json()) as MatchResponse;
        console.log("[UI] API Response mode:", result.type, "| reason:", result.debug?.reason || "N/A", "| isLimited:", result.quota?.isLimited);

        setMode(result.type);
        setBridgeMessage(getBridgeMessage(result));
        setIsLimited(!!result.quota?.isLimited);

        if (result.type === "DIRECT_ANSWER") {
          setMatch(result.match as QuestionItem);
          setSuggestions((result.suggestions || []).slice(0, 3));
        } else {
          setMatch(null);
          setSuggestions((result.suggestions || []).slice(0, 3));
        }
      } catch (err: unknown) {
        console.error("Result error:", err);
        const msg =
          err instanceof Error ? err.message : typeof err === "string" ? err : JSON.stringify(err);

        setError(
          process.env.NODE_ENV !== "production"
            ? `Erreur (dev): ${msg}`
            : "Oups ! J'ai eu un petit problème pour chercher ta réponse. Peux-tu réessayer ?"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchQuestion();
  }, [qParam, parsedAge]);

  const activityText = match?.activity?.description || "";
  const activityTitle = match?.activity?.title || "Petite activité :";

  const answerText = match ? getAnswer(match, age) : "";
  const speakText = match
    ? `${match.question}. ${answerText}. Petite activité : ${activityTitle}. ${activityText}`
    : "";

  if (!loading && !error && isLimited && !match) {
    return (
      <div className={styles.resultCardWrapper}>
        <div className={styles.limitCard}>
          <h2 className={styles.limitTitle}>La découverte gratuite d’aujourd’hui est terminée ☀️</h2>
          <div className={styles.limitCardBody}>
            <p className={styles.limitText}>
              Tu pourras revenir demain pour poser une nouvelle question.
            </p>
            <div className={styles.limitActivityBox}>
              <span style={{ fontSize: '1.4rem' }}>🧩</span>
              <p className={styles.limitActivityText}>
                En attendant, tu peux refaire une activité déjà proposée avec un adulte. 🧩
              </p>
            </div>
            
            <div className={styles.limitParentBox}>
              <h4 className={styles.limitParentTitle}>👑 Version Premium</h4>
              <p className={styles.limitParentIntro}>
                Avec Premium, les familles peuvent continuer à explorer sans limite.
              </p>
              <ul className={styles.limitParentFeatures}>
                <li>Questions illimitées</li>
                <li>Missions thématiques</li>
                <li>Activités simples</li>
              </ul>
              <div className={styles.limitParentActions}>
                <Link href="/premium" className={styles.limitPremiumBtn}>
                  Découvrir Premium
                </Link>
                <button onClick={() => router.push("/")} className={styles.limitBackBtn}>
                  Retour à l’accueil
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.resultCardWrapper}>
      {loading && <p className={styles.messageText}>Je cherche...</p>}

      {!loading && error && (
        <div className={styles.errorBlock}>
          <h2 className={styles.messageTitle}>⚠️ Petit souci</h2>
          <p className={styles.messageText}>{error}</p>
          <div style={{ textAlign: "center", marginTop: "1rem" }}>
            <button onClick={() => router.push("/")} className="btn btn-primary">
              Retour
            </button>
          </div>
        </div>
      )}

      {!loading && !error && mode !== "DIRECT_ANSWER" && mode !== null && (
        <div className={styles.nonDirectBlock}>
          <h2 className={styles.messageTitle}>
            {mode === "AMBIGUITY"
              ? "J’hésite entre plusieurs questions proches."
              : "Je n’ai pas trouvé exactement la bonne réponse, mais tu peux essayer l’une de ces questions."}
          </h2>

          <p className={styles.messageText}>
            Choisis la question qui t&apos;intéresse le plus pour découvrir son explication :
          </p>

          <div className={styles.nonDirectList}>
            {groupedSuggestions.map((group) => (
              <div key={group.category} className={styles.nonDirectGroup}>
                <div className={styles.nonDirectGroupTitle}>
                  {group.meta.emoji} {group.meta.label}
                </div>

                {group.suggestions.map((s) => (
                  <button
                    key={s.id}
                    className={styles.nonDirectButton}
                    onClick={() =>
                      router.push(`/result?q=${encodeURIComponent(s.question)}&age=${age}`)
                    }
                  >
                    <span className={styles.nonDirectButtonText}>{s.question}</span>
                    <span className={styles.nonDirectButtonIcon}>➔</span>
                  </button>
                ))}
              </div>
            ))}
          </div>

          <div className={styles.nonDirectActions}>
            <button onClick={() => router.push("/")} className={styles.bigCta}>
              Poser une autre question
            </button>
          </div>
        </div>
      )}

      {!loading && !error && mode === "DIRECT_ANSWER" && match && (
        <div className={styles.directAnswerContainer}>
          
          {/* Header Area */}
          <div className={styles.resultHeader}>
            <div className={styles.resultIllustrationWrapper}>
              <Image
                src={getCategoryMeta(match.category).image}
                alt={getCategoryMeta(match.category).label}
                width={120}
                height={120}
                className={styles.resultIllustration}
                priority
              />
            </div>
            <div className={styles.categoryPill}>
              {getCategoryMeta(match.category).emoji} {getCategoryMeta(match.category).label}
            </div>
            <div className={styles.questionLine}>
              <span className={styles.questionPrefix}>Ta question :</span>{" "}
              <h2 className={styles.questionValue}>« {qParam} »</h2>
            </div>
            {isLimited && (
              <div className={styles.quotaIndicator}>
                <span>💡</span> C’est la dernière découverte gratuite du jour ☀️ Voici l’explication offerte avec plaisir. Pour continuer à explorer sans limite en famille, les parents peuvent découvrir Premium.
              </div>
            )}
          </div>

          {/* Age Selector Section */}
          <div className={styles.ageSelectorSection}>
            <p className={styles.ageSelectorMicrocopy}>Choisis l’âge pour adapter l’explication :</p>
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
            <div style={{ marginTop: '12px', width: '100%', display: 'flex', justifyContent: 'center' }}>
              <SpeakButton text={speakText} />
            </div>
          </div>

          {/* Core Content Grid */}
          <div className={styles.gridContainer}>
            
            {/* Left Column (Primary Child Content) */}
            <div className={styles.mainColumn}>
              
              {/* Answer Card */}
              <div className={styles.answerCard}>
                <div className={styles.answerCardTop}>
                  <span className={styles.answerLabel}>Belle question ✨</span>
                </div>

                {bridgeMessage && (
                  <p className={styles.bridgeMessage}>
                    {bridgeMessage}
                  </p>
                )}

                <p className={styles.answerText}>{answerText}</p>
              </div>

              {/* Activity Card */}
              {match.activity && (activityTitle || activityText) && (
                <div className={styles.activityBox}>
                  <div className={styles.activityHeader}>
                    <span className={styles.activityIcon}>🧩</span>
                    <h3 className={styles.activityBoxTitle}>Petite activité</h3>
                  </div>
                  
                  {activityTitle && <h4 className={styles.activityItemTitle}>{activityTitle}</h4>}
                  {activityText && <p className={styles.activityText}>{activityText}</p>}
                </div>
              )}

              {/* Mission Step Completion Card */}
              {missionParam === "moment" && (
                <div className={styles.missionCompletionCard}>
                  <h3 className={styles.missionCompletionTitle}>Bravo, tu as terminé l’étape du jour ☀️</h3>
                  <p className={styles.missionCompletionText}>
                    Tu pourras revenir demain pour continuer la mission.
                  </p>
                  
                  <div className={styles.missionCompletionParentSection}>
                    <span style={{ fontSize: '1.1rem' }}>👑</span>
                    <p className={styles.missionCompletionParentText}>
                      Avec Premium, les familles peuvent continuer les explorations sans attendre.
                    </p>
                  </div>

                  <div className={styles.missionCompletionActions}>
                    <button onClick={() => router.push("/")} className={styles.missionCompletionBackBtn}>
                      Retour à la mission du moment
                    </button>
                    <Link href="/premium" className={styles.missionCompletionPremiumLink}>
                      Découvrir Premium
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column (Secondary & Parent Content) */}
            <div className={styles.sideColumn}>
              
              {/* Discrete Parent Notice */}
              <div className={styles.parentNoticeCard}>
                <h4 className={styles.parentNoticeTitle}>👨‍👩‍👧‍👦 Coin des Parents</h4>
                <p className={styles.parentNoticeText}>
                  Cette réponse est adaptée à l’âge sélectionné et formulée pour rester simple, claire et rassurante.
                </p>
              </div>

              {/* Discrete Premium CTA Block */}
              <div className={styles.premiumTeaserCard}>
                <h4 className={styles.premiumTeaserTitle}>👑 Version Premium</h4>
                <p className={styles.premiumTeaserIntro}>
                  Avec Premium, continuez à explorer sans limite :
                </p>
                <ul className={styles.premiumTeaserFeatures}>
                  <li>✨ Questions illimitées</li>
                  <li>🗺️ Missions thématiques</li>
                  <li>🎨 Activités simples</li>
                </ul>
                <div className={styles.premiumTeaserPrice}>
                  <span>3,99 €/mois</span> ou <span>30 €/an</span>
                </div>
                <Link href="/premium" className={styles.premiumTeaserCta}>
                  Découvrir Premium
                </Link>
              </div>

              {/* Suggestions Section */}
              {suggestions.length > 0 && (
                <div className={styles.suggestionsBlock}>
                  <h4 className={styles.suggestionsTitle}>{getSuggestionTitle(mode)}</h4>
                  <div className={styles.suggestionsList}>
                    {suggestions.slice(0, 3).map((s) => {
                      const meta = getCategoryMeta(s.category || "");
                      return (
                        <button
                          key={s.id}
                          onClick={() =>
                            router.push(`/result?q=${encodeURIComponent(s.question)}&age=${age}`)
                          }
                          className={styles.suggestionButton}
                        >
                          <div className={styles.suggestionCategory}>
                            {meta.emoji} {meta.label}
                          </div>
                          <div className={styles.suggestionQuestion}>
                            {s.question}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>

          </div>

          {/* Bottom Actions */}
          <div className={styles.bottomActionsArea}>
            <p className={styles.continueText}>Tu veux continuer ? 🙂</p>
            <div className={styles.actionsBlock}>
              <button onClick={() => router.push("/")} className={styles.bigCta}>
                Poser une autre question
              </button>

              <button
                className={styles.copyBtn}
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(
                      `${match?.question}\n\n${answerText}\n\nPetite activité :\n${
                        activityTitle ? activityTitle + "\n" : ""
                      }${activityText}`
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

              <button onClick={() => router.push("/")} className={styles.backLink}>
                Retour à l&apos;accueil
              </button>
            </div>
            {copied && <div className={styles.copyFeedback}>Copié avec succès ! ✅</div>}
          </div>

        </div>
      )}
    </div>
  );
}

export default function ResultPage() {
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <Link href="/" className={styles.logo}>
          Explique-moi 🌟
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
          <Link href="/premium" className={styles.premiumLink}>
            Passer Premium 👑
          </Link>
        </div>
      </header>

      <main className={styles.resultContainer}>
        <Suspense fallback={<p className={styles.messageText}>Chargement...</p>}>
          <ResultContent />
        </Suspense>
      </main>
    </div>
  );
}