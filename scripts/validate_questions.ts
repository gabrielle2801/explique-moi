
import { QUESTION_INDEX } from '../src/data/questions/index';
import CHUNK_IMPORTS from '../src/data/questions/chunks/_imports';
import { QuestionItem } from '../src/data/questions/types';

async function validate() {
    console.log('🔍 Starting validation of QUESTION_INDEX vs CHUNKS...');
    console.log(`📝 Total questions in index: ${QUESTION_INDEX.length}`);

    let missingLoaderCount = 0;
    let missingIdCount = 0;
    let successCount = 0;

    // NEW STRATEGY: Iterate by unique subThemes to avoid reloading/caching everything
    const subThemes = [...new Set(QUESTION_INDEX.map(q => q.subTheme))];
    console.log(`📦 Unique subThemes to check: ${subThemes.length}`);

    for (const subTheme of subThemes) {
        const questionsInTheme = QUESTION_INDEX.filter(q => q.subTheme === subTheme);
        const key = subTheme;

        // 1. Check if loader exists
        if (!CHUNK_IMPORTS[key]) {
            console.error(`❌ Missing chunk loader for subTheme: "${key}" (${questionsInTheme.length} questions affected)`);
            missingLoaderCount += questionsInTheme.length;
            continue;
        }

        // 2. Load chunk
        try {
            const loaderFn = CHUNK_IMPORTS[key];
            const mod = await loaderFn();

            let chunkQuestions: QuestionItem[] = [];
            if (Array.isArray(mod)) {
                chunkQuestions = mod;
            } else if (mod?.default && Array.isArray(mod.default)) {
                chunkQuestions = mod.default;
            } else {
                const arr = Object.values(mod).find(v => Array.isArray(v) && v.length > 0 && (v[0] as any)?.id);
                if (arr) chunkQuestions = arr as QuestionItem[];
            }

            if (!chunkQuestions || chunkQuestions.length === 0) {
                console.error(`⚠️ Chunk "${key}" loaded but seems empty or invalid format.`);
            } else {
                // 3. Validate all questions in this theme
                for (const meta of questionsInTheme) {
                    const found = chunkQuestions.find(q => q.id === meta.id);
                    if (!found) {
                        console.error(`❌ ID Mismatch (available in INDEX but NOT in chunk):`);
                        console.error(`   - id: "${meta.id}"`);
                        console.error(`   - subTheme: "${key}"`);
                        console.error(`   - chunkSize: ${chunkQuestions.length}`);
                        console.error(`   - firstId: "${chunkQuestions.length > 0 ? chunkQuestions[0].id : 'N/A'}"`);
                        missingIdCount++;
                    } else {
                        successCount++;
                    }
                }
            }

        } catch (err) {
            console.error(`🔥 Failed to load chunk "${key}":`, err);
            missingLoaderCount += questionsInTheme.length;
        }

        // Explicitly nullify to help GC (though scoping should handle it)
        // chunkQuestions = null; 
    }

    console.log('\n📊 Validation Summary:');
    console.log(`✅ Successful matches: ${successCount}`);
    console.log(`❌ Missing Loaders: ${missingLoaderCount}`);
    console.log(`❌ Missing IDs in Chunks: ${missingIdCount}`);

    if (missingLoaderCount > 0 || missingIdCount > 0) {
        console.error('🚨 Validation FAILED.');
        process.exit(1);
    } else {
        console.log('✨ Validation PASSED.');
        process.exit(0);
    }
}

validate().catch(err => {
    console.error('Unhandled error:', err);
    process.exit(1);
});
