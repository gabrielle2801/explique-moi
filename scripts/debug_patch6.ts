import { findBestMatchUx } from '../src/lib/questions';

/**
 * Custom debug script to see exact candidate tokens and matches using the UX API
 */
async function debugQuery(raw: string) {
    const result = await findBestMatchUx(raw, true);
    const query = result.debug?.query;
    
    console.log(`\n--- DEBUG: "${raw}" ---`);
    console.log("Result Type:", result.type);
    if (query) {
        console.log("Strong tokens:", query.strongTokens);
        const weights = query.tokenWeights;
        const centralConcept = query.strongTokens.reduce((p, c) => ((weights[c] || 0) > (weights[p] || 0) ? c : p), query.strongTokens[0]);
        console.log("Central concept candidate (max weight):", centralConcept, "(weight:", weights[centralConcept], ")");
    }

    if (result.topCandidates && result.topCandidates.length > 0) {
        const top1 = result.topCandidates[0];
        console.log("Top 1 Candidate ID:", top1.id);
        console.log("Tokens Matched:", top1.tokensMatched);
        console.log("Phrases Matched:", top1.phrasesMatched);
        console.log("Score:", top1.score.final);
        console.log("Exact Score:", top1.score.exactScore);
    } else {
        console.log("No candidates found in debug.");
    }
}

async function run() {
    await debugQuery("naissance des étoiles");
    await debugQuery("avion vole");
    await debugQuery("chat ronron");
    await debugQuery("terre ronde");
    await debugQuery("pourquoi le ciel est bleu");
    await debugQuery("poisson respirer eau");
}

run();
