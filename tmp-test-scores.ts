import { processQuery, buildIndexedQuestion } from './src/lib/engine/pipeline';
import { QUESTION_INDEX } from './src/data/questions/index';
import { rankCandidates } from './src/lib/engine/scoring';

async function run() {
  try {
    const q = processQuery("C'est quoi un trou noir ?");
    const index = QUESTION_INDEX.map(buildIndexedQuestion);
    const ranked = rankCandidates(q, index);
    
    console.log("TOP 3 CANDIDATES:");
    for (let i = 0; i < 3; i++) {
      if (ranked[i]) {
         console.log(`\nRank ${i+1}: ${ranked[i].id}`);
         console.log(JSON.stringify(ranked[i].score, null, 2));
         const item = index.find(x => x.id === ranked[i].id);
         console.log("Question phrasing: ", item?.question);
         console.log("Tokens in candidate:", item?.tokens);
         console.log("Phrases in candidate:", item?.phrases);
      }
    }
  } catch(e) { console.error(e); }
}
run();
