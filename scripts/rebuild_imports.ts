
import * as fs from 'fs';
import * as path from 'path';

const CHUNKS_DIR = path.join(process.cwd(), 'src', 'data', 'questions', 'chunks');
const OUTPUT_FILE = path.join(CHUNKS_DIR, '_imports.ts');

async function main() {
    console.log("🔄 Rebuilding _imports.ts...");

    if (!fs.existsSync(CHUNKS_DIR)) {
        console.error("No chunks directory found.");
        return;
    }

    const categories = fs.readdirSync(CHUNKS_DIR).filter(d => {
        const fullPath = path.join(CHUNKS_DIR, d);
        return fs.statSync(fullPath).isDirectory();
    });

    const imports: string[] = [];

    for (const cat of categories) {
        const catDir = path.join(CHUNKS_DIR, cat);
        const files = fs.readdirSync(catDir).filter(f => f.endsWith('.ts'));

        for (const file of files) {
            const basename = path.basename(file, '.ts');
            // Key is the subTheme (filename without extension)
            // Path is relative to _imports.ts which is in CHUNKS_DIR
            imports.push(`    "${basename}": () => import('./${cat}/${basename}'),`);
        }
    }

    const fileContent = `const CHUNK_IMPORTS: Record<string, () => Promise<any>> = {
${imports.join('\n')}
};

export default CHUNK_IMPORTS;
`;

    fs.writeFileSync(OUTPUT_FILE, fileContent);
    console.log(`✅ Generated _imports.ts with ${imports.length} entries.`);
    console.log(`💾 Saved to ${OUTPUT_FILE}`);
}

main().catch(console.error);
