import type { TargetAndTransition, Transition } from "framer-motion";

const EMBLEM_SPRING: Transition = { type: "spring", stiffness: 260, damping: 14 };
const TILE_SPRING: Transition = { type: "spring", stiffness: 320, damping: 24 };
const BADGE_SPRING: Transition = { type: "spring", stiffness: 500, damping: 16 };

const TILES_START_SECONDS = 0.18;
const TILE_STAGGER_SECONDS = 0.08;
const BADGE_DELAY_SECONDS = 0.7;

export interface SessionSummaryEntrance {
  initial: TargetAndTransition | false;
  animate: TargetAndTransition;
  transition: Transition;
}

const SETTLED: TargetAndTransition = { opacity: 1, y: "0rem", scale: 1, rotate: 0 };
const STILL: SessionSummaryEntrance = {
  initial: false,
  animate: SETTLED,
  transition: { duration: 0 },
};

export function emblemEntrance(play: boolean): SessionSummaryEntrance {
  if (!play) return STILL;
  return {
    initial: { opacity: 0, scale: 0.4, rotate: -14 },
    animate: SETTLED,
    transition: EMBLEM_SPRING,
  };
}

export function tileEntrance(play: boolean, index: number): SessionSummaryEntrance {
  if (!play) return STILL;
  return {
    initial: { opacity: 0, y: "0.75rem", scale: 0.92 },
    animate: SETTLED,
    transition: { ...TILE_SPRING, delay: TILES_START_SECONDS + index * TILE_STAGGER_SECONDS },
  };
}

export function badgeEntrance(play: boolean): SessionSummaryEntrance {
  if (!play) return STILL;
  return {
    initial: { opacity: 0, scale: 0, rotate: -20 },
    animate: SETTLED,
    transition: { ...BADGE_SPRING, delay: BADGE_DELAY_SECONDS },
  };
}
