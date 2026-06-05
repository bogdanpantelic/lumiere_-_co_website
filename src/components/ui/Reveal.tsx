import {
  createElement,
  type CSSProperties,
  type ReactNode,
} from "react";
import { useInView } from "../../lib/useInView";
import styles from "./Reveal.module.css";

type RevealElement = "div" | "section" | "article" | "li" | "header" | "figure";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: RevealElement;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>();

  const style: CSSProperties | undefined = delay
    ? { transitionDelay: `${delay}ms` }
    : undefined;

  return createElement(
    Tag,
    {
      ref,
      className: `${styles.reveal} ${inView ? styles.visible : ""} ${className}`.trim(),
      style,
    },
    children,
  );
}
