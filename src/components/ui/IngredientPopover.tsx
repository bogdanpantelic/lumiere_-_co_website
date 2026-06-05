import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import type { Ingredient } from "../../data/ingredients";
import styles from "./IngredientPopover.module.css";

interface IngredientPopoverProps {
  ingredient: Ingredient;
  children: ReactNode;
  triggerClassName?: string;
}

export function IngredientPopover({
  ingredient,
  children,
  triggerClassName = "",
}: IngredientPopoverProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") close();
    };

    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        panelRef.current?.contains(target) ||
        triggerRef.current?.contains(target)
      ) {
        return;
      }
      close();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [open, close]);

  const onTriggerKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpen((o) => !o);
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={`${styles.trigger} ${triggerClassName}`.trim()}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onTriggerKeyDown}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls={open ? titleId : undefined}
      >
        {children}
      </button>
      {open &&
        createPortal(
          <div className={styles.backdrop} role="presentation">
            <div
              ref={panelRef}
              className={styles.panel}
              role="dialog"
              aria-labelledby={titleId}
              aria-modal="true"
            >
              <button
                type="button"
                className={styles.close}
                onClick={close}
                aria-label="Close ingredient details"
              >
                ×
              </button>
              <p className={styles.eyebrow}>{ingredient.region}</p>
              <h3 id={titleId} className={styles.title}>
                {ingredient.name}
              </h3>
              <p className={styles.description}>{ingredient.description}</p>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
