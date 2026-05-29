import { findBestMatchUx } from '../src/lib/questions';

const mustFix = [
  "naissance des étoiles",
  "avion vole",
  "chat ronron",
  "terre ronde" // This should NOT be broken, wait, the user says "éviter DIRECT erroné" for terre ronde if there's no match. Wait, "terre ronde" is "Pourquoi la Terre est ronde?". So it's DIRECT valid !
];

const mustNotBreak = [
  "pourquoi le ciel est bleu",
  "poisson respirer eau",
  "bah c'est quoi le hoquet",
  "chien halète",
  "dormir",
  "jouer à minecraft"
];

async function run() {
  console.log("=== Cas à corriger obligatoirement ===");
  for (const q of mustFix) {
    const res = await findBestMatchUx(q);
    console.log(`"${q}" -> ${res.type}`);
    if (res.type === 'DIRECT_ANSWER') console.log(`  Match: ${res.match?.question}`);
  }
  
  console.log("\n=== Cas à ne pas casser ===");
  for (const q of mustNotBreak) {
    const res = await findBestMatchUx(q);
    console.log(`"${q}" -> ${res.type}`);
    if (res.type === 'DIRECT_ANSWER') console.log(`  Match: ${res.match?.question}`);
  }
}

run().catch(console.error);
