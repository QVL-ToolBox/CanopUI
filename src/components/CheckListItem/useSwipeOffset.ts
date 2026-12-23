import { animate, useIsPresent, useMotionValue, type MotionValue } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import { motionDurationSeconds, motionEasing, useReducedMotion } from "../../motion";
import { motionSpring } from "../../motion/motionSpring";

export interface UseSwipeOffsetOptions {
  onHome: () => void;
  onDelete: (() => void) | undefined;
}

export interface UseSwipeOffsetResult {
  offset: MotionValue<number>;
  isLeaving: () => boolean;
  grab: () => number;
  goHome: () => void;
  flyAway: (rowWidth: number) => void;
}

const COMEBACK_DELAY_WHEN_ROW_SURVIVES = 160;

export function useSwipeOffset({ onHome, onDelete }: UseSwipeOffsetOptions): UseSwipeOffsetResult {
  const reduced = useReducedMotion();
  const present = useIsPresent();
  const offset = useMotionValue(0);
  const latest = useRef({ onHome, onDelete, present });
  const leaving = useRef(false);
  const comeback = useRef<number | undefined>(undefined);

  useEffect(() => {
    latest.current = { onHome, onDelete, present };
  }, [onDelete, onHome, present]);

  const confirmDelete = useCallback(() => {
    if (!leaving.current) return;
    leaving.current = false;
    latest.current.onDelete?.();
  }, []);

  const goHome = useCallback(() => {
    if (reduced) {
      offset.jump(0);
      latest.current.onHome();
      return;
    }
    animate(offset, 0, { ...motionSpring.snappy, onComplete: () => latest.current.onHome() });
  }, [offset, reduced]);

  const flyAway = useCallback(
    (rowWidth: number) => {
      leaving.current = true;
      if (reduced) {
        confirmDelete();
        goHome();
        return;
      }
      animate(offset, -rowWidth, {
        duration: motionDurationSeconds.base,
        ease: motionEasing.accelerate,
        onComplete: () => {
          confirmDelete();
          comeback.current = window.setTimeout(() => {
            if (latest.current.present) goHome();
          }, COMEBACK_DELAY_WHEN_ROW_SURVIVES);
        },
      });
    },
    [confirmDelete, goHome, offset, reduced],
  );

  const grab = useCallback(() => {
    window.clearTimeout(comeback.current);
    offset.stop();
    return offset.get();
  }, [offset]);

  const isLeaving = useCallback(() => leaving.current, []);

  useEffect(
    () => () => {
      window.clearTimeout(comeback.current);
      offset.stop();
      confirmDelete();
    },
    [confirmDelete, offset],
  );

  return { offset, isLeaving, grab, goHome, flyAway };
}
