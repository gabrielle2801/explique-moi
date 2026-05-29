import type { QuestionItem, Age } from "../data/questions/types";
import { QUESTION_INDEX } from "../data/questions/index";
import * as loader from "../data/questions/loader";

// Engine 2.0 Imports
import { IndexedQuestion, QueryAnalysis, MatchCandidate, DebugReport, MatchResponse, MatchDebugReport, QuestionSuggestion } from "./engine/types";
import { normalizeText } from "./engine/normalize";
export { normalizeText, normalizeText as normalize };
import { processQuery, buildIndexedQuestion } from "./engine/pipeline";
import { rankCandidates, chooseFallback } from "./engine/scoring";
import { explainMatch, explainUxMatch } from "./engine/debug";
import { scoreCategories, decideRouting, filterIndex } from "./engine/categoryRouter";
import { resolveUxMode, rankUserSuggestions, buildFallbackSuggestions, cleanVocalIntro } from "./engine/ux";
import { EVERGREEN_QUESTION_IDS } from "./engine/constants";

// --- Meta Queries Interception ---
const META_KWS = {
  SAFETY: ["sûr", "sécurisé", "securise", "données", "dangereux", "prive", "privé", "parent", "confiance", "securite", "sécurité"],
  PRICING: ["prix", "gratuit", "payant", "premium", "acheter", "abonnement", "coûte", "coute", "argent", "cher"],
  IDENTITY: ["qui es-tu", "qui t'a fait", "contact", "aide", "expliquemoi", "créateur", "createur", "equipe", "équipe"],
  UNSUPPORTED: ["minecraft", "youtube", "tiktok", "match", "foot", "jeu vidéo", "jeux vidéo", "jeu video", "jeux video", "politique", "gouvernement", "télécommandée", "telecommandee", "ps5", "ordinateur de jeu", "qui a gagné", "gagné le match"]
};

function getMetaResponse(query: string): MatchResponse | null {
  const normalized = normalizeText(query);
  const tokens = normalized.split(/\s+/).filter(Boolean);
  // Improve findKw to support multi-word exact matches (e.g., "jeu vidéo")
  const findKw = (kws: string[]) => kws.some(kw => kw.includes(" ") ? normalized.includes(kw) : tokens.includes(kw));

  let metaType: 'SAFETY' | 'PRICING' | 'IDENTITY' | 'UNSUPPORTED' | null = null;
  if (findKw(META_KWS.SAFETY)) metaType = 'SAFETY';
  else if (findKw(META_KWS.PRICING)) metaType = 'PRICING';
  else if (findKw(META_KWS.IDENTITY)) metaType = 'IDENTITY';
  else if (findKw(META_KWS.UNSUPPORTED)) metaType = 'UNSUPPORTED';

  if (!metaType) return null;

  if (metaType === 'UNSUPPORTED') {
    return {
      type: "FALLBACK",
      suggestions: [],
      topCandidates: [],
      debug: {
          mode: "FALLBACK",
          reason: "UNSUPPORTED_META_QUERY",
          topScores: [],
          suggestionIds: [],
          routingCategory: "meta",
          query: { rawText: query } as any,
          candidates: [],
          fallback: { triggered: true, reason: "UNSUPPORTED" }
      } as any
    };
  }

  const responses: Record<string, string> = {
    SAFETY: "Explique-moi est un espace sécurisé pour les enfants. Nous ne collectons pas de données personnelles et l'expérience est sans publicité.",
    PRICING: "L'application permet de poser une question gratuite par jour. Le mode Premium offre un accès illimité à toutes les réponses.",
    IDENTITY: "Je suis ton assistant pédagogique Explique-moi, créé pour répondre à toutes tes curiosités de manière simple et ludique !"
  };

  const virtualMatch: QuestionItem = {
    id: `meta_${metaType.toLowerCase()}`,
    question: query,
    category: "emotions_societe",
    subTheme: "Vie numérique",
    keywords: [],
    answers: {
      "age_5": responses[metaType],
      "age_6": responses[metaType],
      "age_7": responses[metaType],
      "age_8": responses[metaType]
    },
    activity: {
      title: "Le savais-tu ?",
      description: "Tu peux poser des questions sur presque tout : les animaux, l'espace, ou même comment fonctionne ton corps !"
    }
  };

  return {
    type: "DIRECT_ANSWER",
    match: virtualMatch,
    suggestions: [],
    topCandidates: [],
    debug: {
        mode: "DIRECT_ANSWER",
        reason: "META_QUERY_INTERCEPTION",
        topScores: [100],
        suggestionIds: [],
        routingCategory: "meta",
        query: { rawText: query } as any,
        candidates: [],
        fallback: { triggered: false, reason: null }
    } as any
  };
}

