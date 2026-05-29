import { QueryAnalysis, IndexedQuestion, ScoreComponent, MatchCandidate } from './types';
import { SCORING_CONFIG, INTENT_COMPATIBILITY, MULTI_WORD_EXPRESSIONS } from './constants';
import { CONCEPT_ALIASES } from './aliases';

// Replacement for lexical overlap: we use token overlap ratio if needed, but here we focus on weighted tokens.

export function computeCandidateScore(query: QueryAnalysis, candidate: IndexedQuestion): ScoreComponent {
  let exactScore = 0;
  let aliasScore = 0;
  const bonuses: { name: string; value: number }[] = [];
  const penalties: { name: string; value: number }[] = [];

  const tokensMatched: string[] = [];
  const mweMapping = Object.entries(MULTI_WORD_EXPRESSIONS) as [string, string][];

  for (const token of query.finalTokens) {
    if (candidate.tokenSet.has(token)) {
      let weight = query.tokenWeights[token] || 1.0;

      if (query.weakTokens.includes(token)) {
        const malusFactor = SCORING_CONFIG.WEAK_WORD_MALUS;
        const penalty = weight * (1 - malusFactor);
        weight *= malusFactor;
        penalties.push({ name: `Weak word: ${token}`, value: -penalty });
      }

      let isSubTokenOfMWE = false;
      let candidateHasParentMWE = false;

      for (const phrase of query.detectedPhrases) {
        const matchingRawPhrases = mweMapping.filter(([raw, mapped]) => mapped === phrase);

        for (const [raw] of matchingRawPhrases) {
          const subTokens = raw.split(" ");
          if (subTokens.includes(token)) {
            isSubTokenOfMWE = true;
            if (candidate.phraseSet.has(phrase)) {
              candidateHasParentMWE = true;
            }
          }
        }
      }

      if (isSubTokenOfMWE && !candidateHasParentMWE) {
        const penaltyAmount = weight * 0.9;
        weight -= penaltyAmount;
        penalties.push({ name: `Isolated sub-token penalty: ${token}`, value: -penaltyAmount });
      }

      exactScore += weight;
      tokensMatched.push(token);
    }
  }

  for (const token of query.conceptTokens) {
    if (candidate.tokenSet.has(token) && !tokensMatched.includes(token)) {
      const weight = (query.tokenWeights[token] || 1.0) * SCORING_CONFIG.CONCEPT_WEIGHT;
      exactScore += weight;
      tokensMatched.push(token);
      bonuses.push({ name: `Concept match: ${token}`, value: weight });
    }
  }

  for (const token of query.expandedTokens) {
    if (candidate.tokenSet.has(token) && !tokensMatched.includes(token)) {
      const weight = (query.tokenWeights[token] || 1.0) * 0.5;
      aliasScore += weight;
      tokensMatched.push(token);
      bonuses.push({ name: `Alias match: ${token}`, value: weight });
    }
  }

  const totalScore = exactScore + aliasScore;
  const aliasRatio = totalScore > 0 ? aliasScore / totalScore : 0;
  let baseScore = totalScore;

  if (exactScore === 0 && aliasScore > 0) {
    // Patch 5: Soften penalty if alias provides the sole bridge
    const penaltyAmount = baseScore * 0.4; 
    baseScore *= 0.6;
    penalties.push({ name: "No exact match", value: -penaltyAmount });
  }

  if (aliasRatio > 0.6) {
    const penaltyAmount = baseScore * 0.3;
    baseScore *= 0.7;
    penalties.push({ name: "Alias dominant", value: -penaltyAmount });
  }

  if (exactScore > 0) {
    const boostAmount = baseScore * 0.15;
    baseScore *= 1.15;
    bonuses.push({ name: "Exact match boost", value: boostAmount });
  }

  for (const phrase of query.detectedPhrases) {
    if (candidate.phraseSet.has(phrase)) {
      const bonus = SCORING_CONFIG.PHRASE_BONUS * 3;
      baseScore += bonus;
      bonuses.push({ name: `Strong MWE match: ${phrase}`, value: bonus });
    }
  }

  let anchorHit = false;

  if (query.anchorToken) {
    const isPhraseAnchor = query.detectedPhrases.includes(query.anchorToken);
    let hasHit = isPhraseAnchor
      ? candidate.phraseSet.has(query.anchorToken)
      : candidate.tokenSet.has(query.anchorToken);

    let isSoftAnchorHit = false;
    if (!hasHit && !isPhraseAnchor && CONCEPT_ALIASES[query.anchorToken]) {
       const aliases = CONCEPT_ALIASES[query.anchorToken];
       if (aliases.some(a => candidate.tokenSet.has(a))) {
         hasHit = true;
         isSoftAnchorHit = true;
       }
    }

    anchorHit = hasHit;

    if (hasHit) {
      // Patch 5: Less bonus for a soft alias anchor hit
      const bonusRatio = isSoftAnchorHit ? (SCORING_CONFIG.ANCHOR_BONUS_RATIO * 0.5) : SCORING_CONFIG.ANCHOR_BONUS_RATIO;
      const anchorBonus = baseScore * bonusRatio;
      baseScore += anchorBonus;
      bonuses.push({ name: `Anchor hit${isSoftAnchorHit ? ' (Alias)' : ''}: ${query.anchorToken}`, value: anchorBonus });

      if (!isPhraseAnchor && query.finalTokens.length <= 4) {
        const simpleQueryBonus = 2.5;
        baseScore += simpleQueryBonus;
        bonuses.push({ name: `Simple query anchor boost: ${query.anchorToken}`, value: simpleQueryBonus });
      }
    } else {
      const anchorPenalty = baseScore * SCORING_CONFIG.ANCHOR_PENALTY_RATIO;
      baseScore -= anchorPenalty;
      penalties.push({ name: `Anchor miss: ${query.anchorToken}`, value: -anchorPenalty });

      if (exactScore === 0) {
        const absurdPenalty = baseScore * 0.7;
        baseScore *= 0.3;
        penalties.push({ name: `Missing anchor with no exact match: ${query.anchorToken}`, value: -absurdPenalty });
      }
    }
  }

  let coocCount = 0;
  for (let i = 0; i < query.finalTokens.length - 1; i++) {
    const t1 = query.finalTokens[i];
    const t2 = query.finalTokens[i + 1];
    if (candidate.tokenSet.has(t1) && candidate.tokenSet.has(t2)) {
      const idx1 = candidate.tokens.indexOf(t1);
      if (idx1 !== -1 && candidate.tokens[idx1 + 1] === t2) {
        coocCount++;
      }
    }
  }

  if (coocCount > 0) {
    const coocBonus = coocCount * SCORING_CONFIG.COOCCURRENCE_BONUS;
    baseScore += coocBonus;
    bonuses.push({ name: `Co-occurrence (${coocCount})`, value: coocBonus });
  }

  if (query.queryIntent !== 'UNKNOWN' && candidate.queryIntent !== 'UNKNOWN') {
    if (query.queryIntent === candidate.queryIntent) {
      const bonus = 0.3;
      baseScore += bonus;
      bonuses.push({ name: `Intent match: ${query.queryIntent}`, value: bonus });
    } else {
      const compatibility = INTENT_COMPATIBILITY[query.queryIntent]?.[candidate.queryIntent] || 0;
      if (compatibility > 0) {
        const penalty = compatibility * 0.4;
        baseScore -= penalty;
        penalties.push({
          name: `Intent mismatch (${query.queryIntent} vs ${candidate.queryIntent})`,
          value: -penalty
        });
      }
    }
  }

  if (query.queryIntent === 'WHAT' && candidate.queryIntent === 'WHAT') {
    const whatBonus = 1.0;
    baseScore += whatBonus;
    bonuses.push({ name: "Definition intent bonus", value: whatBonus });
  }

  if (query.queryIntent === 'HOW' && candidate.queryIntent === 'HOW') {
    const howBonus = 0.8;
    baseScore += howBonus;
    bonuses.push({ name: "How intent bonus", value: howBonus });
  }

  if (query.strongTokens.length > 0) {
    const matchedStrongCount = query.strongTokens.filter(t => candidate.tokenSet.has(t)).length;
    const coverage = matchedStrongCount / query.strongTokens.length;

    if (coverage >= 1.0) {
      // Patch 6.1: Si la requête contient plus de mots que les strong tokens (ex: "mecanisme du soleil"),
      // on réduit le bonus de perfect coverage pour éviter un score artificiellement haut.
      const isMultiWordSubtleCase = query.strongTokens.length === 1 && query.finalTokens.length > 1;
      const bonus = isMultiWordSubtleCase ? 5.0 : 15.0; 
      
      baseScore += bonus;
      bonuses.push({ name: "Perfect coverage (Strong tokens)", value: bonus });
    } else if (coverage >= 0.75) {
      const bonus = 4.0 * coverage;
      baseScore += bonus;
      bonuses.push({ name: `High coverage: ${Math.round(coverage * 100)}%`, value: bonus });
    }

    if (matchedStrongCount >= 2) {
      const multiplier = 1.4; // Force conceptual alignment to win over conciseness
      const boost = baseScore * (multiplier - 1);
      baseScore *= multiplier;
      bonuses.push({ name: "Multi-concept alignment multiplier", value: boost });
    }
  }

  const strongTokensMatched = query.strongTokens.filter(t => candidate.tokenSet.has(t));
  const subThemeTopicMatch = query.strongTokens.some(t => candidate.subTheme.includes(t)) || 
                             query.conceptTokens.some(t => candidate.subTheme.includes(t));

  if (query.strongTokens.length > 0 && (strongTokensMatched.length > 0 || subThemeTopicMatch)) {
    // 1. Subtheme Topic Affinity
    if (subThemeTopicMatch) {
      const topicBonus = 8.0;
      baseScore += topicBonus;
      bonuses.push({ name: "Sub-theme topic alignment", value: topicBonus });
    }

    // 2. Candidate Purity & Keyword Density
    const extraTokens = candidate.strongTokens.filter(t => !query.finalTokens.includes(t) && !query.conceptTokens.includes(t));
    
    if (extraTokens.length === 0) {
      const pureBonus = 12.0; // Higher weight for canonical center
      baseScore += pureBonus;
      bonuses.push({ name: "Pure categorical match", value: pureBonus });
    } else {
      const noisePenalty = extraTokens.length * 0.8; 
      baseScore -= noisePenalty;
      penalties.push({ name: `Satellite noise (${extraTokens.length} extra tokens)`, value: -noisePenalty });
    }

    // 3. Focal Cluster Priority (Only if topic relevant)
    if (query.strongTokens.length <= 2) {
      const idParts = candidate.id.split('_');
      const idNum = parseInt(idParts[idParts.length - 1]);
      if (!isNaN(idNum) && idNum % 10 < 3) {
         const clusterBonus = 4.0;
         baseScore += clusterBonus;
         bonuses.push({ name: "Canonical block priority", value: clusterBonus });
      }
    }

    // 4. Intent Sync (Matching WHY with WHY phenomenon)
    if (query.queryIntent === candidate.queryIntent && subThemeTopicMatch) {
      const syncBonus = 5.0;
      baseScore += syncBonus;
      bonuses.push({ name: "Intent topic sync", value: syncBonus });
    }
  }

  // 5. Global Metadata (Always apply for basic sanity)
  if (candidate.lengthNorm <= 4 && subThemeTopicMatch) {
      const centralBonus = 5.0; // Boosted from 2.0
      baseScore += centralBonus;
      bonuses.push({ name: "Central concise item", value: centralBonus });
  }

  if (
    query.anchorToken &&
    anchorHit &&
    query.finalTokens.length <= 4 &&
    candidate.lengthNorm <= 6
  ) {
    const canonicalBonus = 1.2;
    baseScore += canonicalBonus;
    bonuses.push({ name: "Canonical short question bonus", value: canonicalBonus });
  }

  if (
    query.anchorToken &&
    anchorHit &&
    query.finalTokens.length <= 4 &&
    candidate.lengthNorm >= 12
  ) {
    const longQuestionPenalty = 1.0;
    baseScore -= longQuestionPenalty;
    penalties.push({ name: "Long satellite question penalty", value: -longQuestionPenalty });
  }

  // 6. Lexical Overlap Bonus (NEW)
  // Since we now have the full normalized question in the index, 
  // we can reward candidates that are lexically similar to the user query beyond just token hits.
  if (candidate.normalizedQuestion) {
    const queryNorm = query.normalizedText;
    const candNorm = candidate.normalizedQuestion;
    
    if (queryNorm === candNorm) {
       const bonus = 15.0; // High bonus for exact question text match
       baseScore += bonus;
       bonuses.push({ name: "Exact question text match", value: bonus });
    } else if (candNorm.includes(queryNorm) || queryNorm.includes(candNorm)) {
       const bonus = 4.0;
       baseScore += bonus;
       bonuses.push({ name: "Partial question text overlap", value: bonus });
    }
  }

  const conciseness = 1.0 / (candidate.lengthNorm + 1);
  baseScore += conciseness * 2.0;
  bonuses.push({ name: "Conciseness", value: conciseness * 2.0 });

  const dilution = Math.max(1, candidate.lengthNorm / SCORING_CONFIG.DILUTION_FACTOR);
  const finalScore = baseScore / dilution;

  return { baseScore, exactScore, aliasScore, bonuses, penalties, final: finalScore };
}

