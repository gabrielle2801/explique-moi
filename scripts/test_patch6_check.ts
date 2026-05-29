import { findBestMatchUx } from '../src/lib/questions';

async function test() {
  const query = "naissance des étoiles";
  const result = await findBestMatchUx(query);
  console.log("Query:", query);
  console.log("Result Type:", result.type);
  if (result.type === 'DIRECT_ANSWER') {
    console.log("Match:", result.match.question);
  } else if (result.type === 'AMBIGUITY') {
    console.log("Reason:", result.debug?.reason || result.reason);
    console.log("Top matches:", result.suggestions.map(s => s.question));
  }
  
  const queries = [
    "avion vole",
    "terre ronde",
    "chat ronron",
    "pourquoi le ciel est bleu",
    "poisson respirer eau",
    "bah c'est quoi le hoquet",
    "dormir",
    "jouer à minecraft"
  ];
  
  for (const q of queries) {
    const res = await findBestMatchUx(q);
    console.log(`\nQuery: "${q}" -> ${res.type}`);
    if (res.type === 'DIRECT_ANSWER') console.log(`  Match: ${res.match.question}`);
    if (res.type === 'AMBIGUITY') console.log(`  Reason: ${res.debug?.reason || res.reason}`);
  }
}

test();
