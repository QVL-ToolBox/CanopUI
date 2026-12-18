import { useMemo } from "react";
import { useTranslation } from "../../i18n";
import type { CanopLeaderboardEntry } from "./leaderboardTypes";
import { PODIUM_PLACES, type PodiumPlace } from "./podiumPlaces";
import { useLeaderboardFormat } from "./useLeaderboardFormat";

export interface PodiumPlaceModel {
  place: PodiumPlace;
  entry: CanopLeaderboardEntry;
  rankText: string;
  xpText: string;
}

export interface UsePodiumResult {
  label: string;
  youLabel: string;
  places: PodiumPlaceModel[];
}

function byRank(first: CanopLeaderboardEntry, second: CanopLeaderboardEntry): number {
  return first.rank - second.rank;
}

export function usePodium(
  entries: readonly CanopLeaderboardEntry[],
  ariaLabel: string | undefined,
): UsePodiumResult {
  const { t } = useTranslation();
  const { rankLabel, xpLabel, youLabel } = useLeaderboardFormat();

  const places = useMemo(() => {
    const topThree = [...entries].sort(byRank).slice(0, PODIUM_PLACES.length);
    return PODIUM_PLACES.flatMap((place): PodiumPlaceModel[] => {
      const entry = topThree.at(place);
      return entry
        ? [{ place, entry, rankText: rankLabel(entry.rank), xpText: xpLabel(entry.xp) }]
        : [];
    });
  }, [entries, rankLabel, xpLabel]);

  return { label: ariaLabel ?? t("canop.leaderboard.podium"), youLabel, places };
}
