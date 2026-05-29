/* eslint-disable no-console */
import fs from "node:fs";
import path from "node:path";

type QuestionItem = {
  id?: string;
  question: string;
  category: string;
  subTheme: string;
  keywords?: string[];
};

type NormalizedQuestion = {
  id: string;
  question: string;
  category: string;
  subTheme: string;
  keywords: string[];
  normalizedQuestion: string;
  tokens: string[];
  tokenSet: Set<string>;
};

type PairSimilarity = {
  aId: string;
  bId: string;
  aQuestion: string;
  bQuestion: string;
  category: string;
  subTheme: string;
  tokenJaccard: number;
  stringDice: number;
  keywordOverlap: number;
  globalScore: number;
  sharedTokens: string[];
  aOnlyTokens: string[];
  bOnlyTokens: string[];
  relation: "QUASI_DUPLICATE" | "STRONG_COLLISION" | "MODERATE_COLLISION";
};

type ClusterReview = {
  clusterId: string;
  category: string;
  subTheme: string;
  relationLevel: "QUASI_DUPLICATE" | "STRONG_COLLISION" | "MODERATE_COLLISION";
  questionIds: string[];
  questions: Array<{
    id: string;
    question: string;
    normalizedQuestion: string;
    tokens: string[];
    keywords: string[];
    pivotScore: number;
  }>;
  recommendedPivotId: string;
  recommendedPivotQuestion: string;
  recommendedAliases: string[];
  suggestedKeywords: string[];
  recommendedAction: "MERGE_AS_ALIAS" | "KEEP_BUT_ENRICH_KEYWORDS" | "REVIEW_MANUALLY";
};

const INPUT_PATH = path.resolve("src/data/questions/export.json");
const OUTPUT_PATH = path.resolve("scripts/output/question_clusters_review.json");
const TOP_PAIRS_OUTPUT_PATH = path.resolve("scripts/output/top_pair_scores.json");

const THRESHOLDS = {
  quasiDuplicate: 0.72,
  strongCollision: 0.58,
  moderateCollision: 0.45,
};

const HARD_STOPWORDS = new Set([
  "le", "la", "les", "de", "du", "des", "un", "une", "et", "ou", "à", "a",
  "au", "aux", "en", "dans", "sur", "sous", "avec", "pour", "par", "que",
  "qui", "quoi", "qu", "d", "l", "il", "elle", "elles", "ils", "on", "ce",
  "cet", "cette", "ces", "est", "sont", "se", "sa", "son", "ses", "ne",
  "pas", "plus", "moins", "tu", "je", "nous", "vous", "y", "ca", "ça",
  "c", "j", "t", "m"
]);

const WEAK_QUESTION_WORDS = new Set([
  "pourquoi", "comment", "ou", "où", "qui", "quoi", "combien", "quand", "estce"
]);

const MULTI_WORD_EXPRESSIONS: Array<{ source: string[]; target: string }> = [
  { source: ["trou", "noir"], target: "trou_noir" },
  { source: ["voie", "lactee"], target: "voie_lactee" },
  { source: ["arc", "en", "ciel"], target: "arc_en_ciel" },
  { source: ["etoile", "filante"], target: "etoile_filante" },
  { source: ["tremblement", "de", "terre"], target: "tremblement_de_terre" },
  { source: ["systeme", "solaire"], target: "systeme_solaire" },
];

const MORPHO_MAP: Record<string, string> = {
  "etoiles": "etoile",
  "étoiles": "etoile",
  "fusees": "fusee",
  "fusées": "fusee",
  "nuages": "nuage",
  "avions": "avion",
  "plantes": "plante",
  "animaux": "animal",
  "astronautes": "astronaute",
  "arbres": "arbre",
  "fourmis": "fourmi",
  "routes": "route",
  "trous": "trou",
  "noirs": "noir",
  "voies": "voie",
  "lactees": "lactee",
  "lactées": "lactee",
  "respirent": "respirer",
  "respire": "respirer",
  "dorment": "dormir",
  "dort": "dormir",
  "volent": "voler",
  "vole": "voler",
  "chauffe": "chauffer",
  "chauffent": "chauffer",
  "grimpe": "grimper",
  "grimpent": "grimper",
};

