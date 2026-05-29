import { findBestMatchUx } from '../src/lib/questions';

async function runTest() {
  const testCases = [
    { query: "naissance des étoiles", expected: "AMBIGUITY" },
    { query: "avion vole", expected: "DIRECT_ANSWER" },
    { query: "terre ronde", expected: "DIRECT_ANSWER" },
    { query: "chat ronron", expected: "DIRECT_ANSWER" },
    { query: "pourquoi le ciel est bleu", expected: "DIRECT_ANSWER" },
    { query: "poisson respirer eau", expected: "DIRECT_ANSWER" },
    { query: "bah c'est quoi le hoquet", expected: "DIRECT_ANSWER" },
    { query: "dormir", expected: "AMBIGUITY" },
    { query: "jouer à minecraft", expected: "FALLBACK" }
  ];

  console.log("=== PATCH 6 VALIDATION ===\n");
  let allPassed = true;

  for (const tc of testCases) {
    const res = await findBestMatchUx(tc.query, true);
    const pass = res.type === tc.expected;
    const reason = res.debug?.reason || "N/A";
    
    console.log(`Query: "${tc.query}"`);
    console.log(`  Expected: ${tc.expected}`);
    console.log(`  Observed: ${res.type} (${reason})`);
    
    if (res.topCandidates && res.topCandidates.length > 0) {
        console.log(`  Top Candidate Matched Content: ${res.topCandidates[0].tokensMatched.join(", ")}`);
        // Note: we can't easily get the question string here without safeLoadById, 
        // but we can see what tokens matched.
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
    console.log("🎉 ALL TESTS PASSED!");
  } else {
    console.log("⚠️ SOME TESTS FAILED.");
  }
}

runTest();
