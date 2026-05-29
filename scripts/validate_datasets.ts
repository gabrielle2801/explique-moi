
import { CHUNK_IMPORTS } from '../src/data/questions/loader';
import { QuestionItem } from '../src/data/questions/types';

async function validateDatasets() {
    console.log("🔍 Starting Dataset Validation...");

    const keys = Object.keys(CHUNK_IMPORTS);
    console.log(`📋 Found ${keys.length} datasets registered in CHUNK_IMPORTS.`);

    let errorCount = 0;

    for (const key of keys) {
        process.stdout.write(`   - Checking "${key}"... `);
        try {
            const loader = CHUNK_IMPORTS[key];
            const mod = await loader();

            let questions: QuestionItem[] = [];
            if (Array.isArray(mod)) {
                questions = mod;
            } else if (mod.default && Array.isArray(mod.default)) {
                questions = mod.default;
            } else {
                // Try to find an array export
                const potentialArray = Object.values(mod).find(v => Array.isArray(v) && v.length > 0 && (v[0] as any).id);
                if (potentialArray) {
                    questions = potentialArray as QuestionItem[];
                } else {
                    throw new Error("Module does not export a valid array of questions (checked default export and named exports).");
                }
            }

            if (questions.length === 0) {
                console.log("⚠️  Warning: Dataset is empty.");
            } else {
                // Basic structural validation
                const seenIds = new Set<string>();
                for (const q of questions) {
                    if (!q.id) throw new Error(`Found item without ID: ${JSON.stringify(q).substring(0, 50)}...`);
                    if (seenIds.has(q.id)) throw new Error(`Duplicate ID found: ${q.id}`);
                    seenIds.add(q.id);

                    if (!q.category) throw new Error(`Item ${q.id} missing category`);
                    if (!q.subTheme) throw new Error(`Item ${q.id} missing subTheme`);
                    if (!q.question) throw new Error(`Item ${q.id} missing question`);
                    if (!q.answers) throw new Error(`Item ${q.id} missing answers`);
                }
                console.log(`✅ OK (${questions.length} items)`);
            }

        } catch (error: any) {
            console.log("❌ FAILED");
            console.error(`      Error: ${error.message}`);
            // If it's a module not found error, it might look like this
            if (error.code === 'MODULE_NOT_FOUND') {
                console.error(`      Possible Cause: Incorrect import path in _imports.ts`);
            }
            errorCount++;
        }
    }

    if (errorCount > 0) {
        console.error(`\n❌ Validation finished with ${errorCount} errors.`);
        process.exit(1);
    } else {
        console.log("\n✅ All datasets validated successfully!");
        process.exit(0);
    }
}

validateDatasets().catch(e => {
    console.error("Fatal script error:", e);
    process.exit(1);
});
