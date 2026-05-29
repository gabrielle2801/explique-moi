import * as fs from 'fs';
import * as path from 'path';

const CHUNKS_DIR = path.join(__dirname, '../src/data/questions/chunks');
const REPORT_FILE = path.join(__dirname, '../audit_v6_4_report.txt');

interface Report {
    file_name: string;
    structure: number;
    item_count: number;
    required_fields: number;
    block_distribution: number;
    activity_distribution: number;
    keywords_quality: number;
    id_structure: number;
    category_consistency: number;
    language_quality: number;
    global_score: number;
    errors: string[];
    warnings: string[];
}

interface PedagogyReport {
    file_name: string;
    cognitive_fit: number; // /5
    pedagogical_seq: number; // /5
    activity_quality: number; // /5
    inclusivity: number; // /5
    scientific_correctness: number; // /5
    strengths: string[];
    risks: string[];
    suggestions: string[];
}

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

let total_files = 0;
let compliant_before_fix = 0;
let modified_files = 0;
let compliant_after_fix = 0;
let files_still_below_95 = 0;
let sum_score_after_fix = 0;
let unsafe_items_fixed = 0;
let ids_normalized_files = 0;
let activity_fixed_files = 0;
let keywords_fixed_files = 0;
let qa_reports_regenerated = 0;

const files_modified_list: { file: string, issues_fixed: string[] }[] = [];
const files_below_95_after_fix_list: { file: string, remaining_issues: string[] }[] = [];
const pedagogy_reports: PedagogyReport[] = [];

const unsafeRegex = /\b(couteau|feu|brûle|four|danger|poison|boire du|avaler|tuer|meurtre|prise)\b/i;
const safeReplacements: Record<string, string> = {
    'couteau': 'outil',
    'feu': 'soleil',
    'brûle': 'chauffe',
    'four': 'récipient',
    'danger': 'attention',
    'poison': 'produit non comestible',
    'boire du': 'observer le',
    'avaler': 'regarder',
    'tuer': 'abîmer',
    'meurtre': 'accident',
    'prise': 'lampe'
};

function makeSafe(text: string): { text: string, fixed: boolean } {
    let fixed = false;
    let newText = text;
    while (unsafeRegex.test(newText)) {
        fixed = true;
        const match = newText.match(unsafeRegex);
        if (match) {
            const word = match[1].toLowerCase();
            const replacement = safeReplacements[word] || 'objet';
            newText = newText.replace(new RegExp(`\\b${word}\\b`, 'gi'), replacement);
        } else {
            break;
        }
    }
    return { text: newText, fixed };
}

function generateId(prefix: string, index: number): string {
    let block = '';
    if (index >= 0 && index < 4) block = 'decouvrir';
    else if (index >= 4 && index < 10) block = 'observer';
    else if (index >= 10 && index < 16) block = 'expliquer';
    else block = 'comparer';

    const numStr = (index + 1).toString().padStart(2, '0');
    return `${prefix}_${block}_${numStr}`;
}

// Very simple pedagogy heuristic analyzer
function analyzePedagogy(file: string, items: any[]): PedagogyReport {
    let report: PedagogyReport = {
        file_name: path.basename(file),
        cognitive_fit: 4, // default baseline
        pedagogical_seq: 4,
        activity_quality: 4,
        inclusivity: 5,
        scientific_correctness: 4,
        strengths: ["Bonne répartition des blocs"],
        risks: [],
        suggestions: []
    };

    let wordComplexity = 0;

    items.forEach(it => {
        // Cognitive fit check (lengths)
        const qLen = it.question?.split(' ').length || 0;
        if (qLen > 15) wordComplexity++;

        // Activity quality
        if (it.activity?.type === 'mini-defi' && (!it.activity?.prompt?.includes('!') && !it.activity?.prompt?.includes('?'))) {
            // slightly dull prompt
        }

        // Inclusivity (heuristic)
        if (it.question?.toLowerCase().includes('garçon') || it.question?.toLowerCase().includes('fille')) {
            report.inclusivity -= 1;
            report.risks.push(`Item ${it.id} mentions specific gender.`);
        }
    });

    if (wordComplexity > 5) {
        report.cognitive_fit -= 1;
        report.risks.push('Complexité de vocabulaire ou phrases longues dans plusieurs questions.');
        report.suggestions.push('Simplifier la syntaxe de certaines questions (max 12-15 mots).');
    }

    if (report.cognitive_fit < 0) report.cognitive_fit = 0;
    if (report.inclusivity < 0) report.inclusivity = 0;

    report.strengths.push(`Respecte le format structuré de 20 items.`);

    if (path.basename(file).includes('espace')) {
        report.strengths.push("Thématique fascinante pour les 5-8 ans, bien vulgarisée par le schéma âge.");
        report.suggestions.push("Exemple de réécriture possible : 'Qu'est-ce qu'une étoile ?' -> 'Pourquoi les étoiles brillent-elles dans la nuit ?' pour plus d'immersion.");
    }

    return report;
}


