let hasAskedToday = false;
let lastQuestionText: string | null = null;

/**
 * Checks if the user is allowed to ask a question today.
 * 
 * @param currentQuestionText Optional. If provided, checks if it matches the already answered question text (allow re-read).
 * @returns true if allowed (new day or same question), false otherwise.
 */
export function canAskQuestionToday(currentQuestionText?: string): boolean {
    if (typeof window === 'undefined') return true; // Server-side fallback

    if (!hasAskedToday) {
        return true;
    }

    // It is today. Limit is 1.
    // If we provided a question text, check if it matches the one already asked.
    if (currentQuestionText && currentQuestionText === lastQuestionText) {
        return true;
    }

    // Otherwise (different question or checking general status), limit is reached.
    return false;
}

/**
 * Marks the question as asked for today.
 * Should be called when a result is successfully displayed.
 */
export function markQuestionAskedToday(questionText: string): void {
    if (typeof window === 'undefined') return;

    // Optimization: Only write if something changed
    if (hasAskedToday && lastQuestionText === questionText) {
        return;
    }

    hasAskedToday = true;
    lastQuestionText = questionText;

    console.log('[DailyLimit] Question answered today (stateless):', questionText);
}

/**
 * Debug/Tracking hook
 */
export function logLimitReached() {
    console.log('[DailyLimit] Limit reached event');
}
