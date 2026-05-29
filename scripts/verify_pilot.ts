
import { PILOT_DATA, PilotItem } from './data/objets_pilot';
import * as fs from 'fs';
import * as path from 'path';

// --- Configuration ---
const FORBIDDEN_PATTERNS = [
    /REPLACE_ME/i,
    /LOREM IPSUM/i,
    /TODO/i,
    /A DEFINIR/i,
    /A COMPLETER/i,
    /Pourquoi .* existe/i,
    /C'est fascinant/i,
    /Il est utile/i,
    /objet \d+/i,
    /cuisine \d+/i
];

const UNSAFE_KEYWORDS = [
    /\bfour\b/i, /\bbougie\b/i, /\ballumette\b/i, /\bfeu\b/i, /\bgaz\b/i, /\bcouteau\b/i,
    /\bprise\b/i, /\bsecteur\b/i, /\bjavel\b/i, /\bboire\b/i, /\bgoûter\b/i, /\bavaler\b/i,
    /\btoucher\b/i
];

const ALLOWED_SUBTHEMES = [
    "objets_cuisine",
    "objets_salle_de_bain",
    "objets_maison",
    "objets_ecole",
    "objets_materiaux",
    "objets_electricite",
    "objets_recyclage",
    "objets_vetements",
    "objets_outils",
    "objets_securite"
];

const VALID_ACTIVITY_TYPES = ["discussion", "observation", "mini-defi", "dessin"];

const REQUIRED_COUNT = 200;
const SUBTHEMES_COUNT = 10;
const ITEMS_PER_SUBTHEME = 20;

// Angle Regex Classifiers based on templates
const ANGLE_REGEX = {
    definition: [
        /^Qu'est-ce qu'un/i,
        /^Comment expliquer un/i,
        /^À quoi reconnaît-on un/i,
        /^Que veut dire le mot/i,
        /^Qu'est-ce que c'est, un/i,
        /c'est quoi exactement \?$/i,
        /^C'est quoi un/i // fallback old pattern just in case, but we want new ones
    ],
    usage: [
        /^À quoi sert un/i,
        /^Quand utilise-t-on un/i,
        /^Pourquoi utilise-t-on un/i,
        /^Dans quelles situations un/i,
        /^Comment un.*nous aide/i,
        /^Pourquoi a-t-on inventé/i
    ],
    comparison: [
        /^Quelle différence entre/i,
        /ça sert à la même chose \?$/i,
        /^Pourquoi on choisit un.*plutôt/i,
        /^Qu'est-ce qui change entre/i,
        /^Lequel est le mieux pour/i,
        /ne se ressemblent pas \?$/i
    ],
    consequence: [
        /^Que se passe-t-il si/i,
        /^Qu'est-ce qui peut arriver si/i,
        /^À quoi voit-on que/i
    ],
    context: [
        /^Où trouve-t-on souvent/i,
        /^Qui utilise/i,
        /^Pourquoi faut-il faire attention avec/i,
        /^Quelles règles simples pour/i,
        /^Quand est-ce une bonne idée d'utiliser/i,
        /^Comment range-t-on/i
    ]
};

function getAngle(question: string): string | null {
    for (const [angle, regexes] of Object.entries(ANGLE_REGEX)) {
        for (const regex of regexes) {
            if (regex.test(question)) return angle;
        }
    }
    return null;
}