function buildStableId(question: QuestionItem, index: number): string {
  if (question.id && String(question.id).trim() !== "") {
    return String(question.id);
  }

  return `${question.category}__${question.subTheme}__${String(index).padStart(4, "0")}`;
}

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’\-]/g, " ")
    .replace(/[?!.,;:()/]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(text: string): string[] {
  return text.split(" ").filter(Boolean);
}

function removeHardStopwords(tokens: string[]): string[] {
  return tokens.filter((t) => !HARD_STOPWORDS.has(t));
}

function normalizeMorphology(tokens: string[]): string[] {
  return tokens.map((token) => {
    if (MORPHO_MAP[token]) return MORPHO_MAP[token];
    if (token.length > 4 && token.endsWith("s")) return token.slice(0, -1);
    return token;
  });
}

function detectMultiWordExpressions(tokens: string[]): string[] {
  const result: string[] = [];
  let i = 0;

  while (i < tokens.length) {
    let matched = false;

    for (const expr of MULTI_WORD_EXPRESSIONS) {
      const slice = tokens.slice(i, i + expr.source.length);
      if (slice.join(" ") === expr.source.join(" ")) {
        result.push(expr.target);
        i += expr.source.length;
        matched = true;
        break;
      }
    }

    if (!matched) {
      result.push(tokens[i]);
      i += 1;
    }
  }

  return result;
}

function normalizeQuestion(question: QuestionItem, index: number): NormalizedQuestion {
  const normalizedQuestion = normalizeText(question.question);
  const rawTokens = tokenize(normalizedQuestion);
  const filteredTokens = removeHardStopwords(rawTokens);
  const morphoTokens = normalizeMorphology(filteredTokens);
  const finalTokens = detectMultiWordExpressions(morphoTokens);

  return {
    id: buildStableId(question, index),
    question: question.question,
    category: question.category,
    subTheme: question.subTheme,
    keywords: question.keywords ?? [],
    normalizedQuestion,
    tokens: Array.from(new Set(finalTokens)),
    tokenSet: new Set(finalTokens),
  };
}

function jaccardSet(a: Set<string>, b: Set<string>): number {
  const intersection = [...a].filter((x) => b.has(x)).length;
  const union = new Set([...a, ...b]).size;
  return union === 0 ? 0 : intersection / union;
}

function bigrams(str: string): string[] {
  if (str.length < 2) return [str];
  const grams: string[] = [];
  for (let i = 0; i < str.length - 1; i++) {
    grams.push(str.slice(i, i + 2));
  }
  return grams;
}

function diceCoefficient(a: string, b: string): number {
  const aClean = a.replace(/\s+/g, " ");
  const bClean = b.replace(/\s+/g, " ");
  const aBigrams = bigrams(aClean);
  const bBigrams = bigrams(bClean);

  const bCounts = new Map<string, number>();
  for (const bg of bBigrams) {
    bCounts.set(bg, (bCounts.get(bg) ?? 0) + 1);
  }

  let intersection = 0;
  for (const bg of aBigrams) {
    const count = bCounts.get(bg) ?? 0;
    if (count > 0) {
      intersection++;
      bCounts.set(bg, count - 1);
    }
  }

  return (2 * intersection) / (aBigrams.length + bBigrams.length);
}

function keywordOverlap(a: string[], b: string[]): number {
  if (a.length === 0 && b.length === 0) return 0;
  const aSet = new Set(a.map((k) => normalizeText(k)));
  const bSet = new Set(b.map((k) => normalizeText(k)));
  return jaccardSet(aSet, bSet);
}

function classifyRelation(score: number): PairSimilarity["relation"] | null {
  if (score >= THRESHOLDS.quasiDuplicate) return "QUASI_DUPLICATE";
  if (score >= THRESHOLDS.strongCollision) return "STRONG_COLLISION";
  if (score >= THRESHOLDS.moderateCollision) return "MODERATE_COLLISION";
  return null;
}

function comparePair(a: NormalizedQuestion, b: NormalizedQuestion): PairSimilarity {
  const tokenJaccard = jaccardSet(a.tokenSet, b.tokenSet);
  const stringDice = diceCoefficient(a.normalizedQuestion, b.normalizedQuestion);
  const kwOverlap = keywordOverlap(a.keywords, b.keywords);

  const globalScore =
    0.6 * tokenJaccard +
    0.25 * stringDice +
    0.15 * kwOverlap;

  const relation = classifyRelation(globalScore) ?? "MODERATE_COLLISION";

  const sharedTokens = a.tokens.filter((t) => b.tokenSet.has(t));
  const aOnlyTokens = a.tokens.filter((t) => !b.tokenSet.has(t));
  const bOnlyTokens = b.tokens.filter((t) => !a.tokenSet.has(t));

  return {
    aId: a.id,
    bId: b.id,
    aQuestion: a.question,
    bQuestion: b.question,
    category: a.category,
    subTheme: a.subTheme,
    tokenJaccard,
    stringDice,
    keywordOverlap: kwOverlap,
    globalScore,
    sharedTokens,
    aOnlyTokens,
    bOnlyTokens,
    relation,
  };
}

function buildGraph(items: NormalizedQuestion[], pairs: PairSimilarity[]): Map<string, Set<string>> {
  const graph = new Map<string, Set<string>>();
  for (const item of items) {
    graph.set(item.id, new Set());
  }

  for (const pair of pairs) {
    graph.get(pair.aId)?.add(pair.bId);
    graph.get(pair.bId)?.add(pair.aId);
  }

  return graph;
}

function connectedComponents(graph: Map<string, Set<string>>): string[][] {
  const visited = new Set<string>();
  const components: string[][] = [];

  for (const node of graph.keys()) {
    if (visited.has(node)) continue;

    const stack = [node];
    const component: string[] = [];
    visited.add(node);

    while (stack.length > 0) {
      const current = stack.pop()!;
      component.push(current);

      for (const neighbor of graph.get(current) ?? []) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          stack.push(neighbor);
        }
      }
    }

    if (component.length > 1) {
      components.push(component);
    }
  }

  return components;
}

