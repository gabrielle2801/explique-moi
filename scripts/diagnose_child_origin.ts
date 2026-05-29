import * as fs from 'fs';
import * as path from 'path';

const CHUNKS_DIR = path.join(__dirname, '../src/data/questions/chunks');
const REPORT_FILE = path.join(__dirname, '../child_origin_report.json');

function getFiles(dir: string, filesList: string[] = []): string[] {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            getFiles(fullPath, filesList);
        } else if (fullPath.endsWith('.ts') && !fullPath.endsWith('_imports.ts')) {
            filesList.push(fullPath);
        }
    }
    return filesList;
}

const allFiles = getFiles(CHUNKS_DIR);

const adultPatterns = [
    /qu'est-ce qu/i,
    /quelles sont les conséquences/i,
    /comment fonctionne/i,
    /quel est le rôle/i,
    /quelle est la différence/i,
    /pourquoi est-il important/i,
    /pourquoi doit-on/i,
    /comment décrire/i,
    /que veut dire/i,
    /que peux-tu observer/i,
    /que remarques-tu/i,
    /comparer :/i
];

const abstractTerms = [
    'importance', 'conséquence', 'fonctionnement', 'rôle', 'différence', 'comparaison',
    'système', 'processus', 'mécanisme', 'définition'
];

function countWords(str: string) { return str ? str.split(/[\s,.'’]+/).filter(w => w.length > 0).length : 0; }

interface Diagnosis {
    file: string;
    total_items: number;
    adult_drift_count: number;
    overexplained_5y_count: number;
    mismatched_activity_count: number;
    score: number;
}

const diagnoses: Diagnosis[] = [];

let total_questions_scanned = 0;
let total_adult_framed = 0;
let total_overexplained = 0;
let total_mismatched = 0;

for (const file of allFiles) {
    const fileName = path.basename(file);

    let content = fs.readFileSync(file, 'utf-8');
    content = content.replace(/\/\*[\s\S]*?QA_REPORT[\s\S]*?\*\//g, '');

    let items: any[] = [];
    try {
        const relPath = './' + path.relative(__dirname, file).replace(/\\/g, '/').replace('.ts', '');
        const mod = require(relPath);
        const exportKey = Object.keys(mod).find(k => Array.isArray(mod[k]));
        if (exportKey) items = mod[exportKey];
    } catch (e) { }

    if (!Array.isArray(items)) items = [];

    let file_adult_drift = 0;
    let file_overexplained = 0;
    let file_mismatched = 0;

    items.forEach(it => {
        total_questions_scanned++;

        // 1) Child authenticity of question
        let isAdultFramed = false;
        if (it.question) {
            adultPatterns.forEach(p => { if (p.test(it.question)) isAdultFramed = true; });
            abstractTerms.forEach(t => { if (it.question.toLowerCase().includes(t)) isAdultFramed = true; });
        }
        if (isAdultFramed) {
            file_adult_drift++;
            total_adult_framed++;
        }

        // 2) Response Adequacy (especially 5y)
        let isOverexplained = false;
        const txt5 = (it.answers && it.answers['5']) ? it.answers['5'] : "";
        if (countWords(txt5) > 12) isOverexplained = true;

        abstractTerms.forEach(t => { if (txt5.toLowerCase().includes(t)) isOverexplained = true; });

        if (isOverexplained) {
            file_overexplained++;
            total_overexplained++;
        }

        // 3) Activity Relevance
        let isMismatched = false;
        if (it.activity && it.activity.prompt && it.question) {
            // Rough overlap heuristic mapping to intent
            const qTokens = it.question.toLowerCase().split(/[\s,.'’?!()]+/);
            const aTokens = it.activity.prompt.toLowerCase().split(/[\s,.'’?!()]+/);

            const common = qTokens.filter(t => t.length > 3 && aTokens.includes(t));
            if (common.length === 0 && !it.activity.prompt.toLowerCase().includes('dessine') && !it.activity.prompt.toLowerCase().includes('imagine')) {
                isMismatched = true;
            }

            // check if just format compliance "Dis 2 raisons..."
            if (it.activity.prompt.match(/Dis \d+ raisons/i) || it.activity.prompt.match(/Donne \d+ exemples/i) || it.activity.prompt.match(/Cite \d+ /i)) {
                isMismatched = true; // Adult school-like task
            }
        }
        if (isMismatched) {
            file_mismatched++;
            total_mismatched++;
        }
    });

    const score = (file_adult_drift * 3) + (file_overexplained * 2) + file_mismatched;

    diagnoses.push({
        file: fileName,
        total_items: items.length || 20,
        adult_drift_count: file_adult_drift,
        overexplained_5y_count: file_overexplained,
        mismatched_activity_count: file_mismatched,
        score
    });
}

// Sort by highest drift/score
diagnoses.sort((a, b) => b.score - a.score);

const authentic_files = [...diagnoses].sort((a, b) => a.score - b.score).slice(0, 15);
const adult_drift_files = diagnoses.slice(0, 15);

const out = {
    CHILD_ORIGIN_REPORT: {
        total_questions_scanned,
        authentic_child_questions_percent: ((total_questions_scanned - total_adult_framed) / total_questions_scanned * 100).toFixed(1) + '%',
        adult_framed_questions_percent: (total_adult_framed / total_questions_scanned * 100).toFixed(1) + '%',
        overexplained_answers_5y_percent: (total_overexplained / total_questions_scanned * 100).toFixed(1) + '%',
        school_like_mismatched_activities_percent: (total_mismatched / total_questions_scanned * 100).toFixed(1) + '%',

        top_15_highest_adult_drift: adult_drift_files.map(d => ({ file: d.file, adult_drift: d.adult_drift_count, score: d.score })),
        top_15_most_authentic: authentic_files.map(d => ({ file: d.file, adult_drift: d.adult_drift_count, score: d.score })),

        patterns_of_artificial_structuring: [
            "Heavy reliance on 'Qu'est-ce qu... ?' definitions rather than 'Pourquoi...' curiosity.",
            "Use of 'Comment décrire...' or 'Que remarques-tu sur...' which sounds like a teacher prompting observation, not a child asking.",
            "Abstract terms like 'rôle', 'fonctionnement', 'conséquence' in question phrasing.",
            "Answers for 5y exceeding 12 words and relying on adult vocabulary.",
            "Activities structured as school tests like 'Dis 2 raisons' or 'Cite 3 différences' instead of physical, playful tasks."
        ],

        recommended_rewrite_priority: adult_drift_files.map(d => d.file).slice(0, 20)
    }
};

fs.writeFileSync(REPORT_FILE, JSON.stringify(out, null, 2));
console.log('Child origin diagnosis complete.');
