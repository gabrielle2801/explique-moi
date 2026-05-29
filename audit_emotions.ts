import * as fs from 'fs';
import * as path from 'path';

const chunksDir = path.join(__dirname, 'src/data/questions/chunks/emotions_societe');
const forbiddenWords = [
    "mensonge", "vérité", "bien", "mal", "faute", "instable",
    "physiologique", "organisme", "gestion", "sécurité", "psychologique", "moral"
];

function countWords(str: string) {
    // Basic word count splitting by spaces/apostrophes after removing punctuation
    const cleanStr = str.replace(/[.,!?;\(\)\[\]"]/g, ' ').replace(/'/g, "' ");
    return cleanStr.split(/\s+/).filter(w => w.length > 0).length;
}

function checkLimits(filePath: string) {
    const content = fs.readFileSync(filePath, 'utf-8');
    const fileName = path.basename(filePath);

    // Naive extraction of answers
    const answersRegex = /answers:\s*{([^}]+)}/g;
    let match;
    let itemIndex = 1;
    let errors = 0;

    let totalItems = 0;

    // We will evaluate the module to get actual object if possible, but regex is safer if ts-node isn't compiling it properly.
    // Better: let's use a quick require/import if possible, or just parse carefully.
}

async function runAudit() {
    const files = fs.readdirSync(chunksDir).filter(f => f.endsWith('.ts') && f !== 'index.ts');

    let totalErrors = 0;

    for (const file of files) {
        let fileErrors = 0;
        const filePath = path.join(chunksDir, file);

        // We'll dynamically import the file
        // To avoid TS compilation issues with direct require, we read and eval or just import
        let moduleContent;
        try {
            // using exact extraction
            const fileContent = fs.readFileSync(filePath, 'utf-8');
            const itemsMatch = fileContent.match(/export const [A-Za-z0-9_]+: QuestionItem\[\] = (\[[\s\S]*\]);/);
            if (!itemsMatch) continue;

            // This is a naive eval, risky if complex but here we just have simple objects
            // let's do regex matching for answers since it's simpler and safer
            const regex5 = /5:\s*"([^"]+)"/g;
            const regex6 = /6:\s*"([^"]+)"/g;
            const regex7 = /7:\s*"([^"]+)"/g;
            const regex8 = /8:\s*"([^"]+)"/g;

            const checkMatches = (regex: RegExp, limit: number, age: number) => {
                const matches = [...fileContent.matchAll(regex)];
                matches.forEach((m, idx) => {
                    const text = m[1];
                    const words = countWords(text);
                    if (words > limit) {
                        console.log(`[${file}] Item ${idx + 1} - Age ${age} dépasse la limite (${words} au lieu de ${limit}) : "${text}"`);
                        fileErrors++;
                    }

                    // Check forbidden words
                    const lowerText = text.toLowerCase();
                    forbiddenWords.forEach(fw => {
                        // match whole word only
                        const fwRegex = new RegExp(`\\b${fw}\\b`, 'i');
                        if (fwRegex.test(lowerText)) {
                            console.log(`[${file}] Item ${idx + 1} - Age ${age} contient le mot interdit "${fw}" : "${text}"`);
                            fileErrors++;
                        }
                    });
                });
                return matches.length;
            };

            const count5 = checkMatches(/5:\s*"([^"]+)"/g, 12, 5);
            const count6 = checkMatches(/6:\s*"([^"]+)"/g, 13, 6);
            const count7 = checkMatches(/7:\s*"([^"]+)"/g, 14, 7);
            const count8 = checkMatches(/8:\s*"([^"]+)"/g, 15, 8);

            if (count5 !== 20 || count6 !== 20 || count7 !== 20 || count8 !== 20) {
                console.log(`[${file}] Nombre d'items incorrect : 5:${count5}, 6:${count6}, 7:${count7}, 8:${count8}`);
                fileErrors++;
            }

            // Check activities
            const activities = [...fileContent.matchAll(/prompt:\s*"([^"]+)"/g)];
            if (activities.length !== 20) {
                console.log(`[${file}] Nombre d'activités incorrect: ${activities.length}`);
                fileErrors++;
            }

        } catch (e) {
            console.log(`Error parsing ${file}:`, e);
        }

        if (fileErrors === 0) {
            console.log(`✅ ${file} (20/20 items, contraintes OK)`);
        }
        totalErrors += fileErrors;
    }

    console.log(`\n============ AUDIT TERMINE ============`);
    console.log(`Total d'erreurs détectées : ${totalErrors}`);
    if (totalErrors === 0) {
        console.log(`Score : 100/100. Parfait.`);
    } else {
        console.log(`Des corrections sont nécessaires.`);
    }
}

runAudit();
