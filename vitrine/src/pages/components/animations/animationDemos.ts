import type { AnimationDemo } from "./animationDemo";

const demosByFile = import.meta.glob<AnimationDemo>("./*.demo.tsx", {
  eager: true,
  import: "demo",
});

export const ANIMATION_TOTAL = 21;

export const animationDemos: AnimationDemo[] = Object.values(demosByFile).sort(
  (first, second) => first.number - second.number,
);

export function animationCode(demo: AnimationDemo): string {
  return `A${demo.number}`;
}

export function animationAnchor(demo: AnimationDemo): string {
  return `animation-${demo.number}`;
}
