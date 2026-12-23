import type { MotionValue } from "framer-motion";
import { useCallback, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import {
  swipeIntent,
  swipeReach,
  swipeThreshold,
  type CheckListItemSwipeSide,
} from "./swipeGesture";
import { useSwipeOffset } from "./useSwipeOffset";

export interface UseCheckListItemSwipeOptions {
  enabled: boolean;
  checked: boolean;
  onComplete: (() => void) | undefined;
  onDelete: (() => void) | undefined;
}

export interface CheckListItemSwipeReveal {
  side: CheckListItemSwipeSide;
  armed: boolean;
  undoes: boolean;
}

export interface CheckListItemSwipeHandlers {
  onPointerDown: (event: PointerEvent<HTMLElement>) => void;
  onPointerMove: (event: PointerEvent<HTMLElement>) => void;
  onPointerUp: (event: PointerEvent<HTMLElement>) => void;
  onPointerCancel: (event: PointerEvent<HTMLElement>) => void;
  onClickCapture: (event: MouseEvent<HTMLElement>) => void;
}

export interface UseCheckListItemSwipeResult {
  offset: MotionValue<number>;
  reveal: CheckListItemSwipeReveal | null;
  handlers: CheckListItemSwipeHandlers;
}

interface SwipeInProgress {
  pointerId: number;
  startX: number;
  startY: number;
  origin: number;
  rowWidth: number;
  locked: boolean;
  undoes: boolean;
  armedSide: CheckListItemSwipeSide | null;
}

function sameReveal(
  first: CheckListItemSwipeReveal | null,
  second: CheckListItemSwipeReveal | null,
): boolean {
  return (
    first?.side === second?.side &&
    first?.armed === second?.armed &&
    first?.undoes === second?.undoes
  );
}

export function useCheckListItemSwipe({
  enabled,
  checked,
  onComplete,
  onDelete,
}: UseCheckListItemSwipeOptions): UseCheckListItemSwipeResult {
  const [reveal, setReveal] = useState<CheckListItemSwipeReveal | null>(null);
  const swipe = useRef<SwipeInProgress | null>(null);
  const clickEndsSwipe = useRef(false);
  const hidePanel = useCallback(() => setReveal(null), []);
  const { offset, isLeaving, grab, goHome, flyAway } = useSwipeOffset({
    onHome: hidePanel,
    onDelete,
  });

  const show = (next: CheckListItemSwipeReveal | null) =>
    setReveal((current) => (sameReveal(current, next) ? current : next));

  const begin = (event: PointerEvent<HTMLElement>) => {
    swipe.current = null;
    clickEndsSwipe.current = false;
    if (!enabled || !event.isPrimary || event.button !== 0 || isLeaving()) return;
    swipe.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      origin: 0,
      rowWidth: event.currentTarget.offsetWidth,
      locked: false,
      undoes: checked,
      armedSide: null,
    };
  };

  const lock = (event: PointerEvent<HTMLElement>, current: SwipeInProgress) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    clickEndsSwipe.current = true;
    current.locked = true;
    current.startX = event.clientX;
    current.origin = grab();
  };

  const follow = (event: PointerEvent<HTMLElement>) => {
    const current = swipe.current;
    if (!current || current.pointerId !== event.pointerId) return;
    if (!current.locked) {
      const intent = swipeIntent(event.clientX - current.startX, event.clientY - current.startY);
      if (intent === "vertical" || event.buttons === 0) swipe.current = null;
      if (intent !== "horizontal" || event.buttons === 0) return;
      lock(event, current);
    }
    const {
      side,
      offset: reached,
      armed,
    } = swipeReach(
      current.origin + event.clientX - current.startX,
      swipeThreshold(current.rowWidth),
      { complete: onComplete !== undefined, delete: onDelete !== undefined },
    );
    current.armedSide = armed ? side : null;
    offset.set(reached);
    show(side ? { side, armed, undoes: current.undoes } : null);
  };

  const end = (event: PointerEvent<HTMLElement>, cancelled: boolean) => {
    const current = swipe.current;
    if (!current || current.pointerId !== event.pointerId) return;
    swipe.current = null;
    if (!current.locked) return;
    window.setTimeout(() => {
      clickEndsSwipe.current = false;
    });
    if (!cancelled && current.armedSide === "delete") {
      flyAway(current.rowWidth);
      return;
    }
    if (!cancelled && current.armedSide === "complete") onComplete?.();
    goHome();
  };

  const swallowClickEndingSwipe = (event: MouseEvent<HTMLElement>) => {
    if (!clickEndsSwipe.current) return;
    clickEndsSwipe.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  return {
    offset,
    reveal,
    handlers: {
      onPointerDown: begin,
      onPointerMove: follow,
      onPointerUp: (event) => end(event, false),
      onPointerCancel: (event) => end(event, true),
      onClickCapture: swallowClickEndingSwipe,
    },
  };
}
