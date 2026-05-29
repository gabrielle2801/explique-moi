
import * as fs from 'fs';
import * as path from 'path';

const CHUNKS_DIR = path.join(__dirname, '../src/data/questions/chunks');

const CATEGORIES = [
    "animaux", "corps_humain", "objets_quotidien", "sciences",
    "nature_meteo", "espace", "technologies", "plantes",
    "transports", "emotions_societe", "histoire", "geographie_cultures"
];

function getRandomQuestions(category: string, count: number) {
    const catDir = path.join(CHUNKS_DIR, category);
    if (!fs.existsSync(catDir)) return [];

    const files = fs.readdirSync(catDir).filter(f => f.endsWith('.ts'));
    const allQuestions: any[] = [];

    for (const file of files) {
        const content = fs.readFileSync(path.join(catDir, file), 'utf-8');
        // Hacky regex parse to avoid importing modules
        const match = content.match(/export const .*? = (\[[\s\S]*?\]);/);
        if (match) {
            try {
                const json = JSON.parse(match[1]);
                allQuestions.push(...json);
            } catch (e) {
                // ignore
            }
        }
    }

    // Shuffle and pick
    const shuffled = allQuestions.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

console.log("=== GENERATED CONTENT SAMPLES ===\n");

for (const cat of CATEGORIES) {
    console.log(`\n--- ${cat.toUpperCase()} ---`);
    const samples = getRandomQuestions(cat, 5);
    samples.forEach((q, i) => {
        console.log(`[${i + 1}] ${q.question}`);
        console.log(`    (5 ans): ${q.answers[5]}`);
        console.log(`    (8 ans): ${q.answers[8]}`);
        console.log(`    Activity: (${q.activity.type}) ${q.activity.prompt}`);
        if (q.isSensitive) console.log(`    [SENSITIVE] Parent: ${q.parentAnswer}`);
    });
}
