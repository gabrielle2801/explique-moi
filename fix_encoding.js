const fs = require('fs');
const path = 'scripts/data/objets_pilot.ts';
const content = fs.readFileSync(path, 'utf8');
// Convert the string which was wrongly read as ANSI back to bytes (latin1), then interpret as UTF-8
const fixed = Buffer.from(content, 'binary').toString('utf8');
fs.writeFileSync(path, fixed, 'utf8');
console.log('Fixed encoding');
