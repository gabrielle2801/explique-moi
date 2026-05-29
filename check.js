const fs = require('fs');
const content = fs.readFileSync('c:\\Users\\Xavier\\.gemini\\antigravity\\scratch\\explique-moi\\src\\data\\questions\\chunks\\emotions_societe\\emotions_societe_peur.ts', 'utf8');

const regex = /id:\s*"([^"]+)"[^]*?answers:\s*\{\s*5:\s*"([^"]+)",\s*6:\s*"([^"]+)",\s*7:\s*"([^"]+)",\s*8:\s*"([^"]+)"\s*\}/g;
let match;
let finalIssues = [];

while ((match = regex.exec(content)) !== null) {
    const id = match[1];
    const ans = [match[2], match[3], match[4], match[5]];
    const badWordsRegex = /\b(faut|doit|doivent|oblige|obéir|obeir|soumission|bien|mieux|meilleur|toujours|jamais)\b/i;

    const wordCount = (str) => str.split(/[\s'’]+/).filter(w => w.length > 0 && w !== '?').length;

    let issues = [];
    if (wordCount(ans[0]) > 12) issues.push(`5y > 12 (${wordCount(ans[0])}w)`);
    if (wordCount(ans[3]) > 15) issues.push(`8y > 15 (${wordCount(ans[3])}w)`);

    ans.forEach((a, i) => {
        let age = i + 5;
        if (badWordsRegex.test(a)) {
            issues.push(`${age}y bad word match: ${a.match(badWordsRegex)[0]}`);
        }
        // sentence check
        let sentences = a.match(/[^\.!\?]+[\.!\?]+/g) || [];
        if (sentences.length > 1) {
            issues.push(`${age}y > 1 sentence (${sentences.length} sentences)`);
        }
    });

    if (issues.length > 0) {
        finalIssues.push({
            id,
            issues,
            "5": ans[0],
            "6": ans[1],
            "7": ans[2],
            "8": ans[3]
        });
    }
}

fs.writeFileSync('c:\\Users\\Xavier\\.gemini\\antigravity\\scratch\\explique-moi\\check_results.json', JSON.stringify(finalIssues, null, 2), 'utf8');
