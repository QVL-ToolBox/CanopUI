import { animate } from "framer-motion";
import { useLayoutEffect, useRef, type RefObject } from "react";
import { useReducedMotion } from "../../motion";
import { motionSpring } from "../../motion/motionSpring";

const NEGLIGIBLE_HEIGHT_CHANGE = 0.5;

function heightOf(frame: HTMLElement): number {
  return Number.parseFloat(getComputedStyle(frame).height);
}

export function useFluidHeight(contentKey: string): RefObject<HTMLDivElement | null> {
  const reduced = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const restingHeight = useRef<number | null>(null);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const release = () => {
      frame.style.height = "";
      frame.style.overflow = "";
    };
    const from = frame.style.height === "" ? restingHeight.current : heightOf(frame);
    release();
    const to = heightOf(frame);
    restingHeight.current = to;
    if (reduced || from === null || !(Math.abs(to - from) > NEGLIGIBLE_HEIGHT_CHANGE)) return;

    frame.style.height = `${from}px`;
    frame.style.overflow = "hidden";
    const controls = animate(from, to, {
      ...motionSpring.soft,
      onUpdate: (height) => {
        frame.style.height = `${Math.max(height, 0)}px`;
      },
      onComplete: release,
    });
    return () => controls.stop();
  }, [contentKey, reduced]);

  return frameRef;
}
