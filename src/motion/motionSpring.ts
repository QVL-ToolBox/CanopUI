export type CanopMotionSpring = "soft" | "snappy" | "bouncy";

export interface CanopSpringTransition {
  type: "spring";
  stiffness: number;
  damping: number;
  mass: number;
}

export const motionSpring: Record<CanopMotionSpring, CanopSpringTransition> = {
  soft: { type: "spring", stiffness: 240, damping: 26, mass: 0.9 },
  snappy: { type: "spring", stiffness: 520, damping: 26, mass: 0.8 },
  bouncy: { type: "spring", stiffness: 420, damping: 18, mass: 0.8 },
};
