import { Intent, QueryAnalysis, IndexedQuestion } from './types';
import { normalizeText, normalizeToken } from './normalize';
import { HARD_STOPWORDS, WEAK_WORDS, MULTI_WORD_EXPRESSIONS, MORPHO_MAP } from './constants';
import { expandConcepts } from './concepts';
import { expandConceptAliases } from './aliases';
import type { QuestionMeta } from '../../data/questions/index';

const ANCHOR_STOPWORDS = new Set([
  'pourquoi',
  'comment',
  'quoi',
  'que',
  'est',
  'ce',
  'c',
  'ca',
  'ça',
  'on',
  'il',
  'elle',
  'ils',
  'elles',
  'je',
  'tu',
  'nous',
  'vous',
  'le',
  'la',
  'les',
  'un',
  'une',
  'des',
  'du',
  'de',
  'd',
  'l',
  'au',
  'aux',
  'en',
  'dans',
  'sur',
  'sous',
  'avec',
  'sans',
  'pour',
  'par',
  'se',
  'sa',
  'son',
  'ses',
  'mes',
  'tes',
  'nos',
  'vos',
  'leurs',
  'y',
  'a',
]);

export function detectQueryIntent(text: string): Intent {
  const t = text.toLowerCase();
  if (t.startsWith("pourquoi") || t.includes(" pour quoi")) return 'WHY';
  if (t.startsWith("comment")) return 'HOW';
  if (t.startsWith("est ce que") || t.startsWith("est-ce que") || t.startsWith("estce que")) return 'YES_NO';
  if (t.startsWith("combien")) return 'HOW_MANY';
  if (t.startsWith("ou ")) return 'WHERE';
  if (t.startsWith("qui ")) return 'WHO';
  if (t.startsWith("c'est quoi") || t.startsWith("que ") || t.startsWith("quoi ")) return 'WHAT';
  return 'UNKNOWN';
}

export function detectMultiWordExpressions(tokens: string[]): string[] {
  const phraseStr = tokens.join(" ");
  const detected: string[] = [];

  for (const [phrase, replacement] of Object.entries(MULTI_WORD_EXPRESSIONS)) {
    if (phraseStr.includes(phrase)) {
      detected.push(replacement);
    }
  }
  return detected;
}

function extractBestAnchorToken(
  finalTokens: string[],
  strongTokens: string[],
  detectedPhrases: string[],
  tokenWeights: Record<string, number>
): string | null {
  if (detectedPhrases.length > 0) {
    return detectedPhrases[0];
  }

  const anchorCandidates = strongTokens.filter(
    t => t.length > 2 && !ANCHOR_STOPWORDS.has(t)
  );

  if (anchorCandidates.length === 0) {
    return null;
  }

  // Priorité 1 : premier vrai mot de contenu de la requête
  const firstNaturalAnchor = finalTokens.find(
    t => anchorCandidates.includes(t)
  );
  if (firstNaturalAnchor) {
    return firstNaturalAnchor;
  }

  // Priorité 2 : fallback pondéré
  return anchorCandidates.reduce((prev, curr) => {
    const wPrev = tokenWeights[prev] || 0;
    const wCurr = tokenWeights[curr] || 0;
    return wCurr > wPrev ? curr : prev;
  }, anchorCandidates[0]);
}

export function processQuery(raw: string, tokenWeights: Record<string, number> = {}): QueryAnalysis {
  const normalizedText = normalizeText(raw);
  const rawTokens = normalizedText.split(" ").filter(t => t.length > 0).map(normalizeToken);

  const filteredTokens = rawTokens.filter(t => !HARD_STOPWORDS.has(t));

  const morphologyTokens = filteredTokens.map(t => {
    if (MORPHO_MAP[t]) return MORPHO_MAP[t];
    if (t.length > 4 && t.endsWith('s')) return t.slice(0, -1);
    return t;
  });

  const finalTokens = Array.from(new Set(morphologyTokens));
  const detectedPhrases = detectMultiWordExpressions(rawTokens);
  const conceptTokens = expandConcepts(morphologyTokens);
  const expandedTokens = expandConceptAliases(finalTokens);

  const weakTokens = finalTokens.filter(t => WEAK_WORDS.has(t));
  const strongTokens = finalTokens.filter(t => !WEAK_WORDS.has(t));

  const anchorToken = extractBestAnchorToken(
    finalTokens,
    strongTokens,
    detectedPhrases,
    tokenWeights
  );

  return {
    rawText: raw,
    normalizedText,
    rawTokens,
    filteredTokens,
    morphologyTokens,
    finalTokens,
    detectedPhrases,
    conceptTokens,
    anchorToken,
    queryIntent: detectQueryIntent(normalizedText),
    tokenWeights,
    weakTokens,
    strongTokens,
    expandedTokens
  };
}

export function buildIndexedQuestion(item: QuestionMeta): IndexedQuestion {
  const qStr = item.question || "";
  const qNorm = normalizeText(qStr);
  const rawTokens = qStr ? qNorm.split(" ").filter(t => t.length > 0).map(normalizeToken) : [];

  const kTokens = (item.keywords || []).flatMap(k =>
    normalizeText(k).split(" ").filter(t => t.length > 0).map(normalizeToken)
  );

  const allRaw = Array.from(new Set([...rawTokens, ...kTokens]));
  const filtered = allRaw.filter(t => !HARD_STOPWORDS.has(t));

  const morpho = filtered.map(t => {
    if (MORPHO_MAP[t]) return MORPHO_MAP[t];
    if (t.length > 4 && t.endsWith('s')) return t.slice(0, -1);
    return t;
  });

  const finalTokens = Array.from(new Set(morpho));
  const phrases = detectMultiWordExpressions(allRaw);

  return {
    id: item.id,
    question: qStr,
    category: item.category,
    subTheme: item.subTheme,
    normalizedQuestion: qNorm,
    tokens: finalTokens,
    tokenSet: new Set(finalTokens),
    phrases,
    phraseSet: new Set(phrases),
    weakTokens: finalTokens.filter(t => WEAK_WORDS.has(t)),
    strongTokens: finalTokens.filter(t => !WEAK_WORDS.has(t)),
    queryIntent: detectQueryIntent(qNorm),
    tokenFrequency: {},
    lengthNorm: finalTokens.length
  };
}