export function rankCandidates(query: QueryAnalysis, index: IndexedQuestion[]): MatchCandidate[] {
  return index
    .map(candidate => {
      const score = computeCandidateScore(query, candidate);
      const tokensMatched = query.finalTokens.filter(t => candidate.tokenSet.has(t));
      const phrasesMatched = query.detectedPhrases.filter(p => candidate.phraseSet.has(p));

      return {
        id: candidate.id,
        score,
        tokensMatched,
        phrasesMatched
      };
    })
    .sort((a, b) => b.score.final - a.score.final);
}

export function chooseFallback(
  candidates: MatchCandidate[],
  query: QueryAnalysis
): { triggered: boolean; reason: string | null } {
  if (candidates.length === 0) return { triggered: true, reason: "NO_CANDIDATE" };

  const top1 = candidates[0];
  if (top1.score.final < SCORING_CONFIG.MIN_CONFIDENCE_THRESHOLD) {
    return { triggered: true, reason: "LOW_CONFIDENCE" };
  }

  if (candidates.length > 1) {
    const top2 = candidates[1];
    const diff = top1.score.final - top2.score.final;
    const relDiff = diff / top1.score.final;

    if (relDiff < 0.03 && diff < SCORING_CONFIG.MIN_SEPARATION_THRESHOLD) {
      return { triggered: true, reason: "AMBIGUITY" };
    }
  }

  if (query.anchorToken) {
    const isPhrase = query.detectedPhrases.includes(query.anchorToken);
    const hasAnchor = isPhrase
      ? top1.phrasesMatched.includes(query.anchorToken)
      : top1.tokensMatched.includes(query.anchorToken);

    if (!hasAnchor && top1.score.final < 3.5) {
      return { triggered: true, reason: "MISSING_ANCHOR" };
    }
  }

  return { triggered: false, reason: null };
}