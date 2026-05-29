import { findBestMatchUx } from '../src/lib/questions';

async function runTests() {
  console.log("=========================================");
  console.log("🧪 TESTING UX ENGINE MODES");
  console.log("=========================================\n");

  const testCases = [
    { name: "Cas A: SHORT QUERY (DIRECT_SHORT_QUERY_TOP1_DOMINANT)", query: "trou noir" },
    { name: "Cas B: AMBIGUITY (AMBIGUITY_LOW_RELATIVE_SEPARATION)", query: "soleil etoile espace grosse" },
    { name: "Cas C: FALLBACK (FALLBACK_ROUTED_CATEGORY)", query: "soleil asdf zxcv" },
    { name: "Cas D: FALLBACK (FALLBACK_GLOBAL_LAST_RESORT)", query: "asdf asdf asdf asdf" },
  ];

  for (const tc of testCases) {
    console.log(`\n▶️ Test: [${tc.name}]`);
    console.log(`🔍 Requête: "${tc.query}"`);
    const t0 = Date.now();
    const res = await findBestMatchUx(tc.query, true);
    console.log(`⏱️  Temps: ${Date.now() - t0}ms`);
    console.log(`🎯 Mode UX: ${res.type}`);
    
    if (res.debug) {
      console.log(`🧠 Raison: ${res.debug.reason}`);
      console.log(`📊 Top Scores: ${res.debug.topScores.map(s => s.toFixed(2)).join(" | ")}`);
    }

    if (res.type === "DIRECT_ANSWER") {
      console.log(`✅ Réponse directe trouvée: "${res.match.question}"`);
    } else {
      console.log(`💡 Suggestions (${res.suggestions.length}):`);
      res.suggestions.forEach((s, idx) => {
        console.log(`   ${idx + 1}. [${s.subTheme}] ${s.question} (reason: ${s.reason || 'N/A'})`);
      });
    }
  }

  console.log("\n=========================================");
  console.log("🏁 TESTS TERMINÉS");
  console.log("=========================================");
}

runTests().catch(console.error);
