import { processQuery } from '../src/lib/engine/pipeline';
import { chooseFallback, rankCandidates } from '../src/lib/engine/scoring';
import { resolveUxMode } from '../src/lib/engine/ux';
import { QUESTION_INDEX, QuestionMeta } from '../src/data/questions/index';
import { buildIndexedQuestion } from '../src/lib/engine/pipeline';

const testQueries = [
  "euh je demandais pourquoi ciel bleu",
  "bah c'est quoi le hoquet",
  "ouais mais pourquoi soleil chauffe",
  "genre comment poissons respirent",
  "en fait comment expliquer arc en ciel",
  "voiture télécommandée"
];

const index = QUESTION_INDEX.map(buildIndexedQuestion);

async function testPipeline() {
  for (const q of testQueries) {
    const analysis = processQuery(q);
    const candidates = rankCandidates(analysis, index);
    const fallback = chooseFallback(candidates, analysis);
    const ux = resolveUxMode(analysis, candidates, fallback.triggered, fallback.reason);

    console.log(`\nQuery: "${q}"`);
    console.log(`  Anchor: ${analysis.anchorToken}`);
    console.log(`  Strong Tokens: ${analysis.strongTokens.join(',')}`);
    console.log(`  Final Tokens: ${analysis.finalTokens.join(',')}`);
    console.log(`  top1 score: ${candidates[0]?.score.final.toFixed(2)} | exact: ${candidates[0]?.score.exactScore.toFixed(2)}`);
    console.log(`  fallback: ${fallback.triggered} (${fallback.reason})`);
    console.log(`  UX Mode: ${ux.mode} (${ux.reason})`);
  }
}

testPipeline().catch(console.error);
