export const STORAGE_KEY_DATE = 'last_question_date';
export const STORAGE_KEY_TEXT = 'last_question_text';

export function getTodayDateString(): string {
    const d = new Date();
    // Use local date string YYYY-MM-DD
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/**
 * Checks if the user is allowed to ask a question today.
 * 
 * @param currentQuestionText Optional. If provided, checks if it matches the already answered question text (allow re-read).
 * @returns true if allowed (new day or same question), false otherwise.
 */
export function canAskQuestionToday(currentQuestionText?: string): boolean {
    if (typeof window === 'undefined') return true; // Server-side fallback

    try {
        const lastDate = localStorage.getItem(STORAGE_KEY_DATE);
        const today = getTodayDateString();

        // If no date or different date, it's a new day -> Allowed
        if (lastDate !== today) {
            return true;
        }

        // It is today. Limit is 1.
        // If we provided a question text, check if it matches the one already asked.
        if (currentQuestionText) {
            const lastText = localStorage.getItem(STORAGE_KEY_TEXT);
            // Normalize for comparison (basic trim/lower potentially, but exact match is safer for now to avoid accidental overrides)
            if (lastText === currentQuestionText) {
                return true;
            }
        }

        // Otherwise (different question or checking general status), limit is reached.
        return false;

    } catch (e) {
        // Fallback if localStorage is disabled/fails
        console.error('LocalStorage access failed', e);
        return true;
    }
}

/**
 * Marks the question as asked for today.
 * Should be called when a result is successfully displayed.
 */
export function markQuestionAskedToday(questionText: string): void {
    if (typeof window === 'undefined') return;

    try {
        const today = getTodayDateString();
        const lastDate = localStorage.getItem(STORAGE_KEY_DATE);
        const lastText = localStorage.getItem(STORAGE_KEY_TEXT);

        // Optimization: Only write if something changed to avoid unnecessary I/O
        if (lastDate === today && lastText === questionText) {
            return;
        }

        localStorage.setItem(STORAGE_KEY_DATE, today);
        localStorage.setItem(STORAGE_KEY_TEXT, questionText);

        console.log('[DailyLimit] Question answered today:', questionText);
    } catch (e) {
        console.error('LocalStorage write failed', e);
    }
}

/**
 * Debug/Tracking hook
 */
export function logLimitReached() {
    console.log('[DailyLimit] Limit reached event');
}
