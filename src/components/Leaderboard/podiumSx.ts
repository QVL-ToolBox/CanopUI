import type { SxProps, Theme } from "@mui/material/styles";
import { squircleRing, squircleSurface, type CanopSquircleCorners } from "../../squircle";
import type { CanopPaletteColorName } from "../_shared/paletteColorVar";
import { PODIUM_COLUMN, PODIUM_STEP_HEIGHT, type PodiumPlace } from "./podiumPlaces";

const STEP_TOP_RADIUS = "var(--canop-radius-md)";
const STEP_FOOT_RADIUS = "0.25rem";
const STEP_RADIUS: CanopSquircleCorners = {
  topLeft: STEP_TOP_RADIUS,
  topRight: STEP_TOP_RADIUS,
  bottomRight: STEP_FOOT_RADIUS,
  bottomLeft: STEP_FOOT_RADIUS,
};
const MEDAL_RING_WIDTH = "0.1875rem";
const FIRST_PLACE_GLOW =
  "radial-gradient(closest-side, color-mix(in srgb, var(--canop-palette-accent-main) 32%, transparent), transparent)";

function medalColor(tone: CanopPaletteColorName): string {
  return `var(--canop-palette-${tone}-main)`;
}

export function medalContrastColor(tone: CanopPaletteColorName): string {
  return `var(--canop-palette-${tone}-contrastText)`;
}

function medalGradient(tone: CanopPaletteColorName): string {
  return `linear-gradient(180deg, ${medalColor(tone)}, var(--canop-palette-${tone}-dark))`;
}

export const podiumListSx: SxProps<Theme> = {
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  alignItems: "end",
  columnGap: { xs: 1, sm: 2 },
  maxWidth: "36rem",
  marginX: "auto",
  marginY: 0,
  padding: 0,
  paddingTop: 3,
  listStyle: "none",
  minWidth: 0,
};

export function podiumPlaceSx(place: PodiumPlace): SxProps<Theme> {
  return {
    gridColumn: PODIUM_COLUMN[place],
    gridRow: 1,
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
  };
}

export function podiumCrestSx(place: PodiumPlace): SxProps<Theme> {
  return {
    position: "relative",
    isolation: "isolate",
    alignItems: "center",
    minWidth: 0,
    paddingX: 0.5,
    paddingBottom: 1,
    ...(place === 0
      ? {
          "&::before": {
            content: '""',
            position: "absolute",
            inset: "-2rem -1rem 0",
            zIndex: -1,
            pointerEvents: "none",
            background: FIRST_PLACE_GLOW,
          },
        }
      : {}),
  };
}

export function podiumMedalRingSx(tone: CanopPaletteColorName): SxProps<Theme> {
  return {
    ...squircleRing({
      radius: "50%",
      width: MEDAL_RING_WIDTH,
      color: medalColor(tone),
      shape: "circle",
    }),
    display: "inline-flex",
    flexShrink: 0,
  };
}

export function podiumStepSx(place: PodiumPlace, tone: CanopPaletteColorName): SxProps<Theme> {
  return {
    ...squircleSurface({
      radius: STEP_RADIUS,
      background: medalGradient(tone),
    }),
    height: PODIUM_STEP_HEIGHT[place],
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    paddingTop: 1,
    transformOrigin: "bottom",
    "& > span.MuiTypography-root": { fontWeight: 700 },
  };
}

export const podiumSkeletonCrestSx: SxProps<Theme> = {
  alignItems: "center",
  paddingBottom: 1,
};

export function podiumSkeletonStepSx(place: PodiumPlace): SxProps<Theme> {
  return {
    ...squircleSurface({
      radius: STEP_RADIUS,
      background: "var(--canop-palette-divider)",
    }),
    height: PODIUM_STEP_HEIGHT[place],
  };
}

export const podiumPseudoSx: SxProps<Theme> = {
  width: "100%",
  minWidth: 0,
};
