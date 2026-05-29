import * as fs from 'fs';
import * as path from 'path';

const files = [
    'objets_electricite.ts',
    'objets_outils.ts',
    'objets_materiaux.ts',
    'objets_recyclage.ts',
    'objets_securite.ts'
];

const basePath = path.join(__dirname, '../src/data/questions/chunks/objets_quotidien');
let output = '';

for (const file of files) {
    const fullPath = path.join(basePath, file);
    const content = fs.readFileSync(fullPath, 'utf8');
    output += `---FILE_START: src/data/questions/chunks/objets_quotidien/${file}---\n\`\`\`ts\n${content}\n\`\`\`\n\n`;
}

const outputPath = path.join(__dirname, '../deliverables_v9_3.txt');
fs.writeFileSync(outputPath, output, 'utf8');
console.log(`Saved deliverables to ${outputPath}`);
