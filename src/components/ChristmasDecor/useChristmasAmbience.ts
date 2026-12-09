import { useTheme } from "@mui/material/styles";
import { useMemo } from "react";
import { useReducedMotion } from "../../motion/useReducedMotion";
import type { DecorBudget } from "../_shared/decorLayerSx";
import { useDecorBudget } from "../_shared/useDecorBudget";
import { useDocumentVisible } from "../_shared/useDocumentVisible";
import { useIdleReady } from "../_shared/useIdleReady";
import { christmasToneVariables } from "./christmasTones";

interface ChristmasAmbience {
  budget: DecorBudget;
  animated: boolean;
  tabHidden: boolean;
  revealed: boolean;
  starry: boolean;
  toneVariables: Record<string, string>;
}

export function useChristmasAmbience(): ChristmasAmbience {
  const mode = useTheme().palette.mode;
  const reducedMotion = useReducedMotion();
  const visible = useDocumentVisible();
  const budget = useDecorBudget();
  const revealed = useIdleReady();

  const toneVariables = useMemo(() => christmasToneVariables(mode), [mode]);

  return {
    budget,
    animated: !reducedMotion,
    tabHidden: !visible,
    revealed,
    starry: mode === "dark",
    toneVariables,
  };
}
