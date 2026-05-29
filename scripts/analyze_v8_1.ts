import * as fs from 'fs';
import * as path from 'path';

const CHUNKS_DIR = path.join(__dirname, '../src/data/questions/chunks');
const REPORT_FILE = path.join(__dirname, '../audit_v8_1_report.json');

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

const abstractMarkers = ['concept', 'phénomène', 'théorie', 'système', 'processus', 'mécanisme', 'principe', 'définition', 'structure', 'fonctionnement'];
const connectors = ['parce que', 'donc', 'ainsi', 'cependant', 'néanmoins', 'en effet', 'car', 'or', 'puisque', 'pourtant'];
const driftPatterns = [/ est un /i, / est une /i, /C'est un/i, /C'est une/i, /On appelle/i, / on dit /i];

function countWords(str: string) { return str ? str.split(/[\s,.'’]+/).filter(w => w.length > 0).length : 0; }
function countSentences(str: string) { return str ? str.split(/[.!?]+(?=\s|$)/).filter(s => s.trim().length > 0).length : 0; }
function countLongWords(str: string) { return str ? str.split(/[\s,.'’]+/).filter(w => w.length >= 9).length : 0; }

function getWords(str: string) {
    return str ? str.toLowerCase().split(/[\s,.'’?!()]+/).filter(w => w.length > 3) : [];
}

function jaccard(a: string[], b: string[]) {
    const setA = new Set(a);
    const setB = new Set(b);
    let intersection = 0;
    for (const elem of setA) if (setB.has(elem)) intersection++;
    const union = setA.size + setB.size - intersection;
    return union === 0 ? 0 : intersection / union;
}

interface FileMetrics {
    file: string;
    cat: string;
    score: number;
    impact: number;
    metrics: any;
    top_issues: string[];
    top_rules: string[];
    gain: number;
}

const filesData: FileMetrics[] = [];

for (const file of allFiles) {
    const fileName = path.basename(file);
    const catName = path.basename(path.dirname(file));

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

    let overlong5y = 0;
    let longWordsTotal = 0;
    let abstractTotal = 0;
    let connectorsTotal = 0;
    let openers = new Set<string>();
    let verbs = new Map<string, number>();
    let totalItems = items.length || 1;
    let driftItems = 0;
    let tokenOverlap = 0;

    const itemDocs: string[][] = [];

    items.forEach(it => {
        // sentences
        ['5', '6', '7', '8'].forEach(age => {
            const txt = (it.answers && it.answers[age]) || "";
            const words = countWords(txt);
            if (age === '5' && words > 10) overlong5y++;
            if (age === '6' && words > 18) overlong5y++;
        });

        const txt5 = (it.answers && it.answers['5']) || "";
        longWordsTotal += countLongWords(txt5);

        abstractMarkers.forEach(m => { if (txt5.toLowerCase().includes(m)) abstractTotal++; });
        connectors.forEach(m => { if (txt5.toLowerCase().includes(m)) connectorsTotal++; });

        if (it.question) {
            const firstWord = it.question.split(/[\s,.'’]+/)[0]?.toLowerCase();
            if (firstWord) openers.add(firstWord);

            let isDrift = false;
            driftPatterns.forEach(p => { if (p.test(it.question) || p.test(txt5)) isDrift = true; });
            if (isDrift || countWords(txt5) > 15) driftItems++;
        }

        if (it.activity && it.activity.prompt) {
            const firstVerb = it.activity.prompt.split(/[\s,.'’]+/)[0]?.toLowerCase();
            if (firstVerb) verbs.set(firstVerb, (verbs.get(firstVerb) || 0) + 1);

            const qWords = getWords(it.question);
            const pWords = getWords(it.activity.prompt);
            tokenOverlap += jaccard(qWords, pWords);
        }

        itemDocs.push(getWords(it.question + " " + txt5));
    });

    let redundancyPairs = 0;
    let redundancyClusters = 0;
    const simMatrix = [];
    for (let i = 0; i < itemDocs.length; i++) {
        for (let j = i + 1; j < itemDocs.length; j++) {
            const s = jaccard(itemDocs[i], itemDocs[j]);
            if (s >= 0.4) { // lowered from 0.72 because jaccard on small text is strict
                redundancyPairs++;
            }
        }
    }
    if (redundancyPairs >= 3) redundancyClusters = 1;

    // Scores
    let s_concept = 5 - (driftItems > 4 ? 2 : 0) - (redundancyClusters > 0 ? 1 : 0);
    let s_cognitive = 5 - (overlong5y / totalItems) * 5;
    let topVerbMix = 0;
    for (const count of verbs.values()) if (count > topVerbMix) topVerbMix = count;
    let s_variety = 5 - (totalItems - openers.size) * 0.1 - (topVerbMix > 5 ? 2 : 0);
    let avgOverlap = totalItems > 0 ? tokenOverlap / totalItems : 0;
    let s_activity = 5 - (avgOverlap < 0.05 ? 2 : 0); // low alignment
    let s_science = 5 - (driftItems > 5 && catName === 'espace' ? 1 : 0);
    let s_inclusivity = 5;
    let s_coherence = 5;
    let s_uniqueness = 5 - redundancyPairs;

    [s_concept, s_cognitive, s_variety, s_activity, s_science, s_inclusivity, s_coherence, s_uniqueness].forEach(v => Math.max(0, Math.min(5, v)));

    let totalScore = Math.round(s_concept + s_cognitive + s_variety + s_activity + s_science + s_inclusivity + s_coherence + s_uniqueness);
    if (totalScore < 0) totalScore = 0; if (totalScore > 40) totalScore = 40;

    let impact = (40 - totalScore) + (redundancyClusters > 0 ? 8 : 0) + (driftItems >= 3 ? 6 : 0) + ((overlong5y / totalItems) > 0.2 ? 4 : 0);

    let top_issues = [];
    let top_rules = [];
    let expectedGain = 0;

    if (driftItems > 2) { top_issues.push('High encyclopedic drift patterns'); top_rules.push('R1'); expectedGain += 3; }
    if ((overlong5y / totalItems) > 0.2) { top_issues.push('Answers 5y too long/abstract'); top_rules.push('R2', 'R3'); expectedGain += 4; }
    if (openers.size < 5) { top_issues.push('Low question opener variety'); top_rules.push('R4'); expectedGain += 2; }
    if (topVerbMix > 5) { top_issues.push('Repetitive prompt verbs'); top_rules.push('R5'); expectedGain += 2; }
    if (redundancyPairs > 2) { top_issues.push('Semantic redundancy clusters'); top_rules.push('R7'); expectedGain += 3; }
    if (avgOverlap < 0.05) { top_issues.push('Activity/Question mismatch'); top_rules.push('R6'); expectedGain += 2; }
    if (connectorsTotal > totalItems * 0.5) { top_issues.push('High connector density'); top_rules.push('R12'); expectedGain += 2; }
    if (top_issues.length === 0) top_issues.push('Minor coherence tuning');

    filesData.push({
        file: fileName, cat: catName, score: totalScore, impact, top_issues: top_issues.slice(0, 3), top_rules: [...new Set(top_rules)].slice(0, 3), gain: Math.min(12, expectedGain),
        metrics: { overlong5y, driftItems, redundancyPairs, abstractTotal }
    });
}

filesData.sort((a, b) => b.impact - a.impact);

const out = {
    backlog: filesData.slice(0, 25),
    allStats: filesData
};

fs.writeFileSync(REPORT_FILE, JSON.stringify(out, null, 2));
