import { animate, useMotionValue, type MotionValue } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import { useReducedMotion } from "../../motion";
import { motionSpring } from "../../motion/motionSpring";

const HOLD_SECONDS = 1;

export interface UseHoldProgressOptions {
  open: boolean;
  loading: boolean;
  onComplete: () => void;
  onReleasedEarly: () => void;
}

export interface UseHoldProgressResult {
  progress: MotionValue<number>;
  press: () => void;
  release: () => void;
}

export function useHoldProgress({
  open,
  loading,
  onComplete,
  onReleasedEarly,
}: UseHoldProgressOptions): UseHoldProgressResult {
  const reduced = useReducedMotion();
  const progress = useMotionValue(0);
  const running = useRef<ReturnType<typeof animate> | null>(null);
  const pressed = useRef(false);
  const completed = useRef(false);
  const latestOnComplete = useRef(onComplete);
  const available = open && !loading;

  useEffect(() => {
    latestOnComplete.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (available) return;
    pressed.current = false;
    running.current?.stop();
    if (loading) progress.jump(0);
  }, [available, loading, progress]);

  useEffect(() => () => running.current?.stop(), []);

  const press = useCallback(() => {
    if (!available || pressed.current) return;
    pressed.current = true;
    completed.current = false;
    running.current?.stop();
    progress.jump(0);
    running.current = animate(progress, 1, {
      duration: HOLD_SECONDS,
      ease: "linear",
      onComplete: () => {
        completed.current = true;
        latestOnComplete.current();
      },
    });
  }, [available, progress]);

  const release = useCallback(() => {
    if (!pressed.current) return;
    pressed.current = false;
    running.current?.stop();
    if (reduced) progress.jump(0);
    else running.current = animate(progress, 0, motionSpring.soft);
    if (!completed.current) onReleasedEarly();
  }, [onReleasedEarly, progress, reduced]);

  return { progress, press, release };
}
