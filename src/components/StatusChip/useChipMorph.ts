import { animate } from "framer-motion";
import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import { useReducedMotion } from "../../motion";
import { motionSpring } from "../../motion/motionSpring";

export interface UseChipMorphOptions {
  label: string;
  icon: string | undefined;
  size: string;
}

export interface UseChipMorphResult {
  chipRef: RefObject<HTMLDivElement | null>;
  labelChanges: number;
  reduced: boolean;
}

export const CHIP_RESIZING_ATTRIBUTE = "data-resizing";

const NEGLIGIBLE_WIDTH_CHANGE = 0.5;

function widthOf(chip: HTMLElement): number {
  return Number.parseFloat(getComputedStyle(chip).width);
}

function useLabelChanges(label: string): number {
  const [shown, setShown] = useState({ label, changes: 0 });
  if (shown.label !== label) setShown({ label, changes: shown.changes + 1 });
  return shown.changes;
}

export function useChipMorph({ label, icon, size }: UseChipMorphOptions): UseChipMorphResult {
  const reduced = useReducedMotion();
  const chipRef = useRef<HTMLDivElement>(null);
  const restingWidth = useRef<number | null>(null);
  const labelChanges = useLabelChanges(label);

  useLayoutEffect(() => {
    const chip = chipRef.current;
    if (!chip) return;

    const release = () => {
      chip.style.width = "";
      chip.removeAttribute(CHIP_RESIZING_ATTRIBUTE);
    };
    const from = chip.style.width === "" ? restingWidth.current : widthOf(chip);
    release();
    const to = widthOf(chip);
    restingWidth.current = to;
    if (reduced || from === null || !(Math.abs(to - from) > NEGLIGIBLE_WIDTH_CHANGE)) return;

    chip.style.width = `${from}px`;
    chip.setAttribute(CHIP_RESIZING_ATTRIBUTE, "on");
    const controls = animate(from, to, {
      ...motionSpring.soft,
      onUpdate: (width) => {
        chip.style.width = `${width}px`;
      },
      onComplete: release,
    });
    return () => controls.stop();
  }, [label, icon, size, reduced]);

  return { chipRef, labelChanges, reduced };
}
