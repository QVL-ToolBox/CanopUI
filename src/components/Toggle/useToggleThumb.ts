import { useSpring, useTransform, useVelocity, type MotionStyle } from "framer-motion";
import { useEffect } from "react";
import { useReducedMotion } from "../../motion";
import { motionSpring } from "../../motion/motionSpring";
import { travelSquash } from "../../motion/squash";

export interface UseToggleThumbOptions {
  checked: boolean;
  disabled: boolean;
  travelRem: number;
}

export interface UseToggleThumbResult {
  thumbStyle: MotionStyle;
  pressHandlers: {
    onPointerDown: () => void;
    onPointerUp: () => void;
    onPointerLeave: () => void;
    onPointerCancel: () => void;
  };
}

const PRESS_STRETCH = 0.14;
const PRESS_FLATTEN = 0.1;

export function useToggleThumb({
  checked,
  disabled,
  travelRem,
}: UseToggleThumbOptions): UseToggleThumbResult {
  const reduced = useReducedMotion();
  const target = checked ? 1 : 0;
  const progress = useSpring(target, motionSpring.snappy);
  const pressure = useSpring(0, motionSpring.bouncy);
  const velocity = useVelocity(progress);

  useEffect(() => {
    if (reduced) progress.jump(target);
    else progress.set(target);
  }, [progress, reduced, target]);

  useEffect(() => {
    if (disabled || reduced) pressure.jump(0);
  }, [disabled, pressure, reduced]);

  const x = useTransform(progress, (crossed: number) => `${crossed * travelRem}rem`);
  const scaleX = useTransform(
    [velocity, pressure],
    ([speed, press]: number[]) => travelSquash(speed).scaleX + press * PRESS_STRETCH,
  );
  const scaleY = useTransform(
    [velocity, pressure],
    ([speed, press]: number[]) => travelSquash(speed).scaleY - press * PRESS_FLATTEN,
  );

  const press = () => {
    if (!disabled && !reduced) pressure.set(1);
  };
  const release = () => pressure.set(0);

  return {
    thumbStyle: { x, scaleX, scaleY },
    pressHandlers: {
      onPointerDown: press,
      onPointerUp: release,
      onPointerLeave: release,
      onPointerCancel: release,
    },
  };
}
