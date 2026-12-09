import { createContext, useContext } from "react";
import type { CanopSeason } from "../../theme/createCanopTheme";

export interface SeasonalDecorValue {
  season: CanopSeason | null;
  backdropHost: string | null;
  registerBackdropHost: (hostId: string) => () => void;
}

const unregisterNothing = (): void => undefined;

export const UNMANAGED_SEASONAL_DECOR: SeasonalDecorValue = {
  season: null,
  backdropHost: null,
  registerBackdropHost: () => unregisterNothing,
};

export const SeasonalDecorContext = createContext<SeasonalDecorValue>(UNMANAGED_SEASONAL_DECOR);

export function useSeasonalDecorContext(): SeasonalDecorValue {
  return useContext(SeasonalDecorContext);
}
