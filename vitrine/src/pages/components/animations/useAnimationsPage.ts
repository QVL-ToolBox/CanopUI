import { useCallback } from "react";
import { useDocLocale } from "../../../i18n/useDocLocale";
import {
  useReducedMotionSimulation,
  type UseReducedMotionSimulationResult,
} from "../../../motion/useReducedMotionSimulation";
import { animationAnchor } from "./animationDemos";
import type { AnimationDemo } from "./animationDemo";
import { animationsPageTexts, type AnimationsPageTexts } from "./animationsPageTexts";

export interface UseAnimationsPageResult {
  texts: AnimationsPageTexts;
  motion: UseReducedMotionSimulationResult;
  scrollToDemo: (demo: AnimationDemo) => void;
}

export function useAnimationsPage(): UseAnimationsPageResult {
  const texts = animationsPageTexts[useDocLocale()];
  const motion = useReducedMotionSimulation();
  const { reduced } = motion;

  const scrollToDemo = useCallback(
    (demo: AnimationDemo) => {
      document
        .getElementById(animationAnchor(demo))
        ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    },
    [reduced],
  );

  return { texts, motion, scrollToDemo };
}
