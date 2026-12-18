import type { PopoverOrigin } from "@mui/material/Popover";
import type { TooltipProps } from "@mui/material/Tooltip";
import type { NavbarTileShape } from "./navbarTile";

type NavbarTilePopoverOffset = { marginLeft: string } | { marginBottom: string };

export interface NavbarTilePlacement {
  tooltip?: TooltipProps["placement"];
  anchorOrigin: PopoverOrigin;
  transformOrigin: PopoverOrigin;
  offset: NavbarTilePopoverOffset;
  shape: NavbarTileShape;
}

export const RAIL_TILE_PLACEMENT: NavbarTilePlacement = {
  tooltip: "right",
  anchorOrigin: { vertical: "center", horizontal: "right" },
  transformOrigin: { vertical: "center", horizontal: "left" },
  offset: { marginLeft: "0.5rem" },
  shape: "tile",
};

export const MOBILE_TILE_PLACEMENT: NavbarTilePlacement = {
  anchorOrigin: { vertical: "top", horizontal: "center" },
  transformOrigin: { vertical: "bottom", horizontal: "center" },
  offset: { marginBottom: "0.75rem" },
  shape: "tab",
};