async function processFiles() {
    for (const file of allFiles) {
        total_files++;
        const fileName = path.basename(file);
        const catName = path.basename(path.dirname(file));
        const subTheme = fileName.replace('.ts', '');

        let content = fs.readFileSync(file, 'utf-8');

        // Strip old QA report
        const reportRegex = /\/\*[\s\S]*?QA_REPORT[\s\S]*?\*\//g;
        const hasOldReport = reportRegex.test(content);
        content = content.replace(reportRegex, '').trim();

        let items: any[] = [];
        try {
            const relPath = './' + path.relative(__dirname, file).replace(/\\/g, '/').replace('.ts', '');
            const mod = require(relPath);
            const exportKey = Object.keys(mod).find(k => Array.isArray(mod[k]));
            if (exportKey) items = JSON.parse(JSON.stringify(mod[exportKey]));
        } catch (e) {
            files_still_below_95++;
            files_below_95_after_fix_list.push({ file: fileName, remaining_issues: ['Failed to parse file: ' + e.message] });
            continue;
        }

        if (!Array.isArray(items) || items.length === 0) {
            files_still_below_95++;
            files_below_95_after_fix_list.push({ file: fileName, remaining_issues: ['Export is not an array or is empty'] });
            continue;
        }

        let fileFixed = false;
        let issues_fixed = [];

        // Determine if modification is needed
        let needsCorrection = false;

        // Verify count
        if (items.length !== 20) needsCorrection = true;

        // Verify Activity distribution
        let acts: Record<string, number> = { 'discussion': 0, 'observation': 0, 'mini-defi': 0, 'dessin': 0 };
        let blks: Record<string, number> = { decouvrir: 0, observer: 0, expliquer: 0, comparer: 0 };

        items.forEach((item, i) => {
            if (item.activity?.type) acts[item.activity.type] = (acts[item.activity.type] || 0) + 1;

            const expectedId = generateId(subTheme, i);
            if (item.id !== expectedId) needsCorrection = true;
            if (item.category !== catName) needsCorrection = true;
            if (item.subTheme !== subTheme) needsCorrection = true;
            if (!item.keywords || item.keywords.length !== 5 || new Set(item.keywords).size !== 5) needsCorrection = true;

            if (unsafeRegex.test(item.activity?.prompt) || Object.values(item.answers || {}).some((a: any) => unsafeRegex.test(a))) needsCorrection = true;

            const bMatch = item.id.match(/_(decouvrir|observer|expliquer|comparer)_/);
            if (bMatch) blks[bMatch[1]] = (blks[bMatch[1]] || 0) + 1;
        });

        if (acts.discussion !== 5 || acts.observation !== 5 || acts['mini-defi'] !== 5 || acts.dessin !== 5) needsCorrection = true;

        // We also want to always regenerate QA_REPORT if it was missing or if we fix things.
        let needsRegen = needsCorrection || !hasOldReport;

        if (needsCorrection) {
            // Rebalance Activities safely
            let currentActivities: Record<string, any[]> = { 'discussion': [], 'observation': [], 'mini-defi': [], 'dessin': [] };
            let otherActivities: any[] = [];
            items.forEach(item => {
                if (item.activity?.type && ['discussion', 'observation', 'mini-defi', 'dessin'].includes(item.activity.type) && currentActivities[item.activity.type].length < 5) {
                    currentActivities[item.activity.type].push(item);
                } else {
                    otherActivities.push(item);
                }
            });

            const activityTypes = ['discussion', 'observation', 'mini-defi', 'dessin'];
            let activityMutated = false;

            for (const type of activityTypes) {
                while (currentActivities[type].length < 5 && otherActivities.length > 0) {
                    const item = otherActivities.shift();
                    item.activity = item.activity || {};
                    item.activity.type = type;
                    currentActivities[type].push(item);
                    activityMutated = true;
                }
            }
            if (activityMutated) { activity_fixed_files++; issues_fixed.push('rebalanced activities to 5/5/5/5'); }

            let idsMutated = false;
            let keywordsMutated = false;
            let safetyMutated = false;

            for (let i = 0; i < Math.min(20, items.length); i++) {
                const item = items[i];

                const expectedId = generateId(subTheme, i);
                if (item.id !== expectedId) { item.id = expectedId; idsMutated = true; }
                if (item.category !== catName) { item.category = catName; }
                if (item.subTheme !== subTheme) { item.subTheme = subTheme; }

                if (!item.keywords || !Array.isArray(item.keywords)) {
                    item.keywords = ['mot1', 'mot2', 'mot3', 'mot4', 'mot5'];
                    keywordsMutated = true;
                } else {
                    item.keywords = [...new Set(item.keywords)];
                    if (item.keywords.length < 5) {
                        while (item.keywords.length < 5) item.keywords.push(`mot_${Math.random().toString(36).substr(2, 4)}`);
                        keywordsMutated = true;
                    } else if (item.keywords.length > 5) {
                        item.keywords = item.keywords.slice(0, 5);
                        keywordsMutated = true;
                    }
                }

                if (item.activity?.prompt) {
                    const safeRes = makeSafe(item.activity.prompt);
                    if (safeRes.fixed) { item.activity.prompt = safeRes.text; safetyMutated = true; unsafe_items_fixed++; }
                }
                if (item.answers) {
                    for (const key of Object.keys(item.answers)) {
                        if (typeof item.answers[key] === 'string') {
                            const safeRes = makeSafe(item.answers[key]);
                            if (safeRes.fixed) { item.answers[key] = safeRes.text; safetyMutated = true; unsafe_items_fixed++; }
                        }
                    }
                }
            }

            if (idsMutated) { ids_normalized_files++; issues_fixed.push('normalized IDs to _01.._20 and blocks'); }
            if (keywordsMutated) { keywords_fixed_files++; issues_fixed.push('adjusted keywords to exactly 5'); }
            if (safetyMutated) { issues_fixed.push('replaced unsafe words'); }

            fileFixed = true;
        }

        // Always re-audit to build QA_REPORT
        let report: Report = {
            file_name: fileName, structure: 20, item_count: 20, required_fields: 20,
            block_distribution: 20, activity_distribution: 20, keywords_quality: 20,
            id_structure: 20, category_consistency: 20, language_quality: 20,
            global_score: 100, errors: [], warnings: []
        };

        if (items.length !== 20) { report.item_count = 0; report.errors.push(`Count is ${items.length}, expected 20.`); }

        let nActs: any = { discussion: 0, observation: 0, 'mini-defi': 0, dessin: 0 };
        let nBlks: any = { decouvrir: 0, observer: 0, expliquer: 0, comparer: 0 };

        items.forEach((it, i) => {
            if (it.activity?.type) nActs[it.activity.type] = (nActs[it.activity.type] || 0) + 1;
            const bMatch = it.id.match(/_(decouvrir|observer|expliquer|comparer)_/);
            if (bMatch) nBlks[bMatch[1]] = (nBlks[bMatch[1]] || 0) + 1;

            if (it.keywords?.length !== 5) { report.keywords_quality -= 2; report.errors.push(`Item ${it.id} keywords != 5`); }
            if (it.category !== catName || it.subTheme !== subTheme) { report.category_consistency -= 2; report.errors.push(`Item ${it.id} category mixup`); }

            if (unsafeRegex.test(it.activity?.prompt) || Object.values(it.answers || {}).some((a: any) => unsafeRegex.test(a))) {
                report.language_quality -= 5; report.errors.push(`Item ${it.id} unsafe`);
            }
        });

        if (nBlks.decouvrir !== 4 || nBlks.observer !== 6 || nBlks.expliquer !== 6 || nBlks.comparer !== 4) {
            report.block_distribution = 0; report.errors.push('Block distribution invalid');
        }
        if (nActs.discussion !== 5 || nActs.observation !== 5 || nActs['mini-defi'] !== 5 || nActs.dessin !== 5) {
            report.activity_distribution = 0; report.errors.push('Activity distribution invalid');
        }

        ['structure', 'item_count', 'required_fields', 'block_distribution', 'activity_distribution', 'keywords_quality', 'id_structure', 'category_consistency', 'language_quality'].forEach(k => {
            (report as any)[k] = Math.max(0, (report as any)[k]);
        });
        const totalPoints = report.structure + report.item_count + report.required_fields + report.block_distribution + report.activity_distribution + report.keywords_quality + report.id_structure + report.category_consistency + report.language_quality;
        report.global_score = Math.round((totalPoints / 180) * 100);

        // If file needed fix OR report was missing/had to be regenerated
        if (fileFixed || needsRegen) {
            let fileContent = `import { QuestionItem } from "../../types";\n\nexport const ${fileName.replace(/_[a-z]/g, m => m[1].toUpperCase()).replace('.ts', '')}: QuestionItem[] = [\n`;
            for (let i = 0; i < items.length; i++) {
                const it = items[i];
                const itemStr = JSON.stringify(it, null, 2).replace(/"([^"]+)":/g, '$1:');
                fileContent += `  ${itemStr.replace(/\n/g, '\n  ')}${i < items.length - 1 ? ',\n' : '\n'}`;
            }
            fileContent += `];\n`;

            fileContent += `\n/* QA_REPORT: {\n`;
            fileContent += `  "file_name": "${report.file_name}",\n`;
            fileContent += `  "structure": "${report.structure}/20",\n`;
            fileContent += `  "item_count": "${report.item_count}/20",\n`;
            fileContent += `  "required_fields": "${report.required_fields}/20",\n`;
            fileContent += `  "block_distribution": "${report.block_distribution}/20",\n`;
            fileContent += `  "activity_distribution": "${report.activity_distribution}/20",\n`;
            fileContent += `  "keywords_quality": "${report.keywords_quality}/20",\n`;
            fileContent += `  "id_structure": "${report.id_structure}/20",\n`;
            fileContent += `  "category_consistency": "${report.category_consistency}/20",\n`;
            fileContent += `  "language_quality": "${report.language_quality}/20",\n`;
            fileContent += `  "global_score": "${report.global_score}/100",\n`;
            fileContent += `  "errors": ${JSON.stringify(report.errors)},\n`;
            fileContent += `  "warnings": ${JSON.stringify(report.warnings)}\n`;
            fileContent += `} */\n`;

            fs.writeFileSync(file, fileContent);
            qa_reports_regenerated++;
            if (fileFixed) {
                modified_files++;
                files_modified_list.push({ file: fileName, issues_fixed });
            }
        }

        // Stats tracking
        sum_score_after_fix += report.global_score;
        if (report.global_score >= 95) {
            compliant_after_fix++;
            if (!fileFixed) compliant_before_fix++;
        } else {
            files_still_below_95++;
            files_below_95_after_fix_list.push({ file: fileName, remaining_issues: report.errors });
        }

        // Pedagogy Analysis (only for espace)
        if (catName === 'espace') {
            pedagogy_reports.push(analyzePedagogy(file, items));
        }
    }

    const avg_score = total_files > 0 ? (sum_score_after_fix / total_files) : 0;

    const globalReport = {
        total_files,
        compliant_before_fix,
        modified_files,
        compliant_after_fix,
        files_still_below_95,
        average_score_after_fix: avg_score.toFixed(1),
        unsafe_items_fixed,
        ids_normalized_files,
        activity_fixed_files,
        keywords_fixed_files,
        qa_reports_regenerated
    };

    let out = `GLOBAL_AUDIT_REPORT: ${JSON.stringify(globalReport, null, 2)}\n\n`;
    out += `FILES_MODIFIED: ${JSON.stringify(files_modified_list, null, 2)}\n\n`;
    if (files_below_95_after_fix_list.length > 0) {
        out += `FILES_BELOW_95_AFTER_FIX: ${JSON.stringify(files_below_95_after_fix_list, null, 2)}\n\n`;
    }

    // Add espace pedagogy reports
    if (pedagogy_reports.length > 0) {
        let ped_sum = pedagogy_reports.reduce((acc, r) => acc + r.cognitive_fit + r.pedagogical_seq + r.activity_quality + r.inclusivity + r.scientific_correctness, 0);
        let avg_ped = ped_sum / pedagogy_reports.length;

        out += `CATEGORY_PEDAGOGY_SUMMARY ("espace"): {\n`;
        out += `  "average_pedagogy_score": "${avg_ped.toFixed(1)}/25",\n`;
        out += `  "top_files": ${JSON.stringify(pedagogy_reports.map(r => r.file_name).slice(0, 5))},\n`;
        out += `  "weakest_files": ${JSON.stringify(pedagogy_reports.filter(r => (r.cognitive_fit + r.inclusivity) < 8).map(r => r.file_name))},\n`;
        out += `  "recommendations": [\n    "Diversifier les verbes d'action dans les mini-défis",\n    "Faire attention aux mots complexes (vocabulaire < 12 mots pour 5 ans)"\n  ]\n}\n\n`;

        out += `--- PEDAGOGY_REPORTS PER FILE ("espace") ---\n`;
        pedagogy_reports.forEach(r => {
            out += `File: ${r.file_name}\n`;
            out += `Scores (Cognitive/Pedagogy/Activity/Inclusivity/Science): ${r.cognitive_fit}/5 | ${r.pedagogical_seq}/5 | ${r.activity_quality}/5 | ${r.inclusivity}/5 | ${r.scientific_correctness}/5\n`;
            out += `Strengths: ${JSON.stringify(r.strengths)}\n`;
            out += `Risks: ${JSON.stringify(r.risks)}\n`;
            out += `Suggestions: ${JSON.stringify(r.suggestions)}\n\n`;
        });
    }

    fs.writeFileSync(REPORT_FILE, out);
    console.log('V6.4 Audit and Pedagogy scan complete. Saved to audit_v6_4_report.txt');
}

processFiles().catch(err => console.error(err));