// --- Global State ---
let INDEXED_QUESTIONS: IndexedQuestion[] | null = null;
let KEYWORD_WEIGHTS: Record<string, number> = {};
let EXACT_MATCH_INDEX: Map<string, typeof QUESTION_INDEX[0]> | null = null;
const TOTAL_DOCS = QUESTION_INDEX.length;

function ensureIndex() {
  if (INDEXED_QUESTIONS && EXACT_MATCH_INDEX) return;

  if (process.env.NODE_ENV === "development") {
    console.log(`[Engine 2.0] indexing ${TOTAL_DOCS} items...`);
  }

  const keywordCounts: Record<string, number> = {};
  EXACT_MATCH_INDEX = new Map();
  
  // 1. First pass: building IndexedQuestion objects and exact map
  INDEXED_QUESTIONS = QUESTION_INDEX.map((q) => {
    const indexed = buildIndexedQuestion(q);
    
    if (indexed.normalizedQuestion) {
      EXACT_MATCH_INDEX!.set(indexed.normalizedQuestion, q);
    }
    
    // Count tokens for IDF
    indexed.tokens.forEach(t => {
      keywordCounts[t] = (keywordCounts[t] || 0) + 1;
    });
    indexed.phrases.forEach(p => {
      keywordCounts[p] = (keywordCounts[p] || 0) + 1;
    });

    return indexed;
  });

  // 2. Second pass: Calculate Global IDF weights
  Object.keys(keywordCounts).forEach((token) => {
    KEYWORD_WEIGHTS[token] = Math.log(TOTAL_DOCS / (keywordCounts[token] + 1));
  });

  if (process.env.NODE_ENV === "development") {
    console.log(`[Engine 2.0] Index ready. Unique tokens: ${Object.keys(KEYWORD_WEIGHTS).length}`);
  }
}

/** Generic timeout helper */
async function withTimeout<T>(p: Promise<T>, ms = 2500, label = "timeout"): Promise<T> {
  let timer: NodeJS.Timeout;
  const timeoutPromise = new Promise<T>((_, reject) => {
    timer = setTimeout(() => reject(new Error(label)), ms);
  });
  return Promise.race([p, timeoutPromise]).finally(() => clearTimeout(timer));
}

async function safeLoadById(id: string): Promise<QuestionItem | null> {
  try {
    return await withTimeout(
      loader.loadQuestionById(id),
      2500,
      `loadQuestionById timeout (${id})`
    );
  } catch (e) {
    if (process.env.NODE_ENV === "development") {
      console.error("[Questions] loadQuestionById failed:", id, e);
    }
    return null;
  }
}

export interface SearchResult {
  match: QuestionItem | null;
  suggestions: QuestionItem[];
  debug?: DebugReport;
}

