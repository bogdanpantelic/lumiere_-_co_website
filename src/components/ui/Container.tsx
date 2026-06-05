import type { ReactNode } from "react";
import styles from "./Container.module.css";

interface ContainerProps {
  children: ReactNode;
  narrow?: boolean;
}

export function Container({ children, narrow }: ContainerProps) {
  return (
    <div className={`${styles.container} ${narrow ? styles.narrow : ""}`}>
      {children}
    </div>
  );
}
