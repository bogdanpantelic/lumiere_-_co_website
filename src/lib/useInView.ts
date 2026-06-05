import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

interface UseInViewOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

function isInViewport(el: HTMLElement, rootMargin: string): boolean {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight;
  const marginMatch = rootMargin.match(/(-?\d+)px/);
  const bottomMargin = marginMatch ? Math.abs(parseInt(marginMatch[1], 10)) : 0;
  const threshold = vh - bottomMargin;
  return rect.top < threshold && rect.bottom > 0;
}

export function useInView<T extends HTMLElement>(
  options: UseInViewOptions = {},
): { ref: RefObject<T | null>; inView: boolean } {
  const { threshold = 0.15, rootMargin = "0px 0px -8% 0px", triggerOnce = true } =
    options;
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(true);
  const prefersReduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (prefersReduced) {
      setInView(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    setInView(isInViewport(el, rootMargin));
  }, [prefersReduced, rootMargin]);

  useEffect(() => {
    if (prefersReduced) return;

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (triggerOnce) observer.disconnect();
        } else if (!triggerOnce) {
          setInView(false);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReduced, threshold, rootMargin, triggerOnce]);

  return { ref, inView };
}