export async function findBestMatch(query: string, includeDebug: boolean = false): Promise<SearchResult> {
  ensureIndex();

  if (!query || !query.trim()) {
    return { match: null, suggestions: await suggestQuestions(3) };
  }

  const normalizedQuery = normalizeText(query);

  // 1. EXACT MATCH FAST PATH
  if (EXACT_MATCH_INDEX && EXACT_MATCH_INDEX.has(normalizedQuery)) {
    const exactMeta = EXACT_MATCH_INDEX.get(normalizedQuery)!;
    const exactItem = await safeLoadById(exactMeta.id);
    if (exactItem) {
      return {
        match: exactItem,
        suggestions: await suggestQuestions(3)
      };
    }
  }

  // 2. FUZZY MATCH PIPELINE
  const queryAnalysis = processQuery(query, KEYWORD_WEIGHTS);

  // 2.1 CATEGORY ROUTING (Engine 2.4)
  const categoryScores = scoreCategories(queryAnalysis, INDEXED_QUESTIONS!);
  const routingDecision = decideRouting(categoryScores);
  const filteredPool = filterIndex(INDEXED_QUESTIONS!, routingDecision);

  // 2.2 RANKING ON FILTERED POOL
  const candidates = rankCandidates(queryAnalysis, filteredPool);
  const fallback = chooseFallback(candidates, queryAnalysis);

  const debug = includeDebug ? explainMatch(queryAnalysis, candidates, fallback, routingDecision) : undefined;

  if (!fallback.triggered && candidates.length > 0) {
    const bestCandidate = candidates[0];
    const bestItem = await safeLoadById(bestCandidate.id);

    // Suggestions: next best candidates
    const suggestionIds = candidates
        .slice(1, 4)
        .map(c => c.id);
    
    const suggestionItems = await Promise.all(suggestionIds.map(id => safeLoadById(id)));
    const suggestions = suggestionItems.filter((s): s is QuestionItem => s !== null);

    if (!bestItem) {
      return { match: null, suggestions: suggestions.length ? suggestions : await suggestQuestions(3), debug };
    }

    return { match: bestItem, suggestions, debug };
  }

  // Not confident or Fallback: return suggestions only
  const topSuggestionIds = candidates.slice(0, 3).map(c => c.id);
  const suggestionItems = await Promise.all(topSuggestionIds.map(id => safeLoadById(id)));
  const suggestions = suggestionItems.filter((s): s is QuestionItem => s !== null);

  return { match: null, suggestions: suggestions.length ? suggestions : await suggestQuestions(3), debug };
}

export { getAnswer } from "./shared/answers";

export async function suggestQuestions(limit: number = 5): Promise<QuestionItem[]> {
  const shuffled = [...QUESTION_INDEX].sort(() => 0.5 - Math.random()).slice(0, limit);
  const items = await Promise.all(shuffled.map((meta) => safeLoadById(meta.id)));
  return items.filter((i): i is QuestionItem => i !== null);
}

// ----------------------------------------------------------------------------
// NEW API: findBestMatchUx
// ----------------------------------------------------------------------------

/**
 * Hydrate suggestions with full question text from data files
 */
async function hydrateSuggestions(suggestions: QuestionSuggestion[]): Promise<QuestionSuggestion[]> {
  return Promise.all(
    suggestions.map(async (s) => {
      // Small optimization: only load if text is missing
      if (s.question) return s;
      const full = await safeLoadById(s.id);
      return {
        ...s,
        question: full?.question || s.question || ""
      };
    })
  );
}

