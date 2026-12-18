import type { CSSObject } from "@mui/material/styles";
import { squircleClip, squircleSurface } from "../../squircle";
import type { CanopPaletteColorName } from "../_shared/paletteColorVar";
import { paletteGradient } from "../_shared/paletteGradient";

const TRACK_RADIUS = "0.4375rem";
const BUBBLE_RADIUS = "0.75rem";
const TRACK_HEIGHT = "0.875rem";
const PILL = { shape: "pill" } as const;
const FILL_LIFT = 20;
const BUBBLE_EDGE_KEEPOUT = "1.75rem";

const glossyHighlight: CSSObject = {
  content: '""',
  position: "absolute",
  top: "18%",
  left: "0.5rem",
  right: "0.5rem",
  height: "28%",
  borderRadius: "var(--canop-radius-pill)",
  backgroundColor: "color-mix(in srgb, var(--canop-palette-common-white) 38%, transparent)",
};

export function xpBarTrackSx(): CSSObject {
  return {
    position: "relative",
    width: "100%",
    height: TRACK_HEIGHT,
    overflow: "hidden",
    backgroundColor: "var(--canop-palette-surface-sunken)",
    boxShadow:
      "inset 0 0.125rem 0 color-mix(in srgb, var(--canop-palette-text-primary) 8%, transparent)",
    ...squircleClip(TRACK_RADIUS, PILL),
  };
}

export function xpBarFillSx(color: CanopPaletteColorName): CSSObject {
  return {
    position: "absolute",
    inset: 0,
    willChange: "transform",
    background: paletteGradient(color, { lift: FILL_LIFT }),
    ...squircleClip(TRACK_RADIUS, PILL),
    "&::after": glossyHighlight,
  };
}

export function xpBarFlashSx(): CSSObject {
  return {
    position: "absolute",
    inset: 0,
    pointerEvents: "none",
    backgroundColor: "color-mix(in srgb, var(--canop-palette-common-white) 55%, transparent)",
  };
}

export function xpBarGainSx(ratio: number): CSSObject {
  return {
    ...squircleSurface({
      radius: BUBBLE_RADIUS,
      background: "var(--canop-palette-accent-main)",
      position: "absolute",
      shape: "pill",
    }),
    bottom: `calc(100% + ${TRACK_HEIGHT} / 2)`,
    left: `clamp(${BUBBLE_EDGE_KEEPOUT}, ${ratio * 100}%, calc(100% - ${BUBBLE_EDGE_KEEPOUT}))`,
    paddingInline: "0.5rem",
    paddingBlock: "0.125rem",
    whiteSpace: "nowrap",
    pointerEvents: "none",
    color: "var(--canop-palette-accent-contrastText)",
    filter: "var(--canop-drop-shadow-e1)",
  };
}

export function xpBarFrameSx(): CSSObject {
  return { position: "relative", width: "100%" };
}
