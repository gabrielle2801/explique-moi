import { ensureIndex, INDEXED_QUESTIONS, KEYWORD_WEIGHTS } from '../src/lib/questions';
import { processQuery } from '../src/lib/engine/pipeline';
import { computeCandidateScore } from '../src/lib/engine/scoring';

async function debugScoring(queryStr: string, id1: string, id2: string) {
    // @ts-ignore
    ensureIndex();
    const query = processQuery(queryStr, KEYWORD_WEIGHTS);
    
    // @ts-ignore
    const c1 = INDEXED_QUESTIONS!.find(q => q.id === id1);
    // @ts-ignore
    const c2 = INDEXED_QUESTIONS!.find(q => q.id === id2);
    
    if (!c1 || !c2) {
        console.log(`Could not find candidates ${id1} or ${id2}`);
        return;
    }

    const s1 = computeCandidateScore(query, c1);
    const s2 = computeCandidateScore(query, c2);

    console.log(`\n=== SCORING DEBUG: "${queryStr}" ===`);
    console.log(`Candidate 1 (${id1}): ${c1.question}`);
    console.log(`  Final Score: ${s1.final}`);
    console.log(`  Exact Match Score: ${s1.exactScore}`);
    console.log(`  Tokens Matched: ${query.finalTokens.filter(t => c1.tokenSet.has(t))}`);
    console.log(`  Bonuses:`, JSON.stringify(s1.bonuses));
    console.log(`  Penalties:`, JSON.stringify(s1.penalties));

    console.log(`\nCandidate 2 (${id2}): ${c2.question}`);
    console.log(`  Final Score: ${s2.final}`);
    console.log(`  Exact Match Score: ${s2.exactScore}`);
    console.log(`  Tokens Matched: ${query.finalTokens.filter(t => c2.tokenSet.has(t))}`);
    console.log(`  Bonuses:`, JSON.stringify(s2.bonuses));
    console.log(`  Penalties:`, JSON.stringify(s2.penalties));
    
    console.log(`\nToken Weights:`, JSON.stringify(query.tokenWeights));
}

async function run() {
    await debugScoring("chien langue", "animaux_domestiques_12", "animaux_domestiques_5");
    await debugScoring("chat ronron main", "animaux_domestiques_8", "animaux_domestiques_3");
}

run();
