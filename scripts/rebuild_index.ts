
import * as fs from 'fs';
import * as path from 'path';
import { QuestionItem } from '../src/data/questions/types';

const CHUNKS_DIR = path.join(process.cwd(), 'src', 'data', 'questions', 'chunks');
const OUTPUT_FILE = path.join(process.cwd(), 'src', 'data', 'questions', 'index.ts');

async function main() {
    console.log("🔄 Rebuilding QUESTION_INDEX via dynamic imports...");

    if (!fs.existsSync(CHUNKS_DIR)) {
        console.error("No chunks directory found.");
        return;
    }

    const indexItems: any[] = [];
    const categories = fs.readdirSync(CHUNKS_DIR).filter(d => {
        const fullPath = path.join(CHUNKS_DIR, d);
        return fs.statSync(fullPath).isDirectory();
    });

    for (const cat of categories) {
        const catDir = path.join(CHUNKS_DIR, cat);
        const files = fs.readdirSync(catDir).filter(f => f.endsWith('.ts'));

        for (const file of files) {
            const filePath = path.join(catDir, file);
            console.log(`   - Processing ${cat}/${file}...`);

            try {
                // Dynamic import
                // We need a relative path from the script execution context or absolute path?
                // imports in node with 'tsx' should handle absolute paths if we use pathToFileURL or just absolute path
                // But let's try importing by relative path from this script location. 
                // Script is in /scripts. Data is in ../src/data/...
                const relativeImportPath = `../src/data/questions/chunks/${cat}/${file}`;
                const mod = await import(relativeImportPath);

                let questions: QuestionItem[] = [];

                // Heuristic to find the array export
                if (Array.isArray(mod.default)) {
                    questions = mod.default;
                } else {
                    const found = Object.values(mod).find(v => Array.isArray(v) && v.length > 0 && (v[0] as any).id);
                    if (found) {
                        questions = found as QuestionItem[];
                    }
                }

                if (questions.length === 0) {
                    console.warn(`⚠️  Warning: No questions found in ${file}`);
                    continue;
                }

                for (const q of questions) {
                    indexItems.push({
                        id: q.id,
                        question: q.question,
                        category: q.category,
                        subTheme: q.subTheme,
                        keywords: q.keywords,
                        isSensitive: q.isSensitive
                    });
                }

            } catch (e) {
                console.error(`❌ Failed to import/process ${cat}/${file}:`, e);
            }
        }
    }

    console.log(`✅ Indexing complete. Found ${indexItems.length} questions.`);

    const fileContent = `import { Category } from './types';

export interface QuestionMeta {
  id: string;
  category: Category;
  subTheme: string;
  keywords: string[];
  isSensitive?: boolean;
  question: string;
}

export const QUESTION_INDEX: QuestionMeta[] = ${JSON.stringify(indexItems, null, 1)} as any;
`;

    fs.writeFileSync(OUTPUT_FILE, fileContent);
    console.log(`💾 Saved to ${OUTPUT_FILE}`);
}

main().catch(console.error);
