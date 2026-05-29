import { QUESTION_INDEX } from './src/data/questions/index';
import { loadQuestionById } from './src/data/questions/loader';

async function runStats() {
  const total = QUESTION_INDEX.length;
  const categories = new Set<string>();
  const subthemes = new Set<string>();
  
  const countByCat: Record<string, number> = {};
  const countBySubtheme: Record<string, number> = {};
  
  const missingIds: any[] = [];
  const missingAges: any[] = [];
  const emptyQuestions: any[] = [];
  const missingActivities: any[] = [];
  
  const ids = new Set<string>();
  const duplicates = new Set<string>();

  for (const qMeta of QUESTION_INDEX) {
    categories.add(qMeta.category);
    if (qMeta.subTheme) subthemes.add(qMeta.subTheme);
    
    countByCat[qMeta.category] = (countByCat[qMeta.category] || 0) + 1;
    if (qMeta.subTheme) {
      countBySubtheme[qMeta.subTheme] = (countBySubtheme[qMeta.subTheme] || 0) + 1;
    }
    
    if (!qMeta.id) missingIds.push(qMeta);
    else if (ids.has(qMeta.id)) duplicates.add(qMeta.id);
    else ids.add(qMeta.id);

    const q = await loadQuestionById(qMeta.id);
    if (!q) continue;
    
    if (!q.question || q.question.trim() === '') emptyQuestions.push(q);
    
    const ans = q.answers as Record<string, string>;
    if (!ans || !ans.age_5 || !ans.age_6 || !ans.age_7 || !ans.age_8) {
      missingAges.push(q);
    }
    
    // Type QuestionItem uses singular "activity" not "activities"
    if (!q.activity || !q.activity.title) missingActivities.push(q);
  }

  console.log('--- GLOBAL STATS ---');
  console.log(`Total questions: ${total}`);
  console.log(`Total categories: ${categories.size}`);
  console.log(`Total subthemes: ${subthemes.size}`);
  
  console.log('\n--- PER CATEGORY ---');
  for (const [cat, count] of Object.entries(countByCat)) {
    console.log(`${cat}: ${count}`);
  }
  
  console.log('\n--- STRUCTURAL INTEGRITY ---');
  console.log(`Missing IDs: ${missingIds.length}`);
  console.log(`Duplicated IDs: ${duplicates.size}`);
  console.log(`Empty/No Question: ${emptyQuestions.length}`);
  console.log(`Missing Age Keys: ${missingAges.length}`);
  console.log(`Missing Activities: ${missingActivities.length}`);
}

runStats();
