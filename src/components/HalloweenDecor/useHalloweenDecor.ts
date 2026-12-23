import { useTheme } from "@mui/material/styles";
import { useMemo } from "react";
import { useReducedMotion } from "../../motion/useReducedMotion";
import { useThemeMode } from "../../theme/useThemeMode";
import { decorOverlayZIndex } from "../_shared/decorLayerSx";
import { useDecorBudget } from "../_shared/useDecorBudget";
import { useDocumentVisible } from "../_shared/useDocumentVisible";
import { useIdleReady } from "../_shared/useIdleReady";
import { halloweenScene } from "./halloweenScene";
import type { CanopHalloweenDecorDensity, HalloweenScene } from "./halloweenSceneTypes";
import { halloweenToneVariables } from "./halloweenTones";

interface UseHalloweenDecorResult extends HalloweenScene {
  animated: boolean;
  tabHidden: boolean;
  revealed: boolean;
  toneVariables: Record<string, string>;
  overlayZIndex: number;
}

export function useHalloweenDecor(density: CanopHalloweenDecorDensity): UseHalloweenDecorResult {
  const theme = useTheme();
  const mode = useThemeMode();
  const reducedMotion = useReducedMotion();
  const visible = useDocumentVisible();
  const budget = useDecorBudget();
  const revealed = useIdleReady();

  const scene = useMemo(() => halloweenScene(density, budget), [density, budget]);
  const toneVariables = useMemo(() => halloweenToneVariables(mode), [mode]);

  return {
    ...scene,
    animated: !reducedMotion,
    tabHidden: !visible,
    revealed,
    toneVariables,
    overlayZIndex: decorOverlayZIndex(theme),
  };
}
