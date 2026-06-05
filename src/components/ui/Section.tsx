import type { ReactNode } from "react";
import styles from "./Section.module.css";

interface SectionProps {
  id?: string;
  children: ReactNode;
  variant?: "default" | "cream" | "sage" | "dark";
  className?: string;
}

export function Section({
  id,
  children,
  variant = "default",
  className = "",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`${styles.section} ${styles[variant]} ${className}`.trim()}
    >
      {children}
    </section>
  );
}
