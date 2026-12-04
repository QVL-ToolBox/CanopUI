import { useEffect, useRef, useState } from "react";
import { animate } from "framer-motion";
import type { CanopMotionEasing } from "../tokens";
import { motionEasing } from "./motionTokens";
import { useReducedMotion } from "./useReducedMotion";

export interface UseCountUpOptions {
  durationSeconds?: number;
  easing?: CanopMotionEasing;
  disabled?: boolean;
}

const COUNT_UP_SECONDS = 1.6;

export function useCountUp(
  target: number,
  {
    durationSeconds = COUNT_UP_SECONDS,
    easing = "organic",
    disabled = false,
  }: UseCountUpOptions = {},
): number {
  const reduced = useReducedMotion();
  const still = reduced || disabled;
  const [shown, setShown] = useState(0);
  const current = useRef(0);

  useEffect(() => {
    if (still) {
      current.current = target;
      setShown(target);
      return;
    }
    const controls = animate(current.current, target, {
      duration: durationSeconds,
      ease: motionEasing[easing],
      onUpdate: (value) => {
        current.current = value;
        setShown(value);
      },
    });
    return () => controls.stop();
  }, [target, still, durationSeconds, easing]);

  return still ? target : shown;
}
