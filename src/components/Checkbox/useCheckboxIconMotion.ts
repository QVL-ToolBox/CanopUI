import type { TargetAndTransition, Transition } from "framer-motion";
import { motionDurationSeconds, motionEasing, useReducedMotion } from "../../motion";
import { motionSpring } from "../../motion/motionSpring";
import type { CanopCheckboxIconState } from "./SquircleCheckboxIcon";

export interface CheckboxIconLayerMotion {
  initial: false;
  animate: TargetAndTransition;
  transition: Transition;
}

export interface UseCheckboxIconMotionResult {
  outline: CheckboxIconLayerMotion;
  solid: CheckboxIconLayerMotion;
  check: CheckboxIconLayerMotion;
  dash: CheckboxIconLayerMotion;
}

const EMPTY_SOLID_SCALE = 0.55;
const ERASED_MARK_SCALE = 0.7;
const STROKE_DELAY = 0.05;
const INSTANT: Transition = { duration: 0 };

const { fast, base } = motionDurationSeconds;

const LEAVE: Transition = { duration: fast, ease: motionEasing.standard };

const SOLID_ENTER: Transition = {
  scale: motionSpring.bouncy,
  opacity: { duration: fast / 2 },
};

const STROKE_DRAW: Transition = {
  pathLength: { duration: base, ease: motionEasing.organic, delay: STROKE_DELAY },
  opacity: { duration: 0.01, delay: STROKE_DELAY },
  scale: { ...motionSpring.bouncy, delay: STROKE_DELAY },
};

function layer(
  animate: TargetAndTransition,
  transition: Transition,
  reduced: boolean,
): CheckboxIconLayerMotion {
  return { initial: false, animate, transition: reduced ? INSTANT : transition };
}

function markLayer(drawn: boolean, reduced: boolean): CheckboxIconLayerMotion {
  return layer(
    {
      pathLength: drawn ? 1 : 0,
      opacity: drawn ? 1 : 0,
      scale: drawn ? 1 : ERASED_MARK_SCALE,
    },
    drawn ? STROKE_DRAW : LEAVE,
    reduced,
  );
}

export function useCheckboxIconMotion(state: CanopCheckboxIconState): UseCheckboxIconMotionResult {
  const reduced = useReducedMotion();
  const filled = state !== "empty";

  return {
    outline: layer(
      { opacity: filled ? 0 : 1 },
      { duration: fast / 2, delay: filled ? fast : 0 },
      reduced,
    ),
    solid: layer(
      { opacity: filled ? 1 : 0, scale: filled ? 1 : EMPTY_SOLID_SCALE },
      filled ? SOLID_ENTER : LEAVE,
      reduced,
    ),
    check: markLayer(state === "checked", reduced),
    dash: markLayer(state === "indeterminate", reduced),
  };
}
