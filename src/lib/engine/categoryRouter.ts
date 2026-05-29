import { QueryAnalysis, IndexedQuestion, CategoryScore, CategoryRoutingDecision } from './types';
import { SCORING_CONFIG } from './constants';

/**
 * Score each category based on the query tokens.
 */
export function scoreCategories(query: QueryAnalysis, index: IndexedQuestion[]): CategoryScore[] {
  const categoryLexicons: Record<string, Map<string, number>> = {};

  // 1. Build temporary category lexicons (weighted by frequency in questions)
  // Optimization: In a real production app, this would be pre-calculated and cached.
  for (const q of index) {
    if (!categoryLexicons[q.category]) {
      categoryLexicons[q.category] = new Map();
    }
    const lex = categoryLexicons[q.category];
    q.tokens.forEach(t => {
      lex.set(t, (lex.get(t) || 0) + 1);
    });
    q.phrases.forEach(p => {
      lex.set(p, (lex.get(p) || 0) + 1);
    });
  }

  const scores: CategoryScore[] = [];

  for (const [category, lexicon] of Object.entries(categoryLexicons)) {
    let score = 0;
    const matchedTokens: string[] = [];
    if (process.env.NODE_ENV === "development") {
      console.log(`[Router] Scoring category ${category}, tokens: ${query.finalTokens.join(',')}`);
    }

    for (const token of query.finalTokens) {
      if (lexicon.has(token)) {
        // Scoring: Weight of token in query * frequency/density in category
        const weight = query.tokenWeights[token] || 1.0;
        const frequency = lexicon.get(token) || 1;
        
        // Logarithmic frequency to avoid dominance by huge categories
        score += weight * Math.log1p(frequency);
        matchedTokens.push(token);
      }
    }

    // Anchor & Phrase matching gives a significant boost to category relevance
    for (const phrase of query.detectedPhrases) {
      if (lexicon.has(phrase)) {
        score += 5.0; 
        matchedTokens.push(phrase);
      }
    }

    if (query.anchorToken && lexicon.has(query.anchorToken)) {
      score += 3.0;
    }

    if (score > 0) {
      scores.push({ category, score, matchedTokens });
    }
  }

  return scores.sort((a, b) => b.score - a.score);
}

/**
 * Decide which pool of questions to use based on category scores.
 */
export function decideRouting(scores: CategoryScore[]): CategoryRoutingDecision {
  if (scores.length === 0) {
    return {
      selectedCategories: [],
      selectedSubThemes: [],
      isGlobalFallback: true,
      explanation: "No categories matched tokens. Falling back to global search.",
      scores: []
    };
  }

  const top1 = scores[0];
  const selectedCategories: string[] = [top1.category];
  let explanation = `Top category "${top1.category}" selected (score: ${top1.score.toFixed(2)}).`;

  // Soft Routing: If Top 2 is close to Top 1, include it.
  if (scores.length > 1) {
    const top2 = scores[1];
    const ratio = top2.score / top1.score;
    
    if (ratio > 0.7) { // Very close categories
      selectedCategories.push(top2.category);
      explanation = `Ambiguous categories: "${top1.category}" and "${top2.category}" selected.`;
    }
  }

  // Safety: if Top 1 score is extremely low compared to query complexity, fallback to global
  if (top1.score < 2.0) {
    return {
      selectedCategories: [],
      selectedSubThemes: [],
      isGlobalFallback: true,
      explanation: "Low category confidence. Using global pool for safety.",
      scores
    };
  }

  return {
    selectedCategories,
    selectedSubThemes: [],
    isGlobalFallback: false,
    explanation,
    scores
  };
}

/**
 * Filter the index based on the routing decision.
 */
export function filterIndex(index: IndexedQuestion[], decision: CategoryRoutingDecision): IndexedQuestion[] {
  if (decision.isGlobalFallback) {
    return index;
  }
  return index.filter(q => decision.selectedCategories.includes(q.category));
}
