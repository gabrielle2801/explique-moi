const fs = require('fs');
const path = 'scripts/data/objets_pilot.ts';
let content = fs.readFileSync(path, 'utf8');

// 1. Fix known encoding issues
// Fix 'oeufs'
content = content.replace(/ ?ufs/g, 'oeufs');
// Fix 'Écris' and 'SÉCURITÉ' (0 -> É)
content = content.replace(/0/g, 'É');

// 2. Remove control characters (except newline/tab)
// range \x00-\x09, \x0b-\x0c, \x0e-\x1f
content = content.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, '');

// 3. Remove Replacement Character  if any remain
// Recheck closely to ensure we don't break anything else, but  shouldn't be valid.
content = content.replace(//g, ''); 

    // 4. Handle "experience" activities
    // The user wants to avoid "experience". We'll map them to "observation" or "discussion".
    // We'll log the replacements to be sure.
    let experienceCount = 0;
content = content.replace(/type:\s*"experience"/g, (match) => {
    experienceCount++;
    return 'type: "observation"'; // Default safest replacement
});

console.log(`Replaced ${experienceCount} occurrences of "experience".`);

fs.writeFileSync(path, content, 'utf8');
console.log('File repaired.');
