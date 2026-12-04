import type { CSSObject, PaletteMode } from "@mui/material/styles";
import { tokens } from "../../tokens";
import { colorShare } from "../_shared/colorShare";
import type { CanopPaletteColorName } from "../_shared/paletteColorVar";
import { paletteShade } from "../_shared/paletteShade";
import type { CanopIconColor } from "../Icon";

const WHITE = "var(--canop-palette-common-white)";
const GLASS_BASE = "var(--canop-palette-surface-base)";
const FROSTED_BADGE_FALLBACK: CanopPaletteColorName = "accent";

export function frostedBadgeColor(iconColor: CanopIconColor | undefined): CanopPaletteColorName {
  if (iconColor === undefined || iconColor === "neutral" || iconColor === "inherit") {
    return FROSTED_BADGE_FALLBACK;
  }
  return iconColor;
}

function lightBadgeSx(color: CanopPaletteColorName): CSSObject {
  return {
    background: `linear-gradient(145deg, ${paletteShade(color, "light")}, ${paletteShade(color, "main")})`,
    color: paletteShade(color, "contrastText"),
    boxShadow: `inset 0 0.0625rem 0 ${colorShare(WHITE, 60)}`,
  };
}

function darkBadgeSx(color: CanopPaletteColorName): CSSObject {
  return {
    background: [
      `linear-gradient(145deg, ${colorShare(paletteShade(color, "light"), 26)}, ${colorShare(paletteShade(color, "main"), 10)})`,
      colorShare(GLASS_BASE, 80),
    ].join(", "),
    color: paletteShade(color, "main"),
    boxShadow: `inset 0 0.0625rem 0 ${colorShare(WHITE, 45)}`,
  };
}

export function frostedIconBadgeSx(color: CanopPaletteColorName, mode: PaletteMode): CSSObject {
  return mode === "dark" ? darkBadgeSx(color) : lightBadgeSx(color);
}

export function frostedVariationChipSx(color: string): CSSObject {
  return {
    display: "inline-flex",
    alignItems: "center",
    gap: tokens.spacing["2xs"],
    paddingBlock: tokens.spacing["3xs"],
    paddingInline: tokens.spacing.xs,
    borderRadius: "var(--canop-radius-pill)",
    background: colorShare(color, 14),
    boxShadow: `inset 0 0 0 0.0625rem ${colorShare(color, 30)}`,
    color,
    fontFamily: tokens.typography.fontFamily,
    ...tokens.typography.app.label,
    fontWeight: tokens.typography.fontWeight.bold,
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
  };
}

export const frostedValueSx: CSSObject = {
  margin: 0,
  fontFamily: tokens.typography.fontFamilyHeading,
  fontSize: "clamp(1.75rem, 1.2rem + 1.4vw, 2.25rem)",
  lineHeight: 1,
  letterSpacing: tokens.typography.letterSpacing.snug,
  fontVariantNumeric: "tabular-nums",
  whiteSpace: "nowrap",
  color: "var(--canop-palette-text-primary)",
  textShadow: `0 0 0.75em ${colorShare("var(--canop-palette-accent-main)", 35)}`,
};
