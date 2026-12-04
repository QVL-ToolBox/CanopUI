import type { CanopPaletteColorName } from "./paletteColorVar";

export type CanopPaletteShadeName = "light" | "main" | "dark" | "contrastText";

export function paletteShade(color: CanopPaletteColorName, shade: CanopPaletteShadeName): string {
  return `var(--canop-palette-${color}-${shade})`;
}
