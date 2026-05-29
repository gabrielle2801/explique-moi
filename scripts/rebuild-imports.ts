import * as fs from 'fs';
import * as path from 'path';

const CHUNKS_DIR = path.join(__dirname, '../src/data/questions/chunks');
const IMPORTS_FILE = path.join(CHUNKS_DIR, '_imports.ts');

function run() {
    const categories = fs.readdirSync(CHUNKS_DIR, { withFileTypes: true })
        .filter(dirent => dirent.isDirectory())
        .map(dirent => dirent.name);

    let importsContent = `import { QuestionItem } from '../types';

export const CHUNK_IMPORTS: Record<string, () => Promise<any>> = {
`;

    categories.forEach(category => {
        const catDir = path.join(CHUNKS_DIR, category);
        const files = fs.readdirSync(catDir).filter(f => f.endsWith('.ts'));

        files.forEach(file => {
            const subTheme = file.replace('.ts', '');
            importsContent += `  "${subTheme}": () => import('./${category}/${file}').then(m => m.default || m),\n`;
        });
    });

    importsContent += `};
export default CHUNK_IMPORTS;
`;

    fs.writeFileSync(IMPORTS_FILE, importsContent);
    console.log('Successfully rebuilt _imports.ts');
}

run();
