import type { CSSObject } from "@mui/material/styles";
import type { ModeColor } from "../../theme/useModeColor";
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

export function frostedIconBadgeSx(color: CanopPaletteColorName, modeColor: ModeColor): CSSObject {
  const light = paletteShade(color, "light");
  const main = paletteShade(color, "main");
  const from = modeColor(light, colorShare(light, 26));
  const to = modeColor(main, colorShare(main, 10));
  const glass = modeColor("transparent", colorShare(GLASS_BASE, 80));
  const highlight = modeColor(colorShare(WHITE, 60), colorShare(WHITE, 45));
  return {
    background: `linear-gradient(145deg, ${from}, ${to}), ${glass}`,
    color: modeColor(paletteShade(color, "contrastText"), main),
    boxShadow: `inset 0 0.0625rem 0 ${highlight}`,
  };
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
