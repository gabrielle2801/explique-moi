
import * as fs from 'fs';
import * as path from 'path';

const IMPORTS_FILE = path.join(process.cwd(), 'src', 'data', 'questions', 'chunks', '_imports.ts');

async function main() {
    console.log("🔧 Fixing _imports.ts paths...");

    if (!fs.existsSync(IMPORTS_FILE)) {
        console.error("File not found:", IMPORTS_FILE);
        return;
    }

    let content = fs.readFileSync(IMPORTS_FILE, 'utf-8');

    // Replace ./chunks/ with ./
    const fixed = content.replace(/\.\/chunks\//g, './');

    if (fixed === content) {
        console.log("No changes needed.");
    } else {
        fs.writeFileSync(IMPORTS_FILE, fixed);
        console.log("✅ Fixed paths in _imports.ts");
    }
}

main().catch(console.error);
