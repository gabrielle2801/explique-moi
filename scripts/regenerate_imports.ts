
import fs from 'fs';
import path from 'path';

const CHUNKS_DIR = path.join(process.cwd(), 'src', 'data', 'questions', 'chunks');
const OUTPUT_FILE = path.join(CHUNKS_DIR, '_imports.ts');

async function regenerateImports() {
    console.log("Scanning chunks directory...");

    const categories = fs.readdirSync(CHUNKS_DIR).filter(f => {
        return fs.statSync(path.join(CHUNKS_DIR, f)).isDirectory();
    });

    let importMapping = `const CHUNK_IMPORTS: Record<string, () => Promise<{ default?: any } | any>> = {\n`;

    for (const category of categories) {
        const catDir = path.join(CHUNKS_DIR, category);
        const files = fs.readdirSync(catDir).filter(f => f.endsWith('.ts'));

        for (const file of files) {
            const subTheme = file.replace('.ts', '');
            // Key format: category|subTheme
            // Import path: ./category/subTheme
            importMapping += `  "${category}|${subTheme}": () => import("./${category}/${subTheme}"),\n`;
        }
    }

    importMapping += `};\n\nexport default CHUNK_IMPORTS;`;

    fs.writeFileSync(OUTPUT_FILE, importMapping);
    console.log(`Regenerated _imports.ts with ${importMapping.split('\n').length - 4} entries.`);
}

regenerateImports();
