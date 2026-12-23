import { createContext } from "react";

export interface MenuSource {
  anchorEl: HTMLElement | null;
  point: { top: number; left: number } | null;
}

export interface MenuOrigin {
  transformOrigin: string;
  opensUpward: boolean;
}

export const MenuSourceContext = createContext<MenuSource>({ anchorEl: null, point: null });

function clamp(value: number, max: number): number {
  return Math.min(Math.max(value, 0), max);
}

function nearestCorner(paper: HTMLElement, trigger: DOMRect): { x: number; y: number } {
  const { offsetLeft: left, offsetTop: top, offsetWidth: width, offsetHeight: height } = paper;
  const alignedLeft = Math.abs(trigger.left - left) <= Math.abs(trigger.right - (left + width));
  const alignedTop = Math.abs(trigger.bottom - top) <= Math.abs(trigger.top - (top + height));
  return { x: alignedLeft ? 0 : width, y: alignedTop ? 0 : height };
}

function originPoint(paper: HTMLElement, source: MenuSource): { x: number; y: number } {
  if (source.anchorEl) return nearestCorner(paper, source.anchorEl.getBoundingClientRect());
  if (!source.point) return { x: 0, y: 0 };
  return {
    x: clamp(source.point.left - paper.offsetLeft, paper.offsetWidth),
    y: clamp(source.point.top - paper.offsetTop, paper.offsetHeight),
  };
}

export function locateMenuOrigin(paper: HTMLElement, source: MenuSource): MenuOrigin {
  const { x, y } = originPoint(paper, source);
  return {
    transformOrigin: `${x}px ${y}px`,
    opensUpward: y > paper.offsetHeight / 2,
  };
}
