import { findBestMatchUx } from '../src/lib/questions';

const toTest = [
  "jouer à minecraft",
  "qui a gagné le match",
  "politique du pays",
  "voiture télécommandée",
  "ordinateur de jeu",
  "pourquoi le ciel est bleu",
  "bah c'est quoi le hoquet",
  "poisson respirer eau",
  "argent de poche",
  "télécharger un jeu"
];

async function run() {
  for (const q of toTest) {
    const res = await findBestMatchUx(q);
    console.log(`"${q}" -> ${res.type}`);
    if (res.type === 'DIRECT_ANSWER') {
      console.log(`  Match: ${res.match?.question}`);
    }
  }
}

run().catch(console.error);
