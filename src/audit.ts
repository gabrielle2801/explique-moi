
import { QUESTIONS } from './data/questions';

const audit = () => {
    const errors: string[] = [];

    // 1. Check length
    if (QUESTIONS.length !== 200) {
        errors.push(`Total questions is ${QUESTIONS.length}, expected 200.`);
    }

    // 2. Breakdown
    const categories: Record<string, number> = {};

    QUESTIONS.forEach((q, index) => {
        // Check ID
        if (!q.id) errors.push(`Index ${index}: Missing ID`);

        // Check Question
        if (!q.question) errors.push(`[${q.id}] Missing question text`);

        // Check Category
        if (!q.category) {
            errors.push(`[${q.id}] Missing category`);
        } else {
            categories[q.category] = (categories[q.category] || 0) + 1;
        }

        // Check Keywords
        if (!q.keywords || !Array.isArray(q.keywords) || q.keywords.length === 0) {
            errors.push(`[${q.id}] Missing or empty keywords`);
        }

        // Check Answers
        const ages = [5, 6, 7, 8] as const;
        if (!q.answers) {
            errors.push(`[${q.id}] Missing answers object`);
        } else {
            ages.forEach(age => {
                // @ts-ignore
                if (!q.answers[age] || q.answers[age].trim() === "") {
                    errors.push(`[${q.id}] Missing answer for age ${age}`);
                }
                // Check for placeholders
                // @ts-ignore
                if (q.answers[age] && (q.answers[age].includes("coming soon") || q.answers[age].includes("secret de la nature"))) {
                    errors.push(`[${q.id}] Placeholder text found in answer for age ${age}`);
                }
            });
        }

        // Check Activity
        if (!q.activity) {
            errors.push(`[${q.id}] Missing activity`);
        } else {
            if (!q.activity.type) errors.push(`[${q.id}] Missing activity type`);
            if (!q.activity.prompt) errors.push(`[${q.id}] Missing activity prompt`);

            // Validate Activity Type
            const validTypes = ["experience", "observation", "dessin", "mini-defi", "discussion"];
            // @ts-ignore
            if (q.activity.type && !validTypes.includes(q.activity.type)) {
                errors.push(`[${q.id}] Invalid activity type: '${q.activity.type}'`);
            }
        }
    });

    if (errors.length > 0) {
        console.log("AUDIT FAILED");
        console.log(errors.join("\n"));
        process.exit(1);
    } else {
        console.log("AUDIT SUCCESS");
        console.log("Total:", QUESTIONS.length);
        console.log(JSON.stringify(categories, null, 2));
    }
};

audit();
