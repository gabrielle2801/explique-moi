
import { DATASET, ALL_SUBTHEMES } from './content_db';

async function validate() {
    console.log("🔍 Validating content_db.ts...");

    const datasetKeys = Object.keys(DATASET);
    const expectedCount = ALL_SUBTHEMES.length;

    // Check missing
    const missingKeys = ALL_SUBTHEMES.filter(k => !DATASET[k]);

    // Check counts
    const counts = datasetKeys.map(k => DATASET[k].length);
    const min = Math.min(...counts);
    const max = Math.max(...counts);
    const avg = counts.reduce((a, b) => a + b, 0) / (counts.length || 1);

    console.log(`\n📊 Summary Table:`);
    console.log(`----------------------------------------`);
    console.log(`Total Keys Expected : ${expectedCount}`);
    console.log(`Total Keys Found    : ${datasetKeys.length}`);
    console.log(`Subjects per Key    : Min ${min} / Avg ${avg.toFixed(1)} / Max ${max}`);
    console.log(`Missing Keys        : ${missingKeys.length > 0 ? missingKeys.join(', ') : 'NONE'}`);
    console.log(`----------------------------------------`);

    if (missingKeys.length > 0) {
        console.error("❌ FAILURE: Missing keys.");
        process.exit(1);
    }
    if (min < 15) {
        console.error(`❌ FAILURE: Some categories have fewer than 15 subjects (Min: ${min}).`);
        // Find them
        const insufficient = datasetKeys.filter(k => DATASET[k].length < 15);
        console.error(`Insufficient keys: ${insufficient.join(', ')}`);
        process.exit(1);
    }
    if (datasetKeys.length !== expectedCount) {
        console.warn("⚠️ WARNING: Dataset key count does not match ALL_SUBTHEMES length exactly (could be extras).");
    }

    console.log("\n✅ STEP 1 VALIDATION PASSED.");

    console.log("\n📝 Samples (Raw SubjectData):");
    const samples = [
        "animaux_habitats",
        "corps_digestion",
        "objets_cuisine",
        "espace_soleil_lune",
        "histoire_chateaux"
    ];

    samples.forEach(cat => {
        if (DATASET[cat]) {
            console.log(`\n--- [${cat}] Sample ---`);
            console.log(JSON.stringify(DATASET[cat][0], null, 2));
        }
    });
}

validate().catch(console.error);
