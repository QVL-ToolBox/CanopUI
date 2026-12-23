import type { Theme } from "@mui/material/styles";
import type { SystemStyleObject } from "@mui/system";
import { squircleClip } from "../../squircle";
import type { CanopPaletteColorName } from "../_shared/paletteColorVar";
import type { CheckListItemSwipeSide } from "./swipeGesture";

const PANEL_GAP = "0.25rem";
const PANEL_INSET = "0.25rem";
const RESTING_TINT = "18%";

function settle(property: string): string {
  return `${property} var(--canop-motion-duration-fast) var(--canop-motion-ease-standard)`;
}

export function checkListItemSwipeFrameSx(
  enabled: boolean,
  engaged: boolean,
): SystemStyleObject<Theme> {
  return {
    minWidth: 0,
    ...(enabled ? { touchAction: "pan-y", userSelect: "none" } : {}),
    ...(engaged ? { overflow: "hidden" } : {}),
  };
}

export function checkListItemSwipePanelSx(
  side: CheckListItemSwipeSide,
  color: CanopPaletteColorName,
  armed: boolean,
  reduced: boolean,
): SystemStyleObject<Theme> {
  const main = `var(--canop-palette-${color}-main)`;
  const beyondRow = `calc(100% + ${PANEL_GAP})`;
  return {
    position: "absolute",
    top: PANEL_INSET,
    bottom: PANEL_INSET,
    width: "100%",
    ...(side === "complete" ? { right: beyondRow } : { left: beyondRow }),
    display: "flex",
    alignItems: "center",
    justifyContent: side === "complete" ? "flex-end" : "flex-start",
    ...squircleClip("0.75rem"),
    backgroundColor: armed ? main : `color-mix(in srgb, ${main} ${RESTING_TINT}, transparent)`,
    color: armed ? `var(--canop-palette-${color}-contrastText)` : main,
    transition: reduced ? "none" : [settle("background-color"), settle("color")].join(", "),
    pointerEvents: "none",
  };
}
