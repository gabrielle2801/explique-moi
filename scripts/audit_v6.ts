import * as fs from 'fs';
import * as path from 'path';

const CHUNKS_DIR = path.join(__dirname, '../src/data/questions/chunks');
const REPORT_FILE = path.join(__dirname, '../audit_report.txt');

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

const files = getFiles(CHUNKS_DIR);
let total_files = 0;
let files_perfect = 0;
let files_below_95 = 0;
let sum_score = 0;
let critical_errors: string[] = [];

const allReports: Report[] = [];

for (const file of files) {
    total_files++;
    const fileName = path.basename(file);
    const catName = path.basename(path.dirname(file));
    const subTheme = fileName.replace('.ts', '');
    
    let report: Report = {
        file_name: fileName,
        structure: 20,
        item_count: 20,
        required_fields: 20,
        block_distribution: 20,
        activity_distribution: 20,
        keywords_quality: 20,
        id_structure: 20,
        category_consistency: 20,
        language_quality: 20,
        global_score: 100,
        errors: [],
        warnings: []
    };

    const content = fs.readFileSync(file, 'utf-8');
    
    // 1. Structure
    if (!content.includes('import { QuestionItem }')) {
        report.structure -= 10;
        report.errors.push('Missing import { QuestionItem }');
    }
    if (!content.match(/export const [a-zA-Z0-9_]+: QuestionItem\[\] = \[/)) {
        report.structure -= 5;
        report.errors.push('Missing export const <name>: QuestionItem[] = [');
    }
    if (!content.trim().endsWith('];')) {
        report.structure -= 5;
        report.errors.push('Does not end with ];');
    }

    // Try to load
    let items: any[] = [];
    try {
        const relPath = './' + path.relative(__dirname, file).replace(/\\/g, '/').replace('.ts', '');
        // Using ts-node register implicitly when running
        const mod = require(relPath);
        const exportKey = Object.keys(mod).find(k => Array.isArray(mod[k]));
        if (exportKey) {
            items = mod[exportKey];
        } else {
            throw new Error("No array exported");
        }
    } catch (e) {
        report.structure = 0;
        report.errors.push('Fails to compile/import: ' + e.message);
    }

    if (!Array.isArray(items)) {
        report.structure = 0;
        report.errors.push('Export is not an array.');
        items = [];
    }

    // 2. Item count
    if (items.length !== 20 && items.length > 0) {
        report.item_count = 0;
        report.errors.push(`Item count is ${items.length}, expected 20.`);
    }

    // Process items
    let activities: Record<string, number> = { 'discussion': 0, 'observation': 0, 'mini-defi': 0, 'dessin': 0 };
    let blocks: Record<string, number> = { 'decouvrir': 0, 'observer': 0, 'expliquer': 0, 'comparer': 0 };
    let allKeywords = new Set<string>();

    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        
        // 3. Required fields
        const missingFields = [];
        if (!item.id) missingFields.push('id');
        if (!item.question) missingFields.push('question');
        if (!item.category) missingFields.push('category');
        if (!item.subTheme) missingFields.push('subTheme');
        if (!item.activity || !item.activity.type || typeof item.activity.prompt !== 'string') missingFields.push('activity');
        if (!item.keywords || !Array.isArray(item.keywords)) missingFields.push('keywords');
        if (!item.answers || !item.answers[5] || !item.answers[6] || !item.answers[7] || !item.answers[8]) missingFields.push('answers');
        
        const extraFields = Object.keys(item).filter(k => !['id', 'question', 'category', 'subTheme', 'activity', 'keywords', 'answers'].includes(k));
        const unexpectedExtra = extraFields.filter(f => f !== 'isSensitive' && f !== 'parentAnswer');
        if (unexpectedExtra.length > 0) {
            report.required_fields -= 1;
            report.errors.push(`Item ${item.id || i} has unexpected fields: ${unexpectedExtra.join(', ')}`);
        }
        
        if (missingFields.length > 0) {
            report.required_fields -= 5;
            report.errors.push(`Item ${item.id || i} missing fields: ${missingFields.join(', ')}`);
        }

        if(!item.id) continue;

        // 4. Pedagogical Block
        const blockMatch = item.id.match(/_(decouvrir|observer|expliquer|comparer)_/);
        const blockNameChunk = blockMatch ? blockMatch[1] : '';
        if (i >= 0 && i < 4) { if (blockNameChunk !== 'decouvrir') report.errors.push(`Item ${i+1} should be decouvrir, id is ${item.id}`); blocks['decouvrir']++; }
        else if (i >= 4 && i < 10) { if (blockNameChunk !== 'observer') report.errors.push(`Item ${i+1} should be observer, id is ${item.id}`); blocks['observer']++; }
        else if (i >= 10 && i < 16) { if (blockNameChunk !== 'expliquer') report.errors.push(`Item ${i+1} should be expliquer, id is ${item.id}`); blocks['expliquer']++; }
        else if (i >= 16 && i < 20) { if (blockNameChunk !== 'comparer') report.errors.push(`Item ${i+1} should be comparer, id is ${item.id}`); blocks['comparer']++; }

        // 5. Activity Distribution
        if (item.activity?.type) {
            activities[item.activity.type] = (activities[item.activity.type] || 0) + 1;
        }

        // 6. Keywords
        if (item.keywords && Array.isArray(item.keywords)) {
            if (item.keywords.length !== 5) {
                report.keywords_quality -= 2;
                report.errors.push(`Item ${item.id} has ${item.keywords.length} keywords instead of 5.`);
            }
            const uniqueKw = new Set(item.keywords);
            if (uniqueKw.size !== item.keywords.length) {
                report.keywords_quality -= 2;
                report.errors.push(`Item ${item.id} has duplicate keywords.`);
            }
        }

        // 7. IDs
        const numStr = (i + 1).toString().padStart(2, '0');
        if (!item.id.endsWith(`_${numStr}`)) {
            report.id_structure -= 2;
            report.errors.push(`Item ${item.id} does not end with _${numStr}`);
        }
        
        // 8. Category Consistency
        if (item.category !== catName) {
            report.category_consistency -= 2;
            report.errors.push(`Item ${item.id} category mismatch. Expected ${catName}, got ${item.category}`);
        }
        if (item.subTheme !== subTheme) {
            report.category_consistency -= 2;
            report.errors.push(`Item ${item.id} subTheme mismatch. Expected ${subTheme}, got ${item.subTheme}`);
        }

        // 9. Language Quality
        const unsafeRegex = /\b(couteau|feu|brûle|four|danger|poison|boire du|avaler|tuer|meurtre|prise)\b/i;
        if ((item.activity && typeof item.activity.prompt === 'string' && item.activity.prompt.match(unsafeRegex)) || 
            (item.answers && Object.values(item.answers).some(a => typeof a === 'string' && a.match(unsafeRegex)))) {
            report.language_quality -= 5;
            report.errors.push(`Item ${item.id} contains unsafe words.`);
        }
    }

    // Check aggregations
    if (blocks.decouvrir !== 4 || blocks.observer !== 6 || blocks.expliquer !== 6 || blocks.comparer !== 4) {
        report.block_distribution = 0;
        report.errors.push(`Block distribution invalid: decouvrir=${blocks.decouvrir}, observer=${blocks.observer}, expliquer=${blocks.expliquer}, comparer=${blocks.comparer}`);
    }

    if (activities.discussion !== 5 || activities.observation !== 5 || activities['mini-defi'] !== 5 || activities.dessin !== 5) {
        report.activity_distribution = 0;
        report.errors.push(`Activity distribution invalid: discussion=${activities.discussion}, observation=${activities.observation}, mini-defi=${activities['mini-defi']}, dessin=${activities.dessin}`);
    }

    // Ensure scores are >= 0
    ['structure', 'item_count', 'required_fields', 'block_distribution', 'activity_distribution', 'keywords_quality', 'id_structure', 'category_consistency', 'language_quality'].forEach(k => {
        (report as any)[k] = Math.max(0, (report as any)[k]);
    });

    const totalPoints = report.structure + report.item_count + report.required_fields + report.block_distribution + report.activity_distribution + report.keywords_quality + report.id_structure + report.category_consistency + report.language_quality;
    report.global_score = Math.round((totalPoints / 180) * 100);

    sum_score += report.global_score;
    if (report.global_score === 100 && report.errors.length === 0) files_perfect++;
    if (report.global_score < 95) files_below_95++;

    if (report.errors.length > 0) {
        critical_errors.push(`${fileName}: ${report.errors[0]}`);
    }

    allReports.push(report);
}

