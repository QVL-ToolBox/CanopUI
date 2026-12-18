import type { TargetAndTransition, Transition } from "framer-motion";
import { useReducedMotion } from "../../motion";
import { PODIUM_REVEAL_DELAY_SECONDS, type PodiumPlace } from "./podiumPlaces";

export interface PodiumMotion {
  initial: TargetAndTransition | false;
  animate: TargetAndTransition;
  transition: Transition;
}

export interface UsePodiumPlaceMotionResult {
  step: PodiumMotion;
  crest: PodiumMotion;
}

const STEP_SPRING: Transition = { type: "spring", stiffness: 170, damping: 18, mass: 0.9 };
const CREST_SPRING: Transition = { type: "spring", stiffness: 260, damping: 15 };
const CREST_AFTER_STEP_SECONDS = 0.22;
const STILL: Transition = { duration: 0 };

const STEP_HIDDEN: TargetAndTransition = { scaleY: 0 };
const STEP_SHOWN: TargetAndTransition = { scaleY: 1 };
const CREST_HIDDEN: TargetAndTransition = { opacity: 0, y: "0.75rem", scale: 0.8 };
const CREST_SHOWN: TargetAndTransition = { opacity: 1, y: 0, scale: 1 };

export function usePodiumPlaceMotion(
  place: PodiumPlace,
  animated: boolean,
): UsePodiumPlaceMotionResult {
  const reduced = useReducedMotion();
  const play = animated && !reduced;
  const delay = PODIUM_REVEAL_DELAY_SECONDS[place];

  return {
    step: {
      initial: play ? STEP_HIDDEN : false,
      animate: STEP_SHOWN,
      transition: play ? { ...STEP_SPRING, delay } : STILL,
    },
    crest: {
      initial: play ? CREST_HIDDEN : false,
      animate: CREST_SHOWN,
      transition: play ? { ...CREST_SPRING, delay: delay + CREST_AFTER_STEP_SECONDS } : STILL,
    },
  };
}
