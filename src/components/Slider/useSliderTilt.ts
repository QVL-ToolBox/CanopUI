import { useMotionValueEvent, useSpring } from "framer-motion";
import { useCallback, useEffect, useRef, type RefObject } from "react";
import { useReducedMotion } from "../../motion";
import { motionSpring } from "../../motion/motionSpring";

export interface UseSliderTiltOptions {
  value: number;
  min: number;
  max: number;
}

export interface UseSliderTiltResult {
  sliderRef: RefObject<HTMLSpanElement | null>;
  noteInput: (event: Event) => void;
}

const TILT_VAR = "--canop-slider-tilt";
const DRAG_TILT_LIMIT = 18;
const STEP_TILT_LIMIT = 5;
const DEGREES_PER_LAG = 160;
const DRAG_EVENT = /^(pointer|touch|mouse)/;

export const SLIDER_THUMB_TRANSFORM = `translate(-50%, -50%) rotate(var(${TILT_VAR}, 0deg))`;

function railFraction({ value, min, max }: UseSliderTiltOptions): number {
  const span = max - min;
  if (span <= 0) return 0;
  return Math.min(Math.max((value - min) / span, 0), 1);
}

function tiltFor(lag: number, limit: number): number {
  return -limit * Math.tanh((lag * DEGREES_PER_LAG) / limit);
}

export function useSliderTilt(options: UseSliderTiltOptions): UseSliderTiltResult {
  const reduced = useReducedMotion();
  const fraction = railFraction(options);
  const sliderRef = useRef<HTMLSpanElement>(null);
  const position = useRef(fraction);
  const limit = useRef(STEP_TILT_LIMIT);
  const draggedSinceLastValue = useRef(false);
  const trail = useSpring(fraction, motionSpring.soft);
  const tilt = useSpring(0, motionSpring.snappy);

  useMotionValueEvent(trail, "change", (reached) => {
    tilt.set(tiltFor(position.current - reached, limit.current));
  });

  useMotionValueEvent(tilt, "change", (angle) => {
    sliderRef.current?.style.setProperty(TILT_VAR, `${angle}deg`);
  });

  useEffect(() => {
    position.current = fraction;
    limit.current = draggedSinceLastValue.current ? DRAG_TILT_LIMIT : STEP_TILT_LIMIT;
    draggedSinceLastValue.current = false;
    if (reduced) {
      trail.jump(fraction);
      tilt.jump(0);
    } else {
      trail.set(fraction);
    }
  }, [fraction, reduced, tilt, trail]);

  const noteInput = useCallback((event: Event) => {
    draggedSinceLastValue.current = DRAG_EVENT.test(event.type);
  }, []);

  return { sliderRef, noteInput };
}
