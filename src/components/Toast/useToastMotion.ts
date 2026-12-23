import { useSpring, type MotionStyle, type MotionValue } from "framer-motion";
import { useLayoutEffect } from "react";
import { useReducedMotion } from "../../motion";
import { motionSpring } from "../../motion/motionSpring";
import { remToPx, type ToastPlacement } from "./toastPlacement";

export interface UseToastMotionResult {
  stackStyle: MotionStyle;
  contentOpacity: MotionValue<number>;
}

const ENTER_DROP_REM = 3;
const ENTER_SCALE = 0.9;
const LEAVE_LIFT_REM = 1;

export function useToastMotion(
  open: boolean,
  placement: ToastPlacement | null,
): UseToastMotionResult {
  const reduced = useReducedMotion();
  const y = useSpring(0, motionSpring.soft);
  const scaleX = useSpring(1, motionSpring.soft);
  const scaleY = useSpring(1, motionSpring.soft);
  const opacity = useSpring(1, motionSpring.soft);
  const contentOpacity = useSpring(1, motionSpring.soft);

  useLayoutEffect(() => {
    if (reduced) return;
    if (!open) {
      y.set(y.get() - remToPx(LEAVE_LIFT_REM));
      return;
    }
    y.jump(-remToPx(ENTER_DROP_REM));
    scaleX.jump(ENTER_SCALE);
    scaleY.jump(ENTER_SCALE);
    opacity.jump(1);
    contentOpacity.jump(1);
  }, [contentOpacity, open, opacity, reduced, scaleX, scaleY, y]);

  useLayoutEffect(() => {
    if (!placement) return;
    const move = (value: MotionValue<number>, target: number) =>
      reduced ? value.jump(target) : value.set(target);
    move(y, placement.y);
    move(scaleX, placement.scaleX);
    move(scaleY, placement.scaleY);
    move(opacity, placement.opacity);
    move(contentOpacity, placement.contentOpacity);
  }, [contentOpacity, opacity, placement, reduced, scaleX, scaleY, y]);

  return { stackStyle: { y, scaleX, scaleY, opacity, originY: 1 }, contentOpacity };
}
