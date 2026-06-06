import { useState } from "react";
import { Link } from "react-router-dom";
import {
  quizQuestions,
  recommendProduct,
  getRecommendationCopy,
} from "../../data/quiz";
import { useCart } from "../cart/CartContext";
import { formatPrice } from "../../lib/formatPrice";
import { Button } from "../../components/ui/Button";
import type { Product } from "../../types/product";
import styles from "./FindYourScentQuiz.module.css";

interface QuizFlowProps {
  variant?: "inline" | "modal";
  onComplete?: () => void;
  onRestart?: () => void;
}

export function QuizFlow({
  variant = "inline",
  onComplete,
  onRestart,
}: QuizFlowProps) {
  const { addItem } = useCart();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Product | null>(null);

  const current = quizQuestions[step];
  const isComplete = step >= quizQuestions.length;
  const isModal = variant === "modal";

  const selectOption = (questionId: string, optionId: string) => {
    const nextAnswers = { ...answers, [questionId]: optionId };
    setAnswers(nextAnswers);

    if (step + 1 >= quizQuestions.length) {
      setResult(recommendProduct(nextAnswers));
      setStep(quizQuestions.length);
      onComplete?.();
      return;
    }

    setStep(step + 1);
  };

  const restart = () => {
    setStep(0);
    setAnswers({});
    setResult(null);
    onRestart?.();
  };

  return (
    <>
      {!isComplete && current && (
        <div key={step} className={styles.question}>
          <p className={styles.progress}>
            Question {step + 1} of {quizQuestions.length}
          </p>
          <h3>{current.prompt}</h3>
          <ul className={styles.options}>
            {current.options.map((option) => (
              <li key={option.id}>
                <button
                  type="button"
                  className={styles.option}
                  onClick={() => selectOption(current.id, option.id)}
                >
                  {option.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {isComplete && result && (
        <div
          className={`${styles.result} ${isModal ? styles.resultCompact : ""}`.trim()}
        >
          <p className={styles.resultLabel}>We recommend</p>
          <h3>{result.name}</h3>
          <p className={styles.resultTagline}>{result.tagline}</p>
          <p className={styles.resultCopy}>
            {getRecommendationCopy(result, answers)}
          </p>
          <p className={styles.resultPrice}>{formatPrice(result.priceGbp)}</p>
          <div className={styles.resultActions}>
            <Button type="button" onClick={() => addItem(result.id)}>
              Add to bag
            </Button>
            <Link to={`/shop/${result.slug}`} className={styles.viewLink}>
              View product
            </Link>
          </div>
          <button type="button" className={styles.restart} onClick={restart}>
            Start again
          </button>
        </div>
      )}
    </>
  );
}
