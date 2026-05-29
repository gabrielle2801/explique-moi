import { QuestionItem } from '../data/questions/types';
import { QUESTION_INDEX } from '../data/questions/index';
import { CHUNK_IMPORTS } from '../data/questions/loader';

export interface Mission {
    id: string;
    category: string;
    questionSlugs: string[];
}

export async function generateMission(userAge: 5 | 6 | 7 | 8 = 6, seenQuestionSlugs: string[] = []): Promise<Mission | null> {
    // 1. Group subThemes from QUESTION_INDEX
    const subThemes = Array.from(new Set(QUESTION_INDEX.map(q => q.subTheme))).sort(() => Math.random() - 0.5);

    // 2. Iterate over subThemes to find one that can form a mission
    for (const subTheme of subThemes) {
        const loaderFn = (CHUNK_IMPORTS as Record<string, () => Promise<any>>)[subTheme];
        if (!loaderFn) continue;

        try {
            const mod = await loaderFn();
            let questions: QuestionItem[] = [];
            if (Array.isArray(mod)) questions = mod;
            else if (mod?.default && Array.isArray(mod.default)) questions = mod.default;
            else {
                const arr = Object.values(mod).find((v) => Array.isArray(v) && v.length > 0 && (v[0] as any)?.id);
                if (Array.isArray(arr)) questions = arr as QuestionItem[];
            }

            if (!questions || questions.length === 0) continue;

            // Filter seen questions
            const availableQuestions = questions.filter(q => !seenQuestionSlugs.includes(q.id));
            if (availableQuestions.length < 5) continue;

            // Rule: max 2 "pourquoi", at least 1 "comment", level can be assumed from order in file (progressive)
            const pourquoiQs = availableQuestions.filter(q => q.question.toLowerCase().startsWith('pourquoi')).sort(() => Math.random() - 0.5);
            const commentQs = availableQuestions.filter(q => q.question.toLowerCase().startsWith('comment')).sort(() => Math.random() - 0.5);
            const otherQs = availableQuestions.filter(q =>
                !q.question.toLowerCase().startsWith('pourquoi') &&
                !q.question.toLowerCase().startsWith('comment')
            ).sort(() => Math.random() - 0.5);

            const selected: QuestionItem[] = [];

            if (commentQs.length > 0) {
                selected.push(commentQs.pop()!);
            }

            const whyCount = Math.min(2, pourquoiQs.length);
            for (let i = 0; i < whyCount; i++) {
                selected.push(pourquoiQs.pop()!);
            }

            const remainingPool = [...commentQs, ...pourquoiQs, ...otherQs].sort(() => Math.random() - 0.5);

            while (selected.length < 5 && remainingPool.length > 0) {
                selected.push(remainingPool.pop()!);
            }

            if (selected.length === 5) {
                // Niveau progressif: sort by their original index or ID (which encodes progression like 01, 02)
                selected.sort((a, b) => a.id.localeCompare(b.id));

                return {
                    id: `mission_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
                    category: selected[0].category, // all from same subTheme so same category
                    questionSlugs: selected.map(q => q.id)
                };
            }
        } catch (e) {
            console.error(`Failed to load chunk for subTheme ${subTheme}`, e);
        }
    }

    return null;
}