function verifyPilotData() {
    console.log("Starting Pilot Data Verification with Strict Diversity & Safety...");

    // Globals check disabled here as we trust verify_pilot.ts to read generated files not source? 
    // Wait, we need to read the GENERATED chunks. The previous verify read PILOT_DATA source.
    // The requirement says "Regenerate ONLY... (chunks)".
    // So we should verify the CHUNKS.

    // Let's iterate over generated files in src/data/questions/chunks/objets_quotidien/
    const chunksDir = path.join(process.cwd(), 'src', 'data', 'questions', 'chunks', 'objets_quotidien');

    if (!fs.existsSync(chunksDir)) {
        console.error(`❌ Chunks directory not found: ${chunksDir}`);
        process.exit(1);
    }

    const files = fs.readdirSync(chunksDir).filter(f => f.endsWith('.ts'));
    let totalItems = 0;
    let errors = 0;

    if (files.length !== SUBTHEMES_COUNT) {
        console.error(`❌ Incorrect number of chunk files: ${files.length}/${SUBTHEMES_COUNT}`);
        errors++;
    }

    files.forEach(file => {
        const filePath = path.join(chunksDir, file);
        const content = fs.readFileSync(filePath, 'utf8');

        // B. Encoding Check (Hard Fail)
        if (content.includes('\ufffd')) {
            console.error(`❌ [${file}] Found replacement character ()`);
            errors++;
        }
        if (/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(content)) {
            console.error(`❌ [${file}] Found control characters`);
            errors++;
        }

        // Parse content to get items (Hacky JSON parse from TS export)
        // We look for "export .* = (\[.*\]);"
        // This is fragile but works for generated files which are strict JSON-like
        const match = content.match(/QuestionItem\[\] = (\[[\s\S]*?\]);\s*export/);

        let items: any[] = [];
        if (match && match[1]) {
            try {
                // Determine if we need to quote keys? generated files have quoted keys.
                // But generates valid JS object literal or JSON? 
                // generate_pilot.ts uses JSON.stringify(questions, null, 4). So it is valid JSON.
                items = JSON.parse(match[1]);
            } catch (e) {
                console.error(`❌ [${file}] Failed to parse JSON content: ${e}`);
                errors++;
                return;
            }
        } else {
            console.error(`❌ [${file}] Could not extract array from file content.`);
            errors++;
            return;
        }

        // C. Count per subtheme
        if (items.length !== ITEMS_PER_SUBTHEME) {
            console.error(`❌ [${file}] Invalid item count: ${items.length} (expected 20)`);
            errors++;
        }

        const angleCounts: Record<string, number> = {
            definition: 0, usage: 0, comparison: 0, consequence: 0, context: 0
        };

        const starterPatterns = new Set<string>();

        items.forEach((item: any, index: number) => {
            totalItems++;

            // D. Answer Keys Check (5, 6, 7, 8)
            const requiredAges = ["5", "6", "7", "8"];
            requiredAges.forEach(age => {
                if (!item.answers || !item.answers[age]) {
                    console.error(`❌ [${file}][${item.id}] Missing answer for Age ${age}`);
                    errors++;
                } else if (item.answers[age].length < 5) {
                    console.error(`❌ [${file}][${item.id}] Answer Age ${age} too short`);
                    errors++;
                } else {
                    // Forbidden in answers
                    FORBIDDEN_PATTERNS.forEach(p => {
                        if (p.test(item.answers[age])) {
                            console.error(`❌ [${file}][${item.id}] Forbidden pattern in answer: ${p}`);
                            errors++;
                        }
                    });
                }
            });

            // E. Diversity / Angles
            const angle = getAngle(item.question);
            if (angle) {
                angleCounts[angle]++;
            } else {
                console.error(`❌ [${file}][${item.id}] Unrecognized Angle for question: "${item.question}"`);
                errors++;
            }

            // Capture starter (first 3 words)
            const starter = item.question.split(' ').slice(0, 3).join(' ').toLowerCase();
            starterPatterns.add(starter);

            // F. Safety in Activity
            if (item.activity) {
                if (!VALID_ACTIVITY_TYPES.includes(item.activity.type)) {
                    console.error(`❌ [${file}][${item.id}] Invalid activity type: ${item.activity.type}`);
                    errors++;
                }

                UNSAFE_KEYWORDS.forEach(bad => {
                    if (bad.test(item.activity.prompt)) {
                        console.error(`❌ [${file}][${item.id}] Unsafe keyword in activity: ${bad} ("${item.activity.prompt}")`);
                        errors++;
                    }
                });
            }
        });

        // Verify Quotas
        const EXPECTED_ANGLE_COUNT = 4;
        Object.entries(angleCounts).forEach(([angle, count]) => {
            if (count !== EXPECTED_ANGLE_COUNT) {
                console.error(`❌ [${file}] Angle '${angle}' count mismatch: ${count} (expected ${EXPECTED_ANGLE_COUNT})`);
                errors++;
            }
        });

        // Verify Variety
        if (starterPatterns.size < 5) {
            console.error(`❌ [${file}] Low diversity of starters: only ${starterPatterns.size} unique patterns.`);
            errors++;
        }
    });

    if (totalItems !== REQUIRED_COUNT) {
        console.error(`❌ Total items mismatch: ${totalItems}/${REQUIRED_COUNT}`);
        errors++;
    }

    if (errors > 0) {
        console.error(`\n❌ Verification FAILED with ${errors} errors.`);
        process.exit(1);
    } else {
        console.log(`\n✅ Verification PASSED! All ${totalItems} items in ${files.length} chunks are valid.`);
        process.exit(0);
    }
}

verifyPilotData();
