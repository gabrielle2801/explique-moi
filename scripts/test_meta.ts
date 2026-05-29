import { findBestMatchUx } from '../src/lib/questions';

async function testMeta() {
  const query = "appli sûre ?";
  const res = await findBestMatchUx(query, true);
  console.log(`Query: ${query}`);
  console.log(`Type: ${res.type}`);
  if (res.type === 'DIRECT_ANSWER' && res.match.id.startsWith('meta_')) {
    console.log("✅ Meta Interception Pass");
  } else {
    console.log("❌ Meta Interception Fail");
  }
}

testMeta().catch(console.error);
