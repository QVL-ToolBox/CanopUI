import type { Variants } from "framer-motion";
import { useTranslation } from "../../i18n";
import { useStagger } from "../../motion";
import { LEADERBOARD_ENTRANCE, leaderboardRowDelay } from "./leaderboardEntrance";

export interface LeaderboardListMotion {
  initial: "hidden" | false;
  animate: "visible";
  variants: Variants;
}

export interface UseLeaderboardListResult {
  label: string;
  entrance: LeaderboardListMotion;
}

export function useLeaderboardList(
  ariaLabel: string | undefined,
  animated: boolean,
): UseLeaderboardListResult {
  const { t } = useTranslation();
  const { container, reducedMotion } = useStagger({
    ...LEADERBOARD_ENTRANCE,
    disabled: !animated,
  });

  const cappedCascade: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0, delayChildren: leaderboardRowDelay } },
  };

  return {
    label: ariaLabel ?? t("canop.leaderboard.label"),
    entrance: {
      initial: reducedMotion ? false : "hidden",
      animate: "visible",
      variants: reducedMotion ? container.variants : cappedCascade,
    },
  };
}
