import { findBestMatchUx } from '../src/lib/questions';

const doNotRegressSafely = [
  "origine précipitation d'eau",
  "mécanisme respiration aquatique",
  "comment le sang circule",
  "chien halète"
];

const mustNotBecomeAbsurd = [
  "origine de l'univers",
  "comment ça marche",
  "d'où ça vient",
  "naissance des etoiles",
  "mecanisme du soleil"
];

async function run() {
  console.log("=== Doivent rester améliorés ===");
  for (const q of doNotRegressSafely) {
    const res = await findBestMatchUx(q);
    console.log(`"${q}" -> ${res.type}`);
    if (res.type === 'DIRECT_ANSWER') console.log(`  Match: ${res.match?.question}`);
  }
  
  console.log("\n=== Ne doivent pas devenir absurdes (AMBIGUITY ou FALLBACK attendus) ===");
  for (const q of mustNotBecomeAbsurd) {
    const res = await findBestMatchUx(q);
    console.log(`"${q}" -> ${res.type}`);
    if (res.type === 'DIRECT_ANSWER') console.log(`  🚨 ERREUR ABSURDE EXPECTED FALLBACK, GOT Match: ${res.match?.question}`);
  }
}

run().catch(console.error);
