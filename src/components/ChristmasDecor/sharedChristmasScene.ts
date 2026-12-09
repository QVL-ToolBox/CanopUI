import type { DecorBudget } from "../_shared/decorLayerSx";
import { christmasScene } from "./christmasScene";
import type { ChristmasScene } from "./christmasSceneTypes";

const scenesByBudget = new Map<DecorBudget, ChristmasScene>();

export function sharedChristmasScene(budget: DecorBudget): ChristmasScene {
  const known = scenesByBudget.get(budget);
  if (known) return known;
  const scene = christmasScene(budget);
  scenesByBudget.set(budget, scene);
  return scene;
}
