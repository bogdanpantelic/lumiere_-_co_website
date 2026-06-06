export const QUIZ_PROMPT_DISMISSED_KEY = "lumiere-quiz-prompt-dismissed";
export const QUIZ_PROMPT_COMPLETED_KEY = "lumiere-quiz-completed";

export function isQuizPromptSuppressed(): boolean {
  try {
    return (
      sessionStorage.getItem(QUIZ_PROMPT_DISMISSED_KEY) === "1" ||
      sessionStorage.getItem(QUIZ_PROMPT_COMPLETED_KEY) === "1"
    );
  } catch {
    return false;
  }
}

export function markQuizPromptDismissed(): void {
  try {
    sessionStorage.setItem(QUIZ_PROMPT_DISMISSED_KEY, "1");
  } catch {
    /* sessionStorage unavailable */
  }
}

export function markQuizPromptCompleted(): void {
  try {
    sessionStorage.setItem(QUIZ_PROMPT_COMPLETED_KEY, "1");
  } catch {
    /* sessionStorage unavailable */
  }
}
