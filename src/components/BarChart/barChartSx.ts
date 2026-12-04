import type { CSSObject } from "@mui/material/styles";
import { hoverOrKeyboardFocus, keyboardFocus, withoutFocusRing } from "../../interaction";
import { tokens } from "../../tokens";
import { colorShare } from "../_shared/colorShare";
import type { CanopPaletteColorName } from "../_shared/paletteColorVar";
import { paletteShade } from "../_shared/paletteShade";
import { barChartGap } from "./barChartGap";
import { barChartPlotFloor, type CanopBarChartBarView } from "./barChartModel";

const BAR_RADIUS = "0.375rem 0.375rem 0.125rem 0.125rem";
const BAR_GAP = barChartGap("%");
const TRACK = "color-mix(in srgb, var(--canop-palette-text-primary) 5%, transparent)";
const VALUE_REST_SHIFT = "0.25rem";
const REVEAL_TRANSITION = [
  "opacity var(--canop-motion-duration-fast) var(--canop-motion-ease-standard)",
  "transform var(--canop-motion-duration-base) var(--canop-motion-ease-spring-soft)",
].join(", ");

const REVEALED = `${hoverOrKeyboardFocus()}, &[data-touched='true']`;
const VALUE_PART = "& [data-part='value']";
const SHINE_PART = "& [data-part='shine']";
const FOCUSED_TRACK = keyboardFocus(" [data-part='track']");
const FOCUS_RING_WIDTH = "0.125rem";
const FOCUS_RING_OFFSET = "0.0625rem";

const VALUE_SHOWN: CSSObject = { opacity: 1, transform: "translateY(0)" };
const VALUE_HIDDEN: CSSObject = {
  opacity: 0,
  transform: `translateY(${VALUE_REST_SHIFT})`,
};

const FOCUS_RING: CSSObject = {
  outline: `${FOCUS_RING_WIDTH} solid var(--canop-palette-primary-main)`,
  outlineOffset: FOCUS_RING_OFFSET,
};

function calmFill(color: CanopPaletteColorName): string {
  return `linear-gradient(to top, ${colorShare(paletteShade(color, "main"), 35)}, ${colorShare(paletteShade(color, "light"), 75)})`;
}

function peakFill(color: CanopPaletteColorName): string {
  return `linear-gradient(to top, ${paletteShade(color, "dark")}, ${paletteShade(color, "main")})`;
}

function peakGlow(color: CanopPaletteColorName): string {
  return `0 0 1rem ${colorShare(paletteShade(color, "main"), 55)}`;
}

const FILL_GEOMETRY: CSSObject = {
  position: "absolute",
  insetInline: 0,
  bottom: 0,
  borderRadius: BAR_RADIUS,
  transformOrigin: "bottom",
  pointerEvents: "none",
};

export function barChartPlotSx(barCount: number, height: string): CSSObject {
  return {
    display: "grid",
    gridTemplateColumns: `repeat(${barCount}, minmax(0, 1fr))`,
    columnGap: BAR_GAP,
    containerType: "inline-size",
    minInlineSize: barChartPlotFloor(barCount),
    alignItems: "stretch",
    height,
    margin: 0,
    padding: 0,
    listStyle: "none",
  };
}

export function barChartColumnSx(animated: boolean): CSSObject {
  return {
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    gap: tokens.spacing["2xs"],
    minWidth: 0,
    height: "100%",
    cursor: "default",
    ...withoutFocusRing,
    [FOCUSED_TRACK]: FOCUS_RING,
    [VALUE_PART]: animated ? { transition: REVEAL_TRANSITION } : {},
    [SHINE_PART]: animated ? { transition: REVEAL_TRANSITION } : {},
    [REVEALED]: {
      [VALUE_PART]: VALUE_SHOWN,
      [SHINE_PART]: { opacity: 1 },
    },
  };
}

export const barChartTrackSx: CSSObject = {
  position: "relative",
  flex: 1,
  borderRadius: BAR_RADIUS,
  background: TRACK,
};

export function barChartFillSx(
  view: CanopBarChartBarView,
  color: CanopPaletteColorName,
): CSSObject {
  return {
    ...FILL_GEOMETRY,
    height: view.fillHeight,
    background: view.isPeak ? peakFill(color) : calmFill(color),
    boxShadow: view.isPeak ? peakGlow(color) : "none",
  };
}

export function barChartShineSx(
  view: CanopBarChartBarView,
  color: CanopPaletteColorName,
): CSSObject {
  return {
    ...FILL_GEOMETRY,
    height: view.fillHeight,
    background: colorShare(paletteShade(color, "light"), 55),
    opacity: 0,
  };
}

export function barChartValueLaneSx({ valueLane, valueOffset }: CanopBarChartBarView): CSSObject {
  return {
    position: "absolute",
    [valueLane.edge]: valueLane.offset,
    bottom: valueOffset,
    width: valueLane.span,
    minWidth: "max-content",
    display: "flex",
    justifyContent: "center",
    pointerEvents: "none",
  };
}

export function barChartValueSx(view: CanopBarChartBarView): CSSObject {
  return {
    flexShrink: 0,
    whiteSpace: "nowrap",
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.fontSize.xs,
    fontWeight: tokens.typography.fontWeight.bold,
    lineHeight: tokens.typography.lineHeight.tight,
    fontVariantNumeric: "tabular-nums",
    color: "var(--canop-palette-text-primary)",
    pointerEvents: "none",
    ...(view.isPeak ? VALUE_SHOWN : VALUE_HIDDEN),
  };
}

export const barChartTickSx: CSSObject = {
  display: "flex",
  justifyContent: "center",
  minHeight: "1rem",
  whiteSpace: "nowrap",
  fontFamily: tokens.typography.fontFamily,
  fontSize: tokens.typography.fontSize.xs,
  lineHeight: tokens.typography.lineHeight.snug,
  color: "var(--canop-palette-text-secondary)",
};
