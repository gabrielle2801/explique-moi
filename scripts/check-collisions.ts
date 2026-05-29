import { normalize } from "../src/lib/questions";
import { QUESTION_INDEX } from "../src/data/questions/index";

async function checkCollisions() {
  const normalizedMap = new Map<string, typeof QUESTION_INDEX[0][]>();
  let totalNormalizedKeys = 0;
  
  for (const q of QUESTION_INDEX) {
    if (!q.question) continue;
    const norm = normalize(q.question);
    if (!norm) continue;
    
    if (!normalizedMap.has(norm)) {
      normalizedMap.set(norm, []);
      totalNormalizedKeys++;
    }
    normalizedMap.get(norm)!.push(q);
  }

  let collisionsSum = 0;
  const collisionDetails: any[] = [];

  for (const [norm, items] of normalizedMap.entries()) {
    if (items.length > 1) {
      collisionsSum++;
      collisionDetails.push({
        normalizedKey: norm,
        items: items.map(i => ({
          id: i.id,
          question: i.question,
          category: i.category,
          subTheme: i.subTheme
        }))
      });
    }
  }

  console.log(`1. Nombre total de clés normalisées : ${totalNormalizedKeys}`);
  console.log(`2. Nombre de collisions détectées : ${collisionsSum}`);
  if (collisionsSum > 0) {
    console.log(`3. Détail des collisions éventuelles :`);
    console.log(JSON.stringify(collisionDetails, null, 2));
  } else {
    console.log(`3. Détail des collisions éventuelles : Aucune.`);
  }
}

checkCollisions().catch(console.error);
