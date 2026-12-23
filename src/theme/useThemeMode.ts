import { useTheme } from "@mui/material/styles";
import { useContext } from "react";
import { CanopThemeContext } from "./CanopThemeContext";
import type { CanopThemeMode } from "./createCanopTheme";
import { followsPageMode } from "./pageMode";

export function useThemeMode(): CanopThemeMode {
  const theme = useTheme();
  const canopTheme = useContext(CanopThemeContext);
  return canopTheme && followsPageMode(theme) ? canopTheme.resolvedMode : theme.palette.mode;
}
