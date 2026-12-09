import { useCallback } from "react";
import { useCanopTheme, type CanopSeason } from "@canop/ui";
import { useVitrineSeason, type VitrineSeasonChoice } from "./VitrineSeasonContext";

export type ShownSeason = CanopSeason | "none";

export interface UseSeasonChoiceResult {
  choice: VitrineSeasonChoice;
  shownSeason: ShownSeason;
  choose: (choice: VitrineSeasonChoice) => void;
  cycleShownSeason: () => void;
}

const nextChoice: Record<ShownSeason, VitrineSeasonChoice> = {
  none: "halloween",
  halloween: "christmas",
  christmas: "off",
};

export function useSeasonChoice(): UseSeasonChoiceResult {
  const { season } = useCanopTheme();
  const { choice, setChoice } = useVitrineSeason();
  const shownSeason: ShownSeason = season ?? "none";
  const cycleShownSeason = useCallback(
    () => setChoice(nextChoice[shownSeason]),
    [shownSeason, setChoice],
  );

  return { choice, shownSeason, choose: setChoice, cycleShownSeason };
}
