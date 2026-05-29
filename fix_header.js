const fs = require('fs');
const path = 'scripts/data/objets_pilot.ts';
const buffer = fs.readFileSync(path);
const start = buffer.indexOf('export');
if (start === -1) {
    console.error('Could not find "export" in file');
    process.exit(1);
}
console.log(`Found export at index ${start}. Stripping preceding bytes.`);
const newBuffer = buffer.slice(start);
fs.writeFileSync(path, newBuffer);
console.log('Fixed header');
