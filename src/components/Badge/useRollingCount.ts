import type { Transition, Variants } from "framer-motion";
import { useState } from "react";
import { motionDurationSeconds, useReducedMotion } from "../../motion";
import { motionSpring } from "../../motion/motionSpring";

export type RollDirection = 1 | -1;

export interface UseRollingCountResult {
  reduced: boolean;
  direction: RollDirection;
}

const TRAVEL_PERCENT = 140;

const ROLL: Transition = {
  y: motionSpring.snappy,
  opacity: { duration: motionDurationSeconds.fast },
};

export const rollingCountVariants: Variants = {
  arriving: (direction: RollDirection) => ({ y: `${direction * TRAVEL_PERCENT}%`, opacity: 0 }),
  shown: { y: "0%", opacity: 1, transition: ROLL },
  leaving: (direction: RollDirection) => ({
    y: `${-direction * TRAVEL_PERCENT}%`,
    opacity: 0,
    transition: ROLL,
  }),
};

export function useRollingCount(value: number): UseRollingCountResult {
  const reduced = useReducedMotion();
  const [last, setLast] = useState<{ value: number; direction: RollDirection }>({
    value,
    direction: 1,
  });

  if (last.value !== value) {
    setLast({ value, direction: value > last.value ? 1 : -1 });
  }

  return { reduced, direction: last.direction };
}