function scorePivotCandidate(item: NormalizedQuestion, clusterItems: NormalizedQuestion[]): number {
  const tokenCount = item.tokens.length;
  const lengthPenalty = Math.abs(tokenCount - 5) * 0.2;
  const weakWordCount = item.tokens.filter((t) => WEAK_QUESTION_WORDS.has(t)).length;
  const weakPenalty = weakWordCount * 0.15;

  let centrality = 0;
  for (const other of clusterItems) {
    if (other.id !== item.id) {
      centrality += jaccardSet(item.tokenSet, other.tokenSet);
    }
  }

  const clarityBonus = tokenCount >= 3 && tokenCount <= 8 ? 1.0 : 0.3;
  return centrality + clarityBonus - lengthPenalty - weakPenalty;
}

function pickPivot(clusterItems: NormalizedQuestion[]): {
  pivot: NormalizedQuestion;
  scores: Record<string, number>;
} {
  const scores: Record<string, number> = {};
  let best = clusterItems[0];
  let bestScore = -Infinity;

  for (const item of clusterItems) {
    const score = scorePivotCandidate(item, clusterItems);
    scores[item.id] = score;
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }

  return { pivot: best, scores };
}

function suggestKeywords(pivot: NormalizedQuestion, clusterItems: NormalizedQuestion[]): string[] {
  const pivotSet = new Set(pivot.tokens);
  const candidates = new Map<string, number>();

  for (const item of clusterItems) {
    if (item.id === pivot.id) continue;

    for (const token of item.tokens) {
      if (!pivotSet.has(token) && token.length >= 4) {
        candidates.set(token, (candidates.get(token) ?? 0) + 1);
      }
    }

    for (const kw of item.keywords.map((k) => normalizeText(k))) {
      if (!pivotSet.has(kw) && kw.length >= 4) {
        candidates.set(kw, (candidates.get(kw) ?? 0) + 1);
      }
    }
  }

  return [...candidates.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([token]) => token);
}

