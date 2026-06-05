import type { InputHTMLAttributes } from "react";
import styles from "./Input.module.css";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hideLabel?: boolean;
}

export function Input({ label, hideLabel, id, ...props }: InputProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className={styles.field}>
      <label
        htmlFor={inputId}
        className={hideLabel ? "sr-only" : styles.label}
      >
        {label}
      </label>
      <input id={inputId} className={styles.input} {...props} />
    </div>
  );
}
