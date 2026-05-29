import { QueryAnalysis, MatchCandidate, DebugReport, CategoryRoutingDecision, MatchDebugReport, UXMode, UXReason } from './types';
import { QUESTION_INDEX } from '../../data/questions/index';

export function explainMatch(
  query: QueryAnalysis, 
  candidates: MatchCandidate[], 
  fallback: { triggered: boolean, reason: string | null },
  routing?: CategoryRoutingDecision
): DebugReport {
  const topCandidates = candidates.slice(0, 5).map(c => {
    const meta = QUESTION_INDEX.find(q => q.id === c.id);
    return {
      id: c.id,
      question: meta?.question || "Unknown",
      score: c.score
    };
  });

  return {
    query,
    routing,
    candidates: topCandidates,
    fallback
  };
}

export function explainUxMatch(
  baseDebug: DebugReport,
  mode: UXMode,
  reason: UXReason | string,
  suggestionIds: string[],
  topScores: number[],
  routingCategory: string | null
): MatchDebugReport {
  return {
    ...baseDebug,
    mode,
    reason,
    suggestionIds,
    topScores,
    routingCategory
  };
}
