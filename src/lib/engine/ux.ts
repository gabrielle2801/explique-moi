import { QueryAnalysis, MatchCandidate, CategoryRoutingDecision, UXMode, UXReason, QuestionSuggestion } from './types';
import { QUESTION_INDEX } from '../../data/questions/index';
import { normalizeText } from './normalize';
import { EVERGREEN_QUESTION_IDS } from './constants';
import { CONCEPT_ALIASES } from './aliases';

const STOP_WORDS = new Set([
  "le", "la", "les", "un", "une", "des", "du", "de", "au", "aux",
  "dans", "sur", "sous", "avec", "pour", "par", "vers",
  "et", "ou", "mais", "donc", "ni", "car",
  "qui", "que", "quoi", "dont", "ou",
  "je", "tu", "il", "elle", "on", "nous", "vous", "ils", "elles",
  "me", "te", "se",
  "est", "sont", "a", "ont", "suis", "es", "sommes", "etes", "ai", "as", "avons", "avez",
  "c", "d", "l", "m", "n", "s", "t", "qu",
  "ça", "ca", "ce", "fait", "ki", "bah", "ben", "ah", "eh", "ok", "bof", "ici"
]);

export function cleanVocalIntro(text: string): string {
  return text.toLowerCase()
    .replace(/s'il te pla[iî]t/g, "")
    .replace(/est-ce que/g, "")
    .replace(/est ce que/g, "")
    .replace(/je veux savoir/g, "")
    .replace(/comment faire pour/g, "")
    .replace(/dis moi/g, "")
    .replace(/\b(euh|bah|ouais|genre|ben|alors)\b/g, "")
    .replace(/tu peux me dire/g, "")
    .replace(/je me demandais/g, "")
    .replace(/je demandais/g, "")
    .replace(/en fait/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function jaccardSimilarity(text1: string, text2: string): number {
  const clean1 = cleanVocalIntro(text1);
  const clean2 = cleanVocalIntro(text2);
  
  const tokens1 = new Set(normalizeText(clean1).split(" ").filter(t => t.length > 0 && !STOP_WORDS.has(t)));
  const tokens2 = new Set(normalizeText(clean2).split(" ").filter(t => t.length > 0 && !STOP_WORDS.has(t)));
  if (tokens1.size === 0 && tokens2.size === 0) return 0;

  const intersection = new Set([...tokens1].filter(x => tokens2.has(x)));
  const union = new Set([...tokens1, ...tokens2]);

  return intersection.size / union.size;
}

function isSimpleChildQuery(query: QueryAnalysis): boolean {
  const rawLower = query.rawText.toLowerCase();

  const hasChildKeyword =
    rawLower.includes("pourquoi") ||
    rawLower.includes("comment") ||
    rawLower.includes("c'est quoi") ||
    rawLower.includes("c’est quoi") ||
    rawLower.includes("cest quoi");

  return (
    hasChildKeyword &&
    query.rawText.length < 80 &&
    query.finalTokens.length <= 6 &&
    query.strongTokens.length <= 3 &&
    !!query.anchorToken
  );
}

function top1HasAnchor(query: QueryAnalysis, top1: MatchCandidate): boolean {
  if (!query.anchorToken) return false;
  const anchorIsPhrase = query.detectedPhrases.includes(query.anchorToken);
  return anchorIsPhrase
    ? top1.phrasesMatched.includes(query.anchorToken)
    : top1.tokensMatched.includes(query.anchorToken);
}

export function resolveUxMode(
  query: QueryAnalysis,
  candidates: MatchCandidate[],
  fallbackTriggered: boolean,
  fallbackReason: string | null
): { mode: UXMode; reason: UXReason | string } {
  if (candidates.length === 0) {
    return { mode: "FALLBACK", reason: "FALLBACK_NO_VALID_CANDIDATE" };
  }

  const top1 = candidates[0];
  const top1Score = top1.score.final;
  const simpleQuery = isSimpleChildQuery(query);
  const anchorMatched = top1HasAnchor(query, top1);

  if (top1Score < 0.3 || (query.strongTokens.length === 0 && !simpleQuery)) {
    return { mode: "FALLBACK", reason: query.strongTokens.length === 0 ? "FALLBACK_NO_STRONG_CONCEPTS" : "FALLBACK_LOW_CONFIDENCE" };
  }

  // --- Patch 6.1 : Hardening sur les termes abstraits (Universel) ---
  const abstractTerms = ["fonctionnement", "mecanisme", "fonctionne", "systeme"];
  const abstractInQuery = query.finalTokens.filter(t => abstractTerms.includes(t));
  const matchesAbstract = top1.tokensMatched.some(t => abstractTerms.includes(t));
  const strongCount = query.strongTokens.length;

  if (abstractInQuery.length > 0 && !matchesAbstract && strongCount <= 1) {
      // Exception pour le "corps" qui est un thème pivot méritant Ambiguity
      if (query.finalTokens.includes("corp") || query.finalTokens.includes("corps")) {
          return { mode: "AMBIGUITY", reason: "AMBIGUITY_VAGUE_ABSTRACT_THEME" };
      }
      return { mode: "FALLBACK", reason: "FALLBACK_ABSTRACT_MISSING" };
  }
  // -----------------------------------------------------------------

  const guardedReturn = (res: { mode: UXMode; reason: UXReason | string }): { mode: UXMode; reason: UXReason | string } => {
    // Garde 1 : Requêtes mono-conceptuelles ou abstraites pures
    if (res.mode === "DIRECT_ANSWER") {
      // Un match uniquement sur "fonctionnement" (ou MWE) sans autre concept fort -> FALLBACK
      if (matchesAbstract && strongCount === 0) {
        return { mode: "FALLBACK", reason: "FALLBACK_VAGUE_CONCEPT" };
      }

      // Si on n'a qu'un seul concept fort et que ce n'est pas une question enfantine explicite
      if (strongCount <= 1 && !simpleQuery) {
        return { mode: "AMBIGUITY", reason: "AMBIGUITY_WEAK_SINGLE_WORD" };
      }
    }

    if (res.mode === "DIRECT_ANSWER" && candidates[0].score.exactScore === 0) {
      const top2Score = candidates.length > 1 ? candidates[1].score.final : 0;
      const isDominant = candidates[0].score.final >= top2Score * 1.30 && top1Score >= 1.2;
      const hasStrongOverlap = candidates[0].score.final > 3.0; // Overlap lexical fort
      
      if (anchorMatched || isDominant || hasStrongOverlap) {
        return res;
      }
      return { mode: "AMBIGUITY", reason: "AMBIGUITY_NO_EXACT_MATCH" };
    }
    
    // ETAPE 3 (Patch 6): Garde DIRECT_ANSWER sur la couverture du concept distinctif
    if (res.mode === "DIRECT_ANSWER") {
      const distinctiveTokens = query.strongTokens;
      
      if (distinctiveTokens.length >= 1) {
        const top1Match = candidates[0];
        const meta = QUESTION_INDEX.find(q => q.id === top1Match.id);
        const qText = meta ? normalizeText(meta.question) : "";
        
        // Calcul de la couverture (tokens exacts, aliases ou présence dans la question brute)
        const matchedDistinctive = distinctiveTokens.filter(token => {
          // 1. Direct match in matched tokens
          let hasMatch = top1Match.tokensMatched.includes(token) || 
                         top1Match.phrasesMatched.some(p => p.includes(token));
          
          // 2. Alias match
          if (!hasMatch && CONCEPT_ALIASES[token]) {
            hasMatch = CONCEPT_ALIASES[token].some(alias => top1Match.tokensMatched.includes(alias));
          }

          // 3. Explicit presence in question text (Safety net for missing keywords)
          if (!hasMatch && qText) {
            const normalizedToken = token.toLowerCase();
            hasMatch = qText.includes(normalizedToken);
          }

          return hasMatch;
        });

        const coverageCount = matchedDistinctive.length;
        const totalCount = distinctiveTokens.length;
        const coverageRatio = coverageCount / totalCount;

        let isMismatch = false;

        // On autorise si au moins l'entité principale est couverte (heuristic)
        // Mais on reste strict sur le mismatch flagrant
        if (totalCount === 1) {
          isMismatch = coverageCount < 1;
        } else if (totalCount === 2) {
          // Pour 2 tokens, on veut une couverture totale (ex: "chien langue")
          isMismatch = coverageCount < 2;
        } else {
          // Pour 3+, on veut au moins 2 concepts ET 60% de couverture
          isMismatch = coverageCount < 2 || coverageRatio < 0.6;
        }

        if (isMismatch) {
          return { mode: "AMBIGUITY", reason: "AMBIGUITY_MISMATCH_CENTRAL_CONCEPT" };
        }
      }
    }

    return res;
  };

  if (candidates.length === 1) {
    return guardedReturn({
      mode: "DIRECT_ANSWER",
      reason: simpleQuery ? "DIRECT_CHILD_QUERY" : "DIRECT_TOP1_DOMINANT",
    });
  }

  const top2Score = candidates[1].score.final;
  const diff = top1Score - top2Score;
  const relDiff = top1Score > 0 ? diff / top1Score : 0;

  let mweGuardPassed = true;
  if (query.detectedPhrases.length > 0) {
    const top1HasMWE = query.detectedPhrases.some(phrase => top1.phrasesMatched.includes(phrase));
    if (!top1HasMWE) {
      mweGuardPassed = false;
    }
  }

  if (
    simpleQuery &&
    anchorMatched &&
    top1.score.exactScore > 0 &&
    top1Score >= 2.4 &&
    top1Score >= top2Score * 1.03 &&
    mweGuardPassed
  ) {
    return guardedReturn({ mode: "DIRECT_ANSWER", reason: "DIRECT_CHILD_QUERY" });
  }

  if (fallbackTriggered) {
    if (fallbackReason === "AMBIGUITY") {
      return { mode: "AMBIGUITY", reason: "AMBIGUITY_LOW_SEPARATION" };
    }
    if (fallbackReason === "NO_CANDIDATE") {
      return { mode: "FALLBACK", reason: "FALLBACK_NO_VALID_CANDIDATE" };
    }
    return { mode: "FALLBACK", reason: "FALLBACK_LOW_CONFIDENCE" };
  }

  if (
    anchorMatched &&
    top1.score.exactScore > 0 &&
    top1Score >= top2Score * 1.10 &&
    mweGuardPassed
  ) {
    return guardedReturn({ mode: "DIRECT_ANSWER", reason: "DIRECT_TOP1_DOMINANT" });
  }

  if (relDiff < 0.08) {
    return { mode: "AMBIGUITY", reason: "AMBIGUITY_LOW_RELATIVE_SEPARATION_STRICT" };
  }

  if (simpleQuery && !anchorMatched) {
    return { mode: "AMBIGUITY", reason: "AMBIGUITY_LOW_SEPARATION" };
  }

  return guardedReturn(
    mweGuardPassed
      ? { mode: "DIRECT_ANSWER", reason: "DIRECT_HIGH_CONFIDENCE" }
      : { mode: "FALLBACK", reason: "FALLBACK_LOW_CONFIDENCE" }
  );
}

export function rankUserSuggestions(
  query: QueryAnalysis,
  candidates: MatchCandidate[],
  routing: CategoryRoutingDecision,
  limit: number = 3
): QuestionSuggestion[] {
  const pool = candidates.slice(0, 8);
  const suggestions: QuestionSuggestion[] = [];

  for (const c of pool) {
    if (suggestions.length >= limit) break;

    const meta = QUESTION_INDEX.find(q => q.id === c.id);
    if (!meta) continue;

    const qStr = meta.question || "";
    if (qStr && qStr.length > 80) continue;

    const isTooSimilar = suggestions.some(s => s.question && qStr && jaccardSimilarity(s.question, qStr) > 0.6);
    if (isTooSimilar) continue;

    suggestions.push({
      id: meta.id,
      question: qStr,
      category: meta.category,
      subTheme: meta.subTheme,
      reason: `score:${c.score.final.toFixed(2)}`
    });
  }

  if (suggestions.length === 0 && pool.length > 0) {
    for (const c of pool.slice(0, Math.min(2, pool.length))) {
      const meta = QUESTION_INDEX.find(q => q.id === c.id);
      if (meta) {
        suggestions.push({
          id: meta.id,
          question: meta.question || "",
          category: meta.category,
          subTheme: meta.subTheme,
          reason: `fallback_ambiguity`
        });
      }
    }
  }

  return suggestions.slice(0, limit);
}

export function buildFallbackSuggestions(
  query: QueryAnalysis,
  candidates: MatchCandidate[],
  routing: CategoryRoutingDecision,
  limit: number = 3
): QuestionSuggestion[] {
  // 1. If global fallback (noisy query / low confidence category), return evergreen questions
  if (routing.isGlobalFallback) {
    return EVERGREEN_QUESTION_IDS.map(id => {
      const meta = QUESTION_INDEX.find(q => q.id === id);
      if (!meta) return null;
      return {
        id: meta.id,
        question: meta.question || "",
        category: meta.category,
        subTheme: meta.subTheme,
        reason: "EVERGREEN_FALLBACK"
      } as QuestionSuggestion;
    }).filter((s): s is QuestionSuggestion => s !== null).slice(0, limit);
  }

  const suggestions: QuestionSuggestion[] = [];

  if (!routing.isGlobalFallback && routing.selectedCategories.length > 0) {
    const cat = routing.selectedCategories[0];
    const catItems = QUESTION_INDEX.filter(q => q.category === cat && (!q.question || q.question.length <= 50));
    catItems.sort((a, b) => (a.question?.length || 0) - (b.question?.length || 0));

    for (const item of catItems) {
      if (suggestions.length >= limit) break;
      if (!suggestions.some(s => s.subTheme === item.subTheme)) {
        suggestions.push({
          id: item.id,
          question: item.question || "",
          category: item.category,
          subTheme: item.subTheme,
          reason: "FALLBACK_ROUTED_CATEGORY"
        });
      }
    }
  }

  if (suggestions.length < limit) {
    const pool = candidates.filter(c => c.score.final > 0.3).slice(0, 15);
    for (const c of pool) {
      if (suggestions.length >= limit) break;
      const meta = QUESTION_INDEX.find(q => q.id === c.id);
      if (!meta) continue;

      const qStr = meta.question || "";
      if (qStr && qStr.length > 60) continue;

      const isDiverse = !suggestions.some(s =>
        s.subTheme === meta.subTheme || (s.question && qStr && jaccardSimilarity(s.question, qStr) > 0.5)
      );
      if (!isDiverse) continue;

      suggestions.push({
        id: meta.id,
        question: qStr,
        category: meta.category,
        subTheme: meta.subTheme,
        reason: "FALLBACK_PARTIAL_TOKEN_MATCH"
      });
    }
  }

  return suggestions.slice(0, limit);
}