function relationLevelForCluster(clusterItems: NormalizedQuestion[]): ClusterReview["relationLevel"] {
  let maxScore = 0;

  for (let i = 0; i < clusterItems.length; i++) {
    for (let j = i + 1; j < clusterItems.length; j++) {
      const sim = comparePair(clusterItems[i], clusterItems[j]);
      if (sim.globalScore > maxScore) maxScore = sim.globalScore;
    }
  }

  if (maxScore >= THRESHOLDS.quasiDuplicate) return "QUASI_DUPLICATE";
  if (maxScore >= THRESHOLDS.strongCollision) return "STRONG_COLLISION";
  return "MODERATE_COLLISION";
}

function determineAction(
  relationLevel: ClusterReview["relationLevel"],
  aliasCount: number,
  suggestedKeywordCount: number
): ClusterReview["recommendedAction"] {
  if (relationLevel === "QUASI_DUPLICATE" && aliasCount > 0) return "MERGE_AS_ALIAS";
  if (suggestedKeywordCount > 0) return "KEEP_BUT_ENRICH_KEYWORDS";
  return "REVIEW_MANUALLY";
}

function ensureDir(filePath: string): void {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function dedupeReviews(reviews: ClusterReview[]): ClusterReview[] {
  const seen = new Set<string>();
  const result: ClusterReview[] = [];

  for (const review of reviews) {
    const key = [...review.questionIds].sort().join("|");
    if (!seen.has(key)) {
      seen.add(key);
      result.push(review);
    }
  }

  return result;
}

function dedupePairs(pairs: PairSimilarity[]): PairSimilarity[] {
  const seen = new Set<string>();
  const result: PairSimilarity[] = [];

  for (const pair of pairs) {
    const key = [pair.aId, pair.bId].sort().join("|");
    if (!seen.has(key)) {
      seen.add(key);
      result.push(pair);
    }
  }

  return result;
}

function buildReviewsForGroup(
  items: NormalizedQuestion[],
  clusterCounterStart: number
): { reviews: ClusterReview[]; nextCounter: number; allPairScores: PairSimilarity[] } {
  if (items.length < 2) {
    return { reviews: [], nextCounter: clusterCounterStart, allPairScores: [] };
  }

  const allPairScores: PairSimilarity[] = [];

  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      allPairScores.push(comparePair(items[i], items[j]));
    }
  }

  const pairs = allPairScores.filter((p) => p.globalScore >= THRESHOLDS.moderateCollision);

  if (pairs.length === 0) {
    return { reviews: [], nextCounter: clusterCounterStart, allPairScores };
  }

  const graph = buildGraph(items, pairs);
  const components = connectedComponents(graph);

  const reviews: ClusterReview[] = [];
  let clusterCounter = clusterCounterStart;

  for (const componentIds of components) {
    const clusterItems = items.filter((item) => componentIds.includes(item.id));
    const { pivot, scores } = pickPivot(clusterItems);
    const suggestedKeywords = suggestKeywords(pivot, clusterItems);
    const relationLevel = relationLevelForCluster(clusterItems);
    const recommendedAliases = clusterItems
      .filter((item) => item.id !== pivot.id)
      .map((item) => item.question);

    reviews.push({
      clusterId: `cluster_${String(clusterCounter).padStart(4, "0")}`,
      category: pivot.category,
      subTheme: pivot.subTheme,
      relationLevel,
      questionIds: clusterItems.map((item) => item.id),
      questions: clusterItems.map((item) => ({
        id: item.id,
        question: item.question,
        normalizedQuestion: item.normalizedQuestion,
        tokens: item.tokens,
        keywords: item.keywords,
        pivotScore: Number(scores[item.id].toFixed(4)),
      })),
      recommendedPivotId: pivot.id,
      recommendedPivotQuestion: pivot.question,
      recommendedAliases,
      suggestedKeywords,
      recommendedAction: determineAction(
        relationLevel,
        recommendedAliases.length,
        suggestedKeywords.length
      ),
    });

    clusterCounter++;
  }

  return { reviews, nextCounter: clusterCounter, allPairScores };
}

