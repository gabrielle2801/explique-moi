import { findBestMatchUx } from '../src/lib/questions';

async function debugRegression() {
  const queries = [
    "fonctionnement du corps",
    "mecanisme du soleil",
    "comment ça marche"
  ];

  for (const q of queries) {
    const res = await findBestMatchUx(q, true);
    console.log(`\n--- Query: "${q}" ---`);
    console.log(`Result Type: ${res.type}`);
    console.log(`Reason: ${res.debug?.reason}`);
    
    if (res.debug?.query) {
        console.log("Strong Tokens:", res.debug.query.strongTokens);
    }
    
    if (res.topCandidates && res.topCandidates.length > 0) {
      const top1 = res.topCandidates[0];
      console.log(`Top 1 Candidate ID: ${top1.id}`);
      console.log(`Matched Tokens: ${top1.tokensMatched.join(", ")}`);
    }
  }
}

debugRegression();
