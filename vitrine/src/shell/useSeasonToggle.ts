import type { CanopIconName } from "@canop/ui";
import { useDocLocale } from "../i18n/useDocLocale";
import { useSeasonChoice, type ShownSeason } from "../season/useSeasonChoice";
import { shellTexts } from "./shellTexts";

export interface UseSeasonToggleResult {
  active: boolean;
  icon: CanopIconName;
  label: string;
  toggle: () => void;
}

const seasonIcon: Record<ShownSeason, CanopIconName> = {
  none: "pumpkin",
  halloween: "pumpkin",
  christmas: "gift",
};

export function useSeasonToggle(): UseSeasonToggleResult {
  const t = shellTexts[useDocLocale()];
  const { shownSeason, cycleShownSeason } = useSeasonChoice();

  return {
    active: shownSeason !== "none",
    icon: seasonIcon[shownSeason],
    label: t.seasonNext[shownSeason],
    toggle: cycleShownSeason,
  };
}