const avg_score = total_files > 0 ? (sum_score / total_files) : 0;

let out = '';
for (const report of allReports) {
    out += `QA_REPORT: {
  file_name: "${report.file_name}",
  structure: ${report.structure}/20,
  item_count: ${report.item_count}/20,
  required_fields: ${report.required_fields}/20,
  block_distribution: ${report.block_distribution}/20,
  activity_distribution: ${report.activity_distribution}/20,
  keywords_quality: ${report.keywords_quality}/20,
  id_structure: ${report.id_structure}/20,
  category_consistency: ${report.category_consistency}/20,
  language_quality: ${report.language_quality}/20,
  global_score: ${report.global_score}/100,
  errors: ${JSON.stringify(report.errors, null, 2)},
  warnings: ${JSON.stringify(report.warnings, null, 2)}
}\n\n`;
}

out += `CATEGORY_QA_REPORT: {
  total_files: ${total_files},
  files_perfect: ${files_perfect},
  files_below_95: ${files_below_95},
  average_score: ${avg_score.toFixed(1)},
  critical_errors: ${JSON.stringify(critical_errors, null, 2)},
  recommendation: "${files_below_95 > 0 ? 'Fix files below 95.' : 'All files V6 ULTRA PREMIUM compliant.'}"
}\n`;

fs.writeFileSync(REPORT_FILE, out);
console.log('Audit complete. Saved to audit_report.txt');
