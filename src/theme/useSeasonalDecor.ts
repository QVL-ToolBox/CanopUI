import { useCallback, useMemo, useState } from "react";
import {
  UNMANAGED_SEASONAL_DECOR,
  useSeasonalDecorContext,
  type SeasonalDecorValue,
} from "../components/_shared/SeasonalDecorContext";
import type { CanopSeason } from "./createCanopTheme";

interface SeasonalDecorState {
  contextValue: SeasonalDecorValue;
  overlaySeason: CanopSeason | null;
  fallbackBackdropSeason: CanopSeason | null;
}

export function useSeasonalDecor(season: CanopSeason | null, enabled: boolean): SeasonalDecorState {
  const outer = useSeasonalDecorContext();
  const [backdropHosts, setBackdropHosts] = useState<readonly string[]>([]);
  const decorSeason = enabled && outer.season === null ? season : null;

  const registerBackdropHost = useCallback((hostId: string) => {
    setBackdropHosts((hosts) => [...hosts, hostId]);
    return () => setBackdropHosts((hosts) => hosts.filter((host) => host !== hostId));
  }, []);

  const backdropHost = backdropHosts[0] ?? null;

  const ownValue = useMemo<SeasonalDecorValue>(
    () =>
      decorSeason === null
        ? UNMANAGED_SEASONAL_DECOR
        : { season: decorSeason, backdropHost, registerBackdropHost },
    [decorSeason, backdropHost, registerBackdropHost],
  );

  return {
    contextValue: outer.season === null ? ownValue : outer,
    overlaySeason: decorSeason,
    fallbackBackdropSeason: backdropHost === null ? decorSeason : null,
  };
}
