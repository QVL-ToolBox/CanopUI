import { useTheme } from "@mui/material/styles";
import { decorOverlayZIndex } from "../_shared/decorLayerSx";
import type { ChristmasGarlandSpec, ChristmasSleighSpec } from "./christmasSceneTypes";
import { sharedChristmasScene } from "./sharedChristmasScene";
import { useChristmasAmbience } from "./useChristmasAmbience";

interface ChristmasOverlayState {
  garland: ChristmasGarlandSpec;
  sleigh: ChristmasSleighSpec;
  animated: boolean;
  tabHidden: boolean;
  revealed: boolean;
  zIndex: number;
  toneVariables: Record<string, string>;
}

export function useChristmasOverlay(): ChristmasOverlayState {
  const theme = useTheme();
  const { budget, animated, tabHidden, revealed, toneVariables } = useChristmasAmbience();
  const { garland, sleigh } = sharedChristmasScene(budget);

  return {
    garland,
    sleigh,
    animated,
    tabHidden,
    revealed,
    zIndex: decorOverlayZIndex(theme),
    toneVariables,
  };
}
