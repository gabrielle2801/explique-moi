
import { QUESTION_INDEX } from '../src/data/questions/index';
import * as loader from '../src/data/questions/loader';
import { Category, QuestionItem } from '../src/data/questions/types';

async function verify() {
    console.log("Starting verification...");

    const errors: string[] = [];
    const warnings: string[] = [];
    const seenIds = new Set<string>();
    const seenQuestions = new Set<string>();

    let processed = 0;
    const total = QUESTION_INDEX.length;

    for (const meta of QUESTION_INDEX) {
        // 1. ID Uniqueness
        if (seenIds.has(meta.id)) {
            errors.push(`Duplicate ID found: ${meta.id}`);
        }
        seenIds.add(meta.id);

        // 2. Load Question
        const item = await loader.loadQuestionById(meta.id);
        if (!item) {
            errors.push(`Failed to load question ID: ${meta.id} (Category: ${meta.category}, SubTheme: ${meta.subTheme})`);
            continue;
        }

        // 3. Content Integrity
        if (item.id !== meta.id) {
            errors.push(`ID mismatch for ${meta.id}: Loaded item has ID ${item.id}`);
        }
        if (item.category !== meta.category) {
            errors.push(`Category mismatch for ${meta.id}: Index=${meta.category}, Item=${item.category}`);
        }

        // 4. Question Uniqueness (Text)
        const qText = item.question.trim().toLowerCase();
        if (seenQuestions.has(qText)) {
            warnings.push(`Duplicate question text: "${item.question}" (ID: ${item.id})`);
        }
        seenQuestions.add(qText);

        // 5. Safety Check
        if (item.isSensitive) {
            if (!item.parentAnswer || item.parentAnswer.trim().length === 0) {
                errors.push(`Sensitive question missing parentAnswer: ${item.id}`);
            }
        }

        // 6. Forbidden Keywords in Activity
        const forbidden = ['couteau', 'allumette', 'feu', 'ciseaux pointus'];
        const activityText = (item.activity.description || "").toLowerCase();
        for (const word of forbidden) {
            if (activityText.includes(word)) {
                warnings.push(`Possible unsafe keyword "${word}" in activity for ${item.id}`);
            }
        }

        processed++;
        if (processed % 100 === 0) {
            process.stdout.write(`\rVerified ${processed}/${total} questions...`);
        }
    }

    console.log(`\n\nVerification Complete.`);
    console.log(`Total Scanned: ${total}`);
    console.log(`Errors: ${errors.length}`);
    console.log(`Warnings: ${warnings.length}`);

    if (warnings.length > 0) {
        console.log("\nWarnings:");
        warnings.forEach(w => console.warn(`- ${w}`));
    }

    if (errors.length > 0) {
        console.error("\nERRORS:");
        errors.forEach(e => console.error(`- ${e}`));
        process.exit(1);
    } else {
        console.log("\nAll checks passed! ✅");
        process.exit(0);
    }
}

verify().catch(e => {
    console.error("Fatal verification error:", e);
    process.exit(1);
});
