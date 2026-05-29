
import fs from 'fs';
import path from 'path';
import { PILOT_DATA, PilotItem } from './data/objets_pilot';
import { QuestionItem, Category } from '../src/data/questions/types';

// --- Configuration ---
type Angle = "definition" | "usage" | "comparison" | "consequence" | "context";

const ANGLE_PLAN: Angle[] = [
    "definition", "definition", "definition", "definition",
    "usage", "usage", "usage", "usage",
    "comparison", "comparison", "comparison", "comparison",
    "consequence", "consequence", "consequence", "consequence",
    "context", "context", "context", "context"
];

// Templates with placeholders {X} (the object) and {Y} (comparison peer)
// We will handle articles dynamically.
const TEMPLATES: Record<Angle, string[]> = {
    definition: [
        "Qu'est-ce qu'un(e) {X} ?",
        "Comment expliquer un(e) {X} simplement ?",
        "À quoi reconnaît-on un(e) {X} ?",
        "Que veut dire le mot « {X} » ?",
        "Qu'est-ce que c'est, un(e) {X} ?",
        "Un(e) {X}, c'est quoi exactement ?"
    ],
    usage: [
        "À quoi sert un(e) {X} ?",
        "Quand utilise-t-on un(e) {X} ?",
        "Pourquoi utilise-t-on un(e) {X} ?",
        "Dans quelles situations un(e) {X} est utile ?",
        "Comment un(e) {X} nous aide au quotidien ?",
        "Pourquoi a-t-on inventé le/la {X} ?"
    ],
    comparison: [
        "Quelle différence entre un(e) {X} et un(e) {Y} ?",
        "Un(e) {X} et un(e) {Y}, ça sert à la même chose ?",
        "Pourquoi on choisit un(e) {X} plutôt qu'un(e) {Y} ?",
        "Qu'est-ce qui change entre un(e) {X} et un(e) {Y} ?",
        "Lequel est le mieux pour {useCase}, un(e) {X} ou un(e) {Y} ?", // fallback abstract useCase
        "En quoi un(e) {X} et un(e) {Y} ne se ressemblent pas ?"
    ],
    consequence: [
        "Que se passe-t-il si le/la {X} ne marche plus ?",
        "Que se passe-t-il si on n'a pas de {X} ?",
        "Que se passe-t-il si le/la {X} est cassé(e) ?",
        "Que se passe-t-il si on oublie d'utiliser un(e) {X} ?",
        "Qu'est-ce qui peut arriver si le/la {X} manque ?",
        "À quoi voit-on que le/la {X} ne fonctionne pas ?"
    ],
    context: [
        "Où trouve-t-on souvent un(e) {X} à la maison ?",
        "Qui utilise un(e) {X} le plus souvent ?",
        "Pourquoi faut-il faire attention avec un(e) {X} ?",
        "Quelles règles simples pour utiliser un(e) {X} en sécurité ?",
        "Quand est-ce une bonne idée d'utiliser un(e) {X} ?",
        "Comment range-t-on un(e) {X} pour ne pas l'abîmer ?"
    ]
};

const OUTPUT_DIR = path.join(process.cwd(), 'src', 'data', 'questions');
const CHUNKS_DIR = path.join(OUTPUT_DIR, 'chunks');

// Ensure directories exist
if (!fs.existsSync(CHUNKS_DIR)) {
    fs.mkdirSync(CHUNKS_DIR, { recursive: true });
}

// --- Helpers ---

// Handle "un(e)", "le/la", etc.
function formatName(name: string, gender: 'M' | 'F', type: 'indefinite' | 'definite' | 'raw' = 'raw'): string {
    const isVowel = /^[aeiouyéèê]/i.test(name);

    if (type === 'raw') return name;

    if (type === 'indefinite') {
        const article = gender === 'M' ? 'un' : 'une';
        return `${article} ${name}`;
    }

    if (type === 'definite') {
        if (isVowel) return `l'${name}`;
        const article = gender === 'M' ? 'le' : 'la';
        return `${article} ${name}`;
    }

    return name;
}

