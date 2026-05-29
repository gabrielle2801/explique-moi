const fs = require('fs');
const path = 'scripts/data/objets_pilot.ts';
const content = fs.readFileSync(path, 'utf8');

const lines = content.split('\n');
let found = 0;

console.log('Scanning for encoding issues...');

lines.forEach((line, index) => {
    // Check for Replacement Character 
    if (line.includes('\ufffd')) {
        console.log(`Line ${index + 1}: Found `);
        found++;
    }
    // Check for control characters (excluding newline/tab)
    // \x00-\x08, \x0B-\x0C, \x0E-\x1F
    // \x1C is File Separator
    const controlChars = /[\x00-\x08\x0b\x0c\x0e-\x1f]/g;
    let match;
    while ((match = controlChars.exec(line)) !== null) {
        console.log(`Line ${index + 1}: Found control char code ${match[0].charCodeAt(0)} at pos ${match.index}`);
        found++;
    }
});

if (found === 0) {
    console.log('No encoding issues found.');
} else {
    console.log(`Found ${found} issues.`);
}
