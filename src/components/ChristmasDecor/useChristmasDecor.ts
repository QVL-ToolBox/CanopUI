import type { ChristmasScene } from "./christmasSceneTypes";
import { sharedChristmasScene } from "./sharedChristmasScene";
import { useChristmasAmbience } from "./useChristmasAmbience";

export interface ChristmasDecorState {
  scene: ChristmasScene;
  animated: boolean;
  tabHidden: boolean;
  revealed: boolean;
  starry: boolean;
  toneVariables: Record<string, string>;
}

export function useChristmasDecor(): ChristmasDecorState {
  const { budget, animated, tabHidden, revealed, starry, toneVariables } = useChristmasAmbience();

  return {
    scene: sharedChristmasScene(budget),
    animated,
    tabHidden,
    revealed,
    starry,
    toneVariables,
  };
}
