import { useId, useLayoutEffect } from "react";
import type { CanopSeason } from "../../theme/createCanopTheme";
import { useSeasonalDecorContext } from "./SeasonalDecorContext";

export function useSeasonalBackdropHost(): CanopSeason | null {
  const hostId = useId();
  const { season, backdropHost, registerBackdropHost } = useSeasonalDecorContext();
  const managedByTheme = season !== null;

  useLayoutEffect(() => {
    if (!managedByTheme) return undefined;
    return registerBackdropHost(hostId);
  }, [managedByTheme, registerBackdropHost, hostId]);

  return backdropHost === hostId ? season : null;
}
