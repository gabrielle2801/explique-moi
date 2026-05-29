import { findBestMatch } from "../src/lib/questions";
import { QUESTION_INDEX } from "../src/data/questions/index";

async function runTests() {
  console.log("=== Testing Exact Match ===\n");

  const testItems = QUESTION_INDEX.slice(0, 20);
  
  let passed = 0;
  let total = 0;

  console.log("--- 1. Exact strings ---");
  for (const item of testItems) {
    total++;
    const res = await findBestMatch(item.question);
    if (res.match && res.match.id === item.id) {
      passed++;
    } else {
      console.error(`❌ Failed exact match for: "${item.question}" (got ${res.match?.id})`);
    }
  }

  console.log("\n--- 2. Variants (different case/punctuation/spaces) ---");
  for (const item of testItems) {
    total++;
    const variant1 = "  " + item.question.toUpperCase().replace("?", "") + "  ! ";
    const res1 = await findBestMatch(variant1);
    if (res1.match && res1.match.id === item.id) {
      passed++;
    } else {
      console.error(`❌ Failed variant match for: "${variant1}" (got ${res1.match?.id})`);
    }
    
    total++;
    const variant2 = item.question.toLowerCase() + "???";
    const res2 = await findBestMatch(variant2);
    if (res2.match && res2.match.id === item.id) {
      passed++;
    } else {
      console.error(`❌ Failed variant match for: "${variant2}" (got ${res2.match?.id})`);
    }
  }

  console.log("\n--- 3. Fallback (fuzzy match) ---");
  const fuzzyQueries = [
    { q: "pourquoi chien tourne", expectedId: "animaux_domestiques_16" },
    { q: "chat eau", expectedId: "animaux_domestiques_8" }
  ];
  for (const test of fuzzyQueries) {
    total++;
    const res = await findBestMatch(test.q);
    if (res.match && res.match.id === test.expectedId) {
      passed++;
    } else {
      console.error(`❌ Failed fuzzy match for: "${test.q}" (got ${res.match?.id})`);
    }
  }

  console.log(`\nResults: ${passed}/${total} passed.`);
  if (passed === total) {
    console.log("✅ All tests passed!");
    process.exit(0);
  } else {
    console.error("❌ Some tests failed!");
    process.exit(1);
  }
}

runTests().catch(console.error);
