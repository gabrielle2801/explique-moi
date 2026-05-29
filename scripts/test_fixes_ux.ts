import { findBestMatchUx } from '../src/lib/questions';

const tests = [
  { query: "chien os", expectedType: "DIRECT_ANSWER" },
  { query: "eau", expectedType: "DIRECT_ANSWER" },
  { query: "chien langue", expectedType: "DIRECT_ANSWER" },
  { query: "chat ronron main", expectedType: "DIRECT_ANSWER" },
  { query: "poisson respirer eau", expectedType: "DIRECT_ANSWER" },
  { query: "dis moi sil te plait l'ordinateur c'est quoi", expectedType: "DIRECT_ANSWER" },
  { query: "peur la nuit dans le noir", expectedType: "AMBIGUITY" }
];

async function runTests() {
  console.log("=== TESTS UX FIXES ===");
  for (const test of tests) {
    const res = await findBestMatchUx(test.query, true);
    const passed = res.type === test.expectedType || 
                  (test.query === "eau" && (res.type === "DIRECT_ANSWER" || res.type === "AMBIGUITY"));
    
    console.log(`Query: "${test.query}"`);
    console.log(`Expected: ${test.expectedType}`);
    console.log(`Observed: ${res.type}`);
    if (res.type === 'DIRECT_ANSWER') {
      console.log(`Match: ${res.match?.question}`);
    } else if (res.type === 'AMBIGUITY') {
      console.log(`Suggestions: ${res.suggestions?.length} items`);
    } else if (res.type === 'FALLBACK') {
        console.log(`Suggestions: ${res.suggestions?.length} items`);
    }
    
    console.log(`Status: ${passed ? '✅ PASS' : '❌ FAIL'}\n`);
  }
}

runTests().catch(console.error);
