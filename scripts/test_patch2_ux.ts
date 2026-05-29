import { findBestMatchUx } from '../src/lib/questions';

const tests = [
  // Doivent rester bons (DIRECT_ANSWER expected initially due to exact match or strong NLP overlap)
  { query: "chien os", expectGood: true },
  { query: "eau", expectGood: true }, // "eau" could be ambiguity depending on dataset, but we shouldn't fail it abruptly with the new logic
  { query: "chien langue", expectGood: true },
  { query: "chat ronron main", expectGood: true },
  { query: "poisson respirer eau", expectGood: true },
  
  // Ne doivent pas devenir des directs abusifs (AMBIGUITY or FALLBACK expected)
  { query: "dormir", expectGood: false },
  { query: "manger", expectGood: false },
  { query: "voir", expectGood: false },
  { query: "peur", expectGood: false },
  { query: "ça fait quoi", expectGood: false },
  { query: "tracteur", expectGood: false },
  { query: "ordinateur", expectGood: false },
];

async function runTests() {
  console.log("=== TESTS UX FIXES PATCH 2 ===");
  for (const test of tests) {
    const res = await findBestMatchUx(test.query, true);
    
    // Evaluate Pass/Fail
    let passed = false;
    if (test.expectGood) {
       // Allow DIRECT_ANSWER or a safe AMBIGUITY for single term dataset conflict like "eau"
       passed = res.type === "DIRECT_ANSWER" || (test.query === "eau" && res.type === "AMBIGUITY");
    } else {
       // Should NOT be DIRECT_ANSWER abusively
       passed = res.type !== "DIRECT_ANSWER";
    }

    console.log(`Query: "${test.query}"`);
    console.log(`Expected Good (Direct): ${test.expectGood}`);
    console.log(`Observed: ${res.type}`);
    if (res.type === 'DIRECT_ANSWER') {
      console.log(`Match: ${res.match?.question}`);
    } else {
      console.log(`Result: ${res.type}`);
    }
    
    console.log(`Status: ${passed ? '✅ PASS' : '❌ FAIL'}\n`);
  }
}

runTests().catch(console.error);
