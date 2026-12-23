import type { CSSProperties } from "react";
import { FROSTED_CARD_LIQUID_GLASS } from "../../liquidGlass/frostedCardLiquidGlass";
import {
  FROSTED_GLASS_SURFACE,
  type CanopGlassSurface,
} from "../../liquidGlass/frostedGlassSurface";
import { liquidGlassBackdropFilter } from "../../liquidGlass/liquidGlassSx";
import { tokens } from "../../tokens";

export type CardGlass = CanopGlassSurface;

export const FROSTED_GLASS: CardGlass = FROSTED_GLASS_SURFACE;

export function frostedRefractionStyle(refractionFilterId?: string): CSSProperties | undefined {
  if (!refractionFilterId) return undefined;
  const backdropFilter = liquidGlassBackdropFilter(FROSTED_CARD_LIQUID_GLASS, refractionFilterId);
  return { backdropFilter, WebkitBackdropFilter: backdropFilter };
}

export const FROSTED_PADDING = { xs: tokens.spacing.md, md: tokens.spacing.xl } as const;
