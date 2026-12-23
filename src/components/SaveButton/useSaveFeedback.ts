import { useSpring, type MotionValue } from "framer-motion";
import { useEffect, useState, type MouseEvent } from "react";
import { useReducedMotion } from "../../motion";
import { motionSpring } from "../../motion/motionSpring";
import type { CanopSaveState } from "./useSaveButton";

export interface UseSaveFeedbackResult {
  scale: MotionValue<number>;
  confirmed: boolean;
  reduced: boolean;
  handleClick: (event: MouseEvent<HTMLButtonElement>) => void;
}

const TIGHTENED_SCALE = 0.8;
const CONFIRMATION_MS = 1400;

export function useSaveFeedback(
  state: CanopSaveState,
  save: () => Promise<void>,
): UseSaveFeedbackResult {
  const reduced = useReducedMotion();
  const scale = useSpring(1, motionSpring.bouncy);
  const [acknowledged, setAcknowledged] = useState(false);
  const tightened = state === "saving" && !reduced;

  useEffect(() => {
    if (reduced) scale.jump(1);
    else scale.set(tightened ? TIGHTENED_SCALE : 1);
  }, [reduced, scale, tightened]);

  useEffect(() => {
    if (state !== "saved") return;
    const timer = window.setTimeout(() => setAcknowledged(true), CONFIRMATION_MS);
    return () => {
      window.clearTimeout(timer);
      setAcknowledged(false);
    };
  }, [state]);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    const continuesMultiClick = event.detail > 1;
    if (!continuesMultiClick) void save();
  };

  return { scale, confirmed: state === "saved" && !acknowledged, reduced, handleClick };
}
