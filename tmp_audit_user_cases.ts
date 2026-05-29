import { findBestMatchUx } from './src/lib/questions';
import * as fs from 'fs';

async function runAudit() {
  const testCases = [
    "Pourquoi il pleut ?",
    "Pourquoi les avions volent ?",
    "Comment on respire ?",
    "C’est quoi un trou noir ?",
    "blablabla asdf"
  ];

  const results = [];

  for (const query of testCases) {
    const res = await findBestMatchUx(query, true);
    
    results.push({
      query,
      type: res.type,
      questionReturned: res.type === "DIRECT_ANSWER" ? res.match.question : null,
      suggestions: res.type !== "DIRECT_ANSWER" ? res.suggestions.map(s => s.question) : [],
      expandedTokens: res.debug?.query?.expandedTokens || [],
      reason: res.debug?.reason || null
    });
  }

  fs.writeFileSync('tmp_audit_results.json', JSON.stringify(results, null, 2));
}

runAudit().catch(console.error);
