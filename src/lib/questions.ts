import { QUESTIONS, QuestionItem, Age } from '../data/questions';

export function normalize(text: string): string {
    return text
        .toLowerCase()
        .replace(/œ/g, "oe") // Handle ligature
        .replace(/’/g, "'") // Unify apostrophes
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // Remove accents
        .replace(/['?.,!]/g, " ") // Remove punctuation including apostrophes (to match word parts if needed) or handle them as separators
        .replace(/\s+/g, " ") // Collapse multiple spaces
        .trim();
}

// --- TF-IDF Setup ---

const STOPWORDS = new Set(["pourquoi", "comment", "quand", "qui", "quel", "quelle", "est", "sont", "les", "des", "une", "parce", "que", "le", "la"]);

function tokenize(text: string): string[] {
    return normalize(text)
        .split(' ')
        .map(t => t.trim())
        .filter(t => t.length > 2 && !STOPWORDS.has(t));
}

// 1. Compute term frequency across all questions
// TODO: For performance (if dataset > 1000 items), pre-compute normalized keywords at build time or module load.
const KEYWORD_COUNTS: Record<string, number> = {};
QUESTIONS.forEach(q => {
    q.keywords.forEach(k => {
        const token = normalize(k);
        KEYWORD_COUNTS[token] = (KEYWORD_COUNTS[token] || 0) + 1;
    });
});

// 2. Compute IDF weights
// log( TotalDocs / (DocFreq + 1) )
const TOTAL_DOCS = QUESTIONS.length;
const KEYWORD_WEIGHTS: Record<string, number> = {};

Object.keys(KEYWORD_COUNTS).forEach(token => {
    // +1 to avoid division by zero (smoothing)
    KEYWORD_WEIGHTS[token] = Math.log(TOTAL_DOCS / (KEYWORD_COUNTS[token] + 1));
});

// Minimum score or token match to consider a result "confident"
// Set to 5.0 to effectively require 2 tokens for confidence (since max IDF is ~5.3, rare words might match, but safe)
// "soleil" (2.12) < 5.0. "rouge" (<4.6) < 5.0.
const MIN_SCORE_THRESHOLD = 5.0;
const MIN_TOKENS_MATCHED = 2;

export interface SearchResult {
    match: QuestionItem | null;
    suggestions: QuestionItem[];
}

export function findBestMatch(query: string): SearchResult {
    if (!query) {
        return { match: null, suggestions: suggestQuestions(3) };
    }
    const normalizedQuery = normalize(query);

    // 1. Exact match (Priority: Highest)
    const exact = QUESTIONS.find(q => normalize(q.question) === normalizedQuery);
    if (exact) {
        return { match: exact, suggestions: suggestQuestions(3) };
    }

    // 2. Strict Weighted Scoring
    const queryTokens = tokenize(query);

    // Scored Candidates
    const candidates = QUESTIONS.map(item => {
        let score = 0;
        let uniqueTokensMatched = 0;
        const normalizedKeywords = item.keywords.map(k => normalize(k));

        const matchedTokens = new Set<string>();

        queryTokens.forEach(token => {
            // STRICT EXACT MATCH ONLY
            if (normalizedKeywords.includes(token)) {
                // Add weight if exists
                score += KEYWORD_WEIGHTS[token] || 0;
                matchedTokens.add(token);
            }
        });

        uniqueTokensMatched = matchedTokens.size;

        return { item, score, uniqueTokensMatched };
    });

    // Sort by Score DESC, then UniqueTokens DESC
    candidates.sort((a, b) => {
        if (Math.abs(b.score - a.score) > 0.01) return b.score - a.score;
        return b.uniqueTokensMatched - a.uniqueTokensMatched;
    });

    const bestCandidate = candidates[0];

    // Filter valid candidates for suggestions (score > 0)
    const validCandidates = candidates.filter(c => c.score > 0).map(c => c.item);

    // Confidence Check
    // (uniqueTokensMatched >= 2) OR (score >= MIN_SCORE_THRESHOLD)
    const isConfident = bestCandidate.uniqueTokensMatched >= 2 || bestCandidate.score >= MIN_SCORE_THRESHOLD;

    if (isConfident && bestCandidate.score > 0) {
        // Return match + top 3 VALID suggestions (excluding the match itself)
        const suggestions = validCandidates.filter(c => c.id !== bestCandidate.item.id).slice(0, 3);
        return { match: bestCandidate.item, suggestions };
    } else {
        // Not confident
        // Return match = null
        // Suggestions = top 3 scored candidates OR fallback to random if none
        let suggestions = validCandidates.slice(0, 3);
        if (suggestions.length === 0) {
            suggestions = suggestQuestions(3);
        }
        return { match: null, suggestions };
    }
}

export function getAnswer(item: QuestionItem, age: Age): string {
    return item.answers[age] || item.answers[7] || "Désolé, je n'ai pas d'explication pour cet âge.";
}

export function suggestQuestions(limit: number = 5): QuestionItem[] {
    const shuffled = [...QUESTIONS].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, limit);
}
