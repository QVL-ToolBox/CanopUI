import type { MotionProps, Transition } from "framer-motion";
import { useState } from "react";
import { motionDurationSeconds, motionEasing, useReducedMotion } from "../../motion";
import { motionSpring } from "../../motion/motionSpring";
import type { CanopQuickAddListOrigin } from "./QuickAddListItem";

export interface UseQuickAddListItemMotionOptions {
  arriving: boolean;
  from: CanopQuickAddListOrigin;
  listSignature: string;
}

export interface UseQuickAddListItemMotionResult {
  glowing: boolean;
  itemMotion: Pick<
    MotionProps,
    "initial" | "animate" | "exit" | "transition" | "layout" | "layoutDependency"
  >;
}

const DISTANCE: Record<CanopQuickAddListOrigin, string> = { above: "-1.25rem", below: "1.25rem" };
const INSTANT: Transition = { duration: 0 };

const SETTLE: Transition = {
  ...motionSpring.soft,
  opacity: { duration: motionDurationSeconds.base },
  layout: motionSpring.soft,
};

const LEAVE: Transition = {
  duration: motionDurationSeconds.fast,
  ease: motionEasing.accelerate,
};

export function useQuickAddListItemMotion({
  arriving,
  from,
  listSignature,
}: UseQuickAddListItemMotionOptions): UseQuickAddListItemMotionResult {
  const reduced = useReducedMotion();
  const [arrived] = useState(arriving);
  const animated = arrived && !reduced;

  return {
    glowing: animated,
    itemMotion: {
      initial: animated ? { opacity: 0, y: DISTANCE[from], scale: 0.97 } : false,
      animate: { opacity: 1, y: 0, scale: 1 },
      exit: { opacity: 0, scale: 0.97, transition: reduced ? INSTANT : LEAVE },
      transition: reduced ? INSTANT : SETTLE,
      layout: reduced ? false : "position",
      layoutDependency: listSignature,
    },
  };
}
