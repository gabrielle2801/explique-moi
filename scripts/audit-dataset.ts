import { QUESTION_INDEX } from '../src/data/questions/index';
import { loadQuestionById } from '../src/data/questions/loader';

function normalize(text: string): string {
  if (!text) return "";
  return text.toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/œ/g, "oe")
    .replace(/’/g, " ")
    .replace(/['-]/g, " ")
    .replace(/[?!.,;]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function getTokens(text: string): Set<string> {
  // We ignore very short words for similarity
  return new Set(normalize(text).split(" ").filter(t => t.length > 2));
}

function jaccard(a: Set<string>, b: Set<string>): number {
  const intersection = new Set([...a].filter(x => b.has(x)));
  const union = new Set([...a, ...b]);
  if (union.size === 0) return 0;
  return intersection.size / union.size;
}

async function runAudit() {
  const loaded = await Promise.all(QUESTION_INDEX.map(q => loadQuestionById(q.id)));
  const validLoaded = loaded.filter((q): q is Exclude<typeof loaded[0], null> => q !== null);

  const items = validLoaded.map(q => ({
    ...q,
    norm: normalize(q.question),
    tokens: getTokens(q.question)
  }));

  console.log(`Auditing ${items.length} questions...`);

  const exactDuplicates: string[][] = [];
  const highSimilarity: { q1: string, q2: string, score: number, cat: string }[] = [];
  const seenExact = new Map<string, string[]>();

  // 1. Exact & Near Duplicates
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    
    // Exact
    if (seenExact.has(item.norm)) {
      seenExact.get(item.norm)!.push(item.id);
    } else {
      seenExact.set(item.norm, [item.id]);
    }

    // Similarity (O(N^2) but 2400 is fine for a script)
    for (let j = i + 1; j < items.length; j++) {
      const other = items[j];
      const score = jaccard(item.tokens, other.tokens);
      
      if (score > 0.7) {
        highSimilarity.push({
          q1: item.question,
          q2: other.question,
          score,
          cat: item.category === other.category ? item.category : "MIXED"
        });
      }
    }
  }

  // 2. Output Exact Duplicates
  console.log("\n=== EXACT DUPLICATES (Same Normalized Text) ===");
  for (const [text, ids] of seenExact.entries()) {
    if (ids.length > 1) {
      console.log(`- "${text}" (${ids.join(", ")})`);
    }
  }

  // 3. Output High Similarity Clusters
  console.log("\n=== HIGH SIMILARITY (Jaccard > 0.7) ===");
  // Sort by score descending
  highSimilarity.sort((a, b) => b.score - a.score);
  highSimilarity.slice(0, 50).forEach(s => {
    console.log(`[${Math.round(s.score * 100)}%] [${s.cat}] "${s.q1}" VS "${s.q2}"`);
  });

  // 4. Keyword Quality Analysis
  console.log("\n=== KEYWORD QUALITY ANALYSIS ===");
  const missingKeywords = items.filter(q => !q.keywords || q.keywords.length === 0);
  const poorKeywords = items.filter(q => q.keywords && q.keywords.length < 2 && q.question.split(" ").length > 5);
  
  console.log(`Questions with 0 keywords: ${missingKeywords.length}`);
  console.log(`Questions with < 2 keywords: ${poorKeywords.length}`);
  
  if (missingKeywords.length > 0) {
    console.log("Samples of 0-keyword questions:");
    missingKeywords.slice(0, 10).forEach(q => console.log(`- [${q.category}] ${q.question}`));
  }
}

runAudit().catch(console.error);
