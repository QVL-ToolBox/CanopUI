interface ShakeStep {
  at: number;
  shiftRem: number;
}

const SHAKE_STEPS: readonly ShakeStep[] = [
  { at: 20, shiftRem: -0.4375 },
  { at: 45, shiftRem: 0.375 },
  { at: 70, shiftRem: -0.25 },
  { at: 90, shiftRem: 0.125 },
];

const SHAKE_EASING = "ease";

export const SHAKE_DURATION_SECONDS = 0.35;

function shifted(shiftRem: number): string {
  return `translateX(${shiftRem}rem)`;
}

export const shakeKeyframes: Record<string, { transform: string }> = Object.fromEntries(
  SHAKE_STEPS.map(({ at, shiftRem }) => [`${at}%`, { transform: shifted(shiftRem) }]),
);

export function shakeElement(element: HTMLElement, strength = 1): void {
  const rest = { transform: shifted(0), easing: SHAKE_EASING };
  const steps = SHAKE_STEPS.map(({ at, shiftRem }) => ({
    offset: at / 100,
    transform: shifted(shiftRem * strength),
    easing: SHAKE_EASING,
  }));
  element.animate?.([rest, ...steps, rest], { duration: SHAKE_DURATION_SECONDS * 1000 });
}
