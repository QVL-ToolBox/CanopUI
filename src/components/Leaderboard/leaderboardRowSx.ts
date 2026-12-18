import type { SxProps, Theme } from "@mui/material/styles";
import { squircleSurface } from "../../squircle";

const ROW_RADIUS = "var(--canop-radius-md)";
const PAPER = "var(--canop-palette-background-paper)";
const CURRENT_TINT_KEEPING_THEME_TEXT_CONTRAST =
  "color-mix(in srgb, var(--canop-palette-primary-main) 8%, var(--canop-palette-background-paper))";

export const leaderboardListSx: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  gap: 1,
  margin: 0,
  padding: 0,
  listStyle: "none",
  minWidth: 0,
};

export const leaderboardRankSx: SxProps<Theme> = {
  width: "2.75rem",
  flexShrink: 0,
  textAlign: "center",
};

export const leaderboardRankPlaceholderSx: SxProps<Theme> = {
  display: "flex",
  justifyContent: "center",
  width: "2.75rem",
  flexShrink: 0,
};

export const leaderboardFixedSx: SxProps<Theme> = {
  flexShrink: 0,
};

export const leaderboardPseudoSx: SxProps<Theme> = {
  flex: 1,
  minWidth: 0,
  alignItems: "center",
};

export const leaderboardAvatarSx: SxProps<Theme> = {
  display: "inline-flex",
  flexShrink: 0,
};

export function leaderboardRowSx(current: boolean): SxProps<Theme> {
  return {
    ...squircleSurface({
      radius: ROW_RADIUS,
      background: current ? CURRENT_TINT_KEEPING_THEME_TEXT_CONTRAST : PAPER,
      borderColor: current ? "var(--canop-palette-primary-main)" : "var(--canop-palette-divider)",
      borderWidth: current ? "0.125rem" : "0.0625rem",
    }),
    alignItems: "center",
    minWidth: 0,
    minHeight: "3.5rem",
    paddingX: { xs: 1.5, md: 2 },
    paddingY: 1,
  };
}

export const leaderboardYouTagSx: SxProps<Theme> = {
  ...squircleSurface({
    radius: "0.625rem",
    shape: "pill",
    background: "var(--canop-palette-primary-main)",
  }),
  display: "inline-flex",
  alignItems: "center",
  flexShrink: 0,
  paddingX: 1,
  paddingY: 0.25,
};
