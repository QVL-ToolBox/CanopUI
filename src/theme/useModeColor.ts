import { useTheme } from "@mui/material/styles";
import { colorFollowingPage, followsPageMode } from "./pageMode";

export type ModeColor = (light: string, dark: string) => string;

const lightColor: ModeColor = (light) => light;
const darkColor: ModeColor = (_light, dark) => dark;

export function useModeColor(): ModeColor {
  const theme = useTheme();
  if (followsPageMode(theme)) return colorFollowingPage;
  return theme.palette.mode === "dark" ? darkColor : lightColor;
}
