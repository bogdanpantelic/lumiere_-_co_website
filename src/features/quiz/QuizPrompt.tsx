import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { isQuizPromptSuppressed } from "./quizPromptStorage";
import { QuizPromptModal } from "./QuizPromptModal";

const MIN_DELAY_MS = 7500;
const MAX_DELAY_MS = 10000;

function getRandomDelay(): number {
  return MIN_DELAY_MS + Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS);
}

export function QuizPrompt() {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (pathname !== "/") {
      setIsOpen(false);
      return undefined;
    }

    if (isQuizPromptSuppressed()) return undefined;

    const delay = getRandomDelay();
    const timeout = window.setTimeout(() => {
      setIsOpen(true);
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [pathname]);

  const handleClose = () => {
    setIsOpen(false);
  };

  return <QuizPromptModal isOpen={isOpen} onClose={handleClose} />;
}
