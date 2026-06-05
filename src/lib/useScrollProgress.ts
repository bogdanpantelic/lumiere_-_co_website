import { useEffect, useRef, useState, type RefObject } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

interface ScrollProgressOptions {
  /** Max parallax offset in pixels */
  maxOffset?: number;
  /** Speed multiplier (0–1, lower = slower) */
  speed?: number;
}

/**
 * Returns a scroll progress value (0–1) for an element within the viewport,
 * and a computed parallax offset in pixels.
 */
export function useParallaxOffset<T extends HTMLElement>(
  options: ScrollProgressOptions = {},
): { ref: RefObject<T | null>; offset: number; progress: number } {
  const { maxOffset = 16, speed = 0.5 } = options;
  const ref = useRef<T>(null);
  const [offset, setOffset] = useState(0);
  const [progress, setProgress] = useState(0);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReduced) {
      setOffset(0);
      setProgress(0);
      return;
    }

    const el = ref.current;
    if (!el) return;

    let rafId = 0;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const elCenter = rect.top + rect.height / 2;
      const viewportCenter = vh / 2;
      const distance = elCenter - viewportCenter;
      const normalized = Math.max(-1, Math.min(1, distance / vh));
      const prog = (vh - rect.top) / (vh + rect.height);
      setProgress(Math.max(0, Math.min(1, prog)));
      setOffset(normalized * maxOffset * speed);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [prefersReduced, maxOffset, speed]);

  return { ref, offset, progress };
}
