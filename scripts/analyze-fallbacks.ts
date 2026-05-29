import * as fs from 'fs';

const results = JSON.parse(fs.readFileSync('./eval_results.json', 'utf8'));
const fallbacks = results.details.filter((d: any) => d.isFallback);

fallbacks.forEach((f: any) => {
    console.log(`Query: "${f.query}" | Score: ${f.score} | Tokens: ${f.tokens.join(', ')}`);
});
