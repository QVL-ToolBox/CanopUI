import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";
import type { CanopSeason } from "../../theme/createCanopTheme";
import { DecorBoundary } from "./DecorBoundary";

const seasonOverlays: Record<CanopSeason, LazyExoticComponent<ComponentType>> = {
  halloween: lazy(() =>
    import("../HalloweenDecor/HalloweenSeasonOverlay").then((module) => ({
      default: module.HalloweenSeasonOverlay,
    })),
  ),
  christmas: lazy(() =>
    import("../ChristmasDecor/ChristmasSeasonOverlay").then((module) => ({
      default: module.ChristmasSeasonOverlay,
    })),
  ),
};

interface LazySeasonOverlayProps {
  season: CanopSeason;
}

export function LazySeasonOverlay({ season }: LazySeasonOverlayProps) {
  const SeasonOverlay = seasonOverlays[season];
  return (
    <DecorBoundary key={season}>
      <Suspense fallback={null}>
        <SeasonOverlay />
      </Suspense>
    </DecorBoundary>
  );
}
