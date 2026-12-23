import type { TransitionProps } from "@mui/material/transitions";
import { animate, useMotionValue, type ValueAnimationTransition } from "framer-motion";
import { useContext, useLayoutEffect, useRef, type RefObject } from "react";
import { motionDurationSeconds, motionEasing, useReducedMotion } from "../../motion";
import { motionSpring } from "../../motion/motionSpring";
import { MENU_CASCADE_ATTRIBUTE, type MenuCascade } from "./menuCascadeSx";
import { locateMenuOrigin, MenuSourceContext } from "./menuSource";

export type MenuTransitionLifecycle = Pick<
  TransitionProps,
  "in" | "onEnter" | "onEntering" | "onEntered" | "onExit" | "onExiting" | "onExited"
>;

const CLOSED_SCALE = 0.75;
const OPACITY_LEAD = 1.6;

const OPENING: ValueAnimationTransition<number> = motionSpring.snappy;
const CLOSING: ValueAnimationTransition<number> = {
  duration: motionDurationSeconds.fast,
  ease: motionEasing.accelerate,
};

function drawMenu(paper: HTMLElement, transformOrigin: string, progress: number): void {
  const scale = CLOSED_SCALE + (1 - CLOSED_SCALE) * progress;
  paper.style.transformOrigin = transformOrigin;
  paper.style.opacity = String(Math.min(Math.max(progress * OPACITY_LEAD, 0), 1));
  paper.style.transform = progress === 1 ? "none" : `scale(${scale})`;
}

function cascadeEntries(paper: HTMLElement, cascade: MenuCascade | null): void {
  if (cascade) paper.setAttribute(MENU_CASCADE_ATTRIBUTE, cascade);
  else paper.removeAttribute(MENU_CASCADE_ATTRIBUTE);
}

export function useMenuTransition(
  lifecycle: MenuTransitionLifecycle,
): RefObject<HTMLElement | null> {
  const open = lifecycle.in ?? false;
  const source = useContext(MenuSourceContext);
  const reduced = useReducedMotion();
  const paperRef = useRef<HTMLElement>(null);
  const progress = useMotionValue(0);
  const latest = useRef({ lifecycle, source, reduced });
  const openedFrom = useRef(source);

  useLayoutEffect(() => {
    latest.current = { lifecycle, source, reduced };
  });

  useLayoutEffect(() => {
    const paper = paperRef.current;
    if (!paper) return;
    const current = latest.current;

    if (open) {
      openedFrom.current = current.source;
      current.lifecycle.onEnter?.(paper, true);
      current.lifecycle.onEntering?.(paper, true);
    } else {
      current.lifecycle.onExit?.(paper);
      current.lifecycle.onExiting?.(paper);
    }

    const { transformOrigin, opensUpward } = locateMenuOrigin(paper, openedFrom.current);
    const target = open ? 1 : 0;
    const draw = (value: number) => drawMenu(paper, transformOrigin, value);
    const settle = () => {
      if (open) latest.current.lifecycle.onEntered?.(paper, true);
      else latest.current.lifecycle.onExited?.(paper);
    };

    if (current.reduced) {
      cascadeEntries(paper, null);
      progress.jump(target);
      draw(target);
      settle();
      return;
    }

    if (open) cascadeEntries(paper, opensUpward ? "up" : "down");
    draw(progress.get());
    const controls = animate(progress, target, {
      ...(open ? OPENING : CLOSING),
      onUpdate: draw,
      onComplete: settle,
    });
    return () => controls.stop();
  }, [open, progress]);

  return paperRef;
}
