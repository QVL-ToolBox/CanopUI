import { useSeasonalDecorContext } from "../_shared/SeasonalDecorContext";
import type { CanopHalloweenDecorScope } from "./halloweenSceneTypes";

interface HalloweenDecorPlacement {
  alreadyRenderedByTheme: boolean;
  behindPageContent: boolean;
}

export function useHalloweenDecorPlacement(
  scope: CanopHalloweenDecorScope,
  hasChildren: boolean,
): HalloweenDecorPlacement {
  const { season } = useSeasonalDecorContext();
  const pinnedToViewport = scope === "viewport";
  return {
    alreadyRenderedByTheme: pinnedToViewport && season === "halloween",
    behindPageContent: pinnedToViewport && !hasChildren,
  };
}
