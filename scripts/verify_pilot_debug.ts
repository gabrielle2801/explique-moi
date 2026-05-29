
import * as fs from 'fs';
import * as path from 'path';

const CHUNKS_DIR = path.join(process.cwd(), 'src', 'data', 'questions', 'chunks', 'objets_quotidien');
const BANNED_REGEX = [
    /Pourquoi .* existe/i,
    /C'est fascinant/i,
    /Il est utile\./i,
    /\b\d+\b/
];
const BAD_GRAMMAR = [
    /\bun cuisine\b/i, /\ble cuisine\b/i,
    /\bune four\b/i, /\bla four\b/i,
    /\bune frigo\b/i, /\bla frigo\b/i,
    /\bun chaise\b/i, /\ble chaise\b/i,
    /\bl'congélateur\b/i, /\bl'batteur\b/i // checking for bad heuristic
];

async function verify() {
    console.log("🔍 Verifying objets_cuisine ONLY...");
    const file = "objets_cuisine.ts";
    const content = fs.readFileSync(path.join(CHUNKS_DIR, file), 'utf-8');
    const jsonMatch = content.match(/const .* = (\[.*\]);/s);
    if (!jsonMatch) { console.error("Bad JSON"); return; }

    const questions = JSON.parse(jsonMatch[1]);
    let totalErrors = 0;

    for (const q of questions) {
        // Regex
        const texts = [q.question, ...Object.values(q.answers)];
        for (const text of texts) {
            for (const reg of BANNED_REGEX) {
                if (reg.test(text as string)) {
                    console.log(`[REGEX] ${q.id}: ${text}`);
                    totalErrors++;
                }
            }
            for (const gram of BAD_GRAMMAR) {
                if (gram.test(text as string)) {
                    console.log(`[GRAMMAR] ${q.id}: ${text}`);
                    totalErrors++;
                }
            }
        }
        // Count
        if (q.keywords.length < 4) {
            console.log(`[KEYWORDS] ${q.id} count=${q.keywords.length}`);
            totalErrors++;
        }
    }
    console.log(`Total Errors: ${totalErrors}`);
}
verify().catch(console.error);
