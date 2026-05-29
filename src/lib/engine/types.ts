import type { QuestionItem } from '../../data/questions/types';

export type Intent = 'WHY' | 'HOW' | 'WHAT' | 'WHERE' | 'WHO' | 'HOW_MANY' | 'YES_NO' | 'UNKNOWN';

export interface IndexedQuestion {
  id: string;
  question: string;
  category: string;
  subTheme: string;
  normalizedQuestion: string;
  tokens: string[];            
  tokenSet: Set<string>;       
  phrases: string[];           
  phraseSet: Set<string>;
  weakTokens: string[];        
  strongTokens: string[];      
  queryIntent: Intent;         
  tokenFrequency: Record<string, number>;
  lengthNorm: number;          
}

export interface QueryAnalysis {
  rawText: string;
  normalizedText: string;
  rawTokens: string[];         
  filteredTokens: string[];    
  morphologyTokens: string[];  
  finalTokens: string[];       
  detectedPhrases: string[];   
  anchorToken: string | null;  
  queryIntent: Intent;         
  tokenWeights: Record<string, number>; 
  weakTokens: string[];
  strongTokens: string[];
  conceptTokens: string[];
  expandedTokens: string[];
}

export interface CategoryScore {
  category: string;
  score: number;
  matchedTokens: string[];
}

export interface SubThemeScore {
  subTheme: string;
  category: string;
  score: number;
}

export interface CategoryRoutingDecision {
  selectedCategories: string[];
  selectedSubThemes: string[];
  isGlobalFallback: boolean;
  explanation: string;
  scores: CategoryScore[];
}

export interface ScoreComponent {
  baseScore: number;
  exactScore: number;
  aliasScore: number;
  bonuses: { name: string; value: number }[];
  penalties: { name: string; value: number }[];
  final: number;
}

export interface MatchCandidate {
  id: string;
  score: ScoreComponent;
  tokensMatched: string[];
  phrasesMatched: string[];
}

export interface DebugReport {
  query: QueryAnalysis;
  routing?: CategoryRoutingDecision;
  candidates: {
    id: string;
    question: string;
    score: ScoreComponent;
  }[];
  fallback: {
    triggered: boolean;
    reason: string | null;
  };
}

export type UXMode = "DIRECT_ANSWER" | "AMBIGUITY" | "FALLBACK";

export type UXReason = 
  | "DIRECT_HIGH_CONFIDENCE"
  | "DIRECT_CHILD_QUERY"
  | "DIRECT_TOP1_DOMINANT"
  | "DIRECT_SHORT_QUERY_TOP1_DOMINANT"
  | "AMBIGUITY_LOW_SEPARATION"
  | "AMBIGUITY_SCORE_CLUSTER"
  | "AMBIGUITY_LOW_RELATIVE_SEPARATION"
  | "AMBIGUITY_LOW_RELATIVE_SEPARATION_STRICT"
  | "AMBIGUITY_NO_EXACT_MATCH"
  | "AMBIGUITY_MISMATCH_CENTRAL_CONCEPT"
  | "FALLBACK_LOW_CONFIDENCE"
  | "FALLBACK_NO_VALID_CANDIDATE"
  | "FALLBACK_ROUTED_CATEGORY"
  | "FALLBACK_PARTIAL_TOKEN_MATCH"
  | "FALLBACK_GLOBAL_LAST_RESORT";

export interface QuestionSuggestion {
  id: string;
  question: string;
  category: string;
  subTheme: string;
  reason?: string;
}

export interface MatchDebugReport extends DebugReport {
  mode: UXMode;
  topScores: number[];
  reason: UXReason | string;
  suggestionIds: string[];
  routingCategory: string | null;
}

export interface QuotaStatus {
  isLimited: boolean;
  remaining?: number;
  reason?: "daily_limit_reached" | "temporary_unavailable" | "ok";
}

export type MatchResponse = 
    | {
        type: "DIRECT_ANSWER";
        match: QuestionItem;
        suggestions?: QuestionSuggestion[];
        topCandidates: MatchCandidate[];
        debug?: MatchDebugReport;
        quota?: QuotaStatus;
      }
  | {
      type: "AMBIGUITY";
      suggestions: QuestionSuggestion[];
      topCandidates: MatchCandidate[];
      debug?: MatchDebugReport;
      quota?: QuotaStatus;
    }
  | {
      type: "FALLBACK";
      suggestions: QuestionSuggestion[];
      topCandidates: MatchCandidate[];
      debug?: MatchDebugReport;
      quota?: QuotaStatus;
    };
