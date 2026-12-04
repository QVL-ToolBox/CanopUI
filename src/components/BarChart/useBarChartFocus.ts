import { useCallback, useRef, useState } from "react";
import type { FocusEvent, KeyboardEvent } from "react";

type BarRefCallback = (node: HTMLElement | null) => void;

export interface UseBarChartFocusResult {
  focusableIndex: number;
  touchedIndex: number | null;
  registerBar: (index: number) => BarRefCallback;
  handleKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
  handleBlur: (event: FocusEvent<HTMLElement>) => void;
  focusBar: (index: number) => void;
  touchBar: (index: number, pointerType: string) => void;
}

const TOUCH_POINTER = "touch";

function targetIndex(key: string, current: number, count: number): number | null {
  const last = count - 1;
  switch (key) {
    case "ArrowRight":
    case "ArrowDown":
      return Math.min(current + 1, last);
    case "ArrowLeft":
    case "ArrowUp":
      return Math.max(current - 1, 0);
    case "Home":
      return 0;
    case "End":
      return last;
    default:
      return null;
  }
}

function leavesContainer(event: FocusEvent<HTMLElement>): boolean {
  const next = event.relatedTarget;
  return !(next instanceof Node && event.currentTarget.contains(next));
}

export function useBarChartFocus(count: number): UseBarChartFocusResult {
  const nodesRef = useRef(new Map<number, HTMLElement>());
  const refCallbacksRef = useRef(new Map<number, BarRefCallback>());
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchedIndex, setTouchedIndex] = useState<number | null>(null);
  const focusableIndex = Math.min(activeIndex, Math.max(count - 1, 0));

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      if (count === 0) return;
      const next = targetIndex(event.key, focusableIndex, count);
      if (next === null) return;
      event.preventDefault();
      setActiveIndex(next);
      setTouchedIndex(null);
      nodesRef.current.get(next)?.focus();
    },
    [count, focusableIndex],
  );

  const registerBar = useCallback((index: number) => {
    const cached = refCallbacksRef.current.get(index);
    if (cached) return cached;
    const register = (node: HTMLElement | null) => {
      if (node) nodesRef.current.set(index, node);
      else nodesRef.current.delete(index);
    };
    refCallbacksRef.current.set(index, register);
    return register;
  }, []);

  const handleBlur = useCallback((event: FocusEvent<HTMLElement>) => {
    if (leavesContainer(event)) setTouchedIndex(null);
  }, []);

  const focusBar = useCallback((index: number) => setActiveIndex(index), []);

  const touchBar = useCallback((index: number, pointerType: string) => {
    setTouchedIndex(pointerType === TOUCH_POINTER ? index : null);
  }, []);

  return {
    focusableIndex,
    touchedIndex,
    registerBar,
    handleKeyDown,
    handleBlur,
    focusBar,
    touchBar,
  };
}
