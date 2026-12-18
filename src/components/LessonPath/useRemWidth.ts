import { useLayoutEffect, useState } from "react";

const CSS_PIXELS_PER_REM_FALLBACK = 16;

function rootFontSize(): number {
  const size = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
  return Number.isFinite(size) && size > 0 ? size : CSS_PIXELS_PER_REM_FALLBACK;
}

export interface UseRemWidthResult<T extends HTMLElement> {
  ref: (node: T | null) => void;
  width: number;
}

export function useRemWidth<T extends HTMLElement>(fallback: number): UseRemWidthResult<T> {
  const [node, setNode] = useState<T | null>(null);
  const [width, setWidth] = useState(fallback);

  useLayoutEffect(() => {
    if (!node) return;
    const measure = () => {
      const measured = node.getBoundingClientRect().width;
      if (measured > 0) setWidth(measured / rootFontSize());
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [node]);

  return { ref: setNode, width };
}
