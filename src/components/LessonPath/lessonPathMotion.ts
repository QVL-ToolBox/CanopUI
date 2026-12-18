import type { TargetAndTransition, Transition } from "framer-motion";
import { motionEasing } from "../../motion";

export interface LessonPathEntrance {
  initial: TargetAndTransition | false;
  animate: TargetAndTransition;
  transition: Transition;
}

const MILESTONE_SPRING: Transition = { type: "spring", stiffness: 320, damping: 18 };
const MILESTONE_STAGGER_SECONDS = 0.06;
const MILESTONE_STAGGER_CAP_SECONDS = 0.6;
const ROAD_FADE_SECONDS = 0.6;
const TRAVELED_DELAY_SECONDS = 0.35;

const STILL: LessonPathEntrance = {
  initial: false,
  animate: { opacity: 1, scale: 1, y: "0rem" },
  transition: { duration: 0 },
};

export function milestoneEntrance(play: boolean, index: number): LessonPathEntrance {
  if (!play) return STILL;
  return {
    initial: { opacity: 0, scale: 0.5, y: "1rem" },
    animate: { opacity: 1, scale: 1, y: "0rem" },
    transition: {
      ...MILESTONE_SPRING,
      delay: Math.min(index * MILESTONE_STAGGER_SECONDS, MILESTONE_STAGGER_CAP_SECONDS),
    },
  };
}

export function roadEntrance(play: boolean, traveled: boolean): LessonPathEntrance {
  if (!play) return { ...STILL, animate: { opacity: 1 } };
  return {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: {
      duration: ROAD_FADE_SECONDS,
      ease: motionEasing.organic,
      delay: traveled ? TRAVELED_DELAY_SECONDS : 0,
    },
  };
}
