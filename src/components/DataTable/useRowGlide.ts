import { animate, motionValue, type MotionValue } from "framer-motion";
import { useCallback, useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import { useReducedMotion } from "../../motion";
import { motionSpring } from "../../motion/motionSpring";

export const MAX_GLIDING_ROWS = 60;

export interface UseRowGlideParams {
  bodyRef: RefObject<HTMLTableSectionElement | null>;
  scrollEl: HTMLElement | null;
  enabled: boolean;
  rowKeys: string[];
  revealedKeys: RefObject<Set<string>>;
  onSettled: () => void;
}

interface TrackedRow {
  top: number;
  offset: MotionValue<number>;
}

const SUBPIXEL_ROUNDING = 1;

function rowsByKey(body: HTMLTableSectionElement | null): Map<string, HTMLTableRowElement> {
  const rows = new Map<string, HTMLTableRowElement>();
  Array.from(body?.rows ?? []).forEach((row) => {
    const key = row.dataset.rowkey;
    if (key !== undefined) rows.set(key, row);
  });
  return rows;
}

function sameOrder(left: string[], right: string[]): boolean {
  return left.length === right.length && left.every((key, index) => key === right[index]);
}

function placeRow(row: HTMLTableRowElement, offset: number): void {
  row.style.transform = offset === 0 ? "" : `translateY(${offset}px)`;
  row.style.willChange = offset === 0 ? "" : "transform";
}

function crossesScreen(row: HTMLTableRowElement, bodyTop: number, from: number, to: number) {
  const highest = bodyTop + Math.min(from, to);
  const lowest = bodyTop + Math.max(from, to) + row.offsetHeight;
  return lowest > 0 && highest < window.innerHeight;
}

function fitsWithoutScrolling(element: HTMLElement): boolean {
  return element.scrollHeight - element.clientHeight <= SUBPIXEL_ROUNDING;
}

export function useRowGlide({
  bodyRef,
  scrollEl,
  enabled,
  rowKeys,
  revealedKeys,
  onSettled,
}: UseRowGlideParams): void {
  const reduced = useReducedMotion();
  const glides = enabled && !reduced && rowKeys.length <= MAX_GLIDING_ROWS;
  const tracked = useRef(new Map<string, TrackedRow>());
  const gliding = useRef(new Set<string>());
  const order = useRef<string[]>([]);
  const heldScroller = useRef<HTMLElement | null>(null);

  const holdScrollbar = useCallback((scroller: HTMLElement | null) => {
    if (!scroller || heldScroller.current || !fitsWithoutScrolling(scroller)) return;
    scroller.style.overflowY = "hidden";
    heldScroller.current = scroller;
  }, []);

  const releaseScrollbar = useCallback(() => {
    if (heldScroller.current) heldScroller.current.style.overflowY = "";
    heldScroller.current = null;
  }, []);

  useLayoutEffect(() => {
    const reordered = !sameOrder(order.current, rowKeys);
    order.current = rowKeys;
    if (!glides && tracked.current.size === 0) return;

    const displayedRows = rowsByKey(bodyRef.current);
    const rows = glides ? displayedRows : new Map<string, HTMLTableRowElement>();
    const bodyTop =
      (bodyRef.current?.getBoundingClientRect().top ?? 0) - (bodyRef.current?.offsetTop ?? 0);
    const tops = new Map(Array.from(rows, ([key, row]) => [key, row.offsetTop] as const));

    const settle = (key: string) => {
      gliding.current.delete(key);
      if (gliding.current.size > 0) return;
      releaseScrollbar();
      onSettled();
    };

    tracked.current.forEach(({ offset }, key) => {
      if (rows.has(key)) return;
      const abandonedRow = displayedRows.get(key);
      offset.stop();
      if (abandonedRow) placeRow(abandonedRow, 0);
      tracked.current.delete(key);
      if (gliding.current.has(key)) settle(key);
    });

    rows.forEach((row, key) => {
      const top = tops.get(key) ?? 0;
      const known = tracked.current.get(key);
      if (!known) {
        tracked.current.set(key, { top, offset: motionValue(0) });
        return;
      }

      const { offset } = known;
      const departure = known.top + offset.get() - top;
      const moves = reordered && known.top !== top && revealedKeys.current.has(key);
      known.top = top;
      if (!moves || !crossesScreen(row, bodyTop, top + departure, top)) {
        if (moves && gliding.current.has(key)) {
          offset.jump(0);
          placeRow(row, 0);
          settle(key);
        }
        return;
      }

      holdScrollbar(scrollEl);
      const velocity = offset.getVelocity();
      gliding.current.add(key);
      offset.jump(departure);
      placeRow(row, departure);
      animate(offset, 0, {
        ...motionSpring.soft,
        velocity,
        onUpdate: (value) => placeRow(row, value),
        onComplete: () => settle(key),
      });
    });
  });

  useEffect(() => {
    const trackedRows = tracked.current;
    return () => {
      trackedRows.forEach(({ offset }) => offset.stop());
      releaseScrollbar();
    };
  }, [releaseScrollbar]);
}
