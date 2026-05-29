import { findBestMatchUx } from './src/lib/questions';

async function auditQueries() {
  const queries = [
    "A quoi servent les oreilles ?",
    "A quoi servent les ongles ?",
    "Comment les poissons respirent ?",
    "Comment naissent les îles ?",
    "Comment le papillon nait ?"
  ];

  for (const q of queries) {
    console.log(`\n--- Query: "${q}" ---`);
    const res = await findBestMatchUx(q, true);
    
    if (res.debug && res.debug.candidates) {
      if (res.debug.candidates.length === 0) {
        console.log("No candidates found.");
      } else {
        res.debug.candidates.slice(0, 5).forEach((c: any, i: number) => {
          console.log(`${i+1}. [${c.id}] ${c.question} (Score: ${c.score.final.toFixed(2)})`);
          if (c.score.bonuses && c.score.bonuses.length > 0) {
            console.log(`   Bonuses: ${c.score.bonuses.map((b: any) => `${b.name}(+${b.value})`).join(', ')}`);
          }
        });
      }
    } else if (res.type === "FALLBACK") {
      console.log("UX Mode: FALLBACK");
    }
  }
}

auditQueries().catch(console.error);
