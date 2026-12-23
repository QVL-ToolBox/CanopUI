const REDUCE_CONDITION = /\(\s*prefers-reduced-motion\s*(:\s*reduce\s*)?\)/g;
const NO_PREFERENCE_CONDITION = /\(\s*prefers-reduced-motion\s*:\s*no-preference\s*\)/g;
const ALWAYS_TRUE = "(min-width: 0rem)";
const ALWAYS_FALSE = "(max-width: 0rem)";

const listeners = new Set<() => void>();
let restoreMatchMedia: (() => void) | null = null;

function asIfReducedMotion(query: string): string {
  return query
    .replace(REDUCE_CONDITION, ALWAYS_TRUE)
    .replace(NO_PREFERENCE_CONDITION, ALWAYS_FALSE);
}

function overrideMatchMedia(): () => void {
  const systemMatchMedia = window.matchMedia;
  window.matchMedia = (query) => systemMatchMedia.call(window, asIfReducedMotion(query));
  return () => {
    window.matchMedia = systemMatchMedia;
  };
}

export function isReducedMotionSimulated(): boolean {
  return restoreMatchMedia !== null;
}

export function subscribeToReducedMotionSimulation(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function simulateReducedMotion(active: boolean): void {
  if (active === isReducedMotionSimulated()) return;
  if (restoreMatchMedia) {
    restoreMatchMedia();
    restoreMatchMedia = null;
  } else {
    restoreMatchMedia = overrideMatchMedia();
  }
  listeners.forEach((listener) => listener());
}
