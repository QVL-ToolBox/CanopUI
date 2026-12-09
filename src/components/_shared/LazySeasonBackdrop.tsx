import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";
import type { CanopSeason } from "../../theme/createCanopTheme";
import { DecorBoundary } from "./DecorBoundary";

interface SeasonBackdropProps {
  behindPageContent: boolean;
}

const seasonBackdrops: Record<
  CanopSeason,
  LazyExoticComponent<ComponentType<SeasonBackdropProps>>
> = {
  halloween: lazy(() =>
    import("../HalloweenDecor/HalloweenSeasonBackdrop").then((module) => ({
      default: module.HalloweenSeasonBackdrop,
    })),
  ),
  christmas: lazy(() =>
    import("../ChristmasDecor/ChristmasSeasonBackdrop").then((module) => ({
      default: module.ChristmasSeasonBackdrop,
    })),
  ),
};

interface LazySeasonBackdropProps extends SeasonBackdropProps {
  season: CanopSeason;
}

export function LazySeasonBackdrop({ season, behindPageContent }: LazySeasonBackdropProps) {
  const SeasonBackdrop = seasonBackdrops[season];
  return (
    <DecorBoundary key={season}>
      <Suspense fallback={null}>
        <SeasonBackdrop behindPageContent={behindPageContent} />
      </Suspense>
    </DecorBoundary>
  );
}
