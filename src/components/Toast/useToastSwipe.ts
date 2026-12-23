import {
  animate,
  useMotionValue,
  useTransform,
  type MotionStyle,
  type PanInfo,
} from "framer-motion";
import { useLayoutEffect, useRef, type MouseEvent as ReactMouseEvent } from "react";
import { motionDurationSeconds, motionEasing, useReducedMotion } from "../../motion";
import { motionSpring } from "../../motion/motionSpring";

export interface ToastSwipeProps {
  drag: "x";
  dragMomentum: false;
  onDragStart: () => void;
  onClickCapture: (event: ReactMouseEvent<HTMLElement>) => void;
  onDragEnd: (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => void;
  style: MotionStyle;
}

const DISMISS_DISTANCE = 96;
const PROJECTION_SECONDS = 0.2;
const FADE_DISTANCE = 280;

export function useToastSwipe(open: boolean, onDismiss: () => void): ToastSwipeProps {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const clickEndsSwipe = useRef(false);
  const opacity = useTransform(x, (offset: number) =>
    Math.max(1 - Math.abs(offset) / FADE_DISTANCE, 0),
  );

  useLayoutEffect(() => {
    if (open) x.jump(0);
  }, [open, x]);

  const settle = () => {
    if (reduced) x.jump(0);
    else animate(x, 0, motionSpring.snappy);
  };

  const flyAway = (destination: number) => {
    if (reduced) return;
    animate(x, Math.sign(destination) * FADE_DISTANCE, {
      duration: motionDurationSeconds.base,
      ease: motionEasing.decelerate,
    });
  };

  return {
    drag: "x",
    dragMomentum: false,
    onDragStart: () => {
      clickEndsSwipe.current = true;
    },
    onClickCapture: (event) => {
      if (!clickEndsSwipe.current) return;
      clickEndsSwipe.current = false;
      event.preventDefault();
      event.stopPropagation();
    },
    onDragEnd: (_event, { offset, velocity }) => {
      window.setTimeout(() => {
        clickEndsSwipe.current = false;
      });
      const destination = offset.x + velocity.x * PROJECTION_SECONDS;
      if (Math.abs(destination) < DISMISS_DISTANCE) {
        settle();
        return;
      }
      flyAway(destination);
      onDismiss();
    },
    style: { x, opacity },
  };
}
