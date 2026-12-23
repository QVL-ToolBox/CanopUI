import type { MotionProps, Transition } from "framer-motion";
import { motionDurationSeconds, motionEasing, useReducedMotion } from "../../motion";
import { motionSpring } from "../../motion/motionSpring";

export type MultiSelectChipMotion = Pick<
  MotionProps,
  "initial" | "animate" | "exit" | "transition" | "layout" | "layoutDependency"
>;

const FOLDED_SCALE = 0.7;
const INSTANT: Transition = { duration: 0 };

const ENTER: Transition = {
  ...motionSpring.bouncy,
  opacity: { duration: motionDurationSeconds.fast },
  layout: motionSpring.soft,
};

const LEAVE: Transition = {
  duration: motionDurationSeconds.fast,
  ease: motionEasing.accelerate,
};

export function useMultiSelectChipMotion(selectionKey: string): MultiSelectChipMotion {
  const reduced = useReducedMotion();

  return {
    initial: reduced ? false : { opacity: 0, scale: FOLDED_SCALE },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: FOLDED_SCALE, transition: reduced ? INSTANT : LEAVE },
    transition: reduced ? INSTANT : ENTER,
    layout: reduced ? false : "position",
    layoutDependency: selectionKey,
  };
}
