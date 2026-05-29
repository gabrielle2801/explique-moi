import * as fs from 'fs';
import * as path from 'path';

const SRC_DIR = path.join(__dirname, '../src/data/questions');
const EXPORT_PATH = path.join(SRC_DIR, 'export.json');
const CHUNKS_DIR = path.join(SRC_DIR, 'chunks');

function run() {
    const rawData = fs.readFileSync(EXPORT_PATH, 'utf-8');
    const items = JSON.parse(rawData);

    const indexMeta: any[] = [];
    const groupedBySubTheme: Record<string, any[]> = {};

    // Group items
    items.forEach((item: any, i: number) => {
        // Generate an ID similar to how we did before (subTheme_index)
        const subThemeRaw = item.subTheme || 'unknown';
        const subTheme = subThemeRaw.replace(/\\s+/g, "_");
        item.id = `${subTheme}_${i}`;

        indexMeta.push({
            id: item.id,
            category: item.category,
            subTheme: item.subTheme,
            question: item.question,
            keywords: item.keywords || [],
            isSensitive: !!item.isSensitive
        });

        if (!groupedBySubTheme[subTheme]) {
            groupedBySubTheme[subTheme] = [];
        }
        groupedBySubTheme[subTheme].push(item);
    });

    // Re-create the chunk files architecture
    // First clear old chunks except maybe _imports.ts which we will overwrite anyway
    for (const [subTheme, themeItems] of Object.entries(groupedBySubTheme)) {
        if (!themeItems.length) continue;

        const category = themeItems[0].category.replace(/\\s+/g, "_");
        const categoryDir = path.join(CHUNKS_DIR, category);

        if (!fs.existsSync(categoryDir)) {
            fs.mkdirSync(categoryDir, { recursive: true });
        }

        const chunkPath = path.join(categoryDir, `${subTheme}.ts`);
        const fileContent = `import { QuestionItem } from "../../types";

const questions: QuestionItem[] = ${JSON.stringify(themeItems, null, 2)};

export default questions;
`;
        fs.writeFileSync(chunkPath, fileContent);
    }

    // Rewrite index.ts
    const indexPath = path.join(SRC_DIR, 'index.ts');
    const indexContent = `// Auto-generated 
import { Category } from './types';

export interface QuestionMeta {
  id: string;
  category: Category;
  subTheme: string;
  question: string;
  keywords: string[];
  isSensitive?: boolean;
}

export const QUESTION_INDEX: QuestionMeta[] = ${JSON.stringify(indexMeta, null, 2)};
`;
    fs.writeFileSync(indexPath, indexContent);

    console.log(`Successfully generated chunks for ${Object.keys(groupedBySubTheme).length} subThemes.`);
    console.log(`Rebuilt index.ts with ${indexMeta.length} items.`);
}

run();
