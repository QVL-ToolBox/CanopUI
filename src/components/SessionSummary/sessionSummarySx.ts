import type { CSSObject, Theme } from "@mui/material/styles";
import type { SystemStyleObject } from "@mui/system";
import { squircleSurface } from "../../squircle";
import { tokens } from "../../tokens";
import type { CanopPaletteColorName } from "../_shared/paletteColorVar";
import { paletteGradient } from "../_shared/paletteGradient";

const EMBLEM_SIZE = "4.5rem";
const TILE_RADIUS = "var(--canop-radius-lg)";
const BADGE_RADIUS = "0.625rem";
const HIGHLIGHT_SHARE = "18%";

export function emblemSx(color: CanopPaletteColorName): CSSObject {
  return {
    ...squircleSurface({
      radius: "50%",
      background: paletteGradient(color, { angle: "135deg" }),
      shape: "circle",
      shadow: "var(--canop-drop-shadow-e2)",
    }),
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: EMBLEM_SIZE,
    height: EMBLEM_SIZE,
    color: `var(--canop-palette-${color}-contrastText)`,
  };
}

export function statsGridSx(count: number): SystemStyleObject<Theme> {
  return {
    display: "grid",
    gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))`,
    gap: { xs: "0.5rem", sm: "0.75rem" },
    width: "100%",
    margin: 0,
    padding: 0,
    listStyle: "none",
  };
}

export function statTileSx(highlighted: boolean): SystemStyleObject<Theme> {
  return {
    ...squircleSurface({
      radius: TILE_RADIUS,
      background: highlighted
        ? `color-mix(in srgb, var(--canop-palette-accent-main) ${HIGHLIGHT_SHARE}, var(--canop-palette-background-paper))`
        : "var(--canop-palette-surface-sunken)",
      borderColor: highlighted ? "var(--canop-palette-accent-main)" : undefined,
      borderWidth: "0.125rem",
    }),
    display: "flex",
    flexDirection: "column",
    height: "100%",
    paddingInline: { xs: "0.375rem", sm: "0.75rem" },
    paddingBlock: { xs: "0.75rem", sm: "1rem" },
  };
}

export function statContentSx(): CSSObject {
  return {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.25rem",
    textAlign: "center",
  };
}

export function statValueSx(): SystemStyleObject<Theme> {
  return {
    fontFamily: tokens.typography.fontFamilyHeading,
    fontSize: {
      xs: tokens.typography.heading.h5.fontSize,
      sm: tokens.typography.heading.h4.fontSize,
    },
    lineHeight: tokens.typography.heading.h5.lineHeight,
    fontVariantNumeric: "tabular-nums",
    color: "var(--canop-palette-text-primary)",
  };
}

export function statBadgeSx(): CSSObject {
  return {
    ...squircleSurface({
      radius: BADGE_RADIUS,
      background: "var(--canop-palette-accent-main)",
      position: "absolute",
      shape: "pill",
      shadow: "var(--canop-drop-shadow-e1)",
    }),
    top: "-0.625rem",
    right: "-0.25rem",
    paddingInline: "0.5rem",
    paddingBlock: "0.125rem",
    color: "var(--canop-palette-accent-contrastText)",
  };
}

export function actionsSx(): SystemStyleObject<Theme> {
  return {
    display: "flex",
    flexDirection: { xs: "column", sm: "row-reverse" },
    gap: "0.75rem",
    width: "100%",
  };
}

export function dailyBadgeSx(): CSSObject {
  return {
    ...squircleSurface({
      radius: BADGE_RADIUS,
      background:
        "color-mix(in srgb, var(--canop-palette-accent-main) 22%, var(--canop-palette-background-paper))",
      shape: "pill",
    }),
    display: "inline-flex",
    alignItems: "center",
    gap: "0.375rem",
    paddingInline: "0.75rem",
    paddingBlock: "0.25rem",
  };
}
