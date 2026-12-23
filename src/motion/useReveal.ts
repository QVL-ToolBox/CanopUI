import { animate, useMotionValue, useTransform, type MotionStyle } from "framer-motion";
import { useEffect, useRef, type RefObject } from "react";
import { motionSpring } from "./motionSpring";
import { closestScrollContainer, visibleBoundsOf } from "./scrollContainer";
import { useReducedMotion } from "./useReducedMotion";

const RISE_REM = 1;
const VISIBLE_SHARE = 0.15;
const VISIBLE_SHARE_OF_SCREEN = 0.3;

export interface UseRevealResult {
  ref: RefObject<HTMLDivElement | null>;
  style: MotionStyle;
}

function thresholdFor(element: HTMLElement): number {
  const { top, bottom } = visibleBoundsOf(closestScrollContainer(element.parentElement));
  const height = Math.max(element.offsetHeight, 1);
  return Math.min(VISIBLE_SHARE, ((bottom - top) * VISIBLE_SHARE_OF_SCREEN) / height);
}

function isBelowTheFold(element: HTMLElement): boolean {
  const { bottom } = visibleBoundsOf(closestScrollContainer(element.parentElement));
  return element.getBoundingClientRect().top >= bottom;
}

export function useReveal(delay: number): UseRevealResult {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const progress = useMotionValue(1);

  useEffect(() => {
    const element = ref.current;
    if (!element || reduced || typeof IntersectionObserver === "undefined") return;
    let hidden = false;
    let arrival: ReturnType<typeof animate> | null = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          observer.disconnect();
          if (hidden) arrival = animate(progress, 1, { ...motionSpring.soft, delay });
        } else if (!hidden && isBelowTheFold(element)) {
          hidden = true;
          progress.jump(0);
        }
      },
      { threshold: thresholdFor(element) },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      arrival?.stop();
      progress.jump(1);
    };
  }, [delay, progress, reduced]);

  const y = useTransform(progress, (shown: number) => `${(1 - shown) * RISE_REM}rem`);
  return { ref, style: { opacity: progress, y } };
}
