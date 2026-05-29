import { findBestMatchUx } from '../src/lib/questions';

export function cleanVocalUX(text: string): string {
  return text.toLowerCase()
    .replace(/s'il te pla[iî]t/g, "")
    .replace(/est-ce que/g, "")
    .replace(/est ce que/g, "")
    .replace(/je veux savoir/g, "")
    .replace(/comment faire pour/g, "")
    .replace(/dis moi/g, "")
    .replace(/\b(euh|bah|ouais|genre|ben|alors)\b/g, "")
    .replace(/tu peux me dire/g, "")
    .replace(/je me demandais/g, "")
    .replace(/je demandais/g, "")
    .replace(/en fait/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const safeQueries = [
  "dormir",
  "manger",
  "voir",
  "tracteur",
  "ordinateur",
  "ça fait quoi",
  "politique du pays",
  "voiture télécommandée"
];

async function testSafe() {
  console.log("=== SAFE QUERIES TEST ===");
  for (const q of safeQueries) {
    const cleanQ = cleanVocalUX(q);
    const res = await findBestMatchUx(cleanQ, true);
    console.log(`Query: "${q}" -> Cleaned: "${cleanQ}"`);
    console.log(`UX Mode: ${res.type}`);
    if (res.type === 'DIRECT_ANSWER') {
        console.log(`Match: ${res.match?.question}`);
    }
    console.log(`---`);
  }
}

testSafe().catch(console.error);
