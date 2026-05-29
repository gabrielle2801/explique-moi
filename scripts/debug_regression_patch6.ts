import { findBestMatchUx } from '../src/lib/questions';

async function debugRegression() {
  const queries = [
    "chien langue",
    "chat ronron main",
    "poisson respirer eau",
    "naissance des étoiles"
  ];

  for (const q of queries) {
    const res = await findBestMatchUx(q, true);
    console.log(`\n--- Query: "${q}" ---`);
    console.log(`Result Type: ${res.type}`);
    console.log(`Reason: ${res.debug?.reason}`);
    
    if (res.debug?.query) {
        console.log("Strong Tokens:", res.debug.query.strongTokens);
    }
    
    if (res.debug?.candidates) {
      console.log("Top 3 Candidates:");
      res.debug.candidates.slice(0, 3).forEach((c, i) => {
        console.log(`${i+1}. [${c.id}] ${c.question} (Score: ${c.score.final})`);
        // Find matched tokens for this candidate
        const matchInfo = res.topCandidates.find(tc => tc.id === c.id);
        if (matchInfo) {
            console.log(`   Tokens Matched: ${matchInfo.tokensMatched.join(", ")}`);
        }
      });
    }
  }
}

debugRegression();
