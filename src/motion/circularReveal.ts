import { tokens } from "../tokens";
import { motionDurationSeconds } from "./motionTokens";
import { runViewTransition } from "./viewTransition";

export interface CircularRevealOptions {
  origin: Element | null;
  update: () => void;
  reduced: boolean;
}

const NEW_PAGE = "::view-transition-new(root)";

const REVEAL_CSS = `
::view-transition-old(root), ${NEW_PAGE} {
  animation: none;
  mix-blend-mode: normal;
}`;

const MOVEMENT_PROPERTIES = new Set(["transform", "translate", "scale", "rotate", "opacity"]);

function finishColorTransitions(): void {
  document.getAnimations().forEach((animation) => {
    if (!(animation instanceof CSSTransition)) return;
    if (!MOVEMENT_PROPERTIES.has(animation.transitionProperty)) animation.finish();
  });
}

function circleFrames(origin: Element): string[] {
  const { left, top, width, height } = origin.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );
  return [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`];
}

export function revealPageFrom({ origin, update, reduced }: CircularRevealOptions): void {
  runViewTransition({
    update,
    reduced: reduced || origin === null,
    css: REVEAL_CSS,
    afterUpdate: finishColorTransitions,
    onReady: () => {
      if (!origin) return;
      document.documentElement.animate(
        { clipPath: circleFrames(origin) },
        {
          duration: motionDurationSeconds.slower * 1000,
          easing: tokens.motion.easing.standard,
          pseudoElement: NEW_PAGE,
        },
      );
    },
  });
}