export async function findBestMatchUx(query: string, includeDebug: boolean = false): Promise<MatchResponse> {
  ensureIndex();

  if (!query || !query.trim()) {
    const qs = EVERGREEN_QUESTION_IDS.map(id => {
      const meta = QUESTION_INDEX.find(q => q.id === id);
      return {
        id,
        question: meta?.question || "",
        category: meta?.category || ("" as any),
        subTheme: meta?.subTheme || "",
        reason: "evergreen_fallback"
      };
    });
    
    return {
      type: "FALLBACK",
      suggestions: await hydrateSuggestions(qs),
      topCandidates: [],
      debug: includeDebug ? {
        query: processQuery(query, KEYWORD_WEIGHTS),
        candidates: [],
        fallback: { triggered: true, reason: "EMPTY_QUERY" },
        mode: "FALLBACK",
        topScores: [],
        reason: "FALLBACK_NO_VALID_CANDIDATE",
        suggestionIds: EVERGREEN_QUESTION_IDS,
        routingCategory: null
      } : undefined
    };
  }

  // 0. CLEAN VOCAL NOISE (Patch 3) - Applying cleaning in UX layer
  const cleanQ = cleanVocalIntro(query);

  // 0.5 META QUERY INTERCEPTION
  const metaRes = getMetaResponse(cleanQ);
  if (metaRes) return metaRes;

  const normalizedQuery = normalizeText(cleanQ);

  // 1. EXACT MATCH FAST PATH
  if (EXACT_MATCH_INDEX && EXACT_MATCH_INDEX.has(normalizedQuery)) {
    const exactMeta = EXACT_MATCH_INDEX.get(normalizedQuery)!;
    const exactItem = await safeLoadById(exactMeta.id);
    if (exactItem) {
      const suggestions = await suggestQuestions(3);
      return {
        type: "DIRECT_ANSWER",
        match: exactItem,
        suggestions: await hydrateSuggestions(suggestions.map(s => ({
            id: s.id, question: s.question, category: s.category, subTheme: s.subTheme, reason: "exact_match_extension"
        }))),
        topCandidates: [],
        debug: includeDebug ? {
          query: processQuery(cleanQ, KEYWORD_WEIGHTS),
          candidates: [{ id: exactMeta.id, question: exactMeta.question || "", score: { final: 100, baseScore: 100, exactScore: 100, aliasScore: 0, bonuses: [], penalties: [] } }],
          fallback: { triggered: false, reason: null },
          mode: "DIRECT_ANSWER",
          topScores: [100],
          reason: "DIRECT_HIGH_CONFIDENCE",
          suggestionIds: [],
          routingCategory: exactMeta.category
        } : undefined
      };
    }
  }

  // 2. FUZZY MATCH PIPELINE
  const queryAnalysis = processQuery(cleanQ, KEYWORD_WEIGHTS);
  const categoryScores = scoreCategories(queryAnalysis, INDEXED_QUESTIONS!);
  const routingDecision = decideRouting(categoryScores);
  const filteredPool = filterIndex(INDEXED_QUESTIONS!, routingDecision);
  const candidates = rankCandidates(queryAnalysis, filteredPool);
  const fallback = chooseFallback(candidates, queryAnalysis);

  const baseDebug = explainMatch(queryAnalysis, candidates, fallback, routingDecision);
  const ux = resolveUxMode(queryAnalysis, candidates, fallback.triggered, fallback.reason);
  const topScores = candidates.slice(0, 3).map(c => c.score.final);
  const routedCat = routingDecision.selectedCategories[0] || null;

  if (ux.mode === "DIRECT_ANSWER") {
    const bestItem = await safeLoadById(candidates[0].id);
    if (bestItem) {
      const suggestions = rankUserSuggestions(queryAnalysis, candidates.slice(1), routingDecision, 3);
      return {
        type: "DIRECT_ANSWER",
        match: bestItem,
        suggestions: await hydrateSuggestions(suggestions),
        topCandidates: candidates.slice(0, 5),
        debug: includeDebug ? explainUxMatch(baseDebug, ux.mode, ux.reason, suggestions.map(s => s.id), topScores, routedCat) : undefined
      };
    }
    // Failover
    ux.mode = "FALLBACK";
    ux.reason = "FALLBACK_NO_VALID_CANDIDATE";
  }

  if (ux.mode === "AMBIGUITY") {
    const suggestions = rankUserSuggestions(queryAnalysis, candidates, routingDecision, 3);
    if (suggestions.length > 0) {
      return {
        type: "AMBIGUITY",
        suggestions: await hydrateSuggestions(suggestions),
        topCandidates: candidates.slice(0, 5),
        debug: includeDebug ? explainUxMatch(baseDebug, ux.mode, ux.reason, suggestions.map(s => s.id), topScores, routedCat) : undefined
      };
    }
    // Failover
    ux.mode = "FALLBACK";
    ux.reason = "FALLBACK_NO_VALID_CANDIDATE";
  }

  // FALLBACK
  let suggestions = buildFallbackSuggestions(queryAnalysis, candidates, routingDecision, 3);
  let finalReason = ux.reason;

  if (suggestions.length === 0) {
    const defaultSugg = await suggestQuestions(3);
    suggestions = defaultSugg.map(s => ({
       id: s.id, question: s.question, category: s.category, subTheme: s.subTheme, reason: "FALLBACK_GLOBAL_LAST_RESORT"
    }));
    finalReason = "FALLBACK_GLOBAL_LAST_RESORT";
  } else if (suggestions[0].reason) {
    finalReason = suggestions[0].reason;
  }
  
  return {
    type: "FALLBACK",
    suggestions: await hydrateSuggestions(suggestions),
    topCandidates: candidates.slice(0, 5),
    debug: includeDebug ? explainUxMatch(baseDebug, ux.mode, finalReason, suggestions.map(s => s.id), topScores, routedCat) : undefined
  };
}

