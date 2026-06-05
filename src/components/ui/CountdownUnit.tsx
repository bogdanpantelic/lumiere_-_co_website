import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../../lib/usePrefersReducedMotion";
import styles from "./CountdownUnit.module.css";

interface CountdownUnitProps {
  value: number;
  label: string;
}

export function CountdownUnit({ value, label }: CountdownUnitProps) {
  const prefersReduced = usePrefersReducedMotion();
  const [displayValue, setDisplayValue] = useState(value);
  const [animating, setAnimating] = useState(false);
  const prevRef = useRef(value);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(value);
      prevRef.current = value;
      return;
    }

    if (value === prevRef.current) return;

    setAnimating(true);
    const timeout = window.setTimeout(() => {
      setDisplayValue(value);
      setAnimating(false);
      prevRef.current = value;
    }, 180);

    return () => window.clearTimeout(timeout);
  }, [value, prefersReduced]);

  return (
    <div className={styles.unit} aria-label={`${value} ${label}`}>
      <span
        className={`${styles.value} ${animating ? styles.tick : ""}`}
        aria-hidden="true"
      >
        {String(displayValue).padStart(2, "0")}
      </span>
      <span className={styles.label}>{label}</span>
    </div>
  );
}