function processTemplate(template: string, item: PilotItem, peer?: PilotItem): string {
    let res = template;

    // Handle {X}
    // We need to look at the context in the template to decide article
    // Simplification: The templates above have specific prefixes like "un(e)" or "le/la".
    // We will replace "un(e) {X}" with "un avion" or "une table".
    // We will replace "le/la {X}" with "l'avion" or "la table".
    // We will replace "{X}" with "avion" (raw).

    const nameX = item.name;
    const genderX = item.gender;

    // specific replacement strategies
    res = res.replace(/un\(e\) \{X\}/g, formatName(nameX, genderX, 'indefinite'));
    res = res.replace(/le\/la \{X\}/g, formatName(nameX, genderX, 'definite'));
    res = res.replace(/\{X\}/g, nameX);

    // Handle {Y} for comparisons
    if (peer) {
        const nameY = peer.name;
        const genderY = peer.gender;
        res = res.replace(/un\(e\) \{Y\}/g, formatName(nameY, genderY, 'indefinite'));
        res = res.replace(/le\/la \{Y\}/g, formatName(nameY, genderY, 'definite'));
        res = res.replace(/\{Y\}/g, nameY);
    } else {
        // Should not happen for comparison templates but fallback
        res = res.replace(/un\(e\) \{Y\}/g, "un autre objet");
        res = res.replace(/le\/la \{Y\}/g, "l'autre objet");
        res = res.replace(/\{Y\}/g, "autre chose");
    }

    // Fallback for {useCase} in comparisons
    res = res.replace(/\{useCase\}/g, "cette situation");

    // Final cleanup for potential double spaces or punctuation
    res = res.replace(/\s+/g, ' ').trim();
    // Capitalize first letter
    return res.charAt(0).toUpperCase() + res.slice(1);
}

function generatePilot() {
    console.log("Generating Pilot Content with Diversity Quotas...");

    const questionIndex: any[] = [];
    const chunkImports: string[] = [];

    // Iterate over subthemes
    for (const [subKey, items] of Object.entries(PILOT_DATA)) {
        const subTheme = subKey;
        const category: Category = 'objets_quotidien';

        console.log(`Processing ${subTheme} (${items.length} items)...`);

        if (items.length !== 20) {
            console.error(`Warning: Subtheme ${subTheme} has ${items.length} items, expected 20.`);
        }

        const questions: QuestionItem[] = items.map((item: PilotItem, index: number) => {
            if (index >= 20) return null; // Safety cap

            const id = `${subTheme}_${index + 1}`.replace(/_/g, '-');
            const angle = ANGLE_PLAN[index];
            const templates = TEMPLATES[angle];
            const template = templates[index % templates.length]; // Deterministic deviation

            let peerItem: PilotItem | undefined;
            if (angle === 'comparison') {
                // Select a peer. ideally next one, or previous.
                // Circle around.
                const peerIndex = (index + 1) % items.length;
                peerItem = items[peerIndex];
            }

            const questionText = processTemplate(template, item, peerItem);

            // Ensure answers exist for all ages
            const answers = item.answers;
            if (!answers['5'] || !answers['6'] || !answers['7'] || !answers['8']) {
                console.error(`Missing answers for ${item.name}`);
            }

            return {
                id: id,
                question: questionText,
                category: category,
                subTheme: subTheme,
                keywords: item.keywords,
                answers: answers,
                activity: {
                    title: (item.activity as any).type || 'Activité',
                    description: (item.activity as any).prompt || ''
                },
                isSensitive: item.isSensitive || false
            };
        }).filter(q => q !== null) as QuestionItem[];

        // Write chunk file
        const chunkDir = path.join(CHUNKS_DIR, category);
        if (!fs.existsSync(chunkDir)) {
            fs.mkdirSync(chunkDir, { recursive: true });
        }
        const chunkFileName = `${subTheme}.ts`;
        const chunkPath = path.join(chunkDir, chunkFileName);

        const chunkContent = `import { QuestionItem } from '../../../../types';\n\nexport const QUESTIONS_${category.toUpperCase()}_${subTheme.toUpperCase()}: QuestionItem[] = ${JSON.stringify(questions, null, 4)};\n\nexport default QUESTIONS_${category.toUpperCase()}_${subTheme.toUpperCase()};`;

        fs.writeFileSync(chunkPath, chunkContent);

        // Add to imports
        chunkImports.push(`    "${subTheme}": () => import('./chunks/${category}/${subTheme}'),`);

        // Add to Index
        questions.forEach(q => {
            questionIndex.push({
                id: q.id,
                keywords: q.keywords,
                category: q.category,
                subTheme: q.subTheme,
            });
        });
    }

    // Write Index
    const indexPath = path.join(OUTPUT_DIR, 'index.ts');
    const indexContent = `import { Category } from './types';\n\nexport interface QuestionMeta {\n    id: string;\n    keywords: string[];\n    category: Category;\n    subTheme: string;\n}\n\nexport const QUESTION_INDEX: QuestionMeta[] = ${JSON.stringify(questionIndex, null, 4)};`;
    fs.writeFileSync(indexPath, indexContent);

    // Write Imports
    const importsPath = path.join(CHUNKS_DIR, '_imports.ts');
    const importsContent = `const CHUNK_IMPORTS: Record<string, () => Promise<any>> = {\n${chunkImports.join('\n')}\n};\n\nexport default CHUNK_IMPORTS;`;
    fs.writeFileSync(importsPath, importsContent);

    console.log(`✅ Generated ${questionIndex.length} questions in ${Object.keys(PILOT_DATA).length} chunks.`);
}

generatePilot();