function main(): void {
  if (!fs.existsSync(INPUT_PATH)) {
    throw new Error(`Input file not found: ${INPUT_PATH}`);
  }

  const raw = fs.readFileSync(INPUT_PATH, "utf-8");
  const questions = JSON.parse(raw) as QuestionItem[];
  const normalized = questions.map((q, i) => normalizeQuestion(q, i));

  const uniqueIds = new Set(normalized.map((q) => q.id));
  console.log(`Questions loaded: ${normalized.length}`);
  console.log(`Unique IDs: ${uniqueIds.size}`);

  if (uniqueIds.size !== normalized.length) {
    console.warn("Warning: duplicate or missing IDs detected after normalization.");
  }

  const allReviews: ClusterReview[] = [];
  const allPairs: PairSimilarity[] = [];
  let clusterCounter = 1;

  const bySubTheme = new Map<string, NormalizedQuestion[]>();
  for (const item of normalized) {
    const key = `${item.category}__${item.subTheme}`;
    if (!bySubTheme.has(key)) bySubTheme.set(key, []);
    bySubTheme.get(key)!.push(item);
  }

  for (const items of bySubTheme.values()) {
    const { reviews, nextCounter, allPairScores } = buildReviewsForGroup(items, clusterCounter);
    allReviews.push(...reviews);
    allPairs.push(...allPairScores);
    clusterCounter = nextCounter;
  }

  const byCategory = new Map<string, NormalizedQuestion[]>();
  for (const item of normalized) {
    if (!byCategory.has(item.category)) byCategory.set(item.category, []);
    byCategory.get(item.category)!.push(item);
  }

  for (const items of byCategory.values()) {
    const { reviews, nextCounter, allPairScores } = buildReviewsForGroup(items, clusterCounter);
    allReviews.push(...reviews);
    allPairs.push(...allPairScores);
    clusterCounter = nextCounter;
  }

  const dedupedReviews = dedupeReviews(allReviews).sort((a, b) => {
    const levelOrder = {
      QUASI_DUPLICATE: 3,
      STRONG_COLLISION: 2,
      MODERATE_COLLISION: 1,
    };
    return levelOrder[b.relationLevel] - levelOrder[a.relationLevel];
  });

  const dedupedPairs = dedupePairs(allPairs);
  const topPairs = [...dedupedPairs]
    .sort((a, b) => b.globalScore - a.globalScore)
    .slice(0, 200);

  const output = {
    meta: {
      inputFile: INPUT_PATH,
      generatedAt: new Date().toISOString(),
      totalQuestions: questions.length,
      totalClusters: dedupedReviews.length,
      thresholds: THRESHOLDS,
    },
    clusters: dedupedReviews,
  };

  const topPairsOutput = {
    meta: {
      inputFile: INPUT_PATH,
      generatedAt: new Date().toISOString(),
      totalQuestions: questions.length,
      totalPairsAnalyzed: dedupedPairs.length,
      exportedTopPairs: topPairs.length,
      thresholds: THRESHOLDS,
    },
    topPairs,
  };

  ensureDir(OUTPUT_PATH);
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(output, null, 2), "utf-8");

  ensureDir(TOP_PAIRS_OUTPUT_PATH);
  fs.writeFileSync(TOP_PAIRS_OUTPUT_PATH, JSON.stringify(topPairsOutput, null, 2), "utf-8");

  console.log(`Done. Review file written to: ${OUTPUT_PATH}`);
  console.log(`Top pairs file written to: ${TOP_PAIRS_OUTPUT_PATH}`);
  console.log(`Clusters found: ${dedupedReviews.length}`);
  console.log(`Top pair sample count: ${topPairs.length}`);
}

main();