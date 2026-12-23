import type { CSSObject } from "@mui/material/styles";
import type { DragEvent } from "react";

const DELIBERATELY_DRAGGABLE = '[draggable="true"]';

export const withoutTextSelection: CSSObject = { userSelect: "none" };

export const withoutImageDragGhost: CSSObject = {
  [`& img:not(${DELIBERATELY_DRAGGABLE})`]: { WebkitUserDrag: "none" },
};

export function preventImageDragGhost(event: DragEvent<HTMLElement>): void {
  const { target } = event;
  if (!(target instanceof HTMLImageElement) || target.closest(DELIBERATELY_DRAGGABLE)) return;
  event.preventDefault();
}
