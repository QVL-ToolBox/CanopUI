import type { CSSObject } from "@mui/material/styles";
import { squircleSurface } from "../../squircle";
import { menuCascadeSx } from "./menuCascadeSx";

export const menuSurfaceSx: CSSObject = {
  ...squircleSurface({
    radius: "var(--canop-radius-sm)",
    background: "var(--canop-palette-surface-overlay)",
    shadow: "var(--canop-drop-shadow-e2)",
    position: "absolute",
  }),
  display: "flex",
  flexDirection: "column",
  minWidth: "10rem",
  maxWidth: "min(22rem, calc(100% - 2rem))",
  maxHeight: "min(28rem, calc(100% - 6rem))",
  overflow: "hidden",
  ...menuCascadeSx,
};

export const menuListSx: CSSObject = {
  minHeight: 0,
  overflowY: "auto",
};
