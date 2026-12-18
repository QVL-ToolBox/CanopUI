import type { CSSObject } from "@mui/material/styles";
import { squircleSurface } from "../../squircle";

const SHELL_CHIP_BACKGROUND = "var(--canop-palette-surface-base)";

const SHELL_CHIP_INK = "var(--canop-palette-text-primary)";

const SHELL_CHIP_SHADOW = "var(--canop-drop-shadow-e1)";

const SHELL_CHIP_RADIUS = "var(--canop-radius-pill)";

export function shellChipSurfaceSx(position: "relative" | "fixed" = "relative"): CSSObject {
  return {
    ...squircleSurface({
      radius: SHELL_CHIP_RADIUS,
      background: SHELL_CHIP_BACKGROUND,
      shadow: SHELL_CHIP_SHADOW,
      position,
      shape: "pill",
    }),
    color: SHELL_CHIP_INK,
  };
}
