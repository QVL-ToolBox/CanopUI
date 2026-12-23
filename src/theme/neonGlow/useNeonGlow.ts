import { useThemeMode } from "../useThemeMode";

export function useNeonGlow(): boolean {
  return useThemeMode() === "dark";
}
