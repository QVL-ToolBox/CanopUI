import type { CSSObject } from "@mui/material/styles";
import { squircleSurface } from "../../squircle";
import { navbarInteractionSx } from "./navbarInteraction";
import { NAVBAR_PILL_RADIUS } from "./navbarTone";

export type NavbarTileShape = "tile" | "tab";

export const NAVBAR_TILE_SIZE_REM = 3;

export const NAVBAR_TAB_MIN_WIDTH_REM = 3.5;

const NAVBAR_TILE_SIZE = `${NAVBAR_TILE_SIZE_REM}rem`;

const NAVBAR_TAB_HEIGHT = "3.25rem";

export const NAVBAR_TILE_RADIUS = "var(--canop-radius-lg)";

export function navbarTileRadius(shape: NavbarTileShape): string {
  return shape === "tab" ? NAVBAR_PILL_RADIUS : NAVBAR_TILE_RADIUS;
}

function tileGeometry(shape: NavbarTileShape): CSSObject {
  if (shape === "tab") {
    return {
      flexDirection: "column",
      gap: "0.125rem",
      width: "100%",
      minWidth: 0,
      height: NAVBAR_TAB_HEIGHT,
      padding: "0 0.25rem",
    };
  }
  return { width: NAVBAR_TILE_SIZE, height: NAVBAR_TILE_SIZE, padding: 0 };
}

export function navbarTileSx(active: boolean, shape: NavbarTileShape = "tile"): CSSObject {
  return {
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxSizing: "border-box",
    ...tileGeometry(shape),
    ...squircleSurface({ radius: navbarTileRadius(shape), background: "transparent" }),
    border: "none",
    font: "inherit",
    cursor: "pointer",
    textDecoration: "none",
    ...navbarInteractionSx(active),
  };
}
