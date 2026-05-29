import { QuestionItem, Category } from './types';
import { QUESTION_INDEX, QuestionMeta } from './index';

// This map will be populated by the generation script.
// It maps "category|subTheme" to a dynamic import function.
import CHUNK_IMPORTS from './chunks/_imports';
export { CHUNK_IMPORTS };

export function normalize(str: string): string {
  return str
    .toLowerCase()
    .replace(/œ/g, "oe")
    .replace(/’/g, "'")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/['?.,!]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function getMetaById(id: string): QuestionMeta | undefined {
  return QUESTION_INDEX.find(q => q.id === id);
}

export function searchByKeywords(queryKeywords: string[], limit: number = 10): QuestionMeta[] {
  const normalizedQuery = queryKeywords.map(normalize).filter(k => k.length > 2);
  if (normalizedQuery.length === 0) return [];

  return QUESTION_INDEX
    .map(item => {
      let score = 0;
      const normKeywords = item.keywords.map(k => normalize(k));

      normalizedQuery.forEach(q => {
        if (normKeywords.some(k => k.includes(q))) {
          score += 1;
        }
      });

      return { item, score };
    })
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(r => r.item);
}

export async function loadQuestionById(id: string): Promise<QuestionItem | null> {
  const meta = getMetaById(id);
  if (!meta) return null;

  try {
    const loaderFn = CHUNK_IMPORTS[meta.subTheme];
    if (loaderFn) {
      const moduleObj = await loaderFn();
      const items: QuestionItem[] = moduleObj.default || moduleObj;
      return items.find((q: QuestionItem) => q.id === id) || null;
    }

    // Fallback load completely
    const fs = await import('fs');
    const path = await import('path');
    const dataPath = path.join(process.cwd(), 'src/data/questions/data.json');
    const dataContent = fs.readFileSync(dataPath, 'utf-8');
    const items = JSON.parse(dataContent);
    return items.find((q: QuestionItem) => q.id === id) || null;
  } catch (e) {
    console.error(`Failed to load data.json`, e);
    return null;
  }
}


export async function getRandomQuestion(filters?: { category?: Category }): Promise<QuestionItem | null> {
  let candidates = QUESTION_INDEX;
  if (filters?.category) {
    candidates = candidates.filter(q => q.category === filters.category);
  }

  if (candidates.length === 0) return null;

  const randomMeta = candidates[Math.floor(Math.random() * candidates.length)];
  return loadQuestionById(randomMeta.id);
}
