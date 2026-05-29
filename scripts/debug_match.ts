
import { findBestMatch } from '../src/lib/questions';
import { loadQuestionById } from '../src/data/questions/loader';
import { QUESTION_INDEX } from '../src/data/questions/index';

async function run() {
    console.log("Index size:", QUESTION_INDEX.length);
    if (QUESTION_INDEX.length > 0) {
        console.log("First item in index:", QUESTION_INDEX[0]);

        const idToLoad = QUESTION_INDEX[0].id;
        console.log(`Attempting to load question ID: ${idToLoad}`);
        try {
            const loaded = await loadQuestionById(idToLoad);
            console.log("Loaded result:", loaded ? "SUCCESS" : "NULL");
            if (loaded) {
                console.log("Loaded Question:", JSON.stringify(loaded, null, 2));
            }
        } catch (e) {
            console.error("Error loading question:", e);
        }
    } else {
        console.warn("QUESTION_INDEX is empty!");
    }

    const query = "Pourquoi le ciel est bleu ?";
    console.log(`Searching for: "${query}"`);
    try {
        const result = await findBestMatch(query);
        console.log("Match result:", JSON.stringify(result, null, 2));
    } catch (e) {
        console.error("Error finding match:", e);
    }
}

run();
