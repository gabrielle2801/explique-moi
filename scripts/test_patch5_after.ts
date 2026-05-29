import { findBestMatchUx } from '../src/lib/questions';

const groupA = [
  "origine précipitation d'eau",
  "mécanisme respiration aquatique",
  "d'où viennent les bébés",
  "comment le sang circule",
  "chien halète",
  "pourquoi le chien respire fort"
];

const groupB = [
  "dormir",
  "tracteur",
  "jouer à minecraft",
  "voiture télécommandée",
  "bah c'est quoi le hoquet",
  "poisson respirer eau",
  "pourquoi le ciel est bleu"
];

async function run() {
  console.log("=== GROUP A (Amélioration attendue) ===");
  for (const q of groupA) {
    const res = await findBestMatchUx(q);
    console.log(`"${q}" -> ${res.type}`);
    if (res.type === 'DIRECT_ANSWER') console.log(`  Match: ${res.match?.question}`);
  }
  console.log("\n=== GROUP B (Non-régression) ===");
  for (const q of groupB) {
    const res = await findBestMatchUx(q);
    console.log(`"${q}" -> ${res.type}`);
  }
}

run().catch(console.error);
