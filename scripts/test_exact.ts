import { findBestMatchUx } from '../src/lib/questions';

async function testExact() {
  const query = "Pourquoi le chien renifle toujours par terre ?";
  const res = await findBestMatchUx(query, true);
  console.log(`Query: ${query}`);
  console.log(`Match ID: ${res.type === 'DIRECT_ANSWER' ? res.match.id : 'None'}`);
  console.log(`Expected: animaux_domestiques_0`);
  if (res.type === 'DIRECT_ANSWER' && res.match.id === 'animaux_domestiques_0') {
    console.log("✅ Exact Match Pass");
  } else {
    console.log("❌ Exact Match Fail");
  }
}

testExact().catch(console.error);
