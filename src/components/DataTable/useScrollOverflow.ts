import { useCallback, useEffect, useState } from "react";

export interface UseScrollOverflowParams {
  element: HTMLElement | null;
  enabled: boolean;
  includesVertical: boolean;
}

export interface UseScrollOverflowResult {
  isScrollable: boolean;
  measure: () => void;
}

const SUBPIXEL_ROUNDING = 1;

function exceeds(content: number, viewport: number): boolean {
  return content - viewport > SUBPIXEL_ROUNDING;
}

function overflows(element: HTMLElement, includesVertical: boolean): boolean {
  const horizontal = exceeds(element.scrollWidth, element.clientWidth);
  const vertical = includesVertical && exceeds(element.scrollHeight, element.clientHeight);
  return horizontal || vertical;
}

export function useScrollOverflow({
  element,
  enabled,
  includesVertical,
}: UseScrollOverflowParams): UseScrollOverflowResult {
  const [isOverflowing, setIsOverflowing] = useState(false);

  const measure = useCallback(() => {
    if (enabled && element) setIsOverflowing(overflows(element, includesVertical));
  }, [element, enabled, includesVertical]);

  useEffect(() => {
    if (!enabled || !element) return;
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    const content = element.querySelector("table");
    if (content) observer.observe(content);
    return () => observer.disconnect();
  }, [element, enabled, measure]);

  return { isScrollable: enabled && isOverflowing, measure };
}
