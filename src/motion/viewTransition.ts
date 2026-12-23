import { flushSync } from "react-dom";
import { skipTransitionOnInput } from "./viewTransitionInput";

export interface ViewTransitionRun {
  update: () => void;
  reduced: boolean;
  css: string;
  beforeCapture?: () => void;
  afterUpdate?: () => void;
  onReady?: () => void;
  onSettled?: () => void;
}

const CALM_AFTER_INTERRUPTION_MS = 600;

let interruptActiveRun: (() => void) | null = null;
let lastInterruptionAt = Number.NEGATIVE_INFINITY;

function isCalm(): boolean {
  return performance.now() - lastInterruptionAt > CALM_AFTER_INTERRUPTION_MS;
}

export function supportsViewTransitions(): boolean {
  return typeof document !== "undefined" && typeof document.startViewTransition === "function";
}

function adoptStyles(css: string): () => void {
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(css);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
  return () => {
    document.adoptedStyleSheets = document.adoptedStyleSheets.filter((other) => other !== sheet);
  };
}

export function runViewTransition({
  update,
  reduced,
  css,
  beforeCapture,
  afterUpdate,
  onReady,
  onSettled,
}: ViewTransitionRun): void {
  interruptActiveRun?.();
  if (reduced || !supportsViewTransitions() || !isCalm()) {
    if (!isCalm()) lastInterruptionAt = performance.now();
    update();
    return;
  }

  let settled = false;
  const dropStyles = adoptStyles(css);
  beforeCapture?.();

  const transition = document.startViewTransition(() => {
    flushSync(update);
    if (!settled) afterUpdate?.();
  });
  const interrupt = () => {
    lastInterruptionAt = performance.now();
    transition.skipTransition();
  };
  const stopListening = skipTransitionOnInput(interrupt);

  const settle = () => {
    if (settled) return;
    settled = true;
    if (interruptActiveRun === interrupt) interruptActiveRun = null;
    stopListening();
    dropStyles();
    onSettled?.();
  };
  interruptActiveRun = interrupt;

  transition.ready.then(
    () => {
      if (!settled) onReady?.();
    },
    () => undefined,
  );
  transition.finished.then(settle, settle);
}
