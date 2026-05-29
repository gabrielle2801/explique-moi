import { findBestMatchUx } from '../src/lib/questions';
import * as fs from 'fs';

const queries = [
  // Animals
  "Pourquoi le chien renifle par terre ?",
  "Est-ce que les chats voient la nuit ?",
  "Pourquoi les oiseaux volent ?",
  "Comment les poissons respirent ?",
  "Pourquoi les lions rugissent ?",
  "Comment les abeilles font du miel ?",
  "Pourquoi les girafes ont un long cou ?",
  "Le requin perd-il ses dents ?",
  "Pourquoi les fourmis marchent en ligne ?",
  "Comment les papillons naissent ?",
  
  // Dinosaurs / History
  "Pourquoi les dinosaures ne sont plus là ?",
  "Comment les gros dinosaures marchaient ?",
  "C'est quoi un fossile ?",
  "Pourquoi le T-Rex était méchant ?",
  "Comment on construisait les pyramides ?",
  "Qui était Toutânkhamon ?",
  "Pourquoi les chevaliers avaient des armures ?",
  "C'est quoi un château fort ?",
  "Pourquoi les hommes préhistoriques vivaient dans des grottes ?",
  
  // Science / Nature
  "Pourquoi le ciel est bleu ?",
  "Comment se forme un arc-en-ciel ?",
  "Pourquoi il pleut ?",
  "C'est quoi un éclair ?",
  "Pourquoi la neige est blanche ?",
  "Comment les volcans explosent ?",
  "Pourquoi la mer est salée ?",
  "C'est quoi une étoile filante ?",
  "Pourquoi la Lune change de forme ?",
  "Comment les plantes mangent ?",
  
  // Body
  "A quoi sert le cerveau ?",
  "Pourquoi le coeur bat ?",
  "Comment on respire ?",
  "Pourquoi on a des os ?",
  "Comment la peau cicatrise ?",
  "Pourquoi on cligne des yeux ?",
  "A quoi servent les oreilles ?",
  "Pourquoi on doit dormir ?",
  "Pourquoi on a de la fièvre ?",
  
  // Emotions / Society
  "Pourquoi on est en colère ?",
  "C'est quoi avoir peur ?",
  "Pourquoi on pleure quand on est triste ?",
  "Pourquoi il faut partager ?",
  "C'est quoi un ami ?",
  "Pourquoi on va à l'école ?",
  
  // Technology / Everyday
  "Comment marche internet ?",
  "C'est quoi un ordinateur ?",
  "Comment les avions volent ?",
  "Pourquoi les bateaux flottent ?",
  "Comment on fait l'électricité ?",
  "Pourquoi le verre est transparent ?"
];

async function runAudit() {
  const results = [];
  for (const q of queries) {
    try {
      const res = await findBestMatchUx(q, true);
      const top1Item = res.type === 'DIRECT_ANSWER' ? res.match : (res.suggestions?.[0]);
      
      results.push({
        query: q,
        type: res.type,
        top1: top1Item?.question || "None",
        top1Id: top1Item?.id || "None",
        score: res.debug?.candidates?.[0]?.score.final || 0,
        isFallback: res.type === 'FALLBACK',
        isAmbiguity: res.type === 'AMBIGUITY',
        reason: res.debug?.reason, // MatchDebugReport reason
        top3: (res.suggestions || res.debug?.candidates?.slice(0, 3) || []).map((c: any) => c.id || c.match?.id)
      });
    } catch (e) {
      console.error(`Error for query "${q}":`, e);
    }
  }
  
  if (!fs.existsSync('tmp')) fs.mkdirSync('tmp');
  fs.writeFileSync('tmp/audit_results_before.json', JSON.stringify(results, null, 2));
  
  const total = results.length;
  const direct = results.filter(r => r.type === 'DIRECT_ANSWER').length;
  const fallback = results.filter(r => r.type === 'FALLBACK').length;
  const ambiguity = results.filter(r => r.type === 'AMBIGUITY').length;
  
  console.log(`\n--- Audit Baseline ---`);
  console.log(`Total Queries: ${total}`);
  console.log(`Direct Answers: ${direct} (${((direct/total)*100).toFixed(1)}%)`);
  console.log(`Ambiguity: ${ambiguity} (${((ambiguity/total)*100).toFixed(1)}%)`);
  console.log(`Fallback: ${fallback} (${((fallback/total)*100).toFixed(1)}%)`);
}

runAudit().catch(console.error);
