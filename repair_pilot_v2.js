const fs = require('fs');
const path = 'scripts/data/objets_pilot.ts';
let content = fs.readFileSync(path, 'utf8');

// Replacements
content = content.replace(/\ufffd\s?ufs/g, 'oeufs');
content = content.replace(/\ufffd0cris/g, 'Ecris'); // Using 'Ecris' to be safe, or 'Écris'
content = content.replace(/S\ufffd0CURIT\ufffd0/g, 'SECURITE'); // Using 'SECURITE' to be safe
content = content.replace(/S\ufffd0CURIT\ufffd/g, 'SECURITE'); // Variant

// Remove remaining  or control chars
content = content.replace(/\ufffd/g, '');
content = content.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, '');

// Replace 'experience' with 'observation'
let count = 0;
content = content.replace(/type:\s*"experience"/g, (match) => {
    count++;
    return 'type: "observation"';
});
console.log(`Replaced ${count} "experience" activities.`);

fs.writeFileSync(path, content, 'utf8');
console.log('Fixed encoding and activities.');
