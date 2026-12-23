import type { CSSObject } from "@mui/material/styles";
import { useModeColor } from "../../theme/useModeColor";
import type { CanopIconColor } from "../Icon";
import { frostedBadgeColor, frostedIconBadgeSx } from "./statCardFrostedSx";
import type { CanopStatCardVariant } from "./useStatCard";

interface UseStatCardBadgeResult {
  badgeSx: CSSObject;
  glyphColor: CanopIconColor;
}

const STAT_ICON_COLOR: CanopIconColor = "primary";

function tintSource(iconColor: CanopIconColor): string {
  if (iconColor === "neutral") {
    return "var(--canop-palette-text-disabled)";
  }
  const base = iconColor === "inherit" ? "primary" : iconColor;
  return `var(--canop-palette-${base}-main)`;
}

function tintColor(iconColor: CanopIconColor): string {
  return `color-mix(in srgb, ${tintSource(iconColor)} 12%, transparent)`;
}

export function useStatCardBadge(
  iconColor: CanopIconColor | undefined,
  variant: CanopStatCardVariant,
): UseStatCardBadgeResult {
  const modeColor = useModeColor();

  if (variant === "frosted") {
    return {
      badgeSx: frostedIconBadgeSx(frostedBadgeColor(iconColor), modeColor),
      glyphColor: "inherit",
    };
  }
  const statColor = iconColor ?? STAT_ICON_COLOR;
  return { badgeSx: { backgroundColor: tintColor(statColor) }, glyphColor: statColor };
}
