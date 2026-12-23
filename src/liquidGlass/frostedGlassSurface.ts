import type { CSSObject } from "@mui/material/styles";
import { FROSTED_CARD_LIQUID_GLASS } from "./frostedCardLiquidGlass";
import {
  liquidGlassBackdropFilter,
  liquidGlassBackground,
  liquidGlassBottomRimSx,
  liquidGlassFallbackBackground,
} from "./liquidGlassSx";

export interface CanopGlassSurface {
  background: string;
  backdropFilter: string;
  opaqueFallback: { background: string } | { backgroundColor: string };
}

export const WITHOUT_BACKDROP_FILTER_SUPPORT =
  "@supports not ((backdrop-filter: blur(0.0625rem)) or (-webkit-backdrop-filter: blur(0.0625rem)))";

export const FROSTED_GLASS_SURFACE: CanopGlassSurface = {
  background: liquidGlassBackground(FROSTED_CARD_LIQUID_GLASS),
  backdropFilter: liquidGlassBackdropFilter(FROSTED_CARD_LIQUID_GLASS),
  opaqueFallback: { background: liquidGlassFallbackBackground(FROSTED_CARD_LIQUID_GLASS) },
};

export const FROSTED_BAR_SX: CSSObject = {
  background: FROSTED_GLASS_SURFACE.background,
  backdropFilter: FROSTED_GLASS_SURFACE.backdropFilter,
  WebkitBackdropFilter: FROSTED_GLASS_SURFACE.backdropFilter,
  [WITHOUT_BACKDROP_FILTER_SUPPORT]: FROSTED_GLASS_SURFACE.opaqueFallback,
  ...liquidGlassBottomRimSx(FROSTED_CARD_LIQUID_GLASS),
};
