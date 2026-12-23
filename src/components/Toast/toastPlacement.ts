import type { ToastStackSnapshot } from "./toastStack";

export interface ToastPlacement {
  y: number;
  scaleX: number;
  scaleY: number;
  opacity: number;
  contentOpacity: number;
}

export const TOAST_GAP_REM = 0.625;

const PEEK_REM = 0.625;
const VISIBLE_LAYERS = 3;
const SHRINK_PER_LAYER = 0.07;
const MAX_STRETCH = 1.5;

const ROOT_FONT_FALLBACK = 16;

export function remToPx(rem: number): number {
  const rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
  return rem * (rootFontSize || ROOT_FONT_FALLBACK);
}

function ratio(front: number, own: number): number {
  return front > 0 && own > 0 ? front / own : 1;
}

export function toastPlacement(
  { entries, expanded }: ToastStackSnapshot,
  depth: number,
): ToastPlacement {
  if (expanded || depth === 0) {
    const gap = depth > 0 ? remToPx(TOAST_GAP_REM) : 0;
    const y = entries.slice(0, depth).reduce((offset, { height }) => offset + height + gap, 0);
    return { y, scaleX: 1, scaleY: 1, opacity: 1, contentOpacity: 1 };
  }

  const front = entries[0];
  const own = entries[depth];
  const layer = Math.min(depth, VISIBLE_LAYERS - 1);
  const frontWidthRatio = ratio(front.width, own.width) * (1 - layer * SHRINK_PER_LAYER);

  return {
    y: front.height - own.height + layer * remToPx(PEEK_REM),
    scaleX: Math.min(frontWidthRatio, MAX_STRETCH),
    scaleY: Math.min(ratio(front.height, own.height), 1),
    opacity: depth < VISIBLE_LAYERS ? 1 : 0,
    contentOpacity: 0,
  };
}
