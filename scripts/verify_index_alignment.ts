import { normalizeText } from '../src/lib/engine/normalize';
import { QUESTION_INDEX } from '../src/data/questions/index';
import * as fs from 'fs';
import * as path from 'path';
import { pathToFileURL } from 'url';

async function verify() {
  console.log("🔍 Verifying Index Alignment...");
  
  const chunksDir = path.resolve(process.cwd(), 'src/data/questions/chunks');
  const chunkFiles = getChunkFiles(chunksDir);
  
  const datasetItems: any[] = [];
  for (const file of chunkFiles) {
    try {
      const fileUrl = pathToFileURL(file).href;
      const mod = await import(fileUrl);
      const items = mod.default || mod;
      if (Array.isArray(items)) {
         datasetItems.push(...items);
      }
    } catch (e) {
      console.error(`Error loading ${file}:`, e);
    }
  }

  const indexMap = new Map();
  QUESTION_INDEX.forEach(q => indexMap.set(q.id, q));

  const errors: string[] = [];
  const normalizedKeys = new Map<string, string[]>();

  datasetItems.forEach(item => {
    const indexed = indexMap.get(item.id);
    
    // 1. Missing item
    if (!indexed) {
      errors.push(`❌ Missing from index: ${item.id} ("${item.question.slice(0, 50)}...")`);
      return;
    }

    // 2. Missing question text
    if (!indexed.question) {
      errors.push(`❌ Index entry for ${item.id} has no question text.`);
    }

    // 3. Collision tracking
    const norm = normalizeText(item.question);
    if (!normalizedKeys.has(norm)) normalizedKeys.set(norm, []);
    normalizedKeys.get(norm)!.push(item.id);
  });

  // 4. Report Collisions
  normalizedKeys.forEach((ids, norm) => {
    if (ids.length > 1) {
      errors.push(`❌ Collision: Normalized question "${norm}" is shared by [${ids.join(', ')}]`);
    }
  });

  const missingCount = errors.filter(e => e.includes('Missing')).length;
  const coverage = datasetItems.length > 0 ? ((datasetItems.length - missingCount) / datasetItems.length) * 100 : 0;
  
  console.log(`📊 Coverage: ${coverage.toFixed(2)}%`);
  console.log(`📦 Dataset: ${datasetItems.length} | 📑 Index: ${QUESTION_INDEX.length}`);

  if (errors.length > 0) {
    console.error(`\n❌ Found ${errors.length} alignment errors:`);
    errors.slice(0, 20).forEach(e => console.error(e));
    if (errors.length > 20) console.error(`... and ${errors.length - 20} more.`);
    process.exit(1);
  }

  console.log("✅ Index is 100% aligned and collision-free.");
}

function getChunkFiles(dir: string): string[] {
  const results: string[] = [];
  if (!fs.existsSync(dir)) return [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results.push(...getChunkFiles(filePath));
    } else if (file.endsWith('.ts') && file !== '_imports.ts' && file !== 'index.ts' && file !== 'types.ts') {
      results.push(filePath);
    }
  });
  return results;
}

verify().catch(err => {
  console.error(err);
  process.exit(1);
});
