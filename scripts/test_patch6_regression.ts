import { findBestMatchUx } from '../src/lib/questions';

async function runTest() {
  const testCases = [
    { query: "chien langue", expected: "DIRECT_ANSWER", label: "chien langue" },
    { query: "poisson respirer eau", expected: "DIRECT_ANSWER", label: "poisson respirer eau" },
    { query: "chat ronron main", expected: "DIRECT_ANSWER", label: "chat ronron main" },
    { query: "naissance des étoiles", expected: "AMBIGUITY", label: "naissance des étoiles (block)" },
    { query: "terre ronde", expected: "AMBIGUITY", label: "terre ronde (protected ambiguity)" },
    { query: "pourquoi le ciel est bleu", expected: "DIRECT_ANSWER", label: "ciel bleu (NR)" }
  ];

  console.log("=== PATCH 6 REGRESSION VALIDATION ===\n");
  let allPassed = true;

  for (const tc of testCases) {
    const res = await findBestMatchUx(tc.query, true);
    const pass = res.type === tc.expected;
    const reason = res.debug?.reason || "N/A";
    
    console.log(`Test: ${tc.label}`);
    console.log(`  Query: "${tc.query}"`);
    console.log(`  Expected: ${tc.expected}`);
    console.log(`  Observed: ${res.type} (${reason})`);
    
    if (res.topCandidates && res.topCandidates.length > 0) {
        const top = res.topCandidates[0];
        console.log(`  Top match: ${top.id} (Score: ${top.score.final.toFixed(2)})`);
        console.log(`  Tokens: ${top.tokensMatched.join(", ")}`);
    }

    if (pass) {
      console.log("  Verdict: ✅ PASS");
    } else {
      console.log("  Verdict: ❌ FAIL");
      allPassed = false;
    }
    console.log("");
  }

  if (allPassed) {
    console.log("🎉 ALL REGRESSION TESTS PASSED!");
  } else {
    console.log("⚠️ SOME REGRESSION TESTS FAILED.");
  }
}

runTest();
