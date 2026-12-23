const SCROLLABLE_OVERFLOW = new Set(["auto", "scroll", "overlay"]);

export interface VisibleBounds {
  top: number;
  bottom: number;
}

function pageScroller(): Element {
  return document.scrollingElement ?? document.documentElement;
}

function scrollsVertically(element: Element): boolean {
  return (
    element.scrollHeight > element.clientHeight &&
    SCROLLABLE_OVERFLOW.has(getComputedStyle(element).overflowY)
  );
}

export function closestScrollContainer(from: Element | null): Element {
  let current = from;
  while (current && current !== document.body && current !== document.documentElement) {
    if (scrollsVertically(current)) return current;
    current = current.parentElement;
  }
  return pageScroller();
}

export function visibleBoundsOf(container: Element): VisibleBounds {
  if (container === pageScroller()) return { top: 0, bottom: window.innerHeight };
  const top = container.getBoundingClientRect().top + container.clientTop;
  return { top, bottom: top + container.clientHeight };
}
