import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { lockBodyScroll, unlockBodyScroll } from "../../lib/bodyScrollLock";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import { markQuizPromptCompleted, markQuizPromptDismissed } from "./quizPromptStorage";
import { QuizFlow } from "./QuizFlow";
import styles from "./QuizPromptModal.module.css";

const FOCUSABLE =
  'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const EXIT_MS = 350;

interface QuizPromptModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function QuizPromptModal({ isOpen, onClose }: QuizPromptModalProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isRendered, setIsRendered] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const dismiss = useCallback(() => {
    markQuizPromptDismissed();
    onClose();
  }, [onClose]);

  const handleComplete = useCallback(() => {
    markQuizPromptCompleted();
    setIsComplete(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
      setIsExiting(false);
      setIsComplete(false);
      return;
    }

    if (!isRendered) return;

    if (prefersReducedMotion) {
      setIsRendered(false);
      setIsExiting(false);
      return;
    }

    setIsExiting(true);
    const timeout = window.setTimeout(() => {
      setIsRendered(false);
      setIsExiting(false);
    }, EXIT_MS);

    return () => window.clearTimeout(timeout);
  }, [isOpen, isRendered, prefersReducedMotion]);

  useEffect(() => {
    if (!isRendered || isExiting || isComplete) {
      unlockBodyScroll();
      return;
    }

    lockBodyScroll();
    return () => unlockBodyScroll();
  }, [isRendered, isExiting, isComplete]);

  useEffect(() => {
    if (isOpen && isRendered && !isExiting) {
      closeRef.current?.focus();
    }
  }, [isOpen, isRendered, isExiting]);

  useEffect(() => {
    if (!isRendered || isExiting) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dismiss();
        return;
      }

      if (e.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
      ).filter((el) => !el.hasAttribute("disabled"));

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isRendered, isExiting, dismiss]);

  if (!isRendered) return null;

  return createPortal(
    <div className={styles.root}>
      <button
        type="button"
        className={`${styles.backdrop} ${isExiting ? styles.backdropExiting : ""}`.trim()}
        aria-label="Close quiz"
        onClick={dismiss}
        tabIndex={isExiting ? -1 : 0}
      />
      <div
        ref={panelRef}
        id="quiz-prompt-modal"
        className={`${styles.panel} ${isExiting ? styles.panelExiting : ""}`.trim()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="quiz-prompt-title"
        aria-hidden={isExiting}
      >
        <header className={styles.header}>
          <div className={styles.headerCopy}>
            <p className={styles.eyebrow}>Find your scent</p>
            <h2 id="quiz-prompt-title" className={styles.title}>
              Which candle suits you?
            </h2>
            {!isComplete && (
              <p className={styles.intro}>
                Five quiet questions. One recommendation from the atelier.
              </p>
            )}
          </div>
          <button
            ref={closeRef}
            type="button"
            className={styles.close}
            onClick={dismiss}
            aria-label="Close quiz"
          >
            ×
          </button>
        </header>
        <div
          className={`${styles.body} ${isComplete ? styles.bodyComplete : ""}`.trim()}
        >
          <QuizFlow
            variant="modal"
            onComplete={handleComplete}
            onRestart={() => setIsComplete(false)}
          />
        </div>
        {!isComplete && (
          <footer className={styles.footer}>
            <button type="button" className={styles.later} onClick={dismiss}>
              Do it later
            </button>
          </footer>
        )}
      </div>
    </div>,
    document.body,
  );
}
