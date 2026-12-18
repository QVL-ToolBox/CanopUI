import type { Variants } from "framer-motion";
import { useStagger } from "../../motion";
import { LEADERBOARD_ENTRANCE } from "./leaderboardEntrance";
import { useLeaderboardFormat } from "./useLeaderboardFormat";

export interface UseLeaderboardRowResult {
  rankText: string;
  xpText: string;
  youLabel: string;
  variants: Variants;
}

export function useLeaderboardRow(rank: number, xp: number): UseLeaderboardRowResult {
  const { rankLabel, xpLabel, youLabel } = useLeaderboardFormat();
  const { item } = useStagger(LEADERBOARD_ENTRANCE);

  return {
    rankText: rankLabel(rank),
    xpText: xpLabel(xp),
    youLabel,
    variants: item.variants,
  };
}
