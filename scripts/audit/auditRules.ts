// scripts/audit/auditRules.ts

export type Intention =
  | "DÉCOUVRIR"
  | "OBSERVER & DÉCRIRE"
  | "EXPLIQUER"
  | "COMPARER & RESPECTER";

export type ActivityType = "discussion" | "observation" | "mini-defi" | "dessin";

export type AuditMode = "structure" | "quality";

export type AuditRules = {
  standardName: string;
  mode: AuditMode;

  // Structure
  requiredItemsPerFile: number;
  requiredKeywordsPerItem: number;
  requiredAnswersLevels: Array<5 | 6 | 7 | 8>;

  intentionDistribution: Record<Intention, number>;
  activityDistribution: Record<ActivityType, number>;

  // Longueur: on veut éviter surtout "trop court" ; "trop long" = outlier
  minWordsByLevel: Record<5 | 6 | 7 | 8, number>;
  maxWordsByLevel: Record<5 | 6 | 7 | 8, number>;
  maxCharsQuestion: number;

  // "trop long" déclenché seulement si dépassement fort (ex: 1.4 => +40%)
  tooLongOutlierMultiplier: number;

  requireCausalityMarkersAtLevel8: boolean;
  causalityMarkersFR: string[];

  repetitionPhrases: string[];
  repetitionPhraseWarnAtCount: number;

  keywordOveruseWarnAtCount: number;
  similarity78WarnThreshold: number;

  score: {
    start: number;
    errorPenalty: number;
    warnPenalty: number;
    qualityPenalty: {
      tooShortAnswer: number;
      tooLongOutlier: number;
      missingCausalityL8: number;
      repetitionPhraseHit: number;
      keywordOveruse: number;
      similarity78: number;
      questionTooLong: number;
    };
    minimumUltraPremium: number;
    minimumPremium: number;
  };

  failOnErrors: boolean;
  failOnScoreBelow: number;

  strictMode: boolean;

  ignoreFileBasenames: string[];
  ignoreFilePrefixUnderscore: boolean;
};

const baseRules: Omit<
  AuditRules,
  | "standardName"
  | "mode"
  | "score"
  | "failOnErrors"
  | "failOnScoreBelow"
  | "strictMode"
> = {
  requiredItemsPerFile: 20,
  requiredKeywordsPerItem: 5,
  requiredAnswersLevels: [5, 6, 7, 8],

  intentionDistribution: {
    "DÉCOUVRIR": 4,
    "OBSERVER & DÉCRIRE": 6,
    "EXPLIQUER": 6,
    "COMPARER & RESPECTER": 4,
  },

  activityDistribution: {
    discussion: 5,
    observation: 5,
    "mini-defi": 5,
    dessin: 5,
  },

  // ✅ Philosophie: pas trop strict sur le max, mais impose un minimum
  minWordsByLevel: { 5: 6, 6: 8, 7: 10, 8: 12 },
  maxWordsByLevel: { 5: 24, 6: 30, 7: 38, 8: 48 },
  maxCharsQuestion: 170,

  // "trop long" seulement si énorme dépassement
  tooLongOutlierMultiplier: 1.4,

  requireCausalityMarkersAtLevel8: true,
  causalityMarkersFR: [
    "parce que",
    "donc",
    "si",
    "alors",
    "c'est pourquoi",
    "comme",
    "ce qui",
    "afin de",
  ],

  repetitionPhrases: [
    "petit à petit",
    "sans y penser",
    "doucement souvent",
    "chaque jour",
    "tout le temps",
    "un peu partout",
  ],
  repetitionPhraseWarnAtCount: 4,

  keywordOveruseWarnAtCount: 6,
  similarity78WarnThreshold: 0.88,

  ignoreFileBasenames: ["index.ts", "README.ts", "types.ts"],
  ignoreFilePrefixUnderscore: true,
};

export function rulesForMode(mode: AuditMode): AuditRules {
  if (mode === "structure") {
    return {
      ...baseRules,
      mode,
      standardName: "Ultra Premium — STRUCTURE (bloquant)",
      score: {
        start: 100,
        errorPenalty: 6,
        warnPenalty: 0.1,
        qualityPenalty: {
          // en structure, on pénalise peu : c’est un indicateur
          tooShortAnswer: 0.6,
          tooLongOutlier: 0.2,
          missingCausalityL8: 0.1,
          repetitionPhraseHit: 0.2,
          keywordOveruse: 0.2,
          similarity78: 0.2,
          questionTooLong: 0.1,
        },
        minimumUltraPremium: 98,
        minimumPremium: 90,
      },
      failOnErrors: true,
      failOnScoreBelow: 0,
      strictMode: true,
    };
  }

  return {
    ...baseRules,
    mode,
    standardName: "Ultra Premium — QUALITY (pilotage)",
    score: {
      start: 100,
      errorPenalty: 6,
      warnPenalty: 0.5,
      qualityPenalty: {
        // en quality, "trop court" est un vrai problème pédagogique
        tooShortAnswer: 1.2,
        tooLongOutlier: 0.4,
        missingCausalityL8: 1.0,
        repetitionPhraseHit: 0.6,
        keywordOveruse: 0.6,
        similarity78: 0.8,
        questionTooLong: 0.3,
      },
      minimumUltraPremium: 98,
      minimumPremium: 90,
    },
    failOnErrors: true,
    failOnScoreBelow: 98,
    strictMode: true,
  };
}

// Compat avec import existant
export const defaultRules = rulesForMode("structure");