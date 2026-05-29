import * as fs from 'fs';
import * as path from 'path';

const SRC_DIR = path.join(__dirname, '../src/data/questions');
const EXPORT_PATH = path.join(SRC_DIR, 'export.json');
const DATA_PATH = path.join(SRC_DIR, 'data.json');
const INDEX_PATH = path.join(SRC_DIR, 'index.ts');

function run() {
    const rawData = fs.readFileSync(EXPORT_PATH, 'utf-8');
    const items = JSON.parse(rawData);

    const indexMeta = [];
    const itemsWithIds = items.map((item: any, i: number) => {
        // Generate a simple, stable ID
        const formatStr = item.subTheme ? item.subTheme.replace(/\\s+/g, "_") : item.category;
        item.id = `${formatStr}_${i}`;

        indexMeta.push({
            id: item.id,
            category: item.category,
            subTheme: item.subTheme,
            keywords: item.keywords || [],
            isSensitive: !!item.isSensitive
        });

        return item;
    });

    // Save the new data file
    fs.writeFileSync(DATA_PATH, JSON.stringify(itemsWithIds, null, 2));

    // Save the new index.ts
    const indexContent = `// Auto-generated from export.json
import { Category } from './types';

export interface QuestionMeta {
  id: string;
  category: Category;
  subTheme: string;
  keywords: string[];
  isSensitive?: boolean;
}

export const QUESTION_INDEX: QuestionMeta[] = ${JSON.stringify(indexMeta, null, 2)};
`;

    fs.writeFileSync(INDEX_PATH, indexContent);

    console.log("Integration complete:");
    console.log("- Created src/data/questions/data.json with generated IDs.");
    console.log("- Rebuilt src/data/questions/index.ts. Total items:", indexMeta.length);
}

run();
