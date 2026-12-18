import type { Transition } from "framer-motion";
import { motionEasing } from "../../motion";

export const INSTANT: Transition = { duration: 0 };

export const FILL_SPRING: Transition = { type: "spring", stiffness: 110, damping: 19, mass: 1 };

export const FLASH_FADE: Transition = { duration: 0.7, ease: motionEasing.organic };

export const GAIN_POP: Transition = { type: "spring", stiffness: 420, damping: 22 };

export const CENTERED_ON_HEAD = "-50%";

export function fillOffset(ratio: number): string {
  return `${(ratio - 1) * 100}%`;
}
