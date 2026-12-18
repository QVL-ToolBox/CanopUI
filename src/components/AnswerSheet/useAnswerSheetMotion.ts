import type { TargetAndTransition, Transition } from "framer-motion";
import { motionDurationSeconds, motionEasing, useReducedMotion } from "../../motion";

export interface AnswerSheetMotion {
  initial: TargetAndTransition | false;
  animate: TargetAndTransition;
  exit: TargetAndTransition;
  transition: Transition;
}

export interface UseAnswerSheetMotionResult {
  panel: AnswerSheetMotion;
  mark: AnswerSheetMotion;
}

const RISE_DISTANCE = "2.5rem";
const MARK_DELAY_AFTER_PANEL = motionDurationSeconds.fast;
const INSTANT: Transition = { duration: 0 };

const STILL: AnswerSheetMotion = {
  initial: false,
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, transition: INSTANT },
  transition: INSTANT,
};

const RISING_PANEL: AnswerSheetMotion = {
  initial: { opacity: 0, y: RISE_DISTANCE },
  animate: { opacity: 1, y: 0 },
  exit: {
    opacity: 0,
    y: RISE_DISTANCE,
    transition: { duration: motionDurationSeconds.fast, ease: motionEasing.accelerate },
  },
  transition: { duration: motionDurationSeconds.slow, ease: motionEasing.organic },
};

const POPPING_MARK: AnswerSheetMotion = {
  initial: { opacity: 0, scale: 0.4 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, transition: INSTANT },
  transition: {
    duration: motionDurationSeconds.slow,
    ease: motionEasing.springSoft,
    delay: MARK_DELAY_AFTER_PANEL,
  },
};

export function useAnswerSheetMotion(animated: boolean): UseAnswerSheetMotionResult {
  const reduced = useReducedMotion();
  if (!animated || reduced) return { panel: STILL, mark: STILL };
  return { panel: RISING_PANEL, mark: POPPING_MARK };
